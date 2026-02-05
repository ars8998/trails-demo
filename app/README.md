# React + TypeScript + MapLibre GL

This project renders a 3D terrain view of the Mont Blanc massif using
MapLibre GL with open tiles. Hiking trails are highlighted on top of the
terrain hillshade to match the mountain hiking theme.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

## Map layers

- **Terrain**: Terrarium DEM tiles with 3D exaggeration.
- **Hillshade**: custom hillshade layer for relief.
- **Trails**: OpenMapTiles transportation layer filtered to hiking paths.

## PWA

The app is configured as a Progressive Web App. Build and preview to test
installability on mobile devices:

```bash
npm run build
npm run preview
```
