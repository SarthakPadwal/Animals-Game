(function () {
  const html = window.htm.bind(React.createElement);
  const { motion } = window.Motion;

  // Animated Flying Bird with flapping wings
  function FlyingBird({ color = '#38bdf8', belly = '#e0f2fe', size = 56, flip = false, wingSpeed = 0.45 }) {
    return html`
      <svg
        width=${size}
        height=${size * 0.75}
        viewBox="0 0 80 60"
        fill="none"
        style=${{ transform: flip ? 'scaleX(-1)' : 'none', overflow: 'visible' }}
      >
        <!-- Back wing -->
        <${motion.path}
          d="M36 26 C26 6, 14 10, 22 28 Z"
          fill=${color}
          opacity="0.75"
          animate=${{ rotate: [-18, 22, -18] }}
          transition=${{ duration: wingSpeed, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '36px 28px' }}
        />
        <!-- Tail -->
        <path d="M18 32 L4 24 L8 34 L3 39 L19 37 Z" fill=${color} />
        <!-- Body -->
        <ellipse cx="38" cy="34" rx="18" ry="12" fill=${color} />
        <path d="M26 36 C32 45, 48 45, 54 35 C46 39, 34 39, 26 36 Z" fill=${belly} />
        <!-- Head -->
        <circle cx="54" cy="25" r="9.5" fill=${color} />
        <!-- Eye -->
        <circle cx="57" cy="23.5" r="2" fill="#0f172a" />
        <circle cx="57.7" cy="22.8" r="0.7" fill="#ffffff" />
        <!-- Beak -->
        <path d="M63 24 L73 27 L63 30 Z" fill="#f59e0b" />
        <!-- Front wing -->
        <${motion.path}
          d="M38 30 C28 10, 10 14, 24 33 Z"
          fill=${belly}
          stroke=${color}
          strokeWidth="1.5"
          animate=${{ rotate: [-28, 30, -28] }}
          transition=${{ duration: wingSpeed, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '38px 32px' }}
        />
      </svg>
    `;
  }

  // Animated Fluttering Butterfly
  function FlutterButterfly({ color = '#f472b6', accent = '#fbcfe8', size = 40 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 60 60" fill="none" style=${{ overflow: 'visible' }}>
        <${motion.g}
          animate=${{ scaleX: [1, 0.35, 1] }}
          transition=${{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '30px 30px' }}
        >
          <path d="M30 28 C18 8, 4 14, 12 30 C6 42, 20 48, 30 34 Z" fill=${color} />
          <path d="M30 28 C42 8, 56 14, 48 30 C54 42, 40 48, 30 34 Z" fill=${color} />
          <circle cx="17" cy="23" r="3.5" fill=${accent} />
          <circle cx="43" cy="23" r="3.5" fill=${accent} />
        </${motion.g}>
        <rect x="28.5" y="18" width="3" height="22" rx="1.5" fill="#475569" />
        <path d="M29 19 Q24 12 21 14" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M31 19 Q36 12 39 14" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    `;
  }

  // Cute Fox SVG
  function CuteFox({ size = 110 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 120 120" fill="none" style=${{ overflow: 'visible' }}>
        <!-- Wagging Tail -->
        <${motion.g}
          animate=${{ rotate: [-6, 10, -6] }}
          transition=${{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '72px 92px' }}
        >
          <path d="M72 92 C98 88, 110 66, 98 56 C88 58, 82 72, 72 86 Z" fill="#ea580c" />
          <path d="M98 56 C106 60, 104 70, 95 72 C93 66, 94 60, 98 56 Z" fill="#fff7ed" />
        </${motion.g}>
        <!-- Body -->
        <ellipse cx="60" cy="86" rx="22" ry="20" fill="#f97316" />
        <ellipse cx="60" cy="89" rx="12" ry="15" fill="#fff7ed" />
        <!-- Ears -->
        <path d="M36 42 L30 16 L52 32 Z" fill="#ea580c" />
        <path d="M38 38 L34 22 L48 33 Z" fill="#fed7aa" />
        <path d="M84 42 L90 16 L68 32 Z" fill="#ea580c" />
        <path d="M82 38 L86 22 L72 33 Z" fill="#fed7aa" />
        <!-- Head -->
        <ellipse cx="60" cy="52" rx="26" ry="22" fill="#f97316" />
        <!-- Cheeks -->
        <path d="M35 54 C42 68, 54 73, 60 73 C52 60, 44 54, 35 54 Z" fill="#fff7ed" />
        <path d="M85 54 C78 68, 66 73, 60 73 C68 60, 76 54, 85 54 Z" fill="#fff7ed" />
        <!-- Eyes -->
        <${motion.g}
          animate=${{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition=${{ duration: 4, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
          style=${{ transformOrigin: '60px 49px' }}
        >
          <circle cx="48" cy="49" r="3.6" fill="#1e293b" />
          <circle cx="49" cy="48" r="1.2" fill="#ffffff" />
          <circle cx="72" cy="49" r="3.6" fill="#1e293b" />
          <circle cx="73" cy="48" r="1.2" fill="#ffffff" />
        </${motion.g}>
        <!-- Nose & Smile -->
        <circle cx="60" cy="59" r="3.5" fill="#1e293b" />
        <path d="M55 64 Q60 68 65 64" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <!-- Blush -->
        <ellipse cx="41" cy="56" rx="4" ry="2.2" fill="#fb7185" opacity="0.45" />
        <ellipse cx="79" cy="56" rx="4" ry="2.2" fill="#fb7185" opacity="0.45" />
        <!-- Paws -->
        <ellipse cx="48" cy="103" rx="6" ry="4" fill="#1e293b" />
        <ellipse cx="72" cy="103" rx="6" ry="4" fill="#1e293b" />
      </svg>
    `;
  }

  // Wise Owl SVG
  function WiseOwl({ size = 110 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 120 120" fill="none" style=${{ overflow: 'visible' }}>
        <!-- Branch -->
        <path d="M16 102 Q60 96 104 104" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <!-- Body -->
        <ellipse cx="60" cy="66" rx="28" ry="32" fill="#92400e" />
        <ellipse cx="60" cy="73" rx="18" ry="22" fill="#fef3c7" />
        <!-- Belly feathers -->
        <path d="M52 68 Q56 72 60 68 M60 68 Q64 72 68 68 M50 78 Q55 82 60 78 M60 78 Q65 82 70 78" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
        <!-- Ear tufts -->
        <path d="M36 42 L28 24 L46 34 Z" fill="#78350f" />
        <path d="M84 42 L92 24 L74 34 Z" fill="#78350f" />
        <!-- Wings -->
        <${motion.path}
          d="M32 54 C20 66, 22 86, 36 90 Z"
          fill="#78350f"
          animate=${{ rotate: [0, 6, 0] }}
          transition=${{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '34px 56px' }}
        />
        <${motion.path}
          d="M88 54 C100 66, 98 86, 84 90 Z"
          fill="#78350f"
          animate=${{ rotate: [0, -6, 0] }}
          transition=${{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '86px 56px' }}
        />
        <!-- Eye circles -->
        <circle cx="48" cy="48" r="11" fill="#fde68a" />
        <circle cx="72" cy="48" r="11" fill="#fde68a" />
        <${motion.g}
          animate=${{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition=${{ duration: 4.6, repeat: Infinity, times: [0, 0.47, 0.5, 0.53, 1] }}
          style=${{ transformOrigin: '60px 48px' }}
        >
          <circle cx="48" cy="48" r="5.5" fill="#1e293b" />
          <circle cx="49.5" cy="46.5" r="2" fill="#ffffff" />
          <circle cx="72" cy="48" r="5.5" fill="#1e293b" />
          <circle cx="73.5" cy="46.5" r="2" fill="#ffffff" />
        </${motion.g}>
        <!-- Beak -->
        <path d="M56 54 L64 54 L60 62 Z" fill="#f59e0b" />
        <!-- Feet -->
        <path d="M48 97 L45 103 M51 97 L51 103 M69 97 L69 103 M72 97 L75 103" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    `;
  }

  // Hopping Bunny SVG
  function HoppingBunny({ size = 110 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 120 120" fill="none" style=${{ overflow: 'visible' }}>
        <${motion.g}
          animate=${{ y: [0, -6, 0] }}
          transition=${{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <!-- Ears -->
          <ellipse cx="47" cy="28" rx="7" ry="20" transform="rotate(-8 47 28)" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <ellipse cx="47" cy="29" rx="3.5" ry="13" transform="rotate(-8 47 29)" fill="#fbcfe8" />
          <ellipse cx="73" cy="28" rx="7" ry="20" transform="rotate(8 73 28)" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <ellipse cx="73" cy="29" rx="3.5" ry="13" transform="rotate(8 73 29)" fill="#fbcfe8" />
          <!-- Body -->
          <ellipse cx="60" cy="86" rx="22" ry="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <!-- Tail -->
          <circle cx="82" cy="92" r="7" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <!-- Head -->
          <circle cx="60" cy="56" r="21" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <!-- Eyes -->
          <circle cx="51" cy="53" r="3.3" fill="#1e293b" />
          <circle cx="52" cy="52" r="1.1" fill="#ffffff" />
          <circle cx="69" cy="53" r="3.3" fill="#1e293b" />
          <circle cx="70" cy="52" r="1.1" fill="#ffffff" />
          <!-- Nose & Smile -->
          <ellipse cx="60" cy="60" rx="3" ry="2.2" fill="#f472b6" />
          <path d="M56 64 Q60 67 64 64" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <!-- Cheeks -->
          <ellipse cx="44" cy="60" rx="4" ry="2.4" fill="#fbcfe8" />
          <ellipse cx="76" cy="60" rx="4" ry="2.4" fill="#fbcfe8" />
          <!-- Feet -->
          <ellipse cx="48" cy="104" rx="7" ry="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
          <ellipse cx="70" cy="104" rx="7" ry="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
        </${motion.g}>
      </svg>
    `;
  }

  // Gentle Deer SVG
  function GentleDeer({ size = 110 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 120 120" fill="none" style=${{ overflow: 'visible' }}>
        <!-- Antlers / Crown -->
        <path d="M46 32 C42 20, 34 18, 32 14 M40 24 L34 26" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M74 32 C78 20, 86 18, 88 14 M80 24 L86 26" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
        <!-- Ears -->
        <ellipse cx="37" cy="40" rx="8" ry="4.5" transform="rotate(-24 37 40)" fill="#d97706" />
        <ellipse cx="83" cy="40" rx="8" ry="4.5" transform="rotate(24 83 40)" fill="#d97706" />
        <!-- Body -->
        <ellipse cx="60" cy="88" rx="20" ry="18" fill="#d97706" />
        <ellipse cx="60" cy="90" rx="11" ry="14" fill="#fef3c7" />
        <!-- Spots -->
        <circle cx="48" cy="84" r="2.2" fill="#fef3c7" opacity="0.85" />
        <circle cx="72" cy="86" r="2.2" fill="#fef3c7" opacity="0.85" />
        <!-- Head -->
        <ellipse cx="60" cy="52" rx="21" ry="20" fill="#d97706" />
        <ellipse cx="60" cy="60" rx="12" ry="9" fill="#fef3c7" />
        <!-- Eyes -->
        <circle cx="50" cy="48" r="3.4" fill="#1e293b" />
        <circle cx="51" cy="47" r="1.2" fill="#ffffff" />
        <circle cx="70" cy="48" r="3.4" fill="#1e293b" />
        <circle cx="71" cy="47" r="1.2" fill="#ffffff" />
        <!-- Nose & Smile -->
        <ellipse cx="60" cy="58" rx="3.8" ry="2.6" fill="#451a03" />
        <path d="M56 63 Q60 66 64 63" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <!-- Blush -->
        <ellipse cx="43" cy="55" rx="3.8" ry="2.2" fill="#fb7185" opacity="0.4" />
        <ellipse cx="77" cy="55" rx="3.8" ry="2.2" fill="#fb7185" opacity="0.4" />
      </svg>
    `;
  }

  // Critter switcher by id
  function CritterIllustration({ id, size = 110 }) {
    if (id === 'fox') return html`<${CuteFox} size=${size} />`;
    if (id === 'owl') return html`<${WiseOwl} size=${size} />`;
    if (id === 'bunny') return html`<${HoppingBunny} size=${size} />`;
    return html`<${GentleDeer} size=${size} />`;
  }

  // Interactive Multi-tier Birthday Cake with 5 clickable candles + Cake Cutting Animation
  function BirthdayCake({ litCandles, onToggleCandle, isCutting, isCut }) {
    const candleXs = [78, 104, 130, 156, 182];
    const candleColors = ['#f472b6', '#38bdf8', '#fbbf24', '#a78bfa', '#34d399'];

    return html`
      <svg viewBox="0 0 260 250" class="w-full max-w-[300px] mx-auto drop-shadow-2xl" style=${{ overflow: 'visible' }}>
        <!-- Plate -->
        <ellipse cx="130" cy="216" rx="112" ry="16" fill="#fff1f2" />
        <ellipse cx="130" cy="213" rx="102" ry="12" fill="#fce7f3" />

        <!-- Main Cake Body (slides slightly left when cut) -->
        <${motion.g}
          animate=${isCut ? { x: -10 } : { x: 0 }}
          transition=${{ duration: 0.7, type: 'spring' }}
        >
          <!-- Bottom Tier -->
          <rect x="44" y="148" width="172" height="62" rx="14" fill="#fbcfe8" />
          <path d="M44 164 Q65 178 86 164 Q108 178 130 164 Q152 178 174 164 Q195 178 216 164 L216 148 Q130 142 44 148 Z" fill="#fdf2f8" />
          <!-- Sprinkles bottom -->
          <circle cx="70" cy="186" r="3" fill="#f43f5e" />
          <circle cx="96" cy="195" r="3" fill="#ec4899" />
          <circle cx="130" cy="184" r="3" fill="#fbbf24" />
          <circle cx="164" cy="196" r="3" fill="#f472b6" />
          <circle cx="192" cy="185" r="3" fill="#a78bfa" />

          <!-- Top Tier -->
          <rect x="64" y="96" width="132" height="54" rx="12" fill="#fde68a" />
          <path d="M64 112 Q81 124 97 112 Q114 124 130 112 Q146 124 163 112 Q179 124 196 112 L196 96 Q130 90 64 96 Z" fill="#fffbeb" />
          <!-- Berries on top rim -->
          <circle cx="76" cy="96" r="6" fill="#f43f5e" />
          <circle cx="130" cy="94" r="6" fill="#f43f5e" />
          <circle cx="184" cy="96" r="6" fill="#f43f5e" />
        </${motion.g}>

        <!-- Cut Slice that slides out & forward when cake is cut! -->
        ${isCut &&
      html`
          <${motion.g}
            initial=${{ x: 0, y: 0, opacity: 0 }}
            animate=${{ x: 42, y: 18, opacity: 1 }}
            transition=${{ duration: 0.8, type: 'spring', stiffness: 120 }}
          >
            <!-- Slice triangle/wedge -->
            <path d="M130 150 L184 150 L184 205 L130 205 Z" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="1.5" />
            <path d="M130 150 L184 150 L184 162 L130 162 Z" fill="#fdf2f8" />
            <rect x="130" y="175" width="54" height="6" fill="#fb7185" opacity="0.6" />
            <circle cx="158" cy="147" r="5" fill="#f43f5e" />
          </${motion.g}>
        `}

        <!-- Animated Cake Knife Slicing Down -->
        ${isCutting &&
      html`
          <${motion.g}
            initial=${{ x: 35, y: -55, rotate: -28, opacity: 0 }}
            animate=${{ x: [35, 0, 0], y: [-55, 65, 115], rotate: [-28, -12, 0], opacity: [0, 1, 1] }}
            transition=${{ duration: 0.9, ease: 'easeInOut' }}
            style=${{ transformOrigin: '130px 90px' }}
          >
            <!-- Blade -->
            <path d="M127 50 L133 50 L135 125 L127 118 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
            <!-- Handle -->
            <rect x="125" y="20" width="10" height="32" rx="4" fill="#ec4899" />
          </${motion.g}>
        `}

        <!-- Candles -->
        ${candleXs.map((cx, i) => {
        const isLit = litCandles[i];
        return html`
            <g
              key=${i}
              onClick=${() => onToggleCandle && onToggleCandle(i)}
              style=${{ cursor: 'pointer' }}
            >
              <!-- Candle stick -->
              <rect x=${cx - 5} y="56" width="10" height="40" rx="3" fill=${candleColors[i]} />
              <line x1=${cx - 5} y1="68" x2=${cx + 5} y2="63" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
              <line x1=${cx - 5} y1="80" x2=${cx + 5} y2="75" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
              <!-- Wick -->
              <line x1=${cx} y1="56" x2=${cx} y2="48" stroke="#334155" strokeWidth="2" strokeLinecap="round" />

              ${isLit
            ? html`
                    <g>
                      <!-- Soft glow -->
                      <circle cx=${cx} cy="38" r="14" fill="#fbbf24" opacity="0.32" />
                      <!-- Outer flame -->
                      <path
                        class="candle-flame"
                        d="M${cx} 22 C${cx + 8} 33, ${cx + 7} 47, ${cx} 47 C${cx - 7} 47, ${cx - 8} 33, ${cx} 22 Z"
                        fill="#f59e0b"
                      />
                      <!-- Inner flame -->
                      <path
                        class="candle-flame"
                        d="M${cx} 30 C${cx + 4} 36, ${cx + 3.5} 45, ${cx} 45 C${cx - 3.5} 45, ${cx - 4} 36, ${cx} 30 Z"
                        fill="#fef08a"
                      />
                    </g>
                  `
            : html`
                    <!-- Rising smoke wisp after blown out -->
                    <path
                      class="smoke-wisp"
                      d="M${cx} 46 Q${cx - 5} 36 ${cx + 3} 28 Q${cx + 7} 22 ${cx - 2} 14"
                      stroke="#cbd5e1"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  `}
            </g>
          `;
      })}
      </svg>
    `;
  }

  // Animated Blooming Flower SVG
  function BloomingFlower({ petalColor = '#f472b6', centerColor = '#fbbf24', size = 48 }) {
    return html`
      <svg width=${size} height=${size} viewBox="0 0 64 64" fill="none" style=${{ overflow: 'visible' }}>
        <${motion.g}
          animate=${{ rotate: [0, 8, -8, 0], scale: [1, 1.06, 1] }}
          transition=${{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '32px 32px' }}
        >
          <ellipse cx="32" cy="14" rx="8" ry="12" fill=${petalColor} opacity="0.92" />
          <ellipse cx="32" cy="50" rx="8" ry="12" fill=${petalColor} opacity="0.92" />
          <ellipse cx="14" cy="32" rx="12" ry="8" fill=${petalColor} opacity="0.92" />
          <ellipse cx="50" cy="32" rx="12" ry="8" fill=${petalColor} opacity="0.92" />
          <ellipse cx="19" cy="19" rx="8" ry="11" transform="rotate(-45 19 19)" fill=${petalColor} opacity="0.82" />
          <ellipse cx="45" cy="19" rx="8" ry="11" transform="rotate(45 45 19)" fill=${petalColor} opacity="0.82" />
          <ellipse cx="19" cy="45" rx="8" ry="11" transform="rotate(45 19 45)" fill=${petalColor} opacity="0.82" />
          <ellipse cx="45" cy="45" rx="8" ry="11" transform="rotate(-45 45 45)" fill=${petalColor} opacity="0.82" />
          <circle cx="32" cy="32" r="8.5" fill=${centerColor} />
          <circle cx="30" cy="30" r="2.2" fill="#ffffff" opacity="0.7" />
        </${motion.g}>
      </svg>
    `;
  }

  // Animated Complete Flower with Stem & Leaves SVG
  function FlowerWithLeaves({ petalColor = '#f472b6', centerColor = '#fde047', leafColor = '#4ade80', size = 64, flip = false }) {
    return html`
      <svg
        width=${size}
        height=${size * 1.25}
        viewBox="0 0 80 100"
        fill="none"
        style=${{ transform: flip ? 'scaleX(-1)' : 'none', overflow: 'visible' }}
      >
        <${motion.g}
          animate=${{ rotate: [-3, 3, -3] }}
          transition=${{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style=${{ transformOrigin: '40px 95px' }}
        >
          <!-- Stem -->
          <path d="M40 94 Q38 66 40 36" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />

          <!-- Left Leaf with vein -->
          <path d="M39 74 C22 72, 12 60, 18 52 C28 52, 36 62, 39 74 Z" fill=${leafColor} />
          <path d="M38 72 Q26 63 20 55" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" />

          <!-- Right Leaf with vein -->
          <path d="M40 62 C56 58, 66 46, 60 38 C50 40, 43 50, 40 62 Z" fill=${leafColor} />
          <path d="M41 60 Q52 51 58 41" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" />

          <!-- Flower Petals -->
          <g transform="translate(8, 2)">
            <ellipse cx="32" cy="14" rx="7.5" ry="11.5" fill=${petalColor} opacity="0.95" />
            <ellipse cx="32" cy="48" rx="7.5" ry="11.5" fill=${petalColor} opacity="0.95" />
            <ellipse cx="15" cy="31" rx="11.5" ry="7.5" fill=${petalColor} opacity="0.95" />
            <ellipse cx="49" cy="31" rx="11.5" ry="7.5" fill=${petalColor} opacity="0.95" />
            <ellipse cx="20" cy="19" rx="7.5" ry="10.5" transform="rotate(-45 20 19)" fill=${petalColor} opacity="0.85" />
            <ellipse cx="44" cy="19" rx="7.5" ry="10.5" transform="rotate(45 44 19)" fill=${petalColor} opacity="0.85" />
            <ellipse cx="20" cy="43" rx="7.5" ry="10.5" transform="rotate(45 20 43)" fill=${petalColor} opacity="0.85" />
            <ellipse cx="44" cy="43" rx="7.5" ry="10.5" transform="rotate(-45 44 43)" fill=${petalColor} opacity="0.85" />
            <circle cx="32" cy="31" r="8" fill=${centerColor} />
            <circle cx="30" cy="29" r="2" fill="#ffffff" opacity="0.75" />
          </g>
        </${motion.g}>
      </svg>
    `;
  }

  window.SVGArt = {
    FlyingBird,
    FlutterButterfly,
    BloomingFlower,
    FlowerWithLeaves,
    CuteFox,
    WiseOwl,
    HoppingBunny,
    GentleDeer,
    CritterIllustration,
    BirthdayCake
  };
})();
