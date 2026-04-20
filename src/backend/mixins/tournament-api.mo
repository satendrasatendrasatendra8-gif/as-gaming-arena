import TournTypes "../types/tournament";
import UserTypes "../types/user";
import CommonTypes "../types/common";
import TournLib "../lib/tournament";
import AdminLib "../lib/admin";
import List "mo:core/List";

mixin (
  tournaments : List.List<TournTypes.Tournament>,
  users : List.List<UserTypes.User>,
  transactions : List.List<UserTypes.Transaction>,
  nextTxId : { var val : Nat },
  nextTournamentId : { var val : Nat },
  adminEarnings : TournLib.AdminEarningsRef,
  sessions : List.List<AdminLib.SessionEntry>,
) {
  /// Get all tournaments (room credentials hidden unless live+joined)
  public shared query ({ caller }) func getTournaments() : async [TournTypes.TournamentPublic] {
    TournLib.getTournaments(tournaments, caller, false);
  };

  /// Get a specific tournament by ID
  public shared query ({ caller }) func getTournament(tournamentId : Nat) : async ?TournTypes.TournamentPublic {
    TournLib.getTournament(tournaments, caller, false, tournamentId);
  };

  /// Get all tournaments the caller has joined
  public shared query ({ caller }) func getMyParticipations() : async [TournTypes.TournamentPublic] {
    TournLib.getMyParticipations(tournaments, caller);
  };

  /// Join a tournament (deducts entry fee, checks balance and slots)
  public shared ({ caller }) func joinTournament(tournamentId : Nat, freefireUid : Text) : async { #ok; #err : Text } {
    // Pre-validate: user must be registered
    switch (users.find(func(u : UserTypes.User) : Bool { u.id == caller })) {
      case null { return #err("User not registered") };
      case (?_) {};
    };
    let txId = nextTxId.val;
    nextTxId.val += 1;
    let result = TournLib.joinTournament(tournaments, users, transactions, txId, adminEarnings, caller, freefireUid, tournamentId);
    // If join failed, roll back the tx counter
    switch (result) {
      case (#err(_)) { nextTxId.val -= 1 };
      case (#ok) {};
    };
    result;
  };

  // ── Admin-only tournament management ──────────────────────────────────────

  /// Admin: create a new Free Fire tournament
  public shared ({ caller = _ }) func adminCreateTournament(input : TournTypes.CreateTournamentInput, adminToken : Text) : async Nat {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return 0;
    };
    let id = nextTournamentId.val;
    nextTournamentId.val += 1;
    TournLib.createTournament(tournaments, id, input);
  };

  /// Admin: change match status (upcoming → live → completed); triggers auto-payout on completed
  public shared ({ caller = _ }) func adminSetMatchStatus(tournamentId : Nat, status : CommonTypes.MatchStatus, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return false;
    };
    // Determine whether a payout will be triggered: status=completed, has a winner, not already paid
    let willPayout = switch (status) {
      case (#completed) {
        switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
          case (?t) {
            (not t.isPaid) and (switch (t.joinedPlayers.find(func(p : TournTypes.JoinedPlayer) : Bool { p.isWinner })) {
              case (?_) { true };
              case null { false };
            })
          };
          case null { false };
        };
      };
      case _ { false };
    };
    let txId = nextTxId.val;
    if (willPayout) { nextTxId.val += 1 };
    TournLib.setMatchStatus(tournaments, users, transactions, txId, tournamentId, status);
  };

  /// Admin: set room ID and password
  public shared ({ caller = _ }) func adminSetRoomCredentials(tournamentId : Nat, roomId : Text, roomPassword : Text, adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return false;
    };
    TournLib.setRoomCredentials(tournaments, tournamentId, roomId, roomPassword);
  };

  /// Admin: mark a single participant as the winner (clears isWinner on all others)
  public shared ({ caller = _ }) func adminMarkWinner(tournamentId : Nat, winnerId : CommonTypes.UserId, adminToken : Text) : async { #ok; #err : Text } {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return #err("Unauthorized");
    };
    TournLib.adminMarkWinner(tournaments, tournamentId, winnerId);
  };

  /// Admin: select winners and auto-distribute prizes
  public shared ({ caller = _ }) func adminSelectWinners(tournamentId : Nat, winnerIds : [CommonTypes.UserId], adminToken : Text) : async Bool {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return false;
    };
    let txId = nextTxId.val;
    nextTxId.val += winnerIds.size();
    TournLib.selectWinners(tournaments, users, transactions, txId, adminEarnings, tournamentId, winnerIds);
  };

  /// Admin: get all tournaments with full room details
  public shared query ({ caller = _ }) func adminGetTournaments(adminToken : Text) : async [TournTypes.TournamentPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return [];
    };
    TournLib.getTournaments(tournaments, CommonTypes.zeroId(), true);
  };

  /// Admin: get all participants for a specific tournament (includes isWinner field)
  public shared query ({ caller = _ }) func getTournamentParticipants(tournamentId : Nat, adminToken : Text) : async ?[TournTypes.ParticipantPublic] {
    if (not AdminLib.validateSession(sessions, adminToken)) {
      return null;
    };
    TournLib.getTournamentParticipants(tournaments, tournamentId);
  };
};
