export const APP_NAME = "Base Audit Agent";
export const APP_VERSION = "1.0.0";

// Simulation constants
export const MOCK_AUDIT_COST = 0.01; // USDC
export const AUDIT_CHECKPOINTS_TOTAL = 142;

export const MOCK_ISSUES = [
  {
    id: "SEC-001",
    severity: "CRITICAL",
    category: "SECURITY",
    description: "Private key handling detected in client-side bundle.",
    remediation: "Move signing logic to backend or use OnchainKit provider."
  },
  {
    id: "GOV-002",
    severity: "HIGH",
    category: "GOVERNANCE",
    description: "Timelock controller not detected on upgradeable proxy.",
    remediation: "Implement OpenZeppelin TimelockController with 24h delay."
  },
  {
    id: "PERF-003",
    severity: "MEDIUM",
    category: "PERFORMANCE",
    description: "Next.js image optimization disabled.",
    remediation: "Use <Image> component with proper sizing."
  }
] as const;