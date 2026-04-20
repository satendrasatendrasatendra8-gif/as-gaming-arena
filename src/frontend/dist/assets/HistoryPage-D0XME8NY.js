import { c as createLucideIcon, u as useAppStore, x as useTransactions, y as useDepositRequests, z as useWithdrawalRequests, r as reactExports, j as jsxRuntimeExports, W as Wallet, C as Clock, T as Trophy } from "./index-CLs_DJRT.js";
import { B as Badge } from "./badge-B_stxGVa.js";
import { S as Skeleton } from "./skeleton-BoNTw7sj.js";
import { C as ChevronLeft, m as motion } from "./proxy-Cvnd80ha.js";
import { S as Skull } from "./skull-BAA7Tg3-.js";
import "./utils-B6JkuNug.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }]
];
const ArrowDownRight = createLucideIcon("arrow-down-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode);
const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "credits", label: "Credits" },
  { id: "debits", label: "Debits" },
  { id: "pending", label: "Pending" }
];
const SECTION_TABS = [
  { id: "transactions", label: "Transactions", icon: History },
  { id: "deposits", label: "Deposits", icon: CreditCard },
  { id: "withdrawals", label: "Withdrawals", icon: Wallet }
];
function formatDate(d) {
  if (!d) return "—";
  const date = typeof d.toDate === "function" ? d.toDate() : d;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function StatusBadge({
  status
}) {
  const map = {
    approved: "bg-green-600/15 text-green-400 border-green-600/30",
    pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    rejected: "bg-destructive/15 text-destructive border-destructive/30",
    expired: "bg-muted/30 text-muted-foreground border-border"
  };
  const label = {
    approved: "✓ Approved",
    pending: "⏳ Pending",
    rejected: "✕ Rejected",
    expired: "⌛ Expired"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      className: `${map[status]} text-[9px] px-1.5 py-0 border font-semibold uppercase tracking-wide`,
      children: label[status]
    }
  );
}
function getTxMeta(tx) {
  var _a;
  if (tx.type === "credit") {
    const r = ((_a = tx.reason) == null ? void 0 : _a.toLowerCase()) ?? "";
    if (r.includes("win") || r.includes("winner"))
      return {
        Icon: Trophy,
        iconBg: "bg-amber-500/10 border-amber-500/30",
        iconColor: "text-amber-400"
      };
    if (r.includes("kill") || r.includes("kill reward"))
      return {
        Icon: Skull,
        iconBg: "bg-orange-500/10 border-orange-500/30",
        iconColor: "text-orange-400"
      };
    if (r.includes("bonus") || r.includes("admin") || r.includes("gift"))
      return {
        Icon: Gift,
        iconBg: "bg-purple-500/10 border-purple-500/30",
        iconColor: "text-purple-400"
      };
    return {
      Icon: ArrowDownRight,
      iconBg: "bg-green-500/10 border-green-500/30",
      iconColor: "text-green-400"
    };
  }
  return {
    Icon: ArrowUpRight,
    iconBg: "bg-destructive/10 border-destructive/30",
    iconColor: "text-destructive"
  };
}
function RowSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-3.5 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-10 h-10 rounded-full shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-36 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-2.5 w-24 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-20 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 rounded" })
    ] })
  ] });
}
function EmptyState({ message, sub }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.25 },
      className: "gaming-panel rounded-xl p-10 flex flex-col items-center gap-3 text-center",
      "data-ocid": "history.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 24, className: "text-accent opacity-60" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground mb-1", children: message }),
          sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-[220px] mx-auto", children: sub })
        ] })
      ]
    }
  );
}
function SummaryStrip({ txs }) {
  const credits = txs.filter((t) => t.type === "credit" && t.status === "approved").reduce((s, t) => s + t.amount, 0);
  const debits = txs.filter((t) => t.type === "debit" && t.status === "approved").reduce((s, t) => s + t.amount, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -6 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "elevated-card rounded-xl p-3.5 flex items-center gap-2.5",
        "data-ocid": "history.credits.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownRight, { size: 15, className: "text-green-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Total Earned" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-bold text-sm text-green-400 truncate", children: [
              "+",
              credits.toLocaleString()
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -6 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: 0.07 },
        className: "elevated-card rounded-xl p-3.5 flex items-center gap-2.5",
        "data-ocid": "history.debits.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-destructive/10 border border-destructive/25 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 15, className: "text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Total Spent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-bold text-sm text-destructive truncate", children: [
              "−",
              debits.toLocaleString()
            ] })
          ] })
        ]
      }
    )
  ] });
}
function TxRow({ tx, index }) {
  const { Icon, iconBg, iconColor } = getTxMeta(tx);
  const isCredit = tx.type === "credit";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.04, duration: 0.22 },
      className: "flex items-center gap-3 py-3.5 border-b border-border last:border-0",
      "data-ocid": `history.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-10 h-10 rounded-full ${iconBg} border flex items-center justify-center shrink-0`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: iconColor })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate leading-snug", children: tx.reason ?? (isCredit ? "Wallet Credit" : "Wallet Debit") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(tx.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `font-mono font-bold text-sm tabular-nums ${isCredit ? "text-green-400" : "text-destructive"}`,
              children: [
                isCredit ? "+" : "−",
                tx.amount.toLocaleString(),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal ml-0.5 text-muted-foreground", children: "coins" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: tx.status })
        ] })
      ]
    }
  );
}
function DepositCard({
  req,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.05, duration: 0.22 },
      className: "flex items-start gap-3 py-3.5 border-b border-border last:border-0",
      "data-ocid": `history.deposit.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 15, className: "text-green-400" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-snug", children: "Deposit Request" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "UTR: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: req.utr || "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(req.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-sm tabular-nums text-green-400", children: [
            "+",
            req.final_amount.toLocaleString(),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal ml-0.5 text-muted-foreground", children: "coins" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
        ] })
      ]
    }
  );
}
function WithdrawalCard({
  req,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.05, duration: 0.22 },
      className: "flex items-start gap-3 py-3.5 border-b border-border last:border-0",
      "data-ocid": `history.withdrawal.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-destructive/10 border border-destructive/25 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 15, className: "text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-snug", children: "Withdrawal Request" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "UPI: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono truncate", children: req.upi || "—" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(req.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-sm tabular-nums text-destructive", children: [
            "−",
            req.amount.toLocaleString(),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal ml-0.5 text-muted-foreground", children: "coins" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
        ] })
      ]
    }
  );
}
function HistoryPage() {
  const user = useAppStore((s) => s.user);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const transactions = useTransactions((user == null ? void 0 : user.uid) ?? null);
  const { data: deposits, loading: depositsLoading } = useDepositRequests(
    (user == null ? void 0 : user.uid) ?? null
  );
  const { data: withdrawals, loading: withdrawalsLoading } = useWithdrawalRequests((user == null ? void 0 : user.uid) ?? null);
  const [txFilter, setTxFilter] = reactExports.useState("all");
  const [section, setSection] = reactExports.useState("transactions");
  const [txLoading, setTxLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (transactions.length > 0) {
      setTxLoading(false);
      return;
    }
    const timer = setTimeout(() => setTxLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [transactions]);
  const filteredTx = reactExports.useMemo(() => {
    switch (txFilter) {
      case "credits":
        return transactions.filter((t) => t.type === "credit");
      case "debits":
        return transactions.filter((t) => t.type === "debit");
      case "pending":
        return transactions.filter((t) => t.status === "pending");
      default:
        return transactions;
    }
  }, [transactions, txFilter]);
  const pendingTxCount = transactions.filter(
    (t) => t.status === "pending"
  ).length;
  const pendingDepositCount = deposits.filter(
    (d) => d.status === "pending"
  ).length;
  const pendingWithdrawalCount = withdrawals.filter(
    (w) => w.status === "pending"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-6", "data-ocid": "history.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "aria-label": "Back to home",
          "data-ocid": "history.back_button",
          onClick: () => setActiveTab("home"),
          className: "w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16, className: "text-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 18, className: "text-accent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg text-foreground", children: "Transaction History" })
    ] }),
    txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[68px] rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[68px] rounded-xl" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryStrip, { txs: transactions }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 bg-secondary rounded-lg p-1 border border-border",
        role: "tablist",
        "data-ocid": "history.section.tab",
        children: SECTION_TABS.map((tab) => {
          const pendingBadge = tab.id === "transactions" ? pendingTxCount : tab.id === "deposits" ? pendingDepositCount : pendingWithdrawalCount;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": section === tab.id,
              onClick: () => setSection(tab.id),
              "data-ocid": `history.section.${tab.id}`,
              className: `flex-1 relative flex items-center justify-center gap-1 text-xs font-semibold py-1.5 px-1 rounded-md transition-smooth focus-visible:ring-1 focus-visible:ring-accent outline-none ${section === tab.id ? "bg-accent text-accent-foreground shadow" : "text-muted-foreground hover:text-foreground"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(tab.icon, { size: 11 }),
                tab.label,
                pendingBadge > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 bg-amber-500/90 text-[9px] font-bold text-black rounded-full px-1", children: pendingBadge })
              ]
            },
            tab.id
          );
        })
      }
    ),
    section === "transactions" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1.5 bg-secondary rounded-lg p-1 border border-border",
          "data-ocid": "history.filter.tab",
          role: "tablist",
          children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": txFilter === tab.id,
              onClick: () => setTxFilter(tab.id),
              "data-ocid": `history.filter.${tab.id}`,
              className: `flex-1 relative text-xs font-semibold py-1.5 px-2 rounded-md transition-smooth focus-visible:ring-1 focus-visible:ring-accent outline-none ${txFilter === tab.id ? "bg-card text-foreground shadow" : "text-muted-foreground hover:text-foreground"}`,
              children: [
                tab.label,
                tab.id === "pending" && pendingTxCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 bg-amber-500/90 text-[9px] font-bold text-black rounded-full px-1", children: pendingTxCount })
              ]
            },
            tab.id
          ))
        }
      ),
      txLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "elevated-card rounded-xl px-4",
          "data-ocid": "history.loading_state",
          children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSkeleton, {}, k))
        }
      ),
      !txLoading && filteredTx.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          message: txFilter === "all" ? "No Transactions Yet" : txFilter === "pending" ? "No Pending Transactions" : txFilter === "credits" ? "No Credits Yet" : "No Debits Yet",
          sub: txFilter === "all" ? "Deposits, entries, winnings, and bonuses appear here." : "Switch to All to see your complete history."
        }
      ),
      !txLoading && filteredTx.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "elevated-card rounded-xl overflow-hidden px-4",
          "data-ocid": "history.list",
          children: filteredTx.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TxRow, { tx, index: i + 1 }, tx.id))
        }
      )
    ] }),
    section === "deposits" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      depositsLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "elevated-card rounded-xl px-4",
          "data-ocid": "history.deposits.loading_state",
          children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSkeleton, {}, k))
        }
      ),
      !depositsLoading && deposits.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          message: "No Deposit Requests",
          sub: "Your deposit requests will appear here once you make one."
        }
      ),
      !depositsLoading && deposits.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        pendingDepositCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gaming-panel rounded-xl px-4 py-2.5 flex items-center gap-2 border-amber-500/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-400 font-semibold", children: [
            pendingDepositCount,
            " deposit",
            pendingDepositCount > 1 ? "s" : "",
            " awaiting admin approval"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "elevated-card rounded-xl overflow-hidden px-4",
            "data-ocid": "history.deposits.list",
            children: deposits.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DepositCard, { req, index: i + 1 }, req.id))
          }
        )
      ] })
    ] }),
    section === "withdrawals" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      withdrawalsLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "elevated-card rounded-xl px-4",
          "data-ocid": "history.withdrawals.loading_state",
          children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSkeleton, {}, k))
        }
      ),
      !withdrawalsLoading && withdrawals.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          message: "No Withdrawal Requests",
          sub: "Your withdrawal requests will appear here once submitted."
        }
      ),
      !withdrawalsLoading && withdrawals.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        pendingWithdrawalCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gaming-panel rounded-xl px-4 py-2.5 flex items-center gap-2 border-amber-500/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-400 font-semibold", children: [
            pendingWithdrawalCount,
            " withdrawal",
            pendingWithdrawalCount > 1 ? "s" : "",
            " pending — admin will process shortly"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "elevated-card rounded-xl overflow-hidden px-4",
            "data-ocid": "history.withdrawals.list",
            children: withdrawals.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WithdrawalCard, { req, index: i + 1 }, req.id))
          }
        )
      ] })
    ] })
  ] });
}
export {
  HistoryPage as default
};
