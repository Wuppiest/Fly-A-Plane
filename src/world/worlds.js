// The two maps: "Festland" (Germany and its neighbours, 1:4) and "Insel"
// (the original procedural island). Everything that differs between them is
// described here; World, Scenery and the menu read it.
import { GEO } from './geodata.js';
import { Terrain } from './terrain.js';
import { IslandTerrain, ISLAND_SIZE } from './islandTerrain.js';
import { AIRPORT_DEFS, LANDMARKS, ll } from './region.js';

const U = GEO.proj.unit;
const metres = (pts) => pts.map((v) => v * U);

const ISLAND_AIRPORTS = [
  { id: 'SFI', name: 'Sonnenfeld International', city: 'Sonnenfeld', x: 1750, z: 3750, heading: 75, length: 2200, width: 40, surface: 'asphalt', size: 'large', side: 1, extra: [] },
  { id: 'SEH', name: 'Seehafen', city: 'Seehafen', x: 10250, z: -750, heading: 45, length: 1200, width: 25, surface: 'asphalt', size: 'medium', side: -1, extra: [] },
  { id: 'TNT', name: 'Tannental', city: 'Tannental', x: -8500, z: -1750, heading: 135, length: 950, width: 22, surface: 'asphalt', size: 'medium', side: 1, extra: [] },
  { id: 'ADH', name: 'Adlerhorst', city: 'Bergflugplatz', x: 3250, z: -3000, heading: 105, length: 700, width: 22, surface: 'grass', size: 'small', side: 1, extra: [] },
  { id: 'MWI', name: 'Möweninsel', city: 'Insel im Südosten', x: 12600, z: 12200, heading: 100, length: 700, width: 22, surface: 'grass', size: 'small', side: -1, extra: [] },
];

export const WORLDS = {
  de: {
    id: 'de',
    name: 'Festland',
    title: 'Deutschland',
    desc: 'Deutschland & Nachbarländer · 22 Flughäfen · Maßstab 1:4',
    loading: 'Deutschland wird erzeugt …',
    size: 232000,
    seaFloor: -60,
    createTerrain: () => new Terrain(7),
    airports: AIRPORT_DEFS,
    menuAirport: 'FRA',
    menuOffset: [2600, -1800],
    villages: { grid: 900, prob: 0.6 },
    lines: () => [
      ...GEO.roads.map((r) => ({ cls: r.c, pts: metres(r.pts) })),
      ...GEO.rails.map((pts) => ({ cls: 5, pts: metres(pts) })),
    ],
    rivers: () => GEO.rivers.map((r) => ({ w: r.w, name: r.name, pts: metres(r.pts) })),
    landmarks: LANDMARKS.filter((l) => l.type !== 'summit').map((l) => ({ ...l, ...ll(l.lon, l.lat) })),
    lighthouses: () => [[8.6464, 54.3714], [13.4319, 54.6797], [8.2717, 54.9997], [7.0, 53.71], [11.43, 54.12]].map(([lon, lat]) => ll(lon, lat)),
    boatAreas: [[7.6, 54.2, 9000, 18], [10.9, 54.45, 9000, 14], [12.5, 54.5, 9000, 10], [9.35, 47.6, 3500, 8], [12.45, 47.87, 1500, 4], [12.65, 53.45, 1500, 3], [4.9, 52.7, 6000, 8]]
      .map(([lon, lat, R, n]) => ({ ...ll(lon, lat), R, n })),
    /** wind turbines per 8 km chunk: lots in the flat north, few in the south */
    turbines: (x, z) => {
      const lat = 51 - z / GEO.proj.kz;
      return lat > 52.4 ? 1 : lat > 51.3 ? 0.55 : lat > 49.8 ? 0.3 : 0.1;
    },
    tutorial: true,
  },
  island: {
    id: 'island',
    name: 'Insel',
    title: 'Insel',
    desc: 'Die Ferieninsel · 32 × 32 km · 5 Flugplätze',
    loading: 'Die Insel wird erzeugt …',
    size: ISLAND_SIZE,
    seaFloor: -140,
    createTerrain: () => new IslandTerrain(7),
    airports: ISLAND_AIRPORTS,
    menuAirport: 'SFI',
    menuOffset: [1400, -1500],
    villages: { grid: 1500, prob: 0.42 },
    lines: () => [
      { cls: 2, pts: [-600, 6300, 1200, 5600, 4200, 4600, 7000, 3600, 9600, 2200, 11500, 900] },
      { cls: 2, pts: [-600, 6300, -2500, 3000, -4500, 0, -6500, -2500, -8900, -4200] },
      { cls: 3, pts: [3300, 4500, 3200, 1500, 3000, -600, 3250, -2500] },
      { cls: 3, pts: [11500, 900, 10900, -300, 10250, -750] },
      { cls: 3, pts: [-8900, -4200, -8700, -2500] },
    ],
    rivers: () => [],
    landmarks: [],
    lighthouses: (t) => {
      for (let k = 0; k < 400; k++) {
        const x = -4000 + ((k * 7919) % 8000), z = 7000 + ((k * 104729) % 4000);
        const h = t.heightAt(x, z);
        if (h > 3 && h < 25) return [{ x, z }];
      }
      return [];
    },
    boatAreas: [{ x: 0, z: 0, R: 15500, n: 16 }],
    turbines: (x, z) => {
      const r = Math.hypot(x / 15500, z / 13000);
      return r > 0.45 && r < 0.8 ? 0.6 : 0;
    },
    tutorial: false,
  },
};

export const WORLD_LIST = [WORLDS.de, WORLDS.island];
