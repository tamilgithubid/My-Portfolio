import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import synth from './lib/synthManager';
import LenisProvider from './lib/motion/LenisProvider';
import CustomCursor from './lib/motion/CustomCursor';
import Background from './components/ui/Background';
import Navbar from './components/ui/Navbar';
import AiChatbot from './components/ui/AiChatbot';
import CommandConsole from './components/ui/CommandConsole';
import KeyboardHud from './components/ui/KeyboardHud';
import PlaygroundDock from './components/ui/PlaygroundDock';

// Sections
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Work from './components/sections/Work';
import Testimonials from './components/sections/Testimonials';
import Writing from './components/sections/Writing';
import Contact from './components/sections/Contact';

function App() {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [onboardingState, setOnboardingState] = useState<'standby' | 'active'>('standby');

  const startVoiceOnboarding = () => {
    synth.playConfirmSound();
    synth.startSpaceHum();
    localStorage.setItem('ambient_sound', 'true');
    setIsAudioOn(true);
    setOnboardingState('active');

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const welcomeText = "Vocal system online. Welcome to Tamil's portfolio. I am your Generative RAG Voice Agent guide. Click any interactive dashboard or press Shift+H, A, S, W, or C to snap navigate sections.";
      const utterance = new SpeechSynthesisUtterance(welcomeText);
      utterance.pitch = 1.05;
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Graceful degradation check
  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) {
      document.body.classList.add('reduced-motion');
    }
  }, []);

  // Sync state with localStorage preferences
  useEffect(() => {
    const soundEnabled = localStorage.getItem('ambient_sound') !== 'false';
    setIsAudioOn(soundEnabled);
  }, []);

  // Procedural Audio space hum activation on first user interaction gesture
  useEffect(() => {
    const handleGesture = () => {
      const soundEnabled = localStorage.getItem('ambient_sound') !== 'false';
      if (soundEnabled) {
        synth.startSpaceHum();
        setIsAudioOn(true);
      }
      
      // Clean up event listeners once activated
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('scroll', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };

    window.addEventListener('click', handleGesture);
    window.addEventListener('scroll', handleGesture);
    window.addEventListener('keydown', handleGesture);

    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('scroll', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  // Global Event Delegation for tactile UI click sounds (hover sounds removed)
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, textarea, [role="button"], kbd, .interactive-badge, [onclick]') as HTMLElement | null;
      if (interactive) {
        const text = interactive.textContent?.toLowerCase() || '';
        const isConfirm = interactive.tagName === 'BUTTON' && 
          (text.includes('transmit') || 
           text.includes('ground') || 
           text.includes('optimize') || 
           text.includes('connect') || 
           text.includes('dial') || 
           text.includes('trace') || 
           text.includes('submit'));

        if (isConfirm) {
          synth.playConfirmSound();
        } else {
          synth.playClickSound();
        }
      }
    };

    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  const toggleAudio = () => {
    synth.playClickSound();
    if (isAudioOn) {
      synth.stopSpaceHum();
      localStorage.setItem('ambient_sound', 'false');
      setIsAudioOn(false);
    } else {
      synth.startSpaceHum();
      localStorage.setItem('ambient_sound', 'true');
      setIsAudioOn(true);
    }
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen">
        <CustomCursor />
        <Background />
        
        <Navbar />
        <AiChatbot />
        <CommandConsole />
        <KeyboardHud />
        <PlaygroundDock />

        {/* Symmetrical Quantum Voice Onboarding Banner */}
        <div 
          onClick={onboardingState === 'standby' ? startVoiceOnboarding : undefined}
          className={`fixed top-16 md:top-24 left-4 md:left-6 right-4 md:right-auto z-40 flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md border cursor-pointer transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.5)] select-none font-mono text-[8px] md:text-[9px] group ${
            onboardingState === 'standby'
              ? 'border-amber-500/20 hover:border-amber-400 bg-amber-500/10 text-amber-400 animate-pulse'
              : 'border-green-500/20 bg-green-500/10 text-green-400'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${onboardingState === 'standby' ? 'bg-amber-400 animate-ping' : 'bg-green-400'}`} />
          {onboardingState === 'standby' ? (
            <span>[ENGAGE_VOICE_GUIDE] Click to unlock vocals</span>
          ) : (
            <span>[VOICE_LINK: SECURE] HUD Snaps active.</span>
          )}
        </div>

        {/* Futuristic Audio Controller Pill */}
        <div 
          onClick={toggleAudio}
          className="fixed bottom-20 md:bottom-6 left-4 md:left-[305px] z-40 flex items-center gap-2 px-3 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 hover:border-[var(--color-accent-purple)]/50 hover:bg-black/80 text-[10px] font-mono text-white/70 hover:text-white cursor-pointer transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)] select-none group"
        >
          {isAudioOn ? (
            <>
              <Volume2 size={12} className="text-[var(--color-accent-purple)] animate-pulse" />
              <span>Hum: ON</span>
            </>
          ) : (
            <>
              <VolumeX size={12} className="text-white/40" />
              <span>Hum: MUTED</span>
            </>
          )}
        </div>

        <main className="relative z-10 flex flex-col pb-20 md:pb-0">
          <Hero />
          <About />
          <Services />
          <Skills />
          <Experience />
          <Work />
          <Testimonials />
          <Writing />
          <Contact />
        </main>
        
        {/* Global Noise Overlay */}
        <div className="noise-overlay pointer-events-none"></div>
      </div>
    </LenisProvider>
  );
}

export default App;
