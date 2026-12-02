import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin, Satellite } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { education } from '../data/portfolioProfile'
import './HeroSection.css'

function GlobeIllustration() {
  const { t } = useTranslation()

  return (
    <div className="hero-visual relative mx-auto aspect-square w-full max-w-[31rem]">
      <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />
      <div className="hero-globe absolute inset-[13%] overflow-hidden rounded-full border border-cyan-200/20 shadow-[0_0_90px_rgba(22,119,255,0.2)]">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 480 480"
          role="img"
          aria-labelledby="globe-title globe-description"
        >
          <title id="globe-title">{t('hero.globeTitle')}</title>
          <desc id="globe-description">
            {t('hero.globeDescription')}
          </desc>
          <defs>
            <clipPath id="globe-clip">
              <circle cx="240" cy="240" r="238" />
            </clipPath>
            <linearGradient id="globe-wash" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#1677ff" stopOpacity=".24" />
              <stop offset="100%" stopColor="#00d9ff" stopOpacity=".04" />
            </linearGradient>
          </defs>
          <g clipPath="url(#globe-clip)">
            <circle cx="240" cy="240" r="238" fill="url(#globe-wash)" />
            <g fill="none" stroke="#7eeaff" strokeOpacity=".2">
              <ellipse cx="240" cy="240" rx="238" ry="78" />
              <ellipse cx="240" cy="240" rx="238" ry="155" />
              <ellipse cx="240" cy="240" rx="83" ry="238" />
              <ellipse cx="240" cy="240" rx="164" ry="238" />
              <path d="M2 240h476M30 120h420M30 360h420" />
            </g>
            <g fill="none" stroke="#1677ff" strokeOpacity=".3">
              <path d="M72 180c41-37 74-31 94-7 11 13 3 35-11 45-18 13-38 6-54 27-16 20-30 20-41 10-13-12-11-51 12-75Z" />
              <path d="M145 273c21-21 51-16 60 7 11 27-7 46-17 68-7 15-24 19-33 3-10-19-29-53-10-78Z" />
              <path d="M265 174c20-17 43-12 57 2 11 12 23 14 43 12 24-2 46 12 42 33-3 17-28 15-43 26-18 13-14 32-27 47-13 14-31 15-42-3-9-15-17-32-37-40-26-10-34-57 7-77Z" />
            </g>
            <path
              d="M68 326c66-44 133-54 199-29 52 20 95 14 147-21"
              fill="none"
              stroke="#00d9ff"
              strokeDasharray="3 7"
              strokeOpacity=".55"
            />
            <circle cx="307" cy="236" r="4" fill="#b9f5ff" />
            <circle
              cx="307"
              cy="236"
              r="15"
              fill="none"
              stroke="#00d9ff"
              strokeOpacity=".4"
            />
          </g>
          <circle
            cx="240"
            cy="240"
            r="238"
            fill="none"
            stroke="#76eaff"
            strokeOpacity=".35"
          />
        </svg>
      </div>
      <div className="absolute right-[13%] top-[20%] grid size-11 place-items-center rounded-xl border border-cyan-200/20 bg-[#0b1c32]/85 text-cyan-200 shadow-xl backdrop-blur">
        <Satellite aria-hidden="true" size={19} />
      </div>
      <div className="absolute bottom-[17%] left-0 rounded-xl border border-white/10 bg-[#0a1a2e]/90 px-4 py-3 shadow-xl backdrop-blur">
        <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-slate-400">
          {t('hero.locationLabel')}
        </div>
        <div className="flex items-center gap-1.5 text-sm font-medium text-white">
          <MapPin aria-hidden="true" size={13} className="text-cyan-300" />
          {t('hero.location')}
        </div>
      </div>
      <div className="absolute right-0 top-[53%] rounded-xl border border-white/10 bg-[#0a1a2e]/90 px-4 py-3 shadow-xl backdrop-blur">
        <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-slate-400">
          {t('hero.focusLabel')}
        </div>
        <div className="text-sm font-medium text-white">{t('hero.focus')}</div>
      </div>
    </div>
  )
}

function HeroSection() {
  const { t } = useTranslation()

  return (
    <section id="home" className="relative isolate min-h-[calc(100svh-80px)]">
      <div
        className="hero-backdrop pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-44 top-16 size-[30rem] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -right-36 bottom-0 size-[28rem] rounded-full bg-cyan-400/10 blur-[130px]" />
      </div>

      <section
        aria-labelledby="hero-title"
        className="mx-auto grid min-h-[calc(100svh-80px)] w-full max-w-7xl items-center gap-8 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12 lg:py-12"
      >
        <motion.div
          className="relative z-[1] max-w-2xl"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-3.5 py-2 text-xs font-medium tracking-wide text-cyan-100/90">
            <span className="size-2 rounded-full bg-cyan-300" />
            {t('hero.specialty')}
          </div>

          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-slate-400 sm:text-sm">
            SHASHANK HATTALAGERI
          </p>
          <div className="mb-5 lg:hidden">
            <div className="size-28 overflow-hidden rounded-2xl border border-cyan-200/30 bg-[#0a1a2e] p-1 shadow-[0_14px_36px_rgba(0,217,255,0.14)] sm:size-32">
              <img
                src="/images/profile.webp"
                alt="Portrait of Shashank Hattalageri"
                width={1080}
                height={1138}
                fetchPriority="high"
                decoding="async"
                className="size-full rounded-[0.85rem] object-cover object-[50%_32%]"
              />
            </div>
          </div>
          <h1
            id="hero-title"
            className="max-w-3xl text-[clamp(2.7rem,7.2vw,5.7rem)] leading-[0.98] font-semibold tracking-[-0.065em] text-white"
          >
            {t('hero.line1')}
            <br />
            <span className="hero-title-gradient">{t('hero.line2')}</span>
            <br />
            {t('hero.line3')}
            <br className="hidden sm:block" /> {t('hero.line4')}
            <span className="text-cyan-300">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            {t('hero.introduction')}
          </p>
          <p className="mt-2 text-xs tracking-wide text-slate-400 sm:text-sm">
            {t('hero.disciplines')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1677ff] px-5 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(22,119,255,0.28)] transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {t('hero.exploreProjects')}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-slate-300 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {t('hero.viewResume')}
              <span aria-hidden="true" className="text-[10px] uppercase tracking-wider">
                {t('hero.resumePending')}
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {t('hero.contactMe')}
              <ArrowDownRight aria-hidden="true" size={16} className="text-cyan-300" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6">
            <div>
              <div className="text-lg font-semibold tracking-tight text-white">
                {education.expectedGraduation}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {t('hero.expectedGraduation')}
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-white">
                Nov – Dec 2025
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {t('hero.internship')}
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-white">
                Gadag
              </div>
              <div className="mt-1 text-xs text-slate-400">{t('hero.region')}</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[35rem]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute right-1 top-1 z-10 hidden w-[8.5rem] sm:right-2 sm:w-[11.5rem] lg:right-0 lg:block lg:w-[12.5rem]">
            <div className="relative aspect-square overflow-hidden rounded-[1.35rem] border border-cyan-200/30 bg-[#0a1a2e] p-1 shadow-[0_18px_45px_rgba(0,217,255,0.16),0_0_0_1px_rgba(22,119,255,0.12)] sm:rounded-[1.75rem]">
              <img
                src="/images/profile.webp"
                alt="Portrait of Shashank Hattalageri"
                width={1080}
                height={1138}
                fetchPriority="high"
                decoding="async"
                className="size-full rounded-[1.05rem] object-cover object-[50%_32%] sm:rounded-[1.45rem]"
              />
            </div>
          </div>
          <GlobeIllustration />
          <div className="absolute bottom-[6%] right-[8%] rounded-lg border border-white/10 bg-[#09172a]/80 px-3 py-2 font-mono text-[10px] tracking-wider text-slate-400 backdrop-blur">
            {t('hero.spatialThinking')}
          </div>
        </motion.div>
      </section>
    </section>
  )
}

export default HeroSection
