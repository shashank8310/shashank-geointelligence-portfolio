export const skillGroups = [
  {
    nameKey: 'gisSoftware',
    skills: ['ArcGIS', 'ArcMap', 'QGIS', 'ERDAS Imagine'],
  },
  {
    nameKey: 'remoteSensing',
    skills: ['Sentinel-2', 'NDVI', 'NDWI', 'NDBI', 'LULC'],
  },
  {
    nameKey: 'earthObservation',
    skills: ['Google Earth Engine'],
  },
  {
    nameKey: 'programming',
    skills: ['JavaScript', 'Python', 'HTML', 'CSS', 'SQL'],
  },
  {
    nameKey: 'spatialAnalysis',
    skills: ['Buffer', 'Proximity', 'Watershed', 'DEM', 'Change Detection'],
  },
  {
    nameKey: 'mapping',
    skills: ['Leaflet', 'GeoJSON', 'Shapefiles', 'Map APIs'],
  },
] as const

export const education = {
  degree: 'B.Sc. Computer Science with Geo-Informatics (Honours)',
  institution: 'MGRDPR University, Gadag',
  location: 'Gadag, Karnataka',
  expectedGraduation: '2027',
  currentAcademicScore: '77.9%',
} as const

export const internship = {
  role: 'Image Analyst Intern',
  organization: 'Graph-Geo (OPC) Pvt. Ltd.',
  location: 'Bengaluru, Karnataka',
  period: 'November – December 2025',
} as const

export const careerObjective =
  'Seeking full-time GIS fresher opportunities to apply my academic background, internship experience, and practical geospatial project work.'
