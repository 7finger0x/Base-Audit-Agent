# SYSTEM DIRECTIVE: Base & Farcaster Integration

**Status:** IMMUTABLE  
**Authority:** Root

## Directive 001: Identity Sovereignty (The "Who")
*   **Rule:** The primary unit of identity is the Farcaster ID (FID), not the Ethereum Address (EOA).
*   **Constraint:** All user sessions MUST be authenticated via Farcaster (SIWF).
*   **Implementation:**
    *   Use OnchainKit for wallet connection.
    *   Verify FID ownership via FarcasterResolver contracts or Hub signatures.
    *   NEVER allow "Guest" voting or interactions.

## Directive 002: Meritocratic Governance (The "Power")
*   **Rule:** Voting power is derived from a hybrid of Stake (Token Balance) and Signal (Reputation).
*   **Formula:** `Power = sqrt(TokenBalance) * (1 + OpenRankScore)`.
*   **Constraint:** The AI must explicitly query the OpenRank Oracle (or EigenTrust API) before calculating voting power.
*   **Anti-Sybil:** Any account with a Farcaster "Active Tier" < 2 is disqualified from governance proposals.

## Directive 003: The Optimistic Guard (The "Safety")
*   **Rule:** No treasury transaction executes immediately. All actions are Optimistic.
*   **Mechanism:**
    1.  User submits proposal via Frame.
    2.  If passed, transaction is queued in a Zodiac Module (Safe).
    3.  A 24-hour "Challenge Window" opens.
    4.  If no veto (via Kleros/Reality.eth), execution is permitted.
*   **Constraint:** The UI must display "Queued for 24h" for all successful votes.

## Directive 004: Frame-Native Experience (The "Interface")
*   **Rule:** The application must function entirely within a Farcaster Frame v2 (Mini App).
*   **Constraint:**
    *   No external links for core actions (Voting, Delegating).
    *   Must use `sdk.actions.addFrame` and `sdk.context` for awareness.
    *   **Transaction Simulation:** All Frame transactions must display a simulation preview (Asset changes) before signing.