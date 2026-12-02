import { useEffect, useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { divIcon } from 'leaflet'
import {
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getProjectCaseStudy } from '../data/projectCaseStudies'
import { projectLocations } from '../data/projectLocations'
import './LeafletProjectMap.css'
import 'leaflet/dist/leaflet.css'

function FitProjectLocations() {
  const map = useMap()

  useEffect(() => {
    const latitudes = projectLocations.map(({ latitude }) => latitude)
    const longitudes = projectLocations.map(({ longitude }) => longitude)
    const bounds: [[number, number], [number, number]] = [
      [Math.min(...latitudes), Math.min(...longitudes)],
      [Math.max(...latitudes), Math.max(...longitudes)],
    ]

    map.fitBounds(
      bounds,
      { padding: [28, 28], maxZoom: 5 },
    )
  }, [map])

  return null
}

function MapZoomControls() {
  const map = useMap()
  const { t } = useTranslation()

  return (
    <div className="absolute left-3 top-3 z-[1000] flex flex-col gap-2">
      <button
        type="button"
        onClick={() => map.zoomIn()}
        aria-label={t('geospatial.zoomIn')}
        className="grid size-10 place-items-center rounded-lg border border-white/15 bg-[#071426]/90 text-white shadow-lg transition hover:border-cyan-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      >
        <Plus aria-hidden="true" size={18} />
      </button>
      <button
        type="button"
        onClick={() => map.zoomOut()}
        aria-label={t('geospatial.zoomOut')}
        className="grid size-10 place-items-center rounded-lg border border-white/15 bg-[#071426]/90 text-white shadow-lg transition hover:border-cyan-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      >
        <Minus aria-hidden="true" size={18} />
      </button>
    </div>
  )
}

function LeafletProjectMap() {
  const { t } = useTranslation()
  const [tileError, setTileError] = useState(false)
  const tileEventHandlers = useMemo(
    () => ({
      tileload: () => setTileError(false),
      tileerror: () => setTileError(true),
    }),
    [],
  )
  const markerIcons = useMemo(
    () =>
      Object.fromEntries(
        projectLocations.map((location) => [
          location.id,
          divIcon({
            className: `project-location-marker project-location-marker--${location.id}`,
            html: '<span aria-hidden="true"></span>',
            iconSize: [20, 20],
            iconAnchor: [10, 10],
          }),
        ]),
      ),
    [],
  )

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-white/10">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={4}
          minZoom={3}
          maxZoom={13}
          scrollWheelZoom
          zoomControl={false}
          className="h-[22rem] w-full sm:h-[29rem]"
          aria-label={t('geospatial.mapTitle')}
        >
          <FitProjectLocations />
          <MapZoomControls />
          <LayersControl position="topright">
            <LayersControl.BaseLayer
              checked
              name={t('geospatial.standardBase')}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                eventHandlers={tileEventHandlers}
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name={t('geospatial.satelliteBase')}>
              <TileLayer
                attribution='<a href="https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/global-imagery-browse-services-gibs">NASA EOSDIS GIBS</a>'
                url="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_CorrectedReflectance_TrueColor/default/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpeg"
                maxNativeZoom={9}
                maxZoom={13}
                eventHandlers={tileEventHandlers}
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          {projectLocations.map((location) => (
            <Marker
              key={location.id}
              position={[location.latitude, location.longitude]}
              title={t(`geospatial.locations.${location.id}.name`)}
              alt={t(`geospatial.locations.${location.id}.name`)}
              icon={markerIcons[location.id]}
            >
              <Tooltip direction="top" offset={[0, -8]}>
                {t(`geospatial.locations.${location.id}.name`)}
              </Tooltip>
              <Popup>
                <div className="max-w-60">
                  <h3 className="font-semibold">
                    {t(`geospatial.locations.${location.id}.name`)}
                  </h3>
                  <p className="mt-1 text-xs leading-5">
                    {t(`geospatial.locations.${location.id}.description`)}
                  </p>
                  {location.caseStudySlugs.map((slug) => {
                    const caseStudy = getProjectCaseStudy(slug)
                    return caseStudy ? (
                      <Link
                        key={slug}
                        to={`/projects/${slug}`}
                        className="mt-2 block text-xs font-medium"
                      >
                        {caseStudy.title}
                      </Link>
                    ) : null
                  })}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        {tileError && (
          <div
            role="alert"
            className="absolute left-3 right-3 top-3 z-[1000] rounded-lg border border-amber-200/20 bg-[#071426]/95 px-3 py-2 text-xs text-amber-100 shadow-lg"
          >
            {t('geospatial.tileError')}
          </div>
        )}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-400">
        {t('geospatial.approximateLocations')}
      </p>
      <p className="mt-1 text-[11px] leading-5 text-slate-400">
        {t('geospatial.streetAttribution')} ·{' '}
        {t('geospatial.satelliteAttribution')}
      </p>
    </div>
  )
}

export default LeafletProjectMap
