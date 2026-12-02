export type Certification = {
  title: string
  issuer: string
  category?: 'internship' | 'gisTraining'
  pdfPath?: string
  role?: string
  startDate?: string
  endDate?: string
  completionDate?: string
  duration?: string
  image?: string
  imageAlt?: string
  verifiedDate?: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  {
    title: 'Certificate of Internship',
    issuer: 'GraphGeo (OPC) Private Limited',
    category: 'internship',
    pdfPath: '/certificates/graphgeo-internship-certificate.pdf',
    role: 'Image Analyst',
    startDate: '17 November 2025',
    endDate: '13 December 2025',
  },
  {
    title: 'Getting Started with Spatial Analysis',
    issuer: 'Esri',
    category: 'gisTraining',
    pdfPath: '/certificates/esri-spatial-analysis-certificate.pdf',
    completionDate: '3 February 2026',
    duration: '1 hour 10 minutes',
  },
  {
    title: 'ISRO Geospatial / Remote Sensing Poster Presentation Certificate',
    issuer: 'ISRO',
  },
]
