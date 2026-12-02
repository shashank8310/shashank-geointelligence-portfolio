import { motion } from 'framer-motion'
import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import {
  education,
  internship,
  skillGroups,
} from '../data/portfolioProfile'

function AboutSection() {
  const { t } = useTranslation()

  return (
    <motion.section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          titleId="about-title"
          description={t('about.description')}
        />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5 text-sm leading-7 text-slate-300 sm:text-base">
            <p>
              {t('about.paragraph1')}
            </p>
            <p>
              {t('about.paragraph2')}
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-200/10 bg-gradient-to-br from-blue-500/[0.08] to-cyan-300/[0.03] p-5 sm:p-6">
            <div className="flex items-start gap-5">
              <img
                src="/images/profile.webp"
                alt="Portrait of Shashank Hattalageri"
                width={1080}
                height={1138}
                loading="lazy"
                decoding="async"
                className="size-24 shrink-0 rounded-2xl border border-cyan-200/20 object-cover object-[50%_32%] shadow-[0_12px_30px_rgba(0,217,255,0.10)] sm:size-28"
              />
              <div className="min-w-0">
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-cyan-300">
                  {t('about.objectiveLabel')}
                </p>
                <p className="text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                  “{t('about.objective')}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function SkillsSection() {
  const { t } = useTranslation()

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#09182b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          titleId="skills-title"
          description={t('skills.description')}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.nameKey}
              className="rounded-2xl border border-white/[0.08] bg-[#0b1c31] p-5 transition hover:border-cyan-300/25 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-lg border border-cyan-300/15 bg-cyan-300/[0.06] font-mono text-xs text-cyan-200">
                  0{index + 1}
                </span>
                <h3 className="text-sm font-semibold text-slate-100">
                  {t(`skills.categories.${group.nameKey}`)}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

function EducationExperienceSection() {
  const { t } = useTranslation()

  return (
    <section
      aria-labelledby="credentials-title"
      className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('credentials.eyebrow')}
          title={t('credentials.title')}
          titleId="credentials-title"
          description={t('credentials.description')}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <motion.article
            id="experience"
            aria-labelledby="experience-title"
            className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-cyan-300">
                  {t('credentials.internshipLabel')}
                </p>
                <h3 id="experience-title" className="text-xl font-semibold text-white">
                  {t('experience.role')}
                </h3>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                <BriefcaseBusiness aria-hidden="true" size={19} />
              </span>
            </div>
            <p className="text-base font-medium text-slate-200">
              {internship.organization}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" size={15} className="text-cyan-300" />
                {internship.period}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={15} className="text-cyan-300" />
                {internship.location}
              </span>
            </div>
          </motion.article>

          <motion.article
            id="education"
            aria-labelledby="education-title"
            className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-6 sm:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-cyan-300">
                  {t('credentials.educationLabel')}
                </p>
                <h3 id="education-title" className="text-xl font-semibold text-white">
                  {education.degree}
                </h3>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200">
                <GraduationCap aria-hidden="true" size={20} />
              </span>
            </div>
            <p className="text-base font-medium text-slate-200">
              {education.institution}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" size={15} className="text-cyan-300" />
                {t('credentials.expected', {
                  year: education.expectedGraduation,
                })}
              </span>
              <span>
                {t('education.currentScore', {
                  score: education.currentAcademicScore,
                })}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={15} className="text-cyan-300" />
                {education.location}
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

function ProfileSections() {
  return (
    <>
      <AboutSection />
      <SkillsSection />
      <EducationExperienceSection />
    </>
  )
}

export default ProfileSections
