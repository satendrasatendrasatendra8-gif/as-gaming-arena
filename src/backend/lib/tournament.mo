import TournTypes "../types/tournament";
import UserTypes "../types/user";
import CommonTypes "../types/common";
import AdminLib "../lib/admin";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type AdminEarningsRef = AdminLib.AdminEarningsRef;

  public func createTournament(
    tournaments : List.List<TournTypes.Tournament>,
    nextId : Nat,
    input : TournTypes.CreateTournamentInput,
  ) : Nat {
    if (input.matchName == "" or input.maxPlayers == 0) {
      return 0;
    };
    let tournament : TournTypes.Tournament = {
      id = nextId;
      var matchName = input.matchName;
      var mapName = input.mapName;
      var entryFee = input.entryFee;
      var prizePool = input.prizePool;
      var maxPlayers = input.maxPlayers;
      var scheduledAt = input.scheduledAt;
      var status = #upcoming;
      var roomId = "";
      var roomPassword = "";
      var isPaid = false;
      joinedPlayers = List.empty<TournTypes.JoinedPlayer>();
      winners = List.empty<CommonTypes.UserId>();
    };
    tournaments.add(tournament);
    nextId;
  };

  public func joinTournament(
    tournaments : List.List<TournTypes.Tournament>,
    users : List.List<UserTypes.User>,
    transactions : List.List<UserTypes.Transaction>,
    nextTxId : Nat,
    adminEarnings : AdminEarningsRef,
    caller : CommonTypes.UserId,
    freefireUid : Text,
    tournamentId : TournTypes.TournamentId,
  ) : { #ok; #err : Text } {
    let tournament = switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) { t };
      case null { return #err("Tournament not found") };
    };
    let user = switch (users.find(func(u : UserTypes.User) : Bool { u.id == caller })) {
      case (?u) { u };
      case null { return #err("User not registered") };
    };
    // Only allow joining upcoming tournaments
    switch (tournament.status) {
      case (#upcoming) {};
      case _ { return #err("Tournament is not open for joining") };
    };
    // Check slot availability
    if (tournament.joinedPlayers.size() >= tournament.maxPlayers) {
      return #err("Tournament is full");
    };
    // Check for duplicate join (by userId or freefireUid)
    let alreadyJoined = tournament.joinedPlayers.find(
      func(p : TournTypes.JoinedPlayer) : Bool { p.freefireUid == freefireUid or p.userId == caller }
    );
    switch (alreadyJoined) {
      case (?_) { return #err("Already joined this tournament") };
      case null {};
    };
    // Check wallet balance
    if (user.walletBalance < tournament.entryFee) {
      return #err("Insufficient wallet balance");
    };
    // Deduct entry fee
    user.walletBalance -= tournament.entryFee;
    // 15% commission to admin earnings
    let commission = tournament.entryFee * 15 / 100;
    adminEarnings.commissionEarnings += commission;
    // Record debit transaction
    let tx : UserTypes.Transaction = {
      id = nextTxId;
      userId = caller;
      amount = tournament.entryFee;
      txType = #debit;
      var status = #success;
      timestamp = Time.now();
      note = "Entry fee for: " # tournament.matchName;
    };
    transactions.add(tx);
    // Add player to tournament
    let player : TournTypes.JoinedPlayer = {
      userId = caller;
      freefireUid = freefireUid;
      joinedAt = Time.now();
      var isWinner = false;
    };
    tournament.joinedPlayers.add(player);
    #ok;
  };

  /// Admin: mark a single participant as the winner (clears isWinner on all others)
  public func adminMarkWinner(
    tournaments : List.List<TournTypes.Tournament>,
    tournamentId : TournTypes.TournamentId,
    winnerId : CommonTypes.UserId,
  ) : { #ok; #err : Text } {
    let tournament = switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) { t };
      case null { return #err("Tournament not found") };
    };
    // Verify the winner is actually a participant
    let found = tournament.joinedPlayers.find(func(p : TournTypes.JoinedPlayer) : Bool { p.userId == winnerId });
    switch (found) {
      case null { return #err("Participant not found in this tournament") };
      case (?_) {};
    };
    // Set isWinner on the target, clear all others (mutate var field directly)
    tournament.joinedPlayers.forEach(func(p : TournTypes.JoinedPlayer) {
      p.isWinner := (p.userId == winnerId);
    });
    #ok;
  };

  /// Set match status; when transitioning to #completed, auto-pay winner if not already paid
  public func setMatchStatus(
    tournaments : List.List<TournTypes.Tournament>,
    users : List.List<UserTypes.User>,
    transactions : List.List<UserTypes.Transaction>,
    nextTxId : Nat,
    tournamentId : TournTypes.TournamentId,
    status : CommonTypes.MatchStatus,
  ) : Bool {
    let tournament = switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) { t };
      case null { return false };
    };
    tournament.status := status;
    // Auto-payout on completion if not already paid
    switch (status) {
      case (#completed) {
        if (not tournament.isPaid) {
          switch (tournament.joinedPlayers.find(func(p : TournTypes.JoinedPlayer) : Bool { p.isWinner })) {
            case (?winner) {
              switch (users.find(func(u : UserTypes.User) : Bool { u.id == winner.userId })) {
                case (?u) {
                  u.walletBalance += tournament.prizePool;
                  let tx : UserTypes.Transaction = {
                    id = nextTxId;
                    userId = winner.userId;
                    amount = tournament.prizePool;
                    txType = #win;
                    var status = #success;
                    timestamp = Time.now();
                    note = "Match Win: " # tournament.matchName;
                  };
                  transactions.add(tx);
                  // Record winner in winners list
                  tournament.winners.add(winner.userId);
                  tournament.isPaid := true;
                };
                case null {};
              };
            };
            case null {};  // No winner selected — skip payout gracefully
          };
        };
      };
      case _ {};
    };
    true;
  };

  public func setRoomCredentials(
    tournaments : List.List<TournTypes.Tournament>,
    tournamentId : TournTypes.TournamentId,
    roomId : Text,
    roomPassword : Text,
  ) : Bool {
    switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) {
        t.roomId := roomId;
        t.roomPassword := roomPassword;
        true;
      };
      case null { false };
    };
  };

  public func selectWinners(
    tournaments : List.List<TournTypes.Tournament>,
    users : List.List<UserTypes.User>,
    transactions : List.List<UserTypes.Transaction>,
    nextTxId : Nat,
    _adminEarnings : AdminEarningsRef,
    tournamentId : TournTypes.TournamentId,
    winnerIds : [CommonTypes.UserId],
  ) : Bool {
    let tournament = switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) { t };
      case null { return false };
    };
    if (winnerIds.size() == 0) { return false };
    // Distribute full prizePool equally among winners
    let prizePerWinner = tournament.prizePool / winnerIds.size();
    var txId = nextTxId;
    for (winnerId in winnerIds.values()) {
      switch (users.find(func(u : UserTypes.User) : Bool { u.id == winnerId })) {
        case (?u) {
          u.walletBalance += prizePerWinner;
          let tx : UserTypes.Transaction = {
            id = txId;
            userId = winnerId;
            amount = prizePerWinner;
            txType = #win;
            var status = #success;
            timestamp = Time.now();
            note = "Prize won: " # tournament.matchName;
          };
          transactions.add(tx);
          txId += 1;
        };
        case null {};
      };
      tournament.winners.add(winnerId);
    };
    tournament.status := #completed;
    true;
  };

  public func getTournaments(
    tournaments : List.List<TournTypes.Tournament>,
    caller : CommonTypes.UserId,
    isAdmin : Bool,
  ) : [TournTypes.TournamentPublic] {
    tournaments.map<TournTypes.Tournament, TournTypes.TournamentPublic>(
      func(t) { toPublic(t, caller, isAdmin) }
    ).toArray();
  };

  public func getTournament(
    tournaments : List.List<TournTypes.Tournament>,
    caller : CommonTypes.UserId,
    isAdmin : Bool,
    tournamentId : TournTypes.TournamentId,
  ) : ?TournTypes.TournamentPublic {
    switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case (?t) { ?toPublic(t, caller, isAdmin) };
      case null { null };
    };
  };

  // Internal helper: convert Tournament to TournamentPublic
  // Room credentials shown only when: match is LIVE AND user has joined (or admin)
  func toPublic(t : TournTypes.Tournament, caller : CommonTypes.UserId, isAdmin : Bool) : TournTypes.TournamentPublic {
    let isLive = switch (t.status) { case (#live) { true }; case _ { false } };
    let hasJoined = switch (t.joinedPlayers.find(func(p : TournTypes.JoinedPlayer) : Bool { p.userId == caller })) {
      case (?_) { true };
      case null { false };
    };
    let showRoom = isAdmin or (isLive and hasJoined);
    {
      id = t.id;
      matchName = t.matchName;
      mapName = t.mapName;
      entryFee = t.entryFee;
      prizePool = t.prizePool;
      maxPlayers = t.maxPlayers;
      scheduledAt = t.scheduledAt;
      status = t.status;
      roomId = if (showRoom) { t.roomId } else { "" };
      roomPassword = if (showRoom) { t.roomPassword } else { "" };
      isPaid = t.isPaid;
      joinedCount = t.joinedPlayers.size();
      winners = t.winners.toArray();
    };
  };

  /// Get all tournament IDs a user has joined (returns public tournament views)
  public func getMyParticipations(
    tournaments : List.List<TournTypes.Tournament>,
    caller : CommonTypes.UserId,
  ) : [TournTypes.TournamentPublic] {
    let joined = tournaments.filter(
      func(t : TournTypes.Tournament) : Bool {
        switch (t.joinedPlayers.find(func(p : TournTypes.JoinedPlayer) : Bool { p.userId == caller })) {
          case (?_) { true };
          case null { false };
        }
      }
    );
    joined.map<TournTypes.Tournament, TournTypes.TournamentPublic>(
      func(t) { toPublic(t, caller, false) }
    ).toArray();
  };

  /// Admin: get all participants for a given tournament (includes isWinner)
  public func getTournamentParticipants(
    tournaments : List.List<TournTypes.Tournament>,
    tournamentId : TournTypes.TournamentId,
  ) : ?[TournTypes.ParticipantPublic] {
    switch (tournaments.find(func(t : TournTypes.Tournament) : Bool { t.id == tournamentId })) {
      case null { null };
      case (?t) {
        ?t.joinedPlayers.map<TournTypes.JoinedPlayer, TournTypes.ParticipantPublic>(
          func(p) { { userId = p.userId; freefireUid = p.freefireUid; joinedAt = p.joinedAt; isWinner = p.isWinner } }
        ).toArray();
      };
    };
  };
};
