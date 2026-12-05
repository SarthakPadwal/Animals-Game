// Lightweight Web Audio API sound effects (no external audio assets required)
window.SoundFX = (function () {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => { });
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    chirp() {
      playTone(1150, 0.08, 'sine', 0.06, 0);
      playTone(1480, 0.09, 'sine', 0.06, 0.07);
      playTone(1760, 0.12, 'sine', 0.05, 0.14);
    },
    pop() {
      playTone(580, 0.07, 'triangle', 0.07, 0);
      playTone(880, 0.09, 'sine', 0.06, 0.04);
    },
    catchFeather() {
      playTone(784, 0.1, 'sine', 0.08, 0);
      playTone(1046.5, 0.14, 'triangle', 0.08, 0.06);
    },
    blowCandle() {
      playTone(440, 0.12, 'sine', 0.05, 0);
      playTone(330, 0.18, 'sine', 0.03, 0.05);
    },
    celebrate() {
      // Uplifting major arpeggio for celebration
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => playTone(n, 0.35, 'triangle', 0.08, i * 0.09));
    }
  };
})();
