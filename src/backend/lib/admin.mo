import CommonTypes "../types/common";
import UserTypes "../types/user";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type SessionEntry = {
    token : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type AdminEarningsRef = {
    var commissionEarnings : Nat;
    var withdrawFees : Nat;
  };

  public type AdminEarningsSummary = {
    totalEarnings : Nat;
    commissionEarnings : Nat;
    withdrawFees : Nat;
  };

  // Two supported admin credentials
  let ADMIN_PRIMARY_EMAIL = "admin@asgaming.com";
  let ADMIN_SECONDARY_EMAIL = "satendrasatendrasatendra@gmail.com";
  let ADMIN_PASSWORD = "admin123";

  public func adminLogin(
    email : Text,
    password : Text,
  ) : ?Text {
    let validEmail = (email == ADMIN_PRIMARY_EMAIL or email == ADMIN_SECONDARY_EMAIL);
    if (validEmail and password == ADMIN_PASSWORD) {
      let token = "admin-" # Time.now().toText();
      ?token;
    } else {
      null;
    };
  };

  public func validateSession(
    sessions : List.List<SessionEntry>,
    token : Text,
  ) : Bool {
    sessions.find(func(s : SessionEntry) : Bool { s.token == token }) != null;
  };

  public func logout(
    sessions : List.List<SessionEntry>,
    token : Text,
  ) {
    let keep = sessions.filter(func(s : SessionEntry) : Bool { s.token != token });
    sessions.clear();
    sessions.append(keep);
  };

  public func approveAddMoney(
    users : List.List<UserTypes.User>,
    transactions : List.List<UserTypes.Transaction>,
    _adminEarnings : AdminEarningsRef,
    txId : CommonTypes.TxId,
  ) : Bool {
    let tx = switch (transactions.find(func(t : UserTypes.Transaction) : Bool { t.id == txId and t.txType == #addMoney })) {
      case (?t) { t };
      case null { return false };
    };
    switch (tx.status) {
      case (#pending) {};
      case _ { return false };
    };
    let user = switch (users.find(func(u : UserTypes.User) : Bool { u.id == tx.userId })) {
      case (?u) { u };
      case null { return false };
    };
    // Full amount credited — no add-money fee
    user.walletBalance += tx.amount;
    tx.status := #success;
    true;
  };

  public func rejectAddMoney(
    transactions : List.List<UserTypes.Transaction>,
    txId : CommonTypes.TxId,
  ) : Bool {
    switch (transactions.find(func(t : UserTypes.Transaction) : Bool { t.id == txId and t.txType == #addMoney })) {
      case (?tx) {
        switch (tx.status) {
          case (#pending) { tx.status := #rejected; true };
          case _ { false };
        };
      };
      case null { false };
    };
  };

  public func approveWithdraw(
    users : List.List<UserTypes.User>,
    withdraws : List.List<UserTypes.WithdrawRequest>,
    transactions : List.List<UserTypes.Transaction>,
    nextTxId : Nat,
    adminEarnings : AdminEarningsRef,
    withdrawId : CommonTypes.WithdrawId,
  ) : Bool {
    let req = switch (withdraws.find(func(w : UserTypes.WithdrawRequest) : Bool { w.id == withdrawId })) {
      case (?w) { w };
      case null { return false };
    };
    switch (req.status) {
      case (#pending) {};
      case _ { return false };
    };
    let user = switch (users.find(func(u : UserTypes.User) : Bool { u.id == req.userId })) {
      case (?u) { u };
      case null { return false };
    };
    // Deduct amount + ₹5 fee from wallet on approval
    let totalDeduct = req.amount + 5;
    if (user.walletBalance < totalDeduct) { return false };
    user.walletBalance -= totalDeduct;
    adminEarnings.withdrawFees += 5;
    req.status := #paid;
    // Record withdraw transaction
    let tx : UserTypes.Transaction = {
      id = nextTxId;
      userId = req.userId;
      amount = req.amount;
      txType = #withdraw;
      var status = #success;
      timestamp = Time.now();
      note = "Withdrawal to UPI: " # req.upiId;
    };
    transactions.add(tx);
    true;
  };

  public func rejectWithdraw(
    _users : List.List<UserTypes.User>,
    withdraws : List.List<UserTypes.WithdrawRequest>,
    withdrawId : CommonTypes.WithdrawId,
  ) : Bool {
    let req = switch (withdraws.find(func(w : UserTypes.WithdrawRequest) : Bool { w.id == withdrawId })) {
      case (?w) { w };
      case null { return false };
    };
    switch (req.status) {
      case (#pending) {};
      case _ { return false };
    };
    // No wallet to refund — wallet is not touched until approval
    req.status := #cancelled;
    true;
  };

  public func getPendingAddMoney(
    transactions : List.List<UserTypes.Transaction>,
  ) : [UserTypes.TransactionPublic] {
    let filtered = transactions.filter(
      func(tx : UserTypes.Transaction) : Bool {
        tx.txType == #addMoney and tx.status == #pending
      }
    );
    filtered.map<UserTypes.Transaction, UserTypes.TransactionPublic>(
      func(tx) { txToPublic(tx) }
    ).toArray();
  };

  public func getPendingWithdrawals(
    withdraws : List.List<UserTypes.WithdrawRequest>,
  ) : [UserTypes.WithdrawRequestPublic] {
    let filtered = withdraws.filter(
      func(w : UserTypes.WithdrawRequest) : Bool { w.status == #pending }
    );
    filtered.map<UserTypes.WithdrawRequest, UserTypes.WithdrawRequestPublic>(
      func(w) { withdrawToPublic(w) }
    ).toArray();
  };

  public func getAdminEarnings(
    adminEarnings : AdminEarningsRef,
  ) : AdminEarningsSummary {
    let total = adminEarnings.commissionEarnings + adminEarnings.withdrawFees;
    {
      totalEarnings = total;
      commissionEarnings = adminEarnings.commissionEarnings;
      withdrawFees = adminEarnings.withdrawFees;
    };
  };

  public func addCoinsToUser(
    users : List.List<UserTypes.User>,
    transactions : List.List<UserTypes.Transaction>,
    nextTxId : Nat,
    userId : CommonTypes.UserId,
    amount : Nat,
    reason : Text,
  ) : ?CommonTypes.TxId {
    let user = switch (users.find(func(u : UserTypes.User) : Bool { u.id == userId })) {
      case (?u) { u };
      case null { return null };
    };
    if (amount == 0) { return null };
    user.walletBalance += amount;
    let tx : UserTypes.Transaction = {
      id = nextTxId;
      userId = userId;
      amount = amount;
      txType = #adminBonus;
      var status = #success;
      timestamp = Time.now();
      note = if (reason == "") { "Admin bonus" } else { reason };
    };
    transactions.add(tx);
    ?nextTxId;
  };

  // ── Private helpers ────────────────────────────────────────────────────────

  func txToPublic(tx : UserTypes.Transaction) : UserTypes.TransactionPublic {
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

  func withdrawToPublic(w : UserTypes.WithdrawRequest) : UserTypes.WithdrawRequestPublic {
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
