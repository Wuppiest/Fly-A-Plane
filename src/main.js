import { loadSettings } from './settings.js';
import { Game } from './game.js';
import { Menu } from './menu.js';

loadSettings();
const menu = new Menu();
const canvas = document.getElementById('game');
let game;
try {
  game = new Game(canvas, menu);
} catch (e) {
  document.getElementById('load-text').textContent = 'WebGL wird von diesem Browser nicht unterstützt.';
  throw e;
}
menu.attach(game);
window.__game = game; // handy for debugging in the console
game.load((p, t) => menu.setLoading(p, t)).catch((e) => {
  console.error(e);
  document.getElementById('load-text').textContent = 'Fehler beim Laden: ' + e.message;
});
