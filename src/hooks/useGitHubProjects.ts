import { useEffect, useState } from 'react'
import { fetchRelevantRepositories } from '../services/github'
import type { PublicRepository } from '../services/github'

function useGitHubProjects() {
  const [repositories, setRepositories] = useState<PublicRepository[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchRelevantRepositories(controller.signal)
      .then((result) => {
        setRepositories(result)
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setError(
          cause instanceof Error
            ? cause.message
            : 'An unexpected error occurred while loading GitHub repositories.',
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [retryCount])

  function retry() {
    setLoading(true)
    setError(null)
    setRepositories([])
    setRetryCount((count) => count + 1)
  }

  return { repositories, loading, error, retry }
}

export default useGitHubProjects
