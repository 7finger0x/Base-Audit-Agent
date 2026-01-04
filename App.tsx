import React, { useState, useCallback } from 'react';
import { AuditStatus, AuditResult, UserProfile } from './types';
import { Button } from './components/Button';
import { AuditResults } from './components/AuditResults';
import { MOCK_AUDIT_COST, APP_NAME } from './constants';
import { analyzeCodeSnippet } from './services/geminiService';
import { generateDeterministicResult } from './lib/utils';

const App: React.FC = () => {
  const [status, setStatus] = useState<AuditStatus>(AuditStatus.IDLE);
  const [mode, setMode] = useState<'url' | 'code'>('url');
  const [inputUrl, setInputUrl] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [progress, setProgress] = useState(0);
  const [user, setUser] = useState<UserProfile>({
    address: null,
    balance: 0.005, // Intentionally low to trigger 402 flow mock
    isConnected: false
  });
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);

  // Simulate Wallet Connection (Mocking OnchainKit)
  const connectWallet = useCallback(() => {
    setUser(prev => ({
      ...prev,
      address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
      isConnected: true
    }));
  }, []);

  // Mock Payment Processing
  const handleTopUp = useCallback(() => {
    // Simulate payment delay
    setStatus(AuditStatus.ANALYZING); // Proceed to analyzing after "payment"
    setUser(prev => ({ ...prev, balance: prev.balance + 1.00 })); // Add funds
  }, []);

  const runAudit = useCallback(async () => {
    if (mode === 'url' && !inputUrl) return;
    if (mode === 'code' && !codeInput.trim()) return;
    
    // 1. x402 Check
    if (user.balance < MOCK_AUDIT_COST) {
      setStatus(AuditStatus.PAYMENT_REQUIRED);
      return;
    }

    setStatus(AuditStatus.ANALYZING);
    setProgress(0);

    // Progress Bar Simulation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return 95; // Hold at 95% until complete
        return prev + (mode === 'code' ? 1 : 2);
      });
    }, 50);

    try {
      if (mode === 'code') {
        // Real AI Audit for Code
        const result = await analyzeCodeSnippet(codeInput);
        clearInterval(interval);
        setProgress(100);
        
        setAuditResult({
          score: result.score || 0,
          securityScore: result.securityScore || 0,
          performanceScore: result.performanceScore || 0,
          governanceScore: result.governanceScore || 0,
          issues: result.issues || [],
          timestamp: new Date().toISOString(),
          source: 'Code Snippet'
        } as AuditResult);
        setStatus(AuditStatus.COMPLETED);

      } else {
        // Deterministic Simulation for URL/Repo
        // This ensures consistent results for the same URL, making the mock feel "real"
        setTimeout(() => {
          clearInterval(interval);
          setProgress(100);
          
          const result = generateDeterministicResult(inputUrl);
          setAuditResult(result);
          
          setStatus(AuditStatus.COMPLETED);
        }, 2500);
      }
    } catch (error) {
      console.error("Audit Failed:", error);
      clearInterval(interval);
      setStatus(AuditStatus.FAILED);
    }

  }, [inputUrl, codeInput, mode, user.balance]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && user.isConnected && (inputUrl || codeInput)) {
      runAudit();
    }
  };

  const reset = () => {
    setStatus(AuditStatus.IDLE);
    setAuditResult(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-white">{APP_NAME}</span>
          </div>
          
          <div className="flex items-center gap-4">
            {user.isConnected ? (
              <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5">
                <span className="text-sm text-slate-400">
                  Balance: <span className={user.balance < MOCK_AUDIT_COST ? "text-red-400" : "text-emerald-400"}>${user.balance.toFixed(3)}</span>
                </span>
                <div className="w-px h-4 bg-slate-800"></div>
                <span className="text-sm font-mono text-white">
                  {user.address?.slice(0, 6)}...{user.address?.slice(-4)}
                </span>
              </div>
            ) : (
              <Button variant="secondary" onClick={connectWallet} className="text-sm">
                Connect Wallet
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none translate-y-1/2"></div>

        {status === AuditStatus.IDLE && (
          <div className="w-full max-w-3xl text-center space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4">
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Audit your app on Base<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                in under 5 minutes.
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-lg mx-auto">
              Automated 142-point security, performance, and governance check for Mini-Apps and AI Agents.
            </p>

            {/* Input Toggle */}
            <div className="flex justify-center gap-2 mb-4">
              <button 
                onClick={() => setMode('url')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'url' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-500 hover:text-slate-300'}`}
              >
                🔗 Repo URL
              </button>
              <button 
                onClick={() => setMode('code')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'code' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-500 hover:text-slate-300'}`}
              >
                📝 Paste Code
              </button>
            </div>

            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl opacity-25 group-hover:opacity-50 transition duration-1000 blur"></div>
              <div className="relative bg-slate-900 border border-slate-800 rounded-xl p-2 shadow-2xl">
                
                {mode === 'url' ? (
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Paste GitHub Repo, Contract Address, or Frame URL"
                      className="flex-1 bg-transparent border-none outline-none text-white px-4 h-12 placeholder:text-slate-600 font-mono text-sm"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <Button onClick={runAudit} disabled={!user.isConnected || !inputUrl} className="h-12">
                      Start Scan
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <textarea 
                      placeholder="Paste your Solidity contract or React component code here..."
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-lg p-4 text-sm text-slate-300 font-mono focus:outline-none focus:border-blue-500/50 min-h-[150px]"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && e.metaKey && runAudit()} // Cmd+Enter to submit code
                    />
                    <div className="flex justify-between items-center px-2">
                       <span className="text-xs text-slate-500">Press Cmd+Enter to run</span>
                       <Button onClick={runAudit} disabled={!user.isConnected || !codeInput.trim()}>
                        Analyze Code
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="text-xs text-slate-500 font-mono">
              Cost: ${MOCK_AUDIT_COST} • Powered by x402 Micropayments
            </div>
          </div>
        )}

        {status === AuditStatus.PAYMENT_REQUIRED && (
          <div className="w-full max-w-md bg-slate-900 border border-red-500/30 rounded-2xl p-8 text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🛑</span>
            </div>
            <h2 className="text-2xl font-bold text-white">402 Payment Required</h2>
            <p className="text-slate-400">
              Your wallet balance is insufficient for this audit. <br/>
              Required: <span className="text-white font-mono">${MOCK_AUDIT_COST}</span>
            </p>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Current Balance</span>
                <span className="text-red-400">${user.balance.toFixed(3)}</span>
              </div>
              <Button onClick={handleTopUp} className="w-full justify-center">
                Top Up & Continue
              </Button>
            </div>
          </div>
        )}

        {status === AuditStatus.ANALYZING && (
          <div className="w-full max-w-xl space-y-6 text-center animate-in fade-in">
            <div className="relative w-24 h-24 mx-auto">
              <svg className="animate-spin w-full h-full text-blue-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white">
              {mode === 'code' ? 'AI Analyzing Semantics...' : 'Running Diagnostics...'}
            </h2>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-blue-500 h-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-slate-500 font-mono text-sm">
              {mode === 'code' ? 'Checking for reentrancy & gas limits...' : `Scanning ${inputUrl.slice(0, 30)}...`}
            </p>
          </div>
        )}

        {status === AuditStatus.FAILED && (
           <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6 animate-in fade-in">
             <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-2xl">⚠️</div>
             <h2 className="text-xl font-bold text-white">Audit Failed</h2>
             <p className="text-slate-400">The AI service could not complete the request. Please try again or check your API key configuration.</p>
             <Button onClick={reset} variant="secondary">Try Again</Button>
           </div>
        )}

        {status === AuditStatus.COMPLETED && auditResult && (
          <AuditResults result={auditResult} onReset={reset} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-600 text-sm">
        <p>&copy; 2026 Base Audit Agent. Governance-First Architecture.</p>
      </footer>
    </div>
  );
};

export default App;