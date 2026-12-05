(function () {
  const { useState } = React;
  const html = window.htm.bind(React.createElement);
  const { motion, AnimatePresence } = window.Motion;
  const { FlutterButterfly, FlyingBird, BloomingFlower } = window.SVGArt;
  const { quizQuestions } = window.APP_DATA;

  // Big Animated Gift Box SVG with interactive lid opening
  function BigGiftBox({ isOpening, onClick }) {
    return html`
      <${motion.div}
        onClick=${!isOpening ? onClick : undefined}
        whileHover=${!isOpening ? { scale: 1.07, y: -5 } : {}}
        whileTap=${!isOpening ? { scale: 0.95 } : {}}
        animate=${isOpening
        ? { scale: [1, 1.14, 1.06], rotate: [0, -3, 3, 0] }
        : { y: [0, -10, 0] }
      }
        transition=${isOpening
        ? { duration: 0.5 }
        : { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
      }
        class="relative mx-auto w-44 h-44 sm:w-56 sm:h-56 cursor-pointer select-none flex items-center justify-center"
      >
        <!-- Soft glowing aura behind gift -->
        <div
          class="absolute inset-4 rounded-full blur-2xl transition-colors duration-500 ${isOpening ? 'bg-pink-400/75 scale-125' : 'bg-pink-300/50'
      }"
        ></div>

        <svg viewBox="0 0 220 220" class="w-full h-full relative z-10 drop-shadow-2xl" style=${{ overflow: 'visible' }}>
          <!-- Gift Box Base -->
          <rect x="42" y="96" width="136" height="98" rx="14" fill="url(#giftPinkGrad)" />
          <!-- Vertical Ribbon on Base -->
          <rect x="97" y="96" width="26" height="98" fill="#fbcfe8" />
          <rect x="103" y="96" width="14" height="98" fill="#fdf2f8" opacity="0.7" />

          <!-- Animated Lid + Bow -->
          <${motion.g}
            animate=${isOpening
        ? { y: -78, x: 18, rotate: 18, opacity: 0 }
        : { y: 0, x: 0, rotate: 0, opacity: 1 }
      }
            transition=${{ duration: 0.75, ease: 'easeOut' }}
            style=${{ transformOrigin: '110px 90px' }}
          >
            <!-- Lid -->
            <rect x="34" y="72" width="152" height="30" rx="10" fill="#db2777" />
            <rect x="97" y="72" width="26" height="30" fill="#fbcfe8" />
            <!-- Bow Loops -->
            <path d="M110 72 C85 40, 56 54, 72 72 Z" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
            <path d="M110 72 C135 40, 164 54, 148 72 Z" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
            <circle cx="110" cy="70" r="10" fill="#fdf2f8" />
          </${motion.g}>

          <defs>
            <linearGradient id="giftPinkGrad" x1="42" y1="96" x2="178" y2="194" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#db2777" />
            </linearGradient>
          </defs>
        </svg>
      </${motion.div}>
    `;
  }

  function firePinkBurst() {
    if (typeof window.confetti !== 'function') return;
    window.confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#ec4899', '#f472b6', '#fbcfe8', '#fdf2f8', '#fbbf24']
    });
  }

  function QuizPage({ onRedeemGift }) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [marks, setMarks] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [quizDone, setQuizDone] = useState(false);
    const [giftOpening, setGiftOpening] = useState(false);

    const question = quizQuestions[currentIdx];
    const total = quizQuestions.length;

    const handleSelect = (opt, idx) => {
      if (selectedOption !== null) return;
      window.SoundFX.pop();
      setSelectedOption(idx);

      const nextMarks = opt.isCorrect ? marks + 1 : marks;
      setMarks(nextMarks);

      setTimeout(() => {
        if (currentIdx + 1 < total) {
          setCurrentIdx(currentIdx + 1);
          setSelectedOption(null);
        } else {
          window.SoundFX.chirp();
          setQuizDone(true);
        }
      }, 550);
    };

    const handleOpenGift = () => {
      if (giftOpening) return;
      setGiftOpening(true);
      window.SoundFX.celebrate();
      firePinkBurst();

      setTimeout(() => {
        onRedeemGift();
      }, 1350);
    };

    if (quizDone) {
      return html`
        <div class="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-pink-200/80 pt-20 sm:pt-24 pb-12 sm:pb-16 px-3.5 sm:px-4 flex items-center justify-center">
          <!-- Pink Celebration Overlay Wash when Gift Opens -->
          <${AnimatePresence}>
            ${giftOpening &&
        html`
              <${motion.div}
                initial=${{ opacity: 0, scale: 0.3 }}
                animate=${{ opacity: 1, scale: 3 }}
                transition=${{ duration: 1.1, ease: 'easeOut' }}
                class="pointer-events-none fixed inset-0 z-40 rounded-full"
                style=${{ background: 'radial-gradient(circle, rgba(244,114,182,0.8) 0%, rgba(251,207,232,0.6) 45%, rgba(255,255,255,0) 75%)' }}
              />
            `}
          </${AnimatePresence}>

          <!-- Floating Pink Sparkles during opening -->
          ${giftOpening &&
        Array.from({ length: 16 }).map((_, i) => html`
            <${motion.div}
              key=${i}
              initial=${{ opacity: 1, scale: 0, x: 0, y: 0 }}
              animate=${{
            opacity: [1, 1, 0],
            scale: [0.5, 1.45, 0.8],
            x: Math.cos((i / 16) * Math.PI * 2) * 190,
            y: Math.sin((i / 16) * Math.PI * 2) * 190
          }}
              transition=${{ duration: 1.1, ease: 'easeOut' }}
              class="pointer-events-none fixed z-50 text-2xl sm:text-3xl"
            >
              ${i % 2 === 0 ? '🌸' : '💖'}
            </${motion.div}>
          `)}

          <${motion.div}
            initial=${{ opacity: 0, scale: 0.92, y: 20 }}
            animate=${{ opacity: 1, scale: 1, y: 0 }}
            transition=${{ duration: 0.55, type: 'spring' }}
            class="glass-card max-w-xl w-full rounded-3xl p-7 sm:p-10 text-center relative z-30 border border-pink-200"
          >
            <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm sm:text-base font-bold shadow-md mb-4">
              <span>🏆</span>
              <span>Your Score: ${marks} / ${total} Marks!</span>
            </div>

            <h2 class="font-display text-3xl sm:text-4xl font-bold text-rose-950 mb-2">
              ${giftOpening ? 'Opening Your Gift...' : 'Redeem Your Special Gift!'}
            </h2>
            <p class="text-rose-900/75 text-sm sm:text-base mb-5">
              ${giftOpening
          ? 'Get ready for a sweet surprise!'
          : 'You completed the woodland quiz! Tap the big pink gift box below to unwrap your reward.'}
            </p>

            <${BigGiftBox} isOpening=${giftOpening} onClick=${handleOpenGift} />

            ${!giftOpening &&
        html`
              <${motion.button}
                whileHover=${{ scale: 1.05 }}
                whileTap=${{ scale: 0.96 }}
                onClick=${handleOpenGift}
                class="mt-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white font-bold text-lg shadow-lg shadow-pink-500/30 cursor-pointer"
              >
                🎁 Tap to Open Gift!
              </${motion.button}>
            `}
          </${motion.div}>
        </div>
      `;
    }

    const progressPct = ((currentIdx + 1) / total) * 100;

    return html`
      <div class="relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-pink-200/75 pt-20 sm:pt-24 pb-12 sm:pb-16 px-3.5 sm:px-4 flex flex-col items-center justify-center">
        <!-- Flying Birds across Quiz Sky -->
        <${motion.div}
          class="pointer-events-none absolute top-24 left-0 z-0 opacity-85"
          animate=${{ x: ['-12vw', '112vw'], y: [0, -20, 12, -8] }}
          transition=${{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <${FlyingBird} color="#f472b6" belly="#fce7f3" size=${46} wingSpeed=${0.4} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-24 right-0 z-0 opacity-85"
          animate=${{ x: ['12vw', '-112vw'], y: [0, 18, -14, 6] }}
          transition=${{ duration: 18, repeat: Infinity, ease: 'linear', delay: 2 }}
        >
          <${FlyingBird} color="#fbbf24" belly="#fef3c7" size=${42} flip=${true} wingSpeed=${0.38} />
        </${motion.div}>

        <!-- Blooming Corner Flowers -->
        <div class="pointer-events-none absolute bottom-8 left-[6%] z-0 hidden sm:block">
          <${BloomingFlower} petalColor="#f472b6" centerColor="#fde047" size=${46} />
        </div>
        <div class="pointer-events-none absolute top-24 right-[7%] z-0 hidden sm:block">
          <${BloomingFlower} petalColor="#fb7185" centerColor="#fef08a" size=${42} />
        </div>

        <!-- Ambient Butterflies -->
        <${motion.div}
          class="pointer-events-none absolute top-28 left-[10%] opacity-80 hidden sm:block"
          animate=${{ x: [0, 24, -10, 0], y: [0, -16, 8, 0] }}
          transition=${{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <${FlutterButterfly} color="#ec4899" accent="#fce7f3" size=${36} />
        </${motion.div}>

        <${motion.div}
          class="pointer-events-none absolute bottom-20 right-[10%] opacity-80 hidden sm:block"
          animate=${{ x: [0, -22, 12, 0], y: [0, -14, 6, 0] }}
          transition=${{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <${FlutterButterfly} color="#f472b6" accent="#fff1f2" size=${34} />
        </${motion.div}>

        <div class="max-w-2xl w-full relative z-10">
          <!-- Progress Bar -->
          <div class="mb-7">
            <div class="flex justify-between items-center text-xs font-semibold text-rose-800/80 mb-2 px-1">
              <span>Question ${currentIdx + 1} of ${total}</span>
              <span>Marks so far: ${marks} / ${total}</span>
            </div>
            <div class="h-3 bg-white/80 rounded-full overflow-hidden border border-pink-200 shadow-inner">
              <${motion.div}
                class="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400"
                initial=${false}
                animate=${{ width: `${progressPct}%` }}
                transition=${{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>

          <!-- Question Card -->
          <${AnimatePresence} mode="wait">
            <${motion.div}
              key=${question.id}
              initial=${{ opacity: 0, x: 40 }}
              animate=${{ opacity: 1, x: 0 }}
              exit=${{ opacity: 0, x: -40 }}
              transition=${{ duration: 0.32 }}
              class="glass-card rounded-3xl p-6 sm:p-9"
            >
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-rose-700 text-xs font-medium mb-4">
                <span>🌸</span>
                <span>${question.animalReaction}</span>
              </div>

              <h2 class="font-display text-2xl sm:text-3xl font-bold text-rose-950 leading-snug mb-6">
                ${question.question}
              </h2>

              <div class="space-y-3">
                ${question.options.map((opt, i) => {
      const isSelected = selectedOption === i;
      let btnStyle =
        'bg-white/90 hover:bg-white text-rose-950 border-pink-100 hover:border-pink-300 shadow-sm';
      if (isSelected) {
        btnStyle = opt.isCorrect
          ? 'bg-pink-500 text-white border-pink-500 shadow-lg shadow-pink-500/25'
          : 'bg-amber-400 text-rose-950 border-amber-400 shadow-lg';
      }

      return html`
                    <${motion.button}
                      key=${i}
                      whileHover=${{ scale: 1.015, x: 4 }}
                      whileTap=${{ scale: 0.985 }}
                      onClick=${() => handleSelect(opt, i)}
                      class="w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3.5 ${btnStyle}"
                    >
                      <div class="flex items-center gap-3.5">
                        <span class="text-2xl shrink-0">${opt.emoji}</span>
                        <span class="font-medium text-sm sm:text-base leading-snug">${opt.text}</span>
                      </div>
                      ${isSelected &&
        html`<span class="text-lg font-bold">${opt.isCorrect ? '✓' : '★'}</span>`}
                    </${motion.button}>
                  `;
    })}
              </div>
            </${motion.div}>
          </${AnimatePresence}>
        </div>
      </div>
    `;
  }

  window.QuizPage = QuizPage;
})();
