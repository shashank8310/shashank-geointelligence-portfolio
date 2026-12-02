import { useEffect, useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Cartesian2, ScreenSpaceEventHandler, Viewer } from 'cesium'
import { projectLocations } from '../data/projectLocations'
import 'cesium/Build/Cesium/Widgets/widgets.css'

function CesiumEarthView() {
  const { t } = useTranslation()
  const translationRef = useRef(t)
  const cesiumModuleRef = useRef<typeof import('cesium') | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Viewer | null>(null)
  const [viewerReady, setViewerReady] = useState(false)
  const [error, setError] = useState(false)
  const [selectedLocationId, setSelectedLocationId] = useState('mysuru')

  useEffect(() => {
    translationRef.current = t
  }, [t])

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }

    let cancelled = false
    let viewer: Viewer | null = null
    let clickHandler: ScreenSpaceEventHandler | null = null

    async function initializeGlobe(targetContainer: HTMLDivElement) {
      try {
        const Cesium = await import('cesium')
        if (cancelled) {
          return
        }
        cesiumModuleRef.current = Cesium

        viewer = new Cesium.Viewer(targetContainer, {
          animation: false,
          baseLayerPicker: false,
          baseLayer: false,
          terrainProvider: new Cesium.EllipsoidTerrainProvider(),
          geocoder: false,
          homeButton: false,
          sceneModePicker: false,
          navigationHelpButton: false,
          timeline: false,
          fullscreenButton: false,
          vrButton: false,
          infoBox: false,
          selectionIndicator: false,
          shouldAnimate: false,
        })
        viewer.imageryLayers.addImageryProvider(
          new Cesium.WebMapTileServiceImageryProvider({
            url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.jpeg',
            layer: 'BlueMarble_ShadedRelief_Bathymetry',
            style: 'default',
            tileMatrixSetID: 'GoogleMapsCompatible_Level8',
            tilingScheme: new Cesium.WebMercatorTilingScheme(),
            format: 'image/jpeg',
            maximumLevel: 8,
            credit: new Cesium.Credit('NASA EOSDIS GIBS'),
          }),
        )
        viewerRef.current = viewer
        viewer.resolutionScale = Math.min(window.devicePixelRatio || 1, 1.25)
        viewer.scene.backgroundColor =
          Cesium.Color.fromCssColorString('#071426')
        viewer.scene.globe.baseColor =
          Cesium.Color.fromCssColorString('#071426')
        viewer.scene.globe.enableLighting = false
        viewer.scene.requestRenderMode = true
        viewer.scene.maximumRenderTimeChange = Number.POSITIVE_INFINITY

        for (const location of projectLocations) {
          const name = translationRef.current(
            `geospatial.locations.${location.id}.name`,
          )
          const globeLabel = translationRef.current(
            `geospatial.locations.${location.id}.globeLabel`,
          )
          viewer.entities.add({
            id: location.id,
            name,
            position: Cesium.Cartesian3.fromDegrees(
              location.longitude,
              location.latitude,
            ),
            point: {
              pixelSize: 10,
              color: Cesium.Color.fromCssColorString(location.color),
              outlineColor: Cesium.Color.WHITE,
              outlineWidth: 2,
              disableDepthTestDistance: Number.POSITIVE_INFINITY,
            },
            label: {
              text: globeLabel,
              font: '500 13px Inter, sans-serif',
              fillColor: Cesium.Color.WHITE,
              outlineColor: Cesium.Color.fromCssColorString('#071426'),
              outlineWidth: 3,
              style: Cesium.LabelStyle.FILL_AND_OUTLINE,
              showBackground: true,
              backgroundColor: Cesium.Color.fromCssColorString(
                'rgba(7, 20, 38, 0.82)',
              ),
              pixelOffset: new Cesium.Cartesian2(
                location.id === 'gadag' ? -58 : 0,
                -16,
              ),
              disableDepthTestDistance: Number.POSITIVE_INFINITY,
            },
            properties: { locationId: location.id },
          })
        }

        clickHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
        clickHandler.setInputAction(
          (movement: { position: Cartesian2 }) => {
            if (!viewer || viewer.isDestroyed()) {
              return
            }
            const picked = viewer.scene.pick(movement.position)
            if (!Cesium.defined(picked) || !(picked.id instanceof Cesium.Entity)) {
              return
            }
            const location = projectLocations.find(
              ({ id }) => id === picked.id.id,
            )
            if (location) {
              setSelectedLocationId(location.id)
              void viewer.flyTo(picked.id, { duration: 1.2 })
            }
          },
          Cesium.ScreenSpaceEventType.LEFT_CLICK,
        )

        void viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(76.5, 20.5, 10_500_000),
          duration: 1.6,
        })
        setViewerReady(true)
      } catch (globeError) {
        console.error('Could not initialize the Cesium globe.', globeError)
        if (!cancelled) {
          setError(true)
        }
      }
    }

    void initializeGlobe(container)

    return () => {
      cancelled = true
      clickHandler?.destroy()
      viewerRef.current = null
      cesiumModuleRef.current = null
      if (viewer && !viewer.isDestroyed()) {
        viewer.destroy()
      }
    }
  }, [])

  useEffect(() => {
    const viewer = viewerRef.current
    const Cesium = cesiumModuleRef.current
    if (!viewer || !Cesium || viewer.isDestroyed()) {
      return
    }

    for (const location of projectLocations) {
      const marker = viewer.entities.getById(location.id)
      if (marker) {
        marker.name = t(`geospatial.locations.${location.id}.name`)
        if (marker.label) {
          marker.label.text = new Cesium.ConstantProperty(
            t(`geospatial.locations.${location.id}.globeLabel`),
          )
        }
      }
    }
    viewer.scene.requestRender()
  }, [t])

  const focusLocation = (locationId: string) => {
    setSelectedLocationId(locationId)
    const viewer = viewerRef.current
    const marker = viewer?.entities.getById(locationId)
    if (viewer && marker && !viewer.isDestroyed()) {
      void viewer.flyTo(marker, { duration: 1.2 })
    }
  }

  const selectedLocation = projectLocations.find(
    ({ id }) => id === selectedLocationId,
  )

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071426]">
        <div
          ref={containerRef}
          aria-label={t('geospatial.earthTitle')}
          className="h-[21rem] w-full sm:h-[29rem]"
        />

        {!viewerReady && !error && (
          <div
            role="status"
            className="absolute inset-0 grid place-items-center bg-[#071426]/80 px-5 text-center text-sm text-slate-300"
          >
            {t('geospatial.earthStatus')}
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="absolute inset-0 grid place-items-center bg-[#071426]/95 px-6 text-center text-sm text-slate-300"
          >
            {t('geospatial.earthError')}
          </div>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => viewerRef.current?.camera.zoomIn(1_000_000)}
            disabled={!viewerReady}
            aria-label={t('geospatial.zoomIn')}
            className="grid size-10 place-items-center rounded-lg border border-white/15 bg-[#071426]/90 text-white shadow-lg transition hover:border-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            onClick={() => viewerRef.current?.camera.zoomOut(1_000_000)}
            disabled={!viewerReady}
            aria-label={t('geospatial.zoomOut')}
            className="grid size-10 place-items-center rounded-lg border border-white/15 bg-[#071426]/90 text-white shadow-lg transition hover:border-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Minus aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {projectLocations.map((location) => {
          const label = t(`geospatial.locations.${location.id}.name`)
          return (
            <button
              key={location.id}
              type="button"
              onClick={() => focusLocation(location.id)}
              disabled={!viewerReady}
              aria-pressed={selectedLocationId === location.id}
              aria-label={t('geospatial.earthSelect', { location: label })}
              className={`min-h-10 rounded-full border px-3 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-50 ${
                selectedLocationId === location.id
                  ? 'border-cyan-300/50 bg-cyan-300/10 text-cyan-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-300/30'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {selectedLocation && (
        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0a1a2e] p-4">
          <h4 className="text-sm font-semibold text-white">
            {t(`geospatial.locations.${selectedLocation.id}.name`)}
          </h4>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            {t(`geospatial.locations.${selectedLocation.id}.description`)}
          </p>
        </div>
      )}
      <p className="mt-3 text-[11px] leading-5 text-slate-400">
        {t('geospatial.satelliteAttribution')}
      </p>
    </div>
  )
}

export default CesiumEarthView
