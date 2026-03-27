import { FiGlobe } from 'react-icons/fi'
import type { Language } from '../logic/i18n'

export function LanguageToggle({
  language,
  onChange,
}: {
  language: Language
  onChange: (next: Language) => void
}) {
  const next: Language = language === 'en' ? 'he' : 'en'

  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      className="glass-card inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-white/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
      aria-label={language === 'en' ? 'Switch to Hebrew' : 'החלפה לאנגלית'}
    >
      <FiGlobe className="h-4 w-4" aria-hidden="true" />
      <span className="tabular-nums">{language === 'en' ? 'EN' : 'עב'}</span>
    </button>
  )
}
