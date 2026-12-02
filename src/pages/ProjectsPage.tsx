import { useEffect } from 'react'
import { ArrowLeft, CodeXml } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import useGitHubProjects from '../hooks/useGitHubProjects'
import { updatePageMetadata } from '../utils/pageMetadata'

const githubProfileUrl = 'https://github.com/shashank8310?tab=repositories'

function ProjectsPage() {
  const { t } = useTranslation()
  const { repositories, loading, error, retry } = useGitHubProjects()

  useEffect(
    () =>
      updatePageMetadata(
        `${t('navigation.projects')} | Shashank Geointelligence`,
        t('archive.description'),
      ),
    [t],
  )

  return (
    <main className="min-h-[70vh] border-t border-white/[0.07] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          {t('common.home')}
        </Link>

        <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t('archive.eyebrow')}
            title={t('archive.title')}
            titleId="project-archive-title"
            titleLevel="h1"
            description={t('archive.description')}
          />
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="mb-10 inline-flex min-h-10 items-center gap-2 self-start text-sm font-medium text-cyan-200 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:self-auto"
          >
            <CodeXml aria-hidden="true" size={16} />
            {t('archive.githubProfile')}
          </a>
        </div>

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-white/10 bg-[#0b1c31] p-6 text-sm text-slate-300"
          >
            {t('archive.loading')}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex flex-col gap-4 rounded-2xl border border-rose-300/20 bg-rose-300/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="font-medium text-white">
                {t('archive.loadError')}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{error}</p>
            </div>
            <button
              type="button"
              onClick={retry}
              className="min-h-10 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition hover:border-cyan-300/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {t('archive.retry')}
            </button>
          </div>
        )}

        {!loading && !error && repositories.length === 0 && (
          <p className="rounded-2xl border border-white/10 bg-[#0b1c31] p-6 text-sm text-slate-300">
            {t('archive.empty')}
          </p>
        )}

        {!loading && !error && repositories.length > 0 && (
          <>
            <p className="mb-5 text-xs text-slate-400" aria-live="polite">
              {t(
                repositories.length === 1
                  ? 'archive.foundOne'
                  : 'archive.foundMany',
                { count: repositories.length },
              )}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repositories.map((repository) => (
                <ProjectCard key={repository.id} repository={repository} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default ProjectsPage
