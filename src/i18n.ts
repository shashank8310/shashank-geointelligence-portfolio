import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const languageStorageKey = 'shashank-portfolio-language'
const supportedLanguages = ['en', 'kn', 'hi']

function getSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey)
    return savedLanguage && supportedLanguages.includes(savedLanguage)
      ? savedLanguage
      : 'en'
  } catch (error) {
    console.warn('Could not read the saved portfolio language.', error)
    return 'en'
  }
}

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        navigation: {
          sections: 'Portfolio sections',
          social: 'Social profiles',
          about: 'About',
          skills: 'Skills',
          projects: 'Projects',
          education: 'Education',
          experience: 'Experience',
          resume: 'Resume',
          certifications: 'Certifications',
          contact: 'Contact',
          language: 'Choose language',
          openMenu: 'Open section menu',
          closeMenu: 'Close section menu',
          home: 'Shashank Geointelligence, home',
        },
        hero: {
          specialty: 'GIS · REMOTE SENSING · EARTH OBSERVATION',
          line1: 'Building',
          line2: 'Intelligent',
          line3: 'Geospatial',
          line4: 'Solutions',
          introduction:
            'B.Sc. Computer Science with Geo-Informatics (Honours) student exploring how GIS, satellite imagery and software can turn geographic data into practical insight.',
          disciplines:
            'GIS / Remote Sensing / Earth Observation / Geospatial Development',
          locationLabel: 'Location',
          location: 'Gadag, India',
          focusLabel: 'Focus',
          focus: 'Earth observation',
          exploreProjects: 'Explore Projects',
          viewResume: 'View Resume',
          resumePending: 'PDF pending',
          contactMe: 'Contact Me',
          globeTitle: 'Illustrative geospatial globe',
          globeDescription:
            'A decorative globe with latitude and longitude lines and glowing markers. This is not a map or measured data.',
          expectedGraduation: 'Expected graduation',
          internship: 'Image Analyst internship',
          region: 'Karnataka, India',
          spatialThinking: 'GEO · SPATIAL THINKING',
        },
        about: {
          eyebrow: '01 / ABOUT ME',
          title: 'Grounded in geography. Curious about what comes next.',
          description:
            'I’m studying computer science alongside geo-informatics, with a growing interest in the tools and analysis that make geospatial information useful.',
          paragraph1:
            'I’m pursuing a B.Sc. Computer Science with Geo-Informatics (Honours) at MGRDPR University, Gadag. My current academic score is 77.9%, and I expect to graduate in 2027.',
          paragraph2:
            'My interests include GIS, Remote Sensing, Earth Observation and Geospatial Development. I’m building practical experience through academic work, projects and an image analyst internship.',
          objectiveLabel: 'CAREER OBJECTIVE',
          objective:
            'Seeking full-time GIS fresher opportunities to apply my academic background, internship experience, and practical geospatial project work.',
        },
        skills: {
          eyebrow: '02 / TECHNICAL SKILLS',
          title: 'A growing geospatial toolkit.',
          description:
            'Tools and methods across GIS, remote sensing, programming and web mapping.',
          categories: {
            gisSoftware: 'GIS software',
            remoteSensing: 'Remote sensing',
            earthObservation: 'Earth observation',
            programming: 'Programming',
            spatialAnalysis: 'Spatial analysis',
            mapping: 'Mapping',
          },
        },
        credentials: {
          eyebrow: '03 / EXPERIENCE & EDUCATION',
          title: 'Building a foundation for geospatial work.',
          description:
            'Academic training and internship experience, presented with the details currently verified.',
          internshipLabel: 'INTERNSHIP',
          educationLabel: 'EDUCATION',
          expected: 'Expected {{year}}',
        },
        experience: { role: 'Image Analyst Intern' },
        education: {
          currentScore: 'Current academic score: {{score}}',
        },
        resume: {
          eyebrow: '04 / RESUME',
          title: 'A clear view of my experience.',
          description:
            'My verified resume PDF is available to preview here, open in a new tab, or download.',
          summaryLabel: 'PROFESSIONAL SUMMARY',
          summary:
            'B.Sc. Computer Science with Geo-Informatics (Honours) student at MGRDPR University, Gadag, with a current academic score of 77.9% and expected graduation in 2027. Building practical experience in GIS, remote sensing, Earth observation and geospatial development through academic work, selected projects and an Image Analyst internship.',
          educationLabel: 'EDUCATION',
          internshipLabel: 'INTERNSHIP',
          skillsLabel: 'TECHNICAL SKILLS',
          projectsLabel: 'SELECTED GIS PROJECTS',
          projectTechnologies: 'Project technologies',
          viewProject: 'View project case study',
          previewTitle: 'Resume preview',
          placeholderTitle: 'Resume PDF unavailable',
          placeholderDescription:
            'The resume PDF could not be loaded. Check that the file exists at /resume/Shashank_Hattalageri_Resume.pdf.',
          configureHint:
            'The bundled PDF is at public/resume/Shashank_Hattalageri_Resume.pdf. Set VITE_RESUME_PDF_PATH only if you move it.',
          download: 'Download Resume PDF',
          openPdf: 'Open resume PDF',
          pending: 'PDF not available',
          comingSoon: 'Resume PDF unavailable.',
        },
        certifications: {
          eyebrow: '05 / CERTIFICATIONS',
          title: 'Certifications and presentations.',
          description:
            'Preview or open the uploaded certificate PDFs. Dates and other details are shown as provided.',
          pdfPreview: '{{title}} certificate PDF preview',
          items: {
            nationalSpaceDay: {
              title: 'National Space Day 2024 – Poster Presentation Competition',
              issuer:
                'Human Space Flight Centre, ISRO, Bengaluru & Karnataka State Rural Development and Panchayat Raj University, Gadag',
              completionDate: '9 August 2024',
            },
            earthSessions: {
              title: 'Earth Sessions – Python for Earth Data',
              issuer: 'Earth Sessions',
              completionDate: '24 November 2026',
            },
          },
          categories: {
            internship: 'Internship',
            gisTraining: 'GIS Training',
          },
          role: 'Role',
          startDate: 'Start date',
          endDate: 'End date',
          completionDate: 'Completion date',
          duration: 'Duration',
          viewCertificate: 'View Certificate',
          downloadCertificate: 'Download Certificate',
          imageUnavailable: 'Certificate image not supplied yet.',
          imageAlt: '{{title}} certificate preview',
          openPreview: 'Open {{title}} certificate preview',
          verifiedDate: 'Verified date',
          viewCredential: 'View credential',
        },
        contact: {
          eyebrow: '08 / CONTACT',
          title: 'Let’s connect about geospatial work.',
          description:
            'For GIS fresher opportunities, project conversations, or professional networking, reach out through any of these channels.',
          email: 'Email',
          phone: 'Phone',
          linkedin: 'LinkedIn',
          github: 'GitHub',
          name: 'SHASHANK HATTALAGERI',
          emailAction: 'Send an email',
          phoneAction: 'Call Shashank',
          profileAction: 'Open profile',
        },
        projects: {
          eyebrow: '06 / SELECTED PROJECTS',
          title: 'Work rooted in real places and real data.',
          description:
            'A live selection of public geospatial repositories from GitHub. Summaries are based on repository metadata and project READMEs.',
          allRepositories: 'All repositories',
          loading: 'Loading public GitHub repositories…',
          loadError: 'Projects could not be loaded',
          retry: 'Try again',
          empty:
            'No public geospatial repositories were found. Browse the GitHub profile for the latest repository list.',
          showingOne: 'Showing {{shown}} of {{total}} relevant public repository.',
          showingMany: 'Showing {{shown}} of {{total}} relevant public repositories.',
        },
        archive: {
          eyebrow: 'PROJECT ARCHIVE',
          title: 'Geospatial work, verified at source.',
          description:
            'Browse Shashank Hattalageri’s public GIS and remote-sensing projects. Open verified geospatial case studies for documented methods, datasets, and evidence.',
          githubProfile: 'GitHub profile',
          loading: 'Loading public GitHub repositories…',
          loadError: 'Projects could not be loaded',
          retry: 'Try again',
          empty:
            'No public geospatial repositories were found. Browse the GitHub profile for the latest repository list.',
          foundOne: '{{count}} relevant public repository found.',
          foundMany: '{{count}} relevant public repositories found.',
        },
        projectCard: {
          publicRepository: 'Public repository',
          technologies: 'Repository technologies',
          caseStudy: 'Case study',
          readCaseStudy: 'Read the {{title}} case study',
          viewRepository: 'View repository',
          openRepository: 'Open {{title}} repository on GitHub (opens in a new tab)',
        },
        notFound: {
          eyebrow: '404 / NOT FOUND',
          title: 'This page is not available.',
          returnProjects: 'Return to Projects',
        },
        caseStudyUi: {
          projectNotFound: 'PROJECT NOT FOUND',
          unavailable: 'This case study is not available.',
          back: 'Back to Projects',
          openRepository: 'Open GitHub repository',
          overviewEyebrow: '01 / PROJECT OVERVIEW',
          overviewTitle: 'The question behind the analysis.',
          problemStatement: 'PROBLEM STATEMENT',
          objective: 'OBJECTIVE',
          documentedObjectives: 'Documented objectives',
          dataEyebrow: '02 / DATA',
          dataTitle: 'Study area and inputs.',
          methodologyEyebrow: '03 / METHODOLOGY',
          methodologyTitle: 'From imagery to mapped indicators.',
          resultsEyebrow: '04 / RESULTS & EVIDENCE',
          resultsTitle: 'What the repository shows.',
          sourceNote: 'Source verification note',
          screenshotsEyebrow: '05 / MAPS & SCREENSHOTS',
          screenshotsTitle: 'Visual evidence from the project.',
          demoEyebrow: '06 / PROJECT DEMO',
          demoTitle: 'Watch the repository demo.',
          videoAvailable: 'Video file available in the public repository',
          videoUnsupported: 'Your browser does not support embedded video.',
          openVideo: 'Open video file',
          demoLabel: '{{title}} project demo',
          attributionNote:
            'Google Earth Engine and basemap attribution remains visible in the original screenshot.',
        },
        geospatial: {
          eyebrow: '07 / INTERACTIVE GEOSPATIAL EXPERIENCE',
          title: 'Explore the places behind the projects.',
          description:
            'Rotate the globe or explore a project-location map. Markers show approximate city centers, not project boundaries or measured results.',
          factsEyebrow: 'VERIFIED PROJECT FACTS',
          factsTitle: 'A few documented details.',
          factsNote:
            'Values come from the inspected project scripts and case studies; no accuracy score or unreported area totals are shown.',
          factStudies: 'Verified Mysuru case studies',
          factIndices: 'Indices implemented in the reviewed script',
          factScale: 'Area-calculation scale in the change script',
          factYears: 'NDVI comparison years',
          earthTitle: 'Interactive 3D Earth',
          earthDescription:
            'Drag to rotate, use the scroll wheel or controls to zoom, and select a marker to focus a city.',
          earthLoading: 'Loading the 3D Earth on demand…',
          earthError: 'The 3D Earth could not be loaded in this browser.',
          earthStatus: 'Preparing the interactive globe…',
          earthSelect: 'Focus the globe on {{location}}',
          zoomIn: 'Zoom in',
          zoomOut: 'Zoom out',
          mapTitle: 'Project location map',
          mapDescription:
            'Pan, zoom, switch the basemap, and select a marker for location notes and available case studies.',
          mapLoading: 'Loading the interactive location map…',
          mapError: 'The interactive map could not be loaded.',
          tileError:
            'A basemap tile could not be loaded. Switch layers or try again later.',
          standardBase: 'Standard map · OpenStreetMap',
          satelliteBase: 'Satellite imagery · NASA GIBS',
          approximateLocations:
            'Location pins are approximate city-center references only; they do not represent project AOIs.',
          streetAttribution: '© OpenStreetMap contributors',
          satelliteAttribution: 'NASA EOSDIS Global Imagery Browse Services (GIBS)',
          locations: {
            mysuru: {
              name: 'Mysuru, Karnataka',
              globeLabel: 'Mysuru',
              description:
                'Two repository-verified case studies are available. This pin marks the city area only, not project boundaries.',
            },
            delhi: {
              name: 'Delhi, India',
              globeLabel: 'Delhi',
              description:
                'City-level locator only. No charging-station inventory, counts, or results are represented on this map.',
            },
            gadag: {
              name: 'Gadag, Karnataka',
              globeLabel: 'Gadag',
              description:
                'Portfolio location only. This pin does not represent a project study-area boundary.',
            },
          },
        },
        common: {
          home: 'Return to homepage',
        },
      },
    },
    kn: {
      translation: {
        navigation: {
          sections: 'ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವಿಭಾಗಗಳು',
          social: 'ಸಾಮಾಜಿಕ ಪ್ರೊಫೈಲ್‌ಗಳು',
          about: 'ನನ್ನ ಬಗ್ಗೆ',
          skills: 'ಕೌಶಲ್ಯಗಳು',
          projects: 'ಯೋಜನೆಗಳು',
          education: 'ಶಿಕ್ಷಣ',
          experience: 'ಅನುಭವ',
          resume: 'ರೆಸ್ಯೂಮ್',
          certifications: 'ಪ್ರಮಾಣಪತ್ರಗಳು',
          contact: 'ಸಂಪರ್ಕ',
          language: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
          openMenu: 'ವಿಭಾಗಗಳ ಮೆನು ತೆರೆಯಿರಿ',
          closeMenu: 'ವಿಭಾಗಗಳ ಮೆನು ಮುಚ್ಚಿ',
          home: 'ಶಶಾಂಕ್ ಜಿಯೋಇಂಟೆಲಿಜೆನ್ಸ್, ಮುಖಪುಟ',
        },
        hero: {
          specialty: 'GIS · ದೂರಸಂವೇದನೆ · ಭೂ ವೀಕ್ಷಣೆ',
          line1: 'ಬುದ್ಧಿವಂತ',
          line2: 'ಭೂಸ್ಥಳಿಕ',
          line3: 'ಪರಿಹಾರಗಳ',
          line4: 'ನಿರ್ಮಾಣ',
          disciplines:
            'GIS / ದೂರಸಂವೇದನೆ / ಭೂ ವೀಕ್ಷಣೆ / ಭೂಸ್ಥಳಿಕ ಅಭಿವೃದ್ಧಿ',
          introduction:
            'B.Sc. Computer Science with Geo-Informatics (Honours) ವಿದ್ಯಾರ್ಥಿ. GIS, ಉಪಗ್ರಹ ಚಿತ್ರಗಳು ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್ ಮೂಲಕ ಭೌಗೋಳಿಕ ಮಾಹಿತಿಯನ್ನು ಉಪಯುಕ್ತ ಒಳನೋಟವಾಗಿ ಪರಿವರ್ತಿಸುವುದನ್ನು ಅನ್ವೇಷಿಸುತ್ತಿದ್ದೇನೆ.',
          locationLabel: 'ಸ್ಥಳ',
          location: 'ಗದಗ, ಭಾರತ',
          focusLabel: 'ಆಸಕ್ತಿ',
          focus: 'ಭೂ ವೀಕ್ಷಣೆ',
          exploreProjects: 'ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
          viewResume: 'ರೆಸ್ಯೂಮ್ ವೀಕ್ಷಿಸಿ',
          resumePending: 'PDF ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ',
          contactMe: 'ಸಂಪರ್ಕಿಸಿ',
          globeTitle: 'ಭೂಸ್ಥಳಿಕ ಗೋಳದ ಚಿತ್ರಣ',
          globeDescription:
            'ಅಕ್ಷಾಂಶ, ರೇಖಾಂಶ ರೇಖೆಗಳು ಮತ್ತು ಹೊಳೆಯುವ ಗುರುತುಗಳನ್ನು ಹೊಂದಿರುವ ಅಲಂಕಾರಿಕ ಗೋಳ. ಇದು ನಕ್ಷೆಯಲ್ಲ ಅಥವಾ ಅಳತೆ ಮಾಡಿದ ದತ್ತಾಂಶವಲ್ಲ.',
          expectedGraduation: 'ನಿರೀಕ್ಷಿತ ಪದವಿ ವರ್ಷ',
          internship: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಕ ಇಂಟರ್ನ್‌ಶಿಪ್',
          region: 'ಕರ್ನಾಟಕ, ಭಾರತ',
          spatialThinking: 'GEO · ಸ್ಥಳೀಯ ಚಿಂತನೆ',
        },
        about: {
          eyebrow: '01 / ನನ್ನ ಬಗ್ಗೆ',
          title: 'ಭೂಗೋಳದ ನೆಲೆಯಲ್ಲಿ, ಮುಂದಿನ ಸಾಧ್ಯತೆಗಳ ಬಗ್ಗೆ ಕುತೂಹಲ.',
          description:
            'ಜಿಯೋ-ಇನ್ಫಾರ್ಮ್ಯಾಟಿಕ್ಸ್ ಜೊತೆಗೆ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಅಧ್ಯಯನ ಮಾಡುತ್ತಿದ್ದು, ಭೂಸ್ಥಳಿಕ ಮಾಹಿತಿಯನ್ನು ಉಪಯುಕ್ತವಾಗಿಸುವ ಸಾಧನಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಆಸಕ್ತಿ ಬೆಳೆಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ.',
          paragraph1:
            'ಗದಗದ MGRDPR University ನಲ್ಲಿ B.Sc. Computer Science with Geo-Informatics (Honours) ಪದವಿ ಓದುತ್ತಿದ್ದೇನೆ. ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ಅಂಕ 77.9%; 2027ರಲ್ಲಿ ಪದವಿ ಪೂರ್ಣಗೊಳ್ಳುವ ನಿರೀಕ್ಷೆಯಿದೆ.',
          paragraph2:
            'GIS, ದೂರಸಂವೇದನೆ, ಭೂ ವೀಕ್ಷಣೆ ಮತ್ತು ಭೂಸ್ಥಳಿಕ ಅಭಿವೃದ್ಧಿಯಲ್ಲಿ ಆಸಕ್ತಿ ಹೊಂದಿದ್ದೇನೆ. ಶೈಕ್ಷಣಿಕ ಕೆಲಸ, ಯೋಜನೆಗಳು ಮತ್ತು ಚಿತ್ರ ವಿಶ್ಲೇಷಕ ಇಂಟರ್ನ್‌ಶಿಪ್ ಮೂಲಕ ಪ್ರಾಯೋಗಿಕ ಅನುಭವ ಬೆಳೆಸುತ್ತಿದ್ದೇನೆ.',
          objectiveLabel: 'ವೃತ್ತಿ ಗುರಿ',
          objective:
            'ಶೈಕ್ಷಣಿಕ ಹಿನ್ನೆಲೆ, ಇಂಟರ್ನ್‌ಶಿಪ್ ಅನುಭವ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಭೂಸ್ಥಳಿಕ ಯೋಜನೆಗಳ ಕೆಲಸವನ್ನು ಬಳಸಿಕೊಳ್ಳಲು ಪೂರ್ಣಕಾಲಿಕ GIS ಆರಂಭಿಕ ಹುದ್ದೆಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇನೆ.',
        },
        skills: {
          eyebrow: '02 / ತಾಂತ್ರಿಕ ಕೌಶಲ್ಯಗಳು',
          title: 'ಬೆಳೆಯುತ್ತಿರುವ ಭೂಸ್ಥಳಿಕ ಸಾಧನಸಂಪತ್ತು.',
          description:
            'GIS, ದೂರಸಂವೇದನೆ, ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು ವೆಬ್ ಮ್ಯಾಪಿಂಗ್‌ನ ಸಾಧನಗಳು ಹಾಗೂ ವಿಧಾನಗಳು.',
          categories: {
            gisSoftware: 'GIS ಸಾಫ್ಟ್‌ವೇರ್',
            remoteSensing: 'ದೂರಸಂವೇದನೆ',
            earthObservation: 'ಭೂ ವೀಕ್ಷಣೆ',
            programming: 'ಪ್ರೋಗ್ರಾಮಿಂಗ್',
            spatialAnalysis: 'ಸ್ಥಳೀಯ ವಿಶ್ಲೇಷಣೆ',
            mapping: 'ನಕ್ಷೆ ನಿರ್ಮಾಣ',
          },
        },
        credentials: {
          eyebrow: '03 / ಅನುಭವ ಮತ್ತು ಶಿಕ್ಷಣ',
          title: 'ಭೂಸ್ಥಳಿಕ ವೃತ್ತಿಗೆ ಭದ್ರ ಅಡಿಪಾಯ.',
          description:
            'ಪ್ರಸ್ತುತ ಪರಿಶೀಲಿಸಿದ ವಿವರಗಳೊಂದಿಗೆ ಶೈಕ್ಷಣಿಕ ತರಬೇತಿ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ಅನುಭವ.',
          internshipLabel: 'ಇಂಟರ್ನ್‌ಶಿಪ್',
          educationLabel: 'ಶಿಕ್ಷಣ',
          expected: 'ನಿರೀಕ್ಷಿತ {{year}}',
        },
        experience: { role: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಕ ಇಂಟರ್ನ್' },
        education: {
          currentScore: 'ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ಅಂಕ: {{score}}',
        },
        resume: {
          eyebrow: '04 / ರೆಸ್ಯೂಮ್',
          title: 'ನನ್ನ ಅನುಭವದ ಸ್ಪಷ್ಟ ಪರಿಚಯ.',
          description:
            'ನನ್ನ ಪರಿಶೀಲಿಸಿದ ರೆಸ್ಯೂಮ್ PDF ಇಲ್ಲಿ ಪೂರ್ವವೀಕ್ಷಿಸಲು, ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಲು ಅಥವಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಲಭ್ಯವಿದೆ.',
          summaryLabel: 'ವೃತ್ತಿಪರ ಸಾರಾಂಶ',
          summary:
            'ಗದಗದ MGRDPR University ನಲ್ಲಿ B.Sc. Computer Science with Geo-Informatics (Honours) ಓದುತ್ತಿದ್ದೇನೆ. ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ಅಂಕ 77.9% ಮತ್ತು 2027ರಲ್ಲಿ ಪದವಿ ಪೂರ್ಣಗೊಳ್ಳುವ ನಿರೀಕ್ಷೆಯಿದೆ. ಶೈಕ್ಷಣಿಕ ಕೆಲಸ, ಆಯ್ದ ಯೋಜನೆಗಳು ಮತ್ತು ಚಿತ್ರ ವಿಶ್ಲೇಷಕ ಇಂಟರ್ನ್‌ಶಿಪ್ ಮೂಲಕ GIS, ದೂರಸಂವೇದನೆ, ಭೂ ವೀಕ್ಷಣೆ ಹಾಗೂ ಭೂಸ್ಥಳಿಕ ಅಭಿವೃದ್ಧಿಯಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಅನುಭವ ಬೆಳೆಸುತ್ತಿದ್ದೇನೆ.',
          educationLabel: 'ಶಿಕ್ಷಣ',
          internshipLabel: 'ಇಂಟರ್ನ್‌ಶಿಪ್',
          skillsLabel: 'ತಾಂತ್ರಿಕ ಕೌಶಲ್ಯಗಳು',
          projectsLabel: 'ಆಯ್ದ GIS ಯೋಜನೆಗಳು',
          projectTechnologies: 'ಯೋಜನೆಯ ತಂತ್ರಜ್ಞಾನಗಳು',
          viewProject: 'ಯೋಜನಾ ಅಧ್ಯಯನ ವೀಕ್ಷಿಸಿ',
          previewTitle: 'ರೆಸ್ಯೂಮ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
          placeholderTitle: 'ರೆಸ್ಯೂಮ್ PDF ಲಭ್ಯವಿಲ್ಲ',
          placeholderDescription:
            'ರೆಸ್ಯೂಮ್ PDF ಲೋಡ್ ಆಗಲಿಲ್ಲ. /resume/Shashank_Hattalageri_Resume.pdf ನಲ್ಲಿ ಫೈಲ್ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
          configureHint:
            'ಬಂಡಲ್ ಮಾಡಿದ PDF public/resume/Shashank_Hattalageri_Resume.pdf ನಲ್ಲಿ ಇದೆ. PDF ಸ್ಥಳಾಂತರಿಸಿದರೆ ಮಾತ್ರ VITE_RESUME_PDF_PATH ಹೊಂದಿಸಿ.',
          download: 'ರೆಸ್ಯೂಮ್ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
          openPdf: 'ರೆಸ್ಯೂಮ್ PDF ತೆರೆಯಿರಿ',
          pending: 'PDF ಲಭ್ಯವಿಲ್ಲ',
          comingSoon: 'ರೆಸ್ಯೂಮ್ PDF ಲಭ್ಯವಿಲ್ಲ.',
        },
        certifications: {
          eyebrow: '05 / ಪ್ರಮಾಣಪತ್ರಗಳು',
          title: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಪ್ರಸ್ತುತಿಗಳು.',
          description:
            'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ PDF‌ಗಳನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಿ ಅಥವಾ ತೆರೆಯಿರಿ. ದಿನಾಂಕಗಳು ಮತ್ತು ಇತರ ವಿವರಗಳನ್ನು ಒದಗಿಸಿದಂತೆಯೇ ತೋರಿಸಲಾಗಿದೆ.',
          pdfPreview: '{{title}} ಪ್ರಮಾಣಪತ್ರ PDF ಪೂರ್ವವೀಕ್ಷಣೆ',
          items: {
            nationalSpaceDay: {
              title: 'ರಾಷ್ಟ್ರೀಯ ಬಾಹ್ಯಾಕಾಶ ದಿನ 2024 – ಪೋಸ್ಟರ್ ಪ್ರಸ್ತುತಿ ಸ್ಪರ್ಧೆ',
              issuer:
                'ಮಾನವ ಬಾಹ್ಯಾಕಾಶ ಯಾನ ಕೇಂದ್ರ, ಇಸ್ರೋ, ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಹಾಗೂ ಪಂಚಾಯತ್ ರಾಜ್ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಗದಗ',
              completionDate: '9 ಆಗಸ್ಟ್ 2024',
            },
            earthSessions: {
              title: 'Earth Sessions – ಭೂಮಿಯ ದತ್ತಾಂಶಕ್ಕಾಗಿ Python',
              issuer: 'Earth Sessions',
              completionDate: '24 ನವೆಂಬರ್ 2026',
            },
          },
          categories: {
            internship: 'ಇಂಟರ್ನ್‌ಶಿಪ್',
            gisTraining: 'GIS ತರಬೇತಿ',
          },
          role: 'ಪಾತ್ರ',
          startDate: 'ಪ್ರಾರಂಭ ದಿನಾಂಕ',
          endDate: 'ಮುಕ್ತಾಯ ದಿನಾಂಕ',
          completionDate: 'ಪೂರ್ಣಗೊಳಿಸಿದ ದಿನಾಂಕ',
          duration: 'ಅವಧಿ',
          viewCertificate: 'ಪ್ರಮಾಣಪತ್ರ ವೀಕ್ಷಿಸಿ',
          downloadCertificate: 'ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
          imageUnavailable: 'ಪ್ರಮಾಣಪತ್ರದ ಚಿತ್ರ ಇನ್ನೂ ಒದಗಿಸಿಲ್ಲ.',
          imageAlt: '{{title}} ಪ್ರಮಾಣಪತ್ರದ ಪೂರ್ವವೀಕ್ಷಣೆ',
          openPreview: '{{title}} ಪ್ರಮಾಣಪತ್ರದ ಪೂರ್ವವೀಕ್ಷಣೆ ತೆರೆಯಿರಿ',
          verifiedDate: 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ',
          viewCredential: 'ಪ್ರಮಾಣಪತ್ರ ವೀಕ್ಷಿಸಿ',
        },
        contact: {
          eyebrow: '08 / ಸಂಪರ್ಕ',
          title: 'ಭೂಸ್ಥಳಿಕ ಕೆಲಸದ ಕುರಿತು ಸಂಪರ್ಕಿಸೋಣ.',
          description:
            'GIS ಆರಂಭಿಕ ಹುದ್ದೆಗಳು, ಯೋಜನೆಗಳ ಚರ್ಚೆ ಅಥವಾ ವೃತ್ತಿಪರ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಕೆಳಗಿನ ಮಾರ್ಗಗಳಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.',
          email: 'ಇಮೇಲ್',
          phone: 'ದೂರವಾಣಿ',
          linkedin: 'LinkedIn',
          github: 'GitHub',
          name: 'SHASHANK HATTALAGERI',
          emailAction: 'ಇಮೇಲ್ ಕಳುಹಿಸಿ',
          phoneAction: 'ಶಶಾಂಕ್ ಅವರಿಗೆ ಕರೆ ಮಾಡಿ',
          profileAction: 'ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ',
        },
        projects: {
          eyebrow: '06 / ಆಯ್ದ ಯೋಜನೆಗಳು',
          title: 'ನೈಜ ಸ್ಥಳಗಳು ಮತ್ತು ನೈಜ ದತ್ತಾಂಶ ಆಧಾರಿತ ಕೆಲಸ.',
          description:
            'GitHub‌ನ ಸಾರ್ವಜನಿಕ ಭೂಸ್ಥಳಿಕ ರೆಪೊಸಿಟರಿಗಳ ನೇರ ಆಯ್ಕೆ. ಸಾರಾಂಶಗಳು ರೆಪೊಸಿಟರಿ ಮಾಹಿತಿ ಮತ್ತು README ಆಧಾರಿತವಾಗಿವೆ.',
          allRepositories: 'ಎಲ್ಲಾ ರೆಪೊಸಿಟರಿಗಳು',
          loading: 'ಸಾರ್ವಜನಿಕ GitHub ರೆಪೊಸಿಟರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
          loadError: 'ಯೋಜನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
          retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
          empty:
            'ಸಾರ್ವಜನಿಕ ಭೂಸ್ಥಳಿಕ ರೆಪೊಸಿಟರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇತ್ತೀಚಿನ ಪಟ್ಟಿಗಾಗಿ GitHub ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ.',
          showingOne:
            'ಸಂಬಂಧಿತ ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿಯಲ್ಲಿ {{shown}} ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
          showingMany:
            '{{total}} ಸಂಬಂಧಿತ ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿಗಳಲ್ಲಿ {{shown}} ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
        },
        archive: {
          eyebrow: 'ಯೋಜನೆಗಳ ಸಂಗ್ರಹ',
          title: 'ಮೂಲಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿದ ಭೂಸ್ಥಳಿಕ ಕೆಲಸ.',
          description:
            'Shashank Hattalageri ಅವರ ಸಾರ್ವಜನಿಕ GIS ಮತ್ತು ದೂರಸಂವೇದನೆ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ. ವಿಧಾನಗಳು, ಡೇಟಾಸೆಟ್‌ಗಳು ಮತ್ತು ಸಾಕ್ಷ್ಯಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿದ ಭೂಸ್ಥಳಿಕ ಯೋಜನಾ ಅಧ್ಯಯನಗಳನ್ನು ತೆರೆಯಿರಿ.',
          githubProfile: 'GitHub ಪ್ರೊಫೈಲ್',
          loading: 'ಸಾರ್ವಜನಿಕ GitHub ರೆಪೊಸಿಟರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
          loadError: 'ಯೋಜನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
          retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
          empty:
            'ಸಾರ್ವಜನಿಕ ಭೂಸ್ಥಳಿಕ ರೆಪೊಸಿಟರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇತ್ತೀಚಿನ ಪಟ್ಟಿಗಾಗಿ GitHub ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ.',
          foundOne: '{{count}} ಸಂಬಂಧಿತ ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿ ಕಂಡುಬಂದಿದೆ.',
          foundMany: '{{count}} ಸಂಬಂಧಿತ ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿಗಳು ಕಂಡುಬಂದಿವೆ.',
        },
        projectCard: {
          publicRepository: 'ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿ',
          technologies: 'ರೆಪೊಸಿಟರಿ ತಂತ್ರಜ್ಞಾನಗಳು',
          caseStudy: 'ಯೋಜನಾ ಅಧ್ಯಯನ',
          readCaseStudy: '{{title}} ಯೋಜನಾ ಅಧ್ಯಯನ ಓದಿ',
          viewRepository: 'ರೆಪೊಸಿಟರಿ ವೀಕ್ಷಿಸಿ',
          openRepository:
            'GitHub‌ನಲ್ಲಿ {{title}} ರೆಪೊಸಿಟರಿ ತೆರೆಯಿರಿ (ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ)',
        },
        notFound: {
          eyebrow: '404 / ಕಂಡುಬಂದಿಲ್ಲ',
          title: 'ಈ ಪುಟ ಲಭ್ಯವಿಲ್ಲ.',
          returnProjects: 'ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
        },
        caseStudyUi: {
          projectNotFound: 'ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ',
          unavailable: 'ಈ ಯೋಜನಾ ಅಧ್ಯಯನ ಲಭ್ಯವಿಲ್ಲ.',
          back: 'ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
          openRepository: 'GitHub ರೆಪೊಸಿಟರಿ ತೆರೆಯಿರಿ',
          overviewEyebrow: '01 / ಯೋಜನೆಯ ಅವಲೋಕನ',
          overviewTitle: 'ವಿಶ್ಲೇಷಣೆಯ ಹಿಂದಿನ ಪ್ರಶ್ನೆ.',
          problemStatement: 'ಸಮಸ್ಯೆಯ ವಿವರಣೆ',
          objective: 'ಉದ್ದೇಶ',
          documentedObjectives: 'ದಾಖಲಿಸಿದ ಉದ್ದೇಶಗಳು',
          dataEyebrow: '02 / ದತ್ತಾಂಶ',
          dataTitle: 'ಅಧ್ಯಯನ ಪ್ರದೇಶ ಮತ್ತು ಒಳಾಂಶಗಳು.',
          methodologyEyebrow: '03 / ವಿಧಾನ',
          methodologyTitle: 'ಚಿತ್ರಗಳಿಂದ ನಕ್ಷೆಯ ಸೂಚಕಗಳವರೆಗೆ.',
          resultsEyebrow: '04 / ಫಲಿತಾಂಶ ಮತ್ತು ಸಾಕ್ಷ್ಯ',
          resultsTitle: 'ರೆಪೊಸಿಟರಿ ತೋರಿಸುವುದು.',
          sourceNote: 'ಮೂಲ ಪರಿಶೀಲನೆ ಸೂಚನೆ',
          screenshotsEyebrow: '05 / ನಕ್ಷೆಗಳು ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು',
          screenshotsTitle: 'ಯೋಜನೆಯ ದೃಶ್ಯ ಸಾಕ್ಷ್ಯ.',
          demoEyebrow: '06 / ಯೋಜನೆಯ ಡೆಮೊ',
          demoTitle: 'ರೆಪೊಸಿಟರಿ ಡೆಮೊ ವೀಕ್ಷಿಸಿ.',
          videoAvailable: 'ಸಾರ್ವಜನಿಕ ರೆಪೊಸಿಟರಿಯಲ್ಲಿ ವೀಡಿಯೊ ಲಭ್ಯವಿದೆ',
          videoUnsupported: 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಎಂಬೆಡ್ ಮಾಡಿದ ವೀಡಿಯೊವನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.',
          openVideo: 'ವೀಡಿಯೊ ಫೈಲ್ ತೆರೆಯಿರಿ',
          demoLabel: '{{title}} ಯೋಜನೆಯ ಡೆಮೊ',
          attributionNote:
            'ಮೂಲ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ನಲ್ಲಿ Google Earth Engine ಮತ್ತು ಬೇಸ್‌ಮ್ಯಾಪ್ ಉಲ್ಲೇಖ ಗೋಚರಿಸುತ್ತದೆ.',
        },
        geospatial: {
          eyebrow: '07 / ಸಂವಾದಾತ್ಮಕ ಭೂಸ್ಥಳಿಕ ಅನುಭವ',
          title: 'ಯೋಜನೆಗಳ ಹಿಂದಿರುವ ಸ್ಥಳಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
          description:
            'ಗೋಳವನ್ನು ತಿರುಗಿಸಿ ಅಥವಾ ಯೋಜನಾ ಸ್ಥಳಗಳ ನಕ್ಷೆಯನ್ನು ವೀಕ್ಷಿಸಿ. ಗುರುತುಗಳು ಅಂದಾಜು ನಗರ ಕೇಂದ್ರಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ; ಯೋಜನೆಯ ಗಡಿಗಳನ್ನಾಗಲಿ ಅಳತೆ ಫಲಿತಾಂಶಗಳನ್ನಾಗಲಿ ಅಲ್ಲ.',
          factsEyebrow: 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನಾ ಸಂಗತಿಗಳು',
          factsTitle: 'ದಾಖಲಾದ ಕೆಲವು ವಿವರಗಳು.',
          factsNote:
            'ಮೌಲ್ಯಗಳು ಪರಿಶೀಲಿಸಿದ ಯೋಜನಾ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು ಮತ್ತು ಅಧ್ಯಯನಗಳಿಂದ ಬಂದಿವೆ; ದೃಢೀಕರಿಸದ ನಿಖರತೆ ಅಥವಾ ಪ್ರಕಟಿಸದ ವಿಸ್ತೀರ್ಣಗಳನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ.',
          factStudies: 'ಪರಿಶೀಲಿಸಿದ ಮೈಸೂರು ಯೋಜನಾ ಅಧ್ಯಯನಗಳು',
          factIndices: 'ಪರಿಶೀಲಿಸಿದ ಸ್ಕ್ರಿಪ್ಟ್‌ನಲ್ಲಿರುವ ಸೂಚ್ಯಂಕಗಳು',
          factScale: 'ಬದಲಾವಣೆ ವಿಶ್ಲೇಷಣೆಯ ವಿಸ್ತೀರ್ಣ ಲೆಕ್ಕದ ಪ್ರಮಾಣ',
          factYears: 'NDVI ಹೋಲಿಕೆಯ ವರ್ಷಗಳು',
          earthTitle: 'ಸಂವಾದಾತ್ಮಕ 3D ಭೂಗೋಳ',
          earthDescription:
            'ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ, ಜೂಮ್ ಮಾಡಲು ಸ್ಕ್ರಾಲ್ ವೀಲ್ ಅಥವಾ ನಿಯಂತ್ರಣಗಳನ್ನು ಬಳಸಿ, ನಗರವನ್ನು ಕೇಂದ್ರೀಕರಿಸಲು ಗುರುತನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
          earthLoading: 'ಅಗತ್ಯವಾದಾಗ 3D ಭೂಗೋಳವನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
          earthError: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ 3D ಭೂಗೋಳವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
          earthStatus: 'ಸಂವಾದಾತ್ಮಕ ಗೋಳವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…',
          earthSelect: 'ಗೋಳವನ್ನು {{location}} ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸಿ',
          zoomIn: 'ಹತ್ತಿರಕ್ಕೆ ಜೂಮ್ ಮಾಡಿ',
          zoomOut: 'ದೂರಕ್ಕೆ ಜೂಮ್ ಮಾಡಿ',
          mapTitle: 'ಯೋಜನಾ ಸ್ಥಳಗಳ ನಕ್ಷೆ',
          mapDescription:
            'ನಕ್ಷೆಯನ್ನು ಸರಿಸಿ, ಜೂಮ್ ಮಾಡಿ, ಬೇಸ್‌ಮ್ಯಾಪ್ ಬದಲಿಸಿ ಮತ್ತು ಸ್ಥಳದ ಮಾಹಿತಿ ಹಾಗೂ ಲಭ್ಯವಿರುವ ಅಧ್ಯಯನಗಳಿಗಾಗಿ ಗುರುತನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
          mapLoading: 'ಸಂವಾದಾತ್ಮಕ ಸ್ಥಳ ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
          mapError: 'ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
          tileError:
            'ಬೇಸ್‌ಮ್ಯಾಪ್ ಟೈಲ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಪದರ ಬದಲಿಸಿ ಅಥವಾ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
          standardBase: 'ಸಾಮಾನ್ಯ ನಕ್ಷೆ · OpenStreetMap',
          satelliteBase: 'ಉಪಗ್ರಹ ಚಿತ್ರಣ · NASA GIBS',
          approximateLocations:
            'ಗುರುತುಗಳು ಅಂದಾಜು ನಗರ-ಕೇಂದ್ರದ ಸ್ಥಳಗಳನ್ನು ಮಾತ್ರ ಸೂಚಿಸುತ್ತವೆ; ಯೋಜನಾ ಅಧ್ಯಯನ ಪ್ರದೇಶಗಳನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.',
          streetAttribution: '© OpenStreetMap ಕೊಡುಗೆದಾರರು',
          satelliteAttribution: 'NASA EOSDIS Global Imagery Browse Services (GIBS)',
          locations: {
            mysuru: {
              name: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
              globeLabel: 'ಮೈಸೂರು',
              description:
                'ರೆಪೊಸಿಟರಿಯಿಂದ ಪರಿಶೀಲಿಸಿದ ಎರಡು ಯೋಜನಾ ಅಧ್ಯಯನಗಳಿವೆ. ಈ ಗುರುತು ನಗರ ಪ್ರದೇಶವನ್ನು ಮಾತ್ರ ಸೂಚಿಸುತ್ತದೆ; ಯೋಜನಾ ಗಡಿಗಳನ್ನು ಅಲ್ಲ.',
            },
            delhi: {
              name: 'ದೆಹಲಿ, ಭಾರತ',
              globeLabel: 'ದೆಹಲಿ',
              description:
                'ನಗರ ಮಟ್ಟದ ಸ್ಥಳ ಗುರುತು ಮಾತ್ರ. ಚಾರ್ಜಿಂಗ್ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ, ಸಂಖ್ಯೆ ಅಥವಾ ಫಲಿತಾಂಶಗಳನ್ನು ಈ ನಕ್ಷೆ ತೋರಿಸುವುದಿಲ್ಲ.',
            },
            gadag: {
              name: 'ಗದಗ, ಕರ್ನಾಟಕ',
              globeLabel: 'ಗದಗ',
              description:
                'ಪೋರ್ಟ್‌ಫೋಲಿಯೊದ ಸ್ಥಳ ಮಾತ್ರ. ಈ ಗುರುತು ಯೋಜನಾ ಅಧ್ಯಯನ ಪ್ರದೇಶದ ಗಡಿಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.',
            },
          },
        },
        common: {
          home: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
        },
      },
    },
    hi: {
      translation: {
        navigation: {
          sections: 'पोर्टफ़ोलियो अनुभाग',
          social: 'सोशल प्रोफ़ाइल',
          about: 'परिचय',
          skills: 'कौशल',
          projects: 'प्रोजेक्ट',
          education: 'शिक्षा',
          experience: 'अनुभव',
          resume: 'रिज़्यूमे',
          certifications: 'प्रमाणपत्र',
          contact: 'संपर्क',
          language: 'भाषा चुनें',
          openMenu: 'अनुभाग मेनू खोलें',
          closeMenu: 'अनुभाग मेनू बंद करें',
          home: 'शशांक जियोइंटेलिजेंस, होम',
        },
        hero: {
          specialty: 'GIS · रिमोट सेंसिंग · पृथ्वी अवलोकन',
          line1: 'बुद्धिमान',
          line2: 'भू-स्थानिक',
          line3: 'समाधानों',
          line4: 'का निर्माण',
          disciplines:
            'GIS / रिमोट सेंसिंग / पृथ्वी अवलोकन / भू-स्थानिक विकास',
          introduction:
            'B.Sc. Computer Science with Geo-Informatics (Honours) का विद्यार्थी, जो GIS, उपग्रह चित्रों और सॉफ़्टवेयर के माध्यम से भौगोलिक डेटा को उपयोगी जानकारी में बदलने के तरीके खोज रहा है।',
          locationLabel: 'स्थान',
          location: 'गदग, भारत',
          focusLabel: 'रुचि',
          focus: 'पृथ्वी अवलोकन',
          exploreProjects: 'प्रोजेक्ट देखें',
          viewResume: 'रिज़्यूमे देखें',
          resumePending: 'PDF उपलब्ध नहीं',
          contactMe: 'संपर्क करें',
          globeTitle: 'भू-स्थानिक ग्लोब का चित्रण',
          globeDescription:
            'अक्षांश-देशांतर रेखाओं और चमकते संकेतों वाला सजावटी ग्लोब। यह नक्शा या मापा गया डेटा नहीं है।',
          expectedGraduation: 'अपेक्षित स्नातक वर्ष',
          internship: 'इमेज एनालिस्ट इंटर्नशिप',
          region: 'कर्नाटक, भारत',
          spatialThinking: 'GEO · स्थानिक सोच',
        },
        about: {
          eyebrow: '01 / परिचय',
          title: 'भूगोल में आधार, आगे की संभावनाओं में रुचि।',
          description:
            'मैं जियो-इन्फॉर्मेटिक्स के साथ कंप्यूटर साइंस पढ़ रहा हूँ और उन उपकरणों व विश्लेषण में रुचि विकसित कर रहा हूँ जो भू-स्थानिक जानकारी को उपयोगी बनाते हैं।',
          paragraph1:
            'मैं Gadag स्थित MGRDPR University में B.Sc. Computer Science with Geo-Informatics (Honours) की पढ़ाई कर रहा हूँ। मेरा वर्तमान शैक्षणिक स्कोर 77.9% है और 2027 में स्नातक होने की अपेक्षा है।',
          paragraph2:
            'मेरी रुचियों में GIS, रिमोट सेंसिंग, पृथ्वी अवलोकन और भू-स्थानिक विकास शामिल हैं। अकादमिक काम, प्रोजेक्ट और इमेज एनालिस्ट इंटर्नशिप के ज़रिए व्यावहारिक अनुभव बना रहा हूँ।',
          objectiveLabel: 'करियर उद्देश्य',
          objective:
            'अपनी शैक्षणिक पृष्ठभूमि, इंटर्नशिप अनुभव और व्यावहारिक भू-स्थानिक प्रोजेक्ट कार्य का उपयोग करने के लिए GIS फ्रेशर की पूर्णकालिक भूमिकाएँ तलाश रहा हूँ।',
        },
        skills: {
          eyebrow: '02 / तकनीकी कौशल',
          title: 'लगातार विकसित होता भू-स्थानिक टूलकिट।',
          description:
            'GIS, रिमोट सेंसिंग, प्रोग्रामिंग और वेब मैपिंग के उपकरण और तरीके।',
          categories: {
            gisSoftware: 'GIS सॉफ़्टवेयर',
            remoteSensing: 'रिमोट सेंसिंग',
            earthObservation: 'पृथ्वी अवलोकन',
            programming: 'प्रोग्रामिंग',
            spatialAnalysis: 'स्थानिक विश्लेषण',
            mapping: 'मानचित्रण',
          },
        },
        credentials: {
          eyebrow: '03 / अनुभव और शिक्षा',
          title: 'भू-स्थानिक कार्य के लिए मज़बूत आधार।',
          description:
            'अभी तक सत्यापित विवरणों के साथ अकादमिक प्रशिक्षण और इंटर्नशिप अनुभव।',
          internshipLabel: 'इंटर्नशिप',
          educationLabel: 'शिक्षा',
          expected: 'अपेक्षित {{year}}',
        },
        experience: { role: 'इमेज एनालिस्ट इंटर्न' },
        education: {
          currentScore: 'वर्तमान शैक्षणिक स्कोर: {{score}}',
        },
        resume: {
          eyebrow: '04 / रिज़्यूमे',
          title: 'मेरे अनुभव की स्पष्ट झलक।',
          description:
            'मेरा सत्यापित रिज़्यूमे PDF यहाँ पूर्वावलोकन, नए टैब में खोलने या डाउनलोड करने के लिए उपलब्ध है।',
          summaryLabel: 'पेशेवर परिचय',
          summary:
            'Gadag स्थित MGRDPR University में B.Sc. Computer Science with Geo-Informatics (Honours) का विद्यार्थी। वर्तमान शैक्षणिक स्कोर 77.9% है और 2027 में स्नातक होने की अपेक्षा है। शैक्षणिक कार्य, चुने हुए प्रोजेक्ट और Image Analyst इंटर्नशिप के माध्यम से GIS, रिमोट सेंसिंग, पृथ्वी अवलोकन और भू-स्थानिक विकास में व्यावहारिक अनुभव बना रहा हूँ।',
          educationLabel: 'शिक्षा',
          internshipLabel: 'इंटर्नशिप',
          skillsLabel: 'तकनीकी कौशल',
          projectsLabel: 'चुने हुए GIS प्रोजेक्ट',
          projectTechnologies: 'प्रोजेक्ट तकनीकें',
          viewProject: 'प्रोजेक्ट केस स्टडी देखें',
          previewTitle: 'रिज़्यूमे पूर्वावलोकन',
          placeholderTitle: 'रिज़्यूमे PDF उपलब्ध नहीं है',
          placeholderDescription:
            'रिज़्यूमे PDF लोड नहीं हो सका। जाँचें कि फ़ाइल /resume/Shashank_Hattalageri_Resume.pdf पर मौजूद है।',
          configureHint:
            'बंडल किया गया PDF public/resume/Shashank_Hattalageri_Resume.pdf पर है। PDF को स्थानांतरित करने पर ही VITE_RESUME_PDF_PATH बदलें।',
          download: 'रिज़्यूमे PDF डाउनलोड करें',
          openPdf: 'रिज़्यूमे PDF खोलें',
          pending: 'PDF उपलब्ध नहीं',
          comingSoon: 'रिज़्यूमे PDF उपलब्ध नहीं है।',
        },
        certifications: {
          eyebrow: '05 / प्रमाणपत्र',
          title: 'प्रमाणपत्र और प्रस्तुतियाँ।',
          description:
            'अपलोड किए गए प्रमाणपत्र PDF का पूर्वावलोकन करें या खोलें। तिथियाँ और अन्य विवरण दिए गए अनुसार दिखाए गए हैं।',
          pdfPreview: '{{title}} प्रमाणपत्र PDF पूर्वावलोकन',
          items: {
            nationalSpaceDay: {
              title: 'राष्ट्रीय अंतरिक्ष दिवस 2024 – पोस्टर प्रस्तुति प्रतियोगिता',
              issuer:
                'मानव अंतरिक्ष उड़ान केंद्र, इसरो, बेंगलुरु एवं कर्नाटक राज्य ग्रामीण विकास एवं पंचायत राज विश्वविद्यालय, गदग',
              completionDate: '9 अगस्त 2024',
            },
            earthSessions: {
              title: 'Earth Sessions – पृथ्वी डेटा के लिए Python',
              issuer: 'Earth Sessions',
              completionDate: '24 नवंबर 2026',
            },
          },
          categories: {
            internship: 'इंटर्नशिप',
            gisTraining: 'GIS प्रशिक्षण',
          },
          role: 'भूमिका',
          startDate: 'आरंभ तिथि',
          endDate: 'समाप्ति तिथि',
          completionDate: 'पूरा करने की तिथि',
          duration: 'अवधि',
          viewCertificate: 'प्रमाणपत्र देखें',
          downloadCertificate: 'प्रमाणपत्र डाउनलोड करें',
          imageUnavailable: 'प्रमाणपत्र की छवि अभी उपलब्ध नहीं है।',
          imageAlt: '{{title}} प्रमाणपत्र पूर्वावलोकन',
          openPreview: '{{title}} प्रमाणपत्र पूर्वावलोकन खोलें',
          verifiedDate: 'सत्यापन तिथि',
          viewCredential: 'प्रमाणपत्र देखें',
        },
        contact: {
          eyebrow: '08 / संपर्क',
          title: 'भू-स्थानिक कार्य पर बात करें।',
          description:
            'GIS फ्रेशर अवसरों, प्रोजेक्ट चर्चा या पेशेवर संपर्क के लिए इनमें से किसी माध्यम से संपर्क करें।',
          email: 'ईमेल',
          phone: 'फ़ोन',
          linkedin: 'LinkedIn',
          github: 'GitHub',
          name: 'SHASHANK HATTALAGERI',
          emailAction: 'ईमेल भेजें',
          phoneAction: 'शशांक को कॉल करें',
          profileAction: 'प्रोफ़ाइल खोलें',
        },
        projects: {
          eyebrow: '06 / चुनिंदा प्रोजेक्ट',
          title: 'वास्तविक स्थानों और वास्तविक डेटा पर आधारित काम।',
          description:
            'GitHub के सार्वजनिक भू-स्थानिक रिपॉज़िटरी का लाइव चयन। सारांश रिपॉज़िटरी की जानकारी और README पर आधारित हैं।',
          allRepositories: 'सभी रिपॉज़िटरी',
          loading: 'सार्वजनिक GitHub रिपॉज़िटरी लोड हो रही हैं…',
          loadError: 'प्रोजेक्ट लोड नहीं हो सके',
          retry: 'फिर से कोशिश करें',
          empty:
            'कोई सार्वजनिक भू-स्थानिक रिपॉज़िटरी नहीं मिली। नवीनतम सूची के लिए GitHub प्रोफ़ाइल देखें।',
          showingOne:
            '{{total}} प्रासंगिक सार्वजनिक रिपॉज़िटरी में से {{shown}} दिखाई जा रही है।',
          showingMany:
            '{{total}} प्रासंगिक सार्वजनिक रिपॉज़िटरी में से {{shown}} दिखाई जा रही हैं।',
        },
        archive: {
          eyebrow: 'प्रोजेक्ट संग्रह',
          title: 'स्रोत से सत्यापित भू-स्थानिक कार्य।',
          description:
            'Shashank Hattalageri के सार्वजनिक GIS और रिमोट सेंसिंग प्रोजेक्ट देखें। तरीकों, डेटासेट और साक्ष्यों के लिए सत्यापित भू-स्थानिक केस स्टडी खोलें।',
          githubProfile: 'GitHub प्रोफ़ाइल',
          loading: 'सार्वजनिक GitHub रिपॉज़िटरी लोड हो रही हैं…',
          loadError: 'प्रोजेक्ट लोड नहीं हो सके',
          retry: 'फिर से कोशिश करें',
          empty:
            'कोई सार्वजनिक भू-स्थानिक रिपॉज़िटरी नहीं मिली। नवीनतम सूची के लिए GitHub प्रोफ़ाइल देखें।',
          foundOne: '{{count}} प्रासंगिक सार्वजनिक रिपॉज़िटरी मिली।',
          foundMany: '{{count}} प्रासंगिक सार्वजनिक रिपॉज़िटरी मिलीं।',
        },
        projectCard: {
          publicRepository: 'सार्वजनिक रिपॉज़िटरी',
          technologies: 'रिपॉज़िटरी की तकनीकें',
          caseStudy: 'केस स्टडी',
          readCaseStudy: '{{title}} की केस स्टडी पढ़ें',
          viewRepository: 'रिपॉज़िटरी देखें',
          openRepository:
            'GitHub पर {{title}} रिपॉज़िटरी खोलें (नए टैब में खुलेगी)',
        },
        notFound: {
          eyebrow: '404 / नहीं मिला',
          title: 'यह पेज उपलब्ध नहीं है।',
          returnProjects: 'प्रोजेक्ट पर लौटें',
        },
        caseStudyUi: {
          projectNotFound: 'प्रोजेक्ट नहीं मिला',
          unavailable: 'यह केस स्टडी उपलब्ध नहीं है।',
          back: 'प्रोजेक्ट पर लौटें',
          openRepository: 'GitHub रिपॉज़िटरी खोलें',
          overviewEyebrow: '01 / प्रोजेक्ट परिचय',
          overviewTitle: 'विश्लेषण के पीछे का सवाल।',
          problemStatement: 'समस्या विवरण',
          objective: 'उद्देश्य',
          documentedObjectives: 'दर्ज किए गए उद्देश्य',
          dataEyebrow: '02 / डेटा',
          dataTitle: 'अध्ययन क्षेत्र और इनपुट।',
          methodologyEyebrow: '03 / कार्यविधि',
          methodologyTitle: 'चित्रों से मानचित्रित संकेतकों तक।',
          resultsEyebrow: '04 / परिणाम और साक्ष्य',
          resultsTitle: 'रिपॉज़िटरी क्या दिखाती है।',
          sourceNote: 'स्रोत सत्यापन टिप्पणी',
          screenshotsEyebrow: '05 / मानचित्र और स्क्रीनशॉट',
          screenshotsTitle: 'प्रोजेक्ट के दृश्य साक्ष्य।',
          demoEyebrow: '06 / प्रोजेक्ट डेमो',
          demoTitle: 'रिपॉज़िटरी डेमो देखें।',
          videoAvailable: 'सार्वजनिक रिपॉज़िटरी में वीडियो फ़ाइल उपलब्ध है',
          videoUnsupported: 'आपका ब्राउज़र एम्बेडेड वीडियो का समर्थन नहीं करता।',
          openVideo: 'वीडियो फ़ाइल खोलें',
          demoLabel: '{{title}} प्रोजेक्ट डेमो',
          attributionNote:
            'मूल स्क्रीनशॉट में Google Earth Engine और बेसमैप का श्रेय दिखाई देता है।',
        },
        geospatial: {
          eyebrow: '07 / इंटरैक्टिव भू-स्थानिक अनुभव',
          title: 'प्रोजेक्ट के पीछे की जगहें देखें।',
          description:
            'ग्लोब घुमाएँ या प्रोजेक्ट स्थानों का नक्शा देखें। पिन शहर के अनुमानित केंद्र दिखाते हैं, प्रोजेक्ट की सीमाएँ या मापे गए परिणाम नहीं।',
          factsEyebrow: 'सत्यापित प्रोजेक्ट तथ्य',
          factsTitle: 'कुछ दर्ज विवरण।',
          factsNote:
            'मान निरीक्षित प्रोजेक्ट स्क्रिप्ट और केस स्टडी से लिए गए हैं; अप्रमाणित सटीकता या अप्रकाशित क्षेत्रफल नहीं दिखाए गए हैं।',
          factStudies: 'सत्यापित मैसूरु केस स्टडी',
          factIndices: 'समीक्षित स्क्रिप्ट में लागू सूचकांक',
          factScale: 'परिवर्तन स्क्रिप्ट में क्षेत्रफल गणना का पैमाना',
          factYears: 'NDVI तुलना के वर्ष',
          earthTitle: 'इंटरैक्टिव 3D पृथ्वी',
          earthDescription:
            'घुमाने के लिए ड्रैग करें, ज़ूम के लिए स्क्रोल व्हील या नियंत्रण इस्तेमाल करें, और शहर पर जाने के लिए उसका पिन चुनें।',
          earthLoading: 'ज़रूरत पड़ने पर 3D पृथ्वी लोड हो रही है…',
          earthError: 'इस ब्राउज़र में 3D पृथ्वी लोड नहीं हो सकी।',
          earthStatus: 'इंटरैक्टिव ग्लोब तैयार हो रहा है…',
          earthSelect: 'ग्लोब को {{location}} पर केंद्रित करें',
          zoomIn: 'ज़ूम इन करें',
          zoomOut: 'ज़ूम आउट करें',
          mapTitle: 'प्रोजेक्ट स्थानों का नक्शा',
          mapDescription:
            'पैन और ज़ूम करें, बेसमैप बदलें, और स्थान की जानकारी व उपलब्ध केस स्टडी के लिए पिन चुनें।',
          mapLoading: 'इंटरैक्टिव स्थान नक्शा लोड हो रहा है…',
          mapError: 'इंटरैक्टिव नक्शा लोड नहीं हो सका।',
          tileError:
            'बेसमैप टाइल लोड नहीं हुई। दूसरी लेयर चुनें या बाद में फिर कोशिश करें।',
          standardBase: 'सामान्य नक्शा · OpenStreetMap',
          satelliteBase: 'उपग्रह चित्र · NASA GIBS',
          approximateLocations:
            'पिन केवल शहर-केंद्र के अनुमानित स्थान हैं; ये प्रोजेक्ट अध्ययन क्षेत्र नहीं दर्शाते।',
          streetAttribution: '© OpenStreetMap योगदानकर्ता',
          satelliteAttribution: 'NASA EOSDIS Global Imagery Browse Services (GIBS)',
          locations: {
            mysuru: {
              name: 'मैसूरु, कर्नाटक',
              globeLabel: 'मैसूरु',
              description:
                'रिपॉज़िटरी से सत्यापित दो केस स्टडी उपलब्ध हैं। यह पिन केवल शहर का क्षेत्र दिखाता है, प्रोजेक्ट सीमा नहीं।',
            },
            delhi: {
              name: 'दिल्ली, भारत',
              globeLabel: 'दिल्ली',
              description:
                'केवल शहर-स्तरीय स्थान चिह्न। इस नक्शे में चार्जिंग स्टेशनों की सूची, संख्या या परिणाम नहीं दिखाए गए हैं।',
            },
            gadag: {
              name: 'गदग, कर्नाटक',
              globeLabel: 'गदग',
              description:
                'केवल पोर्टफ़ोलियो का स्थान। यह पिन किसी प्रोजेक्ट अध्ययन क्षेत्र की सीमा नहीं दर्शाता।',
            },
          },
        },
        common: {
          home: 'होमपेज पर लौटें',
        },
      },
    },
  },
  lng: getSavedLanguage(),
  fallbackLng: 'en',
  supportedLngs: supportedLanguages,
  interpolation: { escapeValue: false },
})

document.documentElement.lang = i18n.resolvedLanguage ?? 'en'

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
  try {
    window.localStorage.setItem(languageStorageKey, language)
  } catch (error) {
    console.warn('Could not save the selected portfolio language.', error)
  }
})

export default i18n
