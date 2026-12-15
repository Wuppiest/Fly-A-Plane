const KEY = 'flyaplane.settings.v1';

export const DEFAULTS = {
  quality: 'medium', // low | medium | high
  shadows: true,
  fov: 62,
  mouseSens: 1,
  invertY: false,
  volume: 0.8,
  voice: true,
  trees: 'normal', // few | normal | many
  controlSens: 1,
  world: 'de', // map: 'de' Festland | 'island' Insel
  hud: false, // Bildschirm-Anzeigen (an/aus über die Tab-Leiste)
  traffic: 'normal', // off | few | normal | many
  radioVoice: false, // Funksprüche vorlesen
  callouts: true, // Höhenansagen im Cockpit (Verkehrsflugzeuge)
  mode: 'realistic', // realistic | arcade (unzerstörbar)
  assist: true, // Flughilfe: Kurvenhilfe, Flächen-Nivellierung, automatische Koordination
};

export const settings = { ...DEFAULTS };

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) Object.assign(settings, JSON.parse(raw));
  } catch (e) { /* ignore */ }
  return settings;
}

export function saveSettings() {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ }
}

export const TREE_DENSITY = { few: 0.4, normal: 1, many: 1.8 };
