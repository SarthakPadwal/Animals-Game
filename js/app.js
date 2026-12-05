(function () {
  const { useState } = React;
  const html = window.htm.bind(React.createElement);
  const { motion, AnimatePresence } = window.Motion;

  const PAGES = [
    { id: 'landing', label: 'Meadow', icon: '🌸' },
    { id: 'quiz', label: 'Quiz', icon: '🌺' },
    { id: 'celebration', label: 'Surprise', icon: '🎁' }
  ];

  function App() {
    const [currentPage, setCurrentPage] = useState('landing');
    const [surpriseUnlocked, setSurpriseUnlocked] = useState(false);
    const [muted, setMuted] = useState(false);

    const navigate = (pageId) => {
      if (pageId === 'celebration' && !surpriseUnlocked) return;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentPage(pageId);
    };

    const toggleMute = () => {
      const next = window.SoundFX.toggleMute();
      setMuted(next);
    };

    return html`
      <div class="min-h-[100dvh] relative bg-pink-50 overflow-x-hidden">
        <!-- Floating Top Navigation Pill (Soft Baby-Pink Theme) -->
        <header class="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-4 flex justify-center pointer-events-none">
          <nav
            class="pointer-events-auto max-w-[calc(100vw-1.5rem)] flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full shadow-lg border bg-white/85 border-pink-200 text-rose-950 backdrop-blur-md"
          >
            ${PAGES.map((p) => {
      const active = currentPage === p.id;
      const locked = p.id === 'celebration' && !surpriseUnlocked;
      return html`
                <button
                  key=${p.id}
                  disabled=${locked}
                  onClick=${() => {
          window.SoundFX.pop();
          navigate(p.id);
        }}
                  title=${locked ? 'Complete the 5-question quiz & open your gift!' : p.label}
                  class="px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${active
          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow'
          : locked
            ? 'opacity-45 cursor-not-allowed'
            : 'hover:bg-pink-100/80 cursor-pointer'
        }"
                >
                  <span>${locked ? '🔒' : p.icon}</span>
                  <span class="hidden sm:inline">${p.label}</span>
                </button>
              `;
    })}

            <div class="w-px h-5 bg-pink-200 mx-1"></div>

            <button
              onClick=${toggleMute}
              title=${muted ? 'Unmute sounds' : 'Mute sounds'}
              class="px-2.5 py-1.5 rounded-full text-xs sm:text-sm hover:bg-pink-100/80 cursor-pointer transition"
            >
              ${muted ? '🔇' : '🔊'}
            </button>
          </nav>
        </header>

        <!-- Page Transitions -->
        <${AnimatePresence} mode="wait">
          <${motion.main}
            key=${currentPage}
            initial=${{ opacity: 0, y: 12 }}
            animate=${{ opacity: 1, y: 0 }}
            exit=${{ opacity: 0, y: -12 }}
            transition=${{ duration: 0.35 }}
          >
            ${currentPage === 'landing' &&
      html`<${window.LandingPage} onStart=${() => navigate('quiz')} />`}

            ${currentPage === 'quiz' &&
      html`<${window.QuizPage}
              onRedeemGift=${() => {
          setSurpriseUnlocked(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setCurrentPage('celebration');
        }}
            />`}

            ${currentPage === 'celebration' &&
      html`<${window.CelebrationPage} />`}
          </${motion.main}>
        </${AnimatePresence}>
      </div>
    `;
  }

  const rootEl = document.getElementById('root');
  if (ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(html`<${App} />`);
  } else {
    ReactDOM.render(html`<${App} />`, rootEl);
  }
})();
