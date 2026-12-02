import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, Clapperboard, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import CaseStudySection from '../components/CaseStudySection'
import { getProjectCaseStudy } from '../data/projectCaseStudies'
import { updatePageMetadata } from '../utils/pageMetadata'

function ProjectDetailPage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const project = getProjectCaseStudy(slug)

  useEffect(() => {
    if (!project) {
      return
    }

    return updatePageMetadata(
      `${project.title} | Shashank Geointelligence`,
      project.overview,
    )
  }, [project])

  if (!project) {
    return (
      <main className="px-5 py-28 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0b1c31] p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">
            {t('caseStudyUi.projectNotFound')}
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-white">
            {t('caseStudyUi.unavailable')}
          </h1>
          <Link
            to="/projects"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-cyan-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            {t('caseStudyUi.back')}
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="pb-20">
      <header className="border-b border-white/[0.07] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            {t('caseStudyUi.back')}
          </Link>

          <div className="mt-10 max-w-4xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">
              {project.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {project.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-cyan-200/10 bg-cyan-200/[0.04] px-3 py-1.5 text-xs text-cyan-100/80"
                >
                  {technology}
                </span>
              ))}
            </div>

            <a
              href={`https://github.com/shashank8310/${project.repositoryName}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1677ff] px-5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              {t('caseStudyUi.openRepository')}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </header>

      <CaseStudySection
        id="overview"
        eyebrow={t('caseStudyUi.overviewEyebrow')}
        title={t('caseStudyUi.overviewTitle')}
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-slate-400">
              {t('caseStudyUi.problemStatement')}
            </p>
            <p className="text-base leading-7 text-slate-200">
              {project.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-200/10 bg-gradient-to-br from-blue-500/[0.08] to-cyan-300/[0.03] p-6 sm:p-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan-300">
              {t('caseStudyUi.objective')}
            </p>
            <p className="text-base leading-7 text-slate-200">
              {project.objective}
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8">
          <h2 className="mb-4 text-sm font-semibold text-white">
            {t('caseStudyUi.documentedObjectives')}
          </h2>
          <ul className="space-y-3">
            {project.objectives.map((objective) => (
              <li
                key={objective}
                className="flex gap-3 text-sm leading-6 text-slate-300"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-300"
                  aria-hidden="true"
                />
                {objective}
              </li>
            ))}
          </ul>
        </div>
      </CaseStudySection>

      <CaseStudySection
        id="dataset"
        eyebrow={t('caseStudyUi.dataEyebrow')}
        title={t('caseStudyUi.dataTitle')}
      >
        <dl className="grid gap-3 sm:grid-cols-2">
          {project.dataset.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-white/[0.08] bg-[#0a1a2e] p-5"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                {label}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-slate-200">{value}</dd>
            </div>
          ))}
        </dl>
      </CaseStudySection>

      <CaseStudySection
        id="methodology"
        eyebrow={t('caseStudyUi.methodologyEyebrow')}
        title={t('caseStudyUi.methodologyTitle')}
      >
        <ol className="grid gap-3 lg:grid-cols-2">
          {project.methodology.map((step, index) => (
            <li
              key={step}
              className="flex gap-4 rounded-xl border border-white/[0.08] bg-[#0a1a2e] p-5 sm:p-6"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-cyan-200/15 bg-cyan-200/[0.05] font-mono text-xs text-cyan-200">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-6 text-slate-300">{step}</p>
            </li>
          ))}
        </ol>
      </CaseStudySection>

      <CaseStudySection
        id="results"
        eyebrow={t('caseStudyUi.resultsEyebrow')}
        title={t('caseStudyUi.resultsTitle')}
      >
        <div className="rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8">
          <p className="max-w-4xl text-sm leading-7 text-slate-300 sm:text-base">
            {project.results}
          </p>
          {project.evidenceNote && (
            <aside className="mt-6 rounded-xl border border-amber-200/15 bg-amber-100/[0.04] p-5">
              <h3 className="text-sm font-semibold text-amber-100">
                {t('caseStudyUi.sourceNote')}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {project.evidenceNote}
              </p>
            </aside>
          )}
        </div>
      </CaseStudySection>

      <CaseStudySection
        id="screenshots"
        eyebrow={t('caseStudyUi.screenshotsEyebrow')}
        title={t('caseStudyUi.screenshotsTitle')}
      >
        <div className="grid gap-5">
          {project.screenshots.map((screenshot) => (
            <figure
              key={screenshot.src}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a2e]"
            >
              <img
                src={screenshot.src}
                alt={screenshot.alt}
                width="1440"
                height="720"
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
              <figcaption className="px-5 py-4 text-xs leading-5 text-slate-400 sm:px-6">
                {screenshot.caption} {t('caseStudyUi.attributionNote')}
              </figcaption>
            </figure>
          ))}
        </div>
      </CaseStudySection>

      {project.demoVideo && (
        <CaseStudySection
          id="demo"
          eyebrow={t('caseStudyUi.demoEyebrow')}
          title={t('caseStudyUi.demoTitle')}
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a2e]">
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-4 sm:px-6">
              <span className="grid size-9 place-items-center rounded-lg border border-cyan-200/15 bg-cyan-200/[0.05] text-cyan-200">
                <Clapperboard aria-hidden="true" size={17} />
              </span>
              <p className="text-sm font-medium text-slate-200">
                {t('caseStudyUi.videoAvailable')}
              </p>
            </div>
            <video
              controls
              preload="none"
              playsInline
              poster={project.screenshots[0]?.src}
              aria-label={t('caseStudyUi.demoLabel', { title: project.title })}
              className="aspect-video w-full bg-black"
            >
              <source src={project.demoVideo} type="video/mp4" />
              {t('caseStudyUi.videoUnsupported')}
            </video>
            <div className="px-5 py-4 sm:px-6">
              <a
                href={project.demoVideo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm text-cyan-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                {t('caseStudyUi.openVideo')}
                <ExternalLink aria-hidden="true" size={14} />
              </a>
            </div>
          </div>
        </CaseStudySection>
      )}

      <div className="px-5 pt-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-slate-300 transition hover:border-cyan-300/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            {t('caseStudyUi.back')}
          </Link>
        </div>
      </div>
    </main>
  )
}

export default ProjectDetailPage
