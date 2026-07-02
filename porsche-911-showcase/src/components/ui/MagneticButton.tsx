import { motion } from 'framer-motion'
import { springTap } from '../../lib/motion-presets'

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const base =
  'inline-flex items-center justify-center gap-2 border-2 border-guards backdrop-blur-md px-8 py-4 text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap'

type Shared = { children: React.ReactNode; className?: string }
type AsLink = Shared & { href: string; type?: undefined }
type AsButton = Shared & { href?: undefined; type: 'submit' | 'button' }

export default function MagneticButton(props: AsLink | AsButton) {
  const { children, className = '' } = props
  const motionProps = {
    className: `${base} ${className}`,
    whileHover: { scale: 1.05, backgroundColor: 'var(--color-guards)' },
    whileTap: { scale: 0.97 },
    transition: springTap,
  }

  if ('href' in props && props.href) {
    return (
      <motion.a href={props.href} {...motionProps}>
        {children}
        <Arrow />
      </motion.a>
    )
  }

  return (
    <motion.button type={props.type ?? 'button'} {...motionProps}>
      {children}
      <Arrow />
    </motion.button>
  )
}
