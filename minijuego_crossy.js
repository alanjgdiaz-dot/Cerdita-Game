// Módulo Minijuego 2: CROSSY CERDA (ya integrado dentro de index.html; este archivo se mantiene sincronizado)
/* =====================================================================
   15D. MINIJUEGO 2: CROSSY CERDA (Lineal · Estilo Cubitos Voxel 2.5D)
   ===================================================================== */
let CR = null;
const CR_TILE = 56, CR_COLS = 15; // 15 * 56 = 840px centrado en W=960 (margen 60px por lado)
const CR_X0 = (W - CR_COLS * CR_TILE) / 2;
const CR_HOP = 0.15;   // duración del salto (s)

/* Sombra proyectada de un voxel: paralelogramo inclinado hacia el lado contrario de la luz (luz desde arriba-izquierda) */
function voxShadow(c, x, baseY, w, d, h, a){
  const k = h * 0.6;
  c.save(); c.fillStyle = `rgba(6,10,30,${a === undefined ? 0.3 : a})`;
  c.beginPath(); c.moveTo(x, baseY); c.lineTo(x + w, baseY); c.lineTo(x + w + k, baseY + d * 0.42); c.lineTo(x + k, baseY + d * 0.42); c.closePath(); c.fill();
  c.restore();
}

/* Helper para dibujar cubos 2.5D estilo voxel */
function drawCube(c, x, y, w, d, h, topCol, frontCol, sideCol){
  c.save();
  // Cara frontal
  c.fillStyle = frontCol;
  c.fillRect(x, y - h, w, h);
  // Cara superior
  c.fillStyle = topCol;
  c.fillRect(x, y - h - d, w, d);
  c.fillStyle = 'rgba(255,255,255,0.11)'; c.fillRect(x, y - h - d, w * 0.34, d);
  // Borde sutil de bloque
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 1.5;
  c.strokeRect(x, y - h - d, w, d);
  c.strokeRect(x, y - h, w, h);
  if(sideCol){
    c.fillStyle = sideCol;
    c.fillRect(x + w - 5, y - h - d, 5, h + d);
  }
  c.restore();
}

function drawVoxelPig(c, x, y, dir, hopZ, t, sy){
  c.save();
  c.translate(x, y - hopZ);
  const sy2 = (typeof sy === 'number') ? sy : 1 + Math.sin(t*10)*0.03;
  c.scale(1 / sy2, sy2);

  // Patitas cúbicas
  c.fillStyle = '#d9828b';
  c.fillRect(-15, -6, 9, 8); c.fillRect(6, -6, 9, 8);

  // Cuerpo cúbico rosado
  drawCube(c, -18, -4, 36, 22, 18, '#ffb6c1', '#f08fa0', '#d46a7e');

  // Cabeza cúbica grande (Cabezón!)
  drawCube(c, -20, -16, 40, 24, 22, '#ffc4ce', '#f498a8', '#d97286');

  // Pelo negro corte plano (cubo superior)
  drawCube(c, -21, -36, 42, 16, 7, '#27272a', '#18181b', '#09090b');

  // Orejas cúbicas
  drawCube(c, -24, -30, 8, 8, 8, '#ff9eb0', '#e07286');
  drawCube(c, 16, -30, 8, 8, 8, '#ff9eb0', '#e07286');

  // Retrovisor cúbico en la mejilla derecha
  drawCube(c, 19, -22, 10, 7, 7, '#94a3b8', '#475569');
  c.fillStyle = '#e0f2fe'; c.fillRect(21, -27, 6, 4);

  // Ojos y trompa cúbica según dirección
  if(dir !== 'up'){
    c.fillStyle = '#fff'; c.fillRect(-13, -31, 7, 6); c.fillRect(6, -31, 7, 6);
    c.fillStyle = '#111'; c.fillRect(-11, -30, 4, 4); c.fillRect(8, -30, 4, 4);
    // Trompa cúbica
    drawCube(c, -10, -18, 20, 9, 9, '#ff9eb0', '#e07286');
    c.fillStyle = '#7a2e3d'; c.fillRect(-6, -24, 3, 4); c.fillRect(3, -24, 3, 4);
  } else {
    // Colita de cochino atrás
    drawCube(c, -5, -14, 10, 8, 8, '#ff9eb0', '#e07286');
  }
  c.restore();
}

function drawVoxelCar(c, v){
  const w = v.w, x = v.x, t = CR ? CR.t : 0;
  const y = v.y + Math.sin(t * 58 + x * 0.05) * 0.7;              // vibración del motor
  voxShadow(c, x + 2, v.y + 2, w - 4, 16, 30, 0.34);
  // Faros delanteros: cono de luz volumétrico + halo
  const fwd = v.dir, lx = fwd > 0 ? x + w : x;
  c.save(); c.globalCompositeOperation = 'lighter';
  const lg = c.createLinearGradient(lx, 0, lx + fwd * 120, 0); lg.addColorStop(0, 'rgba(255,244,180,0.34)'); lg.addColorStop(1, 'rgba(255,244,180,0)');
  c.fillStyle = lg; c.beginPath(); c.moveTo(lx, y - 18); c.lineTo(lx + fwd * 120, y - 34); c.lineTo(lx + fwd * 120, y + 4); c.lineTo(lx, y - 8); c.closePath(); c.fill();
  c.restore();
  glow(c, lx, y - 14, 30, '255,240,170', 0.55);
  // Llantas cúbicas que giran
  const wa = v.wa || 0;
  for(const wx of [x + 10, x + w - 24]){
    c.fillStyle = '#0f0f12'; c.fillRect(wx, y - 8, 14, 10);
    c.fillStyle = '#9ca3af'; const k = (Math.sin(wa) * 0.5 + 0.5) * 8; c.fillRect(wx + 2 + (fwd > 0 ? k * 0.7 : 5.6 - k * 0.7), y - 6, 3, 6);
    c.fillStyle = '#4b5563'; c.fillRect(wx + 9 - (fwd > 0 ? k * 0.7 : 5.6 - k * 0.7) * 0.6, y - 6, 2, 6);
  }
  // Chasis cúbico
  drawCube(c, x, y-6, w, 24, 18, v.top, v.front, v.side);
  // Cabina cúbica
  const cabX = v.dir > 0 ? x + w*0.18 : x + w*0.24;
  drawCube(c, cabX, y-22, w*0.56, 18, 13, '#e2e8f0', '#94a3b8');
  // Faros y luces traseras
  c.fillStyle = '#fef08a'; c.fillRect(lx - (fwd > 0 ? 4 : 0), y-20, 4, 7);
  const tx = fwd > 0 ? x : x + w - 4; c.fillStyle = '#ef4444'; c.fillRect(tx, y-20, 4, 7);
  glow(c, tx + 2, y - 16, 16, '255,60,60', 0.35);
}

scenes.crossy = {
  pausable:true,
  enter(){
    CR = {
      t:0, camY:0, steps:0, maxRow:0, hornCd:0, slowT:0,
      pig:{ col:7, row:0, x:CR_X0 + 7.5*CR_TILE, y:0, fromX:0, fromY:0, toX:0, toY:0, hopT:0, dir:'up' },
      rows:{}, waves:[], dead:null, casi:0
    };
    G.score = 0;
    for(let r=-3; r<=18; r++) this.genRow(r);
    CR.pig.x = CR_X0 + (CR.pig.col + 0.5)*CR_TILE;
    CR.pig.y = this.rowScreenY(0);
    Snd.music('crossy');
    pop(W/2, 200, '¡CRUZA LA CERDITA!', '#ffe14d', 38);
  },
  rowScreenY(r){
    return (H - 95) - (r * CR_TILE - CR.camY);
  },
  genRow(r){
    if(CR.rows[r]) return;
    if(r <= 1){
      // Filas iniciales seguras
      const trees = [];
      if(r < 0) for(let c=0;c<CR_COLS;c++) trees.push(c);
      CR.rows[r] = { r, type:'grass', trees, item:null };
      return;
    }
    const diff = clamp(r / 45, 0, 1);
    const roll = Math.random();
    if(roll < 0.34){
      // Fila de pasto con árboles cúbicos y coleccionables
      const trees = [];
      for(let c=0;c<CR_COLS;c++){
        if((c === 0 || c === CR_COLS-1) && Math.random() < 0.7) trees.push(c);
        else if(c !== 7 && Math.random() < 0.22) trees.push(c);
      }
      let item = null;
      if(Math.random() < 0.32){
        const free = [];
        for(let c=1;c<CR_COLS-1;c++) if(!trees.includes(c)) free.push(c);
        if(free.length) item = { col:pick(free), kind: Math.random()<0.25 ? 'taco' : 'carrot' };
      }
      CR.rows[r] = { r, type:'grass', trees, item };
    } else if(roll < 0.76){
      // Carretera cúbica con vehículos
      const dir = Math.random() < 0.5 ? 1 : -1;
      const spd = (130 + rnd(0,110) + diff*120) * dir;
      const isTruck = Math.random() < 0.32;
      const isPink = !isTruck && Math.random() < 0.25;
      const vw = isTruck ? 116 : 74;
      const cols = isPink
        ? { top:'#ffb6c1', front:'#f08fa0', side:'#d46a7e' }
        : pick([
            { top:'#f87171', front:'#dc2626', side:'#991b1b' },
            { top:'#60a5fa', front:'#2563eb', side:'#1e40af' },
            { top:'#facc15', front:'#ca8a04', side:'#854d0e' }
          ]);
      const count = isTruck ? 2 : 3;
      const spacing = (W + 240) / count;
      const cars = [];
      for(let i=0;i<count;i++){
        cars.push({ x: -120 + i*spacing + rnd(-30,30), w:vw, dir, speed:spd, ...cols });
      }
      CR.rows[r] = { r, type:'road', cars };
    } else {
      // Río de lava / agua con troncos cúbicos flotantes
      const dir = Math.random() < 0.5 ? 1 : -1;
      const spd = (85 + rnd(0,65) + diff*55) * dir;
      const isLava = r > 12 && Math.random() < 0.45;
      const logs = [];
      const count = 3;
      const spacing = (W + 220) / count;
      for(let i=0;i<count;i++){
        logs.push({ x: -100 + i*spacing, w: 128, speed: spd });
      }
      CR.rows[r] = { r, type:'river', isLava, logs };
    }
  },
  hop(dir){
    const p = CR.pig;
    if(p.hopT > 0) return;
    let nc = p.col, nr = p.row;
    if(dir === 'up') nr++;
    else if(dir === 'down') nr = Math.max(Math.floor(CR.camY / CR_TILE) - 1, nr - 1);
    else if(dir === 'left') nc = Math.max(0, nc - 1);
    else if(dir === 'right') nc = Math.min(CR_COLS - 1, nc + 1);

    this.genRow(nr);
    const targetRow = CR.rows[nr];
    if(targetRow && targetRow.type === 'grass' && targetRow.trees.includes(nc)){
      Snd.play('blip');
      return; // Árbol bloqueando el paso
    }
    p.dir = dir; p.fromRow = p.row;
    // ¡CASI!: saltó justo antes de que un coche la atropellara en la fila que deja
    const old = CR.rows[p.row];
    if(old && old.type === 'road'){
      for(const v of old.cars){
        const behind = v.dir > 0 ? (p.x - 14) - (v.x + v.w - 6) : (v.x + 6) - (p.x + 14);   // distancia al frente del coche que se acerca
        if(behind > 0 && behind < 46){ CR.casi++; G.score += 25; pop(p.x, p.y - 70, '¡CASI! +25', '#ffe14d', 22); sparks(p.x, p.y - 28, 10, '#fff', 320, 0.3); Snd.play('pickup'); hitStop(0.03); break; }
      }
    }
    p.col = nc; p.row = nr;
    p.fromX = p.x; p.fromY = p.y;
    p.toX = CR_X0 + (nc + 0.5) * CR_TILE;
    p.hopT = CR_HOP; p.landT = 0;
    Snd.play('jump');

    if(nr > CR.maxRow){
      CR.maxRow = nr;
      CR.steps = nr;
      G.score += 10;
      if(CR.steps >= 15) unlockAch('mine_no_para');
      if(CR.steps >= 35) unlockAch('obsidiana_mano');
      if(CR.steps >= 60) unlockAch('perlas_nether');
      if(CR.steps > G.crossyBest){
        G.crossyBest = CR.steps;
        try{localStorage.setItem('cabezon_crossy_best',String(G.crossyBest));}catch(e){}
      }
    }
  },
  triggerOink(){
    if(CR.hornCd > 0) return;
    CR.hornCd = 4.0; CR.slowT = 2.4;
    Snd.play('oink');
    pop(CR.pig.x, CR.pig.y - 54, '¡OINK-CLAXON!', '#ffe14d', 22);
    burst(CR.pig.x, CR.pig.y - 24, 12, ['#ffe14d','#ffb6c1','#fff'], 220, 0.45, 'star');
    CR.waves.push({ x:CR.pig.x, y:CR.pig.y - 20, t:0 }); ringFx(CR.pig.x, CR.pig.y - 20, '#ffb6c1', 300, 0.55, 8); shake(4, 0.12);
  },
  onSwipe(dir){ if(CR) this.hop(dir); },
  onTap(x,y){
    if(!CR) return;
    const dx = x - CR.pig.x, dy = y - CR.pig.y;
    if(Math.abs(dx) > Math.abs(dy)) this.hop(dx > 0 ? 'right' : 'left');
    else this.hop(dy < 0 ? 'up' : 'down');
  },
  die(reason){
    if(CR.dead) return;
    CR.dead = { t:0, reason };
    const p = CR.pig, water = reason === 'river', lava = water && CR.rows[p.row] && CR.rows[p.row].isLava;
    Snd.play(water && !lava ? 'hit' : 'boom'); hitStop(0.09); slowmo(0.35, 0.7);
    flashScreen(lava ? '#ff7a1a' : '#ff3b30', 0.3); shake(15, 0.4);
    if(water && !lava){ burst(p.x, p.y - 10, 26, ['#38bdf8','#e0f2fe','#0284c7'], 360, 0.8, 'c'); ringFx(p.x, p.y - 4, '#e0f2fe', 90, 0.5, 4); }
    else fireBoom(p.x, p.y - 20, 28);
    sparks(p.x, p.y - 20, 18, '#ffe14d', 420, 0.5);
  },
  update(dt){
    CR.t += dt;
    if(CR.dead){                                   // la pantalla se queda un momento para ver la animación de muerte
      CR.dead.t += dt;
      if(CR.dead.t > 0.75){ saveBest(); go('gameover', { mode:'crossy' }); }
      return;
    }
    for(let i = CR.waves.length - 1; i >= 0; i--){ CR.waves[i].t += dt; if(CR.waves[i].t > 0.7) CR.waves.splice(i, 1); }
    if(CR.hornCd > 0) CR.hornCd -= dt;
    if(CR.slowT > 0) CR.slowT -= dt;

    // Avance suave de cámara + seguimiento cuando la cerdita sube
    const autoSpd = 34 + Math.min(48, CR.steps * 0.9);
    CR.camY += autoSpd * dt;
    const targetCam = Math.max(CR.camY, (CR.pig.row - 2.4) * CR_TILE);
    CR.camY = damp(CR.camY, targetCam, 7, dt);

    const minRow = Math.floor(CR.camY / CR_TILE) - 3;
    const maxGen = Math.floor(CR.camY / CR_TILE) + 14;
    for(let r = minRow; r <= maxGen; r++) this.genRow(r);

    // Controles teclado / D-pad
    if(Input.pressed('up')) this.hop('up');
    else if(Input.pressed('down')) this.hop('down');
    else if(Input.pressed('left')) this.hop('left');
    else if(Input.pressed('right')) this.hop('right');
    if(Input.pressed('honk')) this.triggerOink();

    // Actualizar salto de la cerdita
    const p = CR.pig;
    if(p.hopT > 0){
      p.hopT = Math.max(0, p.hopT - dt);
      const u = 1 - (p.hopT / CR_HOP);
      p.x = lerp(p.fromX, p.toX, u);
      if(p.hopT <= 0){                              // aterrizaje: squash + polvo/pasto/salpicadura
        p.landT = 0.14;
        const rw = CR.rows[p.row], cols = rw && rw.type === 'grass' ? ['#4ade80','#22c55e','#bbf7d0'] : (rw && rw.type === 'river' ? (rw.isLava ? ['#f97316','#fde047'] : ['#38bdf8','#e0f2fe']) : ['#94a3b8','#cbd5e1']);
        burst(p.x, p.y - 4, 8, cols, 150, 0.45, 'r'); ringFx(p.x, p.y - 2, '#ffffff', 40, 0.22, 2);
      }
    }
    if(p.landT > 0) p.landT = Math.max(0, p.landT - dt);
    p.y = (p.hopT > 0 && p.fromRow !== undefined) ? lerp(this.rowScreenY(p.fromRow), this.rowScreenY(p.row), 1 - p.hopT / CR_HOP) : this.rowScreenY(p.row);

    const curRow = CR.rows[p.row];
    const spdMult = CR.slowT > 0 ? 0.35 : 1;

    // Actualizar filas visibles
    for(let r = minRow; r <= maxGen; r++){
      const row = CR.rows[r];
      if(!row) continue;
      if(row.type === 'road'){
        for(const v of row.cars){
          v.x += v.speed * spdMult * dt; v.wa = (v.wa || 0) + Math.abs(v.speed) * spdMult * dt / 9;
          if(v.dir > 0 && v.x > W + 140) v.x = -v.w - 80;
          if(v.dir < 0 && v.x < -v.w - 140) v.x = W + 80;
          v.y = this.rowScreenY(r);
          if(r === p.row && p.hopT < 0.06){
            if(p.x + 14 > v.x + 6 && p.x - 14 < v.x + v.w - 6){
              this.die('car'); return;
            }
          }
        }
      } else if(row.type === 'river'){
        for(const lg of row.logs){
          lg.x += lg.speed * dt;
          if(lg.speed > 0 && lg.x > W + 140) lg.x = -lg.w - 80;
          if(lg.speed < 0 && lg.x < -lg.w - 140) lg.x = W + 80;
        }
        if(row.isLava){                              // lava burbujeante: burbujas y chispas que suben
          for(let n = rateTick(row, 'bub', 5, dt); n > 0; n--){
            const bx = CR_X0 + rnd(0, CR_COLS * CR_TILE), by = this.rowScreenY(r) - rnd(6, 22);
            addPart({ x:bx, y:by, vx:rnd(-10, 10), vy:-rnd(30, 80), size:rnd(3, 7), grow:-3, life:rnd(.5, .9), shape:'glow', rgb:'255,160,40', add:true });
          }
        }
      }
    }

    // Revisar río/lava y coleccionables en la fila de la cerdita
    if(curRow && p.hopT <= 0){
      if(curRow.type === 'grass' && curRow.item && curRow.item.col === p.col){
        const pts = curRow.item.kind === 'taco' ? 100 : 50;
        G.score += pts;
        Snd.play(curRow.item.kind === 'taco' ? 'taco' : 'pickup');
        pop(p.x, p.y - 45, `+${pts} PTS`, '#ffe14d', 22);
        curRow.item = null;
      } else if(curRow.type === 'river'){
        let onLog = null;
        for(const lg of curRow.logs){
          if(p.x >= lg.x - 6 && p.x <= lg.x + lg.w + 6){ onLog = lg; break; }
        }
        if(!onLog){
          this.die('river'); return;
        } else {
          p.x += onLog.speed * dt;
          p.col = clamp(Math.floor((p.x - CR_X0) / CR_TILE), 0, CR_COLS - 1);
          if(p.x < CR_X0 - 20 || p.x > CR_X0 + CR_COLS*CR_TILE + 20){
            this.die('edge'); return;
          }
        }
      }
    }

    // Si la cámara deja atrás a la cerdita
    if(p.y > H + 36){
      this.die('scroll'); return;
    }
  },
  onEsc(){ togglePause(); },
  render(c){
    // luz clave desde arriba-izquierda; cielo con degradado cálido en el borde superior
    ltSet({ amb:{ rgb:'255,236,200', a:0.02 }, key:{ dx:0.6, rgb:'255,244,210', i:0.6 } });
    c.fillStyle = '#0f172a'; c.fillRect(0,0,W,H);
    drawLayer(c, layer('cr_sky', W, 160, g => { const gr = g.createLinearGradient(0,0,0,160); gr.addColorStop(0,'#3b2f6b'); gr.addColorStop(1,'rgba(15,23,42,0)'); g.fillStyle = gr; g.fillRect(0,0,W,160); }), 0, 0);
    const minRow = Math.floor(CR.camY / CR_TILE) - 2;
    const maxRow = Math.floor(CR.camY / CR_TILE) + 13;

    // Dibujar de arriba hacia abajo para correcta perspectiva 2.5D
    for(let r = maxRow; r >= minRow; r--){
      const row = CR.rows[r];
      if(!row) continue;
      const ry = this.rowScreenY(r);
      for(let col = 0; col < CR_COLS; col++){
        const tx = CR_X0 + col * CR_TILE;
        const alt = (r + col) % 2 === 0;
        if(row.type === 'grass'){
          drawCube(c, tx, ry, CR_TILE, CR_TILE, 10, alt ? '#4ade80' : '#22c55e', '#15803d');
        } else if(row.type === 'road'){
          drawCube(c, tx, ry, CR_TILE, CR_TILE, 6, '#334155', '#1e293b');
          if(col % 2 === 0){ c.fillStyle = '#f8fafc'; c.fillRect(tx + 14, ry - 32, 26, 5); }
        } else {
          if(row.isLava){
            const pu = 0.5 + 0.5 * Math.sin(CR.t * 3 + col * 0.8 + r);
            drawCube(c, tx, ry, CR_TILE, CR_TILE, 4, pu > 0.55 ? '#fb923c' : (alt ? '#f97316' : '#ea580c'), '#9a3412');
          } else {
            drawCube(c, tx, ry, CR_TILE, CR_TILE, 4, alt ? '#38bdf8' : '#0284c7', '#0369a1');
            c.fillStyle = 'rgba(255,255,255,0.26)';                                   // ondas animadas
            const wx = tx + ((CR.t * 22 + col * 17 + r * 9) % (CR_TILE - 14));
            c.fillRect(wx, ry - 4 - CR_TILE * 0.5 + Math.sin(CR.t * 2 + col) * 3, 12, 2);
          }
        }
      }

      // Resplandor de la lava sobre la fila
      if(row.type === 'river' && row.isLava) glow(c, W / 2, ry - 14, 560, '255,110,30', 0.3 + 0.06 * Math.sin(CR.t * 4 + r), 1, 0.14);
      // Objetos sobre la fila
      if(row.type === 'grass'){
        for(const tc of row.trees){
          const tx = CR_X0 + tc * CR_TILE + 10;
          voxShadow(c, tx + 2, ry - 2, 34, 18, 50, 0.28);
          drawCube(c, tx+10, ry-10, 16, 12, 18, '#92400e', '#78350f');
          drawCube(c, tx-2, ry-26, 40, 26, 22, '#22c55e', '#16a34a', '#15803d');
          drawCube(c, tx+4, ry-46, 28, 20, 16, '#4ade80', '#22c55e');
        }
        if(row.item){
          const ix = CR_X0 + (row.item.col + 0.5) * CR_TILE;
          const iy = ry - 26 + Math.sin(CR.t*6)*4;
          if(row.item.kind === 'carrot'){
            drawCube(c, ix-8, iy, 16, 12, 12, '#fb923c', '#ea580c');
            drawCube(c, ix-5, iy-12, 10, 8, 6, '#4ade80', '#16a34a');
          } else {
            drawTaco(c, ix, iy-6, CR.t);
          }
        }
      } else if(row.type === 'river'){
        for(const lg of row.logs){
          if(!row.isLava){ c.fillStyle = 'rgba(180,83,9,0.28)'; c.fillRect(lg.x + 4, ry + 8, lg.w - 8, 5); }     // reflejo en el agua
          drawCube(c, lg.x, ry-4, lg.w, 34, 10, row.isLava ? '#64748b' : '#b45309', row.isLava ? '#334155' : '#78350f');
        }
      } else if(row.type === 'road'){
        for(const v of row.cars){ v.y = ry; drawVoxelCar(c, v); }
      }

      // Dibujar a la Cerdita en su fila correspondiente para oclusión correcta
      if(r === CR.pig.row){
        const p = CR.pig, u = p.hopT > 0 ? 1 - p.hopT / CR_HOP : 1, hopZ = p.hopT > 0 ? Math.sin(u * Math.PI) * 26 : 0;
        // anticipación (se agacha) → estiramiento en el aire → aplastamiento al aterrizar
        let sy = 1 + Math.sin(CR.t * 10) * 0.03;
        if(p.hopT > 0) sy = u < 0.22 ? 1 - 0.2 * Math.sin(u / 0.22 * Math.PI * 0.5 + 0.0) : 1 + 0.16 * Math.sin(u * Math.PI);
        else if(p.landT > 0) sy = 1 - 0.22 * Math.sin((1 - p.landT / 0.14) * Math.PI);
        let drawIt = true, yOff = 0;
        if(CR.dead){ const k = CR.dead.t; if(CR.dead.reason === 'car'){ sy = Math.max(0.1, 1 - k * 7); } else { sy = Math.max(0.05, 1 - k * 2.2); yOff = k * 40; } if(k > 0.55) drawIt = false; }
        if(drawIt){
          softShadow(c, p.x + 8, p.y - 4 + yOff, 26, 8, { h: hopZ * 1.5, a: 0.55 });
          lit(c, p.x, p.y - 12 - hopZ + yOff, [-46, -84, 46, 30], g => drawVoxelPig(g, 0, 0, p.dir, 0, CR.t, sy));
        }
      }
    }

    drawParts(c);
    // Oink-Claxon: anillos aplanados (perspectiva 2.5D) que se expanden
    for(const w of CR.waves){
      const u = w.t / 0.7; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - u;
      c.strokeStyle = '#ffb6c1'; c.lineWidth = 8 * (1 - u) + 1; c.beginPath(); c.ellipse(w.x, w.y, 40 + u * 360, (40 + u * 360) * 0.4, 0, 0, TAU); c.stroke();
      c.strokeStyle = '#ffe14d'; c.lineWidth = 3; c.beginPath(); c.ellipse(w.x, w.y, 30 + u * 300, (30 + u * 300) * 0.4, 0, 0, TAU); c.stroke(); c.restore();
    }
    if(CR.slowT > 0){ c.save(); c.globalAlpha = Math.min(0.14, CR.slowT * 0.1); c.fillStyle = '#7aeaff'; c.fillRect(0, 0, W, H); c.restore(); }   // tiempo lento
    drawPops();
    drawVignette(c, 0.6);

    // HUD
    T(`PASOS: ${CR.steps}`, 24, 38, {size:28, color:'#ffe14d', stroke:'#000', sw:5, font:FONT_TITLE, weight:'normal'});
    if(G.crossyBest > 0) T(`RÉCORD: ${G.crossyBest}`, 24, 64, {size:16, color:'#8dffb0', stroke:'#000', sw:4});
    bar(c, 24, 76, 150, 14, 1 - clamp(CR.hornCd/4.0, 0, 1), '#ffe14d');
    T('OINK-CLAXON (ESPACIO)', 28, 87, {size:9, stroke:'#000', sw:3});
    T('PUNTOS '+String(Math.floor(G.score)).padStart(5,'0'), W-60, 38, {size:22, align:'right', color:'#fff', stroke:'#000', sw:4});
  }
};


