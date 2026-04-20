import { useEffect, useState } from "react";
import {
  collection,
  db,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  where,
} from "../firebase";
import type {
  DepositRequest,
  KillSubmission,
  Match,
  Participant,
  Transaction,
  User,
  WithdrawalRequest,
} from "../types";

interface HookResult<T> {
  data: T[];
  loading: boolean;
  error: string | null;
}

// ─── useUserData ────────────────────────────────────────────────────────────

export function useUserData(uid: string | null): User | null {
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    if (!uid) return;
    const unsub = onSnapshot(doc(db, "users", uid), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setUserData({
          uid: snap.id,
          name: d.name ?? "",
          email: d.email ?? "",
          coins: d.coins ?? 0,
          isAdmin: d.isAdmin ?? false,
          createdAt: d.createdAt?.toDate?.() ?? null,
        });
      }
    });
    return unsub;
  }, [uid]);

  return userData;
}

// ─── useMatches ─────────────────────────────────────────────────────────────

export function useMatches(): { matches: Match[]; loading: boolean } {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "matches"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setMatches(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            matchName: data.matchName ?? "",
            gameType: data.gameType ?? "FreeFire",
            entryFee: data.entryFee ?? 0,
            prize: data.prize ?? 0,
            roomId: data.roomId ?? "",
            password: data.password ?? "",
            status: data.status ?? "upcoming",
            matchTime: data.matchTime ?? null,
            perKillRate: data.perKillRate ?? 0,
            createdAt: data.createdAt ?? null,
          };
        }),
      );
      setLoading(false);
    });
    return unsub;
  }, []);

  return { matches, loading };
}

export function useAllMatches(): Match[] {
  const { matches } = useMatches();
  return matches;
}

// ─── useTransactions ────────────────────────────────────────────────────────

export function useTransactions(uid: string | null): Transaction[] {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "transactions"),
      where("uid", "==", uid),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, (snap) => {
      setTransactions(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            uid: data.uid ?? "",
            amount: data.amount ?? 0,
            type: data.type ?? "credit",
            reason: data.reason ?? "",
            status: data.status ?? "approved",
            createdAt: data.createdAt ?? null,
            credited: data.credited ?? false,
          };
        }),
      );
    });
    return unsub;
  }, [uid]);

  return transactions;
}

// ─── useDepositRequests ─────────────────────────────────────────────────────

export function useDepositRequests(
  userId: string | null,
): HookResult<DepositRequest> {
  const [data, setData] = useState<DepositRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "deposit_requests"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: raw.userId ?? "",
              original_amount: raw.original_amount ?? 0,
              unique_code: raw.unique_code ?? 0,
              final_amount: raw.final_amount ?? 0,
              utr: raw.utr ?? "",
              screenshot_url: raw.screenshot_url ?? "",
              status: raw.status ?? "pending",
              createdAt: raw.createdAt ?? null,
              approvedAt: raw.approvedAt ?? null,
            };
          }),
        );
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [userId]);

  return { data, loading, error };
}

// ─── useWithdrawalRequests ──────────────────────────────────────────────────

export function useWithdrawalRequests(
  userId: string | null,
): HookResult<WithdrawalRequest> {
  const [data, setData] = useState<WithdrawalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "withdrawal_requests"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: raw.userId ?? "",
              amount: raw.amount ?? 0,
              upi: raw.upi ?? "",
              status: raw.status ?? "pending",
              createdAt: raw.createdAt ?? null,
              paidAt: raw.paidAt ?? null,
            };
          }),
        );
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [userId]);

  return { data, loading, error };
}

// ─── useKillSubmissions ─────────────────────────────────────────────────────

export function useKillSubmissions(
  userId: string | null,
): HookResult<KillSubmission> {
  const [data, setData] = useState<KillSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "kills_submissions"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: raw.userId ?? "",
              matchId: raw.matchId ?? "",
              kills: raw.kills ?? 0,
              screenshotUrl: raw.screenshotUrl ?? "",
              coinsEarned: raw.coinsEarned ?? 0,
              status: raw.status ?? "pending",
              createdAt: raw.createdAt ?? null,
            };
          }),
        );
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [userId]);

  return { data, loading, error };
}

// ─── useParticipants ────────────────────────────────────────────────────────
// Returns a plain array for backward compatibility with TournamentCard / WinnersPanel

export function useParticipants(matchId: string | null): Participant[] {
  const [data, setData] = useState<Participant[]>([]);

  useEffect(() => {
    if (!matchId) return;
    const q = query(
      collection(db, "participants"),
      where("matchId", "==", matchId),
    );
    const unsub = onSnapshot(q, (snap) => {
      setData(
        snap.docs.map((d) => {
          const raw = d.data();
          return {
            id: d.id,
            matchId: raw.matchId ?? "",
            uid: raw.uid ?? "",
            name: raw.name ?? "",
            status: "joined" as const,
            isWinner: raw.isWinner ?? false,
          };
        }),
      );
    });
    return unsub;
  }, [matchId]);

  return data;
}

// ─── getAllUsers (one-time fetch) ────────────────────────────────────────────

export async function getAllUsers(): Promise<User[]> {
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      uid: d.id,
      name: data.name ?? "",
      email: data.email ?? "",
      coins: data.coins ?? 0,
      isAdmin: data.isAdmin ?? false,
      createdAt: data.createdAt?.toDate?.() ?? null,
    };
  });
}
