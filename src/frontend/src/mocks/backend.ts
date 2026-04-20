import type { backendInterface, TransactionPublic, UserPublic, TournamentPublic, WithdrawRequestPublic, AdminEarningsSummary, ParticipantPublic } from "../backend";
import { MatchStatus, TransactionStatus, TransactionType, WithdrawStatus } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const samplePrincipal = Principal.fromText("aaaaa-aa");
const samplePrincipal2 = Principal.fromText("2vxsx-fae");

const sampleTournaments: TournamentPublic[] = [
  {
    id: BigInt(1),
    matchName: "Free Fire Grand Championship",
    mapName: "Bermuda",
    entryFee: BigInt(50),
    prizePool: BigInt(5000),
    maxPlayers: BigInt(50),
    joinedCount: BigInt(23),
    status: MatchStatus.upcoming,
    roomId: "",
    roomPassword: "",
    winners: [],
    isPaid: false,
    scheduledAt: BigInt(Date.now() * 1_000_000 + 86400000 * 1_000_000),
  },
  {
    id: BigInt(2),
    matchName: "Squad Battle Royale",
    mapName: "Kalahari",
    entryFee: BigInt(100),
    prizePool: BigInt(10000),
    maxPlayers: BigInt(100),
    joinedCount: BigInt(87),
    status: MatchStatus.live,
    roomId: "FF12345",
    roomPassword: "battle2024",
    winners: [],
    isPaid: false,
    scheduledAt: BigInt(Date.now() * 1_000_000),
  },
  {
    id: BigInt(3),
    matchName: "Solo Survival Cup",
    mapName: "Purgatory",
    entryFee: BigInt(25),
    prizePool: BigInt(2000),
    maxPlayers: BigInt(80),
    joinedCount: BigInt(80),
    status: MatchStatus.completed,
    roomId: "FF99001",
    roomPassword: "solo2024",
    winners: [samplePrincipal],
    isPaid: true,
    scheduledAt: BigInt(Date.now() * 1_000_000 - 86400000 * 1_000_000),
  },
];

const sampleTransactions: TransactionPublic[] = [
  {
    id: BigInt(1),
    userId: samplePrincipal,
    amount: BigInt(100),
    txType: TransactionType.addMoney,
    status: TransactionStatus.success,
    note: "Add money request",
    timestamp: BigInt(Date.now() * 1000000 - 86400000000000),
  },
  {
    id: BigInt(2),
    userId: samplePrincipal,
    amount: BigInt(50),
    txType: TransactionType.debit,
    status: TransactionStatus.success,
    note: "Entry fee for Free Fire Grand Championship",
    timestamp: BigInt(Date.now() * 1000000 - 3600000000000),
  },
  {
    id: BigInt(3),
    userId: samplePrincipal,
    amount: BigInt(100),
    txType: TransactionType.addMoney,
    status: TransactionStatus.pending,
    note: "Add money request",
    timestamp: BigInt(Date.now() * 1000000),
  },
];

const sampleWithdrawals: WithdrawRequestPublic[] = [
  {
    id: BigInt(1),
    userId: samplePrincipal,
    amount: BigInt(200),
    upiId: "player@upi",
    status: WithdrawStatus.pending,
    timestamp: BigInt(Date.now() * 1000000),
  },
];

const sampleUser: UserPublic = {
  id: samplePrincipal,
  name: "ProGamer99",
  freefireUid: "123456789",
  walletBalance: BigInt(500),
};

const sampleEarnings: AdminEarningsSummary = {
  totalEarnings: BigInt(1250),
  commissionEarnings: BigInt(950),
  withdrawFees: BigInt(150),
};

export const mockBackend: backendInterface = {
  adminAddCoinsToUser: async (_token, _userId, _amount, _reason) => ({ __kind__: "ok", ok: _amount }),
  adminApproveAddMoney: async (_txId, _adminToken) => true,
  adminApproveWithdraw: async (_withdrawId, _adminToken) => true,
  adminCreateTournament: async (_input, _adminToken) => BigInt(4),
  adminGetAllTransactions: async (_adminToken) => sampleTransactions,
  adminGetAllUsers: async (_adminToken) => [sampleUser],
  adminGetEarnings: async (_adminToken) => sampleEarnings,
  adminGetPendingAddMoney: async (_adminToken) => sampleTransactions.filter(t => t.status === TransactionStatus.pending),
  adminGetPendingWithdrawals: async (_adminToken) => sampleWithdrawals,
  adminGetTournaments: async (_adminToken) => sampleTournaments,
  adminLogin: async (email, password) => {
    const adminEmails = ["admin@asgaming.com", "satendrasatendrasatendra@gmail.com"];
    if (adminEmails.includes(email) && password === "admin123") {
      return "mock-admin-token-12345";
    }
    return null;
  },
  adminLogout: async (_token) => undefined,
  adminRejectAddMoney: async (_txId, _adminToken) => true,
  adminRejectWithdraw: async (_withdrawId, _adminToken) => true,
  adminSelectWinners: async (_tournamentId, _winnerIds, _adminToken) => true,
  adminSetMatchStatus: async (_tournamentId, _status, _adminToken) => true,
  adminSetRoomCredentials: async (_tournamentId, _roomId, _roomPassword, _adminToken) => true,
  getMe: async () => sampleUser,
  getMyTransactions: async () => sampleTransactions,
  getMyWithdrawals: async () => sampleWithdrawals,
  getTournament: async (tournamentId) => sampleTournaments.find(t => t.id === tournamentId) ?? null,
  getTournaments: async () => sampleTournaments,
  getWalletBalance: async () => BigInt(500),
  joinTournament: async (_tournamentId, _freefireUid) => ({ __kind__: "ok", ok: null }),
  register: async (_name, _freefireUid) => true,
  requestAddMoney: async (_amount) => BigInt(4),
  requestWithdraw: async (_amount, _upiId) => BigInt(2),
  getMyParticipations: async () => sampleTournaments.filter(t => t.status !== "completed" as unknown as TournamentPublic["status"]).slice(0, 1),
  getTournamentParticipants: async (_tournamentId, _adminToken): Promise<ParticipantPublic[] | null> => [
    { userId: samplePrincipal, freefireUid: "123456789", joinedAt: BigInt(Date.now() * 1_000_000), isWinner: false },
    { userId: samplePrincipal2, freefireUid: "987654321", joinedAt: BigInt(Date.now() * 1_000_000), isWinner: false },
  ],
  adminMarkWinner: async (_tournamentId, _winnerId, _adminToken) => ({ __kind__: "ok" as const, ok: null }),
};
