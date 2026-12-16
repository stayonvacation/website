import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import useMediaQuery from '../hooks/useMediaQuery'

const Villa3D = lazy(() => import('./Villa3D'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch { return false }
}

// Lazy, performance-aware wrapper. Only mounts the canvas when visible + WebGL available + motion allowed.
export default function Scene3D({ interactive = false, className = '' }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const small = useMediaQuery('(max-width: 767px)')
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [ok, setOk] = useState(true)

  useEffect(() => { setOk(hasWebGL()) }, [])
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const lowPower = small || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {ok && !reduced && visible ? (
        <Suspense fallback={null}>
          <Villa3D interactive={interactive} lowPower={!!lowPower} className="!h-full !w-full" />
        </Suspense>
      ) : null}
    </div>
  )
}
