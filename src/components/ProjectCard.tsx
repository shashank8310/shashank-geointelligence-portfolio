import { ArrowUpRight, Satellite } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  getRepositorySummary,
  getRepositoryTechnologies,
  getRepositoryTitle,
} from '../data/githubProjectDetails'
import { getCaseStudySlug } from '../data/projectCaseStudies'
import type { PublicRepository } from '../services/github'

type ProjectCardProps = {
  repository: PublicRepository
}

function ProjectCard({ repository }: ProjectCardProps) {
  const { t } = useTranslation()
  const title = getRepositoryTitle(repository.name)
  const summary = getRepositorySummary(repository.name, repository.description)
  const technologies = getRepositoryTechnologies(
    repository.name,
    repository.language,
    repository.topics,
  )
  const caseStudySlug = getCaseStudySlug(repository.name)

  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0b1c31] p-5 transition hover:-translate-y-1 hover:border-cyan-300/25 sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="grid size-11 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
          <Satellite aria-hidden="true" size={20} />
        </span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
          {t('projectCard.publicRepository')}
        </span>
      </div>
      <h3 className="text-lg font-semibold leading-snug text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{summary}</p>
      {technologies.length > 0 && (
        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label={t('projectCard.technologies')}
        >
          {technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-cyan-200/10 bg-cyan-200/[0.04] px-2.5 py-1 text-[11px] text-cyan-100/80"
            >
              {technology}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        {caseStudySlug && (
          <Link
            to={`/projects/${caseStudySlug}`}
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            aria-label={t('projectCard.readCaseStudy', { title })}
          >
            {t('projectCard.caseStudy')}
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        )}
        <a
          href={repository.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          aria-label={t('projectCard.openRepository', { title })}
        >
          {t('projectCard.viewRepository')}
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
