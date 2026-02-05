import Map, {
  Layer,
  NavigationControl,
  ScaleControl,
  Source,
  type LayerProps,
} from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import './App.css'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN

const initialViewState = {
  longitude: 6.865,
  latitude: 45.923,
  zoom: 11,
  pitch: 60,
  bearing: -20,
}

const hillshadeLayer: LayerProps = {
  id: 'mont-blanc-hillshade',
  type: 'hillshade',
  source: 'dem',
  paint: {
    'hillshade-exaggeration': 0.6,
    'hillshade-shadow-color': '#1f2937',
    'hillshade-highlight-color': '#f8fafc',
    'hillshade-accent-color': '#94a3b8',
  },
}

const trailsLayer: LayerProps = {
  id: 'hiking-trails',
  type: 'line',
  source: 'trails',
  'source-layer': 'road',
  minzoom: 10,
  filter: ['in', ['get', 'class'], 'path', 'track'],
  paint: {
    'line-color': '#f59e0b',
    'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1.2, 14, 3.2],
    'line-opacity': 0.9,
  },
}

function App() {
  return (
    <div className="app">
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        mapStyle="mapbox://styles/mapbox/outdoors-v12"
        initialViewState={initialViewState}
        terrain={{ source: 'dem', exaggeration: 1.35 }}
        fog={{}}
      >
        <Source
          id="dem"
          type="raster-dem"
          url="mapbox://mapbox.mapbox-terrain-dem-v1"
          tileSize={512}
          maxzoom={14}
        />
        <Layer {...hillshadeLayer} />

        <Source id="trails" type="vector" url="mapbox://mapbox.mapbox-streets-v8" />
        <Layer {...trailsLayer} />

        <NavigationControl position="top-right" />
        <ScaleControl position="bottom-left" />
      </Map>

      <div className="map-overlay">
        <h1>Mont Blanc Massif</h1>
        <p>
          Outdoor trails are highlighted in amber, while the hillshade layer
          reveals the alpine relief around Chamonix.
        </p>
        <div className="legend">
          <span className="legend-swatch" />
          <span>Hiking routes</span>
        </div>
      </div>
    </div>
  )
}

export default App
