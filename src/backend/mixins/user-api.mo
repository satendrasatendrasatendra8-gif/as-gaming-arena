import UserTypes "../types/user";
import UserLib "../lib/user";
import List "mo:core/List";

mixin (
  users : List.List<UserTypes.User>,
  transactions : List.List<UserTypes.Transaction>,
  withdraws : List.List<UserTypes.WithdrawRequest>,
  nextTxId : { var val : Nat },
  nextWithdrawId : { var val : Nat },
) {
  /// Register a new user with name and Free Fire UID (UID must be numeric)
  public shared ({ caller }) func register(name : Text, freefireUid : Text) : async Bool {
    UserLib.register(users, caller, name, freefireUid);
  };

  /// Get the current user's profile
  public shared query ({ caller }) func getMe() : async ?UserTypes.UserPublic {
    UserLib.getUser(users, caller);
  };

  /// Get wallet balance for current user
  public shared query ({ caller }) func getWalletBalance() : async ?Nat {
    UserLib.getBalance(users, caller);
  };

  /// Request to add money to wallet (creates pending transaction, no immediate credit)
  public shared ({ caller }) func requestAddMoney(amount : Nat) : async Nat {
    if (amount == 0) { return 0 };
    switch (users.find(func(u : UserTypes.User) : Bool { u.id == caller })) {
      case null { return 0 };
      case (?_) {};
    };
    let id = nextTxId.val;
    nextTxId.val += 1;
    UserLib.requestAddMoney(users, transactions, id, caller, amount);
  };

  /// Request withdrawal to UPI ID (min ₹10; wallet checked but not deducted until admin approves)
  public shared ({ caller }) func requestWithdraw(amount : Nat, upiId : Text) : async Nat {
    if (amount < 10 or upiId == "") { return 0 };
    switch (users.find(func(u : UserTypes.User) : Bool { u.id == caller })) {
      case null { return 0 };
      case (?u) {
        // Ensure enough balance for amount + ₹5 fee
        if (u.walletBalance < amount + 5) { return 0 };
      };
    };
    let id = nextWithdrawId.val;
    nextWithdrawId.val += 1;
    UserLib.requestWithdraw(users, withdraws, id, caller, amount, upiId);
  };

  /// Get transaction history for current user
  public shared query ({ caller }) func getMyTransactions() : async [UserTypes.TransactionPublic] {
    UserLib.getTransactions(transactions, caller);
  };

  /// Get withdrawal requests for current user
  public shared query ({ caller }) func getMyWithdrawals() : async [UserTypes.WithdrawRequestPublic] {
    UserLib.getWithdrawals(withdraws, caller);
  };
};
