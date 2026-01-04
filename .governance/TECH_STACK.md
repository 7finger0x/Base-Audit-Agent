# GOVERNANCE TEMPLATE: Technical Standards

## 1. Core Stack
*   **Runtime:** Node.js 20+ / Bun 1.0+
*   **Framework:** React 18+ (Vite/Next.js structure)
*   **Language:** TypeScript 5.5+ (Strict Mode enabled)
*   **Styling:** Tailwind CSS 4.0 (Utility-first)

## 2. Blockchain & Identity
*   **Chain:** Base (L2)
*   **Connector:** OnchainKit (Coinbase) + Wagmi v2 + Viem
*   **Farcaster SDK:** @farcaster/frame-sdk (v2/MiniApp standard)
*   **Data Fetching:** TanStack Query (React Query)

## 3. Directory Structure (Mandatory)
src/
├── components/
│   ├── governance/    # VoteButton, ProposalCard (Biz Logic)
│   ├── ui/            # Primitives (Button, Input) - Radix UI
│   └── frame/         # Frame-specific layouts (Mobile optimized)
├── hooks/
│   ├── useFarcaster.ts
│   ├── useOpenRank.ts
│   └── useGovernance.ts
├── lib/
│   ├── contracts/
│   └── utils.ts
├── providers/
└── types/

## 4. Coding Guidelines (The "Law")
*   **No `any` Types:** Use `unknown` with type guards if necessary.
*   **Mobile First:** All Frame components must be responsive (< 400px width optimized).
*   **Error Handling:** All blockchain interactions must be wrapped in `try/catch` with specific user feedback.
*   **Simulation:** Use `simulateContract` from Viem before `writeContract`.

## 5. Security & Verification
*   **Storage Proofs:** Use **Herodotus** or **Axiom** to verify L1 state on L2.
*   **Frame Manifest:** Must include `domain` and `accountAssociation` signature.