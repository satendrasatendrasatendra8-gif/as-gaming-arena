import UserTypes "types/user";
import TournTypes "types/tournament";
import AdminLib "lib/admin";
import UserApiMixin "mixins/user-api";
import TournApiMixin "mixins/tournament-api";
import AdminApiMixin "mixins/admin-api";


import List "mo:core/List";



actor {
  // ── Users & Transactions ────────────────────────────────────────────────
  let users = List.empty<UserTypes.User>();
  let transactions = List.empty<UserTypes.Transaction>();
  let withdraws = List.empty<UserTypes.WithdrawRequest>();

  // ── Tournaments ─────────────────────────────────────────────────────────
  let tournaments = List.empty<TournTypes.Tournament>();

  // ── Admin sessions ───────────────────────────────────────────────────────
  let sessions = List.empty<AdminLib.SessionEntry>();

  // ── Counters ─────────────────────────────────────────────────────────────
  let nextTxId = { var val : Nat = 0 };
  let nextWithdrawId = { var val : Nat = 0 };
  let nextTournamentId = { var val : Nat = 0 };

  // ── Admin earnings tracker ───────────────────────────────────────────────
  let adminEarnings : AdminLib.AdminEarningsRef = {
    var commissionEarnings : Nat = 0;
    var withdrawFees : Nat = 0;
  };

  // ── Include mixins ────────────────────────────────────────────────────────
  include UserApiMixin(users, transactions, withdraws, nextTxId, nextWithdrawId);
  include TournApiMixin(tournaments, users, transactions, nextTxId, nextTournamentId, adminEarnings, sessions);
  include AdminApiMixin(users, transactions, withdraws, sessions, nextTxId, nextWithdrawId, adminEarnings);
};
