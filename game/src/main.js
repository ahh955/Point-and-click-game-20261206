// main.js — boots Pantai Senja, runs the game loop, walks Budi to every
// hotspot before the action happens, and stages the four screenshot moments.


const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const dialogueEl = document.getElementById('dialogue');
const slotsEl = document.getElementById('slots');
const tooltipEl = document.getElementById('tooltip');
const winBanner = document.getElementById('winBanner');
const againBtn = document.getElementById('againBtn');

let state = freshState();
let dialogueQueue = [];
let currentLine = LINES.intro;
let lastTime = 0;
let stepTick = 0;

function say(speaker, text) {
  currentLine = [speaker, text];
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
}

function sayQueued(lines) {
  if (!lines.length) return;
  const first = lines[0];
  say(first[0], first[1]);
  dialogueQueue = lines.slice(1);
}

function advanceDialogue() {
  if (dialogueQueue.length) {
    const next = dialogueQueue.shift();
    say(next[0], next[1]);
  }
}

function refreshInventory() {
  renderInventory(state, slotsEl, (itemId) => {
    ensureAudio(); playClick();
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    refreshInventory();
    if (state.selectedItem) say('Budi', state.selectedItem === 'lamp' ? 'My brass lamp — it needs oil before it can burn.' : 'My coil of rope — strong enough to climb the lighthouse stair.');
  });
}

function winGame() {
  state.won = true;
  state.flags.lampLit = true;
  sayQueued([LINES.lampLight, LINES.win]);
  playWin();
  refreshInventory();
  setTimeout(() => { winBanner.hidden = false; }, 900);
}

function doAction(hotspot) {
  const f = state.flags;
  const item = state.selectedItem;
  state.selectedItem = null;
  refreshInventory();
  switch (state.scene) {
    case 'village':
      if (hotspot.id === 'pakTua') {
        if (!f.metPakTua) {
          f.metPakTua = true; f.hasShell = true;
          sayQueued([LINES.pakTuaFirst, LINES.pakTuaShell]);
        } else {
          say(...pakTuaLine(state));
        }
        playChime();
      } else if (hotspot.id === 'stall') {
        if (!f.hasShell) say(...LINES.stallNoShell);
        else if (!f.oilTraded) {
          f.oilTraded = true; f.lampFull = true;
          sayQueued([LINES.stallTrade, ['Budi', 'The lamp is full of oil now. To the lighthouse!']]);
          playChime();
        } else say(...LINES.stallAfterOil);
      } else if (hotspot.id === 'boat') {
        if (!f.metPakTua && !f.boatClue) { f.boatClue = true; say(...LINES.boatClue); }
        else if (!f.oilTraded) say(...LINES.boatFirst);
        else say(...LINES.boatAfterOil);
      } else if (hotspot.id === 'lighthouse') {
        if (item === 'rope') {
          sayQueued([LINES.useRopeOnDoor, LINES.lighthouseFull]);
          climbToLampRoom();
        } else if (!f.lampFull) say(...LINES.lighthouseEmpty);
        else if (!f.oilTraded) say(...LINES.needOilFirst);
        else { say(...LINES.lighthouseFull); climbToLampRoom(); }
      }
      break;
    case 'lampRoom':
      if (hotspot.id === 'lamp') {
        if (item === 'lamp' && !f.lampFull) say(...LINES.useLampOnLamp);
        else if (!f.lampFull) say(...LINES.lampEmpty);
        else if (!f.lampLit) winGame();
        else say(...LINES.lampLit);
      } else if (hotspot.id === 'window') {
        say(...(f.lampLit ? LINES.windowLit : LINES.windowDark));
      } else if (hotspot.id === 'ropeCoil') {
        say(...LINES.ropeCoil);
      }
      break;
  }
}

function climbToLampRoom() {
  state.flags.climbed = true;
  setTimeout(() => {
    state.scene = 'lampRoom';
    state.budiX = 560; state.budiTarget = null; state.walking = false;
    playChime();
  }, 1200);
}

function walkTo(hotspot) {
  state.budiTarget = hotspot.standX;
  state.pendingAction = hotspot;
  state.facing = hotspot.standX >= state.budiX ? 1 : -1;
  state.walking = true;
}

function canvasPos(evt) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - r.left) * (canvas.width / r.width),
    y: (evt.clientY - r.top) * (canvas.height / r.height),
  };
}

canvas.addEventListener('click', (evt) => {
  ensureAudio(); playClick();
  const p = canvasPos(evt);
  const hotspot = hotspotAt(hotspotsForScene(state.scene), p.x, p.y);
  if (hotspot) { walkTo(hotspot); return; }
  // Clicked open sand: stroll there, no puzzle.
  state.budiTarget = Math.max(40, Math.min(1240, p.x));
  state.pendingAction = null;
  state.facing = state.budiTarget >= state.budiX ? 1 : -1;
  state.walking = true;
});

canvas.addEventListener('mousemove', (evt) => {
  const p = canvasPos(evt);
  const hotspot = hotspotAt(hotspotsForScene(state.scene), p.x, p.y);
  const stage = document.getElementById('stage');
  if (hotspot) {
    canvas.style.cursor = 'pointer';
    tooltipEl.hidden = false;
    tooltipEl.textContent = hotspot.label;
    const sr = stage.getBoundingClientRect();
    tooltipEl.style.left = (evt.clientX - sr.left + 14) + 'px';
    tooltipEl.style.top = (evt.clientY - sr.top + 12) + 'px';
  } else {
    canvas.style.cursor = 'default';
    tooltipEl.hidden = true;
  }
});

dialogueEl.addEventListener('click', () => { ensureAudio(); playClick(); advanceDialogue(); });
againBtn.addEventListener('click', () => {
  ensureAudio(); playClick();
  state = freshState();
  dialogueQueue = [];
  winBanner.hidden = true;
  say(...LINES.intro);
  refreshInventory();
});

function update(dt) {
  if (state.walking && state.budiTarget !== null) {
    const dx = state.budiTarget - state.budiX;
    const step = 260 * dt;
    state.walkPhase += dt * 9;
    stepTick += dt;
    if (stepTick > 0.32) { stepTick = 0; }
    if (Math.abs(dx) <= step) {
      state.budiX = state.budiTarget;
      state.budiTarget = null;
      state.walking = false;
      if (state.pendingAction) {
        const action = state.pendingAction;
        state.pendingAction = null;
        state.facing = action.x >= state.budiX ? 1 : -1;
        doAction(action);
      }
    } else {
      state.budiX += Math.sign(dx) * step;
    }
  }
}

function render(t) {
  ctx.clearRect(0, 0, 1280, 600);
  if (state.scene === 'lampRoom') drawLampRoom(ctx, state, t);
  else drawVillage(ctx, state, t);
  drawHotspotMarkers(ctx, hotspotsForScene(state.scene), t);
  drawBudi(ctx, state.budiX, 520, state.walking, state.walkPhase, state.facing);
}

function loop(t) {
  const dt = Math.min(0.05, (t - lastTime) / 1000 || 0);
  lastTime = t;
  update(dt);
  render(t);
  requestAnimationFrame(loop);
}

// Staging hook for screenshots: ?shot=cover|boat|lamp|win sets the game to a
// state that is genuinely reachable by playing. No other effect.
function applyShot(shot) {
  const f = state.flags;
  if (shot === 'cover') {
    f.metPakTua = true; f.hasShell = true;
    state.budiX = 800; state.facing = -1;
    say(...LINES.pakTuaShell);
  } else if (shot === 'boat') {
    f.boatClue = true;
    state.budiX = 300; state.facing = 1;
    say(...LINES.boatFirst);
  } else if (shot === 'lamp') {
    f.metPakTua = true; f.hasShell = true; f.oilTraded = true; f.lampFull = true; f.climbed = true;
    state.scene = 'lampRoom';
    state.budiX = 540; state.facing = 1;
    say(...LINES.lampFull);
  } else if (shot === 'win') {
    f.metPakTua = true; f.hasShell = true; f.oilTraded = true; f.lampFull = true; f.lampLit = true; f.climbed = true;
    state.scene = 'lampRoom';
    state.budiX = 560; state.facing = 1;
    state.won = true;
    say(...LINES.win);
    winBanner.hidden = false;
  }
  refreshInventory();
}

say(...LINES.intro);
refreshInventory();
applyShot(new URLSearchParams(window.location.search).get('shot'));
requestAnimationFrame(loop);
