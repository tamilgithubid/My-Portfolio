import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getServices, Service } from '../../lib/dataAdapter';
import { BrainCircuit, LayoutTemplate, Server, FlaskConical } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ReactNode> = {
  'BrainCircuit': <BrainCircuit size={32} className="text-[var(--color-accent-purple)]" />,
  'LayoutTemplate': <LayoutTemplate size={32} className="text-[var(--color-accent-cyan)]" />,
  'Server': <Server size={32} className="text-white" />
};

/* Lab tags shown on each card to hint at the Playground Dock */
const labsMap: Record<string, { labels: string[]; color: string }> = {
  'frontend': {
    labels: ['GSAP Motion', 'Responsive Design', 'Component Architecture'],
    color: 'var(--color-accent-purple)'
  },
  'genai': {
    labels: ['Voice Call Simulator', 'RAG Pipeline Tracer', 'Agent Orchestration'],
    color: 'var(--color-accent-cyan)'
  },
  'backend': {
    labels: ['API Specs Console', 'TamilScale CRM Simulator', 'PostgreSQL Logs'],
    color: 'var(--color-accent-cyan)'
  }
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  useEffect(() => {
    if (services.length === 0) return;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Entrance Reveal Timeline
      gsap.fromTo(cardsRef.current, 
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%'
          },
          onComplete: () => {
            // 2. Flash highlight pulses on all cards
            const genAiCard = cardsRef.current[1];
            const backendCard = cardsRef.current[2];
            
            if (genAiCard && backendCard) {
              const tl = gsap.timeline({ repeat: 2, yoyo: true });
              tl.to(genAiCard, {
                boxShadow: '0 0 30px rgba(108,99,255,0.45)',
                borderColor: 'rgba(108,99,255,0.7)',
                duration: 0.6,
                ease: 'sine.inOut'
              })
              .to(backendCard, {
                boxShadow: '0 0 30px rgba(34,211,238,0.45)',
                borderColor: 'rgba(34,211,238,0.7)',
                duration: 0.6,
                ease: 'sine.inOut'
              }, 0);

              tl.eventCallback('onComplete', () => {
                gsap.to([genAiCard, backendCard], {
                  clearProps: 'boxShadow,borderColor',
                  duration: 0.8
                });
              });
            }

            // 3. Infinite Staggered Floating Animation
            cardsRef.current.forEach((card, index) => {
              if (!card) return;
              gsap.to(card, {
                y: -10,
                duration: 3 + index * 0.6,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: index * 0.25
              });
            });
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [services]);

  // Premium Mouse Spotlight Glow Effect Handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section ref={sectionRef} id="services" className="relative py-32 bg-[var(--color-base)] overflow-hidden">
      
      {/* Dynamic backlighting under bento grid */}
      <div className="absolute top-[20%] left-[50%] -translate-x-[50%] w-[60vw] h-[40vh] bg-[radial-gradient(circle,rgba(108,99,255,0.03),transparent_70%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <h2 className="font-display font-bold text-4xl md:text-5xl mb-16 text-center uppercase tracking-tight">
          Core <span className="text-glow text-[var(--color-accent-cyan)] italic">Expertise</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const labs = labsMap[service.id];
            return (
              <div 
                key={service.id}
                ref={el => { cardsRef.current[i] = el; }}
                onMouseMove={handleMouseMove}
                className={`group relative p-8 rounded-3xl glass-panel border border-white/10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                {/* Dynamic Interactive Mouse-Tracking Spotlight Glow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                  style={{
                    background: `radial-gradient(350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${
                      i === 0 
                        ? 'rgba(108,99,255,0.12)' 
                        : i === 1 
                          ? 'rgba(34,211,238,0.12)' 
                          : 'rgba(255,255,255,0.08)'
                    }, transparent 80%)`
                  }}
                />
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="mb-6 p-4 inline-block rounded-2xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                      {iconMap[service.icon]}
                    </div>
                    <h3 className="font-display font-bold text-2xl mb-4 text-white group-hover:text-[var(--color-accent-cyan)] transition-colors">{service.title}</h3>
                    <p className="font-sans font-light text-white/60 leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm font-mono text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-purple)] mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Labs Reference — Compact tag row pointing users to the Playground Dock */}
                  {labs && (
                    <div className="mt-6 pt-5 border-t border-white/5">
                      <div className="flex items-center gap-1.5 mb-3">
                        <FlaskConical size={10} style={{ color: labs.color }} />
                        <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/35 select-none">
                          Interactive Labs available
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {labs.labels.map((label) => (
                          <span
                            key={label}
                            className="px-2.5 py-1 rounded-lg text-[8px] font-mono uppercase tracking-wider border transition-all duration-300"
                            style={{
                              borderColor: `color-mix(in srgb, ${labs.color} 20%, transparent)`,
                              backgroundColor: `color-mix(in srgb, ${labs.color} 5%, transparent)`,
                              color: `color-mix(in srgb, ${labs.color} 70%, white)`
                            }}
                          >
                            {label}
                          </span>
                        ))}
                      </div>
                      <p className="font-mono text-[7px] text-white/20 mt-2 uppercase tracking-wider select-none">
                        ← Use the Labs dock on the left to open full playground
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
