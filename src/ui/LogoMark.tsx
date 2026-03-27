import { useState } from 'react'
import { publicUrl } from '../logic/publicUrl'

/** Tries `public/logo.svg`, then `public/logo.png`, then gradient (no files required). */
const LOGO_SOURCES = [publicUrl('logo.svg'), publicUrl('logo.png')]

export function LogoMark() {
  const [index, setIndex] = useState(0)

  if (index >= LOGO_SOURCES.length) {
    return (
      <span
        className="h-7 w-7 rounded-full bg-[radial-gradient(circle_at_30%_0%,#38bdf8,transparent_55%),radial-gradient(circle_at_70%_120%,#22d3ee,transparent_55%)]"
        aria-hidden="true"
      />
    )
  }

  return (
    <img
      src={LOGO_SOURCES[index]}
      alt=""
      width={44}
      height={44}
      className="h-full w-full object-contain p-0.5"
      loading="eager"
      decoding="async"
      onError={() => setIndex((i) => i + 1)}
    />
  )
}
