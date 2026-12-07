// detail.js — extra painted detail for Pantai Senja (visual polish pass).
// Adds background props, texture and atmosphere to the two scenes so the
// pictures feel full instead of flat. Everything here is drawn AFTER the
// base scene and BEFORE the hotspot markers and Budi, so the required
// elements (character, hotspots, dialogue, inventory) stay on top and
// readable. All art is code-drawn canvas 2D in the warm dusk palette;
// no image files, no network.

// ---------- tiny helpers ----------

function detailStar(ctx, x, y, r, alpha) {
  // A four-point sparkle, for the early-evening sky and lamp glints.
  ctx.fillStyle = 'rgba(255, 240, 200, ' + alpha + ')';
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function detailBird(ctx, x, y, s, flap) {
  // A distant bird: two short strokes, wings mid-flap.
  ctx.strokeStyle = 'rgba(40, 20, 50, 0.75)';
  ctx.lineWidth = 2.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y - flap * 3);
  ctx.quadraticCurveTo(x - 4 * s, y + 2, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y + 2, x + 9 * s, y - flap * 3);
  ctx.stroke();
}

function detailShell(ctx, x, y, s, color) {
  // A small ridged shell lying on the sand.
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 7 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 60, 20, 0.5)';
  ctx.lineWidth = 1.5;
  for (const off of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(x + off * s, y - 1);
    ctx.lineTo(x + off * s * 1.4, y - 6 * s);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.arc(x - 2 * s, y - 3 * s, 1.5 * s, 0, Math.PI * 2);
  ctx.fill();
}

function detailStarfish(ctx, x, y, s, color) {
  // A five-armed starfish, slightly tilted.
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5 + 0.3;
    const px = x + Math.cos(a) * 11 * s;
    const py = y + Math.sin(a) * 11 * s;
    const ix = x + Math.cos(a + Math.PI / 5) * 4.5 * s;
    const iy = y + Math.sin(a + Math.PI / 5) * 4.5 * s;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5 + 0.3;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 1.2 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function detailGrass(ctx, x, y, s) {
  // A tuft of dry beach grass at the very bottom edge.
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 2 * s;
  ctx.lineCap = 'round';
  for (const lean of [-9, -4, 0, 4, 9]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.6 * s, y - 9 * s, x + lean * s, y - 15 * s);
    ctx.stroke();
  }
}

function detailCrate(ctx, x, y, s) {
  // A wooden crate, planks and corner posts.
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(x, y, 40 * s, 30 * s);
  ctx.strokeStyle = '#5a3016';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 40 * s, 30 * s);
  ctx.beginPath();
  ctx.moveTo(x, y + 15 * s);
  ctx.lineTo(x + 40 * s, y + 15 * s);
  ctx.moveTo(x + 20 * s, y);
  ctx.lineTo(x + 20 * s, y + 30 * s);
  ctx.stroke();
  ctx.fillStyle = '#6a3d1c';
  ctx.fillRect(x, y, 5 * s, 30 * s);
  ctx.fillRect(x + 35 * s, y, 5 * s, 30 * s);
}

function detailBarrel(ctx, x, y, s) {
  // A squat barrel with two iron bands.
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath();
  ctx.ellipse(x, y, 17 * s, 22 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9a6a3a';
  ctx.beginPath();
  ctx.ellipse(x, y - 20 * s, 14 * s, 5 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.ellipse(x, y - 10 * s, 16 * s, 21 * s, 0, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y + 10 * s, 16 * s, 21 * s, 0, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
}

function detailLantern(ctx, x, y, s) {
  // A small hanging lantern, warm amber glow.
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 14 * s);
  ctx.lineTo(x, y - 4 * s);
  ctx.stroke();
  const glow = ctx.createRadialGradient(x, y + 6 * s, 2, x, y + 6 * s, 26 * s);
  glow.addColorStop(0, 'rgba(255, 210, 120, 0.55)');
  glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 26 * s, y - 20 * s, 52 * s, 52 * s);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(x - 8 * s, y - 4 * s);
  ctx.lineTo(x + 8 * s, y - 4 * s);
  ctx.lineTo(x + 6 * s, y + 14 * s);
  ctx.lineTo(x - 6 * s, y + 14 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x, y + 5 * s, 4.5 * s, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- village: sky ----------

function drawDuskStars(ctx, t) {
  // The first stars, high up where the dusk is already dark.
  const spots = [
    [90, 26, 2.2], [250, 14, 1.8], [420, 30, 2.4], [620, 18, 1.6],
    [820, 34, 2.2], [990, 16, 1.8], [1150, 30, 2.4], [80, 62, 1.5],
    [540, 52, 1.7], [1080, 58, 1.6], [330, 44, 1.4], [720, 60, 1.5],
  ];
  for (let i = 0; i < spots.length; i++) {
    const [x, y, r] = spots[i];
    const tw = 0.45 + 0.35 * Math.sin(t * 0.0012 + i * 1.7);
    detailStar(ctx, x, y, r, tw);
  }
}

function drawSkyBirds(ctx, t) {
  // Three birds coming home, drifting slowly across the dusk.
  const drift = Math.sin(t * 0.0001) * 14;
  detailBird(ctx, 200 + drift, 58, 1, Math.sin(t * 0.004));
  detailBird(ctx, 620 + drift * 0.6, 42, 0.85, Math.sin(t * 0.004 + 2));
  detailBird(ctx, 980 + drift * 0.8, 66, 0.9, Math.sin(t * 0.004 + 4));
  detailBird(ctx, 1150 + drift * 0.5, 48, 0.75, Math.sin(t * 0.004 + 1));
}

function drawSkyCloudsExtra(ctx) {
  // Two more small clouds, warm underneath from the setting sun.
  ctx.fillStyle = 'rgba(255, 170, 140, 0.8)';
  ctx.beginPath();
  ctx.ellipse(520, 118, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 130, 0.75)';
  ctx.beginPath();
  ctx.ellipse(1200, 102, 56, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 200, 150, 0.7)';
  ctx.beginPath();
  ctx.ellipse(60, 182, 48, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- village: sea ----------

function drawSeaBoats(ctx) {
  // Four more distant boats waiting on the horizon, clear of the labels.
  ctx.fillStyle = 'rgba(40, 25, 60, 0.85)';
  for (const bx of [150, 480, 620, 980]) {
    ctx.beginPath();
    ctx.moveTo(bx - 22, 322);
    ctx.lineTo(bx + 22, 322);
    ctx.lineTo(bx + 12, 333);
    ctx.lineTo(bx - 12, 333);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(bx - 2, 307, 3, 15);
    // A tiny sail catching the last light.
    ctx.fillStyle = 'rgba(255, 220, 170, 0.7)';
    ctx.beginPath();
    ctx.moveTo(bx + 2, 308);
    ctx.lineTo(bx + 16, 322);
    ctx.lineTo(bx + 2, 322);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(40, 25, 60, 0.85)';
  }
}

function drawSeaWaves(ctx, t) {
  // More wave dashes and foam, plus a foam line where sea meets sand.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  for (let i = 0; i < 16; i++) {
    const x = (i * 173 + 60) % 1280;
    const y = 312 + (i * 41) % 76;
    ctx.fillRect(x, y, 44 + (i % 3) * 14, 2);
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  for (let i = 0; i < 22; i++) {
    const x = i * 60 + Math.sin(t * 0.0007 + i) * 5;
    ctx.beginPath();
    ctx.arc(x, 396, 7, Math.PI, 0);
    ctx.fill();
  }
}

// ---------- village: beach props ----------

function drawBeachProps(ctx) {
  // Shells, starfish, pebbles, seaweed, driftwood and a bucket — the sand
  // is a beach people live on, not an empty floor.
  detailShell(ctx, 120, 545, 1, '#f3a8b8');
  detailShell(ctx, 420, 565, 0.9, '#fff6dd');
  detailShell(ctx, 980, 555, 1, '#f3a86a');
  detailShell(ctx, 1150, 545, 0.9, '#f3a8b8');
  detailShell(ctx, 700, 552, 0.8, '#fff6dd');
  detailStarfish(ctx, 180, 578, 1, '#e86a4e');
  detailStarfish(ctx, 700, 582, 0.9, '#f3a86a');
  detailStarfish(ctx, 1080, 578, 1, '#e86a4e');
  // Pebble clusters.
  ctx.fillStyle = 'rgba(90, 60, 40, 0.5)';
  for (const [x, y, r] of [[300, 560, 4], [312, 566, 3], [600, 575, 4], [612, 570, 3], [900, 570, 4], [60, 560, 3]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Seaweed strands, dark green against the sand.
  ctx.strokeStyle = '#2e5a3a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [x, y] of [[60, 525], [500, 545], [1180, 525]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 12, y - 12, x + 4, y - 22);
    ctx.quadraticCurveTo(x + 18, y - 12, x + 26, y - 20);
    ctx.stroke();
  }
  // Driftwood, left of Father's boat.
  ctx.strokeStyle = '#6a3d1c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(120, 508);
  ctx.quadraticCurveTo(150, 496, 182, 506);
  ctx.stroke();
  ctx.strokeStyle = '#8a5a2e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(150, 502);
  ctx.lineTo(158, 488);
  ctx.stroke();
  // A red bucket and spade, right side near the lighthouse path.
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath();
  ctx.moveTo(1038, 528);
  ctx.lineTo(1062, 528);
  ctx.lineTo(1058, 552);
  ctx.lineTo(1042, 552);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a3016';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1038, 528);
  ctx.quadraticCurveTo(1050, 516, 1062, 528);
  ctx.stroke();
  ctx.strokeStyle = '#e8c86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1068, 552);
  ctx.lineTo(1080, 528);
  ctx.stroke();
  // A draped fishing net, right of the boat.
  ctx.strokeStyle = 'rgba(232, 216, 168, 0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(420, 500, 18, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(404, 498);
  ctx.lineTo(436, 498);
  ctx.moveTo(408, 508);
  ctx.lineTo(432, 508);
  ctx.stroke();
}

function drawStallExtras(ctx) {
  // Crates stacked left of the stall, barrels right of it, more fish on
  // the counter, and two warm lanterns hanging from the awning.
  detailCrate(ctx, 640, 462, 1);
  detailCrate(ctx, 646, 434, 0.9);
  detailBarrel(ctx, 978, 462, 1);
  detailBarrel(ctx, 1014, 468, 0.9);
  // Two more fish on the counter, and a basket of shells.
  ctx.fillStyle = '#9ab8c8';
  for (const fx of [858, 918]) {
    ctx.beginPath();
    ctx.ellipse(fx, 438, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx + 18, 438);
    ctx.lineTo(fx + 30, 430);
    ctx.lineTo(fx + 30, 446);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath(); ctx.arc(852, 436, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(912, 436, 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.ellipse(806, 440, 14, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f3a8b8';
  ctx.beginPath(); ctx.arc(800, 436, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6dd';
  ctx.beginPath(); ctx.arc(810, 436, 4, 0, Math.PI * 2); ctx.fill();
  // Hanging lanterns at the awning corners.
  detailLantern(ctx, 800, 412, 1);
  detailLantern(ctx, 960, 412, 1);
}

function drawHutExtras(ctx, t) {
  // Chimneys with smoke, a jar and plant by the first hut's door, a fence,
  // a fishing rod leaning on the second hut, and flower boxes.
  // Chimney on hut one (roof apex near x=120, y=278).
  ctx.fillStyle = '#7a4a3a';
  ctx.fillRect(146, 252, 16, 34);
  ctx.fillStyle = '#5a3016';
  ctx.fillRect(142, 248, 24, 8);
  // Smoke curls, drifting up and left.
  for (let i = 0; i < 3; i++) {
    const sy = 238 - i * 18 - Math.sin(t * 0.0009 + i) * 3;
    const sx = 154 - i * 7;
    ctx.fillStyle = 'rgba(240, 230, 220, ' + (0.5 - i * 0.13) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, 7 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Chimney on hut two (roof apex near x=531, y=300).
  ctx.fillStyle = '#7a4a3a';
  ctx.fillRect(556, 276, 15, 30);
  ctx.fillStyle = '#5a3016';
  ctx.fillRect(552, 272, 23, 7);
  for (let i = 0; i < 3; i++) {
    const sy = 262 - i * 17 - Math.sin(t * 0.0009 + i + 2) * 3;
    const sx = 563 - i * 6;
    ctx.fillStyle = 'rgba(240, 230, 220, ' + (0.5 - i * 0.13) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, 6 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Water jar and potted plant by hut one's door.
  ctx.fillStyle = '#a86a3a';
  ctx.beginPath();
  ctx.ellipse(45, 408, 13, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4a26';
  ctx.fillRect(40, 388, 10, 6);
  ctx.fillStyle = '#c94f3d';
  ctx.fillRect(196, 402, 18, 12);
  ctx.fillStyle = '#2e7a3a';
  ctx.beginPath();
  ctx.arc(205, 396, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(198, 392, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(212, 392, 6, 0, Math.PI * 2);
  ctx.fill();
  // Picket fence, left of hut one.
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(0, 424, 46, 5);
  for (let i = 0; i < 4; i++) {
    const fx = 4 + i * 12;
    ctx.fillRect(fx, 406, 6, 26);
    ctx.beginPath();
    ctx.moveTo(fx, 406);
    ctx.lineTo(fx + 3, 400);
    ctx.lineTo(fx + 6, 406);
    ctx.closePath();
    ctx.fill();
  }
  // Fishing rod leaning on hut two's wall.
  ctx.strokeStyle = '#6a3d1c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(596, 432);
  ctx.lineTo(616, 376);
  ctx.stroke();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(612, 382, 5, 0, Math.PI * 2);
  ctx.stroke();
  // Flower boxes under hut two's windows.
  for (const bx of [498, 556]) {
    ctx.fillStyle = '#6a3d1c';
    ctx.fillRect(bx, 400, 26, 8);
    ctx.fillStyle = '#c94f3d';
    ctx.beginPath(); ctx.arc(bx + 6, 396, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f3a8b8';
    ctx.beginPath(); ctx.arc(bx + 13, 394, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd94c';
    ctx.beginPath(); ctx.arc(bx + 20, 396, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  // Warm glow around the huts' lit windows.
  for (const [gx, gy] of [[120, 385], [540, 385]]) {
    const glow = ctx.createRadialGradient(gx, gy, 4, gx, gy, 60);
    glow.addColorStop(0, 'rgba(255, 217, 138, 0.28)');
    glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(gx - 60, gy - 60, 120, 120);
  }
}

function drawForegroundStrip(ctx) {
  // A darker foreground band with grass tufts and shells — depth.
  ctx.fillStyle = 'rgba(90, 45, 15, 0.16)';
  ctx.fillRect(0, 560, 1280, 40);
  detailGrass(ctx, 100, 598, 1);
  detailGrass(ctx, 400, 600, 1.1);
  detailGrass(ctx, 700, 598, 1);
  detailGrass(ctx, 1000, 600, 1.1);
  detailGrass(ctx, 1220, 598, 1);
  detailShell(ctx, 260, 582, 0.8, '#f3a8b8');
  detailShell(ctx, 850, 585, 0.8, '#fff6dd');
  ctx.fillStyle = 'rgba(90, 60, 40, 0.45)';
  ctx.beginPath(); ctx.arc(540, 580, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1120, 582, 3, 0, Math.PI * 2); ctx.fill();
}

// ---------- village: the whole pass ----------

function drawVillageDetails(ctx, state, t) {
  drawDuskStars(ctx, t);
  drawSkyBirds(ctx, t);
  drawSkyCloudsExtra(ctx);
  drawSeaBoats(ctx);
  drawSeaWaves(ctx, t);
  drawBeachProps(ctx);
  drawStallExtras(ctx);
  drawHutExtras(ctx, t);
  drawForegroundStrip(ctx);
}

// ---------- lamp room: wall props ----------

function drawRoomWallProps(ctx) {
  // A shelf of oil jars, a ship's wheel, and a hanging spyglass on the
  // upper walls — the room is a working keeper's room, not a bare box.
  // Shelf with jars (x 330–480, board at y 100).
  ctx.fillStyle = '#6a3d1c';
  ctx.fillRect(330, 100, 150, 9);
  ctx.fillRect(338, 109, 7, 14);
  ctx.fillRect(465, 109, 7, 14);
  // Three jars and a small oil can on the shelf.
  const jars = [[352, '#e8a94c', 13, 18], [388, '#5a8a6a', 11, 15], [420, '#4a6a8a', 12, 17]];
  for (const [jx, color, w, h] of jars) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(jx, 100 - h / 2, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(jx - 5, 100 - h - 6, 10, 6);
  }
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(448, 100);
  ctx.lineTo(462, 100);
  ctx.lineTo(460, 82);
  ctx.lineTo(452, 78);
  ctx.lineTo(450, 82);
  ctx.closePath();
  ctx.fill();
  // Ship's wheel, centre of the upper wall.
  const wx = 540, wy = 82;
  ctx.strokeStyle = '#8a5a2e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(wx, wy, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(wx + Math.cos(a) * 10, wy + Math.sin(a) * 10);
    ctx.lineTo(wx + Math.cos(a) * 34, wy + Math.sin(a) * 34);
    ctx.stroke();
  }
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.arc(wx, wy, 7, 0, Math.PI * 2);
  ctx.fill();
  // Spyglass hanging by a line from the ceiling.
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(860, 26);
  ctx.lineTo(860, 62);
  ctx.stroke();
  ctx.save();
  ctx.translate(860, 82);
  ctx.rotate(0.5);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(-26, -7, 52, 14);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(22, -9, 10, 18);
  ctx.fillStyle = '#2a3a5a';
  ctx.beginPath();
  ctx.arc(-28, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRoomShelves(ctx) {
  // A tall two-tier shelf on the right wall: oil cans, jars, a box.
  // A stool and a toolbox on the floor below it.
  ctx.fillStyle = '#6a3d1c';
  ctx.fillRect(1158, 300, 100, 8);
  ctx.fillRect(1158, 372, 100, 8);
  ctx.fillRect(1162, 308, 7, 64);
  ctx.fillRect(1247, 308, 7, 64);
  // Top tier: two oil cans and a jar.
  ctx.fillStyle = '#c94f3d';
  ctx.fillRect(1166, 272, 20, 28);
  ctx.fillStyle = '#8a2a1a';
  ctx.fillRect(1166, 272, 20, 6);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(1200, 300);
  ctx.lineTo(1218, 300);
  ctx.lineTo(1216, 278);
  ctx.lineTo(1206, 274);
  ctx.lineTo(1204, 278);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a8a6a';
  ctx.beginPath();
  ctx.ellipse(1238, 286, 10, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Bottom tier: two jars and a small box.
  ctx.fillStyle = '#4a6a8a';
  ctx.beginPath();
  ctx.ellipse(1180, 358, 11, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a94c';
  ctx.beginPath();
  ctx.ellipse(1212, 360, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(1228, 348, 22, 24);
  ctx.strokeStyle = '#5a3016';
  ctx.lineWidth = 2;
  ctx.strokeRect(1228, 348, 22, 24);
  // Stool on the floor.
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.ellipse(1210, 448, 24, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(1202, 452, 5, 20);
  ctx.fillRect(1213, 452, 5, 20);
  // Toolbox on the floor.
  ctx.fillStyle = '#a83a2a';
  ctx.fillRect(1168, 505, 44, 26);
  ctx.strokeStyle = '#5a1a10';
  ctx.lineWidth = 2;
  ctx.strokeRect(1168, 505, 44, 26);
  ctx.beginPath();
  ctx.moveTo(1180, 505);
  ctx.quadraticCurveTo(1190, 494, 1200, 505);
  ctx.stroke();
}

function drawRoomLeftWall(ctx) {
  // A bucket and mop, a small stool, and a framed keeper's note on the
  // left wall — clear of the rope-coil hotspot and its label.
  // Framed note.
  ctx.fillStyle = '#f3e2c2';
  ctx.fillRect(62, 384, 78, 52);
  ctx.strokeStyle = '#5a3016';
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 384, 78, 52);
  ctx.strokeStyle = 'rgba(60, 40, 20, 0.7)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(70, 398 + i * 10);
    ctx.lineTo(132, 398 + i * 10);
    ctx.stroke();
  }
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath();
  ctx.arc(128, 392, 3, 0, Math.PI * 2);
  ctx.fill();
  // Stool.
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.ellipse(100, 452, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(93, 456, 5, 18);
  ctx.fillRect(104, 456, 5, 18);
  // Bucket and mop.
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath();
  ctx.moveTo(188, 436);
  ctx.lineTo(212, 436);
  ctx.lineTo(208, 468);
  ctx.lineTo(192, 468);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(188, 436);
  ctx.quadraticCurveTo(200, 424, 212, 436);
  ctx.stroke();
  ctx.strokeStyle = '#8a5a2e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(186, 468);
  ctx.lineTo(170, 396);
  ctx.stroke();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(170, 396);
  ctx.lineTo(162, 388);
  ctx.stroke();
}

function drawRoomFloor(ctx) {
  // A woven rug under the great lamp, plank grain, an oil rag and a wrench.
  // Rug (Budi stands on it — drawn before him, so he stays on top).
  ctx.fillStyle = '#8a2a2a';
  ctx.fillRect(520, 532, 240, 44);
  ctx.strokeStyle = '#e8a94c';
  ctx.lineWidth = 3;
  ctx.strokeRect(526, 538, 228, 32);
  ctx.fillStyle = '#e8a94c';
  ctx.beginPath();
  ctx.moveTo(640, 542);
  ctx.lineTo(662, 554);
  ctx.lineTo(640, 566);
  ctx.lineTo(618, 554);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e2c2';
  ctx.beginPath();
  ctx.arc(560, 554, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(720, 554, 4, 0, Math.PI * 2);
  ctx.fill();
  // Plank grain strokes on the floor.
  ctx.strokeStyle = 'rgba(40, 20, 10, 0.35)';
  ctx.lineWidth = 1.5;
  for (const [x, y, len] of [[60, 510, 90], [300, 540, 110], [900, 500, 100], [1080, 560, 90], [420, 590, 120]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  // An oil rag, left side.
  ctx.fillStyle = '#9aa8b8';
  ctx.beginPath();
  ctx.moveTo(140, 542);
  ctx.lineTo(168, 538);
  ctx.lineTo(176, 552);
  ctx.lineTo(150, 558);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(40, 40, 60, 0.4)';
  ctx.beginPath();
  ctx.arc(158, 548, 6, 0, Math.PI * 2);
  ctx.fill();
  // A wrench, right side.
  ctx.strokeStyle = '#b8c0c8';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1100, 528);
  ctx.lineTo(1132, 516);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1136, 514, 7, 0.5, Math.PI * 1.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1098, 530, 5, 0, Math.PI * 2);
  ctx.stroke();
}

function drawLampExtras(ctx, state) {
  // Lens rings and a bright highlight on the glass, an oil can and a
  // flint on the lamp base, an oil level line when the lamp is full.
  const lx = 640;
  // Extra lens rings (thin arcs following the glass ellipse).
  ctx.strokeStyle = 'rgba(255, 240, 180, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(lx, 300, 32, 48, 0, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(lx, 300, 52, 68, 0, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();
  // Bright highlight, upper left of the glass.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(lx - 24, 268, 7, 16, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Oil level line when full.
  if (state.flags.lampFull) {
    ctx.strokeStyle = 'rgba(90, 60, 10, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx - 38, 330);
    ctx.lineTo(lx + 38, 330);
    ctx.stroke();
  }
  // Oil can on the lamp base, right side.
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(696, 430);
  ctx.lineTo(712, 430);
  ctx.lineTo(710, 408);
  ctx.lineTo(702, 404);
  ctx.lineTo(700, 408);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(700, 410);
  ctx.lineTo(692, 402);
  ctx.stroke();
  // Flint striker on the lamp base, left side.
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(584, 418, 16, 12);
  ctx.fillStyle = '#c8ccd2';
  ctx.fillRect(600, 420, 12, 8);
  // A wider, softer glow once the lamp is lit.
  if (state.flags.lampLit) {
    const glow = ctx.createRadialGradient(lx, 300, 20, lx, 300, 340);
    glow.addColorStop(0, 'rgba(255, 240, 170, 0.35)');
    glow.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 340, -40, 680, 680);
  }
}

function drawWindowExtras(ctx, state, t) {
  // Richer life inside the big round window: more sea sparkles, more
  // boats with lights once the lamp is lit, and a sun reflection streak.
  // Then the window frame is redrawn on top so the bars stay in front.
  ctx.save();
  ctx.beginPath();
  ctx.arc(1000, 210, 116, 0, Math.PI * 2);
  ctx.clip();
  // Sun reflection streak on the water.
  ctx.fillStyle = 'rgba(255, 210, 120, 0.35)';
  for (let i = 0; i < 10; i++) {
    const y = 256 + i * 5;
    const w = 26 - i;
    ctx.fillRect(960 - w / 2 + Math.sin(t * 0.001 + i) * 4, y, w, 2.5);
  }
  // Extra sea sparkles, kept clear of the window bars.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  for (const [x, y, w] of [[905, 268, 14], [940, 282, 12], [1020, 272, 14], [1060, 288, 12], [1095, 266, 12], [920, 296, 12], [1050, 300, 12]]) {
    ctx.fillRect(x, y, w, 2.5);
  }
  // Two more boats with lights once the lamp is lit (five in all).
  if (state.flags.lampLit) {
    ctx.fillStyle = '#2a1a3a';
    for (const bx of [905, 1095]) {
      ctx.beginPath();
      ctx.moveTo(bx - 18, 288);
      ctx.lineTo(bx + 18, 288);
      ctx.lineTo(bx + 9, 299);
      ctx.lineTo(bx - 9, 299);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#ffd94c';
    for (const bx of [905, 1095]) {
      ctx.beginPath();
      ctx.arc(bx, 279, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  // Frame back on top: outer ring and the two cross bars.
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(1000, 210, 122, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1000, 88);
  ctx.lineTo(1000, 332);
  ctx.moveTo(878, 210);
  ctx.lineTo(1122, 210);
  ctx.stroke();
  // Two stars and a tiny ship in the small round window.
  ctx.save();
  ctx.beginPath();
  ctx.arc(210, 160, 50, 0, Math.PI * 2);
  ctx.clip();
  detailStar(ctx, 238, 128, 5, 0.9);
  detailStar(ctx, 178, 186, 4, 0.7);
  ctx.fillStyle = 'rgba(30, 15, 50, 0.9)';
  ctx.beginPath();
  ctx.moveTo(228, 178);
  ctx.lineTo(252, 178);
  ctx.lineTo(246, 186);
  ctx.lineTo(234, 186);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(238, 166, 2, 12);
  ctx.restore();
}

// ---------- lamp room: the whole pass ----------

function drawLampRoomDetails(ctx, state, t) {
  drawRoomWallProps(ctx);
  drawRoomShelves(ctx);
  drawRoomLeftWall(ctx);
  drawRoomFloor(ctx);
  drawLampExtras(ctx, state);
  drawWindowExtras(ctx, state, t);
}
