import { motion } from 'framer-motion'

const fieldClass =
  'w-full border-b-2 border-white/20 bg-transparent px-1 py-3 font-body text-sm text-white placeholder:text-white/30 outline-none'

const focusAnimation = {
  borderColor: 'var(--color-guards)',
  transition: { duration: 0.3 },
}

const labelClass = 'mb-2 block font-body text-xs font-medium uppercase tracking-widest text-white/50'

// Motion's animation/drag props share names with native DOM handlers but use
// an incompatible signature — strip the native ones so TS resolves to Motion's.
type MotionSafe<T> = Omit<
  T,
  'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>

export function TextField({
  label,
  ...rest
}: { label: string } & MotionSafe<React.InputHTMLAttributes<HTMLInputElement>>) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <motion.input whileFocus={focusAnimation} className={fieldClass} {...rest} />
    </label>
  )
}

export function TextAreaField({
  label,
  ...rest
}: { label: string } & MotionSafe<React.TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <motion.textarea whileFocus={focusAnimation} className={`${fieldClass} resize-none`} {...rest} />
    </label>
  )
}

export function SelectField({
  label,
  children,
  ...rest
}: { label: string; children: React.ReactNode } & MotionSafe<React.SelectHTMLAttributes<HTMLSelectElement>>) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <motion.select whileFocus={focusAnimation} className={`${fieldClass} appearance-none`} {...rest}>
        {children}
      </motion.select>
    </label>
  )
}
