import { AuditResult, AuditIssue } from '../types';
import { MOCK_ISSUES } from '../constants';

// Simple string hashing for deterministic simulation
const hashCode = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

// Generates a consistent "Audit Result" based on the input URL/Address
// This simulates a real backend scan for demo purposes
export const generateDeterministicResult = (input: string): AuditResult => {
  const hash = hashCode(input);
  
  // Generate scores between 60 and 98 based on hash
  const securityScore = 60 + (hash % 39);
  const performanceScore = 60 + ((hash >> 2) % 39);
  const governanceScore = 60 + ((hash >> 4) % 39);
  
  const totalScore = Math.floor((securityScore + performanceScore + governanceScore) / 3);

  // Deterministically select issues
  const issues: AuditIssue[] = [];
  if (securityScore < 85) issues.push(MOCK_ISSUES[0]); // Critical Sec issue
  if (governanceScore < 80) issues.push(MOCK_ISSUES[1]); // High Gov issue
  if (performanceScore < 90) issues.push(MOCK_ISSUES[2]); // Med Perf issue
  
  // Add a dynamic issue based on input type
  if (input.startsWith("0x")) {
     if (hash % 2 === 0) {
       issues.push({
         id: "GAS-004",
         severity: "MEDIUM",
         category: "PERFORMANCE",
         description: "High gas consumption detected in loop.",
         remediation: "Cache array length in memory before iterating."
       });
     }
  } else if (input.includes("github")) {
    if (hash % 2 !== 0) {
      issues.push({
         id: "DEP-005",
         severity: "HIGH",
         category: "SECURITY",
         description: "Outdated dependencies found in package.json.",
         remediation: "Run npm audit fix to resolve vulnerabilities."
       });
    }
  }

  return {
    score: totalScore,
    securityScore,
    performanceScore,
    governanceScore,
    issues,
    timestamp: new Date().toISOString(),
    source: input
  };
};

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}