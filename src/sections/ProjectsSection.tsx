import { CodeXml } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import useGitHubProjects from '../hooks/useGitHubProjects'

const githubProfileUrl = 'https://github.com/shashank8310?tab=repositories'
const featuredProjectLimit = 6

function ProjectsSection() {
  const { t } = useTranslation()
  const { repositories, loading, error, retry } = useGitHubProjects()
  const featuredRepositories = repositories.slice(0, featuredProjectLimit)

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      aria-busy={loading}
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#09182b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            titleId="projects-title"
            description={t('projects.description')}
          />
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="mb-10 inline-flex min-h-10 items-center gap-2 self-start text-sm font-medium text-slate-300 transition hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:self-auto"
          >
            <CodeXml aria-hidden="true" size={16} />
            {t('projects.allRepositories')}
          </a>
        </div>

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-white/10 bg-[#0b1c31] p-6 text-sm text-slate-300"
          >
            {t('projects.loading')}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex flex-col gap-4 rounded-2xl border border-rose-300/20 bg-rose-300/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-medium text-white">
                {t('projects.loadError')}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{error}</p>
            </div>
            <button
              type="button"
              onClick={retry}
              className="min-h-10 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition hover:border-cyan-300/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {t('projects.retry')}
            </button>
          </div>
        )}

        {!loading && !error && featuredRepositories.length === 0 && (
          <p className="rounded-2xl border border-white/10 bg-[#0b1c31] p-6 text-sm text-slate-300">
            {t('projects.empty')}
          </p>
        )}

        {!loading && !error && featuredRepositories.length > 0 && (
          <>
            <p className="mb-5 text-xs text-slate-400" aria-live="polite">
              {t(
                featuredRepositories.length === 1
                  ? 'projects.showingOne'
                  : 'projects.showingMany',
                {
                  shown: featuredRepositories.length,
                  total: repositories.length,
                },
              )}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredRepositories.map((repository) => (
                <ProjectCard key={repository.id} repository={repository} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default ProjectsSection
