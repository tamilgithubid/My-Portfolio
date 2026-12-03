import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowUpRight, FileSearch, MessageSquareText, PhoneCall, Server, Users, X } from 'lucide-react';
import AiChatbot from './AiChatbot';
import VoiceAgentPlayground from './VoiceAgentPlayground';
import RagDebugger from './RagDebugger';
import AgentOrchestrationPlayground from './AgentOrchestrationPlayground';
import SaaSAnalyticsDashboard from './SaaSAnalyticsDashboard';

const demos = [
  { title: 'Portfolio Q&A', icon: MessageSquareText, component: AiChatbot },
  { title: 'Voice Call Simulator', icon: PhoneCall, component: VoiceAgentPlayground },
  { title: 'RAG Pipeline Tracer', icon: FileSearch, component: RagDebugger },
  { title: 'Agent Orchestration', icon: Users, component: AgentOrchestrationPlayground },
  { title: 'API Specs Console', icon: Server, component: ApiSpecsPlayground },
  { title: 'SaaS Analytics', icon: Activity, component: SaaSAnalyticsDashboard },
];

export default function PlaygroundDock() {
  const [active, setActive] = useState<(typeof demos)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const Demo = active?.component;

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  return (
    <section id="labs" className="section" aria-labelledby="labs-title">
      <div className="container">
        <h2 id="labs-title">Labs</h2>
        <p className="section-intro">Explore interactive engineering demos with sample data.</p>
        <ul className="lab-list">
          {demos.map((demo) => (
            <li key={demo.title}>
              <button type="button" aria-haspopup="dialog" onClick={() => setActive(demo)}>
                <demo.icon aria-hidden="true" size={19} />
                <span>{demo.title}</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog className="lab-dialog" ref={dialog} aria-labelledby="demo-title" onClose={() => setActive(null)}>
        {active && Demo && (
          <>
            <div className="lab-dialog-header">
              <h3 id="demo-title">{active.title}</h3>
              <form method="dialog">
                <button type="submit" className="icon-button" aria-label="Close demo" autoFocus>
                  <X aria-hidden="true" size={21} />
                </button>
              </form>
            </div>
            <div className="lab-dialog-body"><Demo /></div>
          </>
        )}
      </dialog>
    </section>
  );
}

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
