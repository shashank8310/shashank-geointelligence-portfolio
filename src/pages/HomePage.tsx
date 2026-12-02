import { useEffect } from 'react'
import ContactSection from '../sections/ContactSection'
import CertificationsSection from '../sections/CertificationsSection'
import GeospatialExperienceSection from '../sections/GeospatialExperienceSection'
import HeroSection from '../sections/HeroSection'
import ProfileSections from '../sections/ProfileSections'
import ProjectsSection from '../sections/ProjectsSection'
import ResumeSection from '../sections/ResumeSection'
import { updatePageMetadata } from '../utils/pageMetadata'

function HomePage() {
  useEffect(
    () =>
      updatePageMetadata(
        'Shashank Hattalageri | Aspiring GIS Developer and GIS Analyst',
        'Geo-Informatics student Shashank Hattalageri shares academic and internship projects in GIS, Remote Sensing and Geospatial Development while building toward GIS Developer and GIS Analyst roles.',
      ),
    [],
  )

  return (
    <main>
      <HeroSection />
      <ProfileSections />
      <ResumeSection />
      <CertificationsSection />
      <ProjectsSection />
      <GeospatialExperienceSection />
      <ContactSection />
    </main>
  )
}

export default HomePage
