import { useState, useEffect, useRef } from 'react';
import { PhoneCall, FileSearch, Users, Server, Activity, X, FlaskConical, ChevronLeft, ChevronRight } from 'lucide-react';
import synth from '../../lib/synthManager';
import VoiceAgentPlayground from './VoiceAgentPlayground';
import RagDebugger from './RagDebugger';
import AgentOrchestrationPlayground from './AgentOrchestrationPlayground';
import SaaSAnalyticsDashboard from './SaaSAnalyticsDashboard';

type PlaygroundId = 'voice' | 'rag' | 'agent' | 'api' | 'crm';

interface PlaygroundMeta {
  id: PlaygroundId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  accentColor: string;
  accentGlow: string;
  statusText: string;
}

const playgrounds: PlaygroundMeta[] = [
  {
    id: 'voice',
    label: 'Voice Call Simulator',
    shortLabel: 'Voice',
    icon: <PhoneCall size={18} />,
    accentColor: 'var(--color-accent-cyan)',
    accentGlow: 'rgba(34,211,238,0.25)',
    statusText: 'SpeechSynth API'
  },
  {
    id: 'rag',
    label: 'RAG Pipeline Tracer',
    shortLabel: 'RAG',
    icon: <FileSearch size={18} />,
    accentColor: 'var(--color-accent-purple)',
    accentGlow: 'rgba(108,99,255,0.25)',
    statusText: 'TF-IDF Indexer'
  },
  {
    id: 'agent',
    label: 'Agent Orchestration',
    shortLabel: 'Agents',
    icon: <Users size={18} />,
    accentColor: '#4ade80',
    accentGlow: 'rgba(74,222,128,0.25)',
    statusText: '3 Active Nodes'
  },
  {
    id: 'api',
    label: 'API Specs Console',
    shortLabel: 'API',
    icon: <Server size={18} />,
    accentColor: '#f8fafc',
    accentGlow: 'rgba(248,250,252,0.12)',
    statusText: 'REST Endpoints'
  },
  {
    id: 'crm',
    label: 'TamilScale CRM',
    shortLabel: 'CRM',
    icon: <Activity size={18} />,
    accentColor: 'var(--color-accent-cyan)',
    accentGlow: 'rgba(34,211,238,0.25)',
    statusText: '10K+ Tenants'
  }
];

export default function PlaygroundDock() {
  const [activePlayground, setActivePlayground] = useState<PlaygroundId | null>(null);
  const [isDockExpanded, setIsDockExpanded] = useState(true);
  const [isMobileDockVisible, setIsMobileDockVisible] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // ESC key to close active playground
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePlayground) {
        setActivePlayground(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePlayground]);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (activePlayground) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activePlayground]);

  const handleDockClick = (id: PlaygroundId) => {
    synth.playClickSound();
    if (activePlayground === id) {
      setActivePlayground(null);
    } else {
      setActivePlayground(id);
    }
  };

  const activeMeta = playgrounds.find(p => p.id === activePlayground);

  const renderPlayground = () => {
    switch (activePlayground) {
      case 'voice':
        return <VoiceAgentPlayground />;
      case 'rag':
        return <RagDebugger />;
      case 'agent':
        return <AgentOrchestrationPlayground />;
      case 'api':
        return <ApiSpecsPlayground />;
      case 'crm':
        return <SaaSAnalyticsDashboard />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════ */}
      {/* Mobile Dock Toggle Tab (visible < 768px only) */}
      {/* ═══════════════════════════════════════════════ */}
      <button
        onClick={() => { synth.playClickSound(); setIsMobileDockVisible(!isMobileDockVisible); }}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-[60] md:hidden w-10 h-20 rounded-r-2xl bg-black/80 backdrop-blur-xl border border-l-0 border-white/10 flex flex-col items-center justify-center gap-1 text-white/60 hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
      >
        <FlaskConical size={16} className="text-[var(--color-accent-purple)]" />
        <span className="font-mono text-[6px] uppercase tracking-widest text-white/40">Labs</span>
      </button>

      {/* ═══════════════════════════════════════════════ */}
      {/* Vertical Dock Bar — Prominent Left-Edge Panel */}
      {/* ═══════════════════════════════════════════════ */}
      <div
        className={`fixed left-5 top-1/2 -translate-y-1/2 z-[55] flex flex-col items-center transition-all duration-500 ${
          isDockExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16 pointer-events-none'
        } ${
          isMobileDockVisible ? '' : 'hidden md:flex'
        }`}
      >
        {/* Dock Container — Glassmorphic Panel */}
        <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-black/70 backdrop-blur-2xl border border-white/[0.08] shadow-[0_20px_80px_rgba(0,0,0,0.7),0_0_40px_rgba(108,99,255,0.06)] relative overflow-hidden">

          {/* Subtle inner ambient glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(108,99,255,0.04),transparent_70%)] pointer-events-none" />

          {/* Dock Header */}
          <div className="flex items-center gap-1.5 px-2 py-2 mb-1 relative z-10">
            <FlaskConical size={12} className="text-[var(--color-accent-purple)] animate-pulse" style={{ animationDuration: '3s' }} />
            <span className="font-mono text-[8px] text-white/50 uppercase tracking-[0.2em] font-semibold select-none">Labs</span>
          </div>

          {/* Separator */}
          <div className="w-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-1" />

          {/* Playground Icon Buttons */}
          {playgrounds.map((pg) => {
            const isActive = activePlayground === pg.id;
            return (
              <div key={pg.id} className="relative group">
                <button
                  onClick={() => handleDockClick(pg.id)}
                  className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'scale-110'
                      : 'hover:scale-105'
                  }`}
                  style={{
                    border: isActive
                      ? `2px solid ${pg.accentColor}`
                      : '1px solid rgba(255,255,255,0.06)',
                    backgroundColor: isActive
                      ? `color-mix(in srgb, ${pg.accentColor} 15%, transparent)`
                      : 'rgba(255,255,255,0.02)',
                    color: isActive ? pg.accentColor : 'rgba(255,255,255,0.5)',
                    boxShadow: isActive
                      ? `0 0 24px ${pg.accentGlow}, inset 0 0 12px ${pg.accentGlow}`
                      : 'none'
                  }}
                >
                  {/* Inner glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${pg.accentGlow}, transparent 70%)` }}
                  />

                  {/* Icon */}
                  <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                    {pg.icon}
                  </div>

                  {/* Live pulse dot */}
                  <span
                    className={`absolute top-1 right-1 w-2 h-2 rounded-full border border-black/50 ${isActive ? 'animate-pulse' : ''}`}
                    style={{ backgroundColor: isActive ? pg.accentColor : '#10b981' }}
                  />
                </button>

                {/* Tooltip */}
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3.5 py-2 rounded-xl bg-black/95 backdrop-blur-xl border border-white/10 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 whitespace-nowrap z-[70] translate-x-2 group-hover:translate-x-0 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
                  <div className="font-mono text-[10px] text-white font-bold">{pg.label}</div>
                  <div className="font-mono text-[7px] uppercase tracking-[0.15em] mt-0.5" style={{ color: pg.accentColor }}>{pg.statusText}</div>
                </div>
              </div>
            );
          })}

          {/* Separator */}
          <div className="w-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-1" />

          {/* Collapse Button */}
          <button
            onClick={() => { synth.playClickSound(); setIsDockExpanded(false); }}
            className="w-11 h-7 rounded-lg border border-white/[0.06] flex items-center justify-center text-white/25 hover:text-white/60 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft size={14} />
          </button>
        </div>
      </div>

      {/* Dock Re-Expand Button (shown when collapsed) */}
      {!isDockExpanded && (
        <button
          onClick={() => { synth.playClickSound(); setIsDockExpanded(true); }}
          className="fixed left-5 top-1/2 -translate-y-1/2 z-[55] w-10 h-14 rounded-xl bg-black/70 backdrop-blur-2xl border border-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(108,99,255,0.06)] hidden md:flex"
        >
          <ChevronRight size={16} />
        </button>
      )}

      {/* ═══════════════════════════════════════════════ */}
      {/* Overlay Backdrop                              */}
      {/* ═══════════════════════════════════════════════ */}
      {activePlayground && (
        <div
          onClick={() => setActivePlayground(null)}
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md"
          style={{ animation: 'fadeIn 0.3s ease-out' }}
        />
      )}

      {/* ═══════════════════════════════════════════════ */}
      {/* Playground Overlay Panel — Centered Medium     */}
      {/* ═══════════════════════════════════════════════ */}
      <div
        ref={panelRef}
        className={`fixed z-[65] top-1/2 left-1/2 w-[94vw] max-w-[640px] h-auto max-h-[75vh] rounded-2xl overflow-hidden flex flex-col transition-all duration-400 ease-out ${
          activePlayground
            ? 'opacity-100 scale-100 -translate-x-1/2 -translate-y-1/2'
            : 'opacity-0 scale-95 -translate-x-1/2 -translate-y-1/2 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(160deg, rgba(14,14,14,0.97) 0%, rgba(5,5,5,0.99) 100%)',
          backdropFilter: 'blur(60px) saturate(1.6)',
          border: activeMeta ? `1px solid color-mix(in srgb, ${activeMeta.accentColor} 25%, transparent)` : '1px solid rgba(255,255,255,0.06)',
          boxShadow: activeMeta
            ? `0 40px 100px rgba(0,0,0,0.8), 0 0 80px ${activeMeta.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.05)`
            : '0 40px 100px rgba(0,0,0,0.8)'
        }}
      >
        {activeMeta && (
          <>
            {/* Panel Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/[0.06] shrink-0 bg-white/[0.01]">
              <div className="flex items-center gap-3">
                {/* Active playground icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    borderColor: `color-mix(in srgb, ${activeMeta.accentColor} 35%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${activeMeta.accentColor} 10%, transparent)`,
                    color: activeMeta.accentColor,
                    boxShadow: `0 0 16px ${activeMeta.accentGlow}`
                  }}
                >
                  {activeMeta.icon}
                </div>
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-white tracking-wide">{activeMeta.label}</div>
                  <div className="font-mono text-[8px] uppercase tracking-[0.2em] flex items-center gap-1.5 mt-0.5" style={{ color: activeMeta.accentColor }}>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: activeMeta.accentColor }} />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: activeMeta.accentColor }} />
                    </span>
                    {activeMeta.statusText} — LIVE
                  </div>
                </div>
              </div>

              {/* Tab switcher + close */}
              <div className="flex items-center gap-2">
                {/* Mini tab pills for quick switching */}
                <div className="hidden sm:flex items-center gap-1 mr-2 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  {playgrounds.map((pg) => (
                    <button
                      key={pg.id}
                      onClick={() => { synth.playClickSound(); setActivePlayground(pg.id); }}
                      className={`px-2.5 py-1.5 rounded-lg font-mono text-[8px] uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        pg.id === activePlayground
                          ? 'font-bold shadow-sm'
                          : 'text-white/30 hover:text-white/60'
                      }`}
                      style={pg.id === activePlayground ? {
                        backgroundColor: `color-mix(in srgb, ${pg.accentColor} 15%, transparent)`,
                        color: pg.accentColor,
                        boxShadow: `0 0 10px ${pg.accentGlow}`
                      } : undefined}
                    >
                      {pg.shortLabel}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => { synth.playClickSound(); setActivePlayground(null); }}
                  className="w-9 h-9 rounded-xl border border-white/10 hover:border-white/25 hover:bg-white/[0.06] flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* ESC hint bar */}
            <div className="px-5 sm:px-6 py-2 border-b border-white/[0.03] flex items-center justify-between shrink-0">
              <span className="font-mono text-[7px] text-white/20 uppercase tracking-[0.2em] select-none">
                Interactive Playground — Full Testing Environment
              </span>
              <span className="font-mono text-[7px] text-white/15 uppercase tracking-widest select-none hidden sm:block">
                ESC to close
              </span>
            </div>

            {/* Panel Body — Scrollable playground content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {renderPlayground()}
            </div>
          </>
        )}
      </div>

      {/* Inline keyframe animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/* Inline API Specs Playground                                    */
/* ═══════════════════════════════════════════════════════════════ */
function ApiSpecsPlayground() {
  const endpoints = [
    {
      method: 'GET',
      path: '/v1/metrics/grounding',
      description: 'Returns real-time RAG grounding compliance metrics including hallucination rates.',
      response: `{
  "status": "synchronized",
  "grounding_compliance": 0.984,
  "hallucination_rate": 0.002,
  "active_tenants": 10482,
  "timestamp": "${new Date().toISOString()}"
}`
    },
    {
      method: 'POST',
      path: '/v1/index/refresh',
      description: 'Triggers a full HNSW embedding index refresh across all document partitions.',
      response: `{
  "index": "hnsw_embeddings_v4",
  "documents_parsed": 84,
  "execution_time_ms": 14.8,
  "status": "completed"
}`
    },
    {
      method: 'GET',
      path: '/v1/agents/status',
      description: 'Returns orchestration status for all active multi-agent pipeline nodes.',
      response: `{
  "active_agents": 3,
  "pipeline_status": "operational",
  "architect": { "state": "idle", "last_run_ms": 240 },
  "auditor": { "state": "scanning", "threats_found": 0 },
  "qa": { "state": "idle", "tests_passed": 47 }
}`
    },
    {
      method: 'POST',
      path: '/v1/rag/query',
      description: 'Executes a semantic similarity search against the indexed knowledge base.',
      response: `{
  "query": "How does FAISS optimize ANN search?",
  "top_k": 5,
  "results": [
    { "chunk_id": "doc_042_c3", "score": 0.94, "preview": "FAISS uses IVF + PQ..." },
    { "chunk_id": "doc_018_c1", "score": 0.89, "preview": "Approximate nearest neighbor..." }
  ],
  "latency_ms": 12.4
}`
    },
    {
      method: 'DELETE',
      path: '/v1/sessions/expired',
      description: 'Purges all expired session tokens and cached authentication states.',
      response: `{
  "purged_sessions": 142,
  "freed_memory_mb": 8.4,
  "status": "cleaned"
}`
    }
  ];

  const methodColors: Record<string, string> = {
    GET: 'text-green-400',
    POST: 'text-[var(--color-accent-cyan)]',
    DELETE: 'text-red-400',
    PUT: 'text-amber-400'
  };

  return (
    <div className="space-y-4 select-text">
      {/* API Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Server size={14} className="text-white/60" />
          <span className="font-display font-bold text-sm text-white">FastAPI Endpoint Reference</span>
        </div>
        <span className="font-mono text-[8px] text-white/30 uppercase tracking-wider">v1.0 — REST</span>
      </div>

      <p className="font-sans text-xs text-white/50 leading-relaxed">
        Production-grade REST API endpoints powering the TamilScale SaaS platform. Built with FastAPI, PostgreSQL, and Redis caching layers.
      </p>

      {/* Endpoint Cards */}
      {endpoints.map((ep, i) => (
        <div key={i} className="p-4 rounded-xl border border-white/5 bg-black/30 hover:bg-black/40 transition-all duration-300">
          <div className="flex items-center gap-2 mb-2">
            <span className={`font-mono text-[10px] font-bold ${methodColors[ep.method] || 'text-white'}`}>
              {ep.method}
            </span>
            <span className="font-mono text-[10px] text-white/80">{ep.path}</span>
          </div>
          <p className="font-sans text-[10px] text-white/45 mb-3 leading-relaxed">{ep.description}</p>
          <div className="relative">
            <div className="font-mono text-[7px] text-white/25 uppercase tracking-wider mb-1">Response</div>
            <pre className="text-white/55 bg-black/50 p-3 rounded-lg text-[9px] overflow-x-auto border border-white/[0.03] leading-relaxed font-mono">
              {ep.response}
            </pre>
          </div>
        </div>
      ))}
    </div>
  );
}
