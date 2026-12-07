// inventory.js — Budi's satchel: always two objects, drawn in code.
// The brass lamp changes with the story (empty, full of oil, lit);
// the rope is always there, coiled and ready.

const ITEMS = [
  { id: 'lamp', name: 'Brass lamp' },
  { id: 'rope', name: 'Coil of rope' },
];

function lampLabel(state) {
  if (state.flags.lampLit) return 'Brass lamp (lit)';
  if (state.flags.lampFull) return 'Brass lamp (full)';
  return 'Brass lamp';
}

function drawLampIcon(ctx, lit, full) {
  ctx.clearRect(0, 0, 32, 32);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.ellipse(16, 20, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(24, 16, 6, 4);
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath(); ctx.moveTo(16, 12); ctx.lineTo(16, 4); ctx.lineTo(19, 12); ctx.closePath(); ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffe98a';
    ctx.beginPath(); ctx.ellipse(16, 8, 5, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 233, 138, 0.9)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(16 + Math.cos(a) * 9, 8 + Math.sin(a) * 11);
      ctx.lineTo(16 + Math.cos(a) * 12, 8 + Math.sin(a) * 15); ctx.stroke();
    }
  } else if (full) {
    ctx.fillStyle = '#ffd94c';
    ctx.beginPath(); ctx.arc(16, 8, 3, 0, Math.PI * 2); ctx.fill();
  }
}

function drawRopeIcon(ctx) {
  ctx.clearRect(0, 0, 32, 32);
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(16, 20 - i * 4, 11 - i * 2, 5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(16, 10); ctx.quadraticCurveTo(26, 6, 28, 12); ctx.stroke();
}

function renderInventory(state, slotsEl, onSelect) {
  slotsEl.innerHTML = '';
  for (const item of ITEMS) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (state.selectedItem === item.id ? ' selected' : '');
    slot.dataset.item = item.id;
    const icon = document.createElement('canvas');
    icon.width = 32; icon.height = 32;
    const ictx = icon.getContext('2d');
    if (item.id === 'lamp') drawLampIcon(ictx, state.flags.lampLit, state.flags.lampFull);
    else drawRopeIcon(ictx);
    const label = document.createElement('span');
    label.textContent = item.id === 'lamp' ? lampLabel(state) : item.name;
    slot.appendChild(icon);
    slot.appendChild(label);
    slot.addEventListener('click', (e) => { e.stopPropagation(); onSelect(item.id); });
    slotsEl.appendChild(slot);
  }
}
