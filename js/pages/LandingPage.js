(function () {
  const { useState } = React;
  const html = window.htm.bind(React.createElement);
  const { motion, AnimatePresence } = window.Motion;
  const { FlyingBird, FlutterButterfly, BloomingFlower, CritterIllustration } = window.SVGArt;
  const { meadowCritters } = window.APP_DATA;

  function LandingPage({ onStart }) {
    const [activeCritter, setActiveCritter] = useState(null);

    const handleCritterTap = (critter) => {
      window.SoundFX.chirp();
      setActiveCritter(critter.id === activeCritter ? null : critter.id);
    };

    const petals = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 9 + 4) % 94}%`,
      delay: i * 0.7,
      duration: 7 + (i % 4) * 1.5
    }));

    return html`
      <div class="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-pink-200/70 pt-20 sm:pt-24 pb-20 sm:pb-24 px-3.5 sm:px-8">
        <!-- Soft Baby-Pink & Peach Glows -->
        <div class="pointer-events-none absolute -top-24 right-10 w-80 h-80 rounded-full bg-pink-200/60 blur-3xl"></div>
        <div class="pointer-events-none absolute top-32 -left-20 w-72 h-72 rounded-full bg-rose-200/50 blur-3xl"></div>
        <div class="pointer-events-none absolute bottom-16 right-1/4 w-72 h-72 rounded-full bg-amber-100/60 blur-3xl"></div>

        <!-- Floating Blossom Petals -->
        ${petals.map((p) => html`
          <${motion.div}
            key=${p.id}
            class="pointer-events-none fixed top-0 z-10 text-lg opacity-75"
            style=${{ left: p.left }}
            initial=${{ y: -30, rotate: 0 }}
            animate=${{ y: '105vh', x: [0, 22, -18, 12], rotate: [0, 120, 240, 360] }}
            transition=${{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          >
            🌸
          </${motion.div}>
        `)}

        <!-- Drifting Soft Clouds -->
        <${motion.div}
          class="pointer-events-none absolute top-20 left-[6%] opacity-85"
          animate=${{ x: [0, 45, 0] }}
          transition=${{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div class="w-36 h-11 bg-white/85 rounded-full blur-[1px] shadow-sm relative">
            <div class="w-16 h-16 bg-white/90 rounded-full absolute -top-7 left-5"></div>
            <div class="w-12 h-12 bg-white/90 rounded-full absolute -top-5 right-5"></div>
          </div>
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute top-36 right-[8%] opacity-80 hidden sm:block"
          animate=${{ x: [0, -50, 0] }}
          transition=${{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div class="w-44 h-12 bg-white/80 rounded-full blur-[1px] relative">
            <div class="w-20 h-20 bg-white/85 rounded-full absolute -top-8 left-7"></div>
            <div class="w-14 h-14 bg-white/85 rounded-full absolute -top-5 right-6"></div>
          </div>
        </${motion.div}>

        <!-- Pastel Birds Gliding Gently -->
        <${motion.div}
          class="pointer-events-none absolute top-24 left-0 z-10"
          initial=${{ x: '-10vw', y: 10 }}
          animate=${{ x: '110vw', y: [10, -20, 14, -8] }}
          transition=${{ duration: 17, repeat: Infinity, ease: 'linear' }}
        >
          <${FlyingBird} color="#f472b6" belly="#fce7f3" size=${50} wingSpeed=${0.45} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute top-44 right-0 z-10"
          initial=${{ x: '10vw', y: 0 }}
          animate=${{ x: '-115vw', y: [0, 18, -14, 8] }}
          transition=${{ duration: 20, repeat: Infinity, ease: 'linear', delay: 3 }}
        >
          <${FlyingBird} color="#fbbf24" belly="#fef3c7" size=${44} flip=${true} wingSpeed=${0.4} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-32 left-0 z-10 hidden sm:block"
          initial=${{ x: '-12vw', y: 0 }}
          animate=${{ x: '112vw', y: [0, -26, 12, -16] }}
          transition=${{ duration: 15, repeat: Infinity, ease: 'linear', delay: 1.5 }}
        >
          <${FlyingBird} color="#fb7185" belly="#ffe4e6" size=${42} wingSpeed=${0.38} />
        </${motion.div}>

        <!-- Blooming Meadow Flowers -->
        <div class="pointer-events-none absolute bottom-12 left-[5%] z-10">
          <${BloomingFlower} petalColor="#f472b6" centerColor="#fde047" size=${52} />
        </div>
        <div class="pointer-events-none absolute bottom-14 right-[6%] z-10">
          <${BloomingFlower} petalColor="#fb7185" centerColor="#fef08a" size=${48} />
        </div>

        <!-- Fluttering Pastel Butterflies -->
        <${motion.div}
          class="pointer-events-none absolute top-64 left-[12%] z-10 hidden sm:block"
          animate=${{ x: [0, 26, -12, 0], y: [0, -20, 10, 0] }}
          transition=${{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <${FlutterButterfly} color="#ec4899" accent="#fce7f3" size=${38} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-40 right-[10%] z-10"
          animate=${{ x: [0, -22, 14, 0], y: [0, -20, 6, 0] }}
          transition=${{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <${FlutterButterfly} color="#f472b6" accent="#fff1f2" size=${36} />
        </${motion.div}>

        <!-- Hero Content -->
        <div class="relative z-20 max-w-5xl mx-auto text-center">
          <${motion.div}
            initial=${{ opacity: 0, y: 24 }}
            animate=${{ opacity: 1, y: 0 }}
            transition=${{ duration: 0.7 }}
          >
            <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-pink-200 text-rose-700 text-xs sm:text-sm font-semibold tracking-wide shadow-sm mb-6">
              <span>🌸</span> Blossom Meadow Sanctuary
            </span>

            <h1 class="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-rose-950 tracking-tight leading-[1.14] mb-4 sm:mb-5">
              Welcome to the Enchanted
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500">
                Blossom Meadow
              </span>
            </h1>

            <p class="max-w-2xl mx-auto text-sm sm:text-lg text-rose-900/80 leading-relaxed mb-7 sm:mb-9 px-1">
              Meet the sweet woodland friends, answer 5 quick and playful questions,
              and see what special reward awaits you at the end of the trail.
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-14">
              <${motion.button}
                whileHover=${{ scale: 1.06, y: -2 }}
                whileTap=${{ scale: 0.96 }}
                onClick=${() => {
        window.SoundFX.pop();
        onStart();
      }}
                class="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white font-semibold text-base sm:text-lg shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 transition-shadow cursor-pointer flex items-center gap-2.5"
              >
                <span>Begin the Woodland Quiz</span>
                <span class="text-xl">→</span>
              </${motion.button}>
              <span class="text-xs sm:text-sm text-rose-800/75 font-medium">
                Tap any animal below to say hello!
              </span>
            </div>
          </${motion.div}>

          <!-- Interactive Woodland Animals Grid -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-2 sm:mt-4">
            ${meadowCritters.map((critter, idx) => {
        const isOpen = activeCritter === critter.id;
        return html`
                <${motion.div}
                  key=${critter.id}
                  initial=${{ opacity: 0, y: 28 }}
                  animate=${{ opacity: 1, y: 0 }}
                  transition=${{ duration: 0.55, delay: 0.15 + idx * 0.1 }}
                  whileHover=${{ y: -8, scale: 1.03 }}
                  whileTap=${{ scale: 0.97 }}
                  onClick=${() => handleCritterTap(critter)}
                  class="glass-card rounded-3xl p-5 cursor-pointer relative text-center transition-all hover:shadow-xl border border-pink-200/80"
                >
                  <div class="inline-block px-3 py-0.5 rounded-full bg-pink-100 text-rose-700 text-[11px] font-semibold mb-2">
                    ${critter.badge}
                  </div>
                  <div class="flex justify-center my-1">
                    <${CritterIllustration} id=${critter.id} size=${108} />
                  </div>
                  <h3 class="font-display font-bold text-lg text-rose-950 mt-1">${critter.name}</h3>
                  <p class="text-xs text-rose-700/75 mt-0.5">
                    ${isOpen ? 'Tap to close' : 'Tap to chat'}
                  </p>

                  <${AnimatePresence}>
                    ${isOpen &&
          html`
                      <${motion.div}
                        initial=${{ opacity: 0, scale: 0.9, y: 8 }}
                        animate=${{ opacity: 1, scale: 1, y: 0 }}
                        exit=${{ opacity: 0, scale: 0.9, y: 6 }}
                        class="mt-3 p-3 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-200 text-xs sm:text-sm text-rose-950 font-medium leading-snug shadow-sm"
                      >
                        “${critter.quote}”
                      </${motion.div}>
                    `}
                  </${AnimatePresence}>
                </${motion.div}>
              `;
      })}
          </div>
        </div>

        <!-- Soft Baby-Pink & Blossom Rolling Hills Footer -->
        <div class="pointer-events-none absolute bottom-0 left-0 right-0 h-20 overflow-hidden">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" class="w-full h-full">
            <path d="M0,64 C320,120 560,10 920,64 C1180,102 1340,40 1440,56 L1440,120 L0,120 Z" fill="#fbcfe8" opacity="0.65" />
            <path d="M0,88 C380,30 760,125 1120,70 C1280,46 1380,84 1440,90 L1440,120 L0,120 Z" fill="#f9a8d4" opacity="0.5" />
          </svg>
        </div>
      </div>
    `;
  }

  window.LandingPage = LandingPage;
})();
