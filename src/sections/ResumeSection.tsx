import {
  BriefcaseBusiness,
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { education, internship, skillGroups } from '../data/portfolioProfile'
import { projectCaseStudies } from '../data/projectCaseStudies'

function ResumeSection() {
  const { t } = useTranslation()
  const resumePdfPath =
    import.meta.env.VITE_RESUME_PDF_PATH?.trim() ||
    '/resume/Shashank_Hattalageri_Resume.pdf'

  return (
    <motion.section
      id="resume"
      aria-labelledby="resume-title"
      className="scroll-mt-20 border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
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

        <div className="mb-6 rounded-2xl border border-cyan-200/10 bg-gradient-to-br from-blue-500/[0.08] to-cyan-300/[0.03] p-6 sm:p-8">
          <h3 className="text-xs font-semibold tracking-[0.18em] text-cyan-300">
            {t('resume.summaryLabel')}
          </h3>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
            {t('resume.summary')}
          </p>
        </div>

        <div className="mb-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-cyan-300">
                  {t('resume.educationLabel')}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {education.degree}
                </h3>
              </div>
              <GraduationCap
                aria-hidden="true"
                className="shrink-0 text-cyan-200"
                size={22}
              />
            </div>
            <p className="text-sm font-medium text-slate-200">
              {education.institution}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" size={15} className="text-cyan-300" />
                {t('credentials.expected', {
                  year: education.expectedGraduation,
                })}
              </span>
              <span>
                {t('education.currentScore', {
                  score: education.currentAcademicScore,
                })}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={15} className="text-cyan-300" />
                {education.location}
              </span>
            </div>
          </article>

          <article className="rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-cyan-300">
                  {t('resume.internshipLabel')}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {t('experience.role')}
                </h3>
              </div>
              <BriefcaseBusiness
                aria-hidden="true"
                className="shrink-0 text-cyan-200"
                size={21}
              />
            </div>
            <p className="text-sm font-medium text-slate-200">
              {internship.organization}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" size={15} className="text-cyan-300" />
                {internship.period}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={15} className="text-cyan-300" />
                {internship.location}
              </span>
            </div>
          </article>
        </div>

        <section aria-labelledby="resume-skills-title" className="mb-10">
          <h3
            id="resume-skills-title"
            className="mb-4 text-xs font-semibold tracking-[0.18em] text-cyan-300"
          >
            {t('resume.skillsLabel')}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.nameKey}
                className="rounded-xl border border-white/[0.08] bg-[#0a1a2e] p-4"
              >
                <h4 className="mb-3 text-sm font-medium text-white">
                  {t(`skills.categories.${group.nameKey}`)}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="resume-projects-title" className="mb-10">
          <h3
            id="resume-projects-title"
            className="mb-4 text-xs font-semibold tracking-[0.18em] text-cyan-300"
          >
            {t('resume.projectsLabel')}
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {projectCaseStudies.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-5 sm:p-6"
              >
                <h4 className="text-base font-semibold text-white">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {project.overview}
                </p>
                <ul
                  aria-label={t('resume.projectTechnologies')}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-cyan-200/10 bg-cyan-200/[0.04] px-2.5 py-1 text-xs text-cyan-100"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
                <a
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 self-start text-sm font-medium text-cyan-200 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  {t('resume.viewProject')}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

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
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={resumePdfPath}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1677ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  <Download aria-hidden="true" size={16} />
                  {t('resume.download')}
                </a>
                <a
                  href={resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  <ExternalLink aria-hidden="true" size={16} />
                  {t('resume.openPdf')}
                </a>
              </div>
            ) : (
              <p className="mt-7 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-300">
                {t('resume.comingSoon')}
              </p>
            )}
            {!resumePdfPath && (
              <p className="mt-auto pt-8 text-xs leading-6 text-slate-400">
                {t('resume.configureHint')}
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a1a2e]">
            {resumePdfPath ? (
              <>
                {/* Desktop: PDF iframe preview */}
                <div className="hidden sm:block">
                  <iframe
                    src={resumePdfPath}
                    title={t('resume.previewTitle')}
                    loading="lazy"
                    className="aspect-[8.5/11] min-h-[30rem] w-full bg-white sm:min-h-[42rem]"
                  />
                </div>
                {/* Mobile: document presentation */}
                <div className="block sm:hidden p-6">
                  <div className="flex flex-col items-center justify-center text-center p-8">
                    <FileText size={48} className="mb-4 text-cyan-300" />
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {t('resume.previewTitle')}
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-sm">
                      <a
                        href={resumePdfPath}
                        download
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1677ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                      >
                        <Download aria-hidden="true" size={16} />
                        {t('resume.download')}
                      </a>
                      <a
                        href={resumePdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                      >
                        <ExternalLink aria-hidden="true" size={16} />
                        {t('resume.openPdf')}
                      </a>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div
                role="status"
                className="flex aspect-[8.5/11] min-h-[30rem] flex-col items-center justify-center px-6 text-center sm:min-h-[42rem]"
              >
                <span className="grid size-16 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                  <FileText aria-hidden="true" size={28} />
                </span>
                <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                  {t('resume.comingSoon')}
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
