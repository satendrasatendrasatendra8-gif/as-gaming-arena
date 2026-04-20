import CommonTypes "common";
import List "mo:core/List";

module {
  public type TournamentId = CommonTypes.TournamentId;
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type JoinedPlayer = {
    userId : UserId;
    freefireUid : Text;
    joinedAt : Timestamp;
    var isWinner : Bool;
  };

  public type Tournament = {
    id : TournamentId;
    var matchName : Text;
    var mapName : Text;
    var entryFee : Nat;
    var prizePool : Nat;
    var maxPlayers : Nat;
    var scheduledAt : Timestamp;
    var status : CommonTypes.MatchStatus;
    var roomId : Text;
    var roomPassword : Text;
    var isPaid : Bool;
    joinedPlayers : List.List<JoinedPlayer>;
    winners : List.List<UserId>;
  };

  public type TournamentPublic = {
    id : TournamentId;
    matchName : Text;
    mapName : Text;
    entryFee : Nat;
    prizePool : Nat;
    maxPlayers : Nat;
    scheduledAt : Timestamp;
    status : CommonTypes.MatchStatus;
    roomId : Text;
    roomPassword : Text;
    isPaid : Bool;
    joinedCount : Nat;
    winners : [UserId];
  };

  public type CreateTournamentInput = {
    matchName : Text;
    mapName : Text;
    entryFee : Nat;
    prizePool : Nat;
    maxPlayers : Nat;
    scheduledAt : Timestamp;
  };

  // Public-facing participant record (no mutable fields)
  public type ParticipantPublic = {
    userId : UserId;
    freefireUid : Text;
    joinedAt : Timestamp;
    isWinner : Bool;
  };
};
