(function () {
  const { useState, useEffect, useRef } = React;
  const html = window.htm.bind(React.createElement);
  const { motion, AnimatePresence } = window.Motion;
  const { FlyingBird, FlutterButterfly } = window.SVGArt;

  const ITEM_TYPES = [
    { type: 'feather', label: 'Golden Feather', icon: '🪶', points: 2 },
    { type: 'note', label: 'Songbird Note', icon: '🎵', points: 1 },
    { type: 'berry', label: 'Sunberry', icon: '🍓', points: 1 },
    { type: 'sparkle', label: 'Meadow Star', icon: '✨', points: 3 }
  ];

  const ROUND_SECONDS = 22;
  const GOAL_SCORE = 10;

  function GamePage({ onUnlockClearing }) {
    const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'done'
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
    const [items, setItems] = useState([]);
    const [pops, setPops] = useState([]);
    const nextId = useRef(1);

    // Spawn falling/floating sky treasures during 'playing'
    useEffect(() => {
      if (phase !== 'playing') return;

      const spawnInterval = setInterval(() => {
        const template = ITEM_TYPES[Math.floor(Math.random() * ITEM_TYPES.length)];
        const id = nextId.current++;
        const left = 8 + Math.random() * 80; // percentage
        const duration = 3.2 + Math.random() * 1.8;

        setItems((prev) => [
          ...prev.slice(-14),
          { id, ...template, left, duration }
        ]);
      }, 650);

      const timerInterval = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerInterval);
            clearInterval(spawnInterval);
            setPhase('done');
            return 0;
          }
          return t - 1;
        });
      }, 1000);

      return () => {
        clearInterval(spawnInterval);
        clearInterval(timerInterval);
      };
    }, [phase]);

    const startGame = () => {
      window.SoundFX.pop();
      setScore(0);
      setTimeLeft(ROUND_SECONDS);
      setItems([]);
      setPops([]);
      setPhase('playing');
    };

    const catchItem = (item, e) => {
      e.stopPropagation();
      window.SoundFX.catchFeather();
      setScore((s) => s + item.points);
      setItems((prev) => prev.filter((it) => it.id !== item.id));

      const popId = `pop-${item.id}`;
      setPops((prev) => [...prev.slice(-6), { id: popId, left: item.left, text: `+${item.points}` }]);
      setTimeout(() => {
        setPops((prev) => prev.filter((p) => p.id !== popId));
      }, 750);
    };

    const unlocked = score >= GOAL_SCORE || phase === 'done';

    return html`
      <div class="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-200 via-teal-50 to-emerald-100 pt-24 pb-16 px-4 flex flex-col items-center">
        <!-- Swooping Songbirds in background -->
        <${motion.div}
          class="pointer-events-none absolute top-24 left-0 z-0"
          animate=${{ x: ['-12vw', '112vw'], y: [0, -24, 16, 0] }}
          transition=${{ duration: 11, repeat: Infinity, ease: 'linear' }}
        >
          <${FlyingBird} color="#38bdf8" belly="#e0f2fe" size=${52} wingSpeed=${0.34} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute top-40 right-0 z-0"
          animate=${{ x: ['12vw', '-112vw'], y: [0, 20, -14, 0] }}
          transition=${{ duration: 13, repeat: Infinity, ease: 'linear', delay: 1.5 }}
        >
          <${FlyingBird} color="#f472b6" belly="#fce7f3" size=${48} flip=${true} wingSpeed=${0.36} />
        </${motion.div}>

        <div class="max-w-3xl w-full relative z-10">
          <!-- Header HUD -->
          <div class="glass-card rounded-3xl p-5 sm:p-6 mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Mini-Game</span>
              <h1 class="font-display text-2xl sm:text-3xl font-bold text-emerald-950">
                Skyward Songbirds
              </h1>
            </div>

            <div class="flex items-center gap-3 sm:gap-5">
              <div class="px-4 py-2 rounded-2xl bg-amber-100/90 border border-amber-200 text-center">
                <div class="text-[11px] font-semibold text-amber-800 uppercase">Score</div>
                <div class="font-display text-2xl font-bold text-amber-950">${score}</div>
              </div>
              <div class="px-4 py-2 rounded-2xl bg-sky-100/90 border border-sky-200 text-center">
                <div class="text-[11px] font-semibold text-sky-800 uppercase">Time</div>
                <div class="font-display text-2xl font-bold text-sky-950">${timeLeft}s</div>
              </div>
            </div>
          </div>

          <!-- Play Arena -->
          <div class="relative glass-card rounded-3xl h-[420px] sm:h-[460px] overflow-hidden select-none border-2 border-white/80">
            <!-- Decorative butterflies -->
            <${motion.div}
              class="pointer-events-none absolute bottom-10 left-8 opacity-75"
              animate=${{ x: [0, 18, -10, 0], y: [0, -14, 6, 0] }}
              transition=${{ duration: 6, repeat: Infinity }}
            >
              <${FlutterButterfly} color="#fbbf24" accent="#fef3c7" size=${34} />
            </${motion.div}>

            ${phase === 'ready' &&
            html`
              <div class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-white/40 backdrop-blur-[2px]">
                <div class="text-5xl mb-3">🪶✨</div>
                <h2 class="font-display text-2xl sm:text-3xl font-bold text-emerald-950 mb-2">
                  Catch the Falling Sky Treasures!
                </h2>
                <p class="text-emerald-900/80 max-w-md text-sm sm:text-base mb-6">
                  Tap the golden feathers, songbird notes, and meadow stars as they drift down.
                  Reach <strong>${GOAL_SCORE} points</strong> (or finish the round) to unlock the Secret Clearing!
                </p>
                <${motion.button}
                  whileHover=${{ scale: 1.05 }}
                  whileTap=${{ scale: 0.96 }}
                  onClick=${startGame}
                  class="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg shadow-lg shadow-amber-500/30 cursor-pointer"
                >
                  Start Catching!
                </${motion.button}>
              </div>
            `}

            ${phase === 'playing' &&
            html`
              <div class="absolute inset-0">
                <${AnimatePresence}>
                  ${items.map((item) => html`
                    <${motion.button}
                      key=${item.id}
                      initial=${{ y: -60, opacity: 0, scale: 0.7, rotate: -15 }}
                      animate=${{ y: 470, opacity: [0, 1, 1, 0.4], scale: 1, rotate: [ -12, 12, -12 ] }}
                      exit=${{ scale: 1.6, opacity: 0 }}
                      transition=${{ duration: item.duration, ease: 'linear' }}
                      onClick=${(e) => catchItem(item, e)}
                      style=${{ left: `${item.left}%` }}
                      class="absolute top-0 -translate-x-1/2 p-3 rounded-full bg-white/85 hover:bg-amber-100 shadow-md border border-amber-200/80 text-3xl cursor-pointer active:scale-125 transition-colors"
                      title=${item.label}
                    >
                      ${item.icon}
                    </${motion.button}>
                  `)}
                </${AnimatePresence}>

                <!-- Floating +points indicators -->
                ${pops.map((p) => html`
                  <${motion.div}
                    key=${p.id}
                    initial=${{ opacity: 1, y: 180, scale: 0.8 }}
                    animate=${{ opacity: 0, y: 110, scale: 1.3 }}
                    transition=${{ duration: 0.7 }}
                    style=${{ left: `${p.left}%` }}
                    class="pointer-events-none absolute font-display font-bold text-2xl text-amber-600 drop-shadow"
                  >
                    ${p.text}
                  </${motion.div}>
                `)}
              </div>
            `}

            ${phase === 'done' &&
            html`
              <${motion.div}
                initial=${{ opacity: 0, scale: 0.92 }}
                animate=${{ opacity: 1, scale: 1 }}
                class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-white/65 backdrop-blur-sm"
              >
                <div class="text-5xl mb-3">🌟</div>
                <h2 class="font-display text-3xl font-bold text-emerald-950 mb-2">
                  Amazing Catch! You Scored ${score}
                </h2>
                <p class="text-emerald-900/80 max-w-md text-sm sm:text-base mb-6">
                  The songbirds are thrilled! The mossy gate at the edge of the meadow has just swung open...
                </p>
                <div class="flex flex-col sm:flex-row gap-3">
                  <${motion.button}
                    whileHover=${{ scale: 1.05 }}
                    whileTap=${{ scale: 0.96 }}
                    onClick=${() => {
                      window.SoundFX.celebrate();
                      onUnlockClearing();
                    }}
                    class="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500 text-white font-bold text-lg shadow-xl cursor-pointer"
                  >
                    Enter the Secret Clearing ✨
                  </${motion.button}>
                  <button
                    onClick=${startGame}
                    class="px-5 py-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 cursor-pointer"
                  >
                    Play Again
                  </button>
                </div>
              </${motion.div}>
            `}
          </div>

          <!-- Early unlock banner if she hits goal mid-round -->
          ${phase === 'playing' && unlocked &&
          html`
            <${motion.div}
              initial=${{ opacity: 0, y: 12 }}
              animate=${{ opacity: 1, y: 0 }}
              class="mt-4 flex items-center justify-between gap-4 glass-card rounded-2xl px-5 py-3 border border-amber-300"
            >
              <span class="text-sm font-semibold text-emerald-950">
                🗝️ You reached ${GOAL_SCORE} points! The Secret Clearing is unlocked!
              </span>
              <button
                onClick=${() => {
                  window.SoundFX.celebrate();
                  onUnlockClearing();
                }}
                class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer shrink-0"
              >
                Open Clearing →
              </button>
            </${motion.div}>
          `}
        </div>
      </div>
    `;
  }

  window.GamePage = GamePage;
})();
