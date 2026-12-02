import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { projectCaseStudies } from '../data/projectCaseStudies'

const CesiumEarthView = lazy(() => import('../components/CesiumEarthView'))
const LeafletProjectMap = lazy(() => import('../components/LeafletProjectMap'))

type VisualizationErrorBoundaryProps = {
  children: ReactNode
  fallback: ReactNode
}

type VisualizationErrorBoundaryState = {
  hasError: boolean
}

class VisualizationErrorBoundary extends Component<
  VisualizationErrorBoundaryProps,
  VisualizationErrorBoundaryState
> {
  state: VisualizationErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): VisualizationErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Interactive geospatial visualization failed.', error, errorInfo)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

type LazyVisualizationSlotProps = {
  children: ReactNode
  loadingLabel: string
  errorLabel: string
  className: string
}

function LazyVisualizationSlot({
  children,
  loadingLabel,
  errorLabel,
  className,
}: LazyVisualizationSlotProps) {
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const slotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) {
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '220px 0px' },
    )
    observer.observe(slot)

    return () => observer.disconnect()
  }, [])

  const placeholder = (message: string, role: 'status' | 'alert') => (
    <div
      role={role}
      className="grid h-[22rem] place-items-center rounded-xl border border-white/10 bg-[#071426] px-6 text-center text-sm text-slate-400 sm:h-[29rem]"
    >
      {message}
    </div>
  )

  return (
    <div ref={slotRef} className={className}>
      {shouldLoad ? (
        <VisualizationErrorBoundary
          fallback={placeholder(errorLabel, 'alert')}
        >
          <Suspense fallback={placeholder(loadingLabel, 'status')}>
            {children}
          </Suspense>
        </VisualizationErrorBoundary>
      ) : (
        placeholder(loadingLabel, 'status')
      )}
    </div>
  )
}

type AnimatedStatisticProps = {
  value: number
  suffix?: string
}

type VerifiedStatistic =
  | { value: number; label: string; suffix?: string }
  | { valueText: string; label: string }

function AnimatedStatistic({ value, suffix = '' }: AnimatedStatisticProps) {
  const countRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(countRef, { once: true, amount: 0.6 })
  const motionValue = useMotionValue(0)
  const roundedValue = useTransform(motionValue, (latest) =>
    Math.round(latest).toLocaleString(),
  )
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView) {
      return
    }
    if (reduceMotion) {
      motionValue.set(value)
      return
    }

    const animation = animate(motionValue, value, {
      duration: 1.15,
      ease: 'easeOut',
    })
    return () => animation.stop()
  }, [isInView, motionValue, reduceMotion, value])

  return (
    <span
      aria-label={`${value}${suffix}`}
      className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
    >
      <motion.span ref={countRef}>{roundedValue}</motion.span>
      {suffix}
    </span>
  )
}

function GeospatialExperienceSection() {
  const { t } = useTranslation()
  const verifiedMysuruStudies = projectCaseStudies.filter((project) =>
    project.repositoryName.startsWith('Mysuru-'),
  ).length
  const multiIndexStudy = projectCaseStudies.find(
    ({ slug }) => slug === 'mysuru-multi-index-satellite-analysis',
  )
  const changeStudy = projectCaseStudies.find(
    ({ slug }) => slug === 'mysuru-ndvi-change-detection',
  )
  const implementedIndices =
    multiIndexStudy?.technologies.filter((technology) =>
      ['NDVI', 'NDBI', 'SAVI'].includes(technology),
    ).length ?? 0
  const areaScale = changeStudy?.dataset
    .find(({ label }) => label === 'Area calculation scale')
    ?.value.match(/^(\d+)\s*metres?$/i)?.[1]
  const comparisonYears = changeStudy?.dataset
    .find(({ label }) => label === 'Analysis years')
    ?.value.match(/\b20\d{2}\b/g)

  const stats: VerifiedStatistic[] = []
  if (verifiedMysuruStudies > 0) {
    stats.push({
      value: verifiedMysuruStudies,
      label: t('geospatial.factStudies'),
    })
  }
  if (implementedIndices > 0) {
    stats.push({
      value: implementedIndices,
      label: t('geospatial.factIndices'),
    })
  }
  if (areaScale) {
    stats.push({
      value: Number(areaScale),
      suffix: ' m',
      label: t('geospatial.factScale'),
    })
  }
  if (comparisonYears?.length) {
    stats.push({
      valueText: comparisonYears.join(' / '),
      label: t('geospatial.factYears'),
    })
  }

  return (
    <section
      id="geospatial"
      aria-labelledby="geospatial-title"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#09182b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('geospatial.eyebrow')}
          title={t('geospatial.title')}
          titleId="geospatial-title"
          description={t('geospatial.description')}
        />

        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-cyan-300">
          {t('geospatial.factsEyebrow')}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-5"
            >
              {'valueText' in stat ? (
                <motion.p
                  initial={{ opacity: 0.35 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
                >
                  {stat.valueText}
                </motion.p>
              ) : (
                <AnimatedStatistic
                  value={stat.value}
                  suffix={stat.suffix}
                />
              )}
              <p className="mt-2 text-xs leading-5 text-slate-400">
                {stat.label}
              </p>
            </motion.article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-400">
          {t('geospatial.factsNote')}
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-4 sm:p-5">
            <div className="mb-4 px-1">
              <h3 className="text-lg font-semibold text-white">
                {t('geospatial.earthTitle')}
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                {t('geospatial.earthDescription')}
              </p>
            </div>
            <LazyVisualizationSlot
              className="min-w-0"
              loadingLabel={t('geospatial.earthLoading')}
              errorLabel={t('geospatial.earthError')}
            >
              <CesiumEarthView />
            </LazyVisualizationSlot>
          </article>

          <article className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#0a1a2e] p-4 sm:p-5">
            <div className="mb-4 px-1">
              <h3 className="text-lg font-semibold text-white">
                {t('geospatial.mapTitle')}
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                {t('geospatial.mapDescription')}
              </p>
            </div>
            <LazyVisualizationSlot
              className="min-w-0"
              loadingLabel={t('geospatial.mapLoading')}
              errorLabel={t('geospatial.mapError')}
            >
              <LeafletProjectMap />
            </LazyVisualizationSlot>
          </article>
        </div>
      </div>
    </section>
  )
}

export default GeospatialExperienceSection
