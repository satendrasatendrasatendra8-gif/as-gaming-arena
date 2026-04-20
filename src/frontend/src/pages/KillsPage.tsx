import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CheckCircle2,
  Coins,
  Crosshair,
  ImageIcon,
  Skull,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  addDoc,
  collection,
  db,
  doc,
  getDoc,
  getDocs,
  getDownloadURL,
  onSnapshot,
  orderBy,
  query,
  ref,
  serverTimestamp,
  storage,
  uploadBytesResumable,
  where,
} from "../firebase";
import { useAllMatches, useKillSubmissions } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type { KillSubmission, Match } from "../types";

// ── Helpers ───────────────────────────────────────────────────────────────────

function tsToDate(ts: { toDate?: () => Date } | null | undefined): Date | null {
  if (ts && typeof ts.toDate === "function") return ts.toDate();
  return null;
}

function formatDate(d: Date | null) {
  if (!d) return "—";
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function statusBadge(status: string) {
  if (status === "pending")
    return (
      <Badge className="bg-yellow-600/20 text-yellow-400 border border-yellow-600/40 text-[10px]">
        PENDING
      </Badge>
    );
  if (status === "approved")
    return (
      <Badge className="bg-green-600/20 text-green-400 border border-green-600/40 text-[10px]">
        APPROVED
      </Badge>
    );
  if (status === "rejected")
    return (
      <Badge className="bg-red-600/20 text-red-400 border border-red-600/40 text-[10px]">
        REJECTED
      </Badge>
    );
  return null;
}

// ── Submit Kills Form ─────────────────────────────────────────────────────────

function SubmitKillsForm({ joinedMatches }: { joinedMatches: Match[] }) {
  const user = useAppStore((s) => s.user);
  const [selectedMatchId, setSelectedMatchId] = useState("");
  const [kills, setKills] = useState("");
  const [killsError, setKillsError] = useState<string | null>(null);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(
    null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedMatch = joinedMatches.find((m) => m.id === selectedMatchId);
  const killsNum = Number(kills);
  const perKillRate = selectedMatch?.perKillRate ?? 0;
  const coinsEarned =
    killsNum > 0 && perKillRate > 0 ? killsNum * perKillRate : 0;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setScreenshot(file);
    setScreenshotPreview(URL.createObjectURL(file));
  }

  function clearScreenshot() {
    setScreenshot(null);
    setScreenshotPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function validateKills(val: string): string | null {
    const n = Number(val);
    if (val === "") return null;
    if (!Number.isInteger(n) || n < 1) return "Enter at least 1 kill";
    if (n > 30) return "Maximum 30 kills allowed";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    if (!selectedMatchId) {
      toast.error("Select a match");
      return;
    }
    const killsValidErr = validateKills(kills);
    if (!kills || killsValidErr) {
      setKillsError(killsValidErr ?? "Enter kills between 1 and 30");
      return;
    }
    if (killsNum < 1 || killsNum > 30) {
      setKillsError("Enter kills between 1 and 30");
      return;
    }
    if (!screenshot) {
      toast.error("Screenshot proof is required");
      return;
    }

    setSubmitting(true);
    try {
      // Check for duplicate submission
      const dupCheck = await getDocs(
        query(
          collection(db, "kills_submissions"),
          where("userId", "==", user.uid),
          where("matchId", "==", selectedMatchId),
        ),
      );
      if (!dupCheck.empty) {
        toast.error("You have already submitted kills for this match");
        setSubmitting(false);
        return;
      }

      // Fetch perKillRate from match doc (authoritative source)
      const matchDoc = await getDoc(doc(db, "matches", selectedMatchId));
      const matchPerKillRate = (matchDoc.data()?.perKillRate as number) ?? 0;
      const finalCoinsEarned = killsNum * matchPerKillRate;

      // Upload screenshot to Firebase Storage
      const storageRef = ref(
        storage,
        `kill-proofs/${user.uid}/${Date.now()}_${screenshot.name}`,
      );
      const uploadTask = uploadBytesResumable(storageRef, screenshot);

      const screenshotUrl = await new Promise<string>((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snap) => {
            const pct = Math.round(
              (snap.bytesTransferred / snap.totalBytes) * 100,
            );
            setUploadProgress(pct);
          },
          reject,
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(url);
          },
        );
      });

      // Save submission to Firestore
      await addDoc(collection(db, "kills_submissions"), {
        userId: user.uid,
        matchId: selectedMatchId,
        kills: killsNum,
        screenshotUrl,
        coinsEarned: finalCoinsEarned,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      toast.success("Kills submitted! Admin will review within 24 hours.");
      setSelectedMatchId("");
      setKills("");
      setKillsError(null);
      clearScreenshot();
      setUploadProgress(0);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="elevated-card" data-ocid="kills.submit_form">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-display flex items-center gap-2">
          <Crosshair size={16} className="text-accent" />
          Submit Kills
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Match selector */}
          <div className="space-y-1.5">
            <Label htmlFor="kills-match">Select Match *</Label>
            {joinedMatches.length === 0 ? (
              <p
                className="text-xs text-muted-foreground bg-secondary rounded-md px-3 py-3 border border-border"
                data-ocid="kills.no_matches_state"
              >
                No eligible matches found. Join a live or completed tournament
                with per-kill earnings.
              </p>
            ) : (
              <select
                id="kills-match"
                data-ocid="kills.match_select"
                value={selectedMatchId}
                onChange={(e) => setSelectedMatchId(e.target.value)}
                className="w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                required
              >
                <option value="">— Select a match —</option>
                {joinedMatches.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.matchName}
                    {m.perKillRate
                      ? ` (${m.perKillRate} coins/kill)`
                      : " (no kill rate)"}
                    {m.status === "live" ? " 🔴 LIVE" : " ✓ Completed"}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Per kill rate info */}
          {selectedMatch && (
            <div className="rounded-lg border border-accent/20 bg-accent/5 px-3 py-2.5 text-xs flex items-center gap-2">
              <Skull size={13} className="text-accent shrink-0" />
              {perKillRate > 0 ? (
                <span className="text-muted-foreground">
                  This match pays{" "}
                  <span className="text-accent font-bold">
                    {perKillRate} coins/kill
                  </span>
                  {kills && killsNum > 0 ? (
                    <>
                      {" "}
                      — you'll earn{" "}
                      <span className="text-accent font-bold">
                        {coinsEarned} coins
                      </span>{" "}
                      for {killsNum} kills
                    </>
                  ) : null}
                </span>
              ) : (
                <span className="text-muted-foreground">
                  This match has no per-kill earnings configured
                </span>
              )}
            </div>
          )}

          {/* Kills input */}
          <div className="space-y-1.5">
            <Label htmlFor="kills-count">Number of Kills *</Label>
            <Input
              id="kills-count"
              type="number"
              inputMode="numeric"
              data-ocid="kills.kills_input"
              placeholder="Enter kills (1–30)"
              value={kills}
              min={1}
              max={30}
              onChange={(e) => {
                setKills(e.target.value);
                setKillsError(validateKills(e.target.value));
              }}
              onBlur={() => setKillsError(validateKills(kills))}
              className={killsError ? "border-destructive" : ""}
              disabled={submitting}
            />
            {killsError && (
              <p
                className="text-xs text-destructive"
                data-ocid="kills.kills_field_error"
              >
                {killsError}
              </p>
            )}
            {kills && killsNum > 0 && perKillRate > 0 && (
              <p className="text-xs text-accent font-semibold">
                You'll earn: {coinsEarned} coins
              </p>
            )}
            <p className="text-[11px] text-muted-foreground">
              Maximum 30 kills per match
            </p>
          </div>

          {/* Screenshot upload */}
          <div className="space-y-1.5">
            <Label>Kill Proof Screenshot *</Label>
            {screenshotPreview ? (
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img
                  src={screenshotPreview}
                  alt="Kill proof preview"
                  className="w-full max-h-48 object-cover"
                />
                <button
                  type="button"
                  onClick={clearScreenshot}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-card transition-colors"
                  aria-label="Remove screenshot"
                  data-ocid="kills.remove_screenshot_button"
                >
                  <X size={13} />
                </button>
                <div className="px-3 py-2 bg-card/90 text-xs text-muted-foreground truncate">
                  {screenshot?.name}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center gap-2 text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors"
                data-ocid="kills.upload_button"
                disabled={submitting}
              >
                <ImageIcon size={28} className="opacity-40" />
                <span className="text-sm font-medium">Upload Screenshot</span>
                <span className="text-xs">Tap to choose image (required)</span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              disabled={submitting}
              data-ocid="kills.screenshot_input"
            />
          </div>

          {/* Upload progress */}
          {submitting && uploadProgress > 0 && uploadProgress < 100 && (
            <div className="space-y-1" data-ocid="kills.upload_loading_state">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Uploading screenshot…</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <Button
            type="submit"
            data-ocid="kills.submit_button"
            className="w-full cta-crimson"
            disabled={submitting || joinedMatches.length === 0}
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-t-transparent border-accent-foreground/50 rounded-full animate-spin" />
                Submitting…
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <Upload size={14} />
                Submit Kills
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// ── My Submissions ────────────────────────────────────────────────────────────

function MySubmissions({
  submissions,
  loading,
  matchMap,
}: {
  submissions: KillSubmission[];
  loading: boolean;
  matchMap: Map<string, string>;
}) {
  if (loading) {
    return (
      <div className="space-y-2" data-ocid="kills.submissions_loading_state">
        {[1, 2].map((k) => (
          <Skeleton key={k} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-10 text-center"
        data-ocid="kills.submissions_empty_state"
      >
        <Skull size={36} className="text-muted-foreground mb-3 opacity-30" />
        <p className="text-muted-foreground text-sm font-semibold">
          No submissions yet
        </p>
        <p className="text-muted-foreground/60 text-xs mt-1">
          Submit your kills above to see them here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2" data-ocid="kills.submissions_list">
      {submissions.map((sub, i) => {
        const matchName =
          matchMap.get(sub.matchId) ?? `${sub.matchId.slice(0, 16)}…`;
        return (
          <div
            key={sub.id}
            className={`rounded-xl border p-3 space-y-2 ${
              sub.status === "approved"
                ? "border-green-600/30 bg-green-600/5"
                : sub.status === "rejected"
                  ? "border-red-600/20 bg-red-600/5 opacity-80"
                  : "border-border bg-card"
            }`}
            data-ocid={`kills.submission_item.${i + 1}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-foreground truncate font-display">
                    {matchName}
                  </span>
                  {statusBadge(sub.status)}
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1">
                    <Skull size={11} className="text-accent" />
                    <span className="text-foreground font-bold">
                      {sub.kills}
                    </span>
                    <span className="text-muted-foreground">kills</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-muted-foreground">Coins:</span>
                    <span
                      className={`font-bold font-mono ${sub.status === "approved" ? "text-green-400" : "text-accent"}`}
                    >
                      +{sub.coinsEarned}
                    </span>
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {formatDate(tsToDate(sub.createdAt))}
                </p>
              </div>
              {sub.screenshotUrl && (
                <a
                  href={sub.screenshotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                  aria-label="View kill proof screenshot"
                >
                  <img
                    src={sub.screenshotUrl}
                    alt="Kill proof"
                    className="w-14 h-14 object-cover rounded-md border border-border hover:opacity-80 transition-opacity"
                  />
                </a>
              )}
            </div>
            {sub.status === "approved" && (
              <div className="flex items-center gap-1.5 text-xs text-green-400">
                <CheckCircle2 size={12} />
                <span>{sub.coinsEarned} coins credited to your wallet</span>
              </div>
            )}
            {sub.status === "rejected" && (
              <p className="text-xs text-red-400">
                This submission was rejected by the admin.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function KillsPage() {
  const user = useAppStore((s) => s.user);
  const allMatches = useAllMatches();
  const [joinedMatchIds, setJoinedMatchIds] = useState<string[]>([]);
  const { data: submissions, loading: submissionsLoading } = useKillSubmissions(
    user?.uid ?? null,
  );

  // Fetch which matches this user has joined (real-time)
  useEffect(() => {
    if (!user?.uid) return;
    const q = query(
      collection(db, "participants"),
      where("uid", "==", user.uid),
    );
    const unsub = onSnapshot(q, (snap) => {
      setJoinedMatchIds(snap.docs.map((d) => d.data().matchId as string));
    });
    return unsub;
  }, [user?.uid]);

  // Compute display status from matchTime (mirrors logic in TournamentsPage/HomePage)
  function getDisplayStatus(m: Match): string {
    if (m.status === "completed") return "completed";
    const matchTime = m.matchTime?.toDate?.();
    if (matchTime && new Date() >= matchTime) return "live";
    return m.status;
  }

  // Eligible matches: joined + (live or completed by display status) + has perKillRate
  const joinedMatches = allMatches.filter(
    (m) =>
      joinedMatchIds.includes(m.id) &&
      (getDisplayStatus(m) === "live" || getDisplayStatus(m) === "completed") &&
      (m.perKillRate ?? 0) > 0,
  );

  // Build match name lookup for submissions list
  const matchMap = new Map<string, string>(
    allMatches.map((m) => [m.id, m.matchName]),
  );

  // Total coins earned from approved kill submissions
  const totalKillCoins = submissions
    .filter((s) => s.status === "approved")
    .reduce((sum, s) => sum + s.coinsEarned, 0);

  return (
    <div className="space-y-5" data-ocid="kills.page">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-1">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
            <Crosshair size={18} className="text-accent" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-foreground leading-tight">
              Kill Earnings
            </h1>
            <p className="text-xs text-muted-foreground">
              Submit your kills to earn coins
            </p>
          </div>
        </div>
        {/* Total earned stat */}
        <div
          className="flex flex-col items-end gap-0.5 shrink-0"
          data-ocid="kills.total_earned_panel"
        >
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Coins size={11} />
            <span>Total earned</span>
          </div>
          <span className="font-mono font-bold text-lg text-accent leading-none">
            {totalKillCoins}
          </span>
        </div>
      </div>

      {/* Info banner */}
      <div className="rounded-lg border border-accent/20 bg-accent/5 p-3 text-xs text-muted-foreground flex items-start gap-2">
        <Skull size={14} className="text-accent shrink-0 mt-0.5" />
        <span>
          Upload a screenshot of your kill count as proof. Each kill earns you
          coins based on the match's kill rate.{" "}
          <span className="text-foreground font-medium">
            Admin will review and approve within 24 hours.
          </span>
        </span>
      </div>

      {/* Submit form */}
      <SubmitKillsForm joinedMatches={joinedMatches} />

      {/* My submissions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
            <Skull size={14} className="text-accent" />
            My Submissions
          </h2>
          {submissions.length > 0 && (
            <span className="text-[11px] text-muted-foreground">
              {submissions.filter((s) => s.status === "approved").length}{" "}
              approved
            </span>
          )}
        </div>
        <MySubmissions
          submissions={submissions}
          loading={submissionsLoading}
          matchMap={matchMap}
        />
      </div>
    </div>
  );
}
