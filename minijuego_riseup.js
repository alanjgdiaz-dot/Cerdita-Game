// Módulo Minijuego 1: EL CABEZÓN RISE UP (ya integrado dentro de index.html)
/* ---------- Carlos Globo Animado (para Minijuego 1: Cabezón Rise Up) ---------- */
function drawCarlosBalloon(c,x,y,o={}){
  const t = o.t || 0, s = o.s || 1, panic = !!o.panic;
  const wag = Math.sin(t*12)*5, tilt = Math.sin(t*2.4)*0.07 + (o.vx||0)*0.00025;
  c.save(); c.translate(x,y); c.rotate(tilt); c.scale(s,s);
  c.lineCap = 'round'; c.lineJoin = 'round';
  // Cola de cochino colgando abajo como cuerda de globo
  const tail = () => { c.beginPath(); c.moveTo(0,48); c.bezierCurveTo(-14,68+wag,16,80-wag,-4,92); c.bezierCurveTo(-14,98,6,108,-2,116); };
  tail(); c.strokeStyle = '#b0625f'; c.lineWidth = 7; c.stroke();
  tail(); c.strokeStyle = '#f4aaa2'; c.lineWidth = 4; c.stroke();
  // Hélice/gorrito propulsor arriba de la cabezota
  c.fillStyle = '#334155'; c.fillRect(-4,-66,8,12);
  const propW = 34 * Math.abs(Math.cos(t*26)) + 6;
  c.fillStyle = '#ffe14d'; rr(c,-propW,-70,propW*2,5,2); c.fill();
  // Cabezota inflada de Carlos
  const sk = c.createRadialGradient(-10,-14,10,0,0,66);
  sk.addColorStop(0,'#ffd6cc'); sk.addColorStop(1,'#df948c');
  c.beginPath(); c.ellipse(0,0,54,50,0,0,TAU); c.fillStyle = sk; c.fill();
  c.strokeStyle = '#a45f5b'; c.lineWidth = 2.6; c.stroke();
  // Papada inferior
  ell(c,12,34,28,16,'#dd978f','#b06a66',2);
  // Orejas de cerdo
  c.fillStyle = '#eba59d'; c.strokeStyle = '#b06a66'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-36,-16); c.quadraticCurveTo(-48,-46,-22,-48); c.quadraticCurveTo(-12,-32,-16,-18); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(28,-22); c.quadraticCurveTo(42,-48,18,-48); c.quadraticCurveTo(10,-32,14,-20); c.closePath(); c.fill(); c.stroke();
  // Pelo negro corte plano
  c.fillStyle = '#17110f'; c.beginPath();
  c.moveTo(-46,-14); c.bezierCurveTo(-52,-56,48,-58,48,-16);
  c.quadraticCurveTo(18,-28,0,-24); c.quadraticCurveTo(-22,-28,-46,-14); c.closePath(); c.fill();
  // Ojos expresivos (se abren en pánico si hay peligro cerca)
  const er = panic ? 9.5 : 7.5;
  ell(c,12,-10,er,er*0.85,'#fff','#6a3a38',1.4);
  ell(c,34,-10,er*0.9,er*0.8,'#fff','#6a3a38',1.4);
  const px = Math.sin(t*3)*1.5;
  ell(c,13+px,-10,panic?2.2:3.2,panic?2.2:3.2,'#1b1b1f');
  ell(c,35+px,-10,panic?2.0:2.8,panic?2.0:2.8,'#1b1b1f');
  // Trompa de cerdo
  ell(c,26,8,15,12,'#f0a39b','#b06a66',2);
  ell(c,22,8,2.2,4,'#7a3f3f'); ell(c,30,8,2.2,4,'#7a3f3f');
  // Boca (grito si hay pánico, sonrisa si está tranquilo)
  if(panic){
    ell(c,14,26,9,7,'#5a1414','#8a4a48',1.8);
  } else {
    c.strokeStyle = '#8a4a48'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(6,24); c.quadraticCurveTo(18,31,28,22); c.stroke();
  }
  // Retrovisor pegado a la mejilla izquierda
  c.fillStyle = '#4c4c52'; c.strokeStyle = '#2a2a2e'; c.lineWidth = 1.6;
  rr(c,-36,2,26,13,5); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-32,5,16,3);
  c.restore();
}

/* =====================================================================
   15C. MINIJUEGO 1: EL CABEZÓN RISE UP (Lineal · 3 Escenarios)
        Tramo 1: UT (Verde) -> Tramo 2: Subida -> Tramo 3: El Ahualamo
   ===================================================================== */
let RU = null;
function drawRiseUpBg(c, alt, t){
  // 0..500: UT Verde | 500..1000: Subida Atardecer | 1000..1500: El Ahualamo Noche
  const stage = alt < 500 ? 0 : (alt < 1000 ? 1 : 2);
  const g = c.createLinearGradient(0,0,0,H);
  if(stage === 0){
    g.addColorStop(0,'#0b3b1e'); g.addColorStop(0.55,'#196f3d'); g.addColorStop(1,'#2ecc71');
  } else if(stage === 1){
    g.addColorStop(0,'#5b2c6f'); g.addColorStop(0.55,'#d35400'); g.addColorStop(1,'#f5b041');
  } else {
    g.addColorStop(0,'#06091e'); g.addColorStop(0.6,'#1b1f4a'); g.addColorStop(1,'#3b2d71');
  }
  c.fillStyle = g; c.fillRect(0,0,W,H);

  // Estrellas en tramo 3
  if(stage === 2){
    c.fillStyle = '#fff';
    for(let i=0;i<55;i++){
      const sx = (i*173)%W, sy = ((i*97 + alt*0.25)%H);
      c.globalAlpha = 0.4 + 0.6*Math.sin(t*3+i);
      c.fillRect(sx,sy,2,2);
    }
    c.globalAlpha = 1;
  }

  // Nubes / partículas ambientales que bajan conforme sube Carlos
  c.fillStyle = stage === 0 ? 'rgba(255,255,255,0.18)' : (stage === 1 ? 'rgba(255,220,170,0.2)' : 'rgba(130,140,220,0.14)');
  for(let i=0;i<6;i++){
    const cx = ((i*190 + 60) % (W+120)) - 60;
    const cy = ((i*115 + alt*0.55) % (H+120)) - 60;
    ell(c,cx,cy,65,18); ell(c,cx+35,cy-10,42,15);
  }

  // Siluetas de escenario en la parte baja
  const baseScroll = Math.min(180, (alt % 500) * 0.45);
  const by = H + baseScroll;
  if(stage === 0){
    // Edificios verdes de la UT Nayarit
    c.fillStyle = '#0e4724';
    c.fillRect(40, by-170, 220, 170);
    c.fillRect(340, by-210, 280, 210);
    c.fillRect(690, by-160, 230, 160);
    // Ventanas iluminadas
    c.fillStyle = '#a9dfbf';
    for(let row=0; row<3; row++) for(let col=0; col<5; col++) c.fillRect(365+col*48, by-185+row*42, 28, 22);
    // Banderín UT
    c.fillStyle = '#145a32'; rr(c,390,by-248,180,34,6); c.fill();
    c.strokeStyle = '#82e0aa'; c.lineWidth = 2; c.stroke();
    T('UT NAYARIT · VERDE', 480, by-225, {size:15, align:'center', color:'#abebc6'});
  } else if(stage === 1){
    // Cerros y letrero rumbo a El Ahualamo
    c.fillStyle = '#4a235a';
    c.beginPath(); c.moveTo(0,by); c.lineTo(220,by-190); c.lineTo(480,by-90); c.lineTo(760,by-220); c.lineTo(W,by-110); c.lineTo(W,by); c.closePath(); c.fill();
    drawSign(c, {x:760, y:by-20, km:'12'});
    drawPalm(c, 150, by-10, 1.1, t);
  } else {
    // Pueblo de El Ahualamo y resplandor del Ciber Don Fer
    c.fillStyle = '#111432';
    c.fillRect(60,by-140,180,140);
    c.fillRect(280,by-190,140,190); // torre del templo
    c.beginPath(); c.moveTo(280,by-190); c.lineTo(350,by-245); c.lineTo(420,by-190); c.closePath(); c.fill();
    c.fillRect(540,by-155,340,155);
    c.fillStyle = '#ff4fd8'; rr(c,580,by-140,260,30,6); c.fill();
    T('EL AHUALAMO · CIBER DON FER', 710, by-120, {size:13, align:'center', color:'#fff'});
  }
}

function drawRiseHazard(c, h, t){
  c.save(); c.translate(h.x, h.y); c.rotate(h.rot);
  if(h.kind === 'exam'){
    c.fillStyle = '#f8fafc'; rr(c,-22,-28,44,56,4); c.fill();
    c.strokeStyle = '#334155'; c.lineWidth = 2; c.stroke();
    T('EXAMEN',0,-10,{size:9,align:'center',color:'#1e293b'});
    T('0.0',0,12,{size:18,align:'center',color:'#ef4444'});
  } else if(h.kind === 'laptop'){
    c.fillStyle = '#334155'; rr(c,-26,-18,52,32,4); c.fill();
    c.fillStyle = '#ef4444'; c.fillRect(-21,-13,42,22);
    T('1% BAT',0,2,{size:10,align:'center',color:'#fff'});
    c.fillStyle = '#94a3b8'; c.fillRect(-30,14,60,6);
  } else if(h.kind === 'tire'){
    c.fillStyle = '#18181b'; c.beginPath(); c.arc(0,0,24,0,TAU); c.fill();
    c.fillStyle = '#71717a'; c.beginPath(); c.arc(0,0,11,0,TAU); c.fill();
    c.strokeStyle = '#e4e4e7'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8,0); c.lineTo(8,0); c.moveTo(0,-8); c.lineTo(0,8); c.stroke();
  } else if(h.kind === 'chisme'){
    c.fillStyle = '#25d366'; rr(c,-36,-18,72,36,10); c.fill();
    c.strokeStyle = '#064e3b'; c.lineWidth = 2; c.stroke();
    T('¿estás sentado?',0,4,{size:9,align:'center',color:'#fff'});
  } else if(h.kind === 'kb'){
    c.fillStyle = '#e2e8f0'; rr(c,-32,-12,64,24,4); c.fill();
    c.strokeStyle = '#475569'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#64748b'; for(let k=-24;k<=20;k+=8) c.fillRect(k,-6,5,12);
  } else if(h.kind === 'router'){
    c.fillStyle = '#1e293b'; rr(c,-26,-12,52,24,5); c.fill();
    c.strokeStyle = '#38bdf8'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-14,-12); c.lineTo(-18,-28); c.moveTo(14,-12); c.lineTo(18,-28); c.stroke();
    c.fillStyle = '#ef4444'; c.beginPath(); c.arc(-10,0,3,0,TAU); c.arc(0,0,3,0,TAU); c.arc(10,0,3,0,TAU); c.fill();
  } else if(h.kind === 'taco'){
    drawTaco(c,0,0,t);
  }
  c.restore();
}

scenes.riseup = {
  pausable:true,
  enter(){
    RU = {
      t:0, alt:0, maxAlt:1500, speed:95, stageIdx:0,
      carlos:{ x:W/2, y:395, vx:0, r:44 },
      shield:{ x:W/2, y:305, vx:0, vy:0, r:28, megaT:0 },
      hazards:[], spawnT:0.8, hornCd:0, waves:[], bannerT:2.4, bannerTxt:'TRAMO 1: UT NAYARIT (VERDE)'
    };
    G.score = 0;
    Snd.music('riseup');
    pop(W/2, 210, '¡PROTEGE AL CABEZÓN!', '#ffe14d', 38);
  },
  onMove(x,y){ if(RU && !Ptr.down){ RU.shield.x = clamp(x, 40, W-40); RU.shield.y = clamp(y, 50, H-40); } },
  onDrag(x,y){ if(RU){ RU.shield.x = clamp(x, 40, W-40); RU.shield.y = clamp(y, 50, H-40); } },
  onTap(x,y){ if(RU){ RU.shield.x = clamp(x, 40, W-40); RU.shield.y = clamp(y, 50, H-40); } },
  spawnWave(){
    const st = RU.alt < 500 ? 0 : (RU.alt < 1000 ? 1 : 2);
    const pools = [
      ['exam','laptop','exam','taco'],
      ['tire','chisme','tire','taco'],
      ['kb','router','chisme','taco']
    ];
    const pattern = Math.random();
    if(pattern < 0.55){
      // Objeto dirigido cerca de la trayectoria de Carlos
      const kind = pick(pools[st]);
      if(kind === 'taco' && Math.random() > 0.28) return;
      const tx = clamp(RU.carlos.x + rnd(-170,170), 70, W-70);
      RU.hazards.push({
        kind, x:tx, y:-35, vx:rnd(-35,35), vy:rnd(150,230) + st*28,
        r: kind==='taco' ? 22 : 25, rot:rnd(0,TAU), vr:rnd(-3,3), knocked:false
      });
    } else {
      // Fila de 3 obstáculos con un hueco claro
      const gap = Math.floor(rnd(0,4));
      const kinds = pools[st].filter(k => k !== 'taco');
      for(let i=0;i<4;i++){
        if(i === gap) continue;
        const hx = 180 + i*200 + rnd(-25,25);
        RU.hazards.push({
          kind:pick(kinds), x:hx, y:-35 - i*18, vx:0, vy:165 + st*25,
          r:24, rot:rnd(0,TAU), vr:rnd(-2.5,2.5), knocked:false
        });
      }
    }
  },
  triggerHorn(){
    if(RU.hornCd > 0) return;
    RU.hornCd = 3.2;
    Snd.play('honk'); G.honks++;
    try{localStorage.setItem('cabezon_honks',String(G.honks));}catch(e){}
    if(G.honks >= 10) unlockAch('realm_barca');
    RU.waves.push({ x:RU.carlos.x, y:RU.carlos.y-20, r:30, maxR:230, life:0.55 });
    pop(RU.carlos.x, RU.carlos.y-70, '¡CLAXON REPULSOR!', '#ffe14d', 22);
    for(const h of RU.hazards){
      const dx = h.x - RU.carlos.x, dy = h.y - (RU.carlos.y-20);
      const d = Math.hypot(dx,dy);
      if(d < 240 && h.kind !== 'taco'){
        const ang = Math.atan2(dy,dx);
        h.vx = Math.cos(ang)*520; h.vy = Math.sin(ang)*520 - 150; h.vr = 12; h.knocked = true;
        G.score += 30;
      }
    }
  },
  update(dt){
    RU.t += dt;
    if(RU.bannerT > 0) RU.bannerT -= dt;
    if(RU.hornCd > 0) RU.hornCd -= dt;
    if(RU.shield.megaT > 0) RU.shield.megaT -= dt;

    // Altitud y cambio de escenario
    const prevStage = RU.stageIdx;
    RU.speed = 92 + (RU.alt / RU.maxAlt) * 45;
    RU.alt = Math.min(RU.maxAlt, RU.alt + RU.speed * dt);
    G.score += dt * 18;
    RU.stageIdx = RU.alt < 500 ? 0 : (RU.alt < 1000 ? 1 : 2);
    if(RU.stageIdx !== prevStage){
      Snd.play('pickup'); flashScreen('#fff', 0.22);
      if(RU.stageIdx === 1){ unlockAch('ut_verde'); RU.bannerTxt = 'TRAMO 2: SUBIDA A EL AHUALAMO'; RU.bannerT = 2.6; }
      if(RU.stageIdx === 2){ RU.bannerTxt = 'TRAMO 3: EL AHUALAMO (NOCHE)'; RU.bannerT = 2.6; }
    }

    // Movimiento natural de flotación de Carlos
    const targetX = W/2 + Math.sin(RU.t * 1.15) * 190 + Math.cos(RU.t * 0.55) * 80;
    RU.carlos.vx = (targetX - RU.carlos.x) * 2.2;
    RU.carlos.x += RU.carlos.vx * dt;
    RU.carlos.y = 395 + Math.sin(RU.t * 2.6) * 12;

    // Control de escudo por teclado (además de mouse/touch)
    const sp = 680;
    if(Input.down('left'))  RU.shield.x -= sp * dt;
    if(Input.down('right')) RU.shield.x += sp * dt;
    if(Input.down('up'))    RU.shield.y -= sp * dt;
    if(Input.down('down'))  RU.shield.y += sp * dt;
    RU.shield.x = clamp(RU.shield.x, 36, W-36);
    RU.shield.y = clamp(RU.shield.y, 44, H-36);

    if(Input.pressed('honk')) this.triggerHorn();

    // Generación de obstáculos
    RU.spawnT -= dt;
    if(RU.spawnT <= 0){
      this.spawnWave();
      RU.spawnT = lerp(1.05, 0.58, RU.alt / RU.maxAlt);
    }

    // Ondas del claxon
    for(let i=RU.waves.length-1; i>=0; i--){
      const w = RU.waves[i]; w.life -= dt; w.r = lerp(w.maxR, 30, Math.max(0, w.life/0.55));
      if(w.life <= 0) RU.waves.splice(i,1);
    }

    // Actualizar obstáculos y colisiones
    const shieldR = RU.shield.megaT > 0 ? 48 : RU.shield.r;
    for(let i=RU.hazards.length-1; i>=0; i--){
      const h = RU.hazards[i];
      h.x += h.vx * dt; h.y += h.vy * dt; h.rot += h.vr * dt;
      if(h.knocked) h.vy += 650 * dt;

      // Rebote con lados
      if(!h.knocked && (h.x < 30 || h.x > W-30)) h.vx *= -1;

      // Colisión con el Escudo Protector
      const dShield = Math.hypot(h.x - RU.shield.x, h.y - RU.shield.y);
      if(dShield < shieldR + h.r){
        if(h.kind === 'taco'){
          RU.shield.megaT = 5.0; G.score += 100; Snd.play('taco');
          pop(h.x, h.y-20, '¡MEGA ESCUDO! +100', '#8dffb0', 22);
          RU.hazards.splice(i,1); continue;
        } else if(!h.knocked){
          const ang = Math.atan2(h.y - RU.shield.y, h.x - RU.shield.x);
          h.vx = Math.cos(ang) * 540 + rnd(-80,80);
          h.vy = Math.sin(ang) * 540 - 180;
          h.vr = rnd(-14,14); h.knocked = true;
          G.score += 25; Snd.play('hit'); shake(5, 0.1);
          burst(h.x, h.y, 8, ['#ffe14d','#7aeaff','#fff'], 220, 0.4, 'star');
          pop(h.x, h.y-18, '+25', '#7aeaff', 18);
        }
      }

      // Colisión con la cabezota de Carlos
      const dCarlos = Math.hypot(h.x - RU.carlos.x, h.y - RU.carlos.y);
      if(!h.knocked && dCarlos < RU.carlos.r + h.r - 8){
        if(h.kind === 'taco'){
          RU.shield.megaT = 5.0; G.score += 100; Snd.play('taco');
          pop(h.x, h.y-20, '¡TACO AÉREO! +100', '#8dffb0', 22);
          RU.hazards.splice(i,1); continue;
        }
        // ¡Se ponchó el Cabezón!
        Snd.play('boom'); fireBoom(RU.carlos.x, RU.carlos.y, 34);
        flashScreen('#ff3b30', 0.35); shake(18, 0.5);
        if(RU.alt > G.riseBest){ G.riseBest = Math.floor(RU.alt); try{localStorage.setItem('cabezon_rise_best',String(G.riseBest));}catch(e){} }
        saveBest();
        go('gameover', { mode:'riseup' });
        return;
      }

      if(h.y > H + 80 || h.x < -120 || h.x > W + 120) RU.hazards.splice(i,1);
    }

    // Victoria al llegar a 1,500 m
    if(RU.alt >= RU.maxAlt){
      unlockAch('ahualamo_aire');
      G.riseBest = RU.maxAlt;
      try{localStorage.setItem('cabezon_rise_best',String(G.riseBest));}catch(e){}
      G.score += 300; saveBest();
      Snd.play('win');
      go('minigame_win', { title:'¡LLEGASTE A EL AHUALAMO!', sub:'El Cabezón conquistó los cielos desde la UT hasta el Ciber.', mode:'riseup', stat:`Altitud: ${RU.maxAlt} m` });
    }
  },
  onEsc(){ togglePause(); },
  render(c){
    drawRiseUpBg(c, RU.alt, RU.t);
    // Detectar si algún peligro está cerca para poner cara de pánico a Carlos
    let panic = false;
    for(const h of RU.hazards){ if(!h.knocked && h.kind !== 'taco' && Math.hypot(h.x-RU.carlos.x, h.y-RU.carlos.y) < 155) panic = true; }

    // Ondas del claxon
    for(const w of RU.waves){
      c.save(); c.globalAlpha = clamp(w.life*1.6,0,1); c.strokeStyle = '#ffe14d'; c.lineWidth = 5;
      c.beginPath(); c.arc(w.x, w.y, w.r, 0, TAU); c.stroke(); c.restore();
    }

    // Carlos Globo animado
    drawCarlosBalloon(c, RU.carlos.x, RU.carlos.y, { t:RU.t, vx:RU.carlos.vx, panic });

    // Obstáculos
    for(const h of RU.hazards) drawRiseHazard(c, h, RU.t);

    // Escudo Protector
    const sr = RU.shield.megaT > 0 ? 48 : RU.shield.r;
    c.save();
    c.beginPath(); c.arc(RU.shield.x, RU.shield.y, sr, 0, TAU);
    c.fillStyle = RU.shield.megaT > 0 ? 'rgba(141,255,176,0.35)' : 'rgba(122,234,255,0.32)'; c.fill();
    c.lineWidth = 4; c.strokeStyle = RU.shield.megaT > 0 ? '#8dffb0' : '#ffe14d'; c.stroke();
    c.beginPath(); c.arc(RU.shield.x, RU.shield.y, sr*0.55, 0, TAU);
    c.fillStyle = '#fff'; c.fill();
    T('🛡️', RU.shield.x, RU.shield.y+7, {size:20, align:'center'});
    c.restore();

    drawParts(c);
    drawPops();

    // HUD
    bar(c, 16, 14, 260, 22, RU.alt / RU.maxAlt, '#8dffb0', `ALTITUD ${Math.floor(RU.alt)} / ${RU.maxAlt} m`);
    bar(c, 16, 44, 150, 14, 1 - clamp(RU.hornCd/3.2, 0, 1), '#ffe14d');
    T('CLAXON (ESPACIO)', 22, 55, {size:10, stroke:'#000', sw:3});
    T('PUNTOS '+String(Math.floor(G.score)).padStart(5,'0'), W-60, 34, {size:22, align:'right', color:'#ffe14d', stroke:'#000', sw:4});
    if(RU.bannerT > 0){
      T(RU.bannerTxt, W/2, 110, {size:32, align:'center', color:'#ffe14d', stroke:'#2a0a30', sw:7, font:FONT_TITLE, weight:'normal', alpha:clamp(RU.bannerT,0,1)});
    }
  }
};

