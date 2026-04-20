import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type User = {
    id : UserId;
    var name : Text;
    var freefireUid : Text;
    var walletBalance : Nat;
  };

  public type UserPublic = {
    id : UserId;
    name : Text;
    freefireUid : Text;
    walletBalance : Nat;
  };

  public type Transaction = {
    id : CommonTypes.TxId;
    userId : UserId;
    amount : Nat;
    txType : CommonTypes.TransactionType;
    var status : CommonTypes.TransactionStatus;
    timestamp : Timestamp;
    note : Text;
  };

  public type TransactionPublic = {
    id : CommonTypes.TxId;
    userId : UserId;
    amount : Nat;
    txType : CommonTypes.TransactionType;
    status : CommonTypes.TransactionStatus;
    timestamp : Timestamp;
    note : Text;
  };

  public type WithdrawRequest = {
    id : CommonTypes.WithdrawId;
    userId : UserId;
    amount : Nat;
    upiId : Text;
    var status : CommonTypes.WithdrawStatus;
    timestamp : Timestamp;
  };

  public type WithdrawRequestPublic = {
    id : CommonTypes.WithdrawId;
    userId : UserId;
    amount : Nat;
    upiId : Text;
    status : CommonTypes.WithdrawStatus;
    timestamp : Timestamp;
  };
};
