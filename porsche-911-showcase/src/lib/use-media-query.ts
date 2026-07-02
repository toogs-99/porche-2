import { useEffect, useState } from 'react'

/** Below 768px: parallax depth is disabled and spring stiffness is reduced. */
export function useIsCompact() {
  const query = '(max-width: 767px)'
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setIsCompact(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return isCompact
}
