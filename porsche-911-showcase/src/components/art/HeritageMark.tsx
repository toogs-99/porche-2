import { motion, type Variants } from 'framer-motion'

const GUARDS = '#e10600'

const draw: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 1.4, ease: 'easeInOut' } },
}

const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, delay: 1.15 } },
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

/**
 * Original heritage emblem — an independent, abstract badge design (not a
 * reproduction of any manufacturer crest). Draws itself in via pathLength
 * once, triggered by whileInView.
 */
export default function HeritageMark({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 220 240"
      fill="none"
      role="img"
      aria-label="Emblema autoral de herança motorsport"
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={container}
    >
      <motion.path
        d="M110 14 L186 52 L186 150 L140 222 L80 222 L34 150 L34 52 Z"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.02)"
        variants={draw}
      />

      <motion.circle cx={110} cy={108} r={62} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} variants={draw} />

      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2
        const inner = 62
        const outer = i % 4 === 0 ? 70 : 67
        return (
          <motion.line
            key={i}
            x1={110 + Math.cos(a) * inner}
            y1={108 + Math.sin(a) * inner}
            x2={110 + Math.cos(a) * outer}
            y2={108 + Math.sin(a) * outer}
            stroke="#ffffff"
            strokeOpacity={i % 4 === 0 ? 0.7 : 0.3}
            strokeWidth={i % 4 === 0 ? 1.4 : 0.8}
            variants={draw}
          />
        )
      })}

      <motion.path d="M50 108 L32 96 M50 108 L28 108 M50 108 L32 120" stroke="#ffffff" strokeWidth={1.6} strokeLinecap="round" variants={draw} />
      <motion.path d="M170 108 L188 96 M170 108 L192 108 M170 108 L188 120" stroke="#ffffff" strokeWidth={1.6} strokeLinecap="round" variants={draw} />

      <motion.text
        x={110}
        y={124}
        textAnchor="middle"
        fontFamily="Archivo, sans-serif"
        fontWeight={900}
        fontSize={42}
        fill="#ffffff"
        letterSpacing={-1}
        variants={fade}
      >
        911
      </motion.text>

      <motion.line x1={85} y1={160} x2={135} y2={160} stroke={GUARDS} strokeWidth={2} variants={fade} />

      <motion.text
        x={110}
        y={180}
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight={600}
        fontSize={7.5}
        letterSpacing={2}
        fill="#ffffff"
        variants={fade}
      >
        MOTORSPORT · 1963
      </motion.text>
    </motion.svg>
  )
}
