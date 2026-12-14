// Size of the active world. The map can be switched (Germany / island), so
// these are live bindings: World sets them before anything of a map is built.
export const CELL = 125; // finest terrain mesh cell (m)
export let WORLD_SIZE = 232000;
export let HALF = WORLD_SIZE / 2;
export let VN = WORLD_SIZE / CELL; // cells per side

export function setWorldSize(size) {
  WORLD_SIZE = size;
  HALF = size / 2;
  VN = Math.round(size / CELL);
}
