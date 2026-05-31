import { useState } from 'react';
import { Play, ShieldAlert, CheckCircle, Terminal, Code2, Users } from 'lucide-react';
import synth from '../../lib/synthManager';

interface AgentLog {
  agent: 'Architect' | 'Auditor' | 'QA' | 'System';
  message: string;
  type: 'info' | 'warning' | 'success' | 'system';
}

export default function AgentOrchestrationPlayground() {
  const [projectInput, setProjectInput] = useState('Build a RAG semantic search query server');
  const [currentAgent, setCurrentAgent] = useState<'idle' | 'Architect' | 'Auditor' | 'QA' | 'Deploy'>('idle');
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);

  const presets = [
    "Build a RAG semantic search query server",
    "Design a Stripe transaction route handler",
    "Deploy a real-time WebSockets notification node"
  ];

  const triggerOrchestration = () => {
    synth.playConfirmSound();
    setLogs([]);
    setIsCompiling(true);
    setCurrentAgent('Architect');

    // 1. Architect begins drafting
    setLogs([
      { agent: 'System', message: `Initializing Multi-Agent workspace for project: "${projectInput}"`, type: 'system' },
      { agent: 'Architect', message: 'Analyzing constraints... Formulating Next.js backend structure with Pinecone indexing API.', type: 'info' }
    ]);

    // 2. Pass to Security Auditor
    setTimeout(() => {
      synth.playClickSound();
      setCurrentAgent('Auditor');
      setLogs((prev) => [
        ...prev,
        { agent: 'Architect', message: ' Blueprint completed. Passing routes to Security Auditor.', type: 'success' },
        { agent: 'Auditor', message: 'Initiating static threat scan... WARNING: Found insecure raw API token injection at connection string.', type: 'warning' }
      ]);
    }, 1500);

    // 3. Auditor requests fix -> Architect refactors
    setTimeout(() => {
      synth.playClickSound();
      setCurrentAgent('Architect');
      setLogs((prev) => [
        ...prev,
        { agent: 'Auditor', message: 'Threat detected. Requesting immediate sanitization.', type: 'info' },
        { agent: 'Architect', message: 'Fixing: Encapsulating credentials inside secure environment variables. Refactoring API hooks.', type: 'success' }
      ]);
    }, 3200);

    // 4. Pass to QA Engineer
    setTimeout(() => {
      synth.playClickSound();
      setCurrentAgent('QA');
      setLogs((prev) => [
        ...prev,
        { agent: 'Architect', message: 'Refactoring complete. Relaying sanitized codes to QA.', type: 'info' },
        { agent: 'QA', message: 'Running system test suites... Execution unit tests: 4/4 Passed.', type: 'success' },
        { agent: 'QA', message: 'Performance profile checklist: Latency <120ms. Bundle sizes optimized.', type: 'success' }
      ]);
    }, 4800);

    // 5. Complete and Deploy
    setTimeout(() => {
      synth.playConfirmSound();
      setCurrentAgent('Deploy');
      setIsCompiling(false);
      setLogs((prev) => [
        ...prev,
        { agent: 'QA', message: 'All QA integration criteria completed. Signing deployment pipeline certificate.', type: 'success' },
        { agent: 'System', message: 'PIPELINE_STATUS: 100% OPERATIONAL. Code compiled and deployed to Vercel Edge Server.', type: 'system' }
      ]);
    }, 6200);
  };

  return (
    <div className="mt-6 p-5 rounded-2xl glass-panel border border-white/5 bg-black/30 select-none">
      
      {/* HUD Header */}
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <span className="px-2 py-0.5 rounded text-[8px] font-mono border border-[var(--color-accent-purple)]/20 bg-[var(--color-accent-purple)]/10 text-[var(--color-accent-purple)] uppercase tracking-wider flex items-center gap-1">
          <Users size={8} />
          <span>Agentic Orchestration Deck</span>
        </span>
        <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">Nodes: 3 Active</span>
      </div>

      {/* Visual Sandbox Guide Instruction Banner */}
      <div className="mb-4 p-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono text-amber-400/90 leading-relaxed">
        <span className="font-semibold text-amber-300 mr-1">[SYSTEM_DIRECTIVE]:</span>
        Click "Orchestrate" to simulate three autonomous agents debating system blueprints, resolving raw token exposure threats, and testing edge deploys.
      </div>

      {/* Scope Input Selector */}
      <div className="space-y-3 mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={projectInput}
            onChange={(e) => setProjectInput(e.target.value)}
            disabled={isCompiling}
            className="flex-1 px-4 py-2 rounded-xl border border-white/5 bg-white/[0.02] text-[10px] font-mono text-white placeholder-white/20 focus:outline-none focus:border-[var(--color-accent-cyan)]/45 focus:bg-white/5 transition-all duration-300"
          />
          
          <button
            onClick={triggerOrchestration}
            disabled={isCompiling}
            className="px-3 rounded-xl border border-white/10 hover:border-[var(--color-accent-cyan)] hover:bg-[var(--color-accent-cyan)]/10 font-mono text-[9px] uppercase tracking-widest text-white/80 hover:text-white flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer disabled:opacity-50"
          >
            <Play size={10} />
            <span>Orchestrate</span>
          </button>
        </div>

        {/* Suggestion Chips */}
        {currentAgent === 'idle' && (
          <div className="flex flex-col gap-1.5">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => setProjectInput(p)}
                className="text-[9px] font-mono text-left text-white/40 hover:text-[var(--color-accent-cyan)] hover:underline truncate"
              >
                &gt; {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3-Agent Node Deck Visualizer */}
      <div className="relative grid grid-cols-3 gap-3 mb-5 py-4 border border-white/5 rounded-xl bg-black/20 overflow-hidden">
        
        {/* Animated signal beams traveling along visual nodes */}
        {isCompiling && (
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-[40%] h-[1.5px] bg-gradient-to-r from-[var(--color-accent-purple)] to-[var(--color-accent-cyan)] transition-all duration-1000 ${
              currentAgent === 'Architect' ? 'left-[10%] w-[35%] opacity-100 animate-pulse' : 'left-[50%] w-[35%] opacity-0'
            }`} />
            <div className={`absolute top-[40%] h-[1.5px] bg-gradient-to-r from-red-500 to-green-400 transition-all duration-1000 ${
              currentAgent === 'Auditor' ? 'right-[50%] w-[35%] opacity-0' : currentAgent === 'QA' ? 'right-[15%] w-[35%] opacity-100 animate-pulse' : 'opacity-0'
            }`} />
          </div>
        )}

        {/* Agent 1: Lead Architect */}
        <div className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 bg-white/[0.01] ${
          currentAgent === 'Architect' 
            ? 'border-[var(--color-accent-purple)] bg-[var(--color-accent-purple)]/[0.04] scale-105 shadow-[0_0_15px_rgba(108,99,255,0.15)]' 
            : 'border-white/5 opacity-55'
        }`}>
          <Code2 size={16} className={currentAgent === 'Architect' ? 'text-[var(--color-accent-purple)] animate-bounce' : 'text-white/40'} />
          <span className="font-mono text-[9px] font-bold text-white mt-2">Architect.agent</span>
          <span className="font-mono text-[7px] text-white/30 uppercase mt-0.5">Blueprint System</span>
        </div>

        {/* Agent 2: Security Auditor */}
        <div className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 bg-white/[0.01] ${
          currentAgent === 'Auditor' 
            ? 'border-red-500 bg-red-500/[0.04] scale-105 shadow-[0_0_15px_rgba(239,68,68,0.15)]' 
            : 'border-white/5 opacity-55'
        }`}>
          <ShieldAlert size={16} className={currentAgent === 'Auditor' ? 'text-red-500 animate-pulse' : 'text-white/40'} />
          <span className="font-mono text-[9px] font-bold text-white mt-2">Auditor.agent</span>
          <span className="font-mono text-[7px] text-white/30 uppercase mt-0.5">Threat scanner</span>
        </div>

        {/* Agent 3: QA Test Engineer */}
        <div className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-500 bg-white/[0.01] ${
          currentAgent === 'QA' 
            ? 'border-green-400 bg-green-400/[0.04] scale-105 shadow-[0_0_15px_rgba(74,222,128,0.15)]' 
            : 'border-white/5 opacity-55'
        }`}>
          <CheckCircle size={16} className={currentAgent === 'QA' ? 'text-green-400 animate-bounce' : 'text-white/40'} />
          <span className="font-mono text-[9px] font-bold text-white mt-2">QA.agent</span>
          <span className="font-mono text-[7px] text-white/30 uppercase mt-0.5">Test validator</span>
        </div>

      </div>

      {/* Active Output Terminal Logs */}
      {logs.length > 0 && (
        <div className="p-3 rounded-xl border border-white/5 bg-black/60 font-mono text-[9px] leading-relaxed max-h-[140px] overflow-y-auto space-y-1.5 select-text">
          <div className="text-white/20 uppercase tracking-widest text-[7px] flex items-center gap-1 mb-1 border-b border-white/5 pb-1">
            <Terminal size={8} />
            <span>Deployment Orchestrator Terminal Output:</span>
          </div>
          {logs.map((log, idx) => (
            <div 
              key={idx} 
              className={
                log.type === 'warning' 
                  ? 'text-red-400 font-semibold' 
                  : log.type === 'success' 
                    ? 'text-green-400' 
                    : log.type === 'system'
                      ? 'text-[var(--color-accent-cyan)] font-bold'
                      : 'text-white/70'
              }
            >
              <span className="text-white/30">[{log.agent}]</span> {log.message}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
