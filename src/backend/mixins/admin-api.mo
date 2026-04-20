import CommonTypes "../types/common";
import UserTypes "../types/user";
import AdminLib "../lib/admin";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  users : List.List<UserTypes.User>,
  transactions : List.List<UserTypes.Transaction>,
  withdraws : List.List<UserTypes.WithdrawRequest>,
  sessions : List.List<AdminLib.SessionEntry>,
  nextTxId : { var val : Nat },
  _nextWithdrawId : { var val : Nat },
  adminEarnings : AdminLib.AdminEarningsRef,
) {
  /// Admin login — returns session token on success
  public func adminLogin(email : Text, password : Text) : async ?Text {
    switch (AdminLib.adminLogin(email, password)) {
      case (?token) {
        let entry : AdminLib.SessionEntry = { token = token; createdAt = Time.now() };
        sessions.add(entry);
        ?token;
      };
      case null { null };
    };
  };

  /// Admin: add coins to a user's wallet manually
  public shared func adminAddCoinsToUser(token : Text, userId : CommonTypes.UserId, amount : Nat, reason : Text) : async { #ok : Nat; #err : Text } {
    if (not AdminLib.validateSession(sessions, token)) { return #err("Unauthorized") };
    let txId = nextTxId.val;
    nextTxId.val += 1;
    switch (AdminLib.addCoinsToUser(users, transactions, txId, userId, amount, reason)) {
      case (?id) { #ok(id) };
      case null { #err("User not found or invalid amount") };
    };
  };

  /// Admin logout — invalidates session token
  public shared func adminLogout(token : Text) : async () {
    AdminLib.logout(sessions, token);
  };

  /// Admin: approve an add-money request
  public shared func adminApproveAddMoney(txId : Nat, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) { return false };
    AdminLib.approveAddMoney(users, transactions, adminEarnings, txId);
  };

  /// Admin: reject an add-money request
  public shared func adminRejectAddMoney(txId : Nat, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) { return false };
    AdminLib.rejectAddMoney(transactions, txId);
  };

  /// Admin: approve a withdrawal request
  public shared func adminApproveWithdraw(withdrawId : Nat, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) { return false };
    let txId = nextTxId.val;
    nextTxId.val += 1;
    AdminLib.approveWithdraw(users, withdraws, transactions, txId, adminEarnings, withdrawId);
  };

  /// Admin: reject a withdrawal request
  public shared func adminRejectWithdraw(withdrawId : Nat, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) { return false };
    AdminLib.rejectWithdraw(users, withdraws, withdrawId);
  };

  /// Admin: list all pending add-money requests
  public shared query func adminGetPendingAddMoney(adminToken : Text) : async [UserTypes.TransactionPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) { return [] };
    AdminLib.getPendingAddMoney(transactions);
  };

  /// Admin: list all pending withdrawal requests
  public shared query func adminGetPendingWithdrawals(adminToken : Text) : async [UserTypes.WithdrawRequestPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) { return [] };
    AdminLib.getPendingWithdrawals(withdraws);
  };

  /// Admin: get earnings summary
  public shared query func adminGetEarnings(adminToken : Text) : async AdminLib.AdminEarningsSummary {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return { totalEarnings = 0; commissionEarnings = 0; withdrawFees = 0 };
    };
    AdminLib.getAdminEarnings(adminEarnings);
  };

  /// Admin: get all transactions (for monitoring)
  public shared query func adminGetAllTransactions(adminToken : Text) : async [UserTypes.TransactionPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) { return [] };
    transactions.map<UserTypes.Transaction, UserTypes.TransactionPublic>(
      func(tx) {
        {
          id = tx.id;
          userId = tx.userId;
          amount = tx.amount;
          txType = tx.txType;
          status = tx.status;
          timestamp = tx.timestamp;
          note = tx.note;
        }
      }
    ).toArray();
  };

  /// Admin: get all users (for monitoring)
  public shared query func adminGetAllUsers(adminToken : Text) : async [UserTypes.UserPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) { return [] };
    users.map<UserTypes.User, UserTypes.UserPublic>(
      func(u) {
        { id = u.id; name = u.name; freefireUid = u.freefireUid; walletBalance = u.walletBalance }
      }
    ).toArray();
  };
};
