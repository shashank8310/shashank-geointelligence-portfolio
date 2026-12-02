import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0b1c31] p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">
          {t('notFound.eyebrow')}
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">
          {t('notFound.title')}
        </h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-cyan-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          {t('notFound.returnProjects')}
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
