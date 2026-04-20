import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle,
  Clock,
  Crown,
  DollarSign,
  ExternalLink,
  FileText,
  Plus,
  Search,
  Settings,
  Shield,
  Skull,
  TrendingUp,
  Trophy,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Timestamp,
  addDoc,
  collection,
  db,
  doc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "../firebase";
import { useAllMatches, useParticipants } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type {
  ActionLog,
  DepositRequest,
  KillSubmission,
  Match,
  User,
  WithdrawalRequest,
} from "../types";

// ── Admin email allow-list ────────────────────────────────────────────────────

const ADMIN_EMAILS = [
  "admin@asgaming.com",
  "satendrasatendrasatendra@gmail.com",
  "your-email@gmail.com",
];

function isAdminUser(user: User | null): boolean {
  if (!user) return false;
  return user.isAdmin || ADMIN_EMAILS.includes(user.email);
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function formatDate(d: Date | null) {
  if (!d) return "—";
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function tsToDate(ts: { toDate?: () => Date } | null | undefined): Date | null {
  if (ts && typeof ts.toDate === "function") return ts.toDate();
  return null;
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
  if (status === "expired")
    return (
      <Badge className="bg-muted/60 text-muted-foreground border border-border text-[10px]">
        EXPIRED
      </Badge>
    );
  return null;
}

function matchStatusBadge(status: string) {
  if (status === "upcoming")
    return (
      <Badge className="bg-blue-600/20 text-blue-400 border border-blue-600/40 text-[10px]">
        UPCOMING
      </Badge>
    );
  if (status === "live")
    return (
      <Badge className="bg-accent/20 text-accent border border-accent/40 text-[10px] animate-pulse">
        LIVE
      </Badge>
    );
  if (status === "completed")
    return (
      <Badge className="bg-muted/60 text-muted-foreground border border-border text-[10px]">
        DONE
      </Badge>
    );
  return null;
}

function actionLabel(action: string) {
  switch (action) {
    case "approve_deposit":
      return "Approved Deposit ✅";
    case "reject_deposit":
      return "Rejected Deposit ❌";
    case "approve_withdrawal":
      return "Approved Withdrawal ✅";
    case "reject_withdrawal":
      return "Rejected Withdrawal ❌";
    case "approve_kills":
      return "Approved Kills ✅";
    case "reject_kills":
      return "Rejected Kills ❌";
    default:
      return action;
  }
}

// ── Create Match Form ──────────────────────────────────────────────────────────

function CreateMatchForm() {
  const [form, setForm] = useState({
    matchName: "",
    gameType: "FreeFire" as "BGMI" | "FreeFire",
    entryFee: "",
    prize: "",
    roomId: "",
    password: "",
    matchTime: "",
    perKillRate: "",
  });
  const [matchTimeError, setMatchTimeError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validateMatchTime(value: string): string | null {
    if (!value) return null;
    const selected = new Date(value);
    if (selected <= new Date()) return "Match time cannot be in the past";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.matchName || !form.entryFee || !form.prize) {
      toast.error("Fill all required fields");
      return;
    }
    if (form.matchTime) {
      const err = validateMatchTime(form.matchTime);
      if (err) {
        setMatchTimeError(err);
        return;
      }
    }
    setSubmitting(true);
    try {
      const matchData: Record<string, unknown> = {
        matchName: form.matchName,
        gameType: form.gameType,
        entryFee: Number(form.entryFee),
        prize: Number(form.prize),
        roomId: form.roomId,
        password: form.password,
        status: "upcoming",
        createdAt: serverTimestamp(),
        isPaid: false,
      };
      if (form.matchTime) {
        matchData.matchTime = Timestamp.fromDate(new Date(form.matchTime));
      }
      if (form.perKillRate) {
        matchData.perKillRate = Number(form.perKillRate);
      }
      await addDoc(collection(db, "matches"), matchData);
      toast.success("Match created!");
      setForm({
        matchName: "",
        gameType: "FreeFire",
        entryFee: "",
        prize: "",
        roomId: "",
        password: "",
        matchTime: "",
        perKillRate: "",
      });
      setMatchTimeError(null);
    } catch {
      toast.error("Failed to create match");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="elevated-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-display flex items-center gap-2">
          <Plus size={16} className="text-accent" />
          Create Match
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label>Match Name *</Label>
            <Input
              data-ocid="admin.match_name_input"
              placeholder="Free Fire Solo Ranked"
              value={form.matchName}
              onChange={(e) => setForm({ ...form, matchName: e.target.value })}
              required
            />
          </div>

          {/* Game Type selector */}
          <div className="space-y-1.5">
            <Label className="text-xs">Game Type *</Label>
            <div className="flex gap-2">
              {(["FreeFire", "BGMI"] as const).map((gt) => (
                <button
                  key={gt}
                  type="button"
                  data-ocid={`admin.game_type_${gt.toLowerCase()}`}
                  onClick={() => setForm({ ...form, gameType: gt })}
                  className={`flex-1 py-2 px-3 rounded-md border text-xs font-semibold transition-colors ${
                    form.gameType === gt
                      ? "border-accent bg-accent/20 text-accent"
                      : "border-border bg-secondary text-muted-foreground hover:border-accent/60"
                  }`}
                >
                  {gt === "FreeFire" ? "🔥 Free Fire" : "🎮 BGMI"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label className="text-xs">Entry Fee (coins) *</Label>
              <Input
                type="number"
                data-ocid="admin.entry_fee_input"
                placeholder="50"
                value={form.entryFee}
                onChange={(e) => setForm({ ...form, entryFee: e.target.value })}
                min={0}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Prize (coins) *</Label>
              <Input
                type="number"
                data-ocid="admin.prize_input"
                placeholder="500"
                value={form.prize}
                onChange={(e) => setForm({ ...form, prize: e.target.value })}
                min={0}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label className="text-xs">Room ID</Label>
              <Input
                data-ocid="admin.room_id_input"
                placeholder="Optional"
                value={form.roomId}
                onChange={(e) => setForm({ ...form, roomId: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Password</Label>
              <Input
                data-ocid="admin.room_pass_input"
                placeholder="Optional"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs flex items-center gap-1.5">
              <Clock size={12} className="text-accent" />
              Match Time
            </Label>
            <Input
              type="datetime-local"
              data-ocid="admin.match_time_input"
              value={form.matchTime}
              onChange={(e) => {
                setForm({ ...form, matchTime: e.target.value });
                setMatchTimeError(validateMatchTime(e.target.value));
              }}
              className={matchTimeError ? "border-destructive" : ""}
            />
            {matchTimeError && (
              <p
                className="text-xs text-destructive"
                data-ocid="admin.match_time_field_error"
              >
                {matchTimeError}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs flex items-center gap-1.5">
              <Skull size={12} className="text-accent" />
              Per Kill Rate (coins/kill)
            </Label>
            <Input
              type="number"
              data-ocid="admin.per_kill_rate_input"
              placeholder="e.g. 2"
              value={form.perKillRate}
              onChange={(e) =>
                setForm({ ...form, perKillRate: e.target.value })
              }
              min={0}
            />
            <p className="text-[11px] text-muted-foreground">
              Leave empty to disable kill earnings for this match
            </p>
          </div>
          <Button
            type="submit"
            data-ocid="admin.create_match_button"
            className="w-full cta-crimson"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Create Match"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// ── Winners Panel ──────────────────────────────────────────────────────────────

function WinnersPanel({ match, index }: { match: Match; index: number }) {
  const participants = useParticipants(match.id);
  const [marking, setMarking] = useState<string | null>(null);

  async function handleMarkWinner(
    participantId: string,
    uid: string,
    name: string,
  ) {
    setMarking(participantId);
    try {
      await updateDoc(doc(db, "participants", participantId), {
        isWinner: true,
      });
      if (!match.isPaid) {
        const userSnap = await getDocs(collection(db, "users"));
        const userDoc = userSnap.docs.find((d) => d.id === uid);
        if (userDoc) {
          const currentCoins = userDoc.data().coins ?? 0;
          await updateDoc(doc(db, "users", uid), {
            coins: currentCoins + match.prize,
          });
          await addDoc(collection(db, "transactions"), {
            uid,
            amount: match.prize,
            type: "credit",
            reason: `Match Win: ${match.matchName}`,
            createdAt: serverTimestamp(),
            status: "approved",
          });
        }
        await updateDoc(doc(db, "matches", match.id), { isPaid: true });
      }
      toast.success(`${name} marked as winner! 🏆`);
    } catch {
      toast.error("Failed to mark winner");
    } finally {
      setMarking(null);
    }
  }

  return (
    <div
      className="mt-2 p-3 bg-secondary rounded-md space-y-2"
      data-ocid={`admin.winners_panel.${index}`}
    >
      <p className="text-xs font-bold text-foreground flex items-center gap-1">
        <Trophy size={12} className="text-accent" /> Select Winner
      </p>
      {participants.length === 0 ? (
        <p
          className="text-xs text-muted-foreground"
          data-ocid={`admin.winners_panel.${index}.empty_state`}
        >
          No participants found
        </p>
      ) : (
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {participants.map((p, pIdx) => (
            <div
              key={p.id}
              className="flex items-center justify-between gap-2 py-1"
              data-ocid={`admin.participant_item.${index}.${pIdx + 1}`}
            >
              <div className="min-w-0">
                <p className="text-xs text-foreground font-semibold truncate">
                  {p.name}
                </p>
                <p className="text-[10px] text-muted-foreground font-mono truncate">
                  {p.uid.slice(0, 18)}…
                </p>
              </div>
              {p.isWinner ? (
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/40 gap-1 shrink-0">
                  <Crown size={10} /> Winner
                </Badge>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  className="h-7 text-xs shrink-0 cta-crimson"
                  data-ocid={`admin.mark_winner_button.${index}.${pIdx + 1}`}
                  disabled={!!marking || match.isPaid}
                  onClick={() => handleMarkWinner(p.id, p.uid, p.name)}
                >
                  <Trophy size={11} className="mr-1" />
                  {match.isPaid ? "Paid" : "Mark Winner"}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Match Control Row ─────────────────────────────────────────────────────────

function MatchControlRow({ match, index }: { match: Match; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [roomId, setRoomId] = useState(match.roomId);
  const [roomPass, setRoomPass] = useState(match.password);
  const [saving, setSaving] = useState(false);

  const statusColor =
    match.status === "live"
      ? "text-green-400"
      : match.status === "upcoming"
        ? "text-accent"
        : "text-muted-foreground";

  async function setStatus(status: Match["status"]) {
    try {
      await updateDoc(doc(db, "matches", match.id), { status });
      if (status === "completed" && !match.isPaid) {
        const q = query(
          collection(db, "participants"),
          where("matchId", "==", match.id),
          where("isWinner", "==", true),
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          const winner = snap.docs[0];
          const winnerUid = winner.data().uid as string;
          const winnerName = winner.data().name as string;
          const userSnap = await getDocs(collection(db, "users"));
          const userDoc = userSnap.docs.find((d) => d.id === winnerUid);
          if (userDoc) {
            await updateDoc(doc(db, "users", winnerUid), {
              coins: (userDoc.data().coins ?? 0) + match.prize,
            });
            await addDoc(collection(db, "transactions"), {
              uid: winnerUid,
              amount: match.prize,
              type: "credit",
              reason: `Match Win: ${match.matchName}`,
              createdAt: serverTimestamp(),
              status: "approved",
            });
            await updateDoc(doc(db, "matches", match.id), { isPaid: true });
            toast.success(`Match ended! Prize sent to ${winnerName} 🏆`);
            return;
          }
        }
        toast.success("Match ended! Select a winner to pay out prize.");
      } else {
        toast.success(status === "live" ? "Match started!" : "Status updated");
      }
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function saveRoom() {
    setSaving(true);
    try {
      await updateDoc(doc(db, "matches", match.id), {
        roomId,
        password: roomPass,
      });
      toast.success("Room credentials saved!");
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  const matchTimeDate = match.matchTime?.toDate
    ? match.matchTime.toDate()
    : null;
  const gameLabel = match.gameType === "BGMI" ? "🎮 BGMI" : "🔥 FF";

  return (
    <div
      className="border-b border-border last:border-0 pb-3 mb-3 last:pb-0 last:mb-0"
      data-ocid={`admin.match_control.${index}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <p className="font-display font-bold text-sm text-foreground truncate">
              {match.matchName}
            </p>
            <span className="text-[10px] text-muted-foreground bg-secondary border border-border px-1.5 py-0.5 rounded">
              {gameLabel}
            </span>
            {matchStatusBadge(match.status)}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-mono ${statusColor}`}>
              {match.status.toUpperCase()}
            </span>
            <span className="text-xs text-muted-foreground">
              • Fee: {match.entryFee} | Prize: {match.prize}
            </span>
            {matchTimeDate && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock size={10} />
                {matchTimeDate.toLocaleString("en-IN", {
                  day: "numeric",
                  month: "short",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </span>
            )}
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 shrink-0"
          data-ocid={`admin.match_expand_button.${index}`}
          onClick={() => setExpanded(!expanded)}
        >
          <Settings size={14} />
        </Button>
      </div>
      {expanded && (
        <div className="space-y-2 bg-secondary rounded-md p-3">
          <div className="flex flex-wrap gap-2">
            {match.status === "upcoming" && (
              <Button
                type="button"
                size="sm"
                className="h-7 text-xs bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30"
                data-ocid={`admin.start_match_button.${index}`}
                onClick={() => setStatus("live")}
              >
                ▶ Start Match
              </Button>
            )}
            {match.status !== "completed" && (
              <Button
                type="button"
                size="sm"
                variant="destructive"
                className="h-7 text-xs"
                data-ocid={`admin.end_match_button.${index}`}
                onClick={() => setStatus("completed")}
              >
                ■ End Match
              </Button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input
              className="h-8 text-xs"
              data-ocid={`admin.room_id_edit.${index}`}
              placeholder="Room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
            />
            <Input
              className="h-8 text-xs"
              data-ocid={`admin.room_pass_edit.${index}`}
              placeholder="Password"
              value={roomPass}
              onChange={(e) => setRoomPass(e.target.value)}
            />
          </div>
          <Button
            type="button"
            size="sm"
            className="w-full h-8 text-xs cta-crimson"
            data-ocid={`admin.set_room_button.${index}`}
            disabled={saving}
            onClick={saveRoom}
          >
            {saving ? "Saving..." : "Set Room Credentials"}
          </Button>
          <WinnersPanel match={match} index={index} />
        </div>
      )}
    </div>
  );
}

// ── Matches Tab ────────────────────────────────────────────────────────────────

function MatchesTab() {
  const matches = useAllMatches();
  return (
    <section className="space-y-4" data-ocid="admin.matches_section">
      <CreateMatchForm />
      {matches.length > 0 && (
        <Card className="elevated-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display">
              Manage Matches
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div data-ocid="admin.match_controls_list">
              {matches.map((m, i) => (
                <MatchControlRow key={m.id} match={m} index={i + 1} />
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  );
}

// ── Deposit Card ───────────────────────────────────────────────────────────────

function DepositCard({
  req,
  index,
  processing,
  onApprove,
  onReject,
}: {
  req: DepositRequest & { id: string };
  index: number;
  processing: string | null;
  onApprove: (req: DepositRequest & { id: string }) => void;
  onReject: (req: DepositRequest & { id: string }) => void;
}) {
  const createdDate = tsToDate(req.createdAt);
  const isProcessing = processing === req.id;

  return (
    <div
      className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-sm"
      data-ocid={`admin.deposit_item.${index}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold shrink-0">
              User:
            </span>
            <span
              className="font-mono text-xs text-foreground truncate"
              title={req.userId}
            >
              {req.userId
                ? req.userId.length > 22
                  ? `${req.userId.slice(0, 22)}…`
                  : req.userId
                : "Unknown"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
            <div>
              <span className="text-muted-foreground">Original: </span>
              <span className="text-foreground">₹{req.original_amount}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Code: </span>
              <span className="text-foreground">+{req.unique_code}</span>
            </div>
            <div className="col-span-2 flex items-center gap-1">
              <span className="text-muted-foreground">Final: </span>
              <span className="font-bold text-accent">₹{req.final_amount}</span>
            </div>
            <div className="col-span-2">
              <span className="text-muted-foreground">UTR: </span>
              <span className="font-mono text-foreground select-all">
                {req.utr}
              </span>
            </div>
          </div>
          <p className="text-muted-foreground text-[11px]">
            {formatDate(createdDate)}
          </p>
          {req.screenshot_url && (
            <a
              href={req.screenshot_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
              data-ocid={`admin.deposit_screenshot_link.${index}`}
            >
              <ExternalLink size={11} />
              View Screenshot
            </a>
          )}
        </div>
        <div className="shrink-0 text-right">
          <p className="font-mono font-bold text-accent text-xl leading-tight">
            ₹{req.final_amount}
          </p>
          <p className="text-muted-foreground text-[11px]">Final Amount</p>
          {req.screenshot_url && (
            <a
              href={req.screenshot_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={req.screenshot_url}
                alt="Payment screenshot"
                className="mt-2 w-16 h-16 object-cover rounded-md border border-border cursor-pointer hover:opacity-80 transition-opacity"
              />
            </a>
          )}
        </div>
      </div>
      <div className="h-px bg-border" />
      <div className="flex gap-2">
        <Button
          size="sm"
          className="flex-1 h-9 bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30 gap-1.5 text-xs font-semibold transition-colors"
          data-ocid={`admin.approve_deposit_button.${index}`}
          disabled={isProcessing}
          onClick={() => onApprove(req)}
        >
          {isProcessing ? (
            <>
              <span className="w-3 h-3 border border-t-transparent border-green-400/60 rounded-full animate-spin" />{" "}
              Approving…
            </>
          ) : (
            <>
              <CheckCircle size={13} /> Approve ✅
            </>
          )}
        </Button>
        <Button
          size="sm"
          variant="destructive"
          className="flex-1 h-9 gap-1.5 text-xs font-semibold"
          data-ocid={`admin.reject_deposit_button.${index}`}
          disabled={isProcessing}
          onClick={() => onReject(req)}
        >
          {isProcessing ? (
            <>
              <span className="w-3 h-3 border border-t-transparent border-destructive-foreground/60 rounded-full animate-spin" />{" "}
              Rejecting…
            </>
          ) : (
            <>
              <XCircle size={13} /> Reject ❌
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

// ── Deposits Tab ──────────────────────────────────────────────────────────────

function DepositsTab() {
  const currentUser = useAppStore((s) => s.user);
  const [requests, setRequests] = useState<(DepositRequest & { id: string })[]>(
    [],
  );
  const [allRequests, setAllRequests] = useState<
    (DepositRequest & { id: string })[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, "deposit_requests"),
      where("status", "==", "pending"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, async (snap) => {
      const now = Date.now();
      const docs = snap.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as DepositRequest & { id: string },
      );

      // Auto-expire requests older than 10 minutes
      for (const req of docs) {
        const createdMs = tsToDate(req.createdAt)?.getTime() ?? 0;
        if (createdMs > 0 && now - createdMs > 10 * 60 * 1000) {
          try {
            await updateDoc(doc(db, "deposit_requests", req.id), {
              status: "expired",
            });
          } catch {
            /* ignore */
          }
        }
      }

      const stillPending = docs.filter((r) => {
        const createdMs = tsToDate(r.createdAt)?.getTime() ?? 0;
        return createdMs === 0 || now - createdMs <= 10 * 60 * 1000;
      });

      setRequests(stillPending);
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!showHistory) return;
    const q = query(
      collection(db, "deposit_requests"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, (snap) => {
      setAllRequests(
        snap.docs.map(
          (d) => ({ id: d.id, ...d.data() }) as DepositRequest & { id: string },
        ),
      );
    });
    return unsub;
  }, [showHistory]);

  async function handleApprove(req: DepositRequest & { id: string }) {
    if (!currentUser) return;
    const confirmed = window.confirm(
      `Have you received exactly ₹${req.final_amount} in UPI?\n\nUser ID: ${req.userId}\nFinal Amount: ₹${req.final_amount}\nUTR: ${req.utr}`,
    );
    if (!confirmed) return;
    setProcessing(req.id);
    try {
      // Credit original_amount (not final_amount) to user coins
      await updateDoc(doc(db, "deposit_requests", req.id), {
        status: "approved",
        approvedAt: serverTimestamp(),
        credited: true,
      });
      await updateDoc(doc(db, "users", req.userId), {
        coins: increment(req.original_amount),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: req.userId,
        action: "approve_deposit",
        requestId: req.id,
        collection: "deposit_requests",
        amount: req.original_amount,
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.success(`Deposit approved! ${req.original_amount} coins credited.`);
    } catch {
      toast.error("Failed to approve deposit");
    } finally {
      setProcessing(null);
    }
  }

  async function handleReject(req: DepositRequest & { id: string }) {
    if (!currentUser) return;
    const reason = window.prompt("Reason for rejection (optional):") ?? "";
    setProcessing(req.id);
    try {
      await updateDoc(doc(db, "deposit_requests", req.id), {
        status: "rejected",
        rejectedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: req.userId,
        action: "reject_deposit",
        requestId: req.id,
        collection: "deposit_requests",
        reason: reason,
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.success("Deposit rejected.");
    } catch {
      toast.error("Failed to reject deposit");
    } finally {
      setProcessing(null);
    }
  }

  const historyList = showHistory
    ? allRequests.filter((r) => r.status !== "pending")
    : [];

  return (
    <section className="space-y-4" data-ocid="admin.deposits_section">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
          Pending Deposit Requests
          {requests.length > 0 && (
            <Badge className="bg-yellow-600/20 text-yellow-400 border border-yellow-600/40 text-xs px-2">
              {requests.length}
            </Badge>
          )}
        </h2>
      </div>

      <div className="rounded-lg border border-yellow-600/30 bg-yellow-600/5 p-3 text-xs text-yellow-400 flex items-start gap-2">
        <Shield size={14} className="shrink-0 mt-0.5" />
        <span>
          ⚠️ Only approve if you've received the exact amount in UPI. Fake
          payments will result in account ban.
        </span>
      </div>

      {loading ? (
        <div className="space-y-3" data-ocid="admin.deposits_loading_state">
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      ) : requests.length === 0 ? (
        <Card className="elevated-card">
          <CardContent className="py-10 flex flex-col items-center gap-2">
            <CheckCircle size={32} className="text-muted-foreground/40" />
            <p
              className="text-muted-foreground text-sm text-center"
              data-ocid="admin.deposits_empty_state"
            >
              No Pending Deposits
            </p>
            <p className="text-muted-foreground/60 text-xs text-center">
              All deposits have been reviewed
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3" data-ocid="admin.deposits_list">
          {requests.map((req, i) => (
            <DepositCard
              key={req.id}
              req={req}
              index={i + 1}
              processing={processing}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ))}
        </div>
      )}

      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-xs"
          data-ocid="admin.deposits_history_toggle"
          onClick={() => setShowHistory(!showHistory)}
        >
          {showHistory ? "Hide History" : "Show All Deposit History"}
        </Button>
        {showHistory && historyList.length > 0 && (
          <div
            className="mt-3 space-y-2"
            data-ocid="admin.deposits_history_list"
          >
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
              History
            </p>
            {historyList.map((req, i) => (
              <div
                key={req.id}
                className={`rounded-xl border p-3 space-y-1 text-xs ${
                  req.status === "approved"
                    ? "border-green-600/30 bg-green-600/5"
                    : req.status === "expired"
                      ? "border-border bg-muted/20 opacity-60"
                      : "border-red-600/30 bg-red-600/5"
                }`}
                data-ocid={`admin.deposit_history_item.${i + 1}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-foreground/70 truncate max-w-[120px]"
                    title={req.userId}
                  >
                    {req.userId ? `${req.userId.slice(0, 16)}…` : "—"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-foreground">
                      ₹{req.final_amount}
                    </span>
                    {statusBadge(req.status)}
                  </div>
                </div>
                <div className="text-muted-foreground">
                  UTR: {req.utr} • {formatDate(tsToDate(req.createdAt))}
                </div>
              </div>
            ))}
          </div>
        )}
        {showHistory && historyList.length === 0 && (
          <p className="text-xs text-muted-foreground text-center mt-3">
            No history entries yet
          </p>
        )}
      </div>
    </section>
  );
}

// ── Withdrawals Tab ───────────────────────────────────────────────────────────

function WithdrawalsTab() {
  const currentUser = useAppStore((s) => s.user);
  const [requests, setRequests] = useState<
    (WithdrawalRequest & { id: string })[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "withdrawal_requests"),
      where("status", "==", "pending"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, (snap) => {
      const docs = snap.docs.map(
        (d) =>
          ({ id: d.id, ...d.data() }) as WithdrawalRequest & { id: string },
      );
      setRequests(docs);
      setLoading(false);
    });
    return unsub;
  }, []);

  async function handleApprove(req: WithdrawalRequest & { id: string }) {
    if (!currentUser) return;
    const confirmed = window.confirm(
      `Have you sent ₹${req.amount} to UPI ${req.upi}?\n\nUser ID: ${req.userId}\nAmount: ₹${req.amount}\nUPI: ${req.upi}`,
    );
    if (!confirmed) return;
    setProcessing(req.id);
    try {
      await updateDoc(doc(db, "users", req.userId), {
        coins: increment(-req.amount),
      });
      await updateDoc(doc(db, "withdrawal_requests", req.id), {
        status: "approved",
        paidAt: serverTimestamp(),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: req.userId,
        action: "approve_withdrawal",
        requestId: req.id,
        collection: "withdrawal_requests",
        amount: req.amount,
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.success(`Withdrawal approved! ₹${req.amount} coins deducted.`);
    } catch {
      toast.error("Failed to approve withdrawal");
    } finally {
      setProcessing(null);
    }
  }

  async function handleReject(req: WithdrawalRequest & { id: string }) {
    if (!currentUser) return;
    setProcessing(req.id);
    try {
      await updateDoc(doc(db, "withdrawal_requests", req.id), {
        status: "rejected",
        rejectedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: req.userId,
        action: "reject_withdrawal",
        requestId: req.id,
        collection: "withdrawal_requests",
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.success("Withdrawal rejected. Coins remain in user wallet.");
    } catch {
      toast.error("Failed to reject withdrawal");
    } finally {
      setProcessing(null);
    }
  }

  return (
    <section className="space-y-4" data-ocid="admin.withdrawals_section">
      <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
        Pending Withdrawal Requests
        {requests.length > 0 && (
          <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-600/40 text-xs">
            {requests.length}
          </Badge>
        )}
      </h2>

      {loading ? (
        <div className="space-y-3" data-ocid="admin.withdrawals_loading_state">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      ) : requests.length === 0 ? (
        <Card className="elevated-card">
          <CardContent className="py-10 flex flex-col items-center gap-2">
            <CheckCircle size={32} className="text-muted-foreground/40" />
            <p
              className="text-muted-foreground text-sm text-center"
              data-ocid="admin.withdrawals_empty_state"
            >
              No Pending Withdrawals
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3" data-ocid="admin.withdrawals_list">
          {requests.map((req, i) => {
            const isProcessing = processing === req.id;
            return (
              <div
                key={req.id}
                className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-sm"
                data-ocid={`admin.withdraw_item.${i + 1}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold shrink-0">
                        User:
                      </span>
                      <span
                        className="font-mono text-xs text-foreground truncate"
                        title={req.userId}
                      >
                        {req.userId
                          ? req.userId.length > 22
                            ? `${req.userId.slice(0, 22)}…`
                            : req.userId
                          : "Unknown"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold shrink-0">
                        UPI:
                      </span>
                      <span className="font-mono text-xs text-foreground select-all break-all">
                        {req.upi || "—"}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">
                      {formatDate(tsToDate(req.createdAt))}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono font-bold text-accent text-xl leading-tight">
                      ₹{req.amount}
                    </p>
                    <p className="text-muted-foreground text-[11px]">
                      to deduct on approve
                    </p>
                  </div>
                </div>
                <div className="h-px bg-border" />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 h-9 bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30 gap-1.5 text-xs font-semibold transition-colors"
                    data-ocid={`admin.approve_withdraw_button.${i + 1}`}
                    disabled={isProcessing}
                    onClick={() => handleApprove(req)}
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-3 h-3 border border-t-transparent border-green-400/60 rounded-full animate-spin" />{" "}
                        Approving…
                      </>
                    ) : (
                      <>
                        <CheckCircle size={13} /> Approve ✅
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1 h-9 gap-1.5 text-xs font-semibold"
                    data-ocid={`admin.reject_withdraw_button.${i + 1}`}
                    disabled={isProcessing}
                    onClick={() => handleReject(req)}
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-3 h-3 border border-t-transparent border-destructive-foreground/60 rounded-full animate-spin" />{" "}
                        Rejecting…
                      </>
                    ) : (
                      <>
                        <XCircle size={13} /> Reject ❌
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ── Kills Tab ─────────────────────────────────────────────────────────────────

function KillsTab() {
  const currentUser = useAppStore((s) => s.user);
  const [submissions, setSubmissions] = useState<
    (KillSubmission & { id: string })[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "kills_submissions"),
      where("status", "==", "pending"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, (snap) => {
      setSubmissions(
        snap.docs.map(
          (d) => ({ id: d.id, ...d.data() }) as KillSubmission & { id: string },
        ),
      );
      setLoading(false);
    });
    return unsub;
  }, []);

  async function handleApprove(sub: KillSubmission & { id: string }) {
    if (!currentUser) return;
    const confirmed = window.confirm(
      `Approve ${sub.kills} kills for ${sub.coinsEarned} coins to user ${sub.userId.slice(0, 16)}…?`,
    );
    if (!confirmed) return;
    setProcessing(sub.id);
    try {
      await updateDoc(doc(db, "users", sub.userId), {
        coins: increment(sub.coinsEarned),
      });
      await updateDoc(doc(db, "kills_submissions", sub.id), {
        status: "approved",
        approvedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: sub.userId,
        action: "approve_kills",
        requestId: sub.id,
        collection: "kills_submissions",
        amount: sub.coinsEarned,
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.success(`Kills approved, ${sub.coinsEarned} coins credited.`);
    } catch {
      toast.error("Failed to approve kills");
    } finally {
      setProcessing(null);
    }
  }

  async function handleReject(sub: KillSubmission & { id: string }) {
    if (!currentUser) return;
    setProcessing(sub.id);
    try {
      await updateDoc(doc(db, "kills_submissions", sub.id), {
        status: "rejected",
        rejectedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "action_logs"), {
        adminUserId: currentUser.uid,
        adminEmail: currentUser.email,
        targetUserId: sub.userId,
        action: "reject_kills",
        requestId: sub.id,
        collection: "kills_submissions",
        timestamp: serverTimestamp(),
      } as Omit<ActionLog, "id">);
      toast.info("Submission rejected.");
    } catch {
      toast.error("Failed to reject submission");
    } finally {
      setProcessing(null);
    }
  }

  return (
    <section className="space-y-4" data-ocid="admin.kills_section">
      <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
        <Skull size={15} className="text-accent" />
        Kill Submissions
        {submissions.length > 0 && (
          <Badge className="bg-yellow-600/20 text-yellow-400 border border-yellow-600/40 text-xs px-2">
            {submissions.length}
          </Badge>
        )}
      </h2>

      {loading ? (
        <div className="space-y-3" data-ocid="admin.kills_loading_state">
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      ) : submissions.length === 0 ? (
        <Card className="elevated-card">
          <CardContent className="py-10 flex flex-col items-center gap-2">
            <Skull size={32} className="text-muted-foreground/40" />
            <p
              className="text-muted-foreground text-sm text-center"
              data-ocid="admin.kills_empty_state"
            >
              No Pending Kill Submissions
            </p>
            <p className="text-muted-foreground/60 text-xs text-center">
              All submissions have been reviewed
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3" data-ocid="admin.kills_list">
          {submissions.map((sub, i) => {
            const isProcessing = processing === sub.id;
            return (
              <div
                key={sub.id}
                className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-sm"
                data-ocid={`admin.kill_item.${i + 1}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold shrink-0">
                        User:
                      </span>
                      <span
                        className="font-mono text-xs text-foreground truncate"
                        title={sub.userId}
                      >
                        {sub.userId.length > 22
                          ? `${sub.userId.slice(0, 22)}…`
                          : sub.userId}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold shrink-0">
                        Match:
                      </span>
                      <span className="font-mono text-xs text-foreground truncate">
                        {sub.matchId.length > 20
                          ? `${sub.matchId.slice(0, 20)}…`
                          : sub.matchId}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span>
                        <span className="text-muted-foreground">Kills: </span>
                        <span className="font-bold text-foreground">
                          {sub.kills} 💀
                        </span>
                      </span>
                      <span>
                        <span className="text-muted-foreground">Earn: </span>
                        <span className="font-bold text-accent">
                          +{sub.coinsEarned} coins
                        </span>
                      </span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">
                      {formatDate(tsToDate(sub.createdAt))}
                    </p>
                    {sub.screenshotUrl && (
                      <a
                        href={sub.screenshotUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
                        data-ocid={`admin.kill_screenshot_link.${i + 1}`}
                      >
                        <ExternalLink size={11} />
                        View Screenshot
                      </a>
                    )}
                  </div>
                  {sub.screenshotUrl && (
                    <a
                      href={sub.screenshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0"
                    >
                      <img
                        src={sub.screenshotUrl}
                        alt="Kill proof"
                        className="w-16 h-16 object-cover rounded-md border border-border cursor-pointer hover:opacity-80 transition-opacity"
                      />
                    </a>
                  )}
                </div>
                <div className="h-px bg-border" />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 h-9 bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30 gap-1.5 text-xs font-semibold transition-colors"
                    data-ocid={`admin.approve_kill_button.${i + 1}`}
                    disabled={isProcessing}
                    onClick={() => handleApprove(sub)}
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-3 h-3 border border-t-transparent border-green-400/60 rounded-full animate-spin" />{" "}
                        Approving…
                      </>
                    ) : (
                      <>
                        <CheckCircle size={13} /> Approve ✅
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1 h-9 gap-1.5 text-xs font-semibold"
                    data-ocid={`admin.reject_kill_button.${i + 1}`}
                    disabled={isProcessing}
                    onClick={() => handleReject(sub)}
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-3 h-3 border border-t-transparent border-destructive-foreground/60 rounded-full animate-spin" />{" "}
                        Rejecting…
                      </>
                    ) : (
                      <>
                        <XCircle size={13} /> Reject ❌
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ── Users Tab ─────────────────────────────────────────────────────────────────

function UsersTab() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snap) => {
      setUsers(
        snap.docs.map((d) => ({
          uid: d.id,
          name: d.data().name ?? "",
          email: d.data().email ?? "",
          coins: d.data().coins ?? 0,
          isAdmin: d.data().isAdmin ?? false,
          createdAt: tsToDate(d.data().createdAt),
        })),
      );
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = search.trim()
    ? users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase()),
      )
    : users;

  return (
    <section className="space-y-4" data-ocid="admin.users_section">
      <div className="flex items-center gap-2">
        <h2 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
          <Users size={14} className="text-accent" />
          Registered Players
        </h2>
        {users.length > 0 && (
          <Badge className="bg-accent/20 text-accent border-accent/40 text-xs">
            {users.length}
          </Badge>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <Input
          data-ocid="admin.users_search_input"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 text-sm"
        />
      </div>

      <Card className="elevated-card">
        <CardContent className="py-2">
          {loading ? (
            <div
              className="space-y-3 py-2"
              data-ocid="admin.users_loading_state"
            >
              {["a", "b", "c"].map((k) => (
                <Skeleton key={k} className="h-14 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p
              className="text-muted-foreground text-sm text-center py-6"
              data-ocid="admin.users_empty_state"
            >
              {search
                ? "No users match your search"
                : "No users registered yet"}
            </p>
          ) : (
            <div data-ocid="admin.users_list">
              {filtered.map((u, i) => (
                <div
                  key={u.uid}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  data-ocid={`admin.user_item.${i + 1}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-sm text-foreground truncate">
                        {u.name}
                      </p>
                      {u.isAdmin && (
                        <Badge className="bg-accent/20 text-accent border-accent/40 text-[10px] shrink-0">
                          Admin
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-xs truncate">
                      {u.email}
                    </p>
                    <p className="text-muted-foreground text-[10px] font-mono truncate">
                      {u.uid.slice(0, 20)}…
                    </p>
                    {u.createdAt && (
                      <p className="text-muted-foreground/60 text-[10px]">
                        Joined:{" "}
                        {u.createdAt.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <p className="font-mono font-bold text-accent">
                      {u.coins.toLocaleString()}
                    </p>
                    <p className="text-muted-foreground text-[10px]">coins</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

// ── Audit Trail Tab ───────────────────────────────────────────────────────────

interface AuditEntry {
  id: string;
  adminEmail: string;
  action: string;
  targetUserId: string;
  amount?: number;
  reason?: string;
  timestamp: Date | null;
}

function AuditTrailTab() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "action_logs"),
      orderBy("timestamp", "desc"),
      limit(50),
    );
    const unsub = onSnapshot(q, (snap) => {
      setLogs(
        snap.docs.map((d) => ({
          id: d.id,
          adminEmail: (d.data().adminEmail ??
            d.data().adminUserId ??
            "Unknown") as string,
          action: (d.data().action ?? "") as string,
          targetUserId: (d.data().targetUserId ?? "") as string,
          amount: d.data().amount as number | undefined,
          reason: d.data().reason as string | undefined,
          timestamp: tsToDate(d.data().timestamp),
        })),
      );
      setLoading(false);
    });
    return unsub;
  }, []);

  return (
    <section className="space-y-4" data-ocid="admin.audit_trail_section">
      <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
        <FileText size={15} className="text-accent" />
        Audit Trail
        {logs.length > 0 && (
          <Badge className="bg-accent/20 text-accent border-accent/40 text-xs">
            {logs.length}
          </Badge>
        )}
      </h2>

      {loading ? (
        <div className="space-y-2" data-ocid="admin.audit_loading_state">
          {[1, 2, 3].map((k) => (
            <Skeleton key={k} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      ) : logs.length === 0 ? (
        <Card className="elevated-card">
          <CardContent className="py-10 flex flex-col items-center gap-2">
            <FileText size={28} className="text-muted-foreground/30" />
            <p
              className="text-muted-foreground text-sm text-center"
              data-ocid="admin.audit_empty_state"
            >
              No audit trail entries yet
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2" data-ocid="admin.audit_list">
          {logs.map((log, i) => {
            const isApprove = log.action.startsWith("approve");
            return (
              <div
                key={log.id}
                className={`rounded-lg border p-3 space-y-1 text-xs ${
                  isApprove
                    ? "border-green-600/20 bg-green-600/5"
                    : "border-red-600/20 bg-red-600/5"
                }`}
                data-ocid={`admin.audit_item.${i + 1}`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`font-semibold ${isApprove ? "text-green-400" : "text-red-400"}`}
                  >
                    {actionLabel(log.action)}
                  </span>
                  <span className="text-muted-foreground text-[10px]">
                    {formatDate(log.timestamp)}
                  </span>
                </div>
                <div className="flex items-center gap-3 flex-wrap text-muted-foreground">
                  <span>
                    <span className="font-medium text-foreground/60">
                      Admin:
                    </span>{" "}
                    <span className="font-mono">
                      {log.adminEmail.length > 28
                        ? `${log.adminEmail.slice(0, 28)}…`
                        : log.adminEmail}
                    </span>
                  </span>
                  <span>
                    <span className="font-medium text-foreground/60">
                      User:
                    </span>{" "}
                    <span className="font-mono">
                      {log.targetUserId.slice(0, 16)}…
                    </span>
                  </span>
                  {log.amount != null && (
                    <span>
                      <span className="font-medium text-foreground/60">
                        Amount:
                      </span>{" "}
                      <span className="font-mono text-accent font-bold">
                        ₹{log.amount}
                      </span>
                    </span>
                  )}
                  {log.reason && (
                    <span>
                      <span className="font-medium text-foreground/60">
                        Reason:
                      </span>{" "}
                      {log.reason}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ── Add Coins Tab ──────────────────────────────────────────────────────────────

function AddCoinsTab() {
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [selectedUid, setSelectedUid] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("Admin Bonus");
  const [amountError, setAmountError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snap) => {
      setUsers(
        snap.docs.map((d) => ({
          uid: d.id,
          name: d.data().name ?? "",
          email: d.data().email ?? "",
          coins: d.data().coins ?? 0,
          isAdmin: d.data().isAdmin ?? false,
          createdAt: tsToDate(d.data().createdAt),
        })),
      );
      setUsersLoading(false);
    });
    return unsub;
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(amount);
    if (!Number.isInteger(n) || n <= 0) {
      setAmountError("Enter a positive whole number");
      return;
    }
    if (!selectedUid) {
      toast.error("Select a user");
      return;
    }
    setSubmitting(true);
    try {
      const snap = await getDocs(collection(db, "users"));
      const uDoc = snap.docs.find((d) => d.id === selectedUid);
      if (uDoc) {
        await updateDoc(doc(db, "users", selectedUid), {
          coins: (uDoc.data().coins ?? 0) + n,
        });
        await addDoc(collection(db, "transactions"), {
          uid: selectedUid,
          amount: n,
          type: "credit",
          reason: reason.trim() || "Admin Bonus",
          createdAt: serverTimestamp(),
          status: "approved",
        });
        toast.success(`${n} coins added successfully!`);
        setAmount("");
        setReason("Admin Bonus");
        setSelectedUid("");
        setAmountError(null);
      }
    } catch {
      toast.error("Failed to add coins");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="space-y-4" data-ocid="admin.add_coins_section">
      <h2 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
        <Plus size={14} className="text-accent" />
        Add Coins to User
      </h2>
      <Card className="elevated-card">
        <CardContent className="p-4">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="add-coins-user">Select Player</Label>
              {usersLoading ? (
                <Skeleton className="h-10 w-full rounded-md" />
              ) : (
                <select
                  id="add-coins-user"
                  data-ocid="admin.add_coins_user_select"
                  value={selectedUid}
                  onChange={(e) => setSelectedUid(e.target.value)}
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                >
                  <option value="">— Select a player —</option>
                  {users.map((u) => (
                    <option key={u.uid} value={u.uid}>
                      {u.name} — {u.coins} coins
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="add-coins-amount">Amount (coins)</Label>
              <Input
                id="add-coins-amount"
                type="number"
                inputMode="numeric"
                data-ocid="admin.add_coins_amount_input"
                placeholder="e.g. 100"
                value={amount}
                min={1}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setAmountError(null);
                }}
                onBlur={() => {
                  if (
                    amount &&
                    (Number(amount) <= 0 || !Number.isInteger(Number(amount)))
                  )
                    setAmountError("Must be a positive whole number");
                }}
                className={amountError ? "border-destructive" : ""}
                disabled={submitting}
              />
              {amountError && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="admin.add_coins_amount_field_error"
                >
                  {amountError}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="add-coins-reason">Reason</Label>
              <Input
                id="add-coins-reason"
                data-ocid="admin.add_coins_reason_input"
                placeholder="Admin Bonus"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={submitting}
              />
            </div>
            <Button
              type="submit"
              data-ocid="admin.add_coins_submit_button"
              className="w-full cta-crimson"
              disabled={submitting || !selectedUid}
            >
              {submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-t-transparent border-accent-foreground/50 rounded-full animate-spin mr-2" />{" "}
                  Adding…
                </>
              ) : (
                <>
                  <Plus size={14} className="mr-2" /> Add{" "}
                  {amount ? `${amount} ` : ""}Coins
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

// ── Earnings Tab ──────────────────────────────────────────────────────────────

interface EarningEntry {
  id: string;
  type: string;
  amount: number;
  createdAt: Date | null;
}

function EarningsTab() {
  const [earnings, setEarnings] = useState<EarningEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "adminEarnings"), (snap) => {
      setEarnings(
        snap.docs.map((d) => ({
          id: d.id,
          type: d.data().type ?? "commission",
          amount: d.data().amount ?? 0,
          createdAt: tsToDate(d.data().createdAt),
        })),
      );
      setLoading(false);
    });
    return unsub;
  }, []);

  const commission = earnings
    .filter((e) => e.type === "commission")
    .reduce((s, e) => s + e.amount, 0);
  const withdrawalFees = earnings
    .filter((e) => e.type === "withdrawal_fee")
    .reduce((s, e) => s + e.amount, 0);
  const totalEntries = earnings.filter((e) => e.type === "commission").length;
  const netEarnings = commission + withdrawalFees;

  const statCards = [
    {
      label: "Commission Earned (15%)",
      value: commission,
      Icon: TrendingUp,
      isCoin: true,
    },
    {
      label: "Withdrawal Fees (₹5 each)",
      value: withdrawalFees,
      Icon: DollarSign,
      isCoin: true,
    },
    {
      label: "Total Match Entries",
      value: totalEntries,
      Icon: Trophy,
      isCoin: false,
    },
    {
      label: "Net Earnings",
      value: netEarnings,
      Icon: TrendingUp,
      isCoin: true,
    },
  ];

  return (
    <section className="space-y-4" data-ocid="admin.earnings_section">
      <h2 className="font-display font-bold text-sm text-accent uppercase tracking-wide flex items-center gap-2">
        <TrendingUp size={14} /> Earnings Dashboard
      </h2>
      {loading ? (
        <div className="space-y-3" data-ocid="admin.earnings_loading_state">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="grid grid-cols-1 gap-3"
          data-ocid="admin.earnings_cards"
        >
          {statCards.map(({ label, value, Icon, isCoin }) => (
            <Card key={label} className="elevated-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">
                    {label}
                  </p>
                  <p className="font-mono font-bold text-2xl text-accent">
                    {value.toLocaleString()}
                    {isCoin ? " coins" : ""}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

// ── Admin Dashboard ───────────────────────────────────────────────────────────

export default function AdminPage() {
  const user = useAppStore((s) => s.user);

  if (!isAdminUser(user)) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/30 flex items-center justify-center mb-4">
          <Shield size={28} className="text-destructive" />
        </div>
        <h1 className="font-display font-bold text-xl text-foreground mb-2">
          Access Denied
        </h1>
        <p className="text-muted-foreground text-sm">
          This panel is only available to administrators.
        </p>
        <p className="text-muted-foreground/60 text-xs mt-1">
          Contact admin@asgaming.com for access.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.page">
      <div className="flex items-center gap-3 pb-1">
        <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
          <Shield size={18} className="text-accent" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl text-foreground leading-tight">
            Admin Dashboard
          </h1>
          <p className="text-xs text-muted-foreground">Full control panel</p>
        </div>
        <Badge className="bg-accent/20 text-accent border-accent/40 text-xs ml-auto shrink-0">
          Active
        </Badge>
      </div>

      <Tabs defaultValue="deposits" data-ocid="admin.panel_tabs">
        <TabsList className="w-full grid grid-cols-8 h-10 text-[10px]">
          <TabsTrigger
            value="matches"
            className="text-[10px]"
            data-ocid="admin.tab.matches"
          >
            Matches
          </TabsTrigger>
          <TabsTrigger
            value="deposits"
            className="text-[10px]"
            data-ocid="admin.tab.deposits"
          >
            Deposits
          </TabsTrigger>
          <TabsTrigger
            value="withdrawals"
            className="text-[10px]"
            data-ocid="admin.tab.withdrawals"
          >
            Withdraw
          </TabsTrigger>
          <TabsTrigger
            value="kills"
            className="text-[10px]"
            data-ocid="admin.tab.kills"
          >
            Kills
          </TabsTrigger>
          <TabsTrigger
            value="users"
            className="text-[10px]"
            data-ocid="admin.tab.users"
          >
            Users
          </TabsTrigger>
          <TabsTrigger
            value="audit"
            className="text-[10px]"
            data-ocid="admin.tab.audit"
          >
            Audit
          </TabsTrigger>
          <TabsTrigger
            value="addcoins"
            className="text-[10px]"
            data-ocid="admin.tab.addcoins"
          >
            +Coins
          </TabsTrigger>
          <TabsTrigger
            value="earnings"
            className="text-[10px]"
            data-ocid="admin.tab.earnings"
          >
            Earnings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="matches" className="mt-4">
          <MatchesTab />
        </TabsContent>
        <TabsContent value="deposits" className="mt-4">
          <DepositsTab />
        </TabsContent>
        <TabsContent value="withdrawals" className="mt-4">
          <WithdrawalsTab />
        </TabsContent>
        <TabsContent value="kills" className="mt-4">
          <KillsTab />
        </TabsContent>
        <TabsContent value="users" className="mt-4">
          <UsersTab />
        </TabsContent>
        <TabsContent value="audit" className="mt-4">
          <AuditTrailTab />
        </TabsContent>
        <TabsContent value="addcoins" className="mt-4">
          <AddCoinsTab />
        </TabsContent>
        <TabsContent value="earnings" className="mt-4">
          <EarningsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
