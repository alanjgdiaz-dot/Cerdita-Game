// Módulo Minijuego 2: CROSSY CERDA (ya integrado dentro de index.html)
/* =====================================================================
   15D. MINIJUEGO 2: CROSSY CERDA (Lineal · Estilo Cubitos Voxel 2.5D)
   ===================================================================== */
let CR = null;
const CR_TILE = 56, CR_COLS = 15; // 15 * 56 = 840px centrado en W=960 (margen 60px por lado)
const CR_X0 = (W - CR_COLS * CR_TILE) / 2;

/* Helper para dibujar cubos 2.5D estilo voxel */
function drawCube(c, x, y, w, d, h, topCol, frontCol, sideCol){
  c.save();
  // Cara frontal
  c.fillStyle = frontCol;
  c.fillRect(x, y - h, w, h);
  // Cara superior
  c.fillStyle = topCol;
  c.fillRect(x, y - h - d, w, d);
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

function drawVoxelPig(c, x, y, dir, hopZ, t){
  c.save();
  // Sombra en el suelo
  c.fillStyle = 'rgba(0,0,0,0.32)';
  c.fillRect(x - 18, y - 14, 36, 20);
  c.translate(x, y - hopZ);
  const sq = hopZ > 2 ? 0.92 : 1 + Math.sin(t*10)*0.03;
  c.scale(sq, 2 - sq);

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
  const w = v.w, x = v.x, y = v.y;
  c.save();
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.fillRect(x+4, y-12, w-8, 16);
  // Llantas cúbicas
  c.fillStyle = '#18181b';
  c.fillRect(x+10, y-8, 14, 10); c.fillRect(x+w-24, y-8, 14, 10);
  // Chasis cúbico
  drawCube(c, x, y-6, w, 24, 18, v.top, v.front, v.side);
  // Cabina cúbica
  const cabX = v.dir > 0 ? x + w*0.18 : x + w*0.24;
  drawCube(c, cabX, y-22, w*0.56, 18, 13, '#e2e8f0', '#94a3b8');
  // Faros
  c.fillStyle = '#fef08a';
  const lx = v.dir > 0 ? x + w - 4 : x;
  c.fillRect(lx, y-20, 4, 7);
  c.restore();
}

scenes.crossy = {
  pausable:true,
  enter(){
    CR = {
      t:0, camY:0, steps:0, maxRow:0, hornCd:0, slowT:0,
      pig:{ col:7, row:0, x:CR_X0 + 7.5*CR_TILE, y:0, fromX:0, fromY:0, toX:0, toY:0, hopT:0, dir:'up' },
      rows:{}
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
    p.dir = dir;
    p.col = nc; p.row = nr;
    p.fromX = p.x; p.fromY = p.y;
    p.toX = CR_X0 + (nc + 0.5) * CR_TILE;
    p.hopT = 0.13;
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
  },
  onSwipe(dir){ if(CR) this.hop(dir); },
  onTap(x,y){
    if(!CR) return;
    const dx = x - CR.pig.x, dy = y - CR.pig.y;
    if(Math.abs(dx) > Math.abs(dy)) this.hop(dx > 0 ? 'right' : 'left');
    else this.hop(dy < 0 ? 'up' : 'down');
  },
  die(reason){
    Snd.play('boom'); fireBoom(CR.pig.x, CR.pig.y - 20, 28);
    flashScreen('#ff3b30', 0.3); shake(15, 0.4);
    saveBest();
    go('gameover', { mode:'crossy' });
  },
  update(dt){
    CR.t += dt;
    if(CR.hornCd > 0) CR.hornCd -= dt;
    if(CR.slowT > 0) CR.slowT -= dt;

    // Avance suave de cámara + seguimiento cuando la cerdita sube
    const autoSpd = 34 + Math.min(48, CR.steps * 0.9);
    CR.camY += autoSpd * dt;
    const targetCam = Math.max(CR.camY, (CR.pig.row - 2.4) * CR_TILE);
    CR.camY = lerp(CR.camY, targetCam, Math.min(1, 7 * dt));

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
      const u = 1 - (p.hopT / 0.13);
      p.x = lerp(p.fromX, p.toX, u);
    }
    p.y = this.rowScreenY(p.row);

    const curRow = CR.rows[p.row];
    const spdMult = CR.slowT > 0 ? 0.35 : 1;

    // Actualizar filas visibles
    for(let r = minRow; r <= maxGen; r++){
      const row = CR.rows[r];
      if(!row) continue;
      if(row.type === 'road'){
        for(const v of row.cars){
          v.x += v.speed * spdMult * dt;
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
    c.fillStyle = '#0f172a'; c.fillRect(0,0,W,H);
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
            drawCube(c, tx, ry, CR_TILE, CR_TILE, 4, alt ? '#f97316' : '#ea580c', '#9a3412');
          } else {
            drawCube(c, tx, ry, CR_TILE, CR_TILE, 4, alt ? '#38bdf8' : '#0284c7', '#0369a1');
          }
        }
      }

      // Objetos sobre la fila
      if(row.type === 'grass'){
        for(const tc of row.trees){
          const tx = CR_X0 + tc * CR_TILE + 10;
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
          drawCube(c, lg.x, ry-4, lg.w, 34, 10, row.isLava ? '#64748b' : '#b45309', row.isLava ? '#334155' : '#78350f');
        }
      } else if(row.type === 'road'){
        for(const v of row.cars) drawVoxelCar(c, v);
      }

      // Dibujar a la Cerdita en su fila correspondiente para oclusión correcta
      if(r === CR.pig.row){
        const hopZ = CR.pig.hopT > 0 ? Math.sin((1 - CR.pig.hopT/0.13)*Math.PI)*24 : 0;
        drawVoxelPig(c, CR.pig.x, CR.pig.y - 12, CR.pig.dir, hopZ, CR.t);
      }
    }

    drawParts(c);
    drawPops();

    // HUD
    T(`PASOS: ${CR.steps}`, 24, 38, {size:28, color:'#ffe14d', stroke:'#000', sw:5, font:FONT_TITLE, weight:'normal'});
    if(CR.crossyBest > 0) T(`RÉCORD: ${CR.crossyBest}`, 24, 64, {size:16, color:'#8dffb0', stroke:'#000', sw:4});
    bar(c, 24, 76, 150, 14, 1 - clamp(CR.hornCd/4.0, 0, 1), '#ffe14d');
    T('OINK-CLAXON (ESPACIO)', 28, 87, {size:9, stroke:'#000', sw:3});
    T('PUNTOS '+String(Math.floor(G.score)).padStart(5,'0'), W-60, 38, {size:22, align:'right', color:'#fff', stroke:'#000', sw:4});
  }
};

