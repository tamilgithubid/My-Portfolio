import { useState, useRef } from 'react';
import { Play, CheckCircle2, Database, Cpu, FileSearch, Sparkles, UploadCloud, FileText, X } from 'lucide-react';
import synth from '../../lib/synthManager';

type StepState = 'idle' | 'running' | 'completed';
type Mode = 'preset' | 'custom-rag';

interface RagChunk {
  text: string;
  index: number;
  score?: number;
  tokens: string[];
}

export default function RagDebugger() {
  const [mode, setMode] = useState<Mode>('preset');
  const [query, setQuery] = useState('Does Tamil have Next.js production experience?');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [stepStates, setStepStates] = useState<StepState[]>(['idle', 'idle', 'idle', 'idle', 'idle']);
  const [llmOutput, setLlmOutput] = useState('');

  // Custom RAG states
  const [fileName, setFileName] = useState<string>('');
  const [chunks, setChunks] = useState<RagChunk[]>([]);
  const [matchedChunks, setMatchedChunks] = useState<RagChunk[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const preSets = [
    "Does Tamil have Next.js production experience?",
    "Has Tamil built FastAPI backends with WebSockets?",
    "What vector databases does Tamil use?"
  ];

  const getSimulatedLlmResponse = (q: string) => {
    const text = q.toLowerCase();
    if (text.includes('next')) {
      return "Tamil has 3 years of Next.js experience at 10xScale.ai, building production App Router & Server Components systems for 10k+ active users.";
    }
    if (text.includes('fastapi') || text.includes('websocket')) {
      return "Yes. Tamil built FastAPI backends with real-time WebSockets streaming for the Wonder-AI map chatbot and async voice integrations.";
    }
    return "Tamil is proficient in vector databases including Pinecone, Chroma, and Typesense for contextual document matching pipelines.";
  };

  // Original Preset Trace Simulator
  const runPresetTrace = () => {
    setLlmOutput('');
    setCurrentStep(1);
    setStepStates(['running', 'idle', 'idle', 'idle', 'idle']);

    setTimeout(() => {
      setStepStates(['completed', 'running', 'idle', 'idle', 'idle']);
      setCurrentStep(2);
    }, 800);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'running', 'idle', 'idle']);
      setCurrentStep(3);
    }, 1600);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'completed', 'running', 'idle']);
      setCurrentStep(4);
    }, 2400);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'completed', 'completed', 'running']);
      setCurrentStep(5);
      
      const response = getSimulatedLlmResponse(query);
      let idx = 0;
      const interval = setInterval(() => {
        setLlmOutput(() => response.slice(0, idx + 1));
        idx++;
        if (idx >= response.length) {
          clearInterval(interval);
          setStepStates(['completed', 'completed', 'completed', 'completed', 'completed']);
        }
      }, 25);
    }, 3200);
  };

  // --- CLIENT-SIDE SEMANTIC RAG SYSTEM ENGINE ---
  
  // Basic stopword list to clean tokens
  const stopwords = new Set([
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'arent', 'as', 'at',
    'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'cant', 'cannot',
    'could', 'couldnt', 'did', 'didnt', 'do', 'does', 'doesnt', 'doing', 'dont', 'down', 'during', 'each', 'few',
    'for', 'from', 'further', 'had', 'hadnt', 'has', 'hasnt', 'have', 'havent', 'having', 'he', 'hed', 'hell',
    'hes', 'her', 'here', 'heres', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'hows', 'i', 'id', 'ill',
    'im', 'ive', 'if', 'in', 'into', 'is', 'isnt', 'it', 'its', 'itself', 'lets', 'me', 'more', 'most', 'mustnt',
    'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours',
    'ourselves', 'out', 'over', 'own', 'same', 'shannt', 'she', 'shed', 'shell', 'shes', 'should', 'shouldnt',
    'so', 'some', 'such', 'than', 'that', 'thats', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there',
    'theres', 'these', 'they', 'theyd', 'theyll', 'theyre', 'theyve', 'this', 'those', 'through', 'to', 'too',
    'under', 'until', 'up', 'very', 'was', 'wasnt', 'we', 'wed', 'well', 'were', 'weve', 'werent', 'what', 'whats',
    'when', 'whens', 'where', 'wheres', 'which', 'while', 'who', 'whos', 'whom', 'why', 'whys', 'with', 'wont',
    'would', 'wouldnt', 'you', 'youd', 'youll', 'youre', 'youve', 'your', 'yours', 'yourself', 'yourselves'
  ]);

  const tokenize = (text: string): string[] => {
    return text
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'\n]/g, " ")
      .split(/\s+/)
      .filter(token => token.length > 1 && !stopwords.has(token));
  };

  const processFileContents = (text: string) => {
    // Chunking text by double newlines (paragraphs)
    const rawChunks = text
      .split(/\n\s*\n/)
      .map(c => c.trim())
      .filter(c => c.length > 10);

    const parsedChunks: RagChunk[] = rawChunks.map((chunkText, idx) => ({
      text: chunkText,
      index: idx,
      tokens: tokenize(chunkText)
    }));

    setChunks(parsedChunks);
    setMatchedChunks([]);
    synth.playConfirmSound();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      processFileContents(text);
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === 'text/plain' || file.name.endsWith('.md') || file.name.endsWith('.txt'))) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        processFileContents(text);
      };
      reader.readAsText(file);
    }
  };

  // Run real cosine similarity on custom corpus
  const runCustomRagSearch = () => {
    if (chunks.length === 0 || !query.trim()) return;
    
    synth.playClickSound();
    setCurrentStep(1);
    setStepStates(['running', 'idle', 'idle', 'idle', 'idle']);

    // 1. Tokenize query
    const queryTokens = tokenize(query);

    // 2. Math calculations for TF-IDF
    // Document Frequency (DF)
    const df: Record<string, number> = {};
    chunks.forEach(chunk => {
      const uniqueTokens = new Set(chunk.tokens);
      uniqueTokens.forEach(t => {
        df[t] = (df[t] || 0) + 1;
      });
    });

    // Inverse Document Frequency (IDF)
    const idf: Record<string, number> = {};
    const N = chunks.length;
    Object.keys(df).forEach(t => {
      idf[t] = Math.log(N / df[t]);
    });

    // Query vector calculations
    const queryVector: Record<string, number> = {};
    queryTokens.forEach(t => {
      if (idf[t] !== undefined) {
        queryVector[t] = (queryVector[t] || 0) + 1;
      }
    });

    // Vector norms
    let queryNorm = 0;
    Object.keys(queryVector).forEach(t => {
      queryVector[t] = (queryVector[t] / queryTokens.length) * idf[t];
      queryNorm += queryVector[t] * queryVector[t];
    });
    queryNorm = Math.sqrt(queryNorm);

    // Calculate similarity score for each chunk
    const scoredChunks = chunks.map(chunk => {
      // Chunk Term Frequency
      const chunkTf: Record<string, number> = {};
      chunk.tokens.forEach(t => {
        chunkTf[t] = (chunkTf[t] || 0) + 1;
      });

      // Chunk TF-IDF vector
      const chunkVector: Record<string, number> = {};
      let chunkNorm = 0;
      Object.keys(chunkTf).forEach(t => {
        const tfVal = chunkTf[t] / chunk.tokens.length;
        const idfVal = idf[t] || 0;
        chunkVector[t] = tfVal * idfVal;
        chunkNorm += chunkVector[t] * chunkVector[t];
      });
      chunkNorm = Math.sqrt(chunkNorm);

      // Dot product calculation
      let dotProduct = 0;
      Object.keys(queryVector).forEach(t => {
        if (chunkVector[t] !== undefined) {
          dotProduct += queryVector[t] * chunkVector[t];
        }
      });

      // Cosine similarity score
      let score = 0;
      if (queryNorm > 0 && chunkNorm > 0) {
        score = dotProduct / (queryNorm * chunkNorm);
      }

      return {
        ...chunk,
        score: Number(score.toFixed(3))
      };
    });

    // Rank chunks by similarity score
    const sortedMatches = scoredChunks
      .filter(c => (c.score || 0) > 0)
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, 3); // Get Top 3 matches

    // Animate trace flow pipeline representation
    setTimeout(() => {
      setStepStates(['completed', 'running', 'idle', 'idle', 'idle']);
      setCurrentStep(2);
    }, 600);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'running', 'idle', 'idle']);
      setCurrentStep(3);
    }, 1200);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'completed', 'running', 'idle']);
      setCurrentStep(4);
    }, 1800);

    setTimeout(() => {
      setStepStates(['completed', 'completed', 'completed', 'completed', 'completed']);
      setCurrentStep(5);
      setMatchedChunks(sortedMatches);

      if (sortedMatches.length > 0) {
        // Stream text retrieval response
        const topText = sortedMatches[0].text;
        const responseText = `Retrieved matching fragment with score ${sortedMatches[0].score}: "${topText.slice(0, 160)}..."`;
        let idx = 0;
        const interval = setInterval(() => {
          setLlmOutput(() => responseText.slice(0, idx + 1));
          idx++;
          if (idx >= responseText.length) {
            clearInterval(interval);
          }
        }, 15);
      } else {
        setLlmOutput("Search complete. No relevant grounding context found in uploaded file.");
      }
    }, 2400);
  };

  const clearFile = () => {
    setFileName('');
    setChunks([]);
    setMatchedChunks([]);
    setLlmOutput('');
    setCurrentStep(0);
    setStepStates(['idle', 'idle', 'idle', 'idle', 'idle']);
  };

  return (
    <div className="mt-6 p-5 rounded-2xl glass-panel border border-white/5 bg-black/30 select-none">
      
      {/* Tab Selector Mode HUD */}
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => { synth.playClickSound(); setMode('preset'); clearFile(); }}
            className={`px-2 py-0.5 rounded text-[8px] font-mono border uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              mode === 'preset'
                ? 'border-[var(--color-accent-purple)]/30 bg-[var(--color-accent-purple)]/10 text-[var(--color-accent-purple)]'
                : 'border-white/5 text-white/40 hover:text-white'
            }`}
          >
            Trace Simulation
          </button>
          <button
            onClick={() => { synth.playClickSound(); setMode('custom-rag'); }}
            className={`px-2 py-0.5 rounded text-[8px] font-mono border uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              mode === 'custom-rag'
                ? 'border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)]'
                : 'border-white/5 text-white/40 hover:text-white'
            }`}
          >
            Custom Upload RAG
          </button>
        </div>
        <span className="font-mono text-[9px] text-white/30 tracking-widest font-semibold">
          {mode === 'preset' ? 'TRACE_SYS: ACTIVE' : 'LOCAL_RAG: STANDBY'}
        </span>
      </div>

      {/* Visual Sandbox Guide Instruction Banner */}
      <div className="mb-4 p-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono text-amber-400/90 leading-relaxed">
        <span className="font-semibold text-amber-300 mr-1">[SYSTEM_DIRECTIVE]:</span>
        {mode === 'preset' 
          ? "Trace a pre-packaged semantic search loop across Pinecone indices and Claude-3.5 prompt models." 
          : "Drag & drop a custom .txt/.md document here. The client-side TF-IDF engine indexes it instantly inside your browser for queries."
        }
      </div>

      {/* Query Selector Input */}
      <div className="space-y-3 mb-5">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={currentStep > 0 && currentStep < 5}
            placeholder={mode === 'preset' ? 'Type queries...' : 'Enter query relative to custom file...'}
            className="flex-1 px-4 py-2 rounded-xl border border-white/5 bg-white/[0.02] text-[10px] font-mono text-white placeholder-white/20 focus:outline-none focus:border-[var(--color-accent-cyan)]/45 focus:bg-white/5 transition-all duration-300"
          />
          
          <button
            onClick={mode === 'preset' ? runPresetTrace : runCustomRagSearch}
            disabled={(currentStep > 0 && currentStep < 5) || (mode === 'custom-rag' && chunks.length === 0)}
            className="px-3 rounded-xl border border-white/10 hover:border-[var(--color-accent-cyan)] hover:bg-[var(--color-accent-cyan)]/10 font-mono text-[9px] uppercase tracking-widest text-white/80 hover:text-white flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer disabled:opacity-50"
          >
            <Play size={10} />
            <span>Trace</span>
          </button>
        </div>

        {/* Suggestion Chips (only on preset mode) */}
        {mode === 'preset' && currentStep === 0 && (
          <div className="flex flex-col gap-1.5">
            {preSets.map((preset) => (
              <button
                key={preset}
                onClick={() => setQuery(preset)}
                className="text-[9px] font-mono text-left text-white/40 hover:text-[var(--color-accent-cyan)] hover:underline truncate"
              >
                &gt; {preset}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* RAG Upload Area (only on Custom RAG mode) */}
      {mode === 'custom-rag' && (
        <div className="mb-5">
          {!fileName ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-5 border border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                isDragging 
                  ? 'border-[var(--color-accent-cyan)] bg-[var(--color-accent-cyan)]/5' 
                  : 'border-white/15 bg-white/[0.01] hover:border-white/35 hover:bg-white/[0.03]'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".txt,.md"
                className="hidden"
              />
              <UploadCloud size={20} className="text-white/40" />
              <div className="text-[10px] font-mono text-white/60 text-center">
                Drag & Drop custom corpus file <span className="text-[var(--color-accent-cyan)]">(.txt or .md)</span>
              </div>
              <div className="text-[8px] font-mono text-white/30 text-center">
                File is processed 100% locally in browser
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-hidden">
                <FileText size={14} className="text-[var(--color-accent-cyan)] shrink-0" />
                <div className="font-mono text-[9px] truncate">
                  <div className="text-white truncate">{fileName}</div>
                  <div className="text-white/30 font-semibold">{chunks.length} local chunks parsed</div>
                </div>
              </div>
              <button
                onClick={clearFile}
                className="p-1 rounded-md border border-white/5 hover:border-red-500/30 hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-all duration-300 cursor-pointer"
              >
                <X size={10} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Flow Chart Node Pipeline Mapping */}
      <div className="space-y-4">
        
        {/* Node 1: Vectorization */}
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-lg border shrink-0 ${
            stepStates[1] === 'completed' 
              ? 'border-green-400/20 bg-green-400/5 text-green-400' 
              : stepStates[1] === 'running'
                ? 'border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] animate-pulse'
                : 'border-white/5 bg-white/[0.01] text-white/20'
          }`}>
            <Cpu size={12} />
          </div>
          <div className="flex-1 font-mono text-[9px]">
            <div className={`font-semibold ${stepStates[1] !== 'idle' ? 'text-white' : 'text-white/20'}`}>
              {mode === 'preset' ? '1. text-embedding-3-small' : '1. Local Text Tokenization Engine'}
            </div>
            {stepStates[1] === 'running' && <div className="text-[var(--color-accent-cyan)] font-semibold mt-0.5 animate-pulse">Hashing query parameters...</div>}
            {stepStates[1] === 'completed' && <div className="text-white/40 mt-0.5">Parsed input into active semantic keywords</div>}
          </div>
          {stepStates[1] === 'completed' && <CheckCircle2 size={10} className="text-green-400 shrink-0" />}
        </div>

        {/* Node 2: Document Index DB Matcher */}
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-lg border shrink-0 ${
            stepStates[2] === 'completed' 
              ? 'border-green-400/20 bg-green-400/5 text-green-400' 
              : stepStates[2] === 'running'
                ? 'border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] animate-pulse'
                : 'border-white/5 bg-white/[0.01] text-white/20'
          }`}>
            <Database size={12} />
          </div>
          <div className="flex-1 font-mono text-[9px]">
            <div className={`font-semibold ${stepStates[2] !== 'idle' ? 'text-white' : 'text-white/20'}`}>
              {mode === 'preset' ? '2. Vector Index Query (FAISS)' : '2. Cosine TF-IDF Retrieval Vector'}
            </div>
            {stepStates[2] === 'running' && <div className="text-[var(--color-accent-cyan)] font-semibold mt-0.5 animate-pulse">Running similarity search matrix...</div>}
            {stepStates[2] === 'completed' && (
              <div className="text-white/40 mt-0.5">
                {mode === 'preset' 
                  ? "Matched document: 'tamil_cv.md' (score: 0.94)"
                  : matchedChunks.length > 0 
                    ? `Matched chunk #${matchedChunks[0].index} (cosine: ${matchedChunks[0].score})`
                    : "No matching chunks found in local corpus"
                }
              </div>
            )}
          </div>
          {stepStates[2] === 'completed' && <CheckCircle2 size={10} className="text-green-400 shrink-0" />}
        </div>

        {/* Node 3: Grounded Context Retrieval */}
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-lg border shrink-0 ${
            stepStates[3] === 'completed' 
              ? 'border-green-400/20 bg-green-400/5 text-green-400' 
              : stepStates[3] === 'running'
                ? 'border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] animate-pulse'
                : 'border-white/5 bg-white/[0.01] text-white/20'
          }`}>
            <FileSearch size={12} />
          </div>
          <div className="flex-1 font-mono text-[9px]">
            <div className={`font-semibold ${stepStates[3] !== 'idle' ? 'text-white' : 'text-white/20'}`}>
              3. Retrieval Context Injection
            </div>
            {stepStates[3] === 'running' && <div className="text-[var(--color-accent-cyan)] font-semibold mt-0.5 animate-pulse">Compiling grounded prompt schema...</div>}
            {stepStates[3] === 'completed' && (
              <div className="text-white/40 mt-0.5 truncate max-w-[200px]">
                {mode === 'preset'
                  ? "System: Use context 'Tamil holds B.Sc CS...`"
                  : matchedChunks.length > 0
                    ? `System: Grounded context matching '${matchedChunks[0].tokens.slice(0,3).join(',')}'...`
                    : "System: Empty document grounding"
                }
              </div>
            )}
          </div>
          {stepStates[3] === 'completed' && <CheckCircle2 size={10} className="text-green-400 shrink-0" />}
        </div>

        {/* Node 4: LLM Generation Output */}
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-lg border shrink-0 ${
            stepStates[4] === 'completed' 
              ? 'border-green-400/20 bg-green-400/5 text-green-400' 
              : stepStates[4] === 'running'
                ? 'border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] animate-pulse'
                : 'border-white/5 bg-white/[0.01] text-white/20'
          }`}>
            <Sparkles size={12} />
          </div>
          <div className="flex-1 font-mono text-[9px]">
            <div className={`font-semibold ${stepStates[4] !== 'idle' ? 'text-white' : 'text-white/20'}`}>
              4. Local Similarity Score Rank
            </div>
            {stepStates[4] === 'running' && <div className="text-[var(--color-accent-cyan)] font-semibold mt-0.5 animate-pulse">Rendering nodes rank...</div>}
            {stepStates[4] === 'completed' && <div className="text-white/40 mt-0.5">Execution complete | Latency: 12ms</div>}
          </div>
          {stepStates[4] === 'completed' && <CheckCircle2 size={10} className="text-green-400 shrink-0" />}
        </div>

      </div>

      {/* Render top matched semantic nodes list */}
      {mode === 'custom-rag' && matchedChunks.length > 0 && (
        <div className="mt-5 space-y-2 border-t border-white/5 pt-4">
          <div className="text-[8px] font-mono text-white/30 uppercase tracking-widest font-semibold">Matched Semantic Nodes:</div>
          {matchedChunks.map((chunk, idx) => (
            <div key={idx} className="p-3 rounded-lg border border-white/5 bg-black/40 font-mono text-[9px] relative">
              <div className="absolute right-2 top-2 px-1.5 py-0.5 rounded bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] text-[8px] font-semibold">
                Score: {chunk.score}
              </div>
              <div className="text-white/40 text-[8px] mb-1">NODE CHUNK #{chunk.index}</div>
              <p className="text-white/70 leading-relaxed break-words">{chunk.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Real-time LLM Output Stream */}
      {llmOutput && (
        <div className="mt-5 p-3 rounded-lg border border-white/5 bg-black/40 font-mono text-[9px] leading-relaxed text-[var(--color-accent-cyan)] break-words">
          <div className="text-white/30 uppercase tracking-widest text-[7px] mb-1.5">RAG System Output:</div>
          <div>{llmOutput}</div>
        </div>
      )}

    </div>
  );
}
