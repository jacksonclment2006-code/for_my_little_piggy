import { motion } from 'framer-motion'

// Bespoke cute animated SVG scenes for all 10 Our Future dream cards.
export default function FutureIllustration({ type }) {
  switch (type) {
    case 'morning':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffb8d2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2e091e" />
            </linearGradient>
          </defs>
          <rect width="220" height="130" fill="url(#mSky)" />
          <motion.circle
            cx="166"
            cy="44"
            r="22"
            fill="#ffd9a8"
            opacity="0.9"
            animate={{ scale: [1, 1.09, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3.4, repeat: Infinity }}
          />
          <rect x="22" y="72" width="176" height="44" rx="14" fill="#6b1d42" />
          <rect x="28" y="64" width="60" height="22" rx="10" fill="#ffe6f0" />
          <rect x="132" y="64" width="60" height="22" rx="10" fill="#ffd1e3" />
          <circle cx="88" cy="64" r="13" fill="#ffcdb2" />
          <circle cx="114" cy="66" r="11" fill="#ffcdb2" />
          <path d="M22 86 Q110 66 198 86 L198 116 L22 116 Z" fill="#ff6fa8" opacity="0.88" />
          <motion.text
            x="102"
            y="42"
            fontSize="14"
            fill="#ffe0ec"
            animate={{ y: [42, 34, 42], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          >
            ♥
          </motion.text>
        </svg>
      )

    case 'kitchenHug':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#2c091c" />
          <rect x="20" y="92" width="180" height="38" rx="8" fill="#4f1533" />
          {/* Simmering pot */}
          <rect x="128" y="72" width="46" height="22" rx="6" fill="#f78fb3" />
          <rect x="122" y="68" width="58" height="6" rx="3" fill="#ffe0ec" />
          <motion.path
            d="M142 62 Q138 50 144 42 M154 62 Q160 49 154 40"
            stroke="#ffe8f1"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            animate={{ opacity: [0.25, 0.85, 0.25], y: [0, -5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          {/* Cute couple hugging */}
          <circle cx="80" cy="48" r="13" fill="#ffcdb2" />
          <circle cx="98" cy="54" r="11" fill="#ffcdb2" />
          <rect x="66" y="62" width="28" height="34" rx="11" fill="#ff3b7a" />
          <rect x="86" y="65" width="24" height="30" rx="10" fill="#ffb8d2" />
          <path d="M74 72 Q96 86 112 76" stroke="#ff3b7a" strokeWidth="7" strokeLinecap="round" fill="none" />
          <motion.text
            x="90"
            y="29"
            fontSize="16"
            fill="#ff6fa8"
            animate={{ scale: [0.9, 1.25, 0.9], y: [30, 22, 30] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            ♥
          </motion.text>
        </svg>
      )

    case 'cooking':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#240818" />
          <rect x="26" y="96" width="168" height="12" rx="6" fill="#ffd9a8" opacity="0.35" />
          <motion.g
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '110px 80px' }}
          >
            <ellipse cx="110" cy="84" rx="46" ry="12" fill="#e8588f" />
            <rect x="64" y="68" width="92" height="16" rx="8" fill="#ff8ab8" />
            <rect x="150" y="72" width="38" height="6" rx="3" fill="#ffd9a8" />
          </motion.g>
          <motion.circle cx="94" cy="54" r="5" fill="#ffd9a8" animate={{ y: [0, -10, 0] }} transition={{ duration: 1.9, repeat: Infinity }} />
          <motion.circle cx="114" cy="48" r="6" fill="#ff6fa8" animate={{ y: [0, -13, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }} />
          <motion.circle cx="132" cy="56" r="4" fill="#ffe0ec" animate={{ y: [0, -8, 0] }} transition={{ duration: 1.7, repeat: Infinity, delay: 0.6 }} />
          <text x="110" y="28" textAnchor="middle" fontSize="14" fill="#ffe0ec">✦ ♥ ✦</text>
        </svg>
      )

    case 'puppy':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#2a0a1e" />
          <ellipse cx="110" cy="108" rx="68" ry="10" fill="#000" opacity="0.3" />
          {/* Wagging tail */}
          <motion.path
            d="M142 84 Q162 72 164 58"
            stroke="#ffd9a8"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            animate={{ rotate: [-14, 16, -14] }}
            transition={{ duration: 0.55, repeat: Infinity }}
            style={{ transformOrigin: '142px 84px' }}
          />
          {/* Body */}
          <ellipse cx="114" cy="86" rx="32" ry="20" fill="#ffd9a8" />
          {/* Head */}
          <circle cx="88" cy="58" r="22" fill="#ffe5c4" />
          {/* Floppy ears */}
          <ellipse cx="67" cy="60" rx="8" ry="17" transform="rotate(14 67 60)" fill="#b86b4b" />
          <ellipse cx="109" cy="60" rx="8" ry="17" transform="rotate(-14 109 60)" fill="#b86b4b" />
          {/* Eyes & nose */}
          <circle cx="80" cy="55" r="3" fill="#2d0919" />
          <circle cx="96" cy="55" r="3" fill="#2d0919" />
          <ellipse cx="88" cy="63" rx="4.5" ry="3.2" fill="#2d0919" />
          <path d="M84 68 Q88 73 92 68" stroke="#ff4fa3" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Collar heart */}
          <path d="M74 75 Q88 81 102 75" stroke="#ff2e6d" strokeWidth="5" strokeLinecap="round" fill="none" />
          <text x="150" y="38" fontSize="14" fill="#ffb8d2">♥</text>
        </svg>
      )

    case 'home':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#210617" />
          <path d="M56 64 L110 24 L164 64 Z" fill="#ff3b7a" />
          <rect x="68" y="62" width="84" height="52" rx="6" fill="#4f1232" stroke="#ffb8d2" strokeWidth="2" />
          <motion.rect
            x="96"
            y="80"
            width="28"
            height="34"
            rx="14"
            fill="#ffd9a8"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          <rect x="76" y="72" width="14" height="14" rx="3" fill="#ffe6b8" opacity="0.88" />
          <rect x="130" y="72" width="14" height="14" rx="3" fill="#ffe6b8" opacity="0.88" />
          <motion.text x="104" y="22" fontSize="14" fill="#ffb8d2" animate={{ y: [22, 14, 22] }} transition={{ duration: 3, repeat: Infinity }}>
            ♥
          </motion.text>
        </svg>
      )

    case 'sunrise':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id="srSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#350c2b" />
              <stop offset="55%" stopColor="#ff6fa8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffd9a8" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="220" height="130" fill="url(#srSky)" />
          <motion.circle
            cx="110"
            cy="88"
            r="34"
            fill="#fff0cc"
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M0 90 Q60 72 110 88 Q165 72 220 92 L220 130 L0 130 Z" fill="#2b071b" />
          {/* Two silhouettes sitting close */}
          <circle cx="99" cy="76" r="6" fill="#18030f" />
          <circle cx="111" cy="79" r="5" fill="#18030f" />
          <path d="M89 96 Q105 80 121 96 Z" fill="#18030f" />
        </svg>
      )

    case 'travel':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#1d071b" />
          <circle cx="110" cy="78" r="46" fill="none" stroke="#ff9ec7" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.65" />
          <path d="M36 96 Q110 18 184 82" fill="none" stroke="#ffd9a8" strokeWidth="2" strokeDasharray="4 5" opacity="0.7" />
          <motion.g
            animate={{ x: [0, 14, 0], y: [0, -8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M98 52 L134 40 L118 62 L114 54 Z" fill="#ffe8f1" />
            <circle cx="136" cy="39" r="2.5" fill="#ff4fa3" />
          </motion.g>
          <circle cx="36" cy="96" r="5" fill="#ff4fa3" />
          <circle cx="184" cy="82" r="5" fill="#ffd9a8" />
          <text x="110" y="96" textAnchor="middle" fontSize="16" fill="#ff6fa8">♥</text>
        </svg>
      )

    case 'married':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#230413" />
          <motion.circle
            cx="94"
            cy="68"
            r="26"
            fill="none"
            stroke="#ffd9a8"
            strokeWidth="7"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
          <motion.circle
            cx="126"
            cy="68"
            r="26"
            fill="none"
            stroke="#ffb8d2"
            strokeWidth="7"
            animate={{ scale: [1.04, 1, 1.04] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
          <polygon points="126,26 136,38 126,48 116,38" fill="#fff6fa" />
          <motion.text x="110" y="20" textAnchor="middle" fontSize="14" fill="#ffe0ec" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.8, repeat: Infinity }}>
            ✦
          </motion.text>
        </svg>
      )

    case 'growingOld':
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#27091b" />
          <path d="M0 98 Q110 82 220 98 L220 130 L0 130 Z" fill="#4e1635" />
          {/* Two little hearts leaning into each other under golden moonlight */}
          <circle cx="174" cy="34" r="14" fill="#ffe9bd" opacity="0.86" />
          <circle cx="88" cy="58" r="13" fill="#e6dce2" />
          <circle cx="116" cy="60" r="12" fill="#f0e8ec" />
          <rect x="74" y="72" width="26" height="28" rx="10" fill="#9c295c" />
          <rect x="104" y="74" width="24" height="26" rx="10" fill="#ff7ab2" />
          <motion.text x="98" y="38" fontSize="16" fill="#ffd9a8" animate={{ scale: [0.95, 1.2, 0.95] }} transition={{ duration: 2.6, repeat: Infinity }}>
            ∞
          </motion.text>
        </svg>
      )

    default: // family
      return (
        <svg viewBox="0 0 220 130" width="100%" height="100%" aria-hidden="true">
          <rect width="220" height="130" fill="#26081a" />
          <path d="M0 100 Q110 84 220 100 L220 130 L0 130 Z" fill="#44112d" />
          <circle cx="76" cy="52" r="13" fill="#ffcdb2" />
          <rect x="63" y="66" width="26" height="34" rx="10" fill="#ff3b7a" />
          <circle cx="144" cy="56" r="12" fill="#ffcdb2" />
          <rect x="132" y="69" width="24" height="31" rx="10" fill="#ffb8d2" />
          <circle cx="110" cy="72" r="9" fill="#ffcdb2" />
          <rect x="101" y="82" width="18" height="20" rx="8" fill="#ffd9a8" />
          <motion.text x="104" y="32" fontSize="18" fill="#ff6fa8" animate={{ y: [32, 24, 32] }} transition={{ duration: 2.4, repeat: Infinity }}>
            ♥
          </motion.text>
        </svg>
      )
  }
}
