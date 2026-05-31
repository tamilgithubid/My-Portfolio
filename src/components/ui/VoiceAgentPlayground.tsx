import { useState, useEffect, useRef } from 'react';
import { PhoneCall, PhoneOff, Mic, RefreshCw, Volume2, ShieldAlert, ArrowUpRight } from 'lucide-react';
import synth from '../../lib/synthManager';

type CallState = 'idle' | 'connecting' | 'connected' | 'thinking' | 'speaking';

interface VoiceQueryPreset {
  query: string;
  response: string;
}

export default function VoiceAgentPlayground() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [amplitude, setAmplitude] = useState<number>(1);
  const [speechSupported, setSpeechSupported] = useState(false);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const presets: VoiceQueryPreset[] = [
    {
      query: "Tell me about Tamil's SaaS engineering experience.",
      response: "Tamil served as the lead developer at 10xScale.ai, where he deployed high-performance SaaS CRM platforms that served over ten thousand active users, achieving a forty percent efficiency gain."
    },
    {
      query: "What is his core Generative AI tech stack?",
      response: "Tamil specializes in Python, Next.js, and FastAPI. He designs advanced RAG pipelines with vector indices including Pinecone, ChromaDB, and real-time streaming WebSockets."
    },
    {
      query: "How can I contact or hire Tamilarasan?",
      response: "You can reach Tamil directly by email at tamilarasansundarraj@gmail.com. He is ready to discuss high-impact full stack and Generative AI developer roles immediately."
    }
  ];

  // Verify speech synthesis capability in browser
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);
    }
  }, []);

  // Equalizer amplitude animations based on voice state
  useEffect(() => {
    if (callState === 'idle') {
      setAmplitude(1);
      return;
    }

    let intervalId: number;

    const animateAmplitude = () => {
      setAmplitude(() => {
        if (callState === 'connecting') return 1 + Math.random() * 0.15;
        if (callState === 'thinking') return 1 + Math.sin(Date.now() / 120) * 0.25; // slow breathing orbit
        if (callState === 'speaking') return 1.2 + Math.random() * 0.75; // high active orbital warping spikes
        return 1.05 + Math.random() * 0.1; // listening orbit
      });
    };

    intervalId = window.setInterval(animateAmplitude, 50);
    return () => clearInterval(intervalId);
  }, [callState]);

  // Handle TTS speak loop safely
  const speakText = (text: string, onEndCallback?: () => void) => {
    if (!speechSupported) {
      // Fallback timer if SpeechSynthesis is blocked or unsupported
      setCallState('speaking');
      setTimeout(() => {
        setCallState('connected');
        if (onEndCallback) onEndCallback();
      }, 3500);
      return;
    }

    // Cancel any ongoing speeches
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    currentUtteranceRef.current = utterance;
    
    // Choose robotic sounding parameters
    utterance.pitch = 1.05;
    utterance.rate = 1.02;

    utterance.onstart = () => {
      setCallState('speaking');
    };

    utterance.onend = () => {
      setCallState('connected');
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = () => {
      setCallState('connected');
    };

    window.speechSynthesis.speak(utterance);
  };

  const triggerVocalSimulation = () => {
    synth.playConfirmSound();
    setCallState('connecting');
    setTranscript('Initiating cyber link and fetching AI speech agent...');

    setTimeout(() => {
      const welcome = "Hello! Connection established. I am Tamilarasan's voice assistant. Click any of the query options below to ask me about his tech achievements.";
      setTranscript(`Agent: "${welcome}"`);
      speakText(welcome);
    }, 1500);
  };

  const handleQuerySelect = (preset: VoiceQueryPreset) => {
    synth.playClickSound();
    setTranscript(`You: "${preset.query}"`);
    setCallState('thinking');

    // Simulate database lookup latency before speaking
    setTimeout(() => {
      setTranscript(`Agent: "${preset.response}"`);
      speakText(preset.response);
    }, 1000);
  };

  const startCall = () => {
    triggerVocalSimulation();
  };

  const endCall = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setCallState('idle');
    setTranscript('Vocal matrix offline. Secure line terminated.');
  };

  const getStatusText = () => {
    switch (callState) {
      case 'connecting': return 'INITIALIZING VOICE ENVELOPE...';
      case 'connected': return 'SECURE LINE: WAITING INPUT';
      case 'thinking': return 'GROUNDING AGENT KNOWLEDGE...';
      case 'speaking': return 'TRANSMITTING SYNTHESIZED SPEECH';
      default: return 'VOICE SIMULATOR OFFLINE';
    }
  };

  const getStatusColor = () => {
    switch (callState) {
      case 'connecting': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'connected': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'thinking': return 'text-[var(--color-accent-purple)] bg-[var(--color-accent-purple)]/10 border-[var(--color-accent-purple)]/20';
      case 'speaking': return 'text-[var(--color-accent-cyan)] bg-[var(--color-accent-cyan)]/10 border-[var(--color-accent-cyan)]/20';
      default: return 'text-white/40 bg-white/5 border-white/10';
    }
  };

  return (
    <div className="mt-6 p-5 rounded-2xl glass-panel border border-white/5 bg-black/30 relative overflow-hidden select-none">
      
      {/* HUD Header Status */}
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${callState !== 'idle' ? 'bg-[#10b981] animate-ping' : 'bg-white/20'}`} />
          <span className={`px-2 py-0.5 rounded text-[8px] font-mono border uppercase tracking-wider ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
        <span className="font-mono text-[9px] text-white/30 tracking-widest font-semibold">VOICE_SPEECH: v4.0</span>
      </div>

      {/* Visual Sandbox Guide Instruction Banner */}
      <div className="mb-4 p-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono text-amber-400/90 leading-relaxed">
        <span className="font-semibold text-amber-300 mr-1">[SYSTEM_DIRECTIVE]:</span>
        Dial the audio link below to activate Tamil's CV model and ask questions via native Speech Synthesis.
      </div>

      {/* Main Conic Concentric Orbital Rings */}
      <div className="h-32 flex items-center justify-center border border-white/5 bg-white/[0.01] rounded-xl relative overflow-hidden mb-4">
        {/* Orbital concentric rings */}
        <div 
          className="absolute rounded-full border border-dashed border-[var(--color-accent-cyan)]/25 transition-all duration-300 ease-out"
          style={{
            width: `${70 * amplitude}px`,
            height: `${70 * amplitude}px`,
            transform: `rotate(${Date.now() / 40}deg)`,
            boxShadow: callState === 'speaking' ? '0 0 15px rgba(34,211,238,0.2)' : 'none'
          }}
        />
        <div 
          className="absolute rounded-full border border-dotted border-[var(--color-accent-purple)]/30 transition-all duration-300 ease-out"
          style={{
            width: `${100 * (amplitude * 0.95)}px`,
            height: `${100 * (amplitude * 0.95)}px`,
            transform: `rotate(-${Date.now() / 60}deg)`,
            boxShadow: callState === 'thinking' ? '0 0 20px rgba(108,99,255,0.2)' : 'none'
          }}
        />
        <div 
          className="absolute rounded-full border border-solid border-white/10 transition-all duration-300 ease-out"
          style={{
            width: `${130 * (1 / amplitude)}px`,
            height: `${130 * (1 / amplitude)}px`,
            transform: `scale(${callState === 'speaking' ? 1.05 : 1})`
          }}
        />

        {/* Center Indicator */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          callState === 'speaking' ? 'bg-[var(--color-accent-cyan)] text-black' :
          callState === 'thinking' ? 'bg-[var(--color-accent-purple)] text-white animate-pulse' :
          callState === 'connected' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-white/5 text-white/40'
        }`}>
          {callState === 'speaking' ? <Volume2 size={12} className="animate-bounce" /> :
           callState === 'thinking' ? <RefreshCw size={12} className="animate-spin" /> :
           callState === 'connected' ? <Mic size={12} className="animate-pulse" /> : <Mic size={12} />}
        </div>
      </div>

      {/* RAG Transcripts Output Box */}
      <div className="h-14 overflow-y-auto mb-4 p-3 rounded-lg border border-white/5 bg-black/45 font-mono text-[9px] leading-relaxed text-white/70">
        {transcript ? (
          <div className="transition-all duration-300">
            {transcript}
          </div>
        ) : (
          <div className="text-white/30 italic">Establish cyber vocal link to query AI Speech Synthesis model...</div>
        )}
      </div>

      {/* Preset interactive voice selectors (rendered only when call is connected/listening) */}
      {callState === 'connected' && (
        <div className="space-y-1.5 mb-4 animate-fadeIn">
          <div className="text-[8px] font-mono text-white/30 uppercase tracking-widest font-semibold">Microphone Queries Available:</div>
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleQuerySelect(preset)}
              className="w-full p-2 text-left rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] text-white/70 hover:text-[var(--color-accent-cyan)] font-mono text-[8px] transition-all duration-300 flex items-center justify-between cursor-pointer"
            >
              <span>{preset.query}</span>
              <ArrowUpRight size={10} className="opacity-45 hover:opacity-100 shrink-0 ml-2" />
            </button>
          ))}
        </div>
      )}

      {/* Browser Speech Compatibility Warning */}
      {!speechSupported && callState !== 'idle' && (
        <div className="flex items-center gap-1.5 mb-4 text-amber-400 text-[8px] font-mono border border-amber-400/20 bg-amber-400/5 p-2 rounded-lg">
          <ShieldAlert size={10} />
          <span>SpeechSynthesis blocked/unsupported. Simulator will run in visual fallback mode.</span>
        </div>
      )}

      {/* Call Dial Controls */}
      <div className="flex gap-4">
        {callState === 'idle' ? (
          <button
            onClick={startCall}
            className="flex-1 py-2.5 rounded-xl border border-white/10 hover:border-green-400 hover:bg-green-400/10 transition-all duration-300 font-mono text-[9px] uppercase tracking-widest text-white/80 hover:text-green-400 flex items-center justify-center gap-2 cursor-pointer"
          >
            <PhoneCall size={10} />
            <span>Connect Audio Link</span>
          </button>
        ) : (
          <button
            onClick={endCall}
            className="flex-1 py-2.5 rounded-xl border border-red-500/20 hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 font-mono text-[9px] uppercase tracking-widest text-red-500/80 hover:text-red-500 flex items-center justify-center gap-2 cursor-pointer"
          >
            <PhoneOff size={10} />
            <span>Terminate Audio Link</span>
          </button>
        )}
      </div>

    </div>
  );
}
