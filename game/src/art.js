// art.js — every picture in Pantai Senja is painted here in code.
// Warm dusk palette: orange sky, purple sea, golden sand. No image files.

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function duskSky(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#3d2358');
  g.addColorStop(0.35, '#8a3d6e');
  g.addColorStop(0.62, '#e86a4e');
  g.addColorStop(0.8, '#f7a54a');
  g.addColorStop(1, '#ffd98a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function sunAndClouds(ctx, t) {
  // Low sun, the focal glow of the scene.
  const sx = 430, sy = 265;
  const glow = ctx.createRadialGradient(sx, sy, 10, sx, sy, 190);
  glow.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
  glow.addColorStop(0.4, 'rgba(255, 190, 90, 0.45)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx - 200, sy - 200, 400, 400);
  ctx.fillStyle = '#ffedbe';
  ctx.beginPath(); ctx.arc(sx, sy, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 130, 0.85)';
  for (const [cx, cy, cw] of [[180, 110, 190], [760, 80, 240], [1050, 150, 170], [330, 150, 130]]) {
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 0.00008 + cx) * 6, cy, cw / 2, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function seaBand(ctx, t) {
  const g = ctx.createLinearGradient(0, 300, 0, 400);
  g.addColorStop(0, '#7a4a8a');
  g.addColorStop(0.5, '#4a3a7a');
  g.addColorStop(1, '#33255e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 300, 1280, 100);
  // Sun path glitter on the water.
  ctx.fillStyle = 'rgba(255, 210, 120, 0.55)';
  for (let i = 0; i < 26; i++) {
    const x = 380 + ((i * 37) % 180) - 90 + Math.sin(t * 0.001 + i) * 8;
    const y = 308 + (i * 13) % 84;
    ctx.fillRect(x, y, 26 - (i % 3) * 7, 3);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  for (let i = 0; i < 12; i++) ctx.fillRect((i * 173) % 1280, 320 + (i * 29) % 60, 60, 2);
}

function sand(ctx) {
  const g = ctx.createLinearGradient(0, 395, 0, 600);
  g.addColorStop(0, '#e8b06a');
  g.addColorStop(0.5, '#d99a55');
  g.addColorStop(1, '#b97a3e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 395, 1280, 205);
  ctx.fillStyle = 'rgba(120, 70, 30, 0.35)';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath(); ctx.arc((i * 211) % 1280, 420 + (i * 67) % 170, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Footpath from the village to the lighthouse.
  ctx.fillStyle = 'rgba(255, 225, 170, 0.35)';
  ctx.beginPath();
  ctx.moveTo(620, 600); ctx.lineTo(700, 600); ctx.lineTo(1090, 470); ctx.lineTo(1050, 460);
  ctx.closePath(); ctx.fill();
}

function drawHut(ctx, x, y, s, wall, roof) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y, 120 * s, 80 * s);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y); ctx.lineTo(x + 60 * s, y - 52 * s); ctx.lineTo(x + 134 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(x + 18 * s, y + 28 * s, 26 * s, 26 * s);
  ctx.fillRect(x + 76 * s, y + 28 * s, 26 * s, 26 * s);
  ctx.strokeStyle = 'rgba(60,30,10,0.6)'; ctx.lineWidth = 2;
  ctx.strokeRect(x + 18 * s, y + 28 * s, 26 * s, 26 * s);
  ctx.strokeRect(x + 76 * s, y + 28 * s, 26 * s, 26 * s);
  ctx.fillStyle = '#5a3016';
  ctx.fillRect(x + 50 * s, y + 42 * s, 20 * s, 38 * s);
}

function drawPalm(ctx, x, y, s, lean) {
  ctx.strokeStyle = '#6a3d1c'; ctx.lineWidth = 9 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * 20, y - 70 * s, x + lean * 34, y - 120 * s); ctx.stroke();
  ctx.strokeStyle = '#2e7a3a'; ctx.lineWidth = 7 * s;
  const topX = x + lean * 34, topY = y - 120 * s;
  for (const a of [-2.6, -1.9, -1.2, -0.5, 0.2, 0.9]) {
    ctx.beginPath(); ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * 52 * s, topY + Math.sin(a) * 30 * s - 12, topX + Math.cos(a) * 78 * s, topY + Math.sin(a) * 52 * s + 18);
    ctx.stroke();
  }
}

function drawLighthouse(ctx, t, lit) {
  const x = 1065;
  // Tower, the scene's tall focal point.
  const g = ctx.createLinearGradient(x, 120, x + 90, 120);
  g.addColorStop(0, '#f3e2c2'); g.addColorStop(0.5, '#fff6dd'); g.addColorStop(1, '#d8b98a');
  ctx.fillStyle = g;
  ctx.fillRect(x, 130, 90, 330);
  ctx.fillStyle = '#c94f3d';
  ctx.fillRect(x, 210, 90, 34); ctx.fillRect(x, 300, 90, 34); ctx.fillRect(x, 390, 90, 34);
  // Lamp room and dome.
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 8, 96, 106, 38);
  ctx.fillStyle = lit ? '#ffe98a' : '#8a7a5a';
  ctx.fillRect(x + 2, 102, 86, 26);
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath(); ctx.moveTo(x - 12, 98); ctx.lineTo(x + 45, 58); ctx.lineTo(x + 102, 98); ctx.closePath(); ctx.fill();
  // Door, warm and open.
  ctx.fillStyle = '#5a3016'; roundRect(ctx, x + 28, 396, 34, 64, 8); ctx.fill();
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(x + 34, 404, 22, 26);
  // Windows.
  ctx.fillStyle = '#2a1a3a'; ctx.fillRect(x + 38, 250, 14, 20); ctx.fillRect(x + 38, 340, 14, 20);
  if (lit) {
    // Sweeping beam across the dusk sky.
    const sweep = Math.sin(t * 0.0006) * 0.5;
    ctx.save();
    ctx.translate(x + 45, 115);
    ctx.rotate(-0.5 + sweep * 0.35);
    const bg = ctx.createLinearGradient(0, 0, -700, 0);
    bg.addColorStop(0, 'rgba(255, 240, 170, 0.85)');
    bg.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-700, -70); ctx.lineTo(-700, 70); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill();
    ctx.restore();
    const glow = ctx.createRadialGradient(x + 45, 115, 5, x + 45, 115, 90);
    glow.addColorStop(0, 'rgba(255, 240, 170, 0.9)'); glow.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = glow; ctx.fillRect(x - 50, 20, 190, 190);
  }
}

function drawBoat(ctx, x, y, s) {
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath();
  ctx.moveTo(x - 90 * s, y); ctx.lineTo(x + 90 * s, y);
  ctx.lineTo(x + 62 * s, y + 34 * s); ctx.lineTo(x - 62 * s, y + 34 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a86a3a';
  ctx.fillRect(x - 78 * s, y + 2 * s, 156 * s, 8 * s);
  ctx.strokeStyle = '#5a3016'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(x - 10 * s, y); ctx.lineTo(x - 10 * s, y - 78 * s); ctx.stroke();
  ctx.fillStyle = '#f3e2c2';
  ctx.beginPath(); ctx.moveTo(x - 10 * s, y - 76 * s); ctx.lineTo(x + 52 * s, y - 8 * s); ctx.lineTo(x - 10 * s, y - 8 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 76 * s); ctx.lineTo(x - 62 * s, y - 8 * s); ctx.lineTo(x - 14 * s, y - 8 * s); ctx.closePath(); ctx.fill();
  // Fishing nets and a shiny shell on the sand beside it.
  ctx.strokeStyle = '#e8d8a8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 105 * s, y + 40 * s, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd94c';
  ctx.beginPath(); ctx.arc(x + 122 * s, y + 44 * s, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6dd';
  ctx.beginPath(); ctx.arc(x + 122 * s, y + 44 * s, 3.5, 0, Math.PI * 2); ctx.fill();
}

function drawStall(ctx, x, y) {
  // Fish stall with a striped awning, baskets of the day's catch.
  ctx.fillStyle = '#6a3d1c';
  ctx.fillRect(x - 70, y, 8, 70); ctx.fillRect(x + 62, y, 8, 70);
  ctx.fillStyle = '#8a5a2e'; ctx.fillRect(x - 78, y + 46, 156, 14);
  ctx.fillStyle = '#5a3016'; ctx.fillRect(x - 78, y + 60, 156, 10);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#f3e2c2' : '#c94f3d';
    ctx.fillRect(x - 84 + i * 28, y - 26, 28, 26);
  }
  ctx.fillStyle = '#e8e2c8';
  ctx.beginPath(); ctx.moveTo(x - 84, y - 26); ctx.lineTo(x + 84, y - 26); ctx.lineTo(x + 72, y - 46); ctx.lineTo(x - 72, y - 46); ctx.closePath(); ctx.fill();
  // Fish on the counter.
  ctx.fillStyle = '#9ab8c8';
  for (const fx of [x - 52, x - 8, x + 36]) {
    ctx.beginPath(); ctx.ellipse(fx, y + 38, 20, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx + 18, y + 38); ctx.lineTo(fx + 30, y + 30); ctx.lineTo(fx + 30, y + 46); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath(); ctx.arc(x - 58, y + 36, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 14, y + 36, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 30, y + 36, 2, 0, Math.PI * 2); ctx.fill();
}

function drawPerson(ctx, x, y, s, opts) {
  // A readable silhouette: hat, head, shirt, legs. opts: skin, shirt, pants, hat, old, walkPhase, facing.
  const p = opts.walkPhase || 0;
  const swing = opts.walking ? Math.sin(p) * 10 * s : 0;
  const bob = opts.walking ? Math.abs(Math.sin(p)) * 3 * s : 0;
  const dir = opts.facing || 1;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir, 1);
  // Legs.
  ctx.strokeStyle = opts.pants; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -34 * s); ctx.lineTo(-7 * s + swing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -34 * s); ctx.lineTo(7 * s - swing, 0); ctx.stroke();
  // Shirt.
  ctx.fillStyle = opts.shirt;
  roundRect(ctx, -13 * s, -66 * s, 26 * s, 34 * s, 8 * s); ctx.fill();
  // Arms.
  ctx.strokeStyle = opts.shirt; ctx.lineWidth = 7 * s;
  ctx.beginPath(); ctx.moveTo(-11 * s, -60 * s); ctx.lineTo(-18 * s, -38 * s + swing * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11 * s, -60 * s); ctx.lineTo(18 * s, -38 * s - swing * 0.5); ctx.stroke();
  // Head.
  ctx.fillStyle = opts.skin;
  ctx.beginPath(); ctx.arc(0, -78 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
  // Hat.
  if (opts.hat === 'straw') {
    ctx.fillStyle = '#e8c86a';
    ctx.beginPath(); ctx.ellipse(0, -86 * s, 24 * s, 6 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -88 * s, 11 * s, Math.PI, 0); ctx.fill();
  } else if (opts.hat === 'cap') {
    ctx.fillStyle = '#c94f3d';
    ctx.beginPath(); ctx.arc(0, -80 * s, 13 * s, Math.PI, 0); ctx.fill();
    ctx.fillRect(0, -84 * s, 16 * s, 5 * s);
  }
  if (opts.old) {
    // White beard and walking stick for the old fisherman.
    ctx.fillStyle = '#f3f3f3';
    ctx.beginPath(); ctx.ellipse(2 * s, -68 * s, 8 * s, 10 * s, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6a3d1c'; ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.moveTo(20 * s, -40 * s); ctx.lineTo(24 * s, 0); ctx.stroke();
  }
  ctx.restore();
}

function drawBudi(ctx, x, y, walking, phase, facing) {
  drawPerson(ctx, x, y, 1.15, {
    skin: '#e8a06a', shirt: '#2e8a7a', pants: '#3a4a6a', hat: 'straw',
    walking, walkPhase: phase, facing
  });
}

function drawPakTua(ctx, x, y) {
  drawPerson(ctx, x, y, 1.2, {
    skin: '#d89a6a', shirt: '#8a5a3a', pants: '#4a3a2a', hat: 'cap', old: true, facing: -1
  });
}

function drawSeller(ctx, x, y) {
  drawPerson(ctx, x, y, 1.1, {
    skin: '#c98a5a', shirt: '#c96a3d', pants: '#5a3a4a', hat: 'cap', facing: -1
  });
}

function drawVillage(ctx, state, t) {
  duskSky(ctx, 1280, 600);
  sunAndClouds(ctx, t);
  seaBand(ctx, t);
  sand(ctx);
  drawHut(ctx, 60, 330, 1, '#f3d8a8', '#c94f3d');
  drawHut(ctx, 480, 345, 0.85, '#e8c890', '#7a4a6e');
  drawPalm(ctx, 250, 470, 1, 1);
  drawPalm(ctx, 1230, 480, 0.9, -1);
  drawLighthouse(ctx, t, state.flags.lampLit);
  drawBoat(ctx, 300, 430, 1);
  drawStall(ctx, 880, 400);
  drawPakTua(ctx, 730, 470);
  drawSeller(ctx, 880, 470);
  // Distant boats waiting on the horizon.
  ctx.fillStyle = 'rgba(40, 25, 60, 0.85)';
  for (const bx of [560, 700, 830]) {
    ctx.beginPath(); ctx.moveTo(bx - 26, 322); ctx.lineTo(bx + 26, 322); ctx.lineTo(bx + 14, 334); ctx.lineTo(bx - 14, 334); ctx.closePath(); ctx.fill();
    ctx.fillRect(bx - 2, 306, 3, 16);
  }
  // Extra painted detail (detail.js): stars, birds, boats, beach props.
  drawVillageDetails(ctx, state, t);
}

function drawLampRoom(ctx, state, t) {
  // Inside the lamp room at dusk: round window, brass lamp, coiled rope.
  const g = ctx.createLinearGradient(0, 0, 0, 600);
  g.addColorStop(0, '#4a2a4a'); g.addColorStop(0.6, '#6a3a3a'); g.addColorStop(1, '#3a2417');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 600);
  ctx.fillStyle = '#5a3016';
  ctx.fillRect(0, 470, 1280, 130);
  ctx.fillStyle = '#7a4a26';
  for (let i = 0; i < 8; i++) ctx.fillRect(i * 170, 470, 8, 130);
  // Big round window on the sea.
  ctx.fillStyle = '#2a1a3a';
  ctx.beginPath(); ctx.arc(1000, 210, 130, 0, Math.PI * 2); ctx.fill();
  const wg = ctx.createLinearGradient(1000, 90, 1000, 330);
  wg.addColorStop(0, '#e86a4e'); wg.addColorStop(0.6, '#8a4a7a'); wg.addColorStop(1, '#33255e');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.arc(1000, 210, 116, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffedbe';
  ctx.beginPath(); ctx.arc(960, 150, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3a7a'; ctx.fillRect(896, 250, 208, 60);
  ctx.fillStyle = 'rgba(255,210,120,0.5)';
  for (let i = 0; i < 8; i++) ctx.fillRect(910 + i * 22, 262 + (i % 2) * 14, 14, 3);
  // Boats in the window once the lamp is lit.
  if (state.flags.lampLit) {
    ctx.fillStyle = '#2a1a3a';
    for (const bx of [930, 1010, 1080]) {
      ctx.beginPath(); ctx.moveTo(bx - 20, 288); ctx.lineTo(bx + 20, 288); ctx.lineTo(bx + 10, 300); ctx.lineTo(bx - 10, 300); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#ffd94c';
    for (const bx of [930, 1010, 1080]) { ctx.beginPath(); ctx.arc(bx, 278, 3, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.arc(1000, 210, 122, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1000, 88); ctx.lineTo(1000, 332); ctx.moveTo(878, 210); ctx.lineTo(1122, 210); ctx.stroke();
  // Small round window, left.
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath(); ctx.arc(210, 160, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a4a7a';
  ctx.beginPath(); ctx.arc(210, 160, 50, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffedbe';
  ctx.beginPath(); ctx.arc(196, 146, 12, 0, Math.PI * 2); ctx.fill();
  // The great brass lamp, centre stage.
  const lx = 640;
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(lx - 70, 430, 140, 40);
  ctx.fillStyle = '#8a6a2a'; ctx.fillRect(lx - 46, 380, 92, 52);
  // Brass frame: base ring, top cap, vertical ribs.
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(lx - 62, 368, 124, 14);
  ctx.beginPath(); ctx.moveTo(lx - 30, 228); ctx.lineTo(lx, 190); ctx.lineTo(lx + 30, 228); ctx.closePath(); ctx.fill();
  ctx.fillRect(lx - 62, 218, 124, 12);
  ctx.fillStyle = state.flags.lampLit ? '#ffe98a' : (state.flags.lampFull ? '#e8c86a' : '#7a6a4a');
  ctx.beginPath(); ctx.ellipse(lx, 300, 44, 60, 0, 0, Math.PI * 2); ctx.fill();
  // Glass ribs and the wick.
  ctx.strokeStyle = 'rgba(90, 60, 10, 0.7)'; ctx.lineWidth = 3;
  for (const off of [-22, 0, 22]) {
    ctx.beginPath(); ctx.moveTo(lx + off, 244); ctx.quadraticCurveTo(lx + off * 1.4, 300, lx + off, 356); ctx.stroke();
  }
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(lx - 4, 236, 8, 16);
  if (state.flags.lampFull && !state.flags.lampLit) {
    // Oil shimmers, waiting for the flint.
    ctx.fillStyle = 'rgba(255, 217, 76, 0.5)';
    ctx.beginPath(); ctx.ellipse(lx, 330, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Side table with the oil jar.
  ctx.fillStyle = '#6a3d1c'; ctx.fillRect(430, 420, 90, 12);
  ctx.fillRect(440, 432, 8, 38); ctx.fillRect(502, 432, 8, 38);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.ellipse(475, 402, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a2a'; ctx.fillRect(468, 378, 14, 8);
  // Ceiling beams and a hanging lantern.
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillStyle = '#4a2a12';
  for (let i = 0; i < 5; i++) ctx.fillRect(80 + i * 280, 26, 26, 44);
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(760, 70); ctx.lineTo(760, 108); ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.moveTo(748, 108); ctx.lineTo(772, 108); ctx.lineTo(768, 140); ctx.lineTo(752, 140); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(760, 124, 7, 0, Math.PI * 2); ctx.fill();
  const lg = ctx.createRadialGradient(760, 124, 4, 760, 124, 70);
  lg.addColorStop(0, 'rgba(255, 220, 140, 0.5)'); lg.addColorStop(1, 'rgba(255, 220, 140, 0)');
  ctx.fillStyle = lg; ctx.fillRect(690, 54, 140, 140);
  if (state.flags.lampLit) {
    const glow = ctx.createRadialGradient(lx, 300, 10, lx, 300, 260);
    glow.addColorStop(0, 'rgba(255, 240, 170, 0.75)');
    glow.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = glow; ctx.fillRect(lx - 260, 40, 520, 520);
    // Beam out of the window.
    ctx.save();
    ctx.translate(1000, 210);
    ctx.rotate(-0.35 + Math.sin(t * 0.0006) * 0.2);
    const bg = ctx.createLinearGradient(0, 0, 420, 0);
    bg.addColorStop(0, 'rgba(255, 240, 170, 0.8)');
    bg.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(420, -50); ctx.lineTo(420, 50); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // Coiled rope by the wall.
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(300, 448 - i * 9, 46 - i * 6, 12, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(300, 430); ctx.lineTo(360, 360); ctx.lineTo(420, 470); ctx.stroke();
  // Wall charts: a map of the bay and the lamp-keeper's notes.
  ctx.fillStyle = '#f3e2c2';
  ctx.fillRect(90, 260, 130, 90);
  ctx.strokeStyle = '#5a3016'; ctx.lineWidth = 2; ctx.strokeRect(90, 260, 130, 90);
  ctx.fillStyle = '#4a6a8a';
  ctx.beginPath(); ctx.moveTo(100, 330); ctx.quadraticCurveTo(150, 300, 210, 330); ctx.lineTo(210, 340); ctx.lineTo(100, 340); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath(); ctx.arc(180, 285, 6, 0, Math.PI * 2); ctx.fill();
  // Extra painted detail (detail.js): wall props, shelves, rug, lamp glow.
  drawLampRoomDetails(ctx, state, t);
}

function drawHotspotMarkers(ctx, hotspots, t) {
  for (const h of hotspots) {
    const pulse = 1 + Math.sin(t * 0.004 + h.x) * 0.12;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 217, 76, 0.95)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(h.x, h.y, 26 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 217, 76, 0.25)';
    ctx.beginPath(); ctx.arc(h.x, h.y, 26 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd94c';
    ctx.beginPath(); ctx.arc(h.x, h.y, 5, 0, Math.PI * 2); ctx.fill();
    // Label chip above the marker.
    ctx.font = 'bold 17px Georgia, serif';
    const w = ctx.measureText(h.label).width + 20;
    ctx.fillStyle = 'rgba(20, 10, 30, 0.88)';
    roundRect(ctx, h.x - w / 2, h.y - 62, w, 28, 8); ctx.fill();
    ctx.strokeStyle = '#e8a94c'; ctx.lineWidth = 1.5;
    roundRect(ctx, h.x - w / 2, h.y - 62, w, 28, 8); ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(h.label, h.x, h.y - 47);
    ctx.restore();
  }
}
