import { useEffect, useState } from 'react';
import { ArrowUpRight, Home, User, Layers, Code2, Briefcase, PenLine, Mail } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      // Section tracking logic
      const sections = ['hero', 'about', 'services', 'skills', 'work', 'insights', 'contact'];
      let currentSection = 'hero';

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ─── Desktop nav links ─── */
  const desktopLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Stack', href: '#skills', id: 'skills' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Insights', href: '#insights', id: 'insights' }
  ];

  /* ─── Mobile bottom‑tab links (compact set with icons) ─── */
  const mobileLinks = [
    { label: 'Home', href: '#hero', id: 'hero', icon: <Home size={18} /> },
    { label: 'About', href: '#about', id: 'about', icon: <User size={18} /> },
    { label: 'Services', href: '#services', id: 'services', icon: <Layers size={18} /> },
    { label: 'Stack', href: '#skills', id: 'skills', icon: <Code2 size={18} /> },
    { label: 'Work', href: '#work', id: 'work', icon: <Briefcase size={18} /> },
    { label: 'Blog', href: '#insights', id: 'insights', icon: <PenLine size={18} /> },
    { label: 'Contact', href: '#contact', id: 'contact', icon: <Mail size={18} /> }
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════════════════ */}
      {/* Desktop / Tablet Top Navbar  (hidden on mobile)       */}
      {/* ═══════════════════════════════════════════════════════ */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out hidden md:block ${
          isScrolled 
            ? 'py-4 px-6 lg:px-12' 
            : 'py-6 px-6 lg:px-12 border-b border-white/5 bg-[var(--color-base)]/40 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto w-full transition-all duration-500 ease-out ${
            isScrolled
              ? 'max-w-2xl rounded-full glass-panel border border-white/10 px-8 py-3 bg-[var(--color-surface)]/75 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.5)]'
              : 'max-w-7xl flex items-center justify-between'
          }`}
        >
          <div className={`flex items-center justify-between w-full ${isScrolled ? 'gap-8' : ''}`}>
            
            {/* Logo */}
            <span 
              className={`font-display font-black text-lg tracking-tight uppercase text-white hover:text-[var(--color-accent-cyan)] transition-colors shrink-0 ${
                isScrolled ? 'hidden sm:block' : 'block'
              }`}
            >
              Tamil<span className="text-[var(--color-accent-cyan)]">.</span>
            </span>

            {/* Navigation Links */}
            <div className="flex items-center gap-6 lg:gap-8 font-mono text-[11px] lg:text-xs uppercase tracking-widest">
              {desktopLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 transition-all duration-300 ${
                    activeSection === link.id
                      ? 'text-[var(--color-accent-cyan)] font-medium'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_8px_var(--color-accent-cyan)] animate-pulse" />
                  )}
                </a>
              ))}
            </div>

            {/* Contact Button */}
            <a
              href="mailto:tamilarasansundarraj@gmail.com"
              className="hidden lg:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest bg-white/5 border border-white/10 hover:border-[var(--color-accent-purple)] hover:bg-[var(--color-accent-purple)]/10 px-4 py-2 rounded-full text-white/80 hover:text-white transition-all duration-300 shrink-0"
            >
              Email Me <ArrowUpRight size={12} />
            </a>

          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* Mobile Top Header Bar  (shown only on mobile)         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <div className="fixed top-0 left-0 w-full z-50 md:hidden">
        <div className={`flex items-center justify-between px-5 transition-all duration-400 ${
          isScrolled
            ? 'py-3 bg-[var(--color-base)]/90 backdrop-blur-xl border-b border-white/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
            : 'py-4 bg-transparent'
        }`}>
          <span className="font-display font-black text-base tracking-tight uppercase text-white">
            Tamil<span className="text-[var(--color-accent-cyan)]">.</span>
          </span>
          <a
            href="mailto:tamilarasansundarraj@gmail.com"
            className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white/70 transition-all duration-300"
          >
            Hire Me <ArrowUpRight size={10} />
          </a>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* Mobile Bottom Tab Bar  (shown only on mobile)         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden">
        {/* Glassmorphic bottom bar */}
        <div className="mx-2 mb-2 rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/[0.08] shadow-[0_-8px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(108,99,255,0.04)] overflow-hidden">
          <div className="flex items-center justify-around px-1 py-1.5">
            {mobileLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl min-w-[40px] transition-all duration-300 ${
                    isActive
                      ? 'text-[var(--color-accent-cyan)]'
                      : 'text-white/35'
                  }`}
                >
                  {/* Icon with active glow */}
                  <div className={`relative transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                    {link.icon}
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-full blur-md pointer-events-none"
                        style={{ backgroundColor: 'rgba(34,211,238,0.25)' }}
                      />
                    )}
                  </div>
                  
                  {/* Label */}
                  <span className={`font-mono text-[7px] uppercase tracking-wider leading-none transition-all duration-300 ${
                    isActive ? 'text-[var(--color-accent-cyan)] font-bold' : 'text-white/30'
                  }`}>
                    {link.label}
                  </span>

                  {/* Active dot indicator */}
                  {isActive && (
                    <span className="w-1 h-1 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_6px_var(--color-accent-cyan)] mt-0.5" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
