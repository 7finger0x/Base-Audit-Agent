export enum AuditStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  PAYMENT_REQUIRED = 'PAYMENT_REQUIRED',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface AuditResult {
  score: number;
  securityScore: number;
  performanceScore: number;
  governanceScore: number;
  issues: AuditIssue[];
  timestamp: string;
  source?: string; // URL or "Code Snippet"
}

export interface AuditIssue {
  id: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  category: 'SECURITY' | 'PERFORMANCE' | 'GOVERNANCE';
  description: string;
  remediation: string;
}

export interface UserProfile {
  address: string | null;
  balance: number; // x402 balance
  isConnected: boolean;
}