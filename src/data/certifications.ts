export type Certification = {
  title: string
  titleKey?: string
  issuer: string
  issuerKey?: string
  category?: 'internship' | 'gisTraining'
  pdfPath?: string
  role?: string
  startDate?: string
  endDate?: string
  completionDate?: string
  completionDateKey?: string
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
    title: 'National Space Day 2024 – Poster Presentation Competition',
    titleKey: 'certifications.items.nationalSpaceDay.title',
    issuer:
      'Human Space Flight Centre, ISRO, Bengaluru & Karnataka State Rural Development and Panchayat Raj University, Gadag',
    issuerKey: 'certifications.items.nationalSpaceDay.issuer',
    completionDateKey: 'certifications.items.nationalSpaceDay.completionDate',
    image: '/certificates/national_space_day_certificate_transparent.png',
  },
  {
    title: 'Earth Sessions – Python for Earth Data',
    titleKey: 'certifications.items.earthSessions.title',
    issuer: 'Earth Sessions',
    issuerKey: 'certifications.items.earthSessions.issuer',
    completionDateKey: 'certifications.items.earthSessions.completionDate',
    pdfPath: '/certificates/Attendance_Certificate_Corrected_Name.pdf',
  },
]
