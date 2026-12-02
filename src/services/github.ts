const repositoriesUrl =
  'https://api.github.com/users/shashank8310/repos?type=owner&per_page=100&sort=updated'

const relevantRepositoryPattern =
  /geo|gis|ndvi|ndwi|savi|sentinel|remote.?sensing|earth.?engine|watershed|ndbi|lulc|proximity|satellite|spatial|leaflet|ev.?charg/i

// Keep this repository off the portfolio until its committed .env is verified and cleaned up.
const excludedRepositoryNames = new Set(['delhi-ev-charge'])

export type PublicRepository = {
  id: number
  name: string
  fullName: string
  url: string
  description: string | null
  language: string | null
  topics: string[]
}

function parseRepository(value: unknown): PublicRepository | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }

  const repository = value as Record<string, unknown>
  if (
    typeof repository.id !== 'number' ||
    typeof repository.name !== 'string' ||
    typeof repository.full_name !== 'string' ||
    typeof repository.html_url !== 'string'
  ) {
    return undefined
  }

  return {
    id: repository.id,
    name: repository.name,
    fullName: repository.full_name,
    url: repository.html_url,
    description:
      typeof repository.description === 'string'
        ? repository.description
        : null,
    language:
      typeof repository.language === 'string' ? repository.language : null,
    topics: Array.isArray(repository.topics)
      ? repository.topics.filter(
          (topic): topic is string => typeof topic === 'string',
        )
      : [],
  }
}

function isRelevantRepository(repository: PublicRepository) {
  const searchableText = [
    repository.name,
    repository.description ?? '',
    ...repository.topics,
  ].join(' ')

  return (
    !excludedRepositoryNames.has(repository.name) &&
    relevantRepositoryPattern.test(searchableText)
  )
}

export async function fetchRelevantRepositories(
  signal: AbortSignal,
): Promise<PublicRepository[]> {
  const response = await fetch(repositoriesUrl, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })

  if (!response.ok) {
    if (
      response.status === 403 &&
      response.headers.get('x-ratelimit-remaining') === '0'
    ) {
      throw new Error('GitHub’s public API rate limit was reached. Try again later.')
    }

    throw new Error(`GitHub could not load repositories (HTTP ${response.status}).`)
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload)) {
    throw new Error('GitHub returned an unexpected repository response.')
  }

  return payload
    .map(parseRepository)
    .filter(
      (repository): repository is PublicRepository =>
        repository !== undefined && isRelevantRepository(repository),
    )
}
