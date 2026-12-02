type CuratedProjectDetails = {
  title: string
  summary: string
  technologies: string[]
}

export const curatedProjectDetails: Record<string, CuratedProjectDetails> = {
  'Mysuru-NDVI-Change-Detection': {
    title: 'Mysuru NDVI Change Detection',
    summary:
      'A Google Earth Engine workflow comparing Sentinel-2 NDVI imagery for Mysuru District in 2018 and 2025, with vegetation classification and change mapping.',
    technologies: ['Google Earth Engine', 'Sentinel-2', 'NDVI'],
  },
  'Mysuru-NDVI-NDWI-SAVI': {
    title: 'Mysuru Multi-Index Satellite Analysis',
    summary:
      'A Google Earth Engine analysis of Mysuru using a 2025 Sentinel-2 composite to map NDVI, NDBI, and SAVI.',
    technologies: ['Google Earth Engine', 'Sentinel-2', 'NDVI', 'NDBI', 'SAVI'],
  },
}

export function getRepositoryTitle(name: string) {
  return (
    curatedProjectDetails[name]?.title ??
    name.replaceAll('-', ' ').replaceAll('_', ' ')
  )
}

export function getRepositorySummary(
  name: string,
  description: string | null,
) {
  return (
    curatedProjectDetails[name]?.summary ??
    description ??
    'Open the repository on GitHub to review its README and project details.'
  )
}

export function getRepositoryTechnologies(
  name: string,
  language: string | null,
  topics: string[],
) {
  const technologies = curatedProjectDetails[name]?.technologies ?? [
    ...(language ? [language] : []),
    ...topics,
  ]

  return [...new Set(technologies)].slice(0, 5)
}
