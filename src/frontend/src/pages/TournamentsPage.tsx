import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Radio,
  Search,
  Shield,
  Sword,
  Trophy,
  Users,
  Wallet,
  Wifi,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  addDoc,
  collection,
  db,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "../firebase";
import { useMatches, useParticipants } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type { Match } from "../types";

type FilterTab = "all" | "upcoming" | "live" | "completed";
type GameFilter = "all" | "BGMI" | "FreeFire";

// ── Helpers ────────────────────────────────────────────────────────────────────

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
  return new Date() >= matchDate ? "live" : "upcoming";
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
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

// ── Game Type Badge ───────────────────────────────────────────────────────────

function GameBadge({ gameType }: { gameType: Match["gameType"] }) {
  if (gameType === "BGMI")
    return (
      <Badge className="text-[10px] bg-blue-950/60 text-blue-300 border-blue-700/40 gap-1 py-0.5 px-2 shrink-0">
        <Shield size={9} /> BGMI
      </Badge>
    );
  return (
    <Badge className="text-[10px] bg-orange-950/60 text-orange-300 border-orange-700/40 gap-1 py-0.5 px-2 shrink-0">
      <Sword size={9} /> Free Fire
    </Badge>
  );
}

// ── Status Badge ──────────────────────────────────────────────────────────────

function StatusBadge({
  status,
}: { status: "live" | "upcoming" | "completed" }) {
  if (status === "live")
    return (
      <Badge className="gap-1.5 py-0.5 shrink-0 bg-accent/20 text-accent border-accent/40">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        LIVE
      </Badge>
    );
  if (status === "upcoming")
    return (
      <Badge className="bg-accent/10 text-accent border-accent/30 gap-1.5 shrink-0">
        <Clock size={10} />
        Upcoming
      </Badge>
    );
  return (
    <Badge className="bg-muted text-muted-foreground border-border gap-1.5 shrink-0">
      <CheckCircle2 size={10} />
      Completed
    </Badge>
  );
}

// ── Room Credentials ──────────────────────────────────────────────────────────

function RoomCredentials({
  roomId,
  password,
  idx,
}: { roomId: string; password: string; idx: number }) {
  const [showPass, setShowPass] = useState(false);
  const copy = useCallback((text: string, label: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success(`${label} copied!`))
      .catch(() => toast.error("Copy failed"));
  }, []);

  return (
    <div
      className="rounded-lg border border-accent/30 bg-accent/5 p-3 space-y-2"
      data-ocid={`tournament.room_panel.${idx}`}
    >
      <p className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 text-accent">
        <Wifi size={11} /> Room Details — Live Now
      </p>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-xs">Room ID</p>
          <p className="font-mono text-sm text-foreground font-semibold truncate">
            {roomId || "—"}
          </p>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="h-7 px-2 shrink-0"
          onClick={() => copy(roomId, "Room ID")}
          aria-label="Copy Room ID"
          data-ocid={`tournament.copy_room_id.${idx}`}
        >
          <Copy size={13} />
        </Button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-xs">Password</p>
          <p className="font-mono text-sm text-foreground font-semibold">
            {showPass ? password || "—" : "••••••••"}
          </p>
        </div>
        <div className="flex gap-1 shrink-0">
          <Button
            size="sm"
            variant="ghost"
            className="h-7 px-2"
            onClick={() => setShowPass((p) => !p)}
            aria-label="Toggle password"
            data-ocid={`tournament.toggle_password.${idx}`}
          >
            {showPass ? <EyeOff size={13} /> : <Eye size={13} />}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-7 px-2"
            onClick={() => copy(password, "Password")}
            aria-label="Copy Password"
            data-ocid={`tournament.copy_password.${idx}`}
          >
            <Copy size={13} />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Tournament Card ───────────────────────────────────────────────────────────

function TournamentCard({ match, index }: { match: Match; index: number }) {
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const participants = useParticipants(match.id);
  const [joining, setJoining] = useState(false);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const displayStatus = getDisplayStatus(match);
  const hasJoined = participants.some((p) => p.uid === user?.uid);
  const userCoins = user?.coins ?? 0;
  const canAfford = userCoins >= match.entryFee;
  const isLive = displayStatus === "live";
  const isUpcoming = displayStatus === "upcoming";
  const isCompleted = displayStatus === "completed";
  const showRoom = isLive && hasJoined && match.roomId !== "";

  // Tick every second for countdown
  useEffect(() => {
    if (isUpcoming && match.matchTime) {
      intervalRef.current = setInterval(() => setTick((t) => t + 1), 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isUpcoming, match.matchTime]);

  const countdown = isUpcoming ? getCountdown(match.matchTime) : null;
  const matchTimeStr = formatMatchTime(match.matchTime);
  void tick;

  const handleJoin = async () => {
    if (!user || joining || !canAfford || hasJoined) return;
    setJoining(true);
    try {
      const existing = await getDocs(
        query(
          collection(db, "participants"),
          where("matchId", "==", match.id),
          where("uid", "==", user.uid),
        ),
      );
      if (!existing.empty) {
        toast.error("You already joined this match!");
        return;
      }
      const newCoins = userCoins - match.entryFee;
      await updateDoc(doc(db, "users", user.uid), { coins: newCoins });
      await addDoc(collection(db, "participants"), {
        matchId: match.id,
        uid: user.uid,
        name: user.name,
        status: "joined",
        isWinner: false,
      });
      await addDoc(collection(db, "transactions"), {
        uid: user.uid,
        amount: match.entryFee,
        type: "debit",
        reason: `Match Join: ${match.matchName}`,
        createdAt: serverTimestamp(),
        status: "approved",
      });
      const commission = Math.round(match.entryFee * 0.15);
      if (commission > 0) {
        await addDoc(collection(db, "adminEarnings"), {
          type: "entry_fee",
          amount: commission,
          matchId: match.id,
          matchName: match.matchName,
          playerUid: user.uid,
          createdAt: serverTimestamp(),
        });
      }
      setUser({ ...user, coins: newCoins });
      toast.success("Joined! Good luck, soldier! 🔥");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to join");
    } finally {
      setJoining(false);
    }
  };

  return (
    <Card
      className={`elevated-card overflow-hidden transition-smooth ${
        isLive
          ? "ring-1 ring-accent/40 shadow-[0_0_20px_-4px_oklch(0.55_0.22_25/0.5)]"
          : isCompleted
            ? "opacity-70"
            : ""
      }`}
      data-ocid={`tournament.item.${index}`}
    >
      {/* Status top-bar */}
      <div
        className={`h-1 w-full ${
          isLive
            ? "bg-accent"
            : isUpcoming
              ? "bg-accent/50"
              : "bg-muted-foreground/20"
        }`}
      />

      <CardHeader className="pb-2 pt-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <GameBadge gameType={match.gameType} />
              {hasJoined && (
                <Badge
                  className="text-[10px] bg-accent/15 text-accent border-accent/30 gap-1"
                  data-ocid={`tournament.joined_badge.${index}`}
                >
                  <CheckCircle2 size={9} /> Joined
                </Badge>
              )}
            </div>
            <CardTitle className="text-base font-display leading-tight truncate">
              {match.matchName}
            </CardTitle>
          </div>
          <StatusBadge status={displayStatus} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pb-4">
        {/* Match time row */}
        {matchTimeStr && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock size={11} className="text-accent shrink-0" />
            <span>
              Match Time:{" "}
              <span className="text-foreground font-medium">
                {matchTimeStr}
              </span>
            </span>
          </div>
        )}

        {/* Countdown */}
        {countdown && (
          <div className="flex items-center gap-1.5">
            <Radio size={10} className="text-accent animate-pulse shrink-0" />
            <span className="text-xs font-mono text-accent font-semibold">
              Starts in: {countdown}
            </span>
          </div>
        )}

        {/* Stats grid */}
        <div
          className={`grid gap-2 text-center ${match.perKillRate ? "grid-cols-4" : "grid-cols-3"}`}
        >
          <div className="bg-secondary rounded-md p-2.5">
            <p className="font-mono font-bold text-accent text-sm">
              {match.entryFee}
            </p>
            <p className="text-muted-foreground text-[11px] mt-0.5">
              Entry (coins)
            </p>
          </div>
          <div className="bg-secondary rounded-md p-2.5">
            <p className="font-mono font-bold text-accent text-sm">
              {match.prize}
            </p>
            <p className="text-muted-foreground text-[11px] mt-0.5">
              Prize (coins)
            </p>
          </div>
          <div className="bg-secondary rounded-md p-2.5">
            <p className="font-mono font-bold text-foreground text-sm">
              {participants.length}
            </p>
            <p className="text-muted-foreground text-[11px] mt-0.5">Players</p>
          </div>
          {match.perKillRate ? (
            <div className="bg-secondary rounded-md p-2.5">
              <p className="font-mono font-bold text-accent text-sm">
                {match.perKillRate}
              </p>
              <p className="text-muted-foreground text-[11px] mt-0.5">
                💀 /kill
              </p>
            </div>
          ) : null}
        </div>

        {/* Room credentials — joined & live */}
        {showRoom && (
          <RoomCredentials
            roomId={match.roomId}
            password={match.password}
            idx={index}
          />
        )}

        {/* Locked panel — not joined or not live */}
        {!isCompleted && !showRoom && (
          <div
            className="rounded-lg border border-border bg-muted/30 p-3 flex items-center gap-3"
            data-ocid={`tournament.locked_panel.${index}`}
          >
            <Lock size={18} className="text-muted-foreground shrink-0" />
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                Room credentials locked
              </p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">
                {!isLive
                  ? "Revealed when match goes live"
                  : "Join this match to see room details"}
              </p>
            </div>
          </div>
        )}

        {/* Upcoming join area */}
        {isUpcoming && (
          <div className="space-y-2">
            {user && !hasJoined && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Wallet size={11} />
                  Your balance:
                </span>
                <span
                  className={`font-mono font-semibold ${canAfford ? "text-accent" : "text-destructive"}`}
                  data-ocid={`tournament.user_balance.${index}`}
                >
                  {userCoins} coins
                </span>
              </div>
            )}
            {hasJoined ? (
              <div
                className="rounded-lg border border-accent/30 bg-accent/10 p-3 flex items-center gap-3"
                data-ocid={`tournament.waiting_panel.${index}`}
              >
                <Clock
                  size={16}
                  className="text-accent shrink-0 animate-pulse"
                />
                <div>
                  <p className="text-xs font-semibold text-accent">
                    Joined — Waiting for Live
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Room credentials appear when match goes live
                  </p>
                </div>
              </div>
            ) : (
              <Button
                className={`w-full ${canAfford ? "cta-crimson" : ""}`}
                variant={canAfford ? "default" : "outline"}
                disabled={!canAfford || joining}
                onClick={handleJoin}
                data-ocid={`tournament.join_button.${index}`}
              >
                {joining ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    Joining…
                  </span>
                ) : !canAfford ? (
                  `Need ${match.entryFee - userCoins} more coins`
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Zap size={14} />
                    Join — {match.entryFee} coins
                  </span>
                )}
              </Button>
            )}
          </div>
        )}

        {/* Live non-joined */}
        {isLive && !hasJoined && (
          <div className="space-y-2">
            {user && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Wallet size={11} />
                  Your balance:
                </span>
                <span
                  className={`font-mono font-semibold ${canAfford ? "text-accent" : "text-destructive"}`}
                  data-ocid={`tournament.live_balance.${index}`}
                >
                  {userCoins} coins
                </span>
              </div>
            )}
            <Button
              className={`w-full ${canAfford ? "cta-crimson" : ""}`}
              variant={canAfford ? "default" : "outline"}
              disabled={!canAfford || joining}
              onClick={handleJoin}
              data-ocid={`tournament.join_button.${index}`}
            >
              {joining ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  Joining…
                </span>
              ) : !canAfford ? (
                `Need ${match.entryFee - userCoins} more coins`
              ) : (
                <span className="flex items-center gap-1.5">
                  <Zap size={14} />
                  Join Live — {match.entryFee} coins
                </span>
              )}
            </Button>
          </div>
        )}

        {/* Completed */}
        {isCompleted && (
          <div
            className="rounded-md bg-muted/30 border border-border px-3 py-2 flex items-center gap-2"
            data-ocid={`tournament.completed_panel.${index}`}
          >
            <Trophy size={13} className="text-muted-foreground shrink-0" />
            <p className="text-xs text-muted-foreground font-semibold">
              Match completed · Prize: {match.prize} coins
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Filter Tabs ───────────────────────────────────────────────────────────────

function FilterTabs({
  active,
  counts,
  onChange,
}: {
  active: FilterTab;
  counts: Record<FilterTab, number>;
  onChange: (tab: FilterTab) => void;
}) {
  const tabs: { value: FilterTab; label: string }[] = [
    { value: "all", label: "All" },
    { value: "live", label: "Live" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Done" },
  ];
  return (
    <Tabs value={active} onValueChange={(v) => onChange(v as FilterTab)}>
      <TabsList className="w-full grid grid-cols-4 h-9">
        {tabs.map((t) => (
          <TabsTrigger
            key={t.value}
            value={t.value}
            className="text-xs gap-1"
            data-ocid={`tournaments.filter.${t.value}`}
          >
            {t.label}
            {counts[t.value] > 0 && (
              <span className="text-[10px] opacity-70">
                ({counts[t.value]})
              </span>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

// ── Game Filter Pills ─────────────────────────────────────────────────────────

function GameFilterPills({
  active,
  onChange,
  counts,
}: {
  active: GameFilter;
  counts: Record<GameFilter, number>;
  onChange: (g: GameFilter) => void;
}) {
  const options: { value: GameFilter; label: string }[] = [
    { value: "all", label: "All Games" },
    { value: "FreeFire", label: "Free Fire" },
    { value: "BGMI", label: "BGMI" },
  ];
  return (
    <div className="flex gap-2" data-ocid="tournaments.game_filter">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`text-xs px-3 py-1.5 rounded-full border font-semibold transition-smooth shrink-0 ${
            active === o.value
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-secondary text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
          }`}
          data-ocid={`tournaments.game_filter.${o.value}`}
        >
          {o.label}
          {o.value !== "all" && counts[o.value] > 0 && (
            <span className="ml-1 opacity-70">({counts[o.value]})</span>
          )}
        </button>
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function TournamentsPage() {
  const { matches, loading } = useMatches();
  const [filter, setFilter] = useState<FilterTab>("all");
  const [gameFilter, setGameFilter] = useState<GameFilter>("all");
  const [search, setSearch] = useState("");

  const searchLower = search.toLowerCase().trim();

  // Apply display status + game filter
  const withStatus = useMemo(
    () =>
      matches
        .map((m) => ({ ...m, _displayStatus: getDisplayStatus(m) }))
        .filter((m) => gameFilter === "all" || m.gameType === gameFilter),
    [matches, gameFilter],
  );

  const grouped = useMemo(
    () => ({
      all: withStatus,
      live: withStatus.filter((m) => m._displayStatus === "live"),
      upcoming: withStatus.filter((m) => m._displayStatus === "upcoming"),
      completed: withStatus.filter((m) => m._displayStatus === "completed"),
    }),
    [withStatus],
  );

  // Game type counts (from ALL matches, ignoring status filter)
  const gameCounts = useMemo<Record<GameFilter, number>>(
    () => ({
      all: matches.length,
      FreeFire: matches.filter((m) => m.gameType === "FreeFire").length,
      BGMI: matches.filter((m) => m.gameType === "BGMI").length,
    }),
    [matches],
  );

  const sorted = useMemo<Match[]>(() => {
    const base =
      filter === "all"
        ? [
            ...grouped.upcoming.sort((a, b) => {
              const ta = a.matchTime?.toDate
                ? a.matchTime.toDate().getTime()
                : Number.POSITIVE_INFINITY;
              const tb = b.matchTime?.toDate
                ? b.matchTime.toDate().getTime()
                : Number.POSITIVE_INFINITY;
              return ta - tb;
            }),
            ...grouped.live,
            ...grouped.completed,
          ]
        : filter === "upcoming"
          ? [...grouped.upcoming].sort((a, b) => {
              const ta = a.matchTime?.toDate
                ? a.matchTime.toDate().getTime()
                : Number.POSITIVE_INFINITY;
              const tb = b.matchTime?.toDate
                ? b.matchTime.toDate().getTime()
                : Number.POSITIVE_INFINITY;
              return ta - tb;
            })
          : grouped[filter];

    if (!searchLower) return base;
    return base.filter(
      (m) =>
        m.matchName.toLowerCase().includes(searchLower) ||
        m.gameType.toLowerCase().includes(searchLower),
    );
  }, [filter, grouped, searchLower]);

  return (
    <div className="space-y-4" data-ocid="tournaments.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
          <Trophy size={18} className="text-accent" /> Tournaments
        </h1>
        {grouped.live.length > 0 && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-accent">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {grouped.live.length} Live
          </span>
        )}
      </div>

      {/* Game Type filter pills */}
      <GameFilterPills
        active={gameFilter}
        counts={gameCounts}
        onChange={setGameFilter}
      />

      {/* Search */}
      <div className="relative">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <Input
          placeholder="Search tournaments…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-8 h-9 text-sm bg-secondary border-border focus-visible:ring-accent/50"
          data-ocid="tournaments.search_input"
        />
      </div>

      {/* Status filter tabs */}
      <FilterTabs
        active={filter}
        counts={{
          all: grouped.all.length,
          live: grouped.live.length,
          upcoming: grouped.upcoming.length,
          completed: grouped.completed.length,
        }}
        onChange={setFilter}
      />

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-3" data-ocid="tournaments.loading_state">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="elevated-card h-36 rounded-lg animate-pulse bg-card"
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && sorted.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="tournaments.empty_state"
        >
          {searchLower ? (
            <>
              <Search
                size={44}
                className="text-muted-foreground mb-3 opacity-30"
              />
              <p className="font-display font-bold text-base text-foreground">
                No Results Found
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                No matches for "{search}" — try a different search
              </p>
            </>
          ) : (
            <>
              <Trophy
                size={44}
                className="text-muted-foreground mb-3 opacity-30"
              />
              <p className="font-display font-bold text-base text-foreground">
                {filter === "all"
                  ? gameFilter !== "all"
                    ? `No ${gameFilter === "FreeFire" ? "Free Fire" : "BGMI"} Tournaments`
                    : "No Tournaments Yet"
                  : `No ${filter.charAt(0).toUpperCase() + filter.slice(1)} Matches`}
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                {filter === "all" && gameFilter === "all"
                  ? "Check back soon for upcoming matches"
                  : gameFilter !== "all"
                    ? "Try selecting a different game or filter"
                    : "Try a different filter"}
              </p>
            </>
          )}
        </div>
      )}

      {/* Match list */}
      {!loading && sorted.length > 0 && (
        <div className="space-y-3 pb-4" data-ocid="tournaments.list">
          {sorted.map((m, i) => (
            <TournamentCard key={m.id} match={m} index={i + 1} />
          ))}
          <p className="text-center text-xs text-muted-foreground pt-1">
            <Users size={11} className="inline mr-1" />
            {sorted.length} match{sorted.length !== 1 ? "es" : ""} shown
          </p>
        </div>
      )}
    </div>
  );
}
