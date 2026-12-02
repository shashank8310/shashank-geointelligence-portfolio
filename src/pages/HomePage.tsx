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
        'Shashank Hattalageri | Geospatial Solutions',
        'Shashank Hattalageri is a GIS and Remote Sensing student building intelligent geospatial solutions in Gadag, Karnataka.',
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
