(function () {
  const { useState, useEffect } = React;
  const html = window.htm.bind(React.createElement);
  const { motion, AnimatePresence } = window.Motion;
  const { BirthdayCake, CuteFox, WiseOwl, HoppingBunny, GentleDeer, FlutterButterfly, FlyingBird, BloomingFlower, FlowerWithLeaves } = window.SVGArt;
  const { birthdayReveal } = window.APP_DATA;

  function fireConfettiBurst() {
    if (typeof window.confetti !== 'function') return;
    window.confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#ec4899', '#fbbf24', '#fbcfe8', '#ffffff']
    });
    setTimeout(() => {
      window.confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#f472b6', '#fbbf24', '#fbcfe8']
      });
      window.confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#f472b6', '#fbbf24', '#fbcfe8']
      });
    }, 280);
  }

  // Animated 3D-style Opening Greeting Card: Left Page = Memorable Photo & Note, Right Page = Message & Wishes
  function AnimatedGreetingCard({ onOpenComplete }) {
    const [isOpen, setIsOpen] = useState(false);
    const [imgError, setImgError] = useState(false);

    const handleOpen = () => {
      if (isOpen) return;
      setIsOpen(true);
      window.SoundFX.celebrate();
      fireConfettiBurst();
      if (onOpenComplete) onOpenComplete();
    };

    return html`
      <div class="w-full max-w-3xl mx-auto" style=${{ perspective: '1400px' }}>
        <${AnimatePresence} mode="wait">
          ${!isOpen
        ? html`
                <!-- Closed Greeting Card Cover (Tap to Open) -->
                <${motion.div}
                  key="closed-card"
                  initial=${{ opacity: 0, y: 30, scale: 0.9 }}
                  animate=${{ opacity: 1, y: 0, scale: 1 }}
                  exit=${{ opacity: 0, rotateY: -90, scale: 0.95 }}
                  transition=${{ duration: 0.55, type: 'spring' }}
                  whileHover=${{ scale: 1.03, y: -4 }}
                  whileTap=${{ scale: 0.98 }}
                  onClick=${handleOpen}
                  class="max-w-md mx-auto cursor-pointer rounded-3xl p-6 sm:p-10 text-center bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 text-white shadow-2xl border-4 border-white/80 relative overflow-hidden"
                >
                  <!-- Flowers with leaves on closed card corners -->
                  <div class="pointer-events-none absolute -bottom-2 left-1 sm:left-2 opacity-85 scale-75 sm:scale-100">
                    <${FlowerWithLeaves} petalColor="#fce7f3" centerColor="#fde047" leafColor="#86efac" size=${50} />
                  </div>
                  <div class="pointer-events-none absolute -bottom-2 right-1 sm:right-2 opacity-85 scale-75 sm:scale-100">
                    <${FlowerWithLeaves} petalColor="#fce7f3" centerColor="#fde047" leafColor="#86efac" size=${50} flip=${true} />
                  </div>

                  <!-- Shimmering sparkles -->
                  <${motion.div}
                    animate=${{ rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }}
                    transition=${{ duration: 2.5, repeat: Infinity }}
                    class="text-5xl mb-4"
                  >
                    💌
                  </${motion.div}>
                  <h3 class="font-display text-3xl font-bold mb-2">For ${birthdayReveal.name}</h3>
                  <p class="text-pink-50 text-sm sm:text-base mb-6">
                    A special birthday greeting card is waiting for you!
                  </p>
                  <${motion.span}
                    animate=${{ scale: [1, 1.06, 1] }}
                    transition=${{ duration: 1.6, repeat: Infinity }}
                    class="inline-block px-6 py-3 rounded-2xl bg-white text-rose-600 font-bold text-sm sm:text-base shadow-md"
                  >
                    ✨ Tap to Open Card
                  </${motion.span}>
                </${motion.div}>
              `
        : html`
                <!-- Open 2-Page Greeting Card: Left = Cute Animals & Art | Right = Message & Wishes -->
                <${motion.div}
                  key="open-card"
                  initial=${{ opacity: 0, scale: 0.85, rotateX: 12 }}
                  animate=${{ opacity: 1, scale: 1, rotateX: 0 }}
                  transition=${{ duration: 0.7, type: 'spring', stiffness: 110 }}
                  class="grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border-2 border-pink-200 bg-white/95 backdrop-blur-md"
                >
                  <!-- Left Inside Page (Memorable Photo + Note + Flowers with Leaves) -->
                  <${motion.div}
                    initial=${{ rotateY: 75, opacity: 0 }}
                    animate=${{ rotateY: 0, opacity: 1 }}
                    transition=${{ duration: 0.75, type: 'spring', stiffness: 100 }}
                    style=${{ transformOrigin: 'right center' }}
                    class="bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200/80 p-6 sm:p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-pink-200 relative overflow-hidden"
                  >
                    <div class="pointer-events-none absolute bottom-1 left-2 opacity-90">
                      <${FlowerWithLeaves} petalColor="#f472b6" centerColor="#fde047" leafColor="#4ade80" size=${56} />
                    </div>
                    <div class="pointer-events-none absolute bottom-1 right-2 opacity-90">
                      <${FlowerWithLeaves} petalColor="#fb7185" centerColor="#fef08a" leafColor="#4ade80" size=${52} flip=${true} />
                    </div>
                    <${motion.div}
                      initial=${{ scale: 0.88, rotate: -3, opacity: 0 }}
                      animate=${{ scale: 1, rotate: -1.5, opacity: 1 }}
                      whileHover=${{ scale: 1.03, rotate: 0 }}
                      transition=${{ delay: 0.25, duration: 0.55, type: 'spring' }}
                      class="bg-white p-2.5 sm:p-3 pb-3.5 sm:pb-4 rounded-2xl shadow-xl border border-pink-200/80 max-w-[210px] sm:max-w-[260px] w-full mb-2 sm:mb-3 relative z-10"
                    >
                      ${!imgError
            ? html`
                            <div class="overflow-hidden rounded-xl aspect-[4/5] bg-pink-50">
                              <img
                                src=${birthdayReveal.memoryPhoto}
                                alt="Memorable photo with ${birthdayReveal.name}"
                                onError=${() => setImgError(true)}
                                class="w-full h-full object-cover"
                              />
                            </div>
                          `
            : html`
                            <div class="rounded-xl aspect-[4/5] bg-gradient-to-br from-pink-100 to-rose-100 flex flex-col items-center justify-center p-4 text-rose-700">
                              <div class="flex items-center gap-1 mb-2">
                                <${CuteFox} size=${68} />
                                <${HoppingBunny} size=${68} />
                              </div>
                              <p class="text-xs font-semibold">
                                Set your photo filename in <code class="bg-white/80 px-1 rounded">js/data.js</code>
                              </p>
                            </div>
                          `}

                      <p class="font-display italic text-rose-800 text-sm sm:text-base font-semibold mt-3">
                        ${birthdayReveal.memoryNote}
                      </p>
                    </${motion.div}>
                  </${motion.div}>

                  <!-- Right Inside Page (Message & Wishes + Flowers with Leaves) -->
                  <${motion.div}
                    initial=${{ opacity: 0, x: 24 }}
                    animate=${{ opacity: 1, x: 0 }}
                    transition=${{ delay: 0.25, duration: 0.6 }}
                    class="p-6 sm:p-8 flex flex-col justify-between text-left bg-gradient-to-br from-white to-pink-50/70 relative overflow-hidden"
                  >
                    <div class="pointer-events-none absolute -bottom-2 right-2 opacity-85">
                      <${FlowerWithLeaves} petalColor="#f472b6" centerColor="#fde047" leafColor="#4ade80" size=${52} flip=${true} />
                    </div>
                    <div>
                      <div class="flex items-center justify-between mb-3">
                        <span class="px-3 py-1 rounded-full bg-pink-100 text-rose-700 text-xs font-bold">
                          💌 Birthday Wishes
                        </span>
                        <${motion.span}
                          animate=${{ rotate: [0, 15, -15, 0] }}
                          transition=${{ duration: 2, repeat: Infinity }}
                          class="text-2xl"
                        >
                          🎂
                        </${motion.span}>
                      </div>

                      <${motion.h2}
                        initial=${{ opacity: 0, y: 10 }}
                        animate=${{ opacity: 1, y: 0 }}
                        transition=${{ delay: 0.35, duration: 0.5 }}
                        class="font-display text-2xl sm:text-3xl font-bold text-rose-900 mb-3"
                      >
                        Dear ${birthdayReveal.name}, 💖
                      </${motion.h2}>

                      <${motion.p}
                        initial=${{ opacity: 0, y: 12 }}
                        animate=${{ opacity: 1, y: 0 }}
                        transition=${{ delay: 0.5, duration: 0.55 }}
                        class="text-rose-900/90 text-sm sm:text-base leading-relaxed mb-5"
                      >
                        ${birthdayReveal.message}
                      </${motion.p}>
                    </div>

                    <${motion.div}
                      initial=${{ opacity: 0 }}
                      animate=${{ opacity: 1 }}
                      transition=${{ delay: 0.7, duration: 0.5 }}
                      class="pt-4 border-t border-pink-200/80 flex items-center justify-between"
                    >
                      <p class="font-display italic text-pink-600 font-semibold text-base">
                        ${birthdayReveal.signOff}
                      </p>
                      <button
                        onClick=${() => setIsOpen(false)}
                        class="text-xs text-rose-500 hover:text-rose-700 font-semibold cursor-pointer"
                      >
                        Close Card
                      </button>
                    </${motion.div}>
                  </${motion.div}>
                </${motion.div}>
              `}
        </${AnimatePresence}>
      </div>
    `;
  }

  function CelebrationPage() {
    const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
    const [candlesBlown, setCandlesBlown] = useState(false);
    const [isCutting, setIsCutting] = useState(false);
    const [isCut, setIsCut] = useState(false);
    const [showCard, setShowCard] = useState(false);

    const allBlownOut = litCandles.every((c) => !c);

    useEffect(() => {
      if (allBlownOut && !candlesBlown) {
        setCandlesBlown(true);
        window.SoundFX.celebrate();
        fireConfettiBurst();
      }
    }, [allBlownOut, candlesBlown]);

    const toggleCandle = (idx) => {
      if (!litCandles[idx]) return;
      window.SoundFX.blowCandle();
      setLitCandles((prev) => prev.map((val, i) => (i === idx ? false : val)));
    };

    const blowAllCandles = () => {
      window.SoundFX.blowCandle();
      setLitCandles([false, false, false, false, false]);
    };

    const handleCutCake = () => {
      if (isCutting || isCut) return;
      setIsCutting(true);
      window.SoundFX.pop();

      setTimeout(() => {
        setIsCutting(false);
        setIsCut(true);
        window.SoundFX.celebrate();
        fireConfettiBurst();
      }, 900);

      setTimeout(() => {
        setShowCard(true);
      }, 1500);
    };

    const resetCelebration = () => {
      window.SoundFX.pop();
      setLitCandles([true, true, true, true, true]);
      setCandlesBlown(false);
      setIsCutting(false);
      setIsCut(false);
      setShowCard(false);
    };

    const floatingPetals = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(i * 6 + 3) % 95}%`,
      delay: (i % 5) * 0.7,
      duration: 7.5 + (i % 4) * 1.5,
      icon: i % 3 === 0 ? '🌸' : i % 3 === 1 ? '✨' : '💖'
    }));

    return html`
      <div class="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-pink-200 pt-20 sm:pt-24 pb-16 sm:pb-20 px-3.5 sm:px-4 text-rose-950">
        <!-- Soft Pastel Glows -->
        <div class="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-pink-300/35 blur-3xl"></div>
        <div class="pointer-events-none absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl"></div>

        <!-- Falling Petals, Flowers & Sparkles -->
        ${floatingPetals.map((p) => html`
          <${motion.div}
            key=${p.id}
            class="pointer-events-none fixed top-0 z-10 text-lg sm:text-xl opacity-80"
            style=${{ left: p.left }}
            initial=${{ y: -30, rotate: 0 }}
            animate=${{ y: '105vh', x: [0, 20, -16, 10], rotate: [0, 120, 240, 360] }}
            transition=${{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          >
            ${p.icon}
          </${motion.div}>
        `)}

        <!-- Flying Birds Moving Everywhere Across the Celebration Sky -->
        <${motion.div}
          class="pointer-events-none absolute top-20 left-0 z-10"
          animate=${{ x: ['-12vw', '112vw'], y: [0, -28, 16, -12] }}
          transition=${{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <${FlyingBird} color="#f472b6" belly="#fce7f3" size=${50} wingSpeed=${0.38} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute top-44 right-0 z-10"
          animate=${{ x: ['12vw', '-112vw'], y: [0, 22, -18, 10] }}
          transition=${{ duration: 16, repeat: Infinity, ease: 'linear', delay: 2 }}
        >
          <${FlyingBird} color="#fbbf24" belly="#fef3c7" size=${46} flip=${true} wingSpeed=${0.36} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-36 left-0 z-10 hidden sm:block"
          animate=${{ x: ['-15vw', '115vw'], y: [10, -24, 14, -8] }}
          transition=${{ duration: 18, repeat: Infinity, ease: 'linear', delay: 4 }}
        >
          <${FlyingBird} color="#fb7185" belly="#ffe4e6" size=${42} wingSpeed=${0.4} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-20 right-0 z-10 hidden sm:block"
          animate=${{ x: ['15vw', '-115vw'], y: [-10, 20, -12, 6] }}
          transition=${{ duration: 19, repeat: Infinity, ease: 'linear', delay: 1 }}
        >
          <${FlyingBird} color="#ec4899" belly="#fce7f3" size=${40} flip=${true} wingSpeed=${0.35} />
        </${motion.div}>

        <!-- Blooming Flowers Around the End Page -->
        <div class="pointer-events-none absolute top-24 left-[3%] z-10 hidden sm:block">
          <${BloomingFlower} petalColor="#f472b6" centerColor="#fde047" size=${54} />
        </div>
        <div class="pointer-events-none absolute top-28 right-[3%] z-10 hidden sm:block">
          <${BloomingFlower} petalColor="#fb7185" centerColor="#fef08a" size=${50} />
        </div>
        <div class="pointer-events-none absolute bottom-8 left-[5%] z-10">
          <${BloomingFlower} petalColor="#ec4899" centerColor="#fde047" size=${56} />
        </div>
        <div class="pointer-events-none absolute bottom-10 right-[5%] z-10">
          <${BloomingFlower} petalColor="#f472b6" centerColor="#fef08a" size=${52} />
        </div>

        <!-- Fluttering Butterflies -->
        <${motion.div}
          class="pointer-events-none absolute top-28 left-[6%] z-10 hidden sm:block"
          animate=${{ x: [0, 30, -12, 0], y: [0, -18, 10, 0] }}
          transition=${{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <${FlutterButterfly} color="#ec4899" accent="#fce7f3" size=${40} />
        </${motion.div}>
        <${motion.div}
          class="pointer-events-none absolute top-32 right-[6%] z-10 hidden sm:block"
          animate=${{ x: [0, -28, 14, 0], y: [0, -16, 8, 0] }}
          transition=${{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <${FlutterButterfly} color="#f472b6" accent="#fff1f2" size=${38} />
        </${motion.div}>

        <div class="relative z-20 max-w-6xl mx-auto">
          <!-- Header -->
          <${motion.div}
            initial=${{ opacity: 0, y: 20 }}
            animate=${{ opacity: 1, y: 0 }}
            transition=${{ duration: 0.7 }}
            class="text-center mb-8"
          >
            <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-pink-200 text-rose-700 text-xs sm:text-sm font-semibold tracking-wide shadow-sm mb-4">
              <span>🎁</span> Surprise Unwrapped!
            </span>

            <h1 class="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 mb-3">
              ${birthdayReveal.headline}
            </h1>
            <p class="text-rose-800/85 text-sm sm:text-base max-w-xl mx-auto font-medium">
              ${!candlesBlown
        ? 'Step 1: Tap each candle flame (or click the button) to blow out the candles!'
        : !isCut
          ? 'Step 2: Now cut the birthday cake!'
          : 'Step 3: Open your birthday greeting card below! 💌'}
            </p>
          </${motion.div}>

          <!-- Cake + Side Animals Row -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-10">
            <!-- Left Side Animals (Desktop) -->
            <div class="hidden lg:flex lg:col-span-3 flex-col items-center gap-6">
              <${motion.div}
                initial=${{ opacity: 0, x: -40 }}
                animate=${{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition=${{ opacity: { duration: 0.6 }, x: { duration: 0.6 }, y: { duration: 3.0, repeat: Infinity, ease: 'easeInOut' } }}
                whileHover=${{ scale: 1.07, rotate: -3 }}
                class="glass-pink rounded-3xl p-4 text-center w-full max-w-[180px]"
              >
                <${CuteFox} size=${100} />
                <div class="text-xs font-semibold text-rose-800 mt-1">Rusty cheers!</div>
              </${motion.div}>

              <${motion.div}
                initial=${{ opacity: 0, x: -40 }}
                animate=${{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition=${{ opacity: { duration: 0.7, delay: 0.15 }, x: { duration: 0.7, delay: 0.15 }, y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 } }}
                whileHover=${{ scale: 1.07, rotate: 3 }}
                class="glass-pink rounded-3xl p-4 text-center w-full max-w-[180px]"
              >
                <${WiseOwl} size=${100} />
                <div class="text-xs font-semibold text-rose-800 mt-1">Oliver smiles!</div>
              </${motion.div}>
            </div>

            <!-- Center Cake -->
            <div class="lg:col-span-6">
              <${motion.div}
                initial=${{ opacity: 0, scale: 0.94 }}
                animate=${{ opacity: 1, scale: 1 }}
                transition=${{ duration: 0.6 }}
                class="glass-pink rounded-3xl p-6 sm:p-8 text-center"
              >
                <${BirthdayCake}
                  litCandles=${litCandles}
                  onToggleCandle=${toggleCandle}
                  isCutting=${isCutting}
                  isCut=${isCut}
                />

                <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
                  ${!candlesBlown &&
      html`
                    <${motion.button}
                      whileHover=${{ scale: 1.05 }}
                      whileTap=${{ scale: 0.96 }}
                      onClick=${blowAllCandles}
                      class="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white font-bold text-base shadow-lg shadow-pink-500/30 cursor-pointer"
                    >
                      🌬️ Blow Out Candles
                    </${motion.button}>
                  `}

                  ${candlesBlown && !isCut &&
      html`
                    <${motion.button}
                      initial=${{ scale: 0.85, opacity: 0 }}
                      animate=${{ scale: 1, opacity: 1 }}
                      whileHover=${{ scale: 1.06 }}
                      whileTap=${{ scale: 0.95 }}
                      onClick=${handleCutCake}
                      disabled=${isCutting}
                      class="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-bold text-lg shadow-xl shadow-pink-500/35 cursor-pointer"
                    >
                      ${isCutting ? '✨ Cutting the Cake...' : '🔪 Cut the Cake!'}
                    </${motion.button}>
                  `}

                  ${isCut &&
      html`
                    <${motion.button}
                      whileHover=${{ scale: 1.04 }}
                      whileTap=${{ scale: 0.96 }}
                      onClick=${() => {
          window.SoundFX.celebrate();
          fireConfettiBurst();
        }}
                      class="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-sm shadow-lg cursor-pointer"
                    >
                      🎉 More Confetti!
                    </${motion.button}>
                    <button
                      onClick=${resetCelebration}
                      class="px-4 py-2.5 rounded-2xl bg-white/85 hover:bg-white text-rose-800 font-semibold text-sm border border-pink-200 cursor-pointer transition"
                    >
                      🕯️ Replay Cake
                    </button>
                  `}
                </div>
              </${motion.div}>
            </div>

            <!-- Right Side Animals (Desktop) -->
            <div class="hidden lg:flex lg:col-span-3 flex-col items-center gap-6">
              <${motion.div}
                initial=${{ opacity: 0, x: 40 }}
                animate=${{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition=${{ opacity: { duration: 0.6 }, x: { duration: 0.6 }, y: { duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.3 } }}
                whileHover=${{ scale: 1.07, rotate: 3 }}
                class="glass-pink rounded-3xl p-4 text-center w-full max-w-[180px]"
              >
                <${HoppingBunny} size=${100} />
                <div class="text-xs font-semibold text-rose-800 mt-1">Clover hugs!</div>
              </${motion.div}>

              <${motion.div}
                initial=${{ opacity: 0, x: 40 }}
                animate=${{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition=${{ opacity: { duration: 0.7, delay: 0.15 }, x: { duration: 0.7, delay: 0.15 }, y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 } }}
                whileHover=${{ scale: 1.07, rotate: -3 }}
                class="glass-pink rounded-3xl p-4 text-center w-full max-w-[180px]"
              >
                <${GentleDeer} size=${100} />
                <div class="text-xs font-semibold text-rose-800 mt-1">Willow cheers!</div>
              </${motion.div}>
            </div>
          </div>

          <!-- Animated Opening Greeting Card (Left Page = Cute Art, Right Page = Message & Wishes) -->
          <${AnimatePresence}>
            ${showCard &&
      html`
              <${motion.div}
                initial=${{ opacity: 0, y: 30 }}
                animate=${{ opacity: 1, y: 0 }}
                transition=${{ duration: 0.6 }}
                class="mt-4 mb-8"
              >
                <${AnimatedGreetingCard} />
              </${motion.div}>
            `}
          </${AnimatePresence}>

          <!-- Mobile/Tablet Animals Row -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:hidden mt-4">
            <div class="glass-pink rounded-2xl p-3 flex flex-col items-center">
              <${CuteFox} size=${80} />
              <span class="text-[11px] text-rose-800 font-semibold mt-1">Rusty</span>
            </div>
            <div class="glass-pink rounded-2xl p-3 flex flex-col items-center">
              <${WiseOwl} size=${80} />
              <span class="text-[11px] text-rose-800 font-semibold mt-1">Oliver</span>
            </div>
            <div class="glass-pink rounded-2xl p-3 flex flex-col items-center">
              <${HoppingBunny} size=${80} />
              <span class="text-[11px] text-rose-800 font-semibold mt-1">Clover</span>
            </div>
            <div class="glass-pink rounded-2xl p-3 flex flex-col items-center">
              <${GentleDeer} size=${80} />
              <span class="text-[11px] text-rose-800 font-semibold mt-1">Willow</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.CelebrationPage = CelebrationPage;
})();
