import type { Timestamp } from "firebase/firestore";

export type TabId =
  | "home"
  | "tournaments"
  | "kills"
  | "wallet"
  | "history"
  | "admin";

export interface User {
  uid: string;
  name: string;
  email: string;
  coins: number;
  isAdmin: boolean;
  createdAt: Date | null;
}

export interface Match {
  id: string;
  matchName: string;
  gameType: "BGMI" | "FreeFire";
  entryFee: number;
  prize: number;
  roomId: string;
  password: string;
  status: "upcoming" | "live" | "completed";
  matchTime: Timestamp | null;
  perKillRate: number;
  isPaid?: boolean;
  createdAt: Timestamp | null;
}

export interface DepositRequest {
  id: string;
  userId: string;
  original_amount: number;
  unique_code: number;
  final_amount: number;
  utr: string;
  screenshot_url: string;
  status: "pending" | "approved" | "rejected" | "expired";
  createdAt: Timestamp | null;
  approvedAt?: Timestamp | null;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  amount: number;
  upi: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Timestamp | null;
  paidAt?: Timestamp | null;
}

export interface Transaction {
  id: string;
  uid: string;
  amount: number;
  type: "credit" | "debit";
  reason: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Timestamp | null;
  credited?: boolean;
}

export interface KillSubmission {
  id: string;
  userId: string;
  matchId: string;
  kills: number;
  screenshotUrl: string;
  coinsEarned: number;
  status: "pending" | "approved" | "rejected";
  createdAt: Timestamp | null;
}

export interface Participant {
  id: string;
  matchId: string;
  uid: string;
  name: string;
  status: "joined";
  isWinner: boolean;
}

export interface AppState {
  user: User | null;
  loading: boolean;
  activeTab: TabId;
}

export interface ActionLog {
  id?: string;
  adminUserId: string;
  adminEmail?: string;
  targetUserId: string;
  action:
    | "approve_deposit"
    | "reject_deposit"
    | "approve_withdrawal"
    | "reject_withdrawal"
    | "approve_kills"
    | "reject_kills";
  requestId: string;
  collection: string;
  reason?: string;
  amount?: number;
  timestamp: Timestamp | null;
}
