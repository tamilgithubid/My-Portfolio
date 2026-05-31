import { useState, useEffect } from 'react';
import { Keyboard, ChevronRight } from 'lucide-react';
import synth from '../../lib/synthManager';

interface KeycapProps {
  label: string;
  action: string;
  isActive: boolean;
  hotkey: string;
}

export default function KeyboardHud() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const hotkeys: KeycapProps[] = [
    { label: 'H', action: 'Snap to Hero', isActive: false, hotkey: 'Shift+H' },
    { label: 'A', action: 'Snap to About', isActive: false, hotkey: 'Shift+A' },
    { label: 'S', action: 'Snap to Skills', isActive: false, hotkey: 'Shift+S' },
    { label: 'W', action: 'Snap to Work', isActive: false, hotkey: 'Shift+W' },
    { label: 'C', action: 'Snap to Contact', isActive: false, hotkey: 'Shift+C' },
    { label: 'M', action: 'Toggle Ambient Hum', isActive: false, hotkey: 'Shift+M' }
  ];

  // Global keydown listeners for keyboard macros
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Must hold Shift
      if (!e.shiftKey) return;

      const upperKey = e.key.toUpperCase();
      
      const matched = hotkeys.find(h => h.label === upperKey);
      if (!matched) return;

      e.preventDefault();
      
      // Flash keycap in HUD
      setActiveKey(upperKey);
      setTimeout(() => setActiveKey(null), 300);

      // Play procedural chime
      synth.playConfirmSound();

      // Execute macros
      if (upperKey === 'M') {
        // Toggle Audio
        const ambientPill = document.querySelector('div[class*="fixed bottom-6"]') as HTMLDivElement | null;
        if (ambientPill) {
          ambientPill.click();
        }
      } else {
        // Snap scroll to section ID
        const sectionMap: Record<string, string> = {
          'H': 'hero',
          'A': 'about',
          'S': 'skills',
          'W': 'work',
          'C': 'contact'
        };

        const targetId = sectionMap[upperKey];
        if (targetId) {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleHud = () => {
    synth.playClickSound();
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed top-24 right-6 z-40 font-mono select-none">
      
      {/* Collapsed key trigger trigger */}
      {!isOpen ? (
        <button
          onClick={toggleHud}
          onMouseEnter={() => synth.playClickSound()}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 hover:border-[var(--color-accent-cyan)]/50 text-[10px] text-white/70 hover:text-white cursor-pointer transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
        >
          <Keyboard size={12} className="text-[var(--color-accent-cyan)] animate-pulse" />
          <span>[MACROS_HUD]</span>
        </button>
      ) : (
        /* Expanded HUD Grid Panel */
        <div className="w-56 p-4 rounded-2xl glass-panel bg-black/85 border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.85)] animate-slideLeft">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
            <div className="flex items-center gap-1.5">
              <Keyboard size={12} className="text-[var(--color-accent-cyan)]" />
              <span className="text-[9px] font-semibold text-white/80 uppercase">Quantum HUD</span>
            </div>
            <button
              onClick={toggleHud}
              className="p-0.5 rounded border border-white/5 hover:border-white/20 text-white/40 hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight size={12} />
            </button>
          </div>

          <p className="text-[8px] text-white/40 leading-relaxed mb-3">
            Hold <span className="text-[var(--color-accent-cyan)]">Shift</span> and tap any key mapping below to activate system snaps.
          </p>

          {/* Grid Layout of keys mappings */}
          <div className="space-y-2">
            {hotkeys.map((key) => {
              const isFlashing = activeKey === key.label;
              return (
                <div 
                  key={key.label}
                  className={`flex items-center justify-between p-1.5 rounded-lg border transition-all duration-300 ${
                    isFlashing 
                      ? 'border-[var(--color-accent-cyan)] bg-[var(--color-accent-cyan)]/15' 
                      : 'border-white/5 bg-white/[0.01]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {/* Keycap SVG structure */}
                    <div className={`w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold border transition-all duration-300 shadow-[0_2px_0_rgba(255,255,255,0.05)] ${
                      isFlashing 
                        ? 'border-[var(--color-accent-cyan)] text-black bg-[var(--color-accent-cyan)] shadow-[0_0_8px_var(--color-accent-cyan)]' 
                        : 'border-white/10 text-white bg-black/40'
                    }`}>
                      {key.label}
                    </div>
                    <span className="text-[8px] text-white/60 font-light">{key.action}</span>
                  </div>
                  <span className="text-[7px] text-white/30 font-semibold">{key.hotkey}</span>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
