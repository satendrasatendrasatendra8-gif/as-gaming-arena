import { c as createLucideIcon, u as useAppStore, a as useMatches, b as useUserData, j as jsxRuntimeExports, W as Wallet, T as Trophy, S as Shield, F as Flame, r as reactExports, q as query, w as where, d as collection, o as onSnapshot, C as Clock, g as getDocs, e as db, f as ue, h as updateDoc, i as doc, k as addDoc, s as serverTimestamp } from "./index-CLs_DJRT.js";
import { B as Badge } from "./badge-B_stxGVa.js";
import { B as Button } from "./button-CQrdGFK1.js";
import { C as Card, a as CardContent } from "./card-CQS05Z7E.js";
import { S as Skeleton } from "./skeleton-BoNTw7sj.js";
import { R as Radio, L as Lock, Z as Zap } from "./zap-DCIqkH1U.js";
import { S as Sword } from "./sword-BbidssrU.js";
import { U as Users } from "./users-DS3B5ScH.js";
import "./utils-B6JkuNug.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
function formatMatchTime(ts) {
  if (!ts || typeof ts.toDate !== "function") return null;
  const d = ts.toDate();
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}
function getDisplayStatus(match) {
  if (match.status === "completed") return "completed";
  if (!match.matchTime || typeof match.matchTime.toDate !== "function")
    return match.status;
  const matchDate = match.matchTime.toDate();
  const now = /* @__PURE__ */ new Date();
  if (now >= matchDate) return "live";
  return "upcoming";
}
function getCountdown(ts) {
  if (!ts || typeof ts.toDate !== "function") return null;
  const diff = ts.toDate().getTime() - Date.now();
  if (diff <= 0) return null;
  const totalSecs = Math.floor(diff / 1e3);
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor(totalSecs % 3600 / 60);
  const secs = totalSecs % 60;
  if (hours > 0) return `${hours}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}
function GameBadge({ gameType }) {
  if (gameType === "BGMI") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-900/60 text-blue-300 border border-blue-700/50 text-xs font-bold uppercase tracking-wide", children: "🎯 BGMI" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-orange-900/60 text-orange-300 border border-orange-700/50 text-xs font-bold uppercase tracking-wide", children: "🔥 Free Fire" });
}
function StatusBadge({
  status
}) {
  if (status === "live")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/20 text-accent border border-accent/40 text-xs font-bold uppercase", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { size: 9, className: "mr-1 animate-pulse" }),
      " LIVE"
    ] });
  if (status === "upcoming")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "border-border text-muted-foreground text-xs uppercase",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 9, className: "mr-1" }),
          " UPCOMING"
        ]
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: "border-border text-muted-foreground text-xs uppercase opacity-50",
      children: "DONE"
    }
  );
}
function RoomCredentials({
  match,
  displayStatus
}) {
  const [copiedId, setCopiedId] = reactExports.useState(false);
  const [copiedPw, setCopiedPw] = reactExports.useState(false);
  if (displayStatus !== "live") return null;
  function copyText(text, setter) {
    navigator.clipboard.writeText(text).then(() => {
      setter(true);
      setTimeout(() => setter(false), 1500);
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mt-3 rounded-lg border border-accent/40 bg-accent/5 p-3 space-y-2",
      "data-ocid": "home.room_credentials",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { size: 12, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-accent uppercase tracking-wider", children: "Room Credentials" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/60 rounded p-2 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Room ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-foreground break-all", children: match.roomId || "—" }),
            match.roomId && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "text-xs text-accent mt-1 hover:underline",
                onClick: () => copyText(match.roomId, setCopiedId),
                children: copiedId ? "Copied!" : "Copy"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/60 rounded p-2 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-foreground break-all", children: match.password || "—" }),
            match.password && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "text-xs text-accent mt-1 hover:underline",
                onClick: () => copyText(match.password, setCopiedPw),
                children: copiedPw ? "Copied!" : "Copy"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function MatchCard({
  match,
  index,
  userCoins,
  userId,
  userName
}) {
  const [hasJoined, setHasJoined] = reactExports.useState(false);
  const [joining, setJoining] = reactExports.useState(false);
  const [tick, setTick] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  const displayStatus = getDisplayStatus(match);
  const isLive = displayStatus === "live";
  const isCompleted = displayStatus === "completed";
  const canAfford = userCoins >= match.entryFee;
  reactExports.useEffect(() => {
    if (displayStatus === "upcoming" && match.matchTime) {
      intervalRef.current = setInterval(() => setTick((t) => t + 1), 1e3);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [displayStatus, match.matchTime]);
  const countdown = displayStatus === "upcoming" ? getCountdown(match.matchTime) : null;
  reactExports.useEffect(() => {
    if (!userId) return;
    const q = query(
      collection(db, "participants"),
      where("matchId", "==", match.id),
      where("uid", "==", userId)
    );
    const unsub = onSnapshot(q, (snap) => setHasJoined(!snap.empty));
    return unsub;
  }, [match.id, userId]);
  async function handleJoin() {
    if (joining) return;
    setJoining(true);
    try {
      const dupSnap = await getDocs(
        query(
          collection(db, "participants"),
          where("matchId", "==", match.id),
          where("uid", "==", userId)
        )
      );
      if (!dupSnap.empty) {
        ue.error("You have already joined this match.");
        setHasJoined(true);
        return;
      }
      const userSnap = await getDocs(
        query(collection(db, "users"), where("uid", "==", userId))
      );
      let latestCoins = userCoins;
      if (!userSnap.empty)
        latestCoins = userSnap.docs[0].data().coins ?? userCoins;
      if (latestCoins < match.entryFee) {
        ue.error(
          `Insufficient Balance. You need ${match.entryFee} coins to join.`
        );
        return;
      }
      await updateDoc(doc(db, "users", userId), {
        coins: latestCoins - match.entryFee
      });
      await addDoc(collection(db, "participants"), {
        matchId: match.id,
        uid: userId,
        name: userName,
        status: "joined",
        isWinner: false
      });
      await addDoc(collection(db, "transactions"), {
        uid: userId,
        amount: match.entryFee,
        type: "debit",
        reason: `Match Join: ${match.matchName}`,
        createdAt: serverTimestamp(),
        status: "approved"
      });
      ue.success(
        `🎮 Joined "${match.matchName}" — ${match.entryFee} coins deducted!`
      );
      setHasJoined(true);
    } catch (err) {
      console.error("Join error:", err);
      ue.error("Failed to join match. Please try again.");
    } finally {
      setJoining(false);
    }
  }
  const matchTimeStr = formatMatchTime(match.matchTime);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: `elevated-card overflow-hidden transition-smooth ${isLive ? "border-accent/60 shadow-[0_0_18px_-4px_oklch(0.55_0.22_25/0.45)]" : isCompleted ? "opacity-55" : "hover:border-border/80"}`,
      "data-ocid": `home.match_card.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-0", children: [
        isLive && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border-b border-accent/30 px-4 py-1.5 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { size: 10, className: "text-accent animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs font-bold tracking-wider uppercase", children: "Live Now" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GameBadge, { gameType: match.gameType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: displayStatus })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-foreground text-base leading-snug mb-2 truncate",
              "data-ocid": `home.match_name.${index}`,
              children: match.matchName
            }
          ),
          matchTimeStr && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11, className: "text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Match Time:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: matchTimeStr })
            ] })
          ] }),
          countdown && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-1.5 mb-2 bg-accent/10 border border-accent/30 rounded px-2 py-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-accent font-semibold", children: [
            "⏱ Starts in: ",
            countdown
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 11 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Entry:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-mono font-bold", children: match.entryFee }),
                " ",
                "coins"
              ] })
            ] }),
            match.perKillRate > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { size: 11 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-mono font-bold", children: match.perKillRate }),
                "/kill"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 ml-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 11, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-accent", children: match.prize }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "prize" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border", children: [
            isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground italic flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 11 }),
              " Match ended"
            ] }) : hasJoined ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs text-accent font-bold flex items-center gap-1",
                "data-ocid": `home.match_joined_badge.${index}`,
                children: "✓ Joined"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: !canAfford && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 11 }),
              " Need ",
              match.entryFee,
              " coins"
            ] }) }),
            !isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: `h-7 text-xs font-bold transition-smooth ${hasJoined ? "bg-secondary text-muted-foreground border border-border hover:bg-secondary cursor-default" : "cta-crimson"}`,
                disabled: hasJoined || !canAfford || joining,
                onClick: !hasJoined && canAfford ? handleJoin : void 0,
                "data-ocid": `home.match_join_button.${index}`,
                children: joining ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "Joining…" }) : hasJoined ? "Joined" : isLive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 12, className: "mr-1" }),
                  " Join Now"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { size: 12, className: "mr-1" }),
                  " Join Match"
                ] })
              }
            )
          ] }),
          hasJoined && /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCredentials, { match, displayStatus })
        ] })
      ] })
    }
  );
}
function HomePage() {
  const storeUser = useAppStore((s) => s.user);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const { matches, loading } = useMatches();
  const liveUserData = useUserData((storeUser == null ? void 0 : storeUser.uid) ?? null);
  const user = liveUserData ?? storeUser;
  const coins = (user == null ? void 0 : user.coins) ?? 0;
  const sorted = [...matches].sort((a, b) => {
    var _a, _b;
    const order = (m) => {
      const ds = getDisplayStatus(m);
      if (ds === "upcoming") return 0;
      if (ds === "live") return 1;
      return 2;
    };
    const oa = order(a);
    const ob = order(b);
    if (oa !== ob) return oa - ob;
    if (oa === 0) {
      const ta = ((_a = a.matchTime) == null ? void 0 : _a.toDate) ? a.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
      const tb = ((_b = b.matchTime) == null ? void 0 : _b.toDate) ? b.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
      return ta - tb;
    }
    return 0;
  });
  const liveCount = sorted.filter((m) => getDisplayStatus(m) === "live").length;
  const activeCount = sorted.filter(
    (m) => getDisplayStatus(m) !== "completed"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden h-36 bg-secondary border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: "/assets/generated/hero-arena.dim_800x300.jpg",
          alt: "AS Gaming Arena",
          className: "w-full h-full object-cover",
          onError: (e) => {
            e.target.style.display = "none";
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 p-4 flex flex-col justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-accent font-medium mb-0.5", children: "Welcome back," }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-display font-bold text-2xl text-foreground leading-tight truncate",
            "data-ocid": "home.user_welcome",
            children: (user == null ? void 0 : user.name) ?? "Player"
          }
        ),
        liveCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "w-fit mt-1.5 bg-accent text-accent-foreground text-xs font-bold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { size: 9, className: "mr-1 animate-pulse" }),
          liveCount,
          " Live Now"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "elevated-card border-accent/30",
          "data-ocid": "home.balance_card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 14, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Balance" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono font-bold text-xl text-accent",
                "data-ocid": "home.wallet_balance",
                children: coins.toLocaleString()
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "coins" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "text-xs text-accent hover:text-accent h-6 px-0 mt-1 transition-smooth",
                onClick: () => setActiveTab("wallet"),
                "data-ocid": "home.add_money_link",
                children: "+ Add Coins"
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "elevated-card", "data-ocid": "home.active_matches_card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 14, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Matches" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-xl text-foreground", children: activeCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "active now" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "text-xs text-accent hover:text-accent h-6 px-0 mt-1 transition-smooth",
            onClick: () => setActiveTab("tournaments"),
            "data-ocid": "home.view_all_link",
            children: "View all →"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "home.matches_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { size: 14, className: "text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm text-foreground uppercase tracking-wider", children: "Active Matches" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "text-xs text-accent hover:underline transition-smooth",
            onClick: () => setActiveTab("tournaments"),
            "data-ocid": "home.browse_all_link",
            children: "View all →"
          }
        )
      ] }),
      loading && matches.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "home.matches_loading_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-lg bg-card" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-lg bg-card" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-lg bg-card" })
      ] }),
      !loading && matches.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "gaming-panel rounded-lg p-8 text-center",
          "data-ocid": "home.matches_empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 36, className: "text-accent mx-auto mb-3 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-1", children: "No Active Tournaments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "Check back soon — new matches are added regularly!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "cta-crimson h-8 text-xs font-bold",
                onClick: () => setActiveTab("tournaments"),
                "data-ocid": "home.empty_browse_button",
                children: "Browse Tournaments"
              }
            )
          ]
        }
      ),
      sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "home.matches_list", children: sorted.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        MatchCard,
        {
          match: m,
          index: i + 1,
          userCoins: coins,
          userId: (user == null ? void 0 : user.uid) ?? "",
          userName: (user == null ? void 0 : user.name) ?? "Player"
        },
        m.id
      )) })
    ] }),
    (user == null ? void 0 : user.isAdmin) && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "elevated-card border-accent/40 bg-accent/5 cursor-pointer hover:bg-accent/10 transition-smooth",
        "data-ocid": "home.admin_panel_card",
        onClick: () => setActiveTab("admin"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 20, className: "text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-accent", children: "Admin Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Manage matches, payments & users" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              className: "cta-crimson h-8 text-xs font-bold shrink-0",
              "data-ocid": "home.admin_panel_button",
              onClick: (e) => {
                e.stopPropagation();
                setActiveTab("admin");
              },
              children: "Open →"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "w-full cta-crimson h-12 text-base font-display font-bold",
        "data-ocid": "home.browse_tournaments_button",
        onClick: () => setActiveTab("tournaments"),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 18, className: "mr-2" }),
          " Browse All Tournaments"
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
