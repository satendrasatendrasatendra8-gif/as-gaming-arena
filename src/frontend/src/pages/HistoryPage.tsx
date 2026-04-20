import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ClockIcon,
  CreditCard,
  Gift,
  History,
  Skull,
  Trophy,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import {
  useDepositRequests,
  useTransactions,
  useWithdrawalRequests,
} from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type { DepositRequest, Transaction, WithdrawalRequest } from "../types";

type FilterTab = "all" | "credits" | "debits" | "pending";
type SectionTab = "transactions" | "deposits" | "withdrawals";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "credits", label: "Credits" },
  { id: "debits", label: "Debits" },
  { id: "pending", label: "Pending" },
];

const SECTION_TABS: {
  id: SectionTab;
  label: string;
  icon: React.ElementType;
}[] = [
  { id: "transactions", label: "Transactions", icon: History },
  { id: "deposits", label: "Deposits", icon: CreditCard },
  { id: "withdrawals", label: "Withdrawals", icon: Wallet },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

type TimestampLike = { toDate?: () => Date } | Date | null;

function formatDate(d: TimestampLike): string {
  if (!d) return "—";
  const date =
    typeof (d as { toDate?: () => Date }).toDate === "function"
      ? (d as { toDate: () => Date }).toDate()
      : (d as Date);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusBadge({
  status,
}: {
  status: "pending" | "approved" | "rejected" | "expired";
}) {
  const map = {
    approved: "bg-green-600/15 text-green-400 border-green-600/30",
    pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    rejected: "bg-destructive/15 text-destructive border-destructive/30",
    expired: "bg-muted/30 text-muted-foreground border-border",
  } as const;
  const label = {
    approved: "✓ Approved",
    pending: "⏳ Pending",
    rejected: "✕ Rejected",
    expired: "⌛ Expired",
  } as const;
  return (
    <Badge
      className={`${map[status]} text-[9px] px-1.5 py-0 border font-semibold uppercase tracking-wide`}
    >
      {label[status]}
    </Badge>
  );
}

function getTxMeta(tx: Transaction): {
  Icon: React.ElementType;
  iconBg: string;
  iconColor: string;
} {
  if (tx.type === "credit") {
    const r = tx.reason?.toLowerCase() ?? "";
    if (r.includes("win") || r.includes("winner"))
      return {
        Icon: Trophy,
        iconBg: "bg-amber-500/10 border-amber-500/30",
        iconColor: "text-amber-400",
      };
    if (r.includes("kill") || r.includes("kill reward"))
      return {
        Icon: Skull,
        iconBg: "bg-orange-500/10 border-orange-500/30",
        iconColor: "text-orange-400",
      };
    if (r.includes("bonus") || r.includes("admin") || r.includes("gift"))
      return {
        Icon: Gift,
        iconBg: "bg-purple-500/10 border-purple-500/30",
        iconColor: "text-purple-400",
      };
    return {
      Icon: ArrowDownRight,
      iconBg: "bg-green-500/10 border-green-500/30",
      iconColor: "text-green-400",
    };
  }
  return {
    Icon: ArrowUpRight,
    iconBg: "bg-destructive/10 border-destructive/30",
    iconColor: "text-destructive",
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function RowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-border last:border-0">
      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-36 rounded" />
        <Skeleton className="h-2.5 w-24 rounded" />
      </div>
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <Skeleton className="h-3.5 w-20 rounded" />
        <Skeleton className="h-4 w-16 rounded" />
      </div>
    </div>
  );
}

function EmptyState({ message, sub }: { message: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="gaming-panel rounded-xl p-10 flex flex-col items-center gap-3 text-center"
      data-ocid="history.empty_state"
    >
      <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
        <ClockIcon size={24} className="text-accent opacity-60" />
      </div>
      <div>
        <p className="font-display font-bold text-base text-foreground mb-1">
          {message}
        </p>
        {sub && (
          <p className="text-muted-foreground text-sm max-w-[220px] mx-auto">
            {sub}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function SummaryStrip({ txs }: { txs: Transaction[] }) {
  const credits = txs
    .filter((t) => t.type === "credit" && t.status === "approved")
    .reduce((s, t) => s + t.amount, 0);
  const debits = txs
    .filter((t) => t.type === "debit" && t.status === "approved")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="grid grid-cols-2 gap-3">
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="elevated-card rounded-xl p-3.5 flex items-center gap-2.5"
        data-ocid="history.credits.card"
      >
        <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center shrink-0">
          <ArrowDownRight size={15} className="text-green-400" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
            Total Earned
          </p>
          <p className="font-mono font-bold text-sm text-green-400 truncate">
            +{credits.toLocaleString()}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.07 }}
        className="elevated-card rounded-xl p-3.5 flex items-center gap-2.5"
        data-ocid="history.debits.card"
      >
        <div className="w-9 h-9 rounded-full bg-destructive/10 border border-destructive/25 flex items-center justify-center shrink-0">
          <ArrowUpRight size={15} className="text-destructive" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
            Total Spent
          </p>
          <p className="font-mono font-bold text-sm text-destructive truncate">
            −{debits.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function TxRow({ tx, index }: { tx: Transaction; index: number }) {
  const { Icon, iconBg, iconColor } = getTxMeta(tx);
  const isCredit = tx.type === "credit";

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.22 }}
      className="flex items-center gap-3 py-3.5 border-b border-border last:border-0"
      data-ocid={`history.item.${index}`}
    >
      <div
        className={`w-10 h-10 rounded-full ${iconBg} border flex items-center justify-center shrink-0`}
      >
        <Icon size={16} className={iconColor} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate leading-snug">
          {tx.reason ?? (isCredit ? "Wallet Credit" : "Wallet Debit")}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatDate(tx.createdAt)}
        </p>
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        <span
          className={`font-mono font-bold text-sm tabular-nums ${
            isCredit ? "text-green-400" : "text-destructive"
          }`}
        >
          {isCredit ? "+" : "−"}
          {tx.amount.toLocaleString()}
          <span className="text-[10px] font-normal ml-0.5 text-muted-foreground">
            coins
          </span>
        </span>
        <StatusBadge status={tx.status} />
      </div>
    </motion.div>
  );
}

function DepositCard({
  req,
  index,
}: {
  req: DepositRequest;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.22 }}
      className="flex items-start gap-3 py-3.5 border-b border-border last:border-0"
      data-ocid={`history.deposit.item.${index}`}
    >
      <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center shrink-0 mt-0.5">
        <CreditCard size={15} className="text-green-400" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground leading-snug">
          Deposit Request
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          UTR: <span className="font-mono">{req.utr || "—"}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDate(req.createdAt)}
        </p>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className="font-mono font-bold text-sm tabular-nums text-green-400">
          +{req.final_amount.toLocaleString()}
          <span className="text-[10px] font-normal ml-0.5 text-muted-foreground">
            coins
          </span>
        </span>
        <StatusBadge status={req.status} />
      </div>
    </motion.div>
  );
}

function WithdrawalCard({
  req,
  index,
}: {
  req: WithdrawalRequest;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.22 }}
      className="flex items-start gap-3 py-3.5 border-b border-border last:border-0"
      data-ocid={`history.withdrawal.item.${index}`}
    >
      <div className="w-10 h-10 rounded-full bg-destructive/10 border border-destructive/25 flex items-center justify-center shrink-0 mt-0.5">
        <Wallet size={15} className="text-destructive" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground leading-snug">
          Withdrawal Request
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          UPI: <span className="font-mono truncate">{req.upi || "—"}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDate(req.createdAt)}
        </p>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className="font-mono font-bold text-sm tabular-nums text-destructive">
          −{req.amount.toLocaleString()}
          <span className="text-[10px] font-normal ml-0.5 text-muted-foreground">
            coins
          </span>
        </span>
        <StatusBadge status={req.status} />
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HistoryPage() {
  const user = useAppStore((s) => s.user);
  const setActiveTab = useAppStore((s) => s.setActiveTab);

  const transactions = useTransactions(user?.uid ?? null);
  const { data: deposits, loading: depositsLoading } = useDepositRequests(
    user?.uid ?? null,
  );
  const { data: withdrawals, loading: withdrawalsLoading } =
    useWithdrawalRequests(user?.uid ?? null);

  const [txFilter, setTxFilter] = useState<FilterTab>("all");
  const [section, setSection] = useState<SectionTab>("transactions");
  const [txLoading, setTxLoading] = useState(true);

  useEffect(() => {
    if (transactions.length > 0) {
      setTxLoading(false);
      return;
    }
    const timer = setTimeout(() => setTxLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [transactions]);

  const filteredTx = useMemo(() => {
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
    (t) => t.status === "pending",
  ).length;
  const pendingDepositCount = deposits.filter(
    (d) => d.status === "pending",
  ).length;
  const pendingWithdrawalCount = withdrawals.filter(
    (w) => w.status === "pending",
  ).length;

  return (
    <div className="space-y-4 pb-6" data-ocid="history.page">
      {/* Header */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Back to home"
          data-ocid="history.back_button"
          onClick={() => setActiveTab("home")}
          className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors"
        >
          <ChevronLeft size={16} className="text-foreground" />
        </button>
        <History size={18} className="text-accent" />
        <h1 className="font-display font-bold text-lg text-foreground">
          Transaction History
        </h1>
      </div>

      {/* Summary strip */}
      {txLoading ? (
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-[68px] rounded-xl" />
          <Skeleton className="h-[68px] rounded-xl" />
        </div>
      ) : (
        <SummaryStrip txs={transactions} />
      )}

      {/* Section tabs */}
      <div
        className="flex gap-1 bg-secondary rounded-lg p-1 border border-border"
        role="tablist"
        data-ocid="history.section.tab"
      >
        {SECTION_TABS.map((tab) => {
          const pendingBadge =
            tab.id === "transactions"
              ? pendingTxCount
              : tab.id === "deposits"
                ? pendingDepositCount
                : pendingWithdrawalCount;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={section === tab.id}
              onClick={() => setSection(tab.id)}
              data-ocid={`history.section.${tab.id}`}
              className={`flex-1 relative flex items-center justify-center gap-1 text-xs font-semibold py-1.5 px-1 rounded-md transition-smooth focus-visible:ring-1 focus-visible:ring-accent outline-none ${
                section === tab.id
                  ? "bg-accent text-accent-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon size={11} />
              {tab.label}
              {pendingBadge > 0 && (
                <span className="ml-0.5 bg-amber-500/90 text-[9px] font-bold text-black rounded-full px-1">
                  {pendingBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Transactions Section ── */}
      {section === "transactions" && (
        <>
          {/* Filter tabs */}
          <div
            className="flex gap-1.5 bg-secondary rounded-lg p-1 border border-border"
            data-ocid="history.filter.tab"
            role="tablist"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={txFilter === tab.id}
                onClick={() => setTxFilter(tab.id)}
                data-ocid={`history.filter.${tab.id}`}
                className={`flex-1 relative text-xs font-semibold py-1.5 px-2 rounded-md transition-smooth focus-visible:ring-1 focus-visible:ring-accent outline-none ${
                  txFilter === tab.id
                    ? "bg-card text-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {tab.id === "pending" && pendingTxCount > 0 && (
                  <span className="ml-1 bg-amber-500/90 text-[9px] font-bold text-black rounded-full px-1">
                    {pendingTxCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {txLoading && (
            <div
              className="elevated-card rounded-xl px-4"
              data-ocid="history.loading_state"
            >
              {[1, 2, 3, 4].map((k) => (
                <RowSkeleton key={k} />
              ))}
            </div>
          )}

          {!txLoading && filteredTx.length === 0 && (
            <EmptyState
              message={
                txFilter === "all"
                  ? "No Transactions Yet"
                  : txFilter === "pending"
                    ? "No Pending Transactions"
                    : txFilter === "credits"
                      ? "No Credits Yet"
                      : "No Debits Yet"
              }
              sub={
                txFilter === "all"
                  ? "Deposits, entries, winnings, and bonuses appear here."
                  : "Switch to All to see your complete history."
              }
            />
          )}

          {!txLoading && filteredTx.length > 0 && (
            <div
              className="elevated-card rounded-xl overflow-hidden px-4"
              data-ocid="history.list"
            >
              {filteredTx.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} index={i + 1} />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Deposits Section ── */}
      {section === "deposits" && (
        <>
          {depositsLoading && (
            <div
              className="elevated-card rounded-xl px-4"
              data-ocid="history.deposits.loading_state"
            >
              {[1, 2, 3].map((k) => (
                <RowSkeleton key={k} />
              ))}
            </div>
          )}

          {!depositsLoading && deposits.length === 0 && (
            <EmptyState
              message="No Deposit Requests"
              sub="Your deposit requests will appear here once you make one."
            />
          )}

          {!depositsLoading && deposits.length > 0 && (
            <>
              {/* Pending highlight */}
              {pendingDepositCount > 0 && (
                <div className="gaming-panel rounded-xl px-4 py-2.5 flex items-center gap-2 border-amber-500/30">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                  <p className="text-xs text-amber-400 font-semibold">
                    {pendingDepositCount} deposit
                    {pendingDepositCount > 1 ? "s" : ""} awaiting admin approval
                  </p>
                </div>
              )}
              <div
                className="elevated-card rounded-xl overflow-hidden px-4"
                data-ocid="history.deposits.list"
              >
                {deposits.map((req, i) => (
                  <DepositCard key={req.id} req={req} index={i + 1} />
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* ── Withdrawals Section ── */}
      {section === "withdrawals" && (
        <>
          {withdrawalsLoading && (
            <div
              className="elevated-card rounded-xl px-4"
              data-ocid="history.withdrawals.loading_state"
            >
              {[1, 2, 3].map((k) => (
                <RowSkeleton key={k} />
              ))}
            </div>
          )}

          {!withdrawalsLoading && withdrawals.length === 0 && (
            <EmptyState
              message="No Withdrawal Requests"
              sub="Your withdrawal requests will appear here once submitted."
            />
          )}

          {!withdrawalsLoading && withdrawals.length > 0 && (
            <>
              {pendingWithdrawalCount > 0 && (
                <div className="gaming-panel rounded-xl px-4 py-2.5 flex items-center gap-2 border-amber-500/30">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                  <p className="text-xs text-amber-400 font-semibold">
                    {pendingWithdrawalCount} withdrawal
                    {pendingWithdrawalCount > 1 ? "s" : ""} pending — admin will
                    process shortly
                  </p>
                </div>
              )}
              <div
                className="elevated-card rounded-xl overflow-hidden px-4"
                data-ocid="history.withdrawals.list"
              >
                {withdrawals.map((req, i) => (
                  <WithdrawalCard key={req.id} req={req} index={i + 1} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
