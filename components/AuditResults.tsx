import React, { useState } from 'react';
import { AuditResult } from '../types';
import { Button } from './Button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AuditResultsProps {
  result: AuditResult;
  onReset: () => void;
}

export const AuditResults: React.FC<AuditResultsProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'issues'>('overview');

  const chartData = [
    { name: 'Security', score: result.securityScore, color: '#ef4444' },
    { name: 'Performance', score: result.performanceScore, color: '#3b82f6' },
    { name: 'Governance', score: result.governanceScore, color: '#10b981' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Audit Report</h2>
          <div className="flex flex-col gap-1 text-sm text-slate-400">
             <span className="font-mono text-xs bg-slate-900 px-2 py-1 rounded inline-block w-fit mb-1 border border-slate-800">
              Target: {result.source || "Unknown Source"}
            </span>
            <div className="flex gap-3">
              <span>ID: #BA-{Math.floor(Math.random() * 10000)}</span>
              <span>•</span>
              <span>{new Date(result.timestamp).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="text-left md:text-right">
          <div className="text-sm text-slate-400">Total Score</div>
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            {result.score}/100
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 border-b border-slate-800/50">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-2 text-sm font-medium transition-colors ${activeTab === 'overview' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:text-white'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('issues')}
          className={`pb-3 px-2 text-sm font-medium transition-colors ${activeTab === 'issues' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:text-white'}`}
        >
          Issues Found ({result.issues.length})
        </button>
      </div>

      {/* Content */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        {activeTab === 'overview' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Summary</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                The audit detected {result.issues.length} issues across {chartData.length} domains. 
                {result.securityScore < 70 ? 
                  " Critical vulnerabilities were found that require immediate attention." : 
                  " The system shows strong resilience but minor optimizations are suggested."}
              </p>
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-sm text-blue-300">
                  <span className="font-bold">AI Insight:</span> {result.issues[0]?.remediation || "No critical issues found."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {result.issues.length === 0 ? (
               <div className="text-center py-8 text-slate-500">No issues detected. Good job!</div>
            ) : result.issues.map((issue) => (
              <div key={issue.id} className="p-4 border border-slate-800 rounded-lg bg-slate-950/30 hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      issue.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' :
                      issue.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-400' :
                      issue.severity === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {issue.severity}
                    </span>
                    <span className="text-slate-500 text-xs font-mono">{issue.id}</span>
                  </div>
                  <span className="text-xs text-slate-500">{issue.category}</span>
                </div>
                <h4 className="text-white font-medium mb-1">{issue.description}</h4>
                <p className="text-sm text-slate-400 mt-2 pl-3 border-l-2 border-slate-700">
                  <span className="text-slate-300 font-semibold">Fix:</span> {issue.remediation}
                </p>
                <div className="mt-3 flex justify-end">
                   <Button variant="ghost" className="text-xs py-1 h-auto" onClick={() => alert("Auto-fix feature coming in v1.1")}>
                     ✨ Remediate with AI
                   </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={onReset} variant="secondary">
          Run Another Audit
        </Button>
      </div>
    </div>
  );
};