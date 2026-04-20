import { c as createLucideIcon, a as useMatches, r as reactExports, j as jsxRuntimeExports, T as Trophy, u as useAppStore, l as useParticipants, C as Clock, W as Wallet, S as Shield, f as ue, g as getDocs, q as query, d as collection, e as db, w as where, h as updateDoc, i as doc, k as addDoc, s as serverTimestamp } from "./index-CLs_DJRT.js";
import { B as Badge } from "./badge-B_stxGVa.js";
import { B as Button } from "./button-CQrdGFK1.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CQS05Z7E.js";
import { I as Input } from "./input-CiiZSBJS.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-B851JUGE.js";
import { S as Search } from "./search-DI6YswkE.js";
import { U as Users } from "./users-DS3B5ScH.js";
import { C as CircleCheck } from "./circle-check-0vE6p8xI.js";
import { R as Radio, L as Lock, Z as Zap } from "./zap-DCIqkH1U.js";
import { L as LoaderCircle, C as Copy } from "./loader-circle-BL6Cmpgs.js";
import { S as Sword } from "./sword-BbidssrU.js";
import "./utils-B6JkuNug.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode);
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
  return /* @__PURE__ */ new Date() >= matchDate ? "live" : "upcoming";
}
function getCountdown(ts) {
  if (!ts || typeof ts.toDate !== "function") return null;
  const diff = ts.toDate().getTime() - Date.now();
  if (diff <= 0) return null;
  const totalSecs = Math.floor(diff / 1e3);
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor(totalSecs % 3600 / 60);
  const secs = totalSecs % 60;
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}
function GameBadge({ gameType }) {
  if (gameType === "BGMI")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[10px] bg-blue-950/60 text-blue-300 border-blue-700/40 gap-1 py-0.5 px-2 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 9 }),
      " BGMI"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[10px] bg-orange-950/60 text-orange-300 border-orange-700/40 gap-1 py-0.5 px-2 shrink-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { size: 9 }),
    " Free Fire"
  ] });
}
function StatusBadge({
  status
}) {
  if (status === "live")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gap-1.5 py-0.5 shrink-0 bg-accent/20 text-accent border-accent/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" }),
      "LIVE"
    ] });
  if (status === "upcoming")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/10 text-accent border-accent/30 gap-1.5 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
      "Upcoming"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-muted text-muted-foreground border-border gap-1.5 shrink-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
    "Completed"
  ] });
}
function RoomCredentials({
  roomId,
  password,
  idx
}) {
  const [showPass, setShowPass] = reactExports.useState(false);
  const copy = reactExports.useCallback((text, label) => {
    navigator.clipboard.writeText(text).then(() => ue.success(`${label} copied!`)).catch(() => ue.error("Copy failed"));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-accent/30 bg-accent/5 p-3 space-y-2",
      "data-ocid": `tournament.room_panel.${idx}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 text-accent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { size: 11 }),
          " Room Details — Live Now"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Room ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-foreground font-semibold truncate", children: roomId || "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-7 px-2 shrink-0",
              onClick: () => copy(roomId, "Room ID"),
              "aria-label": "Copy Room ID",
              "data-ocid": `tournament.copy_room_id.${idx}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-foreground font-semibold", children: showPass ? password || "—" : "••••••••" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2",
                onClick: () => setShowPass((p) => !p),
                "aria-label": "Toggle password",
                "data-ocid": `tournament.toggle_password.${idx}`,
                children: showPass ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 px-2",
                onClick: () => copy(password, "Password"),
                "aria-label": "Copy Password",
                "data-ocid": `tournament.copy_password.${idx}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function TournamentCard({ match, index }) {
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const participants = useParticipants(match.id);
  const [joining, setJoining] = reactExports.useState(false);
  const [tick, setTick] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  const displayStatus = getDisplayStatus(match);
  const hasJoined = participants.some((p) => p.uid === (user == null ? void 0 : user.uid));
  const userCoins = (user == null ? void 0 : user.coins) ?? 0;
  const canAfford = userCoins >= match.entryFee;
  const isLive = displayStatus === "live";
  const isUpcoming = displayStatus === "upcoming";
  const isCompleted = displayStatus === "completed";
  const showRoom = isLive && hasJoined && match.roomId !== "";
  reactExports.useEffect(() => {
    if (isUpcoming && match.matchTime) {
      intervalRef.current = setInterval(() => setTick((t) => t + 1), 1e3);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isUpcoming, match.matchTime]);
  const countdown = isUpcoming ? getCountdown(match.matchTime) : null;
  const matchTimeStr = formatMatchTime(match.matchTime);
  const handleJoin = async () => {
    if (!user || joining || !canAfford || hasJoined) return;
    setJoining(true);
    try {
      const existing = await getDocs(
        query(
          collection(db, "participants"),
          where("matchId", "==", match.id),
          where("uid", "==", user.uid)
        )
      );
      if (!existing.empty) {
        ue.error("You already joined this match!");
        return;
      }
      const newCoins = userCoins - match.entryFee;
      await updateDoc(doc(db, "users", user.uid), { coins: newCoins });
      await addDoc(collection(db, "participants"), {
        matchId: match.id,
        uid: user.uid,
        name: user.name,
        status: "joined",
        isWinner: false
      });
      await addDoc(collection(db, "transactions"), {
        uid: user.uid,
        amount: match.entryFee,
        type: "debit",
        reason: `Match Join: ${match.matchName}`,
        createdAt: serverTimestamp(),
        status: "approved"
      });
      const commission = Math.round(match.entryFee * 0.15);
      if (commission > 0) {
        await addDoc(collection(db, "adminEarnings"), {
          type: "entry_fee",
          amount: commission,
          matchId: match.id,
          matchName: match.matchName,
          playerUid: user.uid,
          createdAt: serverTimestamp()
        });
      }
      setUser({ ...user, coins: newCoins });
      ue.success("Joined! Good luck, soldier! 🔥");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to join");
    } finally {
      setJoining(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: `elevated-card overflow-hidden transition-smooth ${isLive ? "ring-1 ring-accent/40 shadow-[0_0_20px_-4px_oklch(0.55_0.22_25/0.5)]" : isCompleted ? "opacity-70" : ""}`,
      "data-ocid": `tournament.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-1 w-full ${isLive ? "bg-accent" : isUpcoming ? "bg-accent/50" : "bg-muted-foreground/20"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GameBadge, { gameType: match.gameType }),
              hasJoined && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  className: "text-[10px] bg-accent/15 text-accent border-accent/30 gap-1",
                  "data-ocid": `tournament.joined_badge.${index}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 9 }),
                    " Joined"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display leading-tight truncate", children: match.matchName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: displayStatus })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pb-4", children: [
          matchTimeStr && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11, className: "text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Match Time:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: matchTimeStr })
            ] })
          ] }),
          countdown && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { size: 10, className: "text-accent animate-pulse shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-accent font-semibold", children: [
              "Starts in: ",
              countdown
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `grid gap-2 text-center ${match.perKillRate ? "grid-cols-4" : "grid-cols-3"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-md p-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-accent text-sm", children: match.entryFee }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[11px] mt-0.5", children: "Entry (coins)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-md p-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-accent text-sm", children: match.prize }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[11px] mt-0.5", children: "Prize (coins)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-md p-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-sm", children: participants.length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[11px] mt-0.5", children: "Players" })
                ] }),
                match.perKillRate ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-md p-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-accent text-sm", children: match.perKillRate }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[11px] mt-0.5", children: "💀 /kill" })
                ] }) : null
              ]
            }
          ),
          showRoom && /* @__PURE__ */ jsxRuntimeExports.jsx(
            RoomCredentials,
            {
              roomId: match.roomId,
              password: match.password,
              idx: index
            }
          ),
          !isCompleted && !showRoom && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg border border-border bg-muted/30 p-3 flex items-center gap-3",
              "data-ocid": `tournament.locked_panel.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18, className: "text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground", children: "Room credentials locked" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 mt-0.5", children: !isLive ? "Revealed when match goes live" : "Join this match to see room details" })
                ] })
              ]
            }
          ),
          isUpcoming && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            user && !hasJoined && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 11 }),
                "Your balance:"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-mono font-semibold ${canAfford ? "text-accent" : "text-destructive"}`,
                  "data-ocid": `tournament.user_balance.${index}`,
                  children: [
                    userCoins,
                    " coins"
                  ]
                }
              )
            ] }),
            hasJoined ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-lg border border-accent/30 bg-accent/10 p-3 flex items-center gap-3",
                "data-ocid": `tournament.waiting_panel.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Clock,
                    {
                      size: 16,
                      className: "text-accent shrink-0 animate-pulse"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-accent", children: "Joined — Waiting for Live" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Room credentials appear when match goes live" })
                  ] })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: `w-full ${canAfford ? "cta-crimson" : ""}`,
                variant: canAfford ? "default" : "outline",
                disabled: !canAfford || joining,
                onClick: handleJoin,
                "data-ocid": `tournament.join_button.${index}`,
                children: joining ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
                  "Joining…"
                ] }) : !canAfford ? `Need ${match.entryFee - userCoins} more coins` : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14 }),
                  "Join — ",
                  match.entryFee,
                  " coins"
                ] })
              }
            )
          ] }),
          isLive && !hasJoined && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            user && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 11 }),
                "Your balance:"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-mono font-semibold ${canAfford ? "text-accent" : "text-destructive"}`,
                  "data-ocid": `tournament.live_balance.${index}`,
                  children: [
                    userCoins,
                    " coins"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: `w-full ${canAfford ? "cta-crimson" : ""}`,
                variant: canAfford ? "default" : "outline",
                disabled: !canAfford || joining,
                onClick: handleJoin,
                "data-ocid": `tournament.join_button.${index}`,
                children: joining ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
                  "Joining…"
                ] }) : !canAfford ? `Need ${match.entryFee - userCoins} more coins` : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14 }),
                  "Join Live — ",
                  match.entryFee,
                  " coins"
                ] })
              }
            )
          ] }),
          isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-md bg-muted/30 border border-border px-3 py-2 flex items-center gap-2",
              "data-ocid": `tournament.completed_panel.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 13, className: "text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-semibold", children: [
                  "Match completed · Prize: ",
                  match.prize,
                  " coins"
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function FilterTabs({
  active,
  counts,
  onChange
}) {
  const tabs = [
    { value: "all", label: "All" },
    { value: "live", label: "Live" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Done" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: active, onValueChange: (v) => onChange(v), children: /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "w-full grid grid-cols-4 h-9", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TabsTrigger,
    {
      value: t.value,
      className: "text-xs gap-1",
      "data-ocid": `tournaments.filter.${t.value}`,
      children: [
        t.label,
        counts[t.value] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] opacity-70", children: [
          "(",
          counts[t.value],
          ")"
        ] })
      ]
    },
    t.value
  )) }) });
}
function GameFilterPills({
  active,
  onChange,
  counts
}) {
  const options = [
    { value: "all", label: "All Games" },
    { value: "FreeFire", label: "Free Fire" },
    { value: "BGMI", label: "BGMI" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "tournaments.game_filter", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onChange(o.value),
      className: `text-xs px-3 py-1.5 rounded-full border font-semibold transition-smooth shrink-0 ${active === o.value ? "bg-accent text-accent-foreground border-accent" : "bg-secondary text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"}`,
      "data-ocid": `tournaments.game_filter.${o.value}`,
      children: [
        o.label,
        o.value !== "all" && counts[o.value] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 opacity-70", children: [
          "(",
          counts[o.value],
          ")"
        ] })
      ]
    },
    o.value
  )) });
}
function TournamentsPage() {
  const { matches, loading } = useMatches();
  const [filter, setFilter] = reactExports.useState("all");
  const [gameFilter, setGameFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const searchLower = search.toLowerCase().trim();
  const withStatus = reactExports.useMemo(
    () => matches.map((m) => ({ ...m, _displayStatus: getDisplayStatus(m) })).filter((m) => gameFilter === "all" || m.gameType === gameFilter),
    [matches, gameFilter]
  );
  const grouped = reactExports.useMemo(
    () => ({
      all: withStatus,
      live: withStatus.filter((m) => m._displayStatus === "live"),
      upcoming: withStatus.filter((m) => m._displayStatus === "upcoming"),
      completed: withStatus.filter((m) => m._displayStatus === "completed")
    }),
    [withStatus]
  );
  const gameCounts = reactExports.useMemo(
    () => ({
      all: matches.length,
      FreeFire: matches.filter((m) => m.gameType === "FreeFire").length,
      BGMI: matches.filter((m) => m.gameType === "BGMI").length
    }),
    [matches]
  );
  const sorted = reactExports.useMemo(() => {
    const base = filter === "all" ? [
      ...grouped.upcoming.sort((a, b) => {
        var _a, _b;
        const ta = ((_a = a.matchTime) == null ? void 0 : _a.toDate) ? a.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
        const tb = ((_b = b.matchTime) == null ? void 0 : _b.toDate) ? b.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
        return ta - tb;
      }),
      ...grouped.live,
      ...grouped.completed
    ] : filter === "upcoming" ? [...grouped.upcoming].sort((a, b) => {
      var _a, _b;
      const ta = ((_a = a.matchTime) == null ? void 0 : _a.toDate) ? a.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
      const tb = ((_b = b.matchTime) == null ? void 0 : _b.toDate) ? b.matchTime.toDate().getTime() : Number.POSITIVE_INFINITY;
      return ta - tb;
    }) : grouped[filter];
    if (!searchLower) return base;
    return base.filter(
      (m) => m.matchName.toLowerCase().includes(searchLower) || m.gameType.toLowerCase().includes(searchLower)
    );
  }, [filter, grouped, searchLower]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "tournaments.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-lg text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18, className: "text-accent" }),
        " Tournaments"
      ] }),
      grouped.live.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs font-semibold text-accent", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-accent animate-pulse" }),
        grouped.live.length,
        " Live"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GameFilterPills,
      {
        active: gameFilter,
        counts: gameCounts,
        onChange: setGameFilter
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Search,
        {
          size: 14,
          className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search tournaments…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-8 h-9 text-sm bg-secondary border-border focus-visible:ring-accent/50",
          "data-ocid": "tournaments.search_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterTabs,
      {
        active: filter,
        counts: {
          all: grouped.all.length,
          live: grouped.live.length,
          upcoming: grouped.upcoming.length,
          completed: grouped.completed.length
        },
        onChange: setFilter
      }
    ),
    loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "tournaments.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "elevated-card h-36 rounded-lg animate-pulse bg-card"
      },
      i
    )) }),
    !loading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center",
        "data-ocid": "tournaments.empty_state",
        children: searchLower ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 44,
              className: "text-muted-foreground mb-3 opacity-30"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "No Results Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            'No matches for "',
            search,
            '" — try a different search'
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Trophy,
            {
              size: 44,
              className: "text-muted-foreground mb-3 opacity-30"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: filter === "all" ? gameFilter !== "all" ? `No ${gameFilter === "FreeFire" ? "Free Fire" : "BGMI"} Tournaments` : "No Tournaments Yet" : `No ${filter.charAt(0).toUpperCase() + filter.slice(1)} Matches` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: filter === "all" && gameFilter === "all" ? "Check back soon for upcoming matches" : gameFilter !== "all" ? "Try selecting a different game or filter" : "Try a different filter" })
        ] })
      }
    ),
    !loading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pb-4", "data-ocid": "tournaments.list", children: [
      sorted.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TournamentCard, { match: m, index: i + 1 }, m.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 11, className: "inline mr-1" }),
        sorted.length,
        " match",
        sorted.length !== 1 ? "es" : "",
        " shown"
      ] })
    ] })
  ] });
}
export {
  TournamentsPage as default
};
