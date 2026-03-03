import Time "mo:core/Time";
import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  // DATA
  public type QuoteRequest = {
    id : Nat;
    name : Text;
    phone : Text;
    carName : Text;
    rentType : RentType;
    message : ?Text;
    createdAt : Time.Time;
  };

  public type RentType = {
    #longTermRental;
    #lease;
  };

  // STORE
  var nextId = 0;
  let quoteRequests = List.empty<QuoteRequest>();

  // FUNCTIONS
  public shared ({ caller }) func submitQuoteRequest(name : Text, phone : Text, carName : Text, rentType : RentType, message : ?Text) : async () {
    let quoteRequest : QuoteRequest = {
      id = nextId;
      name;
      phone;
      carName;
      rentType;
      message;
      createdAt = Time.now();
    };

    quoteRequests.add(quoteRequest);
    nextId += 1;
  };

  public query ({ caller }) func getAllQuoteRequests() : async [QuoteRequest] {
    quoteRequests.toArray();
  };

  public query ({ caller }) func getTotalQuoteRequests() : async Nat {
    quoteRequests.size();
  };
};
