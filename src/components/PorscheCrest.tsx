import { motion, type Variants } from 'framer-motion'
import { viewportOnce } from '../lib/motion'

const drawVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 1.4, ease: 'easeInOut' } },
}

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, delay: 1.1 } },
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

/** Line-art Porsche crest that draws itself in via pathLength on whileInView. */
export default function PorscheCrest() {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 240"
      fill="none"
      aria-label="Brasão Porsche"
      role="img"
      className="h-full w-full"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={container}
    >
      <motion.path
        d="M100 8 L190 40 L190 155 Q190 210 100 232 Q10 210 10 155 L10 40 Z"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.02)"
        variants={drawVariants}
      />
      <motion.line x1="100" y1="8" x2="100" y2="232" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" variants={drawVariants} />
      <motion.line x1="10" y1="130" x2="190" y2="130" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" variants={drawVariants} />

      {/* Left antler */}
      <motion.path d="M55 40 L45 25 M55 40 L38 35 M55 40 L50 20 M55 40 L62 22" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />
      {/* Right antler */}
      <motion.path d="M145 40 L155 25 M145 40 L162 35 M145 40 L150 20 M145 40 L138 22" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />

      {/* Horse body */}
      <motion.path d="M95 90 C90 80 88 68 92 60 C96 52 104 52 108 60 C112 68 110 80 105 90" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" variants={drawVariants} />
      {/* Horse head */}
      <motion.path d="M108 60 C112 55 116 50 114 44 C112 40 106 40 104 44" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />
      {/* Horse front legs */}
      <motion.path d="M95 90 L88 110 M95 90 L93 114" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />
      {/* Horse rear legs */}
      <motion.path d="M105 90 L108 114 M105 90 L113 110" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />
      {/* Tail */}
      <motion.path d="M95 85 C85 82 78 88 80 98" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" variants={drawVariants} />

      {/* Bottom stripes — left */}
      <motion.rect x="15" y="135" width="80" height="16" fill="rgba(225,6,0,0.7)" stroke="#E10600" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="15" y="155" width="80" height="16" fill="rgba(20,20,20,0.8)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="15" y="175" width="80" height="16" fill="rgba(225,6,0,0.7)" stroke="#E10600" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="15" y="195" width="80" height="24" fill="rgba(20,20,20,0.8)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" variants={fadeVariants} />
      {/* Bottom stripes — right */}
      <motion.rect x="105" y="135" width="80" height="16" fill="rgba(20,20,20,0.8)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="105" y="155" width="80" height="16" fill="rgba(225,6,0,0.7)" stroke="#E10600" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="105" y="175" width="80" height="16" fill="rgba(20,20,20,0.8)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" variants={fadeVariants} />
      <motion.rect x="105" y="195" width="80" height="24" fill="rgba(225,6,0,0.7)" stroke="#E10600" strokeWidth="1.5" variants={fadeVariants} />

      <motion.text x="100" y="122" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="900" fontSize="9" fill="rgba(255,255,255,0.85)" letterSpacing="3" variants={fadeVariants}>
        PORSCHE
      </motion.text>
    </motion.svg>
  )
}
