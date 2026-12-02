export type ProjectScreenshot = {
  src: string
  alt: string
  caption: string
}

export type ProjectCaseStudy = {
  slug: string
  repositoryName: string
  title: string
  category: string
  overview: string
  problemStatement: string
  objective: string
  objectives: string[]
  dataset: { label: string; value: string }[]
  methodology: string[]
  technologies: string[]
  results: string
  evidenceNote?: string
  screenshots: ProjectScreenshot[]
  demoVideo: string
}

const githubRawBase =
  'https://raw.githubusercontent.com/shashank8310'

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: 'mysuru-ndvi-change-detection',
    repositoryName: 'Mysuru-NDVI-Change-Detection',
    title: 'Mysuru NDVI Change Detection',
    category: 'Remote Sensing / Change Detection',
    overview:
      'A Google Earth Engine workflow comparing Sentinel-2-derived vegetation conditions across Mysuru District for 2018 and 2025.',
    problemStatement:
      'How do NDVI-derived vegetation conditions differ across Mysuru District between the 2018 and 2025 Sentinel-2 observations?',
    objective:
      'Generate annual NDVI composites and identify areas classified by the script as vegetation loss, stable, or vegetation gain.',
    objectives: [
      'Create annual Sentinel-2 surface-reflectance composites for 2018 and 2025.',
      'Calculate NDVI for each year and subtract the earlier index from the later one.',
      'Classify change using a +/-0.1 NDVI threshold and calculate grouped area statistics.',
      'Visualize yearly NDVI layers, the change layer, and class-area charts.',
    ],
    dataset: [
      {
        label: 'Satellite imagery',
        value: 'COPERNICUS/S2_SR_HARMONIZED (Sentinel-2)',
      },
      {
        label: 'Study boundary',
        value:
          'FAO/GAUL/2015/level2, filtered to Karnataka and Mysore District',
      },
      { label: 'Analysis years', value: '2018 and 2025 annual composites' },
      {
        label: 'Image filtering',
        value: 'Cloud percentage below 30%; opaque-cloud, cirrus, and snow/ice masks',
      },
      { label: 'Area calculation scale', value: '10 metres' },
    ],
    methodology: [
      'Filter the FAO GAUL Level 2 collection to the Karnataka / Mysore boundary.',
      'For each year, filter Sentinel-2 imagery by the district, date range, and cloud percentage; mask classified opaque cloud, cirrus, and snow/ice pixels.',
      'Create a median composite, scale reflectance, and clip it to the study boundary.',
      'Calculate NDVI from bands B8 and B4, then subtract the 2018 NDVI from the 2025 NDVI.',
      'Classify change below -0.1 as loss, above 0.1 as gain, and values between as stable; calculate grouped areas and chart the classes.',
    ],
    technologies: [
      'Google Earth Engine',
      'JavaScript',
      'Sentinel-2',
      'NDVI',
      'FAO GAUL',
    ],
    results:
      'The repository includes 2018 and 2025 NDVI map assets, a change-layer map, and area-distribution chart assets. The README and source do not provide a validated accuracy assessment or a concise set of reported area totals, so no numerical outcome is claimed here.',
    screenshots: [
      {
        src: '/images/projects/mysuru-ndvi-change.jpg',
        alt: 'Google Earth Engine screenshot of the Mysuru District NDVI layers and change legend.',
        caption:
          'Repository screenshot showing the Mysuru boundary, 2025 NDVI layer, and the project legend.',
      },
    ],
    demoVideo: `${githubRawBase}/Mysuru-NDVI-Change-Detection/main/assets/video/mysuru.mp4`,
  },
  {
    slug: 'mysuru-multi-index-satellite-analysis',
    repositoryName: 'Mysuru-NDVI-NDWI-SAVI',
    title: 'Mysuru Multi-Index Satellite Analysis',
    category: 'Remote Sensing / Spectral Indices',
    overview:
      'A Google Earth Engine analysis of Mysuru using a 2025 Sentinel-2 surface-reflectance composite and spectral-index map layers.',
    problemStatement:
      'How can Sentinel-2 imagery be used to map vegetation, built-up surfaces, and soil-adjusted vegetation patterns across Mysuru?',
    objective:
      'Map vegetation, built-up surfaces, and soil-adjusted vegetation patterns across Mysuru using the indices implemented in the repository script.',
    objectives: [
      'Create a 2025 Sentinel-2 median image composite over Mysuru.',
      'Calculate and visualize NDVI, NDBI, and SAVI layers.',
      'Display the study boundary, a true-colour composite, and index legends.',
    ],
    dataset: [
      {
        label: 'Satellite imagery',
        value: 'COPERNICUS/S2_SR (Sentinel-2 surface reflectance)',
      },
      {
        label: 'Study boundary',
        value:
          'FAO/GAUL/2015/level2, filtered to Karnataka and Mysore District',
      },
      { label: 'Analysis period', value: '2025 image collection' },
      {
        label: 'Image filtering',
        value: 'Cloud percentage below 10%; median composite clipped to Mysuru',
      },
    ],
    methodology: [
      'Filter the FAO GAUL Level 2 boundary to Karnataka and Mysore District.',
      'Filter the 2025 Sentinel-2 surface-reflectance collection by the boundary and cloud percentage, then create a median composite.',
      'Calculate NDVI from B8 and B4, NDBI from B11 and B8, and SAVI using a soil-adjustment factor L = 0.5.',
      'Add the true-colour image, index layers, and map legends in the Earth Engine interface.',
    ],
    technologies: [
      'Google Earth Engine',
      'JavaScript',
      'Sentinel-2',
      'NDVI',
      'NDBI',
      'SAVI',
    ],
    results:
      'The repository contains screenshots for the study boundary, true-colour composite, NDVI, NDBI, and SAVI layers. The README does not publish quantitative summary results or an accuracy assessment.',
    evidenceNote:
      'The README lists NDWI among the project indices, but the inspected JavaScript source does not calculate or add an NDWI layer. This case study therefore describes only the NDVI, NDBI, and SAVI calculations present in the script.',
    screenshots: [
      {
        src: '/images/projects/mysuru-multi-index-ndvi.jpg',
        alt: 'Google Earth Engine screenshot of the Mysuru District NDVI layer with the project legend.',
        caption:
          'Repository screenshot of the NDVI layer and the visible index legend in Google Earth Engine.',
      },
    ],
    demoVideo: `${githubRawBase}/Mysuru-NDVI-NDWI-SAVI/main/assets/video/mysuru.mp4`,
  },
]

export function getProjectCaseStudy(slug: string | undefined) {
  return projectCaseStudies.find((project) => project.slug === slug)
}

export function getCaseStudySlug(repositoryName: string) {
  return projectCaseStudies.find(
    (project) => project.repositoryName === repositoryName,
  )?.slug
}
