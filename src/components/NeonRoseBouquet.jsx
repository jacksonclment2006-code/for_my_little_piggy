import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flower2,
  RotateCcw,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react'
import {
  ROSE_CATEGORIES,
  ROSE_CATEGORY_STYLES,
  ROSE_MESSAGES,
} from '../data/content'

// Portrait phone-first canvas so the bouquet fills mobile screens huge & lush!
const BASE_W = 620
const BASE_H = 700
const CX = BASE_W / 2 // 310
const DOME_CY = 258
const BOW_Y = 486
const CODE_GLYPHS = ['0', '1', '♥', '<3', 'K', 'B', 'L', 'O', 'V', 'E', '21', '∞', '✦']

// Tight, lush florist dome of EXACTLY 39 tightly-clustered, overlapping roses.
// Rows ordered back-to-front (top crown behind -> front center blooms in front).
function buildTightBouquetLayout() {
  // Hand-arranged dome rows summing to exactly 39 roses (real round hand-tied silhouette)
  const rows = [
    // Back upper crown (5)
    { count: 5, y: 122, rx: 94, arcY: 16, r: 30, depth: 0, delay: 0.38 },
    // Upper wide dome (7)
    { count: 7, y: 164, rx: 146, arcY: 20, r: 32, depth: 1, delay: 0.32 },
    // Upper-mid widest crest (8)
    { count: 8, y: 214, rx: 176, arcY: 22, r: 33, depth: 2, delay: 0.24 },
    // Center lush belly (7)
    { count: 7, y: 266, rx: 160, arcY: 22, r: 34, depth: 3, delay: 0.14 },
    // Lower-front full curve (6)
    { count: 6, y: 316, rx: 128, arcY: 18, r: 32, depth: 4, delay: 0.28 },
    // Tight front bouquet lip nestled right above front V-wrap (4)
    { count: 4, y: 360, rx: 86, arcY: 12, r: 30, depth: 5, delay: 0.42 },
    // Two cozy side collar accent blooms tucking into the outer paper cheeks (2)
    { count: 2, y: 294, rx: 190, arcY: 0, r: 28, depth: 2, delay: 0.5 },
  ]

  const roses = []
  let idx = 0

  rows.forEach((row, rIdx) => {
    for (let i = 0; i < row.count; i++) {
      const t = row.count === 1 ? 0.5 : i / (row.count - 1)
      const centered = t * 2 - 1 // -1 .. +1
      const organicX = Math.sin(idx * 2.3 + rIdx) * 3.5
      const organicY = Math.cos(idx * 1.9 + rIdx) * 3

      const x = CX + centered * row.rx + organicX
      // Dome curve: center higher (smaller y), sides gently lower
      const y = row.y + centered * centered * row.arcY + organicY

      const msg = ROSE_MESSAGES[idx]
      const catColor = ROSE_CATEGORY_STYLES[msg.category]?.color || '#ff3b6b'

      // Cohesive classic red/crimson/neon-pink florist palette (NOT rainbow chaos)
      const palettes = [
        { dark: '#2b0010', mid: '#8f002b', bright: '#ff1744', rim: '#ff8ab8', hi: '#ffe0ec' },
        { dark: '#300018', mid: '#a30042', bright: '#ff2e73', rim: '#ffa1c7', hi: '#fff0f6' },
        { dark: '#26000c', mid: '#7d0020', bright: '#e60039', rim: '#ff7096', hi: '#ffd6e2' },
        { dark: '#34001c', mid: '#b01250', bright: '#ff428e', rim: '#ffb3d2', hi: '#fff2f7' },
      ]
      // Center focal rose slightly richer neon ruby
      const pal =
        rIdx === 3 && i === 3
          ? { dark: '#28000e', mid: '#ad002f', bright: '#ff1448', rim: '#ff96c2', hi: '#fff5f8' }
          : palettes[(idx + rIdx) % palettes.length]

      roses.push({
        id: msg.id,
        index: idx,
        x,
        y,
        r: row.r + (rIdx === 3 && i === 3 ? 6 : (idx % 3 === 0 ? 2 : -1)),
        depth: row.depth,
        isHero: rIdx === 3 && i === 3,
        delay: row.delay + Math.abs(centered) * 0.24,
        rotSeed: ((idx * 1.6180339) % 1) * Math.PI * 2,
        phase: idx * 0.65,
        palette: pal,
        catColor,
        glyphOffset: idx * 3,
        // Gentle stem anchor hidden underneath front wrap going down to the bunched waist
        stemEndX: CX + centered * 18,
      })
      idx += 1
    }
  })

  // Lush tucked eucalyptus & rose leaves hugging the dome edge directly (zero floating leaves!)
  const foliage = []
  for (let i = 0; i < 28; i++) {
    const t = i / 27
    const angle = Math.PI * (0.98 + t * 1.04) // sweeping arc from left collar over top to right collar
    const dist = 198 + (i % 3) * 14
    const fx = CX + Math.cos(angle) * dist * 1.04
    const fy = DOME_CY + 28 + Math.sin(angle) * dist * 0.86
    foliage.push({
      x: fx,
      y: fy,
      angle: angle + (i % 2 === 0 ? 0.14 : -0.14),
      len: 30 + (i % 4) * 7,
      w: 11 + (i % 3) * 3,
      color: i % 2 === 0 ? '#114d43' : '#0f3f3a',
      edge: i % 3 === 0 ? '#2dd4bf' : '#34d399',
      delay: 0.12 + (i % 5) * 0.06,
    })
  }

  // Delicate baby's breath clusters nestled right into bouquet crevices
  const babysBreath = Array.from({ length: 46 }, (_, i) => {
    const rAngle = (i * 2.39996) // golden angle spiral tightly hugging outer crest
    const rad = i < 22 ? 155 + (i % 4) * 14 : 65 + (i % 6) * 20
    return {
      x: CX + Math.cos(rAngle) * rad * 1.08,
      y: DOME_CY - 8 + Math.sin(rAngle) * rad * 0.82,
      size: 1.8 + (i % 3) * 1.1,
      phase: i * 0.5,
      color: i % 3 === 0 ? '#fff5fa' : '#ffd1e6',
    }
  })

  // Ambient floating stardust & tiny code characters gently rising
  const ambient = Array.from({ length: 44 }, (_, i) => {
    const s1 = ((i * 9301 + 49297) % 233280) / 233280
    const s2 = ((i * 4231 + 19301) % 233280) / 233280
    const s3 = ((i * 7193 + 31337) % 233280) / 233280
    return {
      x: 24 + s1 * (BASE_W - 48),
      y: s2 * (BASE_H - 20),
      size: 0.9 + s3 * 2,
      speed: 0.25 + s3 * 0.5,
      phase: s1 * Math.PI * 2,
      glyph: i % 3 === 0 ? CODE_GLYPHS[i % CODE_GLYPHS.length] : null,
      color: i % 2 === 0 ? '#ff6fa8' : '#ffd1e6',
    }
  })

  return { roses, foliage, babysBreath, ambient }
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function easeOutBack(t) {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

// Draw a sculpted realistic-style glowing neon velvet rose using cupped Bezier petals.
function drawVolumetricRose(ctx, rose, bloom, time, isSelected, isHovered, isDimmed, isRead, reduced) {
  const b = clamp01(bloom)
  if (b <= 0.01) return

  const popScale = easeOutBack(b)
  const r = rose.r * popScale * (isSelected ? 1.18 : isHovered ? 1.09 : 1)
  const swayX = reduced ? 0 : Math.sin(time * 1.1 + rose.phase) * 1.2
  const swayY = reduced ? 0 : Math.cos(time * 0.9 + rose.phase) * 0.8
  const alpha = isDimmed ? 0.22 : 1
  const pal = rose.palette

  ctx.save()
  ctx.translate(rose.x + swayX, rose.y + swayY)
  ctx.globalAlpha = alpha

  // 1. Soft neon back-halo (glowing flower vibe)
  const glowR = r * (isSelected ? 1.95 : 1.48)
  const aura = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, glowR)
  aura.addColorStop(0, isSelected ? 'rgba(255, 224, 236, 0.72)' : `${pal.bright}66`)
  aura.addColorStop(0.55, `${pal.bright}22`)
  aura.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = aura
  ctx.beginPath()
  ctx.arc(0, 0, glowR, 0, Math.PI * 2)
  ctx.fill()

  // 2. Deep velvet backing shadow so overlapping neighboring roses separate crisply
  ctx.fillStyle = pal.dark
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.rotate(rose.rotSeed + (reduced ? 0 : Math.sin(time * 0.4 + rose.phase) * 0.05))

  // 3. Outer 6 lush cupped velvet petals
  const drawPetalRing = (count, radius, widthFactor, rotOffset, fillInner, fillOuter, edgeColor, lw) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + rotOffset
      ctx.save()
      ctx.rotate(a)
      const grad = ctx.createRadialGradient(0, -radius * 0.3, radius * 0.08, 0, -radius * 0.55, radius * 0.9)
      grad.addColorStop(0, fillInner)
      grad.addColorStop(0.75, fillOuter)
      grad.addColorStop(1, edgeColor)

      const w = radius * widthFactor
      const h = radius
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.bezierCurveTo(-w * 1.15, -h * 0.25, -w * 1.08, -h * 0.98, 0, -h * 1.03)
      ctx.bezierCurveTo(w * 1.08, -h * 0.98, w * 1.15, -h * 0.25, 0, 0)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()
      ctx.strokeStyle = edgeColor
      ctx.lineWidth = lw
      ctx.stroke()
      ctx.restore()
    }
  }

  drawPetalRing(6, r * 1.02, 0.58, 0.0, pal.dark, pal.mid, pal.rim, 1.15)
  drawPetalRing(5, r * 0.78, 0.54, 0.34, '#360013', pal.bright, pal.hi, 1.05)
  drawPetalRing(5, r * 0.52, 0.5, 0.68, pal.dark, pal.bright, pal.hi, 0.95)
  drawPetalRing(4, r * 0.32, 0.46, 0.95, '#2b0010', pal.rim, '#ffffff', 0.85)

  // 4. Delicate luminous Fibonacci spiral heart center
  ctx.beginPath()
  for (let s = 0; s <= 26; s++) {
    const theta = s * 0.48
    const sr = (s / 26) * r * 0.24
    const sx = Math.cos(theta) * sr
    const sy = Math.sin(theta) * sr
    if (s === 0) ctx.moveTo(sx, sy)
    else ctx.lineTo(sx, sy)
  }
  ctx.strokeStyle = '#fff5f9'
  ctx.lineWidth = 1.25
  ctx.stroke()

  ctx.restore()

  // 5. Crisp glowing code glyphs gently etched around the rose petals!
  const glyphCount = rose.isHero ? 9 : 4
  ctx.font = `700 ${rose.isHero ? 9.5 : 7.5}px "JetBrains Mono", monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let g = 0; g < glyphCount; g++) {
    const angle = (Math.PI * 2 * g) / glyphCount + (reduced ? 0 : time * 0.28) + rose.phase
    const orbit = r * (g % 2 === 0 ? 0.78 : 0.46)
    const gx = Math.cos(angle) * orbit
    const gy = Math.sin(angle) * orbit
    const glyph = CODE_GLYPHS[(g + rose.glyphOffset) % CODE_GLYPHS.length]
    const shimmer = 0.46 + 0.48 * Math.sin(time * 2.4 + g * 1.4 + rose.phase)
    ctx.globalAlpha = shimmer * alpha * (isSelected ? 1 : 0.76)
    ctx.fillStyle = g % 2 === 0 ? '#fff6fa' : pal.rim
    ctx.fillText(glyph, gx, gy)
  }

  // 6. Subtle golden pearl center marker when already discovered/read
  if (isRead) {
    ctx.globalAlpha = alpha
    ctx.fillStyle = '#ffd9a8'
    ctx.beginPath()
    ctx.arc(0, 0, 2.7, 0, Math.PI * 2)
    ctx.fill()
  }

  // 7. Selection / Hover glowing target ring
  if (isSelected || isHovered) {
    ctx.globalAlpha = 1
    const pulse = 1 + (reduced ? 0 : Math.sin(time * 5.2) * 0.06)
    ctx.strokeStyle = isSelected ? '#fff5f9' : '#ffb8d2'
    ctx.lineWidth = isSelected ? 2.4 : 1.5
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.arc(0, 0, r * 1.18 * pulse, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.font = '700 11px "JetBrains Mono", monospace'
    ctx.fillStyle = '#fff'
    ctx.fillText(`#${rose.id}`, 0, -r - 11)
  }

  ctx.restore()
}

// Luxury layered back florist wrapping collar behind the roses
function drawBackWrapCollar(ctx, progress) {
  const p = easeOutCubic(progress)
  if (p <= 0.02) return

  ctx.save()
  ctx.globalAlpha = p

  // Outer left flared luxury sheet
  const leftGrad = ctx.createLinearGradient(58, 120, CX, 470)
  leftGrad.addColorStop(0, '#4a0c2a')
  leftGrad.addColorStop(0.5, '#260616')
  leftGrad.addColorStop(1, '#14030c')
  ctx.fillStyle = leftGrad
  ctx.beginPath()
  ctx.moveTo(CX, 495)
  ctx.lineTo(54, 198)
  ctx.quadraticCurveTo(106, 86, 224, 94)
  ctx.lineTo(CX, 240)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 130, 182, 0.58)'
  ctx.lineWidth = 2
  ctx.stroke()

  // Outer right flared luxury sheet
  const rightGrad = ctx.createLinearGradient(562, 120, CX, 470)
  rightGrad.addColorStop(0, '#4a0c2a')
  rightGrad.addColorStop(0.5, '#260616')
  rightGrad.addColorStop(1, '#14030c')
  ctx.fillStyle = rightGrad
  ctx.beginPath()
  ctx.moveTo(CX, 495)
  ctx.lineTo(566, 198)
  ctx.quadraticCurveTo(514, 86, 396, 94)
  ctx.lineTo(CX, 240)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 130, 182, 0.58)'
  ctx.lineWidth = 2
  ctx.stroke()

  // High center scalloped crown backing sheet
  const crownGrad = ctx.createLinearGradient(CX, 48, CX, 380)
  crownGrad.addColorStop(0, '#591134')
  crownGrad.addColorStop(0.45, '#2b0719')
  crownGrad.addColorStop(1, '#14030c')
  ctx.fillStyle = crownGrad
  ctx.beginPath()
  ctx.moveTo(148, 286)
  ctx.quadraticCurveTo(164, 72, CX, 56)
  ctx.quadraticCurveTo(456, 72, 472, 286)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 184, 210, 0.45)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  // Delicate blush-pink inner pleated tissue liner peeking out right behind the roses!
  ctx.fillStyle = 'rgba(255, 178, 210, 0.22)'
  ctx.beginPath()
  ctx.moveTo(92, 250)
  ctx.quadraticCurveTo(140, 88, 250, 84)
  ctx.quadraticCurveTo(CX, 64, 370, 84)
  ctx.quadraticCurveTo(480, 88, 528, 250)
  ctx.lineTo(CX, 380)
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}

// Sculpted front pleated V-wrap + real bunched stems + 3D satin neon ribbon bow
function drawFrontWrapAndBow(ctx, progress, time, reduced) {
  const p = easeOutCubic(progress)
  if (p <= 0.02) return

  ctx.save()
  ctx.globalAlpha = p

  // 1. Bunched green florist stems tucked tightly below the bow
  for (let i = -5; i <= 5; i++) {
    const sx = CX + i * 4.4
    const ex = CX + i * 7.2
    ctx.beginPath()
    ctx.moveTo(sx, BOW_Y - 10)
    ctx.lineTo(ex, 616 + Math.abs(i) * 2)
    ctx.strokeStyle = i % 2 === 0 ? '#1f7a62' : '#165a49'
    ctx.lineWidth = 4.2
    ctx.lineCap = 'round'
    ctx.stroke()
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.28)'
    ctx.lineWidth = 1.2
    ctx.stroke()
  }

  // 2. Lower pleated wrapper tail flared nicely below the bow knot
  const tailGrad = ctx.createLinearGradient(CX, BOW_Y, CX, 634)
  tailGrad.addColorStop(0, '#1e0513')
  tailGrad.addColorStop(0.6, '#36081e')
  tailGrad.addColorStop(1, '#19030e')
  ctx.fillStyle = tailGrad
  ctx.beginPath()
  ctx.moveTo(CX - 28, BOW_Y)
  ctx.lineTo(CX - 94, 622)
  ctx.quadraticCurveTo(CX, 646, CX + 94, 622)
  ctx.lineTo(CX + 28, BOW_Y)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 130, 182, 0.5)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  // 3. Left crisp overlapping front wrap fold cradling the bouquet belly
  const fLeft = ctx.createLinearGradient(96, 300, CX + 20, BOW_Y)
  fLeft.addColorStop(0, '#440b26')
  fLeft.addColorStop(0.55, '#240515')
  fLeft.addColorStop(1, '#12020a')
  ctx.fillStyle = fLeft
  ctx.beginPath()
  ctx.moveTo(86, 294)
  ctx.quadraticCurveTo(188, 376, CX + 18, 434)
  ctx.lineTo(CX + 16, BOW_Y + 6)
  ctx.lineTo(CX - 34, BOW_Y + 4)
  ctx.quadraticCurveTo(124, 412, 86, 294)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 148, 194, 0.72)'
  ctx.lineWidth = 2
  ctx.stroke()

  // 4. Right crisp overlapping front wrap fold creating a luxury diagonal V
  const fRight = ctx.createLinearGradient(524, 300, CX - 10, BOW_Y)
  fRight.addColorStop(0, '#520e2e')
  fRight.addColorStop(0.52, '#2a0618')
  fRight.addColorStop(1, '#14030c')
  ctx.fillStyle = fRight
  ctx.beginPath()
  ctx.moveTo(534, 294)
  ctx.quadraticCurveTo(432, 376, CX - 12, 434)
  ctx.lineTo(CX - 22, BOW_Y + 6)
  ctx.lineTo(CX + 34, BOW_Y + 4)
  ctx.quadraticCurveTo(496, 412, 534, 294)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 168, 206, 0.78)'
  ctx.lineWidth = 2.1
  ctx.stroke()

  // Subtle gold-pink inner fold sheen lines
  ctx.strokeStyle = 'rgba(255, 217, 168, 0.36)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(148, 336)
  ctx.quadraticCurveTo(222, 398, CX - 14, BOW_Y - 12)
  ctx.moveTo(472, 336)
  ctx.quadraticCurveTo(398, 398, CX + 14, BOW_Y - 12)
  ctx.stroke()

  // 5. Lush 3D satin neon ribbon cinched waist band + bow!
  const bowGlow = ctx.createRadialGradient(CX, BOW_Y, 6, CX, BOW_Y, 96)
  bowGlow.addColorStop(0, 'rgba(255, 46, 109, 0.58)')
  bowGlow.addColorStop(1, 'rgba(255, 46, 109, 0)')
  ctx.fillStyle = bowGlow
  ctx.beginPath()
  ctx.arc(CX, BOW_Y, 96, 0, Math.PI * 2)
  ctx.fill()

  const ribbonGrad = ctx.createLinearGradient(CX - 90, BOW_Y - 24, CX + 90, BOW_Y + 24)
  ribbonGrad.addColorStop(0, '#c40c48')
  ribbonGrad.addColorStop(0.32, '#ff4d94')
  ribbonGrad.addColorStop(0.5, '#ff9ec7')
  ribbonGrad.addColorStop(0.68, '#ff2e6d')
  ribbonGrad.addColorStop(1, '#a8093d')

  // Flowing ribbon tails with notched ends
  const tailWave = reduced ? 0 : Math.sin(time * 1.4) * 4
  ctx.fillStyle = ribbonGrad
  ctx.strokeStyle = '#ffd1e6'
  ctx.lineWidth = 1.2

  // Left tail
  ctx.beginPath()
  ctx.moveTo(CX - 10, BOW_Y + 8)
  ctx.bezierCurveTo(CX - 46, BOW_Y + 46, CX - 72, BOW_Y + 96, CX - 86 + tailWave, BOW_Y + 132)
  ctx.lineTo(CX - 66 + tailWave, BOW_Y + 118)
  ctx.lineTo(CX - 54 + tailWave, BOW_Y + 136)
  ctx.bezierCurveTo(CX - 34, BOW_Y + 88, CX - 18, BOW_Y + 44, CX + 2, BOW_Y + 14)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Right tail
  ctx.beginPath()
  ctx.moveTo(CX + 10, BOW_Y + 8)
  ctx.bezierCurveTo(CX + 46, BOW_Y + 46, CX + 72, BOW_Y + 96, CX + 86 - tailWave, BOW_Y + 132)
  ctx.lineTo(CX + 66 - tailWave, BOW_Y + 118)
  ctx.lineTo(CX + 54 - tailWave, BOW_Y + 136)
  ctx.bezierCurveTo(CX + 34, BOW_Y + 88, CX + 18, BOW_Y + 44, CX - 2, BOW_Y + 14)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Cinched waist strap
  ctx.fillStyle = ribbonGrad
  ctx.beginPath()
  ctx.roundRect(CX - 38, BOW_Y - 12, 76, 22, 10)
  ctx.fill()
  ctx.stroke()

  // Sculpted Left bow loop
  ctx.fillStyle = ribbonGrad
  ctx.beginPath()
  ctx.moveTo(CX - 8, BOW_Y - 2)
  ctx.bezierCurveTo(CX - 74, BOW_Y - 62, CX - 116, BOW_Y - 10, CX - 82, BOW_Y + 26)
  ctx.bezierCurveTo(CX - 54, BOW_Y + 48, CX - 22, BOW_Y + 20, CX - 6, BOW_Y + 8)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Sculpted Right bow loop
  ctx.beginPath()
  ctx.moveTo(CX + 8, BOW_Y - 2)
  ctx.bezierCurveTo(CX + 74, BOW_Y - 62, CX + 116, BOW_Y - 10, CX + 82, BOW_Y + 26)
  ctx.bezierCurveTo(CX + 54, BOW_Y + 48, CX + 22, BOW_Y + 20, CX + 6, BOW_Y + 8)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Center knotted satin pearl
  ctx.fillStyle = '#ff6fa8'
  ctx.beginPath()
  ctx.ellipse(CX, BOW_Y, 17, 15, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#fff0f6'
  ctx.lineWidth = 1.6
  ctx.stroke()

  ctx.restore()
}

export default function NeonRoseBouquet({
  initialBloomedIds = [],
  onRoseDiscovered,
  onContinue,
}) {
  const canvasRef = useRef(null)
  const layout = useMemo(() => buildTightBouquetLayout(), [])

  const [bloomedIds, setBloomedIds] = useState(() => new Set(initialBloomedIds))
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedRoseId, setSelectedRoseId] = useState(null)
  const [hoveredRoseId, setHoveredRoseId] = useState(null)
  const [bloomCycle, setBloomCycle] = useState(0)

  const bloomStartRef = useRef(null)
  const burstsRef = useRef([])
  const selectedRef = useRef(null)
  const hoveredRef = useRef(null)
  const bloomedRef = useRef(new Set(initialBloomedIds))
  const filterRef = useRef('All')
  const viewTransformRef = useRef({ scale: 1, offsetX: 0, offsetY: 0 })

  useEffect(() => {
    selectedRef.current = selectedRoseId
  }, [selectedRoseId])

  useEffect(() => {
    hoveredRef.current = hoveredRoseId
  }, [hoveredRoseId])

  useEffect(() => {
    bloomedRef.current = bloomedIds
  }, [bloomedIds])

  useEffect(() => {
    filterRef.current = activeCategory
  }, [activeCategory])

  const filteredRoses = useMemo(() => {
    if (activeCategory === 'All') return ROSE_MESSAGES
    return ROSE_MESSAGES.filter((r) => r.category === activeCategory)
  }, [activeCategory])

  const selectedRose = useMemo(
    () => ROSE_MESSAGES.find((r) => r.id === selectedRoseId) || null,
    [selectedRoseId],
  )

  const spawnRoseBurst = useCallback(
    (roseId) => {
      const node = layout.roses.find((r) => r.id === roseId)
      if (!node) return
      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.25
        const speed = 1.2 + Math.random() * 2.8
        burstsRef.current.push({
          x: node.x,
          y: node.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          alpha: 1,
          decay: 0.02 + Math.random() * 0.016,
          glyph: CODE_GLYPHS[i % CODE_GLYPHS.length],
          color: i % 2 === 0 ? '#ff6fa8' : '#ffe8f1',
        })
      }
    },
    [layout.roses],
  )

  const openRose = useCallback(
    (roseId) => {
      setSelectedRoseId(roseId)
      spawnRoseBurst(roseId)
      setBloomedIds((prev) => {
        if (prev.has(roseId)) return prev
        const next = new Set(prev)
        next.add(roseId)
        onRoseDiscovered?.(roseId)
        return next
      })
    },
    [onRoseDiscovered, spawnRoseBurst],
  )

  const pickSurpriseRose = () => {
    const unread = ROSE_MESSAGES.filter((r) => !bloomedIds.has(r.id))
    const pool = unread.length > 0 ? unread : ROSE_MESSAGES
    const pick = pool[Math.floor(Math.random() * pool.length)]
    openRose(pick.id)
  }

  const stepRose = (delta) => {
    if (!selectedRoseId) {
      openRose(ROSE_MESSAGES[0].id)
      return
    }
    const idx = ROSE_MESSAGES.findIndex((r) => r.id === selectedRoseId)
    const nextIdx = (idx + delta + ROSE_MESSAGES.length) % ROSE_MESSAGES.length
    openRose(ROSE_MESSAGES[nextIdx].id)
  }

  const replayBloom = () => {
    bloomStartRef.current = null
    setBloomCycle((c) => c + 1)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = null
    let cssW = 400
    let cssH = 460

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      cssW = Math.max(1, rect.width)
      cssH = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(cssW * dpr)
      canvas.height = Math.round(cssH * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const scale = Math.min(cssW / (BASE_W * 0.96), cssH / (BASE_H * 0.96))
      const offsetX = (cssW - BASE_W * scale) / 2
      const offsetY = (cssH - BASE_H * scale) / 2
      viewTransformRef.current = { scale, offsetX, offsetY }
    }

    resize()
    window.addEventListener('resize', resize)

    // Pre-sorted back-to-front so overlapping roses nestle naturally like a real bouquet
    const drawOrder = [...layout.roses].sort((a, b) => a.depth - b.depth || a.y - b.y)

    const render = (now) => {
      rafId = window.requestAnimationFrame(render)
      if (bloomStartRef.current === null) bloomStartRef.current = now

      const elapsed = prefersReduced ? 6 : (now - bloomStartRef.current) / 1000
      const time = now / 1000

      ctx.clearRect(0, 0, cssW, cssH)

      const { scale, offsetX, offsetY } = viewTransformRef.current
      ctx.save()
      ctx.translate(offsetX, offsetY)
      ctx.scale(scale, scale)

      // 1. Soft crimson atmospheric aura directly behind the bouquet
      const aura = ctx.createRadialGradient(CX, DOME_CY + 10, 40, CX, DOME_CY + 20, 315)
      aura.addColorStop(0, 'rgba(255, 24, 78, 0.34)')
      aura.addColorStop(0.52, 'rgba(255, 64, 140, 0.12)')
      aura.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, BASE_W, BASE_H)

      // 2. Gentle drifting background code-dust stars
      layout.ambient.forEach((s) => {
        const yOff = prefersReduced ? 0 : (time * 16 * s.speed + s.phase * 30) % BASE_H
        const sy = (s.y - yOff + BASE_H) % BASE_H
        const tw = 0.25 + 0.6 * Math.abs(Math.sin(time * 1.5 + s.phase))
        ctx.globalAlpha = tw * 0.6
        ctx.fillStyle = s.color
        if (s.glyph) {
          ctx.font = '600 9px "JetBrains Mono", monospace'
          ctx.fillText(s.glyph, s.x, sy)
        } else {
          ctx.beginPath()
          ctx.arc(s.x, sy, s.size, 0, Math.PI * 2)
          ctx.fill()
        }
      })
      ctx.globalAlpha = 1

      // 3. Back luxury flared florist wrapping collar
      drawBackWrapCollar(ctx, clamp01(elapsed / 0.85))

      // 4. Tucked emerald foliage leaves right along bouquet rim
      layout.foliage.forEach((lf) => {
        const lp = clamp01((elapsed - lf.delay) / 0.75)
        if (lp <= 0.02) return
        const e = easeOutCubic(lp)
        ctx.save()
        ctx.translate(lf.x, lf.y)
        ctx.rotate(lf.angle + (prefersReduced ? 0 : Math.sin(time * 0.9 + lf.x) * 0.03))
        ctx.globalAlpha = 0.92 * e
        const len = lf.len * e
        ctx.fillStyle = lf.color
        ctx.strokeStyle = lf.edge
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.quadraticCurveTo(len * 0.45, -lf.w, len, 0)
        ctx.quadraticCurveTo(len * 0.45, lf.w, 0, 0)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.restore()
      })

      // 5. Lush deep crimson under-dome filler so zero empty holes appear between roses
      const domeP = easeOutCubic(clamp01((elapsed - 0.1) / 0.7))
      if (domeP > 0.02) {
        const domeGrad = ctx.createRadialGradient(CX, DOME_CY, 30, CX, DOME_CY + 20, 210 * domeP)
        domeGrad.addColorStop(0, '#5a0020')
        domeGrad.addColorStop(0.75, '#2b0010')
        domeGrad.addColorStop(1, 'rgba(20, 0, 8, 0)')
        ctx.fillStyle = domeGrad
        ctx.beginPath()
        ctx.ellipse(CX, DOME_CY + 8, 204 * domeP, 162 * domeP, 0, 0, Math.PI * 2)
        ctx.fill()
      }

      // 6. All 39 tightly-clustered volumetric neon coded roses (back-to-front, selected on top)
      drawOrder.forEach((rose) => {
        if (rose.id === selectedRef.current) return
        const msg = ROSE_MESSAGES[rose.index]
        const roseBloom = clamp01((elapsed - rose.delay - 0.15) / 1.05)
        const isHovered = rose.id === hoveredRef.current
        const isDimmed = filterRef.current !== 'All' && msg.category !== filterRef.current
        const isRead = bloomedRef.current.has(rose.id)
        drawVolumetricRose(ctx, rose, roseBloom, time, false, isHovered, isDimmed, isRead, prefersReduced)
      })

      // Render selected rose last on top so its glowing ring & petals shine clearly
      if (selectedRef.current !== null) {
        const sel = layout.roses.find((r) => r.id === selectedRef.current)
        if (sel) {
          drawVolumetricRose(ctx, sel, 1, time, true, false, false, true, prefersReduced)
        }
      }

      // 7. Delicate twinkling baby's breath sparkles nestled over crevices
      if (elapsed > 0.65) {
        const bbAlpha = clamp01((elapsed - 0.65) / 0.6)
        layout.babysBreath.forEach((b) => {
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(time * 2.1 + b.phase))
          ctx.globalAlpha = tw * bbAlpha * 0.85
          ctx.fillStyle = b.color
          ctx.beginPath()
          ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
      }

      // 8. Front luxury pleated V-wrap + gathered green stems + 3D satin neon ribbon bow
      drawFrontWrapAndBow(ctx, clamp01((elapsed - 0.05) / 0.85), time, prefersReduced)

      // 9. Code-petal burst particles on rose tap
      const nextBursts = []
      ctx.font = '700 12px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const b of burstsRef.current) {
        b.x += b.vx
        b.y += b.vy
        b.vy += 0.045
        b.alpha -= b.decay
        if (b.alpha <= 0.02) continue
        ctx.globalAlpha = b.alpha
        ctx.fillStyle = b.color
        ctx.fillText(b.glyph, b.x, b.y)
        nextBursts.push(b)
      }
      burstsRef.current = nextBursts
      ctx.globalAlpha = 1

      // 10. Signature below bouquet
      ctx.save()
      ctx.globalAlpha = clamp01((elapsed - 1.1) / 0.9) * 0.78
      ctx.font = '600 11px "JetBrains Mono", monospace'
      ctx.fillStyle = '#ffb8d2'
      ctx.textAlign = 'center'
      ctx.fillText('39 neon roses · crafted for Karen Blessie', CX, 676)
      ctx.restore()

      ctx.restore()
    }

    rafId = window.requestAnimationFrame(render)
    return () => {
      window.removeEventListener('resize', resize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [layout, bloomCycle])

  const findRoseAtClientPoint = (clientX, clientY) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const { scale, offsetX, offsetY } = viewTransformRef.current
    const x = (clientX - rect.left - offsetX) / scale
    const y = (clientY - rect.top - offsetY) / scale

    // Check front-most roses first when they overlap!
    const hitOrder = [...layout.roses].sort((a, b) => b.depth - a.depth || b.y - a.y)
    let best = null
    let bestDist = Infinity
    for (const rose of hitOrder) {
      const dist = Math.hypot(x - rose.x, y - rose.y)
      if (dist <= rose.r * 1.15 && dist < bestDist) {
        best = rose
        bestDist = dist
      }
    }
    return best
  }

  const handleCanvasClick = (e) => {
    const hit = findRoseAtClientPoint(e.clientX, e.clientY)
    if (hit) openRose(hit.id)
  }

  const handleCanvasMove = (e) => {
    const hit = findRoseAtClientPoint(e.clientX, e.clientY)
    setHoveredRoseId(hit ? hit.id : null)
  }

  const discoveredPct = Math.round((bloomedIds.size / ROSE_MESSAGES.length) * 100)

  return (
    <section
      id="bouquet"
      className="section-band theme-bouquet"
      aria-label="Neon coded red rose bouquet"
    >
      <div className="section-inner narrow" style={{ maxWidth: 680 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '1.15rem' }}
        >
          <span className="eyebrow">
            <Flower2 size={13} />
            39 Coded Neon Roses · Just For You
          </span>
          <h2 className="display-title neon-text" style={{ marginBottom: '0.5rem' }}>
            My Red Rose Bouquet
          </h2>
          <p className="section-lead" style={{ margin: '0 auto', fontSize: '0.96rem' }}>
            One rose for every little thing I love about you. Tap any glowing rose right inside the bouquet!
          </p>
        </motion.div>

        {/* Portrait Phone-First Luxury Bouquet Canvas */}
        <div className="bouquet-stage bouquet-portrait">
          <canvas
            ref={canvasRef}
            className="bouquet-canvas-portrait"
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMove}
            onMouseLeave={() => setHoveredRoseId(null)}
            role="img"
            aria-label="Interactive hand-tied bouquet of 39 glowing neon coded red and pink roses wrapped in luxury paper with a satin bow. Tap any rose to reveal a personalized love message."
          />

          <div
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              right: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.4rem',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                pointerEvents: 'auto',
                padding: '0.34rem 0.7rem',
                borderRadius: 999,
                background: 'rgba(14, 2, 9, 0.78)',
                border: '1px solid rgba(255, 117, 173, 0.35)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#ffe0ec',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Sparkles size={11} color="#ff7eb6" />
              <span>
                {bloomedIds.size}/{ROSE_MESSAGES.length} ({discoveredPct}%)
              </span>
            </div>

            <button
              type="button"
              onClick={replayBloom}
              className="btn-ghost"
              style={{
                pointerEvents: 'auto',
                minHeight: 34,
                padding: '0.3rem 0.78rem',
                fontSize: '0.74rem',
                background: 'rgba(14, 2, 9, 0.8)',
              }}
            >
              <RotateCcw size={12} />
              Bloom again
            </button>
          </div>
        </div>

        {/* Progress + Surprise Picker + Message Card */}
        <div
          style={{
            marginTop: '1.1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          <div
            style={{
              height: 6,
              borderRadius: 999,
              background: 'rgba(255, 173, 207, 0.14)',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            <div
              style={{
                height: '100%',
                width: `${discoveredPct}%`,
                background: 'linear-gradient(90deg, #ff2e6d, #ff7eb6, #ffd9a8)',
                boxShadow: '0 0 12px rgba(255, 79, 163, 0.8)',
                transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button type="button" className="btn-romantic" onClick={pickSurpriseRose}>
              <Shuffle size={16} />
              {bloomedIds.size === ROSE_MESSAGES.length
                ? 'Pick a favorite rose again 🌹'
                : 'Surprise me with a rose 🌹'}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {selectedRose && (
              <motion.div
                key={selectedRose.id}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card-strong"
                role="dialog"
                aria-label={`Rose number ${selectedRose.id} message`}
                style={{
                  padding: 'clamp(1.15rem, 3.6vw, 1.65rem)',
                  width: '100%',
                  borderColor: ROSE_CATEGORY_STYLES[selectedRose.category]?.color || '#ff4fa3',
                  boxShadow: `0 22px 60px rgba(0,0,0,0.62), 0 0 36px ${ROSE_CATEGORY_STYLES[selectedRose.category]?.glow || 'rgba(255,46,109,0.45)'}`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.45rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '0.26rem 0.68rem',
                        borderRadius: 999,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: '#fff',
                      }}
                    >
                      Rose #{selectedRose.id} / {ROSE_MESSAGES.length}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        padding: '0.26rem 0.68rem',
                        borderRadius: 999,
                        background: `${ROSE_CATEGORY_STYLES[selectedRose.category]?.color || '#ff4fa3'}24`,
                        border: `1px solid ${ROSE_CATEGORY_STYLES[selectedRose.category]?.color || '#ff4fa3'}70`,
                        color: '#ffeef5',
                      }}
                    >
                      {selectedRose.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedRoseId(null)}
                    aria-label="Close rose note"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: '#ffe0ec',
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.16rem, 3.6vw, 1.48rem)',
                    lineHeight: 1.48,
                    color: '#fff6fa',
                    margin: '0 0 1rem',
                    fontStyle: 'italic',
                  }}
                >
                  &ldquo;{selectedRose.text}&rdquo;
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ minHeight: 42, padding: '0.42rem 0.9rem', fontSize: '0.82rem' }}
                    onClick={() => stepRose(-1)}
                  >
                    <ChevronLeft size={16} />
                    Prev
                  </button>
                  <span className="handwriting" style={{ fontSize: '1.18rem', color: '#ffb8d2', textAlign: 'center' }}>
                    {bloomedIds.size === ROSE_MESSAGES.length ? 'All 39 bloomed! ❤️' : 'Tap another rose'}
                  </span>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ minHeight: 42, padding: '0.42rem 0.9rem', fontSize: '0.82rem' }}
                    onClick={() => stepRose(1)}
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Category Filter & Tappable Rose Grid for Phones */}
          <div className="glass-card" style={{ padding: '0.95rem' }}>
            <div className="chip-strip" role="tablist" aria-label="Filter roses by mood">
              {ROSE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="rose-number-grid" aria-label="Pick a rose by number">
              {filteredRoses.map((r) => {
                const isRead = bloomedIds.has(r.id)
                const isSelected = selectedRoseId === r.id
                return (
                  <button
                    key={r.id}
                    type="button"
                    className={`rose-chip ${isRead ? 'is-read' : ''} ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => openRose(r.id)}
                    aria-label={`Open rose ${r.id} (${r.category})`}
                  >
                    {r.id}
                  </button>
                )
              })}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
            <button type="button" className="btn-romantic" onClick={onContinue}>
              Next: Peek at our future together
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
