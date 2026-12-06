// The painted scene: one night-market stall, drawn in code — sky, moon, string lights,
// the awning, the jars, Mira, the cat, the chest and the sleeping sailor. No images are
// loaded; every shape is a canvas path, so the game plays with zero network requests.

import { HOTSPOTS, hotspotSolved } from './hotspots.js';

const W = 1280;
const H = 720;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function star(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#fff8d6';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSky(ctx, t, won) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, won ? '#2a1a4e' : '#160a30');
  sky.addColorStop(0.55, won ? '#4a2a6e' : '#2c1448');
  sky.addColorStop(1, '#5c2e4e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  // Stars, twinkling slowly.
  for (let i = 0; i < 70; i++) {
    const x = (i * 173 + 41) % W;
    const y = ((i * 97 + 23) % 260) + 8;
    star(ctx, x, y, 1 + (i % 3) * 0.5, 0.35 + 0.3 * Math.sin(t * 0.7 + i));
  }
  // The moon, big and low over the rooftops.
  const moon = ctx.createRadialGradient(1120, 110, 10, 1120, 110, 90);
  moon.addColorStop(0, 'rgba(255, 244, 200, 0.95)');
  moon.addColorStop(0.5, 'rgba(255, 236, 170, 0.55)');
  moon.addColorStop(1, 'rgba(255, 236, 170, 0)');
  ctx.fillStyle = moon;
  ctx.fillRect(1010, 0, 220, 220);
  ctx.fillStyle = '#ffedb8';
  ellipse(ctx, 1120, 110, 44, 44);
  ctx.fill();
  ctx.fillStyle = 'rgba(220, 180, 120, 0.5)';
  ellipse(ctx, 1105, 100, 9, 7);
  ctx.fill();
  ellipse(ctx, 1135, 125, 6, 5);
  ctx.fill();
  // Rooftops and chimneys down the lane.
  ctx.fillStyle = '#1c0f33';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.lineTo(120, 230); ctx.lineTo(240, 300); ctx.lineTo(360, 240);
  ctx.lineTo(480, 300); ctx.lineTo(620, 235); ctx.lineTo(760, 300); ctx.lineTo(900, 245);
  ctx.lineTo(1040, 300); ctx.lineTo(1180, 240); ctx.lineTo(1280, 295); ctx.lineTo(1280, 330);
  ctx.lineTo(0, 330); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#241640';
  for (const x of [90, 420, 700, 990]) ctx.fillRect(x, 205, 26, 60);
}

function drawStringLights(ctx, t, won) {
  ctx.strokeStyle = 'rgba(60, 35, 15, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.quadraticCurveTo(640, 150, 1280, 55);
  ctx.stroke();
  const colors = ['#ffd166', '#ff8fa3', '#9be7c4', '#8ecae6'];
  for (let i = 0; i < 24; i++) {
    const u = i / 23;
    const x = u * 1280;
    const y = 60 + Math.sin(u * Math.PI) * 62 - u * 5;
    const glow = won ? 1 : 0.55 + 0.35 * Math.sin(t * 2 + i * 1.7);
    ctx.save();
    ctx.globalAlpha = Math.max(0.25, glow);
    ctx.fillStyle = colors[i % colors.length];
    ctx.shadowColor = colors[i % colors.length];
    ctx.shadowBlur = won ? 18 : 10;
    ellipse(ctx, x, y + 14, 7, 9);
    ctx.fill();
    ctx.restore();
  }
}

function drawAwning(ctx) {
  // Striped awning over the stall.
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#b23a48' : '#f4e3c1';
    ctx.beginPath();
    ctx.moveTo(320 + i * 64, 150);
    ctx.lineTo(384 + i * 64, 150);
    ctx.lineTo(396 + i * 64, 205);
    ctx.lineTo(308 + i * 64, 205);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7c2d38';
  ctx.fillRect(300, 200, 680, 10);
  ctx.fillStyle = '#ffd166';
  ctx.font = '700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MIRA · TEA & LANTERNS', 640, 192);
}

function drawShelves(ctx, t) {
  // Back shelves crowded with jars, tins and paper lanterns.
  ctx.fillStyle = '#3a2417';
  ctx.fillRect(330, 250, 620, 14);
  ctx.fillRect(330, 330, 620, 14);
  const jars = ['#e07a5f', '#81b29a', '#f2cc8f', '#8ecae6', '#e07a5f', '#f2cc8f'];
  for (let i = 0; i < 6; i++) {
    const x = 360 + i * 96;
    ctx.fillStyle = jars[i];
    roundRect(ctx, x, 208, 52, 42, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(x + 8, 214, 8, 30);
    ctx.fillStyle = '#2a1600';
    ctx.fillRect(x + 12, 200, 28, 8);
  }
  // Paper lanterns on the lower shelf, swaying a little.
  for (let i = 0; i < 5; i++) {
    const x = 380 + i * 130;
    const sway = Math.sin(t * 0.9 + i * 2) * 3;
    ctx.save();
    ctx.translate(x + sway, 302);
    ctx.fillStyle = ['#ff6b6b', '#ffd166', '#ff8fa3', '#9be7c4', '#ffb703'][i];
    ctx.shadowColor = '#ffb703';
    ctx.shadowBlur = 12;
    ellipse(ctx, 0, 0, 26, 30);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(60, 20, 10, 0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 20, 292); ctx.lineTo(x + 20, 292); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 20, 312); ctx.lineTo(x + 20, 312); ctx.stroke();
  }
}

function drawCounter(ctx) {
  ctx.fillStyle = '#4a2c17';
  roundRect(ctx, 300, 510, 680, 130, 10);
  ctx.fill();
  ctx.fillStyle = '#5d3a20';
  roundRect(ctx, 300, 510, 680, 26, 10);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 220, 140, 0.12)';
  ctx.fillRect(320, 540, 640, 8);
  // A bowl of star anise and a teapot, for the smell of the place.
  ctx.fillStyle = '#8d5a2b';
  ellipse(ctx, 540, 500, 34, 12);
  ctx.fill();
  ctx.fillStyle = '#c98a4b';
  ellipse(ctx, 540, 496, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#3d2b1f';
  ellipse(ctx, 530, 495, 4, 3); ctx.fill();
  ellipse(ctx, 548, 494, 4, 3); ctx.fill();
  ctx.fillStyle = '#b98a3e';
  ctx.beginPath(); ctx.arc(460, 478, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a1e';
  ctx.fillRect(452, 452, 16, 10);
}

function drawMira(ctx, t, state) {
  // Mira, the stallkeeper: warm silhouette, red shawl, hair bun, one hand on her hip.
  const bob = Math.sin(t * 1.4) * 2;
  ctx.save();
  ctx.translate(430, 300 + bob);
  // Shawl and dress.
  ctx.fillStyle = '#a4243b';
  ctx.beginPath();
  ctx.moveTo(-58, 210); ctx.quadraticCurveTo(-70, 90, -34, 55);
  ctx.lineTo(34, 55); ctx.quadraticCurveTo(70, 90, 58, 210);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7c1d2e';
  ctx.beginPath(); ctx.moveTo(-58, 210); ctx.lineTo(58, 210); ctx.lineTo(52, 160); ctx.lineTo(-52, 160); ctx.closePath(); ctx.fill();
  // Apron with a pocket full of string.
  ctx.fillStyle = '#f4e3c1';
  ctx.beginPath(); ctx.moveTo(-30, 80); ctx.lineTo(30, 80); ctx.lineTo(40, 205); ctx.lineTo(-40, 205); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#b98a3e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-30, 80); ctx.lineTo(30, 80); ctx.stroke();
  // Head, bun, warm smile.
  ctx.fillStyle = '#e8b98a';
  ellipse(ctx, 0, 22, 26, 30); ctx.fill();
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath(); ctx.arc(0, 4, 26, Math.PI, 0); ctx.fill();
  ellipse(ctx, 0, -22, 14, 12); ctx.fill();
  ctx.fillStyle = '#ffd166';
  ellipse(ctx, 0, -22, 5, 4); ctx.fill();
  ctx.fillStyle = '#2b1a12';
  ellipse(ctx, -9, 20, 3, 4); ctx.fill();
  ellipse(ctx, 9, 20, 3, 4); ctx.fill();
  ctx.strokeStyle = '#7c2d38'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 30, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // One arm resting on the counter, one hand on her hip.
  ctx.strokeStyle = '#a4243b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-32, 78); ctx.quadraticCurveTo(-70, 130, -58, 190); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(32, 78); ctx.quadraticCurveTo(62, 120, 46, 165); ctx.stroke();
  ctx.restore();
  // Her speech is in the dialogue bar; a small "!" when she has something new to say.
  if (!state.hasKey || (!state.chestOpen && state.hasKey)) {
    ctx.fillStyle = '#ffd166';
    ctx.font = '700 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', 500, 268 + Math.sin(t * 3) * 4);
  }
}

function drawCat(ctx, t, state) {
  // The ginger cat, asleep on a crate — with something shiny under one paw.
  const breathe = Math.sin(t * 1.1) * 2;
  ctx.save();
  ctx.translate(245, 452);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(-95, 32, 190, 60);
  ctx.fillStyle = '#7d5230';
  ctx.fillRect(-95, 32, 190, 10);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-30, 42); ctx.lineTo(-30, 92); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 42); ctx.lineTo(30, 92); ctx.stroke();
  // Curled body.
  ctx.fillStyle = '#e07840';
  ellipse(ctx, 0, 8 + breathe, 72, 34); ctx.fill();
  // Head tucked on paws, tail curling around.
  ellipse(ctx, -52, -6, 26, 20); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-72, -22); ctx.lineTo(-64, -38); ctx.lineTo(-54, -22); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-44, -24); ctx.lineTo(-38, -40); ctx.lineTo(-28, -24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e07840'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(62, 18); ctx.quadraticCurveTo(92, 6 + Math.sin(t * 0.8) * 6, 78, -18); ctx.stroke();
  // Stripes and a shut eye.
  ctx.strokeStyle = '#b85c28'; ctx.lineWidth = 3;
  for (const dx of [-14, 2, 18]) {
    ctx.beginPath(); ctx.moveTo(dx, -18); ctx.lineTo(dx + 4, -4); ctx.stroke();
  }
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-56, -4, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // The shiny thing under her paw — gone once the player has it.
  if (!state.hasKey) {
    ctx.fillStyle = '#ffd166';
    ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 14;
    ellipse(ctx, 48, 26, 12, 7); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.fillStyle = '#fff3d6';
    ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('✦', 293, 482);
    ctx.restore();
  } else {
    ctx.restore();
  }
}

function drawChest(ctx, state) {
  // The locked tea chest on the counter.
  ctx.save();
  ctx.translate(665, 466);
  ctx.fillStyle = '#5d3a20';
  roundRect(ctx, -70, -42, 140, 84, 8); ctx.fill();
  ctx.fillStyle = '#4a2c17';
  roundRect(ctx, -70, -42, 140, 26, 8); ctx.fill();
  ctx.strokeStyle = '#b98a3e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-70, -14); ctx.lineTo(70, -14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -42); ctx.lineTo(-8, 42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -42); ctx.lineTo(8, 42); ctx.stroke();
  if (!state.chestOpen) {
    // Brass padlock.
    ctx.fillStyle = '#d9a441';
    roundRect(ctx, -16, -8, 32, 26, 5); ctx.fill();
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, -10, 11, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#2b1a12';
    ellipse(ctx, 0, 2, 4, 5); ctx.fill();
  } else {
    // Open: lid tipped back, moon tea glowing inside.
    ctx.fillStyle = '#5d3a20';
    ctx.save(); ctx.translate(0, -42); ctx.rotate(-0.7); ctx.fillRect(-70, -26, 140, 26); ctx.restore();
    ctx.fillStyle = '#9be7c4';
    ctx.shadowColor = '#9be7c4'; ctx.shadowBlur = 16;
    ellipse(ctx, 0, -6, 34, 12); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.fillStyle = '#fff3d6';
    ctx.font = 'italic 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('moon tea — smells like midnight and honey', 665, 400);
    ctx.restore();
    return;
  }
  ctx.restore();
}

function drawSailor(ctx, t, state) {
  // The sailor, asleep on his stool since Tuesday — or awake and laughing, after the tea.
  const snore = state.won ? 0 : Math.sin(t * 1.6) * 3;
  ctx.save();
  ctx.translate(1045, 405);
  // Stool.
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(-40, 92, 80, 12);
  ctx.fillRect(-30, 104, 10, 40);
  ctx.fillRect(20, 104, 10, 40);
  // Coat and belly.
  ctx.fillStyle = '#2e4a6b';
  ctx.beginPath();
  ctx.moveTo(-52, 100); ctx.quadraticCurveTo(-64, 0, -30, -28);
  ctx.lineTo(30, -28); ctx.quadraticCurveTo(64, 0, 52, 100);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4e3c1';
  ctx.beginPath(); ctx.moveTo(-14, -28); ctx.lineTo(14, -28); ctx.lineTo(20, 30); ctx.lineTo(-20, 30); ctx.closePath(); ctx.fill();
  // Head tipped back, cap over one eye.
  ctx.fillStyle = '#d9a06b';
  ellipse(ctx, 6, -52 + snore, 26, 28); ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.arc(2, -72 + snore, 26, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ellipse(ctx, 2, -76 + snore, 24, 8); ctx.fill();
  ctx.fillStyle = '#2e4a6b';
  ctx.fillRect(-24, -72 + snore, 52, 8);
  // Beard: a chin crescent hanging below the jaw, never a mask over the face.
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.moveTo(-16, -32 + snore); ctx.quadraticCurveTo(6, -4 + snore, 28, -30 + snore); ctx.lineTo(20, -42 + snore); ctx.lineTo(-10, -42 + snore); ctx.closePath(); ctx.fill();
  if (!state.won) {
    // One shut eye on open skin, and a small round snoring mouth.
    ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(12, -58 + snore, 5, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#7c2d38';
    ctx.beginPath(); ctx.arc(8, -38 + snore, 4, 0, Math.PI * 2); ctx.fill();
    // Snore bubbles.
    const puff = (t * 0.5) % 1;
    ctx.fillStyle = `rgba(255, 243, 214, ${0.85 * (1 - puff)})`;
    ctx.font = '700 20px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('z', 52, -78 - puff * 34);
    ctx.font = '700 15px Georgia, serif';
    ctx.fillText('z', 64, -66 - puff * 26);
    ctx.fillStyle = '#ffd166';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('asleep since Tuesday', 0, -108);
  } else {
    // Awake: laughing eyes, open smile, arms wide.
    ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -54, 5, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(18, -54, 5, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(8, -40, 10, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.strokeStyle = '#2e4a6b'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, 10); ctx.quadraticCurveTo(-80, -10, -84, -40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(40, 10); ctx.quadraticCurveTo(80, -10, 84, -40); ctx.stroke();
  }
  ctx.restore();
}

function drawGreatLantern(ctx, t, won) {
  // The great paper lantern above the stall — dark until the sailor wakes.
  const lit = won;
  const sway = Math.sin(t * 0.7) * 4;
  ctx.save();
  ctx.translate(640 + sway, 118);
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -118); ctx.lineTo(0, -34); ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 130);
    glow.addColorStop(0, 'rgba(255, 209, 102, 0.55)');
    glow.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-130, -130, 260, 260);
  }
  ctx.fillStyle = lit ? '#ffd166' : '#8a6a4a';
  if (lit) { ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 30; }
  ellipse(ctx, 0, 0, 34, 40); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = lit ? '#a4243b' : 'rgba(40, 20, 10, 0.6)';
  ctx.lineWidth = 2;
  for (const dy of [-22, 0, 22]) {
    ctx.beginPath(); ctx.moveTo(-30, dy); ctx.lineTo(30, dy); ctx.stroke();
  }
  ctx.fillStyle = '#a4243b';
  ctx.fillRect(-10, -48, 20, 10);
  ctx.fillRect(-10, 38, 20, 8);
  ctx.restore();
}

function drawFireflies(ctx, t, state) {
  // Fireflies drift over the lane once the market wakes; a few always hover near the stall.
  const count = state.won ? 26 : 8;
  for (let i = 0; i < count; i++) {
    const x = (i * 211 + Math.sin(t * 0.5 + i * 2.3) * 60 + 1200) % 1240 + 20;
    const y = 300 + ((i * 137) % 260) + Math.sin(t * 0.9 + i) * 24;
    const a = 0.25 + 0.55 * Math.max(0, Math.sin(t * 2 + i * 1.9));
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#ffe27a';
    ctx.shadowColor = '#ffe27a'; ctx.shadowBlur = 10;
    ellipse(ctx, x, y, 3, 3); ctx.fill();
    ctx.restore();
  }
}

function drawHotspotGlow(ctx, t, state, hoverId) {
  for (const spot of HOTSPOTS) {
    const solved = hotspotSolved(spot, state);
    const isFlash = state.flash && state.flash.id === spot.id && state.time < state.flash.until;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
    const alpha = isFlash ? 0.95 : solved ? 0.18 + 0.1 * pulse : 0.35 + 0.35 * pulse;
    const radius = spot.r * (isFlash ? 1.12 : 1 + 0.06 * pulse);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = isFlash ? '#ffffff' : '#ffd166';
    ctx.lineWidth = hoverId === spot.id ? 5 : 3;
    ctx.shadowColor = '#ffd166';
    ctx.shadowBlur = 18;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -t * 24;
    ctx.beginPath();
    ctx.arc(spot.cx, spot.cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    if (hoverId === spot.id) {
      ctx.save();
      ctx.fillStyle = 'rgba(24, 12, 44, 0.92)';
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1;
      ctx.font = 'italic 15px Georgia, serif';
      const label = spot._label ?? spot.label;
      const w = ctx.measureText(label).width + 24;
      const x = Math.min(Math.max(spot.cx - w / 2, 8), W - w - 8);
      const y = spot.cy - spot.r - 42;
      roundRect(ctx, x, y, w, 30, 8);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffe9b0';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + w / 2, y + 20);
      ctx.restore();
    }
  }
}

/** Paint the whole scene for the current state. `hoverId` is the hotspot under the mouse. */
export function drawScene(ctx, state, hoverId) {
  ctx.clearRect(0, 0, W, H);
  drawSky(ctx, state.time, state.won);
  drawGreatLantern(ctx, state.time, state.won);
  drawStringLights(ctx, state.time, state.won);
  drawShelves(ctx, state.time);
  drawAwning(ctx);
  drawCat(ctx, state.time, state);
  drawMira(ctx, state.time, state);
  drawSailor(ctx, state.time, state);
  drawCounter(ctx);
  // The chest sits on the counter, so it is painted on top of the counter edge.
  drawChest(ctx, state);
  drawFireflies(ctx, state.time, state);
  drawHotspotGlow(ctx, state.time, state, hoverId);
  // Warm light pooling on the ground once the market wakes.
  if (state.won) {
    const pool = ctx.createRadialGradient(640, 640, 40, 640, 640, 420);
    pool.addColorStop(0, 'rgba(255, 209, 102, 0.22)');
    pool.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 300, W, 420);
    drawHotspotGlow(ctx, state.time, state, hoverId);
  }
}
