// The world: Germany and its neighbours on a 1:4 map (all horizontal
// distances divided by 4; heights, runways, buildings and aircraft keep their
// real size). Coastline, lakes and rivers come from Natural Earth
// (geodata.js); mountain ranges, cities, airports and landmarks are placed at
// their real coordinates here.
import { GEO } from './geodata.js';

export const MAP_SCALE = 4;
export const WORLD_SIZE = 232000;
export const HALF = WORLD_SIZE / 2;
const { lat0, lon0, kx, kz } = GEO.proj;

/** longitude / latitude -> world x / z (metres, north = -z) */
export function ll(lon, lat) {
  return { x: (lon - lon0) * kx, z: -(lat - lat0) * kz };
}
/** world -> [lon, lat] */
export function toLonLat(x, z) {
  return [lon0 + x / kx, lat0 - z / kz];
}

// ---------------------------------------------------------------- relief
// broad plateau / lowland heights (lon, lat, metres), interpolated smoothly
export const PLATEAU = [
  // north sea coast, plains
  [4.5, 52.3, 0], [5.5, 52.6, 0], [6.5, 53.2, 2], [7.5, 53.4, 3], [8.5, 53.3, 3], [9.5, 53.6, 5], [10.5, 54.2, 20], [9.5, 54.6, 20],
  [11.5, 53.9, 30], [12.5, 54.1, 20], [13.5, 53.8, 30], [14.5, 53.5, 30], [15.5, 53.2, 60], [16.5, 52.8, 80], [16.5, 52.0, 90],
  [15.0, 52.3, 60], [13.4, 52.5, 40], [12.0, 52.7, 40], [11.0, 53.0, 40], [10.0, 53.0, 40], [9.0, 52.8, 30], [8.0, 52.8, 25],
  [7.0, 52.5, 30], [6.0, 52.0, 25], [5.2, 51.7, 10], [4.4, 51.2, 15], [4.4, 50.7, 60], [5.0, 50.5, 150], [5.8, 50.6, 250],
  [6.8, 51.0, 50], [6.9, 51.4, 50], [7.5, 51.6, 70], [8.5, 52.0, 100], [9.5, 52.3, 80], [10.5, 52.3, 90], [11.5, 52.0, 100],
  [12.5, 51.6, 110], [13.5, 51.7, 100], [14.5, 51.5, 140], [15.5, 51.4, 180], [16.5, 51.3, 150],
  // central uplands
  [6.0, 50.0, 400], [7.0, 50.1, 350], [7.5, 50.6, 280], [8.5, 50.6, 250], [9.5, 50.8, 280], [10.5, 51.1, 300], [11.5, 51.3, 180],
  [12.5, 50.9, 300], [13.5, 50.9, 280], [14.5, 50.5, 250], [15.5, 50.3, 350], [16.5, 50.0, 350], [8.6, 50.05, 110], [7.6, 50.35, 80],
  [8.4, 49.5, 100], [9.2, 49.9, 180], [10.0, 49.8, 280], [11.0, 49.6, 350], [12.0, 49.4, 400], [13.0, 49.6, 420], [14.0, 49.8, 450],
  [15.2, 49.5, 500], [16.2, 49.2, 300], [16.5, 48.4, 180], [7.0, 49.2, 250], [6.0, 49.0, 250], [5.0, 49.3, 250],
  // south
  [7.6, 48.6, 140], [7.6, 47.8, 250], [8.6, 48.6, 450], [9.3, 48.8, 250], [10.0, 48.7, 500], [10.5, 48.3, 480], [11.5, 48.3, 480],
  [12.5, 48.5, 400], [13.5, 48.4, 320], [14.5, 48.2, 300], [15.5, 48.3, 250], [8.0, 47.4, 400], [9.0, 47.6, 420], [10.0, 47.8, 620],
  [11.0, 47.8, 620], [12.0, 47.9, 550], [13.0, 48.0, 480], [14.0, 47.9, 450], [6.0, 47.3, 400], [7.0, 47.2, 450], [7.4, 46.95, 500],
  [9.5, 47.3, 450], [11.4, 47.27, 580], [12.5, 47.3, 600], [14.0, 47.4, 650], [15.5, 47.4, 500], [16.3, 47.9, 250], [5.0, 48.0, 300],
  [5.5, 46.9, 250], [9.3, 47.65, 400],
];

// mountain ranges: polyline (lon, lat), half width in real km, height above
// the plateau, ruggedness (0 rolling hills .. 1 sharp alpine ridges)
export const RANGES = [
  { name: 'Zentralalpen', pts: [[6.6, 46.6], [7.8, 46.5], [8.8, 46.6], [10.0, 46.85], [11.3, 47.0], [12.4, 47.1], [13.6, 47.15], [14.8, 47.3], [15.8, 47.55]], w: 45, h: 2300, rough: 1 },
  { name: 'Nördliche Kalkalpen', pts: [[9.6, 47.35], [10.6, 47.4], [11.2, 47.45], [12.0, 47.6], [12.9, 47.6], [13.8, 47.65], [15.0, 47.75], [15.9, 47.8]], w: 18, h: 1500, rough: 1 },
  { name: 'Voralpen', pts: [[7.0, 46.75], [8.0, 46.85], [9.2, 47.1]], w: 18, h: 1200, rough: 0.9 },
  { name: 'Jura', pts: [[5.6, 46.6], [6.3, 46.95], [7.0, 47.3], [8.2, 47.55]], w: 14, h: 750, rough: 0.5 },
  { name: 'Schwarzwald', pts: [[7.75, 47.65], [8.0, 47.9], [8.2, 48.3], [8.35, 48.7], [8.42, 48.9]], w: 17, h: 850, rough: 0.55 },
  { name: 'Vogesen', pts: [[6.9, 47.8], [7.1, 48.2], [7.2, 48.5], [7.4, 48.9]], w: 15, h: 850, rough: 0.55 },
  { name: 'Schwäbische Alb', pts: [[8.6, 48.05], [9.2, 48.3], [9.8, 48.55], [10.4, 48.8]], w: 14, h: 330, rough: 0.3 },
  { name: 'Bayerischer Wald', pts: [[12.3, 49.6], [12.9, 49.2], [13.4, 48.95], [13.9, 48.75], [14.3, 48.6]], w: 20, h: 750, rough: 0.5 },
  { name: 'Fichtelgebirge', pts: [[11.75, 50.0], [11.95, 50.08]], w: 12, h: 520, rough: 0.45 },
  { name: 'Erzgebirge', pts: [[12.2, 50.35], [12.9, 50.45], [13.6, 50.7], [14.0, 50.85]], w: 18, h: 620, rough: 0.4 },
  { name: 'Riesengebirge', pts: [[14.8, 50.85], [15.6, 50.75], [16.5, 50.4]], w: 18, h: 900, rough: 0.6 },
  { name: 'Thüringer Wald', pts: [[10.25, 50.95], [10.7, 50.7], [11.2, 50.5], [11.6, 50.4]], w: 10, h: 520, rough: 0.45 },
  { name: 'Harz', pts: [[10.35, 51.8], [10.62, 51.8], [11.2, 51.68]], w: 12, h: 640, rough: 0.5 },
  { name: 'Brocken', pts: [[10.6, 51.8], [10.63, 51.8]], w: 6, h: 320, rough: 0.3 },
  { name: 'Rhön', pts: [[9.85, 50.35], [9.97, 50.5]], w: 12, h: 520, rough: 0.35 },
  { name: 'Vogelsberg', pts: [[9.2, 50.48], [9.3, 50.52]], w: 15, h: 400, rough: 0.3 },
  { name: 'Spessart', pts: [[9.3, 49.95], [9.55, 50.1]], w: 14, h: 260, rough: 0.35 },
  { name: 'Odenwald', pts: [[8.8, 49.45], [9.05, 49.7]], w: 13, h: 330, rough: 0.4 },
  { name: 'Pfälzerwald', pts: [[7.7, 49.1], [7.95, 49.5]], w: 17, h: 330, rough: 0.45 },
  { name: 'Hunsrück', pts: [[6.75, 49.6], [7.3, 49.8], [7.7, 49.95]], w: 14, h: 380, rough: 0.35 },
  { name: 'Taunus', pts: [[7.95, 50.2], [8.45, 50.25], [8.65, 50.32]], w: 10, h: 450, rough: 0.4 },
  { name: 'Eifel', pts: [[6.3, 50.25], [6.8, 50.35], [7.1, 50.35]], w: 22, h: 340, rough: 0.35 },
  { name: 'Westerwald', pts: [[7.7, 50.55], [8.1, 50.65]], w: 16, h: 280, rough: 0.3 },
  { name: 'Sauerland', pts: [[7.6, 51.2], [8.2, 51.15], [8.55, 51.1]], w: 22, h: 440, rough: 0.4 },
  { name: 'Teutoburger Wald', pts: [[7.85, 52.22], [8.4, 52.0], [8.9, 51.8]], w: 6, h: 220, rough: 0.4 },
  { name: 'Weserbergland', pts: [[9.2, 51.75], [9.6, 52.0]], w: 18, h: 250, rough: 0.35 },
  { name: 'Ardennen', pts: [[5.2, 49.95], [5.8, 50.2], [6.3, 50.35]], w: 30, h: 280, rough: 0.3 },
  { name: 'Böhmisch-Mährische Höhe', pts: [[15.2, 49.3], [16.0, 49.5]], w: 40, h: 250, rough: 0.25 },
];

// ---------------------------------------------------------------- cities
// [name, lon, lat, radius (real km), skyline height class 0..3]
export const CITIES = [
  ['Berlin', 13.405, 52.52, 14, 2], ['Hamburg', 9.994, 53.551, 11, 2], ['München', 11.575, 48.137, 9, 2], ['Köln', 6.96, 50.938, 8, 2],
  ['Frankfurt', 8.682, 50.11, 7, 3], ['Stuttgart', 9.183, 48.776, 6, 2], ['Düsseldorf', 6.773, 51.227, 6, 2], ['Leipzig', 12.375, 51.34, 6, 1],
  ['Dortmund', 7.468, 51.514, 7, 1], ['Essen', 7.012, 51.456, 7, 1], ['Duisburg', 6.762, 51.434, 6, 1], ['Bochum', 7.216, 51.482, 5, 1],
  ['Gelsenkirchen', 7.086, 51.517, 4, 1], ['Bremen', 8.802, 53.079, 7, 1], ['Dresden', 13.737, 51.05, 7, 1], ['Hannover', 9.732, 52.375, 7, 1],
  ['Nürnberg', 11.077, 49.452, 6, 1], ['Bielefeld', 8.53, 52.03, 5, 1], ['Bonn', 7.098, 50.737, 4, 1], ['Münster', 7.626, 51.96, 4, 1],
  ['Mannheim', 8.466, 49.487, 4, 1], ['Karlsruhe', 8.404, 49.007, 4, 1], ['Wiesbaden', 8.24, 50.078, 4, 1], ['Mainz', 8.247, 49.993, 3, 1],
  ['Augsburg', 10.898, 48.37, 4, 1], ['Aachen', 6.084, 50.776, 4, 1], ['Kiel', 10.123, 54.323, 4, 1], ['Rostock', 12.099, 54.092, 4, 1],
  ['Lübeck', 10.687, 53.866, 3, 1], ['Magdeburg', 11.628, 52.12, 4, 1], ['Erfurt', 11.029, 50.978, 4, 1], ['Kassel', 9.48, 51.312, 4, 1],
  ['Freiburg', 7.842, 47.999, 3, 1], ['Regensburg', 12.102, 49.013, 3, 1], ['Würzburg', 9.954, 49.792, 3, 1], ['Braunschweig', 10.521, 52.269, 4, 1],
  ['Chemnitz', 12.925, 50.833, 4, 1], ['Halle', 11.97, 51.483, 3, 1], ['Saarbrücken', 6.997, 49.24, 4, 1], ['Potsdam', 13.065, 52.391, 3, 0],
  ['Osnabrück', 8.047, 52.279, 3, 0], ['Oldenburg', 8.214, 53.143, 3, 0], ['Ulm', 9.987, 48.401, 3, 1], ['Ingolstadt', 11.426, 48.766, 3, 0],
  ['Heidelberg', 8.672, 49.398, 3, 0], ['Göttingen', 9.916, 51.541, 2, 0], ['Trier', 6.637, 49.75, 2, 0], ['Konstanz', 9.175, 47.66, 2, 0],
  ['Passau', 13.461, 48.574, 2, 0], ['Garmisch-Partenkirchen', 11.095, 47.492, 1.5, 0], ['Flensburg', 9.437, 54.79, 2, 0], ['Schwerin', 11.401, 53.635, 2, 0],
  ['Koblenz', 7.598, 50.356, 2.5, 0], ['Darmstadt', 8.651, 49.872, 3, 0], ['Wolfsburg', 10.787, 52.423, 3, 0], ['Jena', 11.589, 50.927, 2, 0],
  ['Cottbus', 14.334, 51.756, 2.5, 0], ['Rosenheim', 12.128, 47.856, 2, 0], ['Kempten', 10.315, 47.726, 2, 0], ['Friedrichshafen', 9.479, 47.65, 1.8, 0],
  ['Westerland', 8.31, 54.907, 1.2, 0], ['Stralsund', 13.089, 54.309, 2, 0], ['Bergen auf Rügen', 13.43, 54.42, 1.2, 0],
  // neighbours
  ['Amsterdam', 4.895, 52.37, 8, 2], ['Rotterdam', 4.478, 51.924, 7, 2], ['Den Haag', 4.31, 52.08, 5, 1], ['Utrecht', 5.12, 52.09, 4, 1],
  ['Eindhoven', 5.47, 51.44, 3, 1], ['Brüssel', 4.357, 50.847, 8, 2], ['Antwerpen', 4.402, 51.219, 5, 1], ['Lüttich', 5.567, 50.633, 4, 1],
  ['Luxemburg', 6.13, 49.611, 3, 1], ['Straßburg', 7.752, 48.573, 4, 1], ['Metz', 6.18, 49.12, 3, 0], ['Nancy', 6.18, 48.69, 3, 0],
  ['Basel', 7.59, 47.56, 4, 1], ['Zürich', 8.541, 47.377, 6, 1], ['Bern', 7.447, 46.948, 3, 0], ['Luzern', 8.31, 47.05, 2, 0],
  ['Wien', 16.373, 48.208, 10, 2], ['Linz', 14.286, 48.306, 3, 1], ['Salzburg', 13.055, 47.81, 3, 0], ['Innsbruck', 11.404, 47.269, 3, 0],
  ['Prag', 14.437, 50.075, 9, 1], ['Pilsen', 13.377, 49.747, 3, 0], ['Brünn', 16.607, 49.195, 4, 1], ['Stettin', 14.553, 53.428, 4, 1],
  ['Posen', 16.93, 52.41, 5, 1], ['Groningen', 6.566, 53.219, 3, 0],
];

// ---------------------------------------------------------------- airports
// Real positions (airport reference point), elevation (m), main runway true
// heading, length and width. extra: parallel runways [lateral offset (m, +
// right of the main runway direction), along-runway offset, length, width].
// side: +1 terminal right of the main runway, -1 left.
const A = (id, name, city, lon, lat, elev, heading, length, width, size, side, extra = [], surface = 'asphalt') => {
  const p = ll(lon, lat);
  return { id, name, city, x: Math.round(p.x), z: Math.round(p.z), elev, heading, length, width, size, side, extra, surface };
};
export const AIRPORT_DEFS = [
  A('FRA', 'Frankfurt am Main', 'Frankfurt', 8.5622, 50.0379, 111, 69.4, 4000, 60, 'hub', -1, [[518, 0, 4000, 45], [-1400, -700, 2800, 45]]),
  A('MUC', 'München Franz Josef Strauß', 'München', 11.7861, 48.3538, 448, 82.3, 4000, 60, 'hub', 1, [[2300, 0, 4000, 60]]),
  A('BER', 'Berlin Brandenburg', 'Berlin', 13.5033, 52.3667, 48, 70.8, 3600, 45, 'hub', 1, [[1900, 250, 4000, 60]]),
  A('HAM', 'Hamburg', 'Hamburg', 9.9882, 53.6304, 16, 153.6, 3666, 46, 'large', -1),
  A('DUS', 'Düsseldorf', 'Düsseldorf', 6.7668, 51.2895, 45, 52.8, 3000, 45, 'large', 1, [[-500, 300, 2700, 45]]),
  A('CGN', 'Köln/Bonn', 'Köln', 7.1427, 50.8659, 92, 135.6, 3815, 60, 'large', -1),
  A('STR', 'Stuttgart', 'Stuttgart', 9.222, 48.6899, 389, 71.6, 3345, 45, 'large', -1),
  A('HAJ', 'Hannover', 'Hannover', 9.6851, 52.4611, 55, 88.1, 3800, 45, 'large', 1, [[1300, 300, 2340, 45]]),
  A('LEJ', 'Leipzig/Halle', 'Leipzig', 12.2364, 51.4239, 141, 81.3, 3600, 60, 'large', 1, [[1500, 0, 3600, 45]]),
  A('NUE', 'Nürnberg', 'Nürnberg', 11.0669, 49.4987, 319, 99.6, 2700, 45, 'large', -1),
  A('BRE', 'Bremen', 'Bremen', 8.7867, 53.0475, 4, 86.2, 2034, 45, 'large', -1),
  A('AMS', 'Amsterdam Schiphol', 'Amsterdam', 4.7639, 52.3086, 2, 183.2, 3800, 60, 'hub', 1, [[2000, 400, 3400, 45]]),
  A('BRU', 'Brüssel', 'Brüssel', 4.4844, 50.901, 56, 64.8, 3638, 45, 'large', -1, [[-1500, 0, 3211, 45]]),
  A('ZRH', 'Zürich', 'Zürich', 8.5492, 47.4647, 432, 156.6, 3700, 60, 'large', 1),
  A('VIE', 'Wien-Schwechat', 'Wien', 16.5697, 48.1103, 183, 116.3, 3500, 45, 'large', -1),
  A('PRG', 'Prag Václav Havel', 'Prag', 14.26, 50.1008, 380, 64.2, 3715, 45, 'large', -1),
  A('FDH', 'Friedrichshafen', 'Bodensee', 9.5115, 47.6713, 417, 64.3, 2356, 45, 'medium', -1),
  A('INN', 'Innsbruck', 'Tirol', 11.3439, 47.2602, 581, 81.0, 2000, 45, 'medium', 1),
  A('GWT', 'Sylt', 'Westerland', 8.3405, 54.9132, 16, 141.0, 2120, 45, 'medium', 1),
  A('EDER', 'Wasserkuppe', 'Rhön', 9.9536, 50.4989, 942, 64.0, 650, 25, 'small', 1, [], 'grass'),
  A('EDCG', 'Rügen', 'Güttin', 13.3256, 54.3833, 21, 100.0, 900, 25, 'small', -1, [], 'grass'),
  A('EDTF', 'Freiburg', 'Freiburg', 7.8328, 48.0225, 244, 159.0, 1400, 30, 'medium', 1),
];

// ---------------------------------------------------------------- landmarks
export const LANDMARKS = [
  { type: 'tvtower', name: 'Berliner Fernsehturm', lon: 13.4094, lat: 52.5208, h: 368, ball: 32, ballAt: 212 },
  { type: 'tvtower', name: 'Olympiaturm München', lon: 11.5536, lat: 48.1744, h: 291, ball: 20, ballAt: 190 },
  { type: 'tvtower', name: 'Fernsehturm Stuttgart', lon: 9.1903, lat: 48.7558, h: 217, ball: 15, ballAt: 150 },
  { type: 'tvtower', name: 'Rheinturm Düsseldorf', lon: 6.7617, lat: 51.2178, h: 240, ball: 16, ballAt: 170 },
  { type: 'cathedral', name: 'Kölner Dom', lon: 6.9583, lat: 50.9413, h: 157 },
  { type: 'cathedral', name: 'Frauenkirche München', lon: 11.5736, lat: 48.1386, h: 99, domes: true },
  { type: 'dome', name: 'Frauenkirche Dresden', lon: 13.7416, lat: 51.0519, h: 91 },
  { type: 'elbphilharmonie', name: 'Elbphilharmonie', lon: 9.9841, lat: 53.5413 },
  { type: 'gate', name: 'Brandenburger Tor', lon: 13.3777, lat: 52.5163 },
  { type: 'castle', name: 'Schloss Neuschwanstein', lon: 10.7498, lat: 47.5576 },
  { type: 'skyline', name: 'Frankfurter Bankenviertel', lon: 8.672, lat: 50.112 },
  { type: 'tvtower', name: 'Heinrich-Hertz-Turm', lon: 9.9789, lat: 53.5628, h: 279, ball: 22, ballAt: 150 },
  { type: 'tvtower', name: 'Europaturm', lon: 8.6514, lat: 50.1406, h: 337, ball: 26, ballAt: 220 },
  { type: 'tvtower', name: 'Florianturm', lon: 7.4728, lat: 51.4938, h: 209, ball: 18, ballAt: 140 },
  { type: 'cathedral', name: 'Ulmer Münster', lon: 9.9925, lat: 48.3985, h: 161, single: true },
  { type: 'cathedral', name: 'Hamburger Michel', lon: 9.9789, lat: 53.5484, h: 132, single: true },
  { type: 'reichstag', name: 'Reichstag', lon: 13.3761, lat: 52.5186 },
  { type: 'monument', name: 'Völkerschlachtdenkmal', lon: 12.4133, lat: 51.3123 },
  { type: 'castle', name: 'Kaiserburg Nürnberg', lon: 11.0758, lat: 49.4577 },
  { type: 'arena', name: 'Allianz Arena', lon: 11.6247, lat: 48.2188 },
  { type: 'port', name: 'Hamburger Hafen', lon: 9.935, lat: 53.527 },
  { type: 'powerplant', name: 'Kraftwerk Niederaußem', lon: 6.67, lat: 50.995 },
  { type: 'powerplant', name: 'Kraftwerk Neurath', lon: 6.62, lat: 51.04 },
  { type: 'powerplant', name: 'Kraftwerk Weisweiler', lon: 6.32, lat: 50.835 },
  { type: 'powerplant', name: 'Kraftwerk Jänschwalde', lon: 14.46, lat: 51.835 },
  { type: 'powerplant', name: 'Kraftwerk Boxberg', lon: 14.565, lat: 51.415 },
  { type: 'powerplant', name: 'Kraftwerk Lippendorf', lon: 12.37, lat: 51.18 },
  { type: 'powerplant', name: 'Kraftwerk Schwarze Pumpe', lon: 14.355, lat: 51.54 },
  { type: 'summit', name: 'Zugspitze', lon: 10.985, lat: 47.421, h: 2962 },
  { type: 'summit', name: 'Feldberg', lon: 8.004, lat: 47.874, h: 1493 },
  { type: 'summit', name: 'Brocken', lon: 10.617, lat: 51.799, h: 1141 },
];
