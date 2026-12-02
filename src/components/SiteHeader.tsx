import { useState } from 'react'
import { ArrowUpRight, CodeXml, Menu, Network, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'

const socialLinks = [
  { href: 'https://github.com/shashank8310', label: 'GitHub', icon: CodeXml },
  {
    href: 'https://linkedin.com/in/shashank-h-4458543a3',
    label: 'LinkedIn',
    icon: Network,
  },
]

const sectionLinks = [
  { href: '#about', labelKey: 'navigation.about' },
  { href: '#skills', labelKey: 'navigation.skills' },
  { href: '/projects', labelKey: 'navigation.projects' },
  { href: '#education', labelKey: 'navigation.education' },
  { href: '#experience', labelKey: 'navigation.experience' },
  { href: '#resume', labelKey: 'navigation.resume' },
  { href: '#certifications', labelKey: 'navigation.certifications' },
  { href: '#contact', labelKey: 'navigation.contact' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const getLinkHref = (href: string) =>
    href.startsWith('/') || pathname === '/' ? href : `/${href}`

  return (
    <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
      <a
        href={pathname === '/' ? '#home' : '/#home'}
        className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        aria-label={t('navigation.home')}
      >
        <span className="grid size-10 place-items-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 font-mono text-sm font-bold text-cyan-200 shadow-[0_0_24px_rgba(0,217,255,0.12)]">
          SG
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold tracking-[0.12em] text-white">
            SHASHANK
          </span>
          <span className="text-[10px] tracking-[0.2em] text-slate-400">
            GEOINTELLIGENCE
          </span>
        </span>
      </a>

      <nav
        aria-label={t('navigation.sections')}
        className="hidden items-center gap-6 lg:flex"
      >
        {sectionLinks.map(({ href, labelKey }) => (
          <a
            key={href}
            href={getLinkHref(href)}
            className="text-xs font-medium text-slate-400 transition hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            {t(labelKey)}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <nav
          aria-label={t('navigation.social')}
          className="hidden items-center gap-2 sm:flex sm:gap-3"
        >
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-3 text-xs font-medium text-slate-300 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:px-4"
            >
              <Icon aria-hidden="true" size={15} />
              <span className="hidden lg:inline">{label}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="hidden lg:block"
                size={13}
              />
            </a>
          ))}
        </nav>
        <label className="sr-only" htmlFor="portfolio-language">
          {t('navigation.language')}
        </label>
        <select
          id="portfolio-language"
          value={i18n.resolvedLanguage ?? 'en'}
          onChange={(event) => void i18n.changeLanguage(event.target.value)}
          className="h-10 w-[4.5rem] rounded-full border border-white/10 bg-[#0a1a2e] px-2 text-xs font-medium text-slate-200 outline-none transition hover:border-cyan-300/40 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/30 sm:w-auto sm:px-3"
        >
          <option value="en">English</option>
          <option value="kn">ಕನ್ನಡ</option>
          <option value="hi">हिन्दी</option>
        </select>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 lg:hidden"
          aria-label={t(
            menuOpen ? 'navigation.closeMenu' : 'navigation.openMenu',
          )}
          aria-expanded={menuOpen}
          aria-controls="mobile-section-menu"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={18} />
          ) : (
            <Menu aria-hidden="true" size={18} />
          )}
        </button>
      </div>

      <nav
        id="mobile-section-menu"
        aria-label={t('navigation.sections')}
        className={`absolute inset-x-5 top-full rounded-2xl border border-white/10 bg-[#0a1a2e]/95 p-2 shadow-2xl backdrop-blur-lg sm:inset-x-8 lg:hidden ${
          menuOpen ? 'block' : 'hidden'
        }`}
      >
        {sectionLinks.map(({ href, labelKey }) => (
          <a
            key={href}
            href={getLinkHref(href)}
            onClick={() => setMenuOpen(false)}
            className="block rounded-xl px-4 py-3 text-sm text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            {t(labelKey)}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default SiteHeader
