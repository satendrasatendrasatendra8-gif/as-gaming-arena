import Principal "mo:core/Principal";

module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type TxId = Nat;
  public type TournamentId = Nat;
  public type WithdrawId = Nat;

  public type TransactionType = {
    #addMoney;
    #debit;
    #win;
    #withdraw;
    #adminBonus;
  };

  public type TransactionStatus = {
    #pending;
    #success;
    #rejected;
  };

  public type WithdrawStatus = {
    #pending;
    #paid;
    #cancelled;
  };

  public type MatchStatus = {
    #upcoming;
    #live;
    #completed;
  };

  // Sentinel principal used internally (e.g. admin queries)
  public func zeroId() : UserId { Principal.fromText("2vxsx-fae") };
};
