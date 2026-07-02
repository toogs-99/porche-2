export default function AccentLine({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block h-px w-8 bg-accent-red ${className}`} />
}
