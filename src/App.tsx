import React, { useEffect, useMemo, useState } from 'react'
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
} from 'react-icons/fi'
import { MdReceiptLong } from 'react-icons/md'
import { LanguageToggle } from './ui/LanguageToggle'
import { LogoMark } from './ui/LogoMark'
import { SeaVideoBackground } from './ui/SeaVideoBackground'
import { COPY, type Language, type ServiceIconKey } from './logic/i18n'

const STORAGE_KEY = 'livi.language'

function readStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'he' ? 'he' : 'en'
  } catch {
    return 'en'
  }
}

function ServiceIcon({
  iconKey,
  className,
}: {
  iconKey: ServiceIconKey
  className?: string
}) {
  const common = 'text-sky-600'
  const cls = [common, className].filter(Boolean).join(' ')

  switch (iconKey) {
    case 'calendar':
      return <FiCalendar className={['h-5 w-5', cls].join(' ')} aria-hidden="true" />
    case 'receipt':
      return <MdReceiptLong className={['h-5 w-5', cls].join(' ')} aria-hidden="true" />
    case 'phone':
      return <FiPhone className={['h-5 w-5', cls].join(' ')} aria-hidden="true" />
    case 'briefcase':
      return <FiBriefcase className={['h-5 w-5', cls].join(' ')} aria-hidden="true" />
  }
}

function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage)

  const copy = useMemo(() => COPY[language], [language])
  const isHebrew = language === 'he'
  const phone = copy.contact.phoneValue.trim()
  const hasPhone = phone.length > 0
  const location = copy.contact.locationValue.trim()
  const hasLocation = location.length > 0
  const normalizedPhone = phone.replace(/[^\d]/g, '')
  const whatsappNumber = normalizedPhone
    ? normalizedPhone.replace(/^0/, '972')
    : '972525770841'

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      /* ignore quota / private mode */
    }
    document.documentElement.lang = language
    document.documentElement.dir = isHebrew ? 'rtl' : 'ltr'
  }, [isHebrew, language])

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '')
    if (!id) return
    const run = () => document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
    requestAnimationFrame(() => requestAnimationFrame(run))
  }, [])

  return (
    <>
    return (
  <div className="relative min-h-screen">
    {/* רקע הוידאו */}
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      >
        <source src="/images/ocean.mp4" type="video/mp4" />
      </video>
      {/* שכבת טשטוש וצבע למראה יוקרתי (Glassmorphism) */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
    </div>

    {/* כאן מגיעים רכיבי ה-UI שלך מתיקיית ui/ */}
    <div className="relative z-10">
       {/* לדוגמה: <Navbar /> או <Dashboard /> מהתיקייה החדשה */}
    </div>
  </div>
);
      <SeaVideoBackground />
      <div className="relative z-10 min-h-dvh text-slate-800 selection:bg-sky-300/40 selection:text-slate-900">
        <header className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-6 px-4 py-6 sm:flex-row sm:flex-wrap sm:px-6">
          <a href="#" className="group inline-flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white/35 ring-1 ring-white/55 backdrop-blur-xl">
              <LogoMark />
            </span>
            <span className="flex flex-col items-center leading-tight sm:items-start">
              <span className="text-sm font-semibold tracking-wide text-slate-900">
                {copy.meta.companyName}
              </span>
              <span className="text-xs text-slate-600">{copy.meta.tagline}</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <nav className="glass-card-strong flex flex-wrap items-center justify-center gap-1 rounded-full px-1 py-1 text-xs text-slate-800 sm:text-sm">
              {copy.nav.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 transition hover:bg-white/45 hover:text-slate-950"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="ml-1 rounded-full bg-sky-500 px-4 py-2 font-semibold text-white shadow-sm shadow-sky-900/15 transition hover:bg-sky-600"
              >
                {copy.nav.cta}
              </a>
            </nav>
            <LanguageToggle language={language} onChange={setLanguage} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-20 text-center sm:px-6">
          <section className="flex flex-col items-center gap-10 pb-12 pt-2 sm:pb-16 sm:pt-4">
            <div className="mx-auto w-full max-w-3xl space-y-6">
              <div className="glass-card mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-sky-950">
                <FiCheckCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{copy.hero.trustLine}</span>
              </div>

              <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {copy.hero.title}
              </h1>
              <p className="text-pretty text-base leading-relaxed text-slate-800 sm:text-lg">
                {copy.hero.subtitle}
              </p>

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${copy.contact.emailValue}?subject=${encodeURIComponent('Livi Solutions – Project inquiry')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/20 transition hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {copy.hero.primaryCta}
                  <FiArrowRight
                    className={[
                      'h-4 w-4',
                      isHebrew ? 'rotate-180' : '',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#services"
                  className="glass-card inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                >
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="relative w-full max-w-2xl">
              <div className="glass-card rounded-3xl p-6 text-start sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {copy.value.map((item) => (
                    <div key={item.title} className="glass-inner rounded-2xl p-4 text-center sm:text-start">
                      <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="glass-inner mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl px-4 py-3 text-center sm:flex-row sm:justify-between sm:text-start">
                  <div className="text-sm text-slate-700">{copy.meta.tagline}</div>
                  <div className="hidden h-8 w-px bg-slate-400/40 sm:block" />
                  <div className="text-sm font-semibold text-slate-900">{copy.meta.companyName}</div>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className="scroll-mt-24 border-t border-white/35 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {copy.sections.featuresTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{copy.meta.companyName}</p>

            <div className="mt-8 grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.features.map((feature) => (
                <div key={feature.title} className="glass-card w-full max-w-sm rounded-2xl p-5">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <ServiceIcon iconKey={feature.icon} />
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="how" className="scroll-mt-24 border-t border-white/35 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {copy.sections.valueTitle}
            </h2>

            <div className="mt-8 grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.value.map((v) => (
                <div key={v.title} className="glass-card w-full max-w-sm rounded-2xl p-5">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 ring-1 ring-sky-500/35">
                      <ServiceIcon iconKey={v.icon} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{v.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{v.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="scroll-mt-24 border-t border-white/35 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {copy.sections.contactTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-800 sm:text-base">
              {copy.sections.contactSubtitle}
            </p>
            <p className="mt-4 text-xs text-slate-600">{copy.contact.note}</p>

            <div className="mx-auto mt-8 max-w-lg text-start">
              <div className="glass-card rounded-2xl p-6">
                <ul className="space-y-4 text-sm">
                  <li className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center justify-center gap-3 text-slate-800 sm:justify-start">
                      <FiMail className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                      <span className="font-medium">{copy.contact.emailLabel}</span>
                    </div>
                    <a
                      className="text-center text-sky-800 underline-offset-4 hover:underline sm:text-end"
                      href={`mailto:${copy.contact.emailValue}`}
                    >
                      {copy.contact.emailValue}
                    </a>
                  </li>
                  <li className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center justify-center gap-3 text-slate-800 sm:justify-start">
                      <FiPhone className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                      <span className="font-medium">{copy.contact.phoneLabel}</span>
                    </div>
                    {hasPhone ? (
                      <a
                        className="text-center text-sky-800 underline-offset-4 hover:underline sm:text-end"
                        href={`tel:${phone}`}
                      >
                        {phone}
                      </a>
                    ) : (
                      <span
                        className="mx-auto inline-flex h-7 w-28 items-center justify-center rounded-lg bg-white/35 ring-1 ring-slate-300/50 sm:mx-0 sm:ms-auto"
                        aria-label={isHebrew ? 'מספר טלפון לא עודכן' : 'Phone number not updated'}
                        aria-hidden="false"
                      />
                    )}
                  </li>
                  {hasLocation ? (
                    <li className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center justify-center gap-3 text-slate-800 sm:justify-start">
                        <FiMapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                        <span className="font-medium">{copy.contact.locationLabel}</span>
                      </div>
                      <span className="text-center text-slate-700 sm:text-end">{copy.contact.locationValue}</span>
                    </li>
                  ) : null}
                </ul>

                <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={`mailto:${copy.contact.emailValue}?subject=${encodeURIComponent('Livi Solutions – Quote request')}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/20 transition hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {copy.nav.cta}
                    <FiArrowRight
                      className={[
                        'h-4 w-4',
                        isHebrew ? 'rotate-180' : '',
                      ].join(' ')}
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#"
                    className="glass-card inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/50"
                  >
                    {copy.meta.companyName}
                  </a>
                </div>
              </div>
            </div>
          </section>

          <footer className="mt-14 border-t border-white/35 py-8 text-sm text-slate-700">
            <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:justify-between">
              <div className="font-medium text-slate-900">{copy.meta.companyName}</div>
              <div>
                © {new Date().getFullYear()} {copy.meta.companyName}. {copy.footer.rights}
              </div>
            </div>
          </footer>
        </main>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="floating-whatsapp inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/35 transition hover:scale-105 hover:bg-[#22c35e] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-sky-100 focus-visible:ring-emerald-400"
          aria-label={isHebrew ? 'פתיחת שיחת ווטסאפ' : 'Open WhatsApp chat'}
        >
          <FiMessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>
    </>
  )
}

export default App
