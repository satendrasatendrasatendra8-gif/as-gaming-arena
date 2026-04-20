import Types "../types/user";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  // Validate that a Free Fire UID is non-empty and contains only digits
  func isNumericUid(uid : Text) : Bool {
    if (uid == "") { return false };
    uid.toArray().size() > 0 and uid.toArray().all(func(c : Char) : Bool {
      c >= '0' and c <= '9'
    });
  };

  public func register(
    users : List.List<Types.User>,
    caller : CommonTypes.UserId,
    name : Text,
    freefireUid : Text,
  ) : Bool {
    // Prevent duplicate registration
    let existing = users.find(func(u : Types.User) : Bool { u.id == caller });
    switch (existing) {
      case (?_) { false };
      case null {
        if (name == "") { return false };
        if (not isNumericUid(freefireUid)) { return false };
        let user : Types.User = {
          id = caller;
          var name = name;
          var freefireUid = freefireUid;
          var walletBalance = 0;
        };
        users.add(user);
        true;
      };
    };
  };

  public func getUser(
    users : List.List<Types.User>,
    caller : CommonTypes.UserId,
  ) : ?Types.UserPublic {
    switch (users.find(func(u : Types.User) : Bool { u.id == caller })) {
      case (?u) { ?toPublic(u) };
      case null { null };
    };
  };

  public func getBalance(
    users : List.List<Types.User>,
    caller : CommonTypes.UserId,
  ) : ?Nat {
    switch (users.find(func(u : Types.User) : Bool { u.id == caller })) {
      case (?u) { ?u.walletBalance };
      case null { null };
    };
  };

  public func requestAddMoney(
    users : List.List<Types.User>,
    transactions : List.List<Types.Transaction>,
    nextTxId : Nat,
    caller : CommonTypes.UserId,
    amount : Nat,
  ) : Nat {
    // Validate caller is registered
    let _ = switch (users.find(func(u : Types.User) : Bool { u.id == caller })) {
      case (?u) { u };
      case null { return 0 };
    };
    if (amount == 0) { return 0 };
    let tx : Types.Transaction = {
      id = nextTxId;
      userId = caller;
      amount = amount;
      txType = #addMoney;
      var status = #pending;
      timestamp = Time.now();
      note = "Add money request";
    };
    transactions.add(tx);
    nextTxId;
  };

  public func requestWithdraw(
    users : List.List<Types.User>,
    withdraws : List.List<Types.WithdrawRequest>,
    nextWithdrawId : Nat,
    caller : CommonTypes.UserId,
    amount : Nat,
    upiId : Text,
  ) : Nat {
    // Minimum ₹10 withdrawal
    if (amount < 10 or upiId == "") { return 0 };
    let user = switch (users.find(func(u : Types.User) : Bool { u.id == caller })) {
      case (?u) { u };
      case null { return 0 };
    };
    // Check user has at least amount + ₹5 fee available (but don't deduct yet)
    let totalNeeded = amount + 5;
    if (user.walletBalance < totalNeeded) { return 0 };
    // Create pending withdrawal request — wallet deducted only on admin approval
    let req : Types.WithdrawRequest = {
      id = nextWithdrawId;
      userId = caller;
      amount = amount;
      upiId = upiId;
      var status = #pending;
      timestamp = Time.now();
    };
    withdraws.add(req);
    nextWithdrawId;
  };

  public func getTransactions(
    transactions : List.List<Types.Transaction>,
    caller : CommonTypes.UserId,
  ) : [Types.TransactionPublic] {
    let filtered = transactions.filter(func(tx : Types.Transaction) : Bool { tx.userId == caller });
    filtered.map<Types.Transaction, Types.TransactionPublic>(func(tx) { txToPublic(tx) }).toArray();
  };

  public func getWithdrawals(
    withdraws : List.List<Types.WithdrawRequest>,
    caller : CommonTypes.UserId,
  ) : [Types.WithdrawRequestPublic] {
    let filtered = withdraws.filter(func(w : Types.WithdrawRequest) : Bool { w.userId == caller });
    filtered.map<Types.WithdrawRequest, Types.WithdrawRequestPublic>(func(w) { withdrawToPublic(w) }).toArray();
  };

  public func toPublic(user : Types.User) : Types.UserPublic {
    {
      id = user.id;
      name = user.name;
      freefireUid = user.freefireUid;
      walletBalance = user.walletBalance;
    };
  };

  public func txToPublic(tx : Types.Transaction) : Types.TransactionPublic {
    {
      id = tx.id;
      userId = tx.userId;
      amount = tx.amount;
      txType = tx.txType;
      status = tx.status;
      timestamp = tx.timestamp;
      note = tx.note;
    };
  };

  public func withdrawToPublic(w : Types.WithdrawRequest) : Types.WithdrawRequestPublic {
    {
      id = w.id;
      userId = w.userId;
      amount = w.amount;
      upiId = w.upiId;
      status = w.status;
      timestamp = w.timestamp;
    };
  };
};
