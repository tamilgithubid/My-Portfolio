import { useState, useEffect, useRef } from 'react';
import { Sparkles, ShieldCheck, ShieldAlert, Terminal, Activity, ArrowUpRight } from 'lucide-react';
import synth from '../../lib/synthManager';

type ChartMetric = 'retention' | 'grounding' | 'traffic';

interface DBLog {
  id: string;
  timestamp: string;
  type: 'INSERT' | 'SELECT' | 'UPDATE' | 'DELETE' | 'INDEX';
  query: string;
  latency: number;
}

export default function SaaSAnalyticsDashboard() {
  const [activeMetric, setActiveMetric] = useState<ChartMetric>('retention');
  const [groundingLevel, setGroundingLevel] = useState<number>(82.4);
  const [logs, setLogs] = useState<DBLog[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  // Generate database logs periodically
  useEffect(() => {
    if (!isRunning) return;

    const queryTemplates = [
      { type: 'INSERT', query: "INSERT INTO crm_tenants (id, plan, scale_rate) VALUES ('tenant_10x', 'enterprise', 10.0);" },
      { type: 'SELECT', query: "SELECT chunks, vectors FROM rag_knowledge_base WHERE match_score > 0.88 LIMIT 5;" },
      { type: 'UPDATE', query: "UPDATE grounding_metrics SET hallucination_pct = 0.02, validation_status = 'passed';" },
      { type: 'SELECT', query: "SELECT COUNT(id) FROM active_sessions WHERE heartbeat > NOW() - INTERVAL '5 minutes';" },
      { type: 'INDEX', query: "CREATE INDEX CONCURRENTLY idx_embedding_vector ON document_embeddings USING hnsw (embedding);" },
      { type: 'UPDATE', query: "UPDATE user_retention SET score = 0.98 WHERE signup_cohort = '2026-Q2';" },
      { type: 'DELETE', query: "DELETE FROM session_cache WHERE expires_at < NOW();" }
    ] as const;

    const generateLog = () => {
      const template = queryTemplates[Math.floor(Math.random() * queryTemplates.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
      
      const newLog: DBLog = {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        type: template.type,
        query: template.query,
        latency: Math.floor(Math.random() * 18) + 2 // 2ms - 20ms low latency
      };

      setLogs((prev) => {
        const next = [...prev, newLog];
        return next.slice(-25); // Limit logs in viewport buffer
      });
    };

    // Initial logs seed
    for (let i = 0; i < 6; i++) {
      generateLog();
    }

    const interval = setInterval(generateLog, 1400);
    return () => clearInterval(interval);
  }, [isRunning]);

  // Auto scroll database console log stream
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle Grounding Optimization chime simulation
  const optimizeGrounding = () => {
    synth.playConfirmSound();
    let current = groundingLevel;
    const target = 99.8;
    const interval = setInterval(() => {
      current += 1.2;
      if (current >= target) {
        setGroundingLevel(target);
        clearInterval(interval);
      } else {
        setGroundingLevel(Number(current.toFixed(1)));
      }
    }, 30);
  };

  const getMetricData = (): { points: string; label: string; maxVal: string; minVal: string } => {
    switch (activeMetric) {
      case 'retention':
        return {
          points: "10,90 40,85 70,82 100,79 130,81 160,84 190,82 220,86 250,88 280,92 290,95",
          label: "Enterprise Retention Rate (95.4%)",
          maxVal: "100%",
          minVal: "80%"
        };
      case 'grounding':
        return {
          points: `10,35 40,42 70,55 100,60 130,55 160,68 190,72 220,78 250,${groundingLevel - 15} 280,${groundingLevel - 10} 290,${groundingLevel - 5}`,
          label: `RAG Grounding Accuracy Rating (${groundingLevel}%)`,
          maxVal: "100%",
          minVal: "30%"
        };
      case 'traffic':
        return {
          points: "10,20 40,45 70,30 100,65 130,50 160,85 190,75 220,95 250,88 280,98 290,110",
          label: "FastAPI Real-Time Queries / Sec",
          maxVal: "12k QPS",
          minVal: "1k QPS"
        };
    }
  };

  const chartInfo = getMetricData();

  return (
    <div className="mt-6 p-5 rounded-2xl glass-panel border border-white/5 bg-black/30 select-none">
      
      {/* HUD Bar */}
      <div className="flex items-center justify-between mb-5 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-[var(--color-accent-cyan)] animate-pulse" />
          <span className="px-2 py-0.5 rounded text-[8px] font-mono border border-[var(--color-accent-cyan)]/20 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] uppercase tracking-wider">
            TamilScale SaaS CRM Simulator
          </span>
        </div>
        <span className="font-mono text-[9px] text-white/30 tracking-widest font-semibold">TENANTS: 10K+</span>
      </div>

      {/* Grid of micro stats widgets */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300">
          <div className="text-[8px] font-mono text-white/40 uppercase">active tenants</div>
          <div className="font-display font-semibold text-lg text-white mt-1 flex items-baseline gap-1">
            10,482 <ArrowUpRight size={10} className="text-green-400" />
          </div>
        </div>
        <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300">
          <div className="text-[8px] font-mono text-white/40 uppercase">grounding index</div>
          <div className="font-display font-semibold text-lg text-[var(--color-accent-purple)] mt-1">
            {groundingLevel}%
          </div>
        </div>
        <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300">
          <div className="text-[8px] font-mono text-white/40 uppercase">postgres latency</div>
          <div className="font-display font-semibold text-lg text-[var(--color-accent-cyan)] mt-1">
            4.2ms
          </div>
        </div>
      </div>

      {/* Main Chart Widget */}
      <div className="p-4 rounded-xl border border-white/5 bg-black/45 mb-5 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[9px] font-mono text-white/80 font-medium">
            {chartInfo.label}
          </div>
          <div className="flex gap-1.5 font-mono text-[8px]">
            <button
              onClick={() => { synth.playClickSound(); setActiveMetric('retention'); }}
              className={`px-2 py-0.5 rounded transition-all duration-300 cursor-pointer ${
                activeMetric === 'retention' ? 'bg-white/10 text-white border border-white/20' : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              RETENTION
            </button>
            <button
              onClick={() => { synth.playClickSound(); setActiveMetric('grounding'); }}
              className={`px-2 py-0.5 rounded transition-all duration-300 cursor-pointer ${
                activeMetric === 'grounding' ? 'bg-white/10 text-white border border-white/20' : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              ACCURACY
            </button>
            <button
              onClick={() => { synth.playClickSound(); setActiveMetric('traffic'); }}
              className={`px-2 py-0.5 rounded transition-all duration-300 cursor-pointer ${
                activeMetric === 'traffic' ? 'bg-white/10 text-white border border-white/20' : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              QPS
            </button>
          </div>
        </div>

        {/* SVG Sparkline Area */}
        <div className="h-28 relative">
          <div className="absolute left-0 top-0 text-[8px] font-mono text-white/20">{chartInfo.maxVal}</div>
          <div className="absolute left-0 bottom-0 text-[8px] font-mono text-white/20">{chartInfo.minVal}</div>

          <svg className="w-full h-full overflow-visible" viewBox="0 0 300 120" preserveAspectRatio="none">
            {/* Grid helper lines */}
            <line x1="0" y1="30" x2="300" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <line x1="0" y1="60" x2="300" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <line x1="0" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

            {/* Glowing Gradient under line */}
            <defs>
              <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={activeMetric === 'grounding' ? 'var(--color-accent-purple)' : 'var(--color-accent-cyan)'} stopOpacity="0.15" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Fill Area */}
            <path
              d={`M ${chartInfo.points.split(' ')[0].split(',')[0]} 120 L ${chartInfo.points} L ${chartInfo.points.split(' ').pop()?.split(',')[0]} 120 Z`}
              fill="url(#chartGlow)"
              className="transition-all duration-700 ease-in-out"
            />

            {/* Main Sparkline Path */}
            <path
              d={`M ${chartInfo.points}`}
              fill="none"
              stroke={activeMetric === 'grounding' ? 'var(--color-accent-purple)' : 'var(--color-accent-cyan)'}
              strokeWidth="1.5"
              className="transition-all duration-700 ease-in-out"
              strokeDasharray="1000"
              strokeDashoffset="0"
              style={{
                filter: activeMetric === 'grounding' 
                  ? 'drop-shadow(0px 0px 4px rgba(108,99,255,0.4))'
                  : 'drop-shadow(0px 0px 4px rgba(34,211,238,0.4))'
              }}
            />
          </svg>
        </div>
      </div>

      {/* SQL Console DB Log Stream & Grounding optimization block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* PostgreSQL live queries console */}
        <div className="p-3.5 rounded-xl border border-white/5 bg-black/60 relative overflow-hidden flex flex-col h-44">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/50">
              <Terminal size={10} className="text-white/40" />
              <span>PostgreSQL Active transaction logs</span>
            </div>
            <button
              onClick={() => { synth.playClickSound(); setIsRunning(!isRunning); }}
              className="font-mono text-[8px] text-[var(--color-accent-cyan)] hover:underline cursor-pointer"
            >
              {isRunning ? '[PAUSE_LOGS]' : '[RESUME_LOGS]'}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin pr-1 select-text">
            {logs.map((log) => (
              <div key={log.id} className="font-mono text-[8px] leading-normal flex items-start gap-1">
                <span className="text-white/20 select-none shrink-0">{log.timestamp}</span>
                <span className={`font-semibold shrink-0 select-none ${
                  log.type === 'INSERT' ? 'text-green-400/85' :
                  log.type === 'SELECT' ? 'text-[var(--color-accent-cyan)]/85' :
                  log.type === 'UPDATE' ? 'text-[var(--color-accent-purple)]/85' : 'text-amber-400/85'
                }`}>{log.type}</span>
                <span className="text-white/60 break-all">{log.query}</span>
                <span className="text-white/20 font-light shrink-0 ml-auto select-none">{log.latency}ms</span>
              </div>
            ))}
            <div ref={consoleEndRef} />
          </div>
        </div>

        {/* AI Grounding Optimization Dashboard */}
        <div className="p-3.5 rounded-xl border border-white/5 bg-black/60 flex flex-col justify-between h-44">
          <div>
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 mb-2">
              <Sparkles size={10} className="text-[var(--color-accent-purple)] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="font-mono text-[8px] text-white/50 uppercase">RAG Grounding Controller</span>
            </div>

            <p className="font-sans font-light text-[9px] text-white/60 leading-relaxed mb-3">
              Optimize grounding metrics to scale system context compliance. Intercept and ground semantic drift using prompt constraints.
            </p>

            <div className="flex items-center gap-3">
              {/* Grounding Status */}
              <div className="flex-1 p-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <span className="font-mono text-[8px] text-white/40">HALLUCINATIONS:</span>
                <span className="font-mono text-[9px] flex items-center gap-1 font-semibold text-green-400">
                  {groundingLevel > 95 ? (
                    <>
                      <ShieldCheck size={10} /> 0.02% (LOW)
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={10} className="text-amber-400" /> 1.84% (MEDIUM)
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={optimizeGrounding}
            disabled={groundingLevel >= 99.8}
            className={`w-full py-2 rounded-lg border text-[9px] font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
              groundingLevel >= 99.8
                ? 'border-green-500/20 bg-green-500/5 text-green-400/60 cursor-not-allowed'
                : 'border-[var(--color-accent-purple)]/25 hover:border-[var(--color-accent-purple)] bg-[var(--color-accent-purple)]/10 hover:bg-[var(--color-accent-purple)]/20 text-white'
            }`}
          >
            <span>{groundingLevel >= 99.8 ? '✓ Pipeline Optimised' : '⚡ Ground Pipeline'}</span>
          </button>
        </div>
      </div>

    </div>
  );
}
