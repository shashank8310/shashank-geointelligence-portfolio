import { Download, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'

function ResumeSection() {
  const { t } = useTranslation()
  const resumePdfPath = import.meta.env.VITE_RESUME_PDF_PATH?.trim()

  return (
    <motion.section
      id="resume"
      aria-labelledby="resume-title"
      className="scroll-mt-20 border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('resume.eyebrow')}
          title={t('resume.title')}
          titleId="resume-title"
          description={t('resume.description')}
        />

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col items-start rounded-2xl border border-cyan-200/10 bg-gradient-to-br from-blue-500/[0.08] to-cyan-300/[0.03] p-6 sm:p-8">
            <span className="mb-5 grid size-12 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
              <FileText aria-hidden="true" size={22} />
            </span>
            <h3 className="text-lg font-semibold text-white">
              {resumePdfPath
                ? t('resume.previewTitle')
                : t('resume.placeholderTitle')}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {resumePdfPath
                ? t('resume.description')
                : t('resume.placeholderDescription')}
            </p>
            {resumePdfPath ? (
              <a
                href={resumePdfPath}
                download
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1677ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                <Download aria-hidden="true" size={16} />
                {t('resume.download')}
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={t('resume.pending')}
                className="mt-7 inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-slate-400 opacity-80"
              >
                <Download aria-hidden="true" size={16} />
                {t('resume.download')}
                <span className="text-xs">({t('resume.pending')})</span>
              </button>
            )}
            <p className="mt-auto pt-8 text-xs leading-6 text-slate-400">
              {t('resume.configureHint')}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a1a2e]">
            {resumePdfPath ? (
              <iframe
                src={resumePdfPath}
                title={t('resume.previewTitle')}
                loading="lazy"
                className="aspect-[8.5/11] min-h-[30rem] w-full bg-white sm:min-h-[42rem]"
              />
            ) : (
              <div
                role="status"
                className="flex aspect-[8.5/11] min-h-[30rem] flex-col items-center justify-center px-6 text-center sm:min-h-[42rem]"
              >
                <span className="grid size-16 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                  <FileText aria-hidden="true" size={28} />
                </span>
                <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                  {t('resume.placeholderTitle')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default ResumeSection
