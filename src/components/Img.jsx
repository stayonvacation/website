import { useState } from 'react'
import { img, srcSet } from '../utils/image'

// Lazy-loaded responsive image with a graceful gradient fallback if a photo fails to load.
export default function Img({ id, alt = '', w = 900, className = '', sizes = '(max-width: 768px) 100vw, 50vw', eager = false, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed || !id) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-forest via-emerald to-gold/70 ${className}`}
      />
    )
  }
  const isUrl = /^https?:/.test(id)
  return (
    <img
      src={img(id, w)}
      srcSet={isUrl ? undefined : srcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
