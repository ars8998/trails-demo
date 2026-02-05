# React + TypeScript + react-map-gl

This project renders a 3D terrain view of the Mont Blanc massif using
Mapbox Outdoors. Hiking trails are highlighted on top of the terrain
hillshade to match the mountain hiking theme.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file and add your Mapbox token:

```bash
VITE_MAPBOX_TOKEN=your_mapbox_token_here
```

You can copy the example file:

```bash
cp .env.example .env
```

3. Start the dev server:

```bash
npm run dev
```

## Map layers

- **Terrain**: Mapbox terrain DEM with 3D exaggeration.
- **Hillshade**: custom hillshade layer for relief.
- **Trails**: vector trails from Mapbox Streets filtered to hiking paths.
