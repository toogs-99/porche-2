import type { Variants } from 'framer-motion'

/** Section-entry reveal used across every section on whileInView. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export const stagger = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
})

export const revealOnce = { once: true, amount: 0.3 } as const

export const springTap = { type: 'spring', stiffness: 300, damping: 20 } as const

export const easeOut = [0.16, 1, 0.3, 1] as const
