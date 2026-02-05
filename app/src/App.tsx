import Map, {
  Layer,
  NavigationControl,
  ScaleControl,
  Source,
  type LayerProps,
} from '@vis.gl/react-maplibre'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import './App.css'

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
  'source-layer': 'transportation',
  minzoom: 9,
  filter: ['in', ['get', 'class'], 'path', 'track', 'footway'],
  layout: {
    'line-cap': 'round',
    'line-join': 'round',
  },
  paint: {
    'line-color': '#f59e0b',
    'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1.2, 14, 3.2],
    'line-opacity': 0.9,
    'line-dasharray': [1.2, 0.8],
  },
}

function App() {
  return (
    <div className="app">
      <Map
        mapLib={maplibregl}
        mapStyle="https://demotiles.maplibre.org/style.json"
        initialViewState={initialViewState}
        terrain={{ source: 'dem', exaggeration: 1.35 }}
      >
        <Source
          id="dem"
          type="raster-dem"
          tiles={[
            'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
          ]}
          tileSize={256}
          maxzoom={14}
          attribution="Mapzen Terrain Tiles"
          encoding="terrarium"
        />
        <Layer {...hillshadeLayer} />

        <Source
          id="trails"
          type="vector"
          url="https://demotiles.maplibre.org/tiles/tiles.json"
        />
        <Layer {...trailsLayer} />

        <NavigationControl position="top-right" />
        <ScaleControl position="bottom-left" />
      </Map>

      <div className="map-overlay">
        <h1>Mont Blanc Massif</h1>
        <p>
          Open hiking routes are highlighted in amber, while hillshade and 3D
          terrain reveal the alpine relief around Chamonix.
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
