export default function AccentRule({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block h-px w-8 bg-guards ${className}`} />
}
