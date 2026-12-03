import { Award, Download, ExternalLink, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { certifications } from '../data/certifications'

function CertificationsSection() {
  const { t } = useTranslation()
  const translatedCertifications = certifications.map((certification) => ({
    ...certification,
    title: certification.titleKey
      ? t(certification.titleKey)
      : certification.title,
    issuer: certification.issuerKey
      ? t(certification.issuerKey)
      : certification.issuer,
    completionDate: certification.completionDateKey
      ? t(certification.completionDateKey)
      : certification.completionDate,
  }))

  return (
    <motion.section
      id="certifications"
      aria-labelledby="certifications-title"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#09182b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('certifications.eyebrow')}
          title={t('certifications.title')}
          titleId="certifications-title"
          description={t('certifications.description')}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {translatedCertifications.map((certification) => (
            <article
              key={certification.title}
              className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a1a2e]"
            >
              {certification.pdfPath ? (
                <>
                  {/* Desktop: PDF iframe preview */}
                  <div className="hidden sm:block">
                    <iframe
                      src={certification.pdfPath}
                      title={t('certifications.pdfPreview', {
                        title: certification.title,
                      })}
                      loading="lazy"
                      className="h-80 w-full border-b border-white/[0.08] bg-white sm:h-96"
                    />
                  </div>
                  {/* Mobile: document presentation */}
                  <div className="block sm:hidden p-6 sm:p-7">
                    <div className="flex flex-col items-center justify-center text-center p-6">
                      <FileText size={32} className="mb-4 text-cyan-300" />
                      <h3 className="text-lg font-semibold text-white mb-3">
                        {certification.title}
                      </h3>
                      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-sm">
                        <a
                          href={certification.pdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#1677ff] px-4 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                        >
                          <ExternalLink aria-hidden="true" size={15} />
                          {t('certifications.viewCertificate')}
                        </a>
                        <a
                          href={certification.pdfPath}
                          download={certification.pdfPath.split('/').pop()}
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/10 px-4 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                        >
                          <Download aria-hidden="true" size={15} />
                          {t('certifications.downloadCertificate')}
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              ) : certification.image ? (
                <a
                  href={certification.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('certifications.openPreview', {
                    title: certification.title,
                  })}
                  className="block border-b border-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={certification.image}
                      alt={
                        certification.imageAlt ??
                        t('certifications.imageAlt', {
                          title: certification.title,
                        })
                      }
                      loading="lazy"
                      className="absolute left-1/2 top-1/2 h-[177.78%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90"
                    />
                  </div>
                </a>
              ) : (
                <div
                  role="img"
                  aria-label={t('certifications.imageUnavailable')}
                  className="grid aspect-[16/9] place-items-center border-b border-white/[0.08] bg-gradient-to-br from-blue-500/[0.08] to-cyan-300/[0.03]"
                >
                  <span className="grid size-14 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                    <Award aria-hidden="true" size={27} />
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300">
                  {certification.issuer}
                </p>
                {certification.category && (
                  <p className="mt-3 inline-flex rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-3 py-1 text-xs font-medium text-cyan-100">
                    {t(`certifications.categories.${certification.category}`)}
                  </p>
                )}
                <h3 className="mt-3 text-lg font-semibold leading-7 text-white">
                  {certification.title}
                </h3>
                {(certification.role ||
                  certification.startDate ||
                  certification.endDate ||
                  certification.completionDate ||
                  certification.duration) && (
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    {certification.role && (
                      <div>
                        <dt className="text-xs text-slate-400">
                          {t('certifications.role')}
                        </dt>
                        <dd className="mt-1 text-slate-200">
                          {certification.role}
                        </dd>
                      </div>
                    )}
                    {certification.startDate && (
                      <div>
                        <dt className="text-xs text-slate-400">
                          {t('certifications.startDate')}
                        </dt>
                        <dd className="mt-1 text-slate-200">
                          {certification.startDate}
                        </dd>
                      </div>
                    )}
                    {certification.endDate && (
                      <div>
                        <dt className="text-xs text-slate-400">
                          {t('certifications.endDate')}
                        </dt>
                        <dd className="mt-1 text-slate-200">
                          {certification.endDate}
                        </dd>
                      </div>
                    )}
                    {(certification.completionDate ||
                      certification.completionDateKey) && (
                      <div>
                        <dt className="text-xs text-slate-400">
                          {t('certifications.completionDate')}
                        </dt>
                        <dd className="mt-1 text-slate-200">
                          {certification.completionDate}
                        </dd>
                      </div>
                    )}
                    {certification.duration && (
                      <div>
                        <dt className="text-xs text-slate-400">
                          {t('certifications.duration')}
                        </dt>
                        <dd className="mt-1 text-slate-200">
                          {certification.duration}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}
                {certification.verifiedDate && (
                  <p className="mt-3 text-sm text-slate-400">
                    {t('certifications.verifiedDate')}:{' '}
                    {certification.verifiedDate}
                  </p>
                )}
                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                  >
                    {t('certifications.viewCredential')}
                    <ExternalLink aria-hidden="true" size={14} />
                  </a>
                )}
                {certification.pdfPath && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={certification.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#1677ff] px-4 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    >
                      {t('certifications.viewCertificate')}
                      <ExternalLink aria-hidden="true" size={15} />
                    </a>
                    <a
                      href={certification.pdfPath}
                      download={certification.pdfPath.split('/').pop()}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    >
                      <Download aria-hidden="true" size={15} />
                      {t('certifications.downloadCertificate')}
                    </a>
                  </div>
                )}
                {!certification.image && !certification.pdfPath && (
                  <p className="mt-4 text-sm text-slate-400">
                    {t('certifications.imageUnavailable')}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default CertificationsSection
