import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransactionPublic {
    id: TxId;
    status: TransactionStatus;
    userId: UserId;
    note: string;
    timestamp: Timestamp;
    txType: TransactionType;
    amount: bigint;
}
export type Timestamp = bigint;
export interface UserPublic {
    id: UserId;
    freefireUid: string;
    name: string;
    walletBalance: bigint;
}
export interface TournamentPublic {
    id: TournamentId;
    status: MatchStatus;
    joinedCount: bigint;
    mapName: string;
    isPaid: boolean;
    roomPassword: string;
    entryFee: bigint;
    roomId: string;
    winners: Array<UserId>;
    maxPlayers: bigint;
    prizePool: bigint;
    scheduledAt: Timestamp;
    matchName: string;
}
export type TxId = bigint;
export interface ParticipantPublic {
    freefireUid: string;
    userId: UserId;
    joinedAt: Timestamp;
    isWinner: boolean;
}
export type WithdrawId = bigint;
export interface WithdrawRequestPublic {
    id: WithdrawId;
    status: WithdrawStatus;
    userId: UserId;
    timestamp: Timestamp;
    upiId: string;
    amount: bigint;
}
export type TournamentId = bigint;
export interface CreateTournamentInput {
    mapName: string;
    entryFee: bigint;
    maxPlayers: bigint;
    prizePool: bigint;
    scheduledAt: Timestamp;
    matchName: string;
}
export type UserId = Principal;
export interface AdminEarningsSummary {
    commissionEarnings: bigint;
    withdrawFees: bigint;
    totalEarnings: bigint;
}
export enum MatchStatus {
    upcoming = "upcoming",
    live = "live",
    completed = "completed"
}
export enum TransactionStatus {
    pending = "pending",
    rejected = "rejected",
    success = "success"
}
export enum TransactionType {
    win = "win",
    withdraw = "withdraw",
    addMoney = "addMoney",
    debit = "debit",
    adminBonus = "adminBonus"
}
export enum WithdrawStatus {
    cancelled = "cancelled",
    pending = "pending",
    paid = "paid"
}
export interface backendInterface {
    adminAddCoinsToUser(token: string, userId: UserId, amount: bigint, reason: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminApproveAddMoney(txId: bigint, adminToken: string): Promise<boolean>;
    adminApproveWithdraw(withdrawId: bigint, adminToken: string): Promise<boolean>;
    adminCreateTournament(input: CreateTournamentInput, adminToken: string): Promise<bigint>;
    adminGetAllTransactions(adminToken: string): Promise<Array<TransactionPublic>>;
    adminGetAllUsers(adminToken: string): Promise<Array<UserPublic>>;
    adminGetEarnings(adminToken: string): Promise<AdminEarningsSummary>;
    adminGetPendingAddMoney(adminToken: string): Promise<Array<TransactionPublic>>;
    adminGetPendingWithdrawals(adminToken: string): Promise<Array<WithdrawRequestPublic>>;
    adminGetTournaments(adminToken: string): Promise<Array<TournamentPublic>>;
    adminLogin(email: string, password: string): Promise<string | null>;
    adminLogout(token: string): Promise<void>;
    adminMarkWinner(tournamentId: bigint, winnerId: UserId, adminToken: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminRejectAddMoney(txId: bigint, adminToken: string): Promise<boolean>;
    adminRejectWithdraw(withdrawId: bigint, adminToken: string): Promise<boolean>;
    adminSelectWinners(tournamentId: bigint, winnerIds: Array<UserId>, adminToken: string): Promise<boolean>;
    adminSetMatchStatus(tournamentId: bigint, status: MatchStatus, adminToken: string): Promise<boolean>;
    adminSetRoomCredentials(tournamentId: bigint, roomId: string, roomPassword: string, adminToken: string): Promise<boolean>;
    getMe(): Promise<UserPublic | null>;
    getMyParticipations(): Promise<Array<TournamentPublic>>;
    getMyTransactions(): Promise<Array<TransactionPublic>>;
    getMyWithdrawals(): Promise<Array<WithdrawRequestPublic>>;
    getTournament(tournamentId: bigint): Promise<TournamentPublic | null>;
    getTournamentParticipants(tournamentId: bigint, adminToken: string): Promise<Array<ParticipantPublic> | null>;
    getTournaments(): Promise<Array<TournamentPublic>>;
    getWalletBalance(): Promise<bigint | null>;
    joinTournament(tournamentId: bigint, freefireUid: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    register(name: string, freefireUid: string): Promise<boolean>;
    requestAddMoney(amount: bigint): Promise<bigint>;
    requestWithdraw(amount: bigint, upiId: string): Promise<bigint>;
}
