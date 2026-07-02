import { motion } from 'framer-motion'
import { springHover } from '../lib/motion'

const ArrowIcon = () => (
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

const baseClass =
  'inline-flex items-center gap-2 border-2 border-accent-red backdrop-blur-md px-8 py-4 text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap'

type CommonProps = {
  children: React.ReactNode
  className?: string
}

type ButtonAsAnchor = CommonProps & {
  href: string
  type?: undefined
}

type ButtonAsButton = CommonProps & {
  href?: undefined
  type: 'submit' | 'button'
}

export default function CTAButton(props: ButtonAsAnchor | ButtonAsButton) {
  const { children, className = '' } = props
  const sharedProps = {
    className: `${baseClass} ${className}`,
    whileHover: { scale: 1.05, backgroundColor: 'var(--accent-red)' },
    whileTap: { scale: 0.97 },
    transition: springHover,
  }

  if ('href' in props && props.href) {
    return (
      <motion.a href={props.href} {...sharedProps}>
        {children}
        <ArrowIcon />
      </motion.a>
    )
  }

  return (
    <motion.button type={props.type ?? 'button'} {...sharedProps}>
      {children}
      <ArrowIcon />
    </motion.button>
  )
}
