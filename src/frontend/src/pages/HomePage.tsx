import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Clock,
  Flame,
  KeyRound,
  Lock,
  Radio,
  Shield,
  Sword,
  Trophy,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  addDoc,
  collection,
  db,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "../firebase";
import { useMatches, useUserData } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type { Match } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatMatchTime(
  ts: { toDate?: () => Date } | null | undefined,
): string | null {
  if (!ts || typeof ts.toDate !== "function") return null;
  const d = ts.toDate();
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function getDisplayStatus(match: Match): "live" | "upcoming" | "completed" {
  if (match.status === "completed") return "completed";
  if (!match.matchTime || typeof match.matchTime.toDate !== "function")
    return match.status;
  const matchDate = match.matchTime.toDate();
  const now = new Date();
  if (now >= matchDate) return "live";
  return "upcoming";
}

function getCountdown(
  ts: { toDate?: () => Date } | null | undefined,
): string | null {
  if (!ts || typeof ts.toDate !== "function") return null;
  const diff = ts.toDate().getTime() - Date.now();
  if (diff <= 0) return null;
  const totalSecs = Math.floor(diff / 1000);
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  if (hours > 0) return `${hours}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

// ─── Game Type Badge ──────────────────────────────────────────────────────────

function GameBadge({ gameType }: { gameType: "BGMI" | "FreeFire" }) {
  if (gameType === "BGMI") {
    return (
      <Badge className="bg-blue-900/60 text-blue-300 border border-blue-700/50 text-xs font-bold uppercase tracking-wide">
        🎯 BGMI
      </Badge>
    );
  }
  return (
    <Badge className="bg-orange-900/60 text-orange-300 border border-orange-700/50 text-xs font-bold uppercase tracking-wide">
      🔥 Free Fire
    </Badge>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({
  status,
}: { status: "live" | "upcoming" | "completed" }) {
  if (status === "live")
    return (
      <Badge className="bg-accent/20 text-accent border border-accent/40 text-xs font-bold uppercase">
        <Radio size={9} className="mr-1 animate-pulse" /> LIVE
      </Badge>
    );
  if (status === "upcoming")
    return (
      <Badge
        variant="outline"
        className="border-border text-muted-foreground text-xs uppercase"
      >
        <Zap size={9} className="mr-1" /> UPCOMING
      </Badge>
    );
  return (
    <Badge
      variant="outline"
      className="border-border text-muted-foreground text-xs uppercase opacity-50"
    >
      DONE
    </Badge>
  );
}

// ─── Room Credentials ─────────────────────────────────────────────────────────

function RoomCredentials({
  match,
  displayStatus,
}: { match: Match; displayStatus: "live" | "upcoming" | "completed" }) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedPw, setCopiedPw] = useState(false);

  if (displayStatus !== "live") return null;

  function copyText(text: string, setter: (v: boolean) => void) {
    navigator.clipboard.writeText(text).then(() => {
      setter(true);
      setTimeout(() => setter(false), 1500);
    });
  }

  return (
    <div
      className="mt-3 rounded-lg border border-accent/40 bg-accent/5 p-3 space-y-2"
      data-ocid="home.room_credentials"
    >
      <div className="flex items-center gap-2 mb-1">
        <KeyRound size={12} className="text-accent" />
        <span className="text-xs font-bold text-accent uppercase tracking-wider">
          Room Credentials
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-background/60 rounded p-2 border border-border">
          <p className="text-xs text-muted-foreground mb-0.5">Room ID</p>
          <p className="font-mono text-sm font-bold text-foreground break-all">
            {match.roomId || "—"}
          </p>
          {match.roomId && (
            <button
              type="button"
              className="text-xs text-accent mt-1 hover:underline"
              onClick={() => copyText(match.roomId, setCopiedId)}
            >
              {copiedId ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
        <div className="bg-background/60 rounded p-2 border border-border">
          <p className="text-xs text-muted-foreground mb-0.5">Password</p>
          <p className="font-mono text-sm font-bold text-foreground break-all">
            {match.password || "—"}
          </p>
          {match.password && (
            <button
              type="button"
              className="text-xs text-accent mt-1 hover:underline"
              onClick={() => copyText(match.password, setCopiedPw)}
            >
              {copiedPw ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Match Card ───────────────────────────────────────────────────────────────

interface MatchCardProps {
  match: Match;
  index: number;
  userCoins: number;
  userId: string;
  userName: string;
}

function MatchCard({
  match,
  index,
  userCoins,
  userId,
  userName,
}: MatchCardProps) {
  const [hasJoined, setHasJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const displayStatus = getDisplayStatus(match);
  const isLive = displayStatus === "live";
  const isCompleted = displayStatus === "completed";
  const canAfford = userCoins >= match.entryFee;

  // Tick every second for live countdown
  useEffect(() => {
    if (displayStatus === "upcoming" && match.matchTime) {
      intervalRef.current = setInterval(() => setTick((t) => t + 1), 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [displayStatus, match.matchTime]);

  const countdown =
    displayStatus === "upcoming" ? getCountdown(match.matchTime) : null;
  void tick; // suppress unused lint

  // Real-time participant check
  useEffect(() => {
    if (!userId) return;
    const q = query(
      collection(db, "participants"),
      where("matchId", "==", match.id),
      where("uid", "==", userId),
    );
    const unsub = onSnapshot(q, (snap) => setHasJoined(!snap.empty));
    return unsub;
  }, [match.id, userId]);

  async function handleJoin() {
    if (joining) return;
    setJoining(true);
    try {
      // Final duplicate check
      const dupSnap = await getDocs(
        query(
          collection(db, "participants"),
          where("matchId", "==", match.id),
          where("uid", "==", userId),
        ),
      );
      if (!dupSnap.empty) {
        toast.error("You have already joined this match.");
        setHasJoined(true);
        return;
      }
      // Re-fetch latest coins to prevent race condition
      const userSnap = await getDocs(
        query(collection(db, "users"), where("uid", "==", userId)),
      );
      let latestCoins = userCoins;
      if (!userSnap.empty)
        latestCoins = userSnap.docs[0].data().coins ?? userCoins;
      if (latestCoins < match.entryFee) {
        toast.error(
          `Insufficient Balance. You need ${match.entryFee} coins to join.`,
        );
        return;
      }
      // Deduct coins
      await updateDoc(doc(db, "users", userId), {
        coins: latestCoins - match.entryFee,
      });
      // Add participant record
      await addDoc(collection(db, "participants"), {
        matchId: match.id,
        uid: userId,
        name: userName,
        status: "joined",
        isWinner: false,
      });
      // Transaction log
      await addDoc(collection(db, "transactions"), {
        uid: userId,
        amount: match.entryFee,
        type: "debit",
        reason: `Match Join: ${match.matchName}`,
        createdAt: serverTimestamp(),
        status: "approved",
      });
      toast.success(
        `🎮 Joined "${match.matchName}" — ${match.entryFee} coins deducted!`,
      );
      setHasJoined(true);
    } catch (err) {
      console.error("Join error:", err);
      toast.error("Failed to join match. Please try again.");
    } finally {
      setJoining(false);
    }
  }

  const matchTimeStr = formatMatchTime(match.matchTime);

  return (
    <Card
      className={`elevated-card overflow-hidden transition-smooth ${
        isLive
          ? "border-accent/60 shadow-[0_0_18px_-4px_oklch(0.55_0.22_25/0.45)]"
          : isCompleted
            ? "opacity-55"
            : "hover:border-border/80"
      }`}
      data-ocid={`home.match_card.${index}`}
    >
      <CardContent className="p-0">
        {/* Live banner */}
        {isLive && (
          <div className="bg-accent/10 border-b border-accent/30 px-4 py-1.5 flex items-center gap-2">
            <Radio size={10} className="text-accent animate-pulse" />
            <span className="text-accent text-xs font-bold tracking-wider uppercase">
              Live Now
            </span>
          </div>
        )}

        <div className="p-4">
          {/* Game badge + status row */}
          <div className="flex items-center gap-2 mb-2">
            <GameBadge gameType={match.gameType} />
            <StatusBadge status={displayStatus} />
          </div>

          {/* Match name */}
          <p
            className="font-display font-bold text-foreground text-base leading-snug mb-2 truncate"
            data-ocid={`home.match_name.${index}`}
          >
            {match.matchName}
          </p>

          {/* Match time */}
          {matchTimeStr && (
            <div className="flex items-center gap-1.5 mb-2 text-xs text-muted-foreground">
              <Clock size={11} className="text-accent shrink-0" />
              <span>
                Match Time:{" "}
                <span className="text-foreground font-medium">
                  {matchTimeStr}
                </span>
              </span>
            </div>
          )}

          {/* Countdown for upcoming */}
          {countdown && (
            <div className="inline-flex items-center gap-1.5 mb-2 bg-accent/10 border border-accent/30 rounded px-2 py-0.5">
              <span className="text-xs font-mono text-accent font-semibold">
                ⏱ Starts in: {countdown}
              </span>
            </div>
          )}

          {/* Stats row */}
          <div className="flex items-center gap-4 text-xs mb-3">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Users size={11} />
              <span>
                Entry:{" "}
                <span className="text-foreground font-mono font-bold">
                  {match.entryFee}
                </span>{" "}
                coins
              </span>
            </div>
            {match.perKillRate > 0 && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <Sword size={11} />
                <span>
                  <span className="text-foreground font-mono font-bold">
                    {match.perKillRate}
                  </span>
                  /kill
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5 ml-auto">
              <Trophy size={11} className="text-accent" />
              <span className="font-mono font-bold text-accent">
                {match.prize}
              </span>
              <span className="text-muted-foreground">prize</span>
            </div>
          </div>

          {/* Action row */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            {isCompleted ? (
              <span className="text-xs text-muted-foreground italic flex items-center gap-1">
                <Shield size={11} /> Match ended
              </span>
            ) : hasJoined ? (
              <span
                className="text-xs text-accent font-bold flex items-center gap-1"
                data-ocid={`home.match_joined_badge.${index}`}
              >
                ✓ Joined
              </span>
            ) : (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                {!canAfford && (
                  <>
                    <Lock size={11} /> Need {match.entryFee} coins
                  </>
                )}
              </span>
            )}

            {!isCompleted && (
              <Button
                size="sm"
                className={`h-7 text-xs font-bold transition-smooth ${
                  hasJoined
                    ? "bg-secondary text-muted-foreground border border-border hover:bg-secondary cursor-default"
                    : "cta-crimson"
                }`}
                disabled={hasJoined || !canAfford || joining}
                onClick={!hasJoined && canAfford ? handleJoin : undefined}
                data-ocid={`home.match_join_button.${index}`}
              >
                {joining ? (
                  <span className="animate-pulse">Joining…</span>
                ) : hasJoined ? (
                  "Joined"
                ) : isLive ? (
                  <>
                    <Flame size={12} className="mr-1" /> Join Now
                  </>
                ) : (
                  <>
                    <Sword size={12} className="mr-1" /> Join Match
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Room credentials — only when joined AND live */}
          {hasJoined && (
            <RoomCredentials match={match} displayStatus={displayStatus} />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const storeUser = useAppStore((s) => s.user);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const { matches, loading } = useMatches();

  // Real-time coin balance from Firestore
  const liveUserData = useUserData(storeUser?.uid ?? null);
  const user = liveUserData ?? storeUser;
  const coins = user?.coins ?? 0;

  // Sort: upcoming (nearest) → live → completed
  const sorted = [...matches].sort((a, b) => {
    const order = (m: Match) => {
      const ds = getDisplayStatus(m);
      if (ds === "upcoming") return 0;
      if (ds === "live") return 1;
      return 2;
    };
    const oa = order(a);
    const ob = order(b);
    if (oa !== ob) return oa - ob;
    if (oa === 0) {
      const ta = a.matchTime?.toDate
        ? a.matchTime.toDate().getTime()
        : Number.POSITIVE_INFINITY;
      const tb = b.matchTime?.toDate
        ? b.matchTime.toDate().getTime()
        : Number.POSITIVE_INFINITY;
      return ta - tb;
    }
    return 0;
  });

  const liveCount = sorted.filter((m) => getDisplayStatus(m) === "live").length;
  const activeCount = sorted.filter(
    (m) => getDisplayStatus(m) !== "completed",
  ).length;

  return (
    <div className="space-y-5" data-ocid="home.page">
      {/* ── Welcome Banner ── */}
      <div className="relative rounded-xl overflow-hidden h-36 bg-secondary border border-border">
        <img
          src="/assets/generated/hero-arena.dim_800x300.jpg"
          alt="AS Gaming Arena"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        <div className="absolute inset-0 p-4 flex flex-col justify-center">
          <span className="text-xs text-accent font-medium mb-0.5">
            Welcome back,
          </span>
          <p
            className="font-display font-bold text-2xl text-foreground leading-tight truncate"
            data-ocid="home.user_welcome"
          >
            {user?.name ?? "Player"}
          </p>
          {liveCount > 0 && (
            <Badge className="w-fit mt-1.5 bg-accent text-accent-foreground text-xs font-bold">
              <Radio size={9} className="mr-1 animate-pulse" />
              {liveCount} Live Now
            </Badge>
          )}
        </div>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-2 gap-3">
        <Card
          className="elevated-card border-accent/30"
          data-ocid="home.balance_card"
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Wallet size={14} className="text-accent" />
              <span className="text-xs text-muted-foreground">Balance</span>
            </div>
            <p
              className="font-mono font-bold text-xl text-accent"
              data-ocid="home.wallet_balance"
            >
              {coins.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">coins</p>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-accent hover:text-accent h-6 px-0 mt-1 transition-smooth"
              onClick={() => setActiveTab("wallet")}
              data-ocid="home.add_money_link"
            >
              + Add Coins
            </Button>
          </CardContent>
        </Card>

        <Card className="elevated-card" data-ocid="home.active_matches_card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Trophy size={14} className="text-accent" />
              <span className="text-xs text-muted-foreground">Matches</span>
            </div>
            <p className="font-mono font-bold text-xl text-foreground">
              {activeCount}
            </p>
            <p className="text-xs text-muted-foreground">active now</p>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-accent hover:text-accent h-6 px-0 mt-1 transition-smooth"
              onClick={() => setActiveTab("tournaments")}
              data-ocid="home.view_all_link"
            >
              View all →
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* ── Matches Section ── */}
      <section data-ocid="home.matches_section">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sword size={14} className="text-accent" />
            <h2 className="font-display font-bold text-sm text-foreground uppercase tracking-wider">
              Active Matches
            </h2>
          </div>
          <button
            type="button"
            className="text-xs text-accent hover:underline transition-smooth"
            onClick={() => setActiveTab("tournaments")}
            data-ocid="home.browse_all_link"
          >
            View all →
          </button>
        </div>

        {loading && matches.length === 0 && (
          <div className="space-y-3" data-ocid="home.matches_loading_state">
            <Skeleton className="h-32 w-full rounded-lg bg-card" />
            <Skeleton className="h-32 w-full rounded-lg bg-card" />
            <Skeleton className="h-32 w-full rounded-lg bg-card" />
          </div>
        )}

        {!loading && matches.length === 0 && (
          <div
            className="gaming-panel rounded-lg p-8 text-center"
            data-ocid="home.matches_empty_state"
          >
            <Trophy size={36} className="text-accent mx-auto mb-3 opacity-30" />
            <p className="font-display font-bold text-foreground mb-1">
              No Active Tournaments
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              Check back soon — new matches are added regularly!
            </p>
            <Button
              size="sm"
              className="cta-crimson h-8 text-xs font-bold"
              onClick={() => setActiveTab("tournaments")}
              data-ocid="home.empty_browse_button"
            >
              Browse Tournaments
            </Button>
          </div>
        )}

        {sorted.length > 0 && (
          <div className="space-y-3" data-ocid="home.matches_list">
            {sorted.map((m, i) => (
              <MatchCard
                key={m.id}
                match={m}
                index={i + 1}
                userCoins={coins}
                userId={user?.uid ?? ""}
                userName={user?.name ?? "Player"}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Admin Quick Access ── */}
      {user?.isAdmin && (
        <Card
          className="elevated-card border-accent/40 bg-accent/5 cursor-pointer hover:bg-accent/10 transition-smooth"
          data-ocid="home.admin_panel_card"
          onClick={() => setActiveTab("admin")}
        >
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
              <Shield size={20} className="text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-sm text-accent">
                Admin Panel
              </p>
              <p className="text-xs text-muted-foreground">
                Manage matches, payments & users
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              className="cta-crimson h-8 text-xs font-bold shrink-0"
              data-ocid="home.admin_panel_button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab("admin");
              }}
            >
              Open →
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ── CTA ── */}
      <Button
        className="w-full cta-crimson h-12 text-base font-display font-bold"
        data-ocid="home.browse_tournaments_button"
        onClick={() => setActiveTab("tournaments")}
      >
        <Flame size={18} className="mr-2" /> Browse All Tournaments
      </Button>
    </div>
  );
}
