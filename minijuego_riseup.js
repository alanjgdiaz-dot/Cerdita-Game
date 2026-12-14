// Módulo Minijuego 1: EL CABEZÓN RISE UP (ya integrado dentro de index.html; este archivo se mantiene sincronizado)
/* ---------- Carlos Globo Animado (con Squash & Stretch y expresiones) ---------- */
function drawCarlosBalloon(c, x, y, o = {}) {
  const t = o.t || 0, s = o.s || 1, panic = !!o.panic, boost = !!o.boost;
  const vx = o.vx || 0;
  const wag = Math.sin(t * 14) * 6 + vx * 0.025;
  const tilt = Math.sin(t * 2.6) * 0.06 + vx * 0.00038;
  const squashX = (1 + Math.sin(t * 5.2) * 0.028 + Math.abs(vx) * 0.00012) * (o.sx || 1);
  const squashY = (2 - squashX) * (o.sy || 1);

  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(s * squashX, s * squashY);
  c.lineCap = 'round';
  c.lineJoin = 'round';

  // Aura si tiene Mega Escudo activo
  if (boost) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    const ap = 1 + Math.sin(t * 9) * 0.07;
    const aura = c.createRadialGradient(0, 0, 25, 0, 0, 104 * ap);
    aura.addColorStop(0, 'rgba(255, 225, 90, 0.5)');
    aura.addColorStop(0.55, 'rgba(255, 190, 60, 0.22)');
    aura.addColorStop(1, 'rgba(255, 190, 60, 0)');
    c.fillStyle = aura;
    c.beginPath();
    c.arc(0, 0, 104 * ap, 0, TAU);
    c.fill();
    c.restore();
  }

  // Cola de cochino colgando abajo como cuerda de globo (con física de arrastre)
  const tail = () => {
    c.beginPath();
    c.moveTo(0, 48);
    c.bezierCurveTo(-14 - vx * 0.03, 68 + wag, 16 - vx * 0.05, 82 - wag, -4 - vx * 0.07, 96);
    c.bezierCurveTo(-14 - vx * 0.08, 104, 6 - vx * 0.09, 114, -2 - vx * 0.1, 122);
  };
  tail(); c.strokeStyle = '#b0625f'; c.lineWidth = 7.5; c.stroke();
  tail(); c.strokeStyle = '#f4aaa2'; c.lineWidth = 4.2; c.stroke();

  // Hélice / gorrito propulsor arriba de la cabezota
  c.fillStyle = '#334155';
  c.fillRect(-4, -66, 8, 12);
  const propSpeed = boost ? 44 : 28;
  const propW = 36 * Math.abs(Math.cos(t * propSpeed)) + 6;
  // disco borroso de la hélice (motion blur) + aspa nítida
  c.save();
  c.fillStyle = boost ? '#8dffb0' : '#ffe14d';
  c.globalAlpha = 0.24; c.beginPath(); c.ellipse(0, -69, 42, 7, 0, 0, TAU); c.fill();
  c.globalAlpha = 0.5;  c.beginPath(); c.ellipse(0, -69, propW + 4, 4, 0, 0, TAU); c.fill();
  c.restore();
  c.fillStyle = boost ? '#8dffb0' : '#ffe14d';
  rr(c, -propW, -71, propW * 2, 5.5, 2.5);
  c.fill();

  // Cabezota inflada de Carlos
  const sk = c.createRadialGradient(-12, -16, 10, 0, 0, 66);
  sk.addColorStop(0, '#ffd9cf');
  sk.addColorStop(0.75, '#efa49c');
  sk.addColorStop(1, '#d6847c');
  c.beginPath();
  c.ellipse(0, 0, 54, 50, 0, 0, TAU);
  c.fillStyle = sk;
  c.fill();
  c.strokeStyle = '#a45f5b';
  c.lineWidth = 2.6;
  c.stroke();

  // Brillo de globo inflado
  c.fillStyle = 'rgba(255,255,255,0.28)';
  c.beginPath();
  c.ellipse(-22, -22, 14, 7, -0.55, 0, TAU);
  c.fill();

  // Papada inferior
  ell(c, 12, 34, 28, 16, '#dd978f', '#b06a66', 2);

  // Orejas de cerdo (se mueven con el viento)
  const earFlop = Math.sin(t * 11) * 3;
  c.fillStyle = '#eba59d'; c.strokeStyle = '#b06a66'; c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-36, -16);
  c.quadraticCurveTo(-50, -46 + earFlop, -22, -48);
  c.quadraticCurveTo(-12, -32, -16, -18);
  c.closePath(); c.fill(); c.stroke();

  c.beginPath();
  c.moveTo(28, -22);
  c.quadraticCurveTo(44, -48 - earFlop, 18, -48);
  c.quadraticCurveTo(10, -32, 14, -20);
  c.closePath(); c.fill(); c.stroke();

  // Pelo negro corte plano
  c.fillStyle = '#17110f';
  c.beginPath();
  c.moveTo(-46, -14);
  c.bezierCurveTo(-52, -56, 48, -58, 48, -16);
  c.quadraticCurveTo(18, -28, 0, -24);
  c.quadraticCurveTo(-22, -28, -46, -14);
  c.closePath();
  c.fill();

  // Ojos expresivos (pupilas siguen el movimiento)
  const er = panic ? 10 : 7.8;
  ell(c, 12, -10, er, er * 0.86, '#fff', '#6a3a38', 1.5);
  ell(c, 34, -10, er * 0.92, er * 0.82, '#fff', '#6a3a38', 1.5);
  const px = clamp(vx * 0.012, -2.5, 2.5);
  ell(c, 13 + px, -10, panic ? 2.1 : 3.3, panic ? 2.1 : 3.3, '#1b1b1f');
  ell(c, 35 + px, -10, panic ? 1.9 : 2.9, panic ? 1.9 : 2.9, '#1b1b1f');
  c.fillStyle = '#fff';
  c.fillRect(12 + px, -12, 1.5, 1.5);
  c.fillRect(34 + px, -12, 1.5, 1.5);

  // Trompa de cerdo
  ell(c, 26, 8, 15, 12, '#f0a39b', '#b06a66', 2);
  ell(c, 22, 8, 2.2, 4.2, '#7a3f3f');
  ell(c, 30, 8, 2.2, 4.2, '#7a3f3f');

  // Boca (grito en pánico, sonrisa confiando en el escudo)
  if (panic) {
    ell(c, 14, 26, 9.5, 7.5, '#5a1414', '#8a4a48', 1.8);
  } else {
    c.strokeStyle = '#8a4a48';
    c.lineWidth = 2.3;
    c.beginPath();
    c.moveTo(6, 24);
    c.quadraticCurveTo(18, 32, 28, 22);
    c.stroke();
  }

  // Gotas de sudor cuando hay peligro cerca
  if (panic) {
    for (let k = 0; k < 3; k++) {
      const u = (t * 2.6 + k * 0.34) % 1;
      drawSweat(c, -40 + k * 8, -34 + u * 30, 1.5 - u * 0.4);
    }
  }

  // Retrovisor pegado a la mejilla izquierda
  c.fillStyle = '#4c4c52';
  c.strokeStyle = '#2a2a2e';
  c.lineWidth = 1.6;
  rr(c, -36, 2, 26, 13, 5);
  c.fill();
  c.stroke();
  c.fillStyle = 'rgba(255,255,255,.38)';
  c.fillRect(-32, 5, 16, 3);

  c.restore();
}

/* =====================================================================
   15C. MINIJUEGO 1: EL CABEZÓN RISE UP (4,500 m · 3 Escenarios)
        Tramo 1 (0-1500m): UT Nayarit -> Tramo 2 (1500-3000m): Subida con Viento -> Tramo 3 (3000-4500m): El Ahualamo Noche
   ===================================================================== */
let RU = null;
/* Luz por tramo: mediodía verde / atardecer con viento / noche del Ahualamo */
const RU_LIGHT = [
  { amb: { rgb: '255,236,190', a: 0.03 }, key: { dx: -0.45, rgb: '255,244,200', i: 0.55 } },
  { amb: { rgb: '58,16,80', a: 0.13 },    key: { dx: 0.8,   rgb: '255,170,90',  i: 1.0 } },
  { amb: { rgb: '0,8,40', a: 0.3 },       key: { dx: -0.3,  rgb: '150,175,255', i: 0.5 } }
];

function drawRiseUpBg(c, alt, t, wind) {
  const stage = alt < 1500 ? 0 : (alt < 3000 ? 1 : 2);
  const g = c.createLinearGradient(0, 0, 0, H);
  if (stage === 0) {
    g.addColorStop(0, '#09331a');
    g.addColorStop(0.55, '#196f3d');
    g.addColorStop(1, '#2ecc71');
  } else if (stage === 1) {
    g.addColorStop(0, '#4a235a');
    g.addColorStop(0.52, '#c0392b');
    g.addColorStop(1, '#f39c12');
  } else {
    g.addColorStop(0, '#05081a');
    g.addColorStop(0.58, '#171b42');
    g.addColorStop(1, '#322663');
  }
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);

  // Estrellas y luna en tramo 3
  if (stage === 2) {
    c.fillStyle = '#fef9c3';
    c.beginPath();
    c.arc(820, 95, 28, 0, TAU);
    c.fill();
    c.fillStyle = '#fff';
    for (let i = 0; i < 65; i++) {
      const sx = (i * 173) % W;
      const sy = ((i * 97 + alt * 0.18) % H);
      c.globalAlpha = 0.35 + 0.65 * Math.sin(t * 3 + i);
      c.fillRect(sx, sy, (i % 3 === 0 ? 2.5 : 1.6), (i % 3 === 0 ? 2.5 : 1.6));
    }
    c.globalAlpha = 1;
  }

  // Nubes parallax (2 capas para dar sensación real de altura)
  c.fillStyle = stage === 0 ? 'rgba(255,255,255,0.12)' : (stage === 1 ? 'rgba(255,210,160,0.14)' : 'rgba(130,140,220,0.10)');
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 185 + 40 + t * (8 + wind * 0.25)) % (W + 160)) - 80;
    const cy = ((i * 110 + alt * 0.32) % (H + 120)) - 60;
    ell(c, cx, cy, 78, 20);
    ell(c, cx + 40, cy - 10, 48, 16);
  }
  c.fillStyle = stage === 0 ? 'rgba(255,255,255,0.22)' : (stage === 1 ? 'rgba(255,230,185,0.24)' : 'rgba(150,165,245,0.16)');
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 220 + 90 + t * (16 + wind * 0.5)) % (W + 160)) - 80;
    const cy = ((i * 135 + alt * 0.65) % (H + 120)) - 60;
    ell(c, cx, cy, 55, 15);
    ell(c, cx - 28, cy - 8, 34, 12);
  }

  // Ráfagas visuales de viento en Tramo 2
  if (stage === 1 && Math.abs(wind) > 10) {
    c.save();
    c.strokeStyle = 'rgba(255, 245, 210, 0.25)';
    c.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const wy = ((i * 83 + t * 90) % H);
      const wx = ((t * wind * 4.5 + i * 160) % (W + 200) + (W + 200)) % (W + 200) - 100;
      c.beginPath();
      c.moveTo(wx, wy);
      c.lineTo(wx + sgn(wind) * 75, wy);
      c.stroke();
    }
    c.restore();
  }

  // Siluetas de escenario en la base de cada tramo
  const stageAlt = alt % 1500;
  const baseScroll = Math.min(260, stageAlt * 0.45);
  const by = H + baseScroll;
  if (stage === 0) {
    c.fillStyle = '#0e4724';
    c.fillRect(40, by - 170, 220, 170);
    c.fillRect(340, by - 210, 280, 210);
    c.fillRect(690, by - 160, 230, 160);
    c.fillStyle = '#a9dfbf';
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 5; col++) {
        c.fillRect(365 + col * 48, by - 185 + row * 42, 28, 22);
      }
    }
    c.fillStyle = '#145a32';
    rr(c, 390, by - 248, 180, 34, 6);
    c.fill();
    c.strokeStyle = '#82e0aa';
    c.lineWidth = 2;
    c.stroke();
    T('UT NAYARIT · VERDE', 480, by - 225, { size: 15, align: 'center', color: '#abebc6' });
  } else if (stage === 1) {
    c.fillStyle = '#3b1c47';
    c.beginPath();
    c.moveTo(0, by);
    c.lineTo(220, by - 190);
    c.lineTo(480, by - 95);
    c.lineTo(760, by - 220);
    c.lineTo(W, by - 110);
    c.lineTo(W, by);
    c.closePath();
    c.fill();
    drawSign(c, { x: 760, y: by - 20, km: '12' });
    drawPalm(c, 150, by - 10, 1.1, t);
  } else {
    c.fillStyle = '#111432';
    c.fillRect(60, by - 140, 180, 140);
    c.fillRect(280, by - 190, 140, 190);
    c.beginPath();
    c.moveTo(280, by - 190);
    c.lineTo(350, by - 245);
    c.lineTo(420, by - 190);
    c.closePath();
    c.fill();
    c.fillRect(540, by - 155, 340, 155);
    c.fillStyle = '#ff4fd8';
    rr(c, 595, by - 140, 230, 30, 6);
    c.fill();
    T('EL AHUALAMO · CIBER FER', 710, by - 120, { size: 13, align: 'center', color: '#fff' });
  }
}

function drawRiseHazard(c, h, t) {
  c.save();
  c.translate(h.x, h.y);
  c.rotate(h.rot);
  if (h.kind === 'exam') {
    c.fillStyle = '#f8fafc';
    rr(c, -22, -28, 44, 56, 4);
    c.fill();
    c.strokeStyle = '#334155';
    c.lineWidth = 2;
    c.stroke();
    T('EXAMEN', 0, -10, { size: 9, align: 'center', color: '#1e293b' });
    T('0.0', 0, 12, { size: 18, align: 'center', color: '#ef4444' });
  } else if (h.kind === 'laptop') {
    c.fillStyle = '#334155';
    rr(c, -26, -18, 52, 32, 4);
    c.fill();
    c.fillStyle = '#ef4444';
    c.fillRect(-21, -13, 42, 22);
    T('1% BAT', 0, 2, { size: 10, align: 'center', color: '#fff' });
    c.fillStyle = '#94a3b8';
    c.fillRect(-30, 14, 60, 6);
  } else if (h.kind === 'tire') {
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(0, 0, 24, 0, TAU);
    c.fill();
    c.fillStyle = '#71717a';
    c.beginPath();
    c.arc(0, 0, 11, 0, TAU);
    c.fill();
    c.strokeStyle = '#e4e4e7';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-8, 0); c.lineTo(8, 0);
    c.moveTo(0, -8); c.lineTo(0, 8);
    c.stroke();
  } else if (h.kind === 'chisme') {
    c.fillStyle = '#25d366';
    rr(c, -36, -18, 72, 36, 10);
    c.fill();
    c.strokeStyle = '#064e3b';
    c.lineWidth = 2;
    c.stroke();
    T('¿estás sentado?', 0, 4, { size: 9, align: 'center', color: '#fff' });
  } else if (h.kind === 'kb') {
    c.fillStyle = '#e2e8f0';
    rr(c, -32, -12, 64, 24, 4);
    c.fill();
    c.strokeStyle = '#475569';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = '#64748b';
    for (let k = -24; k <= 20; k += 8) c.fillRect(k, -6, 5, 12);
  } else if (h.kind === 'router') {
    c.fillStyle = '#1e293b';
    rr(c, -26, -12, 52, 24, 5);
    c.fill();
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-14, -12); c.lineTo(-18, -28);
    c.moveTo(14, -12); c.lineTo(18, -28);
    c.stroke();
    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(-10, 0, 3, 0, TAU);
    c.arc(0, 0, 3, 0, TAU);
    c.arc(10, 0, 3, 0, TAU);
    c.fill();
  } else if (h.kind === 'meteor') {
    const gr = c.createRadialGradient(-4, -4, 4, 0, 0, 26);
    gr.addColorStop(0, '#fde047');
    gr.addColorStop(0.5, '#f97316');
    gr.addColorStop(1, '#7c2d12');
    c.fillStyle = gr;
    c.beginPath();
    c.arc(0, 0, 24, 0, TAU);
    c.fill();
    c.strokeStyle = '#fed7aa';
    c.lineWidth = 2;
    c.stroke();
  } else if (h.kind === 'taco') {
    drawTaco(c, 0, 0, t);
  }
  c.restore();
}

scenes.riseup = {
  pausable: true,
  enter() {
    RU = {
      t: 0,
      alt: 0,
      maxAlt: 4500, // ~48 segundos de partida intensa en 3 tramos de 1,500 m
      speed: 88,
      stageIdx: 0,
      wind: 0,
      combo: 0,
      carlos: { x: W / 2, y: 400, vx: 0, r: 44, pulse: 0 },
      shield: { x: W / 2, y: 300, tx: W / 2, ty: 300, vx: 0, vy: 0, r: 30, megaT: 0, trail: [] },
      hazards: [],
      spawnT: 0.7,
      hornCd: 0,
      waves: [],
      bannerT: 2.8,
      bannerTxt: 'TRAMO 1: UT NAYARIT (VERDE)'
    };
    G.score = 0;
    Snd.music('riseup');
    pop(W / 2, 210, '¡PROTEGE AL CABEZÓN!', '#ffe14d', 38);
  },
  setShieldTarget(x, y) {
    if (!RU) return;
    RU.shield.tx = clamp(x, 38, W - 38);
    RU.shield.ty = clamp(y, 46, H - 38);
  },
  onMove(x, y) { if (!Ptr.down) this.setShieldTarget(x, y); },
  onDrag(x, y) { this.setShieldTarget(x, y); },
  onTap(x, y) { this.setShieldTarget(x, y); },
  spawnWave() {
    const st = RU.stageIdx;
    const progress = RU.alt / RU.maxAlt;
    const pools = [
      ['exam', 'laptop', 'exam', 'taco'],
      ['tire', 'chisme', 'laptop', 'taco'],
      ['kb', 'router', 'meteor', 'chisme', 'taco']
    ];
    const pattern = Math.random();
    if (pattern < 0.45) {
      // Objeto dirigido cerca de la ruta de Carlos
      const kind = pick(pools[st]);
      if (kind === 'taco' && Math.random() > 0.34) return;
      const tx = clamp(RU.carlos.x + rnd(-190, 190), 70, W - 70);
      RU.hazards.push({
        kind,
        x: tx,
        y: -35,
        vx: rnd(-45, 45) + RU.wind * 0.25,
        vy: rnd(155, 235) + progress * 85,
        r: kind === 'taco' ? 23 : 25,
        rot: rnd(0, TAU),
        vr: rnd(-3.5, 3.5),
        knocked: false
      });
    } else if (pattern < 0.78) {
      // Barrera con hueco claro para despejar con el escudo
      const gap = Math.floor(rnd(0, 4));
      const kinds = pools[st].filter(k => k !== 'taco');
      for (let i = 0; i < 4; i++) {
        if (i === gap) continue;
        const hx = 175 + i * 202 + rnd(-22, 22);
        RU.hazards.push({
          kind: pick(kinds),
          x: hx,
          y: -35 - i * 16,
          vx: RU.wind * 0.15,
          vy: 165 + progress * 75,
          r: 24,
          rot: rnd(0, TAU),
          vr: rnd(-2.8, 2.8),
          knocked: false
        });
      }
    } else {
      // Lluvia diagonal cruzada
      const fromLeft = Math.random() < 0.5;
      const kinds = pools[st].filter(k => k !== 'taco');
      for (let i = 0; i < 3; i++) {
        RU.hazards.push({
          kind: pick(kinds),
          x: fromLeft ? 90 + i * 110 : W - 90 - i * 110,
          y: -30 - i * 48,
          vx: (fromLeft ? 1 : -1) * (115 + progress * 45),
          vy: 185 + progress * 65,
          r: 23,
          rot: rnd(0, TAU),
          vr: rnd(-4, 4),
          knocked: false
        });
      }
    }
  },
  triggerHorn() {
    if (RU.hornCd > 0) return;
    RU.hornCd = 3.2;
    Snd.play('honk');
    G.honks++;
    try { localStorage.setItem('cabezon_honks', String(G.honks)); } catch (e) {}
    if (G.honks >= 10) unlockAch('realm_barca');
    RU.waves.push({ x: RU.carlos.x, y: RU.carlos.y - 20, r: 30, maxR: 255, life: 0.55 });
    ringFx(RU.carlos.x, RU.carlos.y - 20, '#ffe14d', 270, 0.5, 9);
    sparks(RU.carlos.x, RU.carlos.y - 20, 22, '#fff2a0', 520, 0.5);
    flashScreen('#ffe14d', 0.08);
    RU.carlos.pulse = 1;
    pop(RU.carlos.x, RU.carlos.y - 72, '¡CLAXON REPULSOR!', '#ffe14d', 22);
    for (const h of RU.hazards) {
      const dx = h.x - RU.carlos.x, dy = h.y - (RU.carlos.y - 20);
      const d = Math.hypot(dx, dy);
      if (d < 260 && h.kind !== 'taco') {
        const ang = Math.atan2(dy, dx);
        h.vx = Math.cos(ang) * 580;
        h.vy = Math.sin(ang) * 580 - 160;
        h.vr = 13;
        h.knocked = true;
        G.score += 35;
      }
    }
  },
  update(dt) {
    RU.t += dt;
    if (RU.bannerT > 0) RU.bannerT -= dt;
    if (RU.hornCd > 0) RU.hornCd -= dt;
    if (RU.shield.megaT > 0) RU.shield.megaT -= dt;
    if (RU.carlos.pulse > 0) RU.carlos.pulse = Math.max(0, RU.carlos.pulse - dt * 3.5);

    // Altitud y transiciones de escenario (cada 1,500 m)
    const prevStage = RU.stageIdx;
    RU.speed = 86 + (RU.alt / RU.maxAlt) * 34;
    RU.alt = Math.min(RU.maxAlt, RU.alt + RU.speed * dt);
    G.score += dt * 16;
    RU.stageIdx = RU.alt < 1500 ? 0 : (RU.alt < 3000 ? 1 : 2);

    if (RU.stageIdx !== prevStage) {
      Snd.play('pickup');
      flashScreen('#fff', 0.24);
      ringFx(W / 2, H / 2, '#ffffff', 700, 0.8, 14);
      sparks(W / 2, H / 2, 40, '#ffe14d', 640, 0.8);
      RU.carlos.pulse = 1;
      if (RU.stageIdx === 1) {
        unlockAch('ut_verde');
        RU.bannerTxt = 'TRAMO 2: SUBIDA CON VIENTO';
        RU.bannerT = 2.8;
      }
      if (RU.stageIdx === 2) {
        RU.bannerTxt = 'TRAMO 3: EL AHUALAMO (NOCHE)';
        RU.bannerT = 2.8;
      }
    }

    // Ambiente por tramo: rachas de viento (T2), luciérnagas y estrellas fugaces (T3), hojas (T1)
    for (let n = rateTick(RU, 'amb', RU.stageIdx === 1 ? 22 : 9, dt); n > 0; n--) {
      if (RU.stageIdx === 1) addPart({ x: RU.wind > 0 ? -20 : W + 20, y: rnd(0, H), vx: RU.wind * 6, vy: rnd(-10, 10), size: rnd(30, 70), life: 0.5, col: '#ffffff', shape: 'line', alpha: 0.32 });
      else if (RU.stageIdx === 2) addPart({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-8, 8), vy: rnd(-14, -3), size: rnd(2, 4), life: 1.8, shape: 'glow', rgb: '255,240,160', add: true, alpha: 0.7 });
      else addPart({ x: rnd(0, W), y: -10, vx: rnd(-30, 10), vy: rnd(40, 90), size: rnd(3, 5), life: 5, col: '#5bd37a', shape: 'r', rot: rnd(0, TAU), vr: rnd(-4, 4), alpha: 0.6 });
    }

    // Viento lateral dinámico en Tramo 2
    RU.wind = RU.stageIdx === 1 ? Math.sin(RU.t * 0.85) * 95 : 0;

    // Flotación suave y orgánica de Carlos
    const targetX = W / 2 + Math.sin(RU.t * 1.1) * 200 + Math.cos(RU.t * 0.52) * 75 + RU.wind * 0.45;
    const prevCx = RU.carlos.x;
    RU.carlos.x = lerp(RU.carlos.x, clamp(targetX, 110, W - 110), 1 - Math.exp(-3.4 * dt));
    RU.carlos.vx = (RU.carlos.x - prevCx) / Math.max(0.001, dt);
    RU.carlos.y = 400 + Math.sin(RU.t * 2.5) * 14;

    // Control de escudo por teclado + seguimiento elástico ultra-fluido (60-165 Hz)
    const sp = 740;
    if (Input.down('left'))  RU.shield.tx -= sp * dt;
    if (Input.down('right')) RU.shield.tx += sp * dt;
    if (Input.down('up'))    RU.shield.ty -= sp * dt;
    if (Input.down('down'))  RU.shield.ty += sp * dt;
    RU.shield.tx = clamp(RU.shield.tx, 38, W - 38);
    RU.shield.ty = clamp(RU.shield.ty, 46, H - 38);

    const prevSx = RU.shield.x, prevSy = RU.shield.y;
    const follow = 1 - Math.exp(-26 * dt);
    RU.shield.x = lerp(RU.shield.x, RU.shield.tx, follow);
    RU.shield.y = lerp(RU.shield.y, RU.shield.ty, follow);
    RU.shield.vx = (RU.shield.x - prevSx) / Math.max(0.001, dt);
    RU.shield.vy = (RU.shield.y - prevSy) / Math.max(0.001, dt);

    // Estela suave del escudo
    RU.shield.trail.unshift({ x: RU.shield.x, y: RU.shield.y, a: 0.45 });
    if (RU.shield.trail.length > 7) RU.shield.trail.pop();
    for (const tr of RU.shield.trail) tr.a *= Math.exp(-3.2 * dt);
    if (RU.shield.megaT > 0) for (let n = rateTick(RU, 'mg', 40, dt); n > 0; n--) addPart({ x: RU.shield.x + rnd(-40, 40), y: RU.shield.y + rnd(-40, 40), vx: rnd(-30, 30), vy: rnd(-90, -30), size: rnd(3, 6), life: 0.6, shape: 'glow', rgb: '255,225,90', add: true });

    if (Input.pressed('honk')) this.triggerHorn();

    // Generación de oleadas
    RU.spawnT -= dt;
    if (RU.spawnT <= 0) {
      this.spawnWave();
      RU.spawnT = lerp(1.02, 0.56, RU.alt / RU.maxAlt);
    }

    // Ondas del claxon
    for (let i = RU.waves.length - 1; i >= 0; i--) {
      const w = RU.waves[i];
      w.life -= dt;
      w.r = lerp(w.maxR, 30, Math.max(0, w.life / 0.55));
      if (w.life <= 0) RU.waves.splice(i, 1);
    }

    // Actualizar obstáculos y colisiones
    const shieldR = RU.shield.megaT > 0 ? 50 : RU.shield.r;
    for (let i = RU.hazards.length - 1; i >= 0; i--) {
      const h = RU.hazards[i];
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.rot += h.vr * dt;
      if (h.knocked) h.vy += 680 * dt;

      if (!h.knocked && (h.x < 30 || h.x > W - 30)) h.vx *= -1;

      // Colisión con el Escudo Protector (transfiere velocidad del escudo!)
      const dShield = Math.hypot(h.x - RU.shield.x, h.y - RU.shield.y);
      if (dShield < shieldR + h.r) {
        if (h.kind === 'taco') {
          RU.shield.megaT = 5.5;
          G.score += 120;
          Snd.play('taco');
          RU.carlos.pulse = 1;
          pop(h.x, h.y - 20, '¡MEGA ESCUDO! +120', '#8dffb0', 22);
          RU.hazards.splice(i, 1);
          continue;
        } else if (!h.knocked) {
          const ang = Math.atan2(h.y - RU.shield.y, h.x - RU.shield.x);
          const swingBoost = Math.min(340, Math.hypot(RU.shield.vx, RU.shield.vy) * 0.35);
          const force = 520 + swingBoost;
          h.vx = Math.cos(ang) * force + RU.shield.vx * 0.25;
          h.vy = Math.sin(ang) * force - 190;
          h.vr = rnd(-15, 15);
          h.knocked = true;
          RU.combo++;
          const pts = 25 + Math.min(75, RU.combo * 5);
          G.score += pts;
          Snd.play('hit');
          shake(5, 0.09);
          hitStop(0.035);
          ringFx(h.x, h.y, '#7aeaff', 70, 0.25, 4);
          burst(h.x, h.y, 9, ['#ffe14d', '#7aeaff', '#fff'], 240, 0.42, 'star');
          pop(h.x, h.y - 18, RU.combo > 2 ? `+${pts} (x${RU.combo})` : `+${pts}`, '#7aeaff', 18);
        }
      }

      // Colisión con la cabezota de Carlos
      const dCarlos = Math.hypot(h.x - RU.carlos.x, h.y - RU.carlos.y);
      if (!h.knocked && dCarlos < RU.carlos.r + h.r - 8) {
        if (h.kind === 'taco') {
          RU.shield.megaT = 5.5;
          G.score += 120;
          Snd.play('taco');
          RU.carlos.pulse = 1;
          pop(h.x, h.y - 20, '¡TACO AÉREO! +120', '#8dffb0', 22);
          RU.hazards.splice(i, 1);
          continue;
        }
        Snd.play('boom');
        fireBoom(RU.carlos.x, RU.carlos.y, 36);
        hitStop(0.1);
        flashScreen('#ff3b30', 0.35);
        shake(18, 0.5);
        if (RU.alt > G.riseBest) {
          G.riseBest = Math.floor(RU.alt);
          try { localStorage.setItem('cabezon_rise_best', String(G.riseBest)); } catch (e) {}
        }
        saveBest();
        go('gameover', { mode: 'riseup' });
        return;
      }

      if (h.y > H + 85 || h.x < -130 || h.x > W + 130) {
        if (!h.knocked && h.kind !== 'taco') RU.combo = 0;
        RU.hazards.splice(i, 1);
      }
    }

    // Victoria al llegar a 4,500 m
    if (RU.alt >= RU.maxAlt) {
      unlockAch('ahualamo_aire');
      G.riseBest = RU.maxAlt;
      try { localStorage.setItem('cabezon_rise_best', String(G.riseBest)); } catch (e) {}
      G.score += 500;
      saveBest();
      Snd.play('win');
      go('minigame_win', {
        title: '¡LLEGASTE A EL AHUALAMO!',
        sub: 'El Cabezón conquistó los cielos desde la UT hasta el Ciber Fer.',
        mode: 'riseup',
        stat: `Altitud: ${RU.maxAlt} m`
      });
    }
  },
  onEsc() { togglePause(); },
  render(c) {
    drawRiseUpBg(c, RU.alt, RU.t, RU.wind);

    let panic = false;
    for (const h of RU.hazards) {
      if (!h.knocked && h.kind !== 'taco' && Math.hypot(h.x - RU.carlos.x, h.y - RU.carlos.y) < 165) panic = true;
    }

    // Luz del tramo + el escudo ilumina a Carlos (celeste, o dorado con Mega Escudo)
    ltSet(RU_LIGHT[RU.stageIdx]);
    const mega = RU.shield.megaT > 0;
    ltPoint(RU.shield.x, RU.shield.y, 240, mega ? '255,225,90' : '122,234,255', 0.9);

    // Ondas del claxon (anillo doble con resplandor)
    for (const w of RU.waves) {
      c.save();
      c.globalAlpha = clamp(w.life * 1.6, 0, 1);
      c.globalCompositeOperation = 'lighter';
      c.strokeStyle = '#ffe14d'; c.lineWidth = 7;
      c.beginPath(); c.arc(w.x, w.y, w.r, 0, TAU); c.stroke();
      c.strokeStyle = '#fff'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(w.x, w.y, w.r * 0.9, 0, TAU); c.stroke();
      c.restore();
      glow(c, w.x, w.y, w.r * 1.2, '255,225,90', 0.25 * clamp(w.life * 1.6, 0, 1));
    }

    // Carlos Globo animado con pulso, luz dinámica y halo
    const pScale = 1 + Math.sin(RU.carlos.pulse * Math.PI) * 0.14;
    if (mega) glow(c, RU.carlos.x, RU.carlos.y, 140, '255,225,90', 0.4 + 0.1 * Math.sin(RU.t * 9));
    glow(c, RU.carlos.x, RU.carlos.y + 70, 90, '0,0,0', 0.0);
    lit(c, RU.carlos.x, RU.carlos.y, [-130, -120, 130, 170], g => drawCarlosBalloon(g, 0, 0, {
      t: RU.t,
      vx: RU.carlos.vx,
      panic,
      boost: mega,
      sx: pScale,
      sy: 2 - pScale
    }));

    // Obstáculos
    for (const h of RU.hazards) drawRiseHazard(c, h, RU.t);

    // Estela + Escudo Protector (neón que pulsa; dorado con Mega Escudo)
    const sr = mega ? 50 : RU.shield.r, sCol = mega ? '255,225,90' : '122,234,255', sPulse = 1 + Math.sin(RU.t * 8) * 0.04;
    for (let i = 0; i < RU.shield.trail.length; i++) {
      const tr = RU.shield.trail[i];
      c.save();
      c.globalAlpha = tr.a * 0.5;
      c.beginPath();
      c.arc(tr.x, tr.y, sr * (1 - i * 0.08), 0, TAU);
      c.fillStyle = mega ? '#ffe14d' : '#7aeaff';
      c.fill();
      c.restore();
    }
    glow(c, RU.shield.x, RU.shield.y, sr * 3.1, sCol, 0.42 * sPulse);
    c.save();
    c.beginPath();
    c.arc(RU.shield.x, RU.shield.y, sr * sPulse, 0, TAU);
    c.fillStyle = mega ? 'rgba(255,225,90,0.32)' : 'rgba(122,234,255,0.30)';
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = mega ? '#ffe14d' : '#9ff1ff';
    c.shadowColor = mega ? '#ffd23a' : '#4fe0ff'; c.shadowBlur = 14 * view.scale;
    c.stroke();
    c.shadowBlur = 0;
    c.beginPath();
    c.arc(RU.shield.x, RU.shield.y, sr * 0.55, 0, TAU);
    c.fillStyle = '#fff';
    c.fill();
    T('🛡️', RU.shield.x, RU.shield.y + 7, { size: 20, align: 'center' });
    c.restore();

    drawParts(c);
    drawPops();
    drawVignette(c, 0.55);

    // HUD
    bar(c, 16, 14, 275, 22, RU.alt / RU.maxAlt, '#8dffb0', `ALTITUD ${Math.floor(RU.alt)} / ${RU.maxAlt} m`);
    bar(c, 16, 44, 150, 14, 1 - clamp(RU.hornCd / 3.2, 0, 1), '#ffe14d');
    T('CLAXON (ESPACIO)', 22, 55, { size: 10, stroke: '#000', sw: 3 });
    T('PUNTOS ' + String(Math.floor(G.score)).padStart(5, '0'), W - 60, 34, { size: 22, align: 'right', color: '#ffe14d', stroke: '#000', sw: 4 });
    if (RU.combo > 2) {
      T(`RACHA x${RU.combo}`, W - 60, 58, { size: 15, align: 'right', color: '#7aeaff', stroke: '#000', sw: 3 });
    }
    if (RU.bannerT > 0) {
      T(RU.bannerTxt, W / 2, 110, {
        size: 32,
        align: 'center',
        color: '#ffe14d',
        stroke: '#2a0a30',
        sw: 7,
        font: FONT_TITLE,
        weight: 'normal',
        alpha: clamp(RU.bannerT, 0, 1)
      });
    }
  }
};

