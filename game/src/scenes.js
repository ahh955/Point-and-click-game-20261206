// scenes.js — the two scenes of Pantai Senja and their hotspots.
// A hotspot is a place Budi can walk to: { id, x, y, label, standX, action }.

const VILLAGE_HOTSPOTS = [
  { id: 'boat', x: 300, y: 400, label: "Father's boat", standX: 300 },
  { id: 'pakTua', x: 730, y: 430, label: 'Pak Tua', standX: 660 },
  { id: 'stall', x: 880, y: 370, label: 'Fish stall', standX: 800 },
  { id: 'lighthouse', x: 1110, y: 430, label: 'Lighthouse door', standX: 1010 },
];

const LAMP_ROOM_HOTSPOTS = [
  { id: 'ropeCoil', x: 300, y: 420, label: 'Rope coil', standX: 380 },
  { id: 'lamp', x: 640, y: 280, label: 'The great lamp', standX: 640 },
  { id: 'window', x: 1000, y: 210, label: 'Bay window', standX: 860 },
];

function hotspotsForScene(scene) {
  return scene === 'lampRoom' ? LAMP_ROOM_HOTSPOTS : VILLAGE_HOTSPOTS;
}

function hotspotAt(hotspots, px, py) {
  let best = null;
  let bestD = 48;
  for (const h of hotspots) {
    const d = Math.hypot(px - h.x, py - h.y);
    if (d < bestD + 30) { best = h; bestD = d; }
  }
  return best;
}

// Fresh game state. Every flag is set by playing, never by the clock.
function freshState() {
  return {
    scene: 'village',
    budiX: 640,
    budiTarget: null,
    walking: false,
    facing: 1,
    walkPhase: 0,
    pendingAction: null,
    selectedItem: null,
    won: false,
    flags: {
      metPakTua: false,
      hasShell: false,
      oilTraded: false,
      lampFull: false,
      lampLit: false,
      boatClue: false,
      climbed: false,
    },
  };
}
