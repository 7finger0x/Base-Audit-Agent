import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult, AuditIssue } from '../types';

export const initializeGenAI = () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Analyzes code snippets using Gemini 3 Flash for rapid audit results.
 */
export const analyzeCodeSnippet = async (code: string): Promise<Partial<AuditResult>> => {
  const ai = initializeGenAI();
  if (!ai) throw new Error("AI Service unavailable");

  const prompt = `
    You are an expert Smart Contract and Frontend Auditor for the Base Ecosystem.
    Analyze the following code for:
    1. Security Vulnerabilities (Reentrancy, Access Control, Key Management)
    2. Performance Issues (Gas optimization, React rendering)
    3. Governance Compliance (Timelocks, Decentralization checks)

    Provide a strict numeric score (0-100) for each category and a total score.
    List specific issues with severity and remediation.

    Code to analyze:
    ${code}
  `;

  // Structured Output Schema for the Audit
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Overall score 0-100" },
          securityScore: { type: Type.NUMBER, description: "Security sub-score 0-100" },
          performanceScore: { type: Type.NUMBER, description: "Performance sub-score 0-100" },
          governanceScore: { type: Type.NUMBER, description: "Governance sub-score 0-100" },
          issues: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "Short ID like SEC-01" },
                severity: { type: Type.STRING, description: "CRITICAL, HIGH, MEDIUM, or LOW" },
                category: { type: Type.STRING, description: "SECURITY, PERFORMANCE, or GOVERNANCE" },
                description: { type: Type.STRING },
                remediation: { type: Type.STRING }
              }
            }
          }
        },
        required: ["score", "securityScore", "performanceScore", "governanceScore", "issues"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }
  
  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Invalid JSON response from AI");
  }
};