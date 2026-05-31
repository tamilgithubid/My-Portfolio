class SynthManager {
  private ctx: AudioContext | null = null;
  private humOsc1: OscillatorNode | null = null;
  private humOsc2: OscillatorNode | null = null;
  private humOsc3: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isHumRunning = false;
  private lastClickTime = 0;
  private lastConfirmTime = 0;

  private initCtx() {
    if (!this.ctx) {
      // Lazy initialize AudioContext on user gesture to comply with browser autoplay blocks
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Starts the upgraded, rich cinematic space hum drone with high-fidelity audible harmonics
  public startSpaceHum() {
    try {
      this.initCtx();
      if (!this.ctx || this.isHumRunning) return;

      this.isHumRunning = true;

      // 1. Create gain nodes and lowpass filter
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 220; // Mid-frequency harmonics audible on mobile/Macbook speakers
      this.filterNode.Q.value = 1.0;

      this.humGain = this.ctx.createGain();
      this.humGain.gain.value = 0.025; // Subtle, atmospheric base level

      // 2. Create three-voice analogue chorus pad chord (55Hz sub + 110Hz perfect octave + detuned 110.6Hz sawtooth chorus)
      this.humOsc1 = this.ctx.createOscillator();
      this.humOsc1.type = 'sine';
      this.humOsc1.frequency.value = 55; // 55Hz deep sub-bass foundation

      this.humOsc2 = this.ctx.createOscillator();
      this.humOsc2.type = 'triangle';
      this.humOsc2.frequency.value = 110; // 110Hz octave (adds clean mid-body warm harmonics)

      this.humOsc3 = this.ctx.createOscillator();
      this.humOsc3.type = 'sawtooth';
      this.humOsc3.frequency.value = 110.6; // Slightly detuned sawtooth (110.6Hz) to synthesize chorus beats

      // 3. Connect nodes: Oscs -> Filter -> Gain -> Destination
      this.humOsc1.connect(this.filterNode);
      this.humOsc2.connect(this.filterNode);
      this.humOsc3.connect(this.filterNode);
      this.filterNode.connect(this.humGain);
      this.humGain.connect(this.ctx.destination);

      // 4. Start oscillators
      this.humOsc1.start();
      this.humOsc2.start();
      this.humOsc3.start();

      // 5. Slowly modulate volume (breathing engine LFO effect)
      this.modulateGainBreathing();
    } catch (e) {
      console.warn('SynthManager space hum start failed:', e);
    }
  }

  private modulateGainBreathing() {
    if (!this.ctx || !this.humGain || !this.isHumRunning) return;
    
    const now = this.ctx.currentTime;
    // Breathing cycle every 8 seconds: oscillate gain smoothly between 0.015 and 0.035
    this.humGain.gain.setValueAtTime(this.humGain.gain.value, now);
    this.humGain.gain.linearRampToValueAtTime(0.035, now + 4);
    this.humGain.gain.linearRampToValueAtTime(0.015, now + 8);

    // Loop breathing
    setTimeout(() => {
      if (this.isHumRunning) this.modulateGainBreathing();
    }, 8000);
  }

  public stopSpaceHum() {
    this.isHumRunning = false;
    try {
      if (this.humOsc1) {
        this.humOsc1.stop();
        this.humOsc1.disconnect();
      }
      if (this.humOsc2) {
        this.humOsc2.stop();
        this.humOsc2.disconnect();
      }
      if (this.humOsc3) {
        this.humOsc3.stop();
        this.humOsc3.disconnect();
      }
      this.humOsc1 = null;
      this.humOsc2 = null;
      this.humOsc3 = null;
    } catch (e) {
      console.warn('SynthManager space hum stop failed:', e);
    }
  }

  public setSpaceHumVolume(vol: number) {
    if (this.humGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.humGain.gain.setValueAtTime(this.humGain.gain.value, now);
      this.humGain.gain.linearRampToValueAtTime(Math.max(0, Math.min(vol, 0.06)), now + 0.5);
    }
  }

  // Play high-fidelity synthesized tactile mechanical click (transient high-pass noise burst + warm decaying sine resonance sweep)
  public playClickSound() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // Bounded debounce to avoid double trigger overlaps within 60ms
      if (now - this.lastClickTime < 0.06) return;
      this.lastClickTime = now;

      // --- Part A: Tactile Mechanical "Tick" Transient (Crisp High-pass Noise Burst) ---
      const noiseBufferLength = this.ctx.sampleRate * 0.012; // 12ms short burst
      const noiseBuffer = this.ctx.createBuffer(1, noiseBufferLength, this.ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseBufferLength; i++) {
        noiseData[i] = Math.random() * 2 - 1;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.value = 6500; // Crisp high mechanical switch click transient
      noiseFilter.Q.value = 1.2;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.015, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noiseSource.start(now);

      // --- Part B: Metal Keycap Body Resonance Sweep ---
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'bandpass';
      filter.frequency.value = 1400; // Increased frequency for sharp glassy rebound click
      filter.Q.value = 4.0;

      osc.type = 'sine'; // Ultra clean physical sine wave
      
      // Fast pitch sweep to mimic mechanical rebound: 1800Hz -> 300Hz in 22ms
      osc.frequency.setValueAtTime(1800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.022);

      // Fast volume envelope decay
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.025);
    } catch (e) {
      // Audio click ignored quietly if context issues
    }
  }

  // Play upgraded futuristic two-tone holographic confirmation beep
  public playConfirmSound() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // Debounce confirm beeps within 150ms to prevent double chime overlaps
      if (now - this.lastConfirmTime < 0.15) return;
      this.lastConfirmTime = now;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';

      // Advanced three-tone visual confirm chirp: 580Hz -> 880Hz -> 1200Hz
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.setValueAtTime(880, now + 0.06);
      osc.frequency.setValueAtTime(1200, now + 0.12);

      // Envelope step
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.setValueAtTime(0.03, now + 0.06);
      gain.gain.setValueAtTime(0.035, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {
      // Ignored quietly
    }
  }
}

export const synth = new SynthManager();
export default synth;
