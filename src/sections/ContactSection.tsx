import { ArrowUpRight, CodeXml, Mail, Network, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'

const contactMethods = [
  {
    labelKey: 'contact.email',
    value: 'shashankhattalageri31@gmail.com',
    href: 'mailto:shashankhattalageri31@gmail.com',
    actionKey: 'contact.emailAction',
    icon: Mail,
  },
  {
    labelKey: 'contact.phone',
    value: '+91-8310392745',
    href: 'tel:+918310392745',
    actionKey: 'contact.phoneAction',
    icon: Phone,
  },
  {
    labelKey: 'contact.linkedin',
    value: 'linkedin.com/in/shashank-h-4458543a3',
    href: 'https://linkedin.com/in/shashank-h-4458543a3',
    actionKey: 'contact.profileAction',
    icon: Network,
    external: true,
  },
  {
    labelKey: 'contact.github',
    value: 'github.com/shashank8310',
    href: 'https://github.com/shashank8310',
    actionKey: 'contact.profileAction',
    icon: CodeXml,
    external: true,
  },
]

function ContactSection() {
  const { t } = useTranslation()

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#09182b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          titleId="contact-title"
          description={t('contact.description')}
        />
        <p className="mb-5 text-xs font-semibold tracking-[0.16em] text-slate-400">
          {t('contact.name')}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {contactMethods.map(
            ({
              labelKey,
              value,
              href,
              actionKey,
              icon: Icon,
              external,
            }) => (
              <a
                key={labelKey}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                aria-label={`${t(actionKey)}: ${value}`}
                className="group flex min-h-28 items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-[#0c2038] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:p-6"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                      {t(labelKey)}
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-slate-200 sm:text-base">
                      {value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-slate-500 transition group-hover:text-cyan-200"
                />
              </a>
            ),
          )}
        </div>
      </div>
    </motion.section>
  )
}

export default ContactSection
