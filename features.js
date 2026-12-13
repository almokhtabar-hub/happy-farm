/* ================================================================
   المزاريظة — المزارع v2
   رسم تفصيلي (وش، هدوم، قبعة، تظليل ونور) + دورة مشي ٨ فريمات
   + كاش سبريت: الرسم بيتم مرة واحدة لكل وضع، واللعبة بترسم صورة.
   ================================================================ */
(function () {
  'use strict';

  /* ---------------- ألوان ---------------- */
  const C = {
    out: '#3b2412', out2: 'rgba(59,36,18,.85)',
    skin: '#f7cfa8', skinHi: '#ffe3c4', skinMid: '#e8b184', skinDark: '#c88f61', skinLine: '#a97445',
    hair: '#4a2f1b', hairHi: '#6d4728', hairDark: '#2e1c0e',
    shirt: '#f7f0dd', shirtHi: '#fffdf4', shirtShade: '#d8c9a9', shirtLine: '#b09b78',
    plaid: 'rgba(176,58,48,.5)',
    denim: '#3f6fa8', denimHi: '#5d90c6', denimDark: '#284a74',
    boot: '#6d4623', bootHi: '#8f6034', bootDark: '#42290f',
    straw: '#f0d27e', strawHi: '#ffeeb4', strawMid: '#d9b155', strawDark: '#b1862c', strawLine: '#8a6320',
    band: '#b44a30', bandHi: '#d3634a',
    brass: '#e6b93f', brassDark: '#9a7415',
    scarf: '#c2432f'
  };

  /* ---------------- أدوات رسم على أي كانفس ---------------- */
  function rr(g, x, y, w, h, r, fill, stroke, lw) { rrect(g, x, y, w, h, r, fill, stroke, lw); }
  function el(g, x, y, rx, ry, fill, stroke, lw) { ell(g, x, y, rx, ry, fill, stroke, lw); }
  function gr(g, x0, y0, x1, y1, stops) { return lg(g, x0, y0, x1, y1, stops); }
  function cv(g, pts, fill, stroke, lw) {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i + 2 < pts.length + 1; i += 3) {
      if (i + 2 >= pts.length) break;
      g.bezierCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], pts[i + 2][0], pts[i + 2][1]);
    }
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }
  function ln(g, x1, y1, x2, y2, col, w) {
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  }

  /* ---------------- قطع الجسم ---------------- */
  function boot(g, x, y, flip, lift, dirSide) {
    g.save(); g.translate(x, y - lift);
    if (flip) g.scale(-1, 1);
    // نعل
    rr(g, -4.6, -2.6, 10, 3.1, 1.4, C.bootDark, C.out, .9);
    // جسم الجزمة
    cv(g, [[-4.4, -2.3], [-5.3, -5.8], [-1.7, -6.9], [1.6, -6.9], [4, -6.4], [5.6, -5.4], [4.9, -2.3], [0, -1.9], [-4.4, -2.3]],
      gr(g, -4, -8, 5, -2, [[0, C.bootHi], [.5, C.boot], [1, C.bootDark]]), C.out, .9);
    // كعب
    rr(g, -4.9, -3.4, 2.6, 2.2, .8, C.bootDark, null);
    // لمعة المقدمة
    g.globalAlpha = .4; el(g, 1.4, -5, 2.1, 1, '#ffe9c0'); g.globalAlpha = 1;
    // رباط
    ln(g, -1.4, -5.6, 1.7, -4.6, '#f0dcb0', .8);
    ln(g, -1.6, -4.2, 1.5, -3.3, '#f0dcb0', .8);
    g.restore();
  }

  function leg(g, dx, swing, lift, dark) {
    const base = dark ? C.denimDark : C.denim;
    const top = dark ? C.denim : C.denimHi;
    rr(g, dx - 3.5, -25 + swing * .3, 7, 19 - swing * .3, 2.7,
      gr(g, dx - 3.5, -25, dx + 3.5, -6, [[0, top], [.55, base], [1, C.denimDark]]), C.out, .85);
    // بنسة
    ln(g, dx - .5, -23, dx - .5, -9, 'rgba(255,255,255,.18)', .9);
    // رقعة ركبة
    if (!dark) { g.globalAlpha = .22; rr(g, dx - 2.4, -13, 4.8, 4.2, 1.6, '#ffffff', null); g.globalAlpha = 1; }
  }

  function arm(g, sx, swing, dirSide) {
    g.save(); g.translate(sx, -38.4); g.rotate(swing * .3 + (sx > 0 ? -.12 : .12));
    // كتف
    el(g, 0, .8, 2.7, 2.5, gr(g, -2.6, -1.5, 2.6, 2.5, [[0, C.shirtHi], [1, C.shirtShade]]), C.shirtLine, .8);
    // كم مطوي
    rr(g, -2.2, 0, 4.4, 7.4, 2.1, gr(g, -2.5, 0, 2.5, 7.4, [[0, C.shirtHi], [.6, C.shirt], [1, C.shirtShade]]), C.shirtLine, .85);
    rr(g, -2.4, 5.7, 4.8, 2, .9, C.shirtShade, C.shirtLine, .7);
    // خط الكوع
    ln(g, -1.5, 7.2, 1.5, 7.2, 'rgba(120,100,70,.45)', .8);
    // دراع مكشوف
    rr(g, -1.6, 7.4, 3.2, 4.4, 1.5, gr(g, -1.7, 7.2, 1.7, 11.8, [[0, C.skinHi], [1, C.skinMid]]), C.skinLine, .7);
    // كف
    el(g, .1, 12.5, 2.2, 2.5, gr(g, -1.8, 10.5, 1.8, 15, [[0, C.skinHi], [1, C.skinMid]]), C.skinLine, .75);
    // إبهام
    el(g, -1.7, 12, .8, 1.1, C.skinMid, C.skinLine, .5);
    g.restore();
  }

  /* ---------------- الوش ---------------- */
  function neck(g, cx, cy) {
    rr(g, cx - 2.5, cy + 6, 5, 5.8, 2, gr(g, cx - 2, cy + 6, cx + 2, cy + 12, [[0, C.skinMid], [1, C.skinDark]]), C.skinLine, .7);
    g.globalAlpha = .35; rr(g, cx - 2.6, cy + 8.6, 5.2, 2.4, 1, '#7a4a22', null); g.globalAlpha = 1;
  }

  function headFront(g, cx, cy) {
    neck(g, cx, cy);
    // ودان
    el(g, cx - 8.2, cy + .6, 1.8, 2.7, C.skinMid, C.skinLine, .75);
    el(g, cx + 8.2, cy + .6, 1.8, 2.7, C.skinMid, C.skinLine, .75);
    // وش
    el(g, cx, cy, 8.2, 9.1, gr(g, cx - 7, cy - 8, cx + 7, cy + 9, [[0, C.skinHi], [.5, C.skin], [1, C.skinMid]]), C.skinLine, .95);
    // ضل الفك
    g.globalAlpha = .3; el(g, cx + 2.8, cy + 3.6, 4.6, 5, C.skinDark); g.globalAlpha = 1;
    // شعر تحت القبعة
    cv(g, [[cx - 8, cy - 2.4], [cx - 8.7, cy - 7.2], [cx - 4, cy - 10.2], [cx - 1, cy - 8.6], [cx + 2, cy - 10.6], [cx + 6.5, cy - 8.2], [cx + 8.3, cy - 3], [cx + 8.1, cy - 1.2], [cx + 6.6, cy - 2.7], [cx + 2, cy - 3.5], [cx - 3, cy - 2.7], [cx - 6.4, cy - 3.3], [cx - 8, cy - 2.4]], C.hair, C.hairDark, .7);
    // حواجب
    ln(g, cx - 5.2, cy - 2.8, cx - 1.8, cy - 3.7, C.hair, 1.2);
    ln(g, cx + 1.8, cy - 3.7, cx + 5.2, cy - 2.8, C.hair, 1.2);
    // عينين
    [[-3.4, 1], [3.4, -1]].forEach(function (e) {
      const ex = cx + e[0], ey = cy + .4;
      el(g, ex, ey, 2.2, 2.5, '#fffdf7', C.skinLine, .55);
      el(g, ex + e[1] * .28, ey + .25, 1.2, 1.5, '#2b1a10');
      el(g, ex + e[1] * .6, ey - .6, .45, .55, '#fff');
    });
    // خدود
    g.globalAlpha = .32; el(g, cx - 3.5, cy + 2.8, 2, .8, '#ff9d8a'); el(g, cx + 3.5, cy + 2.8, 2, .8, '#ff9d8a'); g.globalAlpha = 1;
    // مناخير
    ln(g, cx + .2, cy + 1.6, cx + 1.1, cy + 3.4, C.skinDark, .95);
    ln(g, cx + 1.1, cy + 3.4, cx - .7, cy + 3.5, C.skinDark, .95);
    // بق
    g.strokeStyle = '#a04a38'; g.lineWidth = 1.1; g.beginPath(); g.arc(cx, cy + 4.3, 2.7, .35, Math.PI - .35); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = .7; g.beginPath(); g.arc(cx, cy + 4.7, 1.7, .5, Math.PI - .5); g.stroke();
  }

  function headBack(g, cx, cy) {
    neck(g, cx, cy);
    el(g, cx - 8.2, cy + .8, 1.7, 2.6, C.skinMid, C.skinLine, .75);
    el(g, cx + 8.2, cy + .8, 1.7, 2.6, C.skinMid, C.skinLine, .75);
    el(g, cx, cy, 8.2, 9.1, gr(g, cx - 7, cy - 8, cx + 7, cy + 9, [[0, C.hairHi], [.6, C.hair], [1, C.hairDark]]), C.hairDark, .95);
    g.strokeStyle = 'rgba(255,215,160,.2)'; g.lineWidth = .9;
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 2.7, cy - 6.4); g.quadraticCurveTo(cx + i * 3.2, cy, cx + i * 2.3, cy + 7); g.stroke(); }
  }

  function headSide(g, cx, cy) {
    neck(g, cx, cy);
    // وش جانبي (بيتطلّع يمين)
    cv(g, [[cx - 6.6, cy - 4], [cx - 7, cy + 1], [cx - 5.2, cy + 7], [cx - 1, cy + 8.8], [cx + 2.6, cy + 7.8], [cx + 5.6, cy + 5], [cx + 6.9, cy + 1], [cx + 5.2, cy + 1.7], [cx + 4.8, cy - .3], [cx + 3.5, cy - 1], [cx + 2.7, cy - 2.5], [cx - 1.6, cy - 8.6], [cx - 6.2, cy - 6]],
      gr(g, cx - 6, cy - 8, cx + 6, cy + 9, [[0, C.skinHi], [.55, C.skin], [1, C.skinMid]]), C.skinLine, .95);
    // مناخير
    cv(g, [[cx + 5.3, cy + .7], [cx + 7.8, cy + 1.5], [cx + 7.6, cy + 3.3], [cx + 5.5, cy + 3.5], [cx + 5.1, cy + 3.3], [cx + 5.1, cy + 2.5], [cx + 5.3, cy + .7]], C.skinMid, C.skinLine, .75);
    // عين
    el(g, cx + 2.5, cy - .5, 1.8, 2.1, '#fffdf7', C.skinLine, .55);
    el(g, cx + 3.2, cy - .3, 1.05, 1.3, '#2b1a10');
    el(g, cx + 3.5, cy - .9, .4, .48, '#fff');
    ln(g, cx + .7, cy - 3.7, cx + 4.6, cy - 3.3, C.hair, 1.2);
    // بق
    g.strokeStyle = '#a04a38'; g.lineWidth = 1.05; g.beginPath(); g.arc(cx + 4.6, cy + 4.7, 2.2, -.3, 1.5); g.stroke();
    // ودن
    el(g, cx - 1.4, cy + .4, 1.7, 2.4, C.skinMid, C.skinLine, .7);
    // شعر
    cv(g, [[cx - 6.6, cy - 2], [cx - 7.6, cy - 7.2], [cx - 3, cy - 10.6], [cx + .7, cy - 9.8], [cx + 3.1, cy - 9.2], [cx + 2.5, cy - 5.2], [cx - 1.6, cy - 5.6], [cx - 4.5, cy - 4.2], [cx - 6.1, cy - 2.7], [cx - 6.6, cy - 2]], C.hair, C.hairDark, .8);
  }

  function hat(g, cx, cy, side) {
    const br = side ? 12.4 : 12.8;
    // قبة
    cv(g, [[cx - 8.5, cy + .6], [cx - 9.8, cy - 7.6], [cx - 3, cy - 12], [cx, cy - 11.8], [cx + 3.5, cy - 12], [cx + 9.8, cy - 7.6], [cx + 8.5, cy + .6], [cx + 4, cy + 2.3], [cx - 4, cy + 2.3], [cx - 8.5, cy + .6]],
      gr(g, cx - 8, cy - 12.5, cx + 8, cy + 2.5, [[0, C.strawHi], [.42, C.straw], [1, C.strawMid]]), C.strawLine, 1.1);
    // نسيج القش
    g.strokeStyle = 'rgba(140,100,32,.3)'; g.lineWidth = .7;
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 2.9, cy - 10.4); g.quadraticCurveTo(cx + i * 3.5, cy - 5, cx + i * 3, cy + .9); g.stroke(); }
    g.strokeStyle = 'rgba(140,100,32,.22)';
    for (let j = -1; j <= 1; j++) { g.beginPath(); g.moveTo(cx - 8, cy - 6 + j * 2.6); g.quadraticCurveTo(cx, cy - 7.6 + j * 2.6, cx + 8, cy - 6 + j * 2.6); g.stroke(); }
    // شريط
    rr(g, cx - 8.4, cy - 3.3, 16.8, 3.5, 1.4, gr(g, cx - 8, cy - 3.3, cx + 8, cy, [[0, C.bandHi], [1, C.band]]), '#6d2a18', .85);
    // بريم
    el(g, cx, cy + 2.3, br, 3.95, gr(g, cx - 12, cy - 1.5, cx + 12, cy + 6, [[0, C.strawHi], [.45, C.straw], [1, C.strawDark]]), C.strawLine, 1.1);
    // خطوط البريم
    g.strokeStyle = 'rgba(140,100,32,.25)'; g.lineWidth = .6;
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 4.4, cy + 1.4); g.quadraticCurveTo(cx + i * 4.8, cy + 3.4, cx + i * 4.2, cy + 5.2); g.stroke(); }
    g.globalAlpha = .3; el(g, cx, cy + 3.3, br - 1.4, 2.2, '#6b4a12'); g.globalAlpha = 1;
    g.globalAlpha = .45; el(g, cx - 3.6, cy - 8.6, 2.8, 1.2, '#fffbe6'); g.globalAlpha = 1;
  }

  /* ---------------- الجسم ---------------- */
  function torso(g, side) {
    const w = side ? 12.6 : 17;
    rr(g, -w / 2, -39.4, w, 16.4, 5, gr(g, -w / 2, -39.4, w / 2, -23, [[0, C.shirtHi], [.45, C.shirt], [1, C.shirtShade]]), C.shirtLine, .95);
    // كاروهات
    g.strokeStyle = C.plaid; g.lineWidth = 1.05;
    g.beginPath(); g.moveTo(-w / 2 + 1, -34); g.lineTo(w / 2 - 1, -34); g.moveTo(-w / 2 + 1, -28.6); g.lineTo(w / 2 - 1, -28.6); g.stroke();
    g.strokeStyle = 'rgba(176,58,48,.26)';
    g.beginPath(); g.moveTo(-3.4, -39); g.lineTo(-3.4, -23.4); g.moveTo(3.4, -39); g.lineTo(3.4, -23.4); g.stroke();
    // أفرول
    const bw = side ? 11.4 : 13.2;
    rr(g, -bw / 2, -37.6, bw, 12.8, 3, gr(g, -bw / 2, -37.6, bw / 2, -24, [[0, C.denimHi], [.5, C.denim], [1, C.denimDark]]), '#22405f', .95);
    // حمالات
    g.strokeStyle = C.denim; g.lineWidth = 3.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-6.3, -37.2); g.lineTo(-4.5, -39.8); g.moveTo(6.3, -37.2); g.lineTo(4.5, -39.8); g.stroke();
    // جيب وخياطة
    rr(g, -4.2, -34, 8.4, 5.6, 1.7, 'rgba(255,255,255,.12)', 'rgba(255,255,255,.32)', .75);
    ln(g, -6.2, -27.6, 6.2, -27.6, 'rgba(255,255,255,.32)', .8);
    // أزرار
    el(g, -4.7, -37.8, 1.2, 1.2, C.brass, C.brassDark, .6);
    el(g, 4.7, -37.8, 1.2, 1.2, C.brass, C.brassDark, .6);
    // حزام
    rr(g, -7.6, -25.6, 15.2, 3.2, 1.2, gr(g, -7, -25.6, 7, -22.4, [[0, '#96643a'], [1, '#5c3a16']]), '#3a2410', .8);
    rr(g, -2.2, -25.9, 4.4, 3.8, 1, C.brass, C.brassDark, .8);
    // طرحة
    el(g, 0, -39.8, 3.5, 2.2, C.scarf, '#7d2416', .8);
    el(g, 0, -40.8, 2.2, 1.2, '#e0604a');
    // ظل خصر
    g.globalAlpha = .16; rr(g, -w / 2, -26.6, w, 2.8, 1, '#3a2410', null); g.globalAlpha = 1;
  }

  /* ---------------- وضعية المشي ---------------- */
  function pose(i) {
    const p = i / 8 * Math.PI * 2;
    const s = Math.sin(p);
    return {
      legF: s * 3.7, legB: -s * 3.7,
      liftF: Math.max(0, s) * 3.1, liftB: Math.max(0, -s) * 3.1,
      arm: s * .5, armBack: -s * .5,
      bob: Math.abs(Math.sin(p)) * 1.7,
      tilt: Math.sin(p) * .028
    };
  }

  function paint(g, dir, ph, walk) {
    const P = walk ? pose(ph) : { legF: 0, legB: 0, liftF: 0, liftB: 0, arm: 0, armBack: 0, bob: 0, tilt: 0 };
    g.save();
    g.translate(0, -P.bob);
    g.rotate(P.tilt);
    g.lineJoin = 'round';

    if (dir === 'db') {
      // من ورا
      leg(g, -6.4, P.legF, P.liftF, true);
      leg(g, .4, P.legB, P.liftB, false);
      boot(g, -6.4, -4.6, false, P.liftF);
      boot(g, .4, -4.6, true, P.liftB);
      g.globalAlpha = .93; arm(g, -8.9, P.armBack, 'l'); g.globalAlpha = 1;
      torso(g, false);
      arm(g, 8.9, P.arm, 'r');
      headBack(g, 0, -50);
      hat(g, 0, -56.4, false);
    } else if (dir === 'dl' || dir === 'dr') {
      g.save();
      if (dir === 'dl') g.scale(-1, 1);
      // رجل ورا
      g.globalAlpha = .92;
      leg(g, -2.8, -P.legF * .8, P.liftB, true);
      boot(g, -3, -4.6, false, P.liftB);
      g.globalAlpha = 1;
      // رجل قدام
      leg(g, 1.8, P.legF * .8, P.liftF, false);
      boot(g, 2.2, -4.6, false, P.liftF);
      g.globalAlpha = .88; arm(g, -4.6, -P.arm, 'l'); g.globalAlpha = 1;
      torso(g, true);
      arm(g, 6.2, P.arm * 1.2, 'r');
      g.save(); g.translate(2.2, -50); g.scale(.93, 1); g.translate(0, 50);
      headSide(g, .6, -50);
      g.restore();
      hat(g, 2.1, -58, true);
      g.restore();
    } else {
      leg(g, -6.4, P.legF, P.liftF, true);
      leg(g, .4, P.legB, P.liftB, false);
      boot(g, -6.4, -4.6, false, P.liftF);
      boot(g, .4, -4.6, true, P.liftB);
      g.globalAlpha = .93; arm(g, -9.6, P.armBack, 'l'); g.globalAlpha = 1;
      torso(g, false);
      arm(g, 9.6, P.arm, 'r');
      headFront(g, 0, -50);
      hat(g, 0, -58, false);
    }

    // نور من فوق شمال
    g.globalAlpha = .14; g.fillStyle = '#fff8d8';
    g.beginPath(); g.ellipse(-4.6, -34, 3.4, 10, -.22, 0, 7); g.fill();
    g.globalAlpha = 1;
    g.restore();
  }

  /* ---------------- كاش السبريت ---------------- */
  const SPR = {};
  const LW = 108, LH = 128, BX = 54, BY = 116, SS = 2; // مقاس منطقي + نقطة القدم + دقة الرسم
  function sprite(dir, ph, walk) {
    const key = dir + (walk ? 'w' + ph : 'i');
    if (SPR[key]) return SPR[key];
    const c = document.createElement('canvas');
    c.width = LW * SS; c.height = LH * SS;
    const g = c.getContext('2d');
    g.setTransform(SS, 0, 0, SS, 0, 0);
    g.translate(BX, BY);
    try { paint(g, dir, ph, walk); } catch (e) { }
    SPR[key] = c;
    return c;
  }

  function drawFarmerHQ(x, y) {
    const dir = ME.dir || 'df';
    const walk = !!ME.moving;
    let ph = 0;
    if (walk) {
      const cyc = (ME.ph || 0) * 10.5 / (Math.PI * 2);
      ph = ((Math.floor(cyc * 8) % 8) + 8) % 8;
    }
    const c = sprite(dir, ph, walk);
    // ظل
    ctx.save();
    ctx.globalAlpha = .32; ctx.fillStyle = '#0d2a10';
    ctx.beginPath(); ctx.ellipse(x + 1.6, y + 1.4, 12.5, 4.2, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .16; ctx.beginPath(); ctx.ellipse(x + 1.6, y + 1.9, 17, 5.5, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.drawImage(c, x - BX, y - BY, LW, LH);
    ctx.restore();
  }

  window.drawFarmer = drawFarmerHQ;
  window.__farmer = { draw: drawFarmerHQ, sprite: sprite, cacheSize: () => Object.keys(SPR).length };
})();
/* ================================================================
   المزاريظة — توسعة المزرعة
   لوحة الطلبات · حقل الجمع · الصومعة · التاجر · عمال المزرعة
   محطة التربية · محطة الطقس · الأحداث الموسمية
   ملف منفصل: بيشتغل جنب اللعبة الأساسية من غير ما يغيّر فيها حاجة.
   ================================================================ */
(function () {
  'use strict';

  /* ---------------- حالة إضافية (متوافقة مع أي حفظ قديم) ---------------- */
  function ensure() {
    if (!S.silo) S.silo = { lvl: 0 };
    if (!S.field) S.field = { lvl: 0, w: 0, st: 0, gr: 0, ro: 0, t: now() };
    if (!S.orders) S.orders = { list: [], t: 0, done: 0 };
    if (!S.merch) S.merch = { bought: 0 };
    if (!S.workers) S.workers = [];
    if (!S.breed) S.breed = { pairs: 0, born: 0 };
    if (!S.weather) S.weather = { boost: null, got: 0 };
    if (!S.event) S.event = { id: null, pts: 0, claimed: 0, t: 0 };
  }
  ensure();

  const nowMs = () => now();
  const K = 60000;

  /* ---------------- أيقونات الموارد ---------------- */
  const RES = {
    w: { name: 'خشب', rate: .22, col: '#a8703c', col2: '#7d4f24' },
    st: { name: 'حجر', rate: .13, col: '#9aa3a8', col2: '#6d757a' },
    gr: { name: 'حشيش', rate: .30, col: '#7ccf3a', col2: '#4c8f1f' },
    ro: { name: 'ورد', rate: .10, col: '#f078a8', col2: '#b8406e' }
  };
  const RESK = ['w', 'st', 'gr', 'ro'];

  function resIcon(k, size) {
    const s = size || 22, c = RES[k];
    const d = document.createElement('div');
    d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;flex:0 0 ' + s + 'px;border-radius:' + (k === 'ro' ? '50%' : '5px') + ';background:linear-gradient(160deg,' + c.col + ',' + c.col2 + ');box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)';
    if (k === 'w') d.style.borderRadius = '4px';
    if (k === 'st') d.style.borderRadius = '35% 45% 40% 30%';
    return d;
  }
  function resChip(k, n) {
    const d = document.createElement('div');
    d.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-weight:800;font-size:14px;margin:2px 8px 2px 0';
    d.appendChild(resIcon(k, 18));
    const t = document.createElement('span'); t.textContent = RES[k].name + ' ' + Math.floor(n);
    d.appendChild(t);
    return d;
  }

  /* ---------------- حقل الجمع ---------------- */
  const fieldCap = () => 20 + (S.field.lvl || 0) * 12;
  const boostNow = () => (S.weather && S.weather.boost && S.weather.boost.until > nowMs()) ? S.weather.boost : null;
  const fieldMul = () => (1 + (S.field.lvl || 0) * .35) * (boostNow() && boostNow().id === 'wind' ? 1.6 : 1);
  function fieldTick() {
    const f = S.field, cap = fieldCap(), mul = fieldMul();
    const el = Math.max(0, (nowMs() - (f.t || nowMs())) / 1000);
    if (el > 0) RESK.forEach(k => { f[k] = Math.min(cap, (f[k] || 0) + RES[k].rate * mul * el / 60); });
    f.t = nowMs();
    dirty = true;
  }
  function fieldCollect(k) {
    fieldTick();
    const f = S.field, n = Math.floor(f[k] || 0);
    if (!n) { toast('لسه مفيش ' + RES[k].name + ' كفاية'); return; }
    f[k] -= n; dirty = true; snd('coin');
    toast('جمعت ' + n + ' ' + RES[k].name);
    openField();
  }
  function fieldCollectAll() {
    fieldTick();
    const f = S.field, parts = [];
    RESK.forEach(k => { const n = Math.floor(f[k] || 0); if (n) { f[k] -= n; parts.push(n + ' ' + RES[k].name); } });
    if (!parts.length) { toast('حقل الجمع لسه فاضي، استنى شوية'); return; }
    dirty = true; snd('coin'); toast('جمعت ' + parts.join(' · '));
    openField();
  }
  const fieldUpCost = () => ({ coins: 600 + (S.field.lvl || 0) * 700, w: 14 + (S.field.lvl || 0) * 8, st: 8 + (S.field.lvl || 0) * 6, gr: 10 + (S.field.lvl || 0) * 6 });
  function fieldUpgrade() {
    fieldTick();
    const c = fieldUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    for (const k of ['w', 'st', 'gr']) if ((S.field[k] || 0) < c[k]) { toast('محتاج ' + Math.ceil(c[k]) + ' ' + RES[k].name + ' في حقل الجمع'); return; }
    S.coins -= c.coins; ['w', 'st', 'gr'].forEach(k => S.field[k] -= c[k]); S.field.lvl = (S.field.lvl || 0) + 1;
    dirty = true; hud(); confetti(30); toast('حقل الجمع اتطوّر للمستوى ' + (S.field.lvl + 1)); openField();
  }

  function openField() {
    fieldTick();
    const cap = fieldCap(), d = dlg('حقل الجمع', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'بتجمع خشب وحجر وحشيش وورد لوحدها مع الوقت، وبتستخدمها في ترقية المباني.<br><b>المستوى ' + ((S.field.lvl || 0) + 1) + '</b> · سعة كل نوع ' + cap;
    body.appendChild(info);
    RESK.forEach(k => {
      const it = document.createElement('div'); it.className = 'it';
      it.appendChild(resIcon(k, 40));
      const t = document.createElement('div');
      t.innerHTML = '<b>' + RES[k].name + ' ' + Math.floor(S.field[k] || 0) + ' / ' + cap + '</b>' + 'بيزيد ' + (RES[k].rate * fieldMul() * 60).toFixed(1) + ' في الدقيقة';
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اجمع';
      b.onclick = () => fieldCollect(k); it.appendChild(b);
      body.appendChild(it);
    });
    const c = fieldUpCost();
    const foot = document.createElement('div'); foot.className = 'foot';
    const ub = document.createElement('button'); ub.className = 'buy';
    ub.innerHTML = 'طوّر الحقل · ' + fmt(c.coins) + ' عملة + ' + c.w + ' خشب + ' + c.st + ' حجر + ' + c.gr + ' حشيش';
    ub.onclick = fieldUpgrade; foot.appendChild(ub); body.appendChild(foot);
    const ab = document.createElement('button'); ab.className = 'buy alt'; ab.textContent = 'اجمع الكل';
    ab.onclick = fieldCollectAll; foot.appendChild(ab);
  }

  /* ---------------- الصومعة ---------------- */
  const cropsTotal = () => Object.values(S.barn).reduce((a, b) => a + b, 0);
  const siloCap = () => Math.max(200 + (S.silo.lvl || 0) * 100, cropsTotal());
  window.siloFull = () => cropsTotal() >= siloCap();
  const siloUpCost = () => ({ coins: 900 + (S.silo.lvl || 0) * 900, w: 18 + (S.silo.lvl || 0) * 10, st: 12 + (S.silo.lvl || 0) * 8 });
  function siloUpgrade() {
    fieldTick();
    const c = siloUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    if ((S.field.w || 0) < c.w || (S.field.st || 0) < c.st) { toast('محتاج ' + c.w + ' خشب و ' + c.st + ' حجر من حقل الجمع'); return; }
    S.coins -= c.coins; S.field.w -= c.w; S.field.st -= c.st; S.silo.lvl = (S.silo.lvl || 0) + 1;
    dirty = true; hud(); confetti(30); toast('الصومعة بقت تسع ' + siloCap() + ' محصول'); openSilo();
  }
  function openSilo() {
    const cap = siloCap(), tot = cropsTotal();
    const d = dlg('الصومعة', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = '<b>المحاصيل: ' + fmt(tot) + ' / ' + fmt(cap) + '</b>' + (tot >= cap ? 'الصومعة مليانة — بيع شوية محصول عشان تحصد تاني' : 'فاضل ' + fmt(cap - tot) + ' مكان');
    const bar = document.createElement('div'); bar.className = 'prog';
    bar.innerHTML = '<i style="width:' + Math.min(100, tot / cap * 100) + '%"></i>';
    info.appendChild(bar); body.appendChild(info);
    const ids = Object.keys(S.barn).filter(k => S.barn[k] > 0).sort((a, b) => S.barn[b] - S.barn[a]);
    if (!ids.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'الصومعة فاضية — ازرع واحصد'; body.appendChild(e); }
    ids.forEach(id => {
      const it = document.createElement('div'); it.className = 'it';
      const c = cropIcon(CROP[id].kind, 40, 38); c.style.cssText = 'width:40px;height:38px;flex:0 0 40px'; it.appendChild(c);
      const t = document.createElement('div'); t.innerHTML = '<b>' + CROP[id].name + ' × ' + S.barn[id] + '</b>سعر الواحدة ' + CROP[id].sell; it.appendChild(t);
      body.appendChild(it);
    });
    const c = siloUpCost(), foot = document.createElement('div'); foot.className = 'foot';
    const ub = document.createElement('button'); ub.className = 'buy';
    ub.innerHTML = 'طوّر الصومعة · ' + fmt(c.coins) + ' عملة + ' + c.w + ' خشب + ' + c.st + ' حجر';
    ub.onclick = siloUpgrade; foot.appendChild(ub); body.appendChild(foot);
    const sb = document.createElement('button'); sb.className = 'buy alt'; sb.textContent = 'روح المخزن';
    sb.onclick = () => openBarn(0); foot.appendChild(sb);
  }

  /* ---------------- لوحة الطلبات ---------------- */
  const CUST = ['أم خالد', 'عم صابر', 'الحاجة فاطمة', 'أستاذ رجب', 'مدام سعاد', 'الشيف منى', 'عمدة القرية', 'التاجر سليم', 'حاج محروس', 'الست نوال', 'بائع السوق', 'ابن الجيران'];
  const ORDER_MS = 20 * K;

  function producible() {
    const out = [];
    S.builds.forEach(b => {
      const d = BUILDS.find(x => x.id === b.id);
      if (d && d.recipes) d.recipes.forEach(r => Object.keys(r.out).forEach(o => out.push(o)));
      if (b.id === 'apiary') out.push('honey');
    });
    const own = new Set(S.animals.map(a => a.id));
    ANIMALS.forEach(a => { if (own.has(a.id)) out.push(a.prod); });
    return Array.from(new Set(out));
  }
  function makeOrder(i) {
    const crops = CROPS.filter(c => c.lvl <= Math.max(1, S.level)).map(c => c.id);
    const prods = producible();
    const items = {};
    const n = 1 + (i % 2) + (Math.random() < .35 ? 1 : 0);
    for (let k = 0; k < n; k++) {
      const useProd = prods.length && Math.random() < .45;
      const id = useProd ? prods[(Math.random() * prods.length) | 0] : crops[(Math.random() * crops.length) | 0];
      items[id] = (items[id] || 0) + 1 + ((Math.random() * 2) | 0);
    }
    let val = 0;
    for (const id in items) val += items[id] * (CROP[id] ? CROP[id].sell : PRODUCTS[id].sell);
    const coins = Math.round(val * 2.1) + 30 + S.level * 8;
    const chest = {};
    RESK.forEach(k => { if (Math.random() < .6) chest[k] = 4 + ((Math.random() * 8) | 0); });
    return { id: 'o' + nowMs() + '_' + i, cust: CUST[(Math.random() * CUST.length) | 0], items: items, coins: coins, xp: 8 + 4 * n, chest: chest, t: nowMs() };
  }
  function refreshOrders(force) {
    const o = S.orders;
    if (force || !o.list.length || !o.t || nowMs() - o.t > ORDER_MS) {
      o.list = [0, 1, 2].map(makeOrder);
      o.t = nowMs(); dirty = true;
    }
  }
  function orderReady(ord) {
    for (const id in ord.items) if (have(id) < ord.items[id]) return false;
    return true;
  }
  function takeItem(id, q) {
    const a = Math.min(q, S.barn[id] || 0); S.barn[id] = (S.barn[id] || 0) - a; let left = q - a;
    if (left > 0) { S.prod[id] = (S.prod[id] || 0) - left; }
  }
  function deliverOrder(oi) {
    const ord = S.orders.list[oi]; if (!ord || !orderReady(ord)) { toast('لسه مش معاك كل اللي الطلب محتاجه'); return; }
    for (const id in ord.items) takeItem(id, ord.items[id]);
    addCoins(ord.coins); addXp(ord.xp);
    fieldTick();
    const got = [];
    for (const k in ord.chest) { S.field[k] = (S.field[k] || 0) + ord.chest[k]; got.push(ord.chest[k] + ' ' + RES[k].name); }
    S.orders.done = (S.orders.done || 0) + 1;
    S.orders.list[oi] = makeOrder(oi); dirty = true; confetti(35); snd('chime');
    toast('سلّمت طلب ' + ord.cust + ' · +' + fmt(ord.coins) + ' عملة' + (got.length ? ' · صندوق: ' + got.join(' · ') : ''));
    openOrders();
  }
  function openOrders() {
    refreshOrders();
    const d = dlg('لوحة الطلبات', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const left = Math.max(0, ORDER_MS - (nowMs() - S.orders.t));
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'زباين بيطلبوا خلطة من محاصيلك ومنتجاتك. سلّم الطلب تاخد عملات وخبرة وصندوق هدايا.<br>الطلبات بتتغير بعد <b>' + mins(left / 1000) + '</b>';
    body.appendChild(info);
    S.orders.list.forEach((ord, i) => {
      const it = document.createElement('div'); it.className = 'it';
      const box = document.createElement('div');
      box.style.cssText = 'flex:0 0 44px;width:44px;height:44px;border-radius:10px;background:#f6e2b8;display:flex;align-items:center;justify-content:center;font-weight:900;color:#7a4b12';
      box.textContent = (ord.cust.split(' ')[0] || ord.cust).slice(0, 4); box.style.fontSize = '12px'; it.appendChild(box);
      const t = document.createElement('div');
      let lines = '';
      for (const id in ord.items) {
        const ok = have(id) >= ord.items[id];
        lines += '<span style="color:' + (ok ? '#2a6a00' : '#a8321a') + '">' + (CROP[id] ? CROP[id].name : PRODUCTS[id].name) + ' × ' + ord.items[id] + ' (عندك ' + have(id) + ')</span><br>';
      }
      t.innerHTML = '<b>' + ord.cust + ' · ' + fmt(ord.coins) + ' عملة + ' + ord.xp + ' خبرة</b>' + lines;
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy' + (orderReady(ord) ? '' : ' gray'); b.textContent = 'سلّم';
      b.onclick = () => { if (!orderReady(ord)) { toast('ناقصك حاجات من الطلب'); return; } deliverOrder(i); };
      it.appendChild(b); body.appendChild(it);
    });
    const foot = document.createElement('div'); foot.className = 'foot';
    const rb = document.createElement('button'); rb.className = 'buy alt'; rb.textContent = 'بدّل الطلبات (1000 عملة)';
    rb.onclick = () => {
      if (S.coins < 1000) { toast('محتاج 1000 عملة'); return; }
      S.coins -= 1000; refreshOrders(true); hud(); openOrders();
    };
    foot.appendChild(rb); body.appendChild(foot);
  }

  /* ---------------- التاجر ---------------- */
  const MERCH_PERIOD = 45 * K, MERCH_DUR = 15 * K;
  function merchPhase() {
    const el = nowMs() % MERCH_PERIOD;
    return { open: el < MERCH_DUR, left: (el < MERCH_DUR ? MERCH_DUR - el : MERCH_PERIOD - el) };
  }
  function merchStock() {
    const cyc = Math.floor(nowMs() / MERCH_PERIOD);
    const pool = DECOR.slice();
    const out = [];
    for (let i = 0; i < 3 && pool.length; i++) {
      const idx = (cyc * 7 + i * 5 + 3) % pool.length;
      const d = pool.splice(idx, 1)[0];
      const disc = [30, 35, 40][(cyc + i) % 3];
      out.push({ d: d, price: Math.max(10, Math.round(d.cost * (100 - disc) / 100)), disc: disc });
    }
    return out;
  }
  function merchBuy(st) {
    const price = st.price;
    if (S.coins < price) { toast('محتاج ' + fmt(price) + ' عملة'); return; }
    const used = new Set(S.decor.map(a => a.slot));
    if (DSLOTS.findIndex((s, i) => !used.has(i)) < 0) { toast('المزرعة مليانة زينة — شيل حاجة الأول'); return; }
    buyItem('decor', Object.assign({}, st.d, { cost: price }));
    S.merch.bought = (S.merch.bought || 0) + 1; dirty = true;
  }
  function openMerchant() {
    const ph = merchPhase();
    const d = dlg('التاجر', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = ph.open ? 'التاجر وصل! بيبيع ديكور بخصم لفترة محدودة.<br>فاضل <b>' + mins(ph.left / 1000) + '</b> وهو ماشي.' : 'التاجر مش موجود دلوقتي.<br>هيرجع بعد <b>' + mins(ph.left / 1000) + '</b>.';
    body.appendChild(info);
    if (ph.open) merchStock().forEach(st => {
      const it = document.createElement('div'); it.className = 'it';
      const c = iconFor(st.d, 44, 42); c.style.cssText = 'width:44px;height:42px;flex:0 0 44px'; it.appendChild(c);
      const t = document.createElement('div');
      t.innerHTML = '<b>' + st.d.name + '</b>بدل ' + st.d.cost + ' · خصم ' + st.disc + '%<br><b style="color:#2a6a00">' + fmt(st.price) + ' عملة</b>';
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اشتري';
      b.onclick = () => merchBuy(st); it.appendChild(b); body.appendChild(it);
    });
    else {
      const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'استنى التاجر يجي تاني'; body.appendChild(e);
    }
  }

  /* ---------------- عمال المزرعة ---------------- */
  const WORK_TYPES = [
    { id: 'harvest', name: 'عامل حصاد', desc: 'بيحصد المحاصيل اللي خلصت لوحده', cost: 1200, every: 30 },
    { id: 'water', name: 'عامل سقاية', desc: 'بيسقي الزرع اللي محتاج مية', cost: 900, every: 25 },
    { id: 'feed', name: 'عامل تغذية', desc: 'بيعلّف الحيوانات الجعانة لوحده', cost: 1100, every: 20 }
  ];
  function workerOf(id) { return S.workers.find(w => w.id === id); }
  function hireCost(id) { const w = workerOf(id); const base = WORK_TYPES.find(t => t.id === id).cost; return w ? Math.round(base * 1.8 * Math.pow(1.6, w.lvl)) : base; }
  function hireWorker(id) {
    const t = WORK_TYPES.find(x => x.id === id), c = hireCost(id);
    if (S.coins < c) { toast('محتاج ' + fmt(c) + ' عملة'); return; }
    S.coins -= c;
    const w = workerOf(id);
    if (w) { w.lvl++; toast(t.name + ' بقى المستوى ' + (w.lvl + 1)); }
    else { S.workers.push({ id: id, lvl: 1, t: nowMs() }); toast('وظّفت ' + t.name); }
    dirty = true; hud(); confetti(25); openWorkers();
  }
  function workerTick() {
    S.workers.forEach(w => {
      const def = WORK_TYPES.find(t => t.id === w.id);
      const every = def.every * 1000 / (1 + (w.lvl - 1) * .35);
      if (nowMs() - (w.t || 0) < every) return;
      w.t = nowMs();
      if (w.id === 'harvest') {
        let n = 0;
        S.plots.forEach((p, i) => { if (p.open && p.crop && pStage(p) === 3 && !(window.siloFull && siloFull())) { harvestAt(i, true); n++; } });
        if (n) { toast('العامل حصد ' + n + ' محصول'); }
      } else if (w.id === 'water') {
        let n = 0;
        S.plots.forEach(p => { if (p.crop && !p.wet && pStage(p) < 3) { p.wet = 1; n++; } });
        if (n) { dirty = true; }
      } else if (w.id === 'feed') {
        let n = 0;
        S.animals.forEach((a, k) => { if (!a.fed) { feedAnimal(k, true); n++; } });
        if (n) { toast('العامل علّف ' + n + ' حيوان'); }
      }
      dirty = true; hud();
    });
  }
  function openWorkers() {
    const d = dlg('عمال المزرعة', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.textContent = 'العامل بيشتغل لوحده على طول، وكل مستوى بيخليه أسرع.';
    body.appendChild(info);
    WORK_TYPES.forEach(t => {
      const w = workerOf(t.id), it = document.createElement('div'); it.className = 'it';
      const box = document.createElement('div');
      box.style.cssText = 'flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#e8d7a8;display:flex;align-items:center;justify-content:center;font-size:22px';
      box.textContent = '👨‍🌾'; it.appendChild(box);
      const tx = document.createElement('div');
      tx.innerHTML = '<b>' + t.name + (w ? ' · مستوى ' + (w.lvl + 1) : '') + '</b>' + t.desc + '<br>' + (w ? 'بيشتغل كل ' + Math.round(t.every / (1 + (w.lvl - 1) * .35)) + ' ث' : 'لسه متوظفش');
      it.appendChild(tx);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = (w ? 'طوّر · ' : 'وظّف · ') + fmt(hireCost(t.id));
      b.onclick = () => hireWorker(t.id); it.appendChild(b);
      body.appendChild(it);
    });
  }

  /* ---------------- محطة التربية ---------------- */
  function adultOf(a) { return (a.fedCount || 0) >= 3; }
  function breedCost() { return 500 + (S.breed.pairs || 0) * 400; }
  function breed(a, b) {
    if (S.coins < breedCost()) { toast('محتاج ' + fmt(breedCost()) + ' عملة'); return; }
    const ma = S.animals[a], mb = S.animals[b];
    if (!ma || !mb || ma.id !== mb.id) { toast('اختار اتنين من نفس النوع'); return; }
    if (!adultOf(ma) || !adultOf(mb)) { toast('لازم الاتنين يكونوا بالغين (كل واحد ياكل ٣ مرات على الأقل)'); return; }
    if (freeSlot() < 0) { toast('الحظيرة مليانة — محتاج مكان فاضي'); return; }
    S.coins -= breedCost(); S.breed.pairs = (S.breed.pairs || 0) + 1;
    const tier = Math.min(3, Math.max(ma.tier || 1, mb.tier || 1) + (Math.random() < .5 ? 1 : 0));
    S.animals.push({ id: ma.id, slot: freeSlot(), last: nowMs(), tier: tier, born: nowMs(), fedCount: 0 });
    S.breed.born = (S.breed.born || 0) + 1;
    dirty = true; hud(); confetti(40); snd('chime');
    toast('اتولد بيبي ' + ANIMALS.find(x => x.id === ma.id).name + ' بسلالة درجة ' + tier);
    layoutAnimals(); openBreed();
  }
  function openBreed() {
    const d = dlg('محطة التربية', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'الحيوان اللي ياكل ٣ مرات بيبقى بالغ. جوّز اتنين بالغين من نفس النوع عشان يطلعوا بيبي بسلالة أعلى، والسلالة الأعلى بتدي منتج أكتر مع كل أكلة.';
    body.appendChild(info);
    const list = S.animals.map((a, i) => ({ a: a, i: i }));
    if (list.length < 2) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'محتاج حيوانين على الأقل'; body.appendChild(e); return; }
    let sel = [];
    list.forEach(o => {
      const an = ANIMALS.find(x => x.id === o.a.id), it = document.createElement('div'); it.className = 'it';
      const c = iconFor({ icon: an.icon, imgkey: 'a_' + an.id }, 40, 38); c.style.cssText = 'width:40px;height:38px;flex:0 0 40px'; it.appendChild(c);
      const t = document.createElement('div');
      t.innerHTML = '<b>' + an.name + ' · سلالة ' + (o.a.tier || 1) + '</b>' + (adultOf(o.a) ? 'بالغ · بيدي ' + (o.a.tier || 1) + ' منتج' : 'لسه صغير · أكل ' + (o.a.fedCount || 0) + ' من 3');
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اختار';
      b.onclick = () => {
        const k = sel.indexOf(o.i);
        if (k >= 0) { sel.splice(k, 1); b.className = 'buy'; b.textContent = 'اختار'; }
        else { if (sel.length >= 2) { toast('اختارت اتنين خلاص'); return; } sel.push(o.i); b.className = 'buy alt'; b.textContent = 'مختار'; }
      };
      it.appendChild(b); body.appendChild(it);
    });
    const foot = document.createElement('div'); foot.className = 'foot';
    const bb = document.createElement('button'); bb.className = 'buy';
    bb.textContent = 'جوّز · ' + fmt(breedCost()) + ' عملة';
    bb.onclick = () => { if (sel.length !== 2) { toast('اختار حيوانين'); return; } breed(sel[0], sel[1]); };
    foot.appendChild(bb); body.appendChild(foot);
  }

  /* ---------------- محطة الطقس ---------------- */
  const BOOSTS = [
    { id: 'rain', name: 'مطر غزير', desc: 'الزرع اللي في الأرض بينضج أسرع ٤٠٪ على طول', mins: 10 },
    { id: 'sun', name: 'شمس دافية', desc: 'كل حيوان بيدي منتج زيادة مع كل أكلة لمدة ١٠ دقايق', mins: 10 },
    { id: 'wind', name: 'هوا شمال', desc: 'حقل الجمع بيجمع أسرع مرة ونص لمدة ١٠ دقايق', mins: 10 }
  ];
  function boostActive() { return S.weather.boost && S.weather.boost.until > nowMs() ? S.weather.boost : null; }
  function openWeather() {
    const b = boostActive();
    const d = dlg('محطة الطقس', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = b ? 'التعزيز الشغال دلوقتي: <b>' + b.name + '</b><br>فاضل ' + mins((b.until - nowMs()) / 1000) : 'التعزيزات بتتكسب من الطلبات والأحداث، مش بتتشرى. خلّص طلبات عشان تجيلك.';
    body.appendChild(info);
    const it = document.createElement('div'); it.className = 'it';
    const tx = document.createElement('div');
    tx.innerHTML = '<b>تعزيزات متاحة: ' + (S.weather.got || 0) + '</b>' + (S.weather.got > 0 ? 'دوس شغّل عشان تستخدم واحد' : 'خلّص طلبات من لوحة الطلبات عشان تكسب تعزيز');
    it.appendChild(tx);
    if (S.weather.got > 0) {
      const btn = document.createElement('button'); btn.className = 'buy'; btn.textContent = 'شغّل تعزيز';
      btn.onclick = () => {
        const pick = BOOSTS[(Math.random() * BOOSTS.length) | 0];
        S.weather.got--; S.weather.boost = { id: pick.id, name: pick.name, until: nowMs() + pick.mins * K };
        if (pick.id === 'rain') S.plots.forEach(pl => { if (pl.crop && pStage(pl) < 3) { const el = nowMs() - pl.t; pl.t = nowMs() - el * 1.4; } });
        dirty = true; hud(); snd('chime'); toast(pick.name + ' شغال · ' + pick.desc);
        openWeather();
      };
      it.appendChild(btn);
    }
    body.appendChild(it);
  }

  /* ---------------- الأحداث الموسمية ---------------- */
  const EVENTS = [
    { id: 'harvest-fest', name: 'مهرجان الحصاد', goal: 40, what: 'احصد 40 محصول', reward: { coins: 2500, res: { w: 25, st: 15, gr: 20 }, boost: 2 } },
    { id: 'spring', name: 'موسم الربيع', goal: 25, what: 'ازرع 25 نبتة', reward: { coins: 2000, res: { ro: 18, gr: 20 }, boost: 2 } },
    { id: 'market-day', name: 'يوم السوق', goal: 15, what: 'سلّم 15 طلب', reward: { coins: 3500, res: { w: 30, st: 20 }, boost: 3 } }
  ];
  function evNow() {
    const e = S.event;
    if (!e.id) {
      const ev = EVENTS[(Math.floor(nowMs() / (24 * 60 * K)) + 1) % EVENTS.length];
      e.id = ev.id; e.pts = 0; e.claimed = 0; e.t = nowMs(); dirty = true;
    }
    return EVENTS.find(x => x.id === S.event.id) || EVENTS[0];
  }
  function evAdd(n) { evNow(); S.event.pts = (S.event.pts || 0) + n; dirty = true; }
  function openEvent() {
    const ev = evNow(), e = S.event, done = e.pts >= ev.goal;
    const d = dlg('الأحداث الموسمية', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = '<b>' + ev.name + '</b>' + ev.what + '<br>' + fmt(e.pts) + ' / ' + fmt(ev.goal);
    const bar = document.createElement('div'); bar.className = 'prog';
    bar.innerHTML = '<i style="width:' + Math.min(100, e.pts / ev.goal * 100) + '%"></i>';
    info.appendChild(bar); body.appendChild(info);
    const it = document.createElement('div'); it.className = 'it';
    const tx = document.createElement('div');
    tx.innerHTML = '<b>المكافأة</b>' + fmt(ev.reward.coins) + ' عملة + هدايا موارد + ' + ev.reward.boost + ' تعزيز طقس';
    it.appendChild(tx);
    const b = document.createElement('button'); b.className = 'buy' + (done && !e.claimed ? '' : ' gray');
    b.textContent = e.claimed ? 'تم' : (done ? 'استلم' : 'لسه');
    b.onclick = () => {
      if (!done || e.claimed) return;
      e.claimed = 1; addCoins(ev.reward.coins); fieldTick();
      for (const k in ev.reward.res) S.field[k] = (S.field[k] || 0) + ev.reward.res[k];
      S.weather.got = (S.weather.got || 0) + ev.reward.boost;
      dirty = true; hud(); confetti(50); toast('استلمت مكافأة ' + ev.name); openEvent();
    };
    it.appendChild(b); body.appendChild(it);
  }

  /* ---------------- المركز ---------------- */
  const GLYPH = {
    orders: '<path d="M6 4h12v16H6z" fill="none" stroke="#7a4b12" stroke-width="1.8"/><path d="M9 9h6M9 13h6M9 17h4" stroke="#7a4b12" stroke-width="1.6" stroke-linecap="round"/>',
    field: '<path d="M12 20v-7" stroke="#3d7a1a" stroke-width="2" stroke-linecap="round"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" fill="#6fbf2e" stroke="#3d7a1a" stroke-width="1.4"/>',
    silo: '<path d="M7 9c0-2 2.2-3 5-3s5 1 5 3v9c0 2-2.2 3-5 3s-5-1-5-3z" fill="#e9d7a8" stroke="#7a4b12" stroke-width="1.8"/><path d="M7 12c0 2 2.2 3 5 3s5-1 5-3M7 16c0 2 2.2 3 5 3s5-1 5-3" fill="none" stroke="#7a4b12" stroke-width="1.4"/>',
    merchant: '<path d="M4 8h16l-2 10H6z" fill="none" stroke="#7a4b12" stroke-width="1.8"/><circle cx="9" cy="20" r="1.4" fill="#7a4b12"/><circle cx="16" cy="20" r="1.4" fill="#7a4b12"/><path d="M4 8l2-4h12l2 4" fill="none" stroke="#7a4b12" stroke-width="1.6"/>',
    workers: '<circle cx="12" cy="8" r="3.4" fill="none" stroke="#7a4b12" stroke-width="1.8"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6" fill="none" stroke="#7a4b12" stroke-width="1.8" stroke-linecap="round"/>',
    breed: '<path d="M12 20s-6-3.6-6-8a3.4 3.4 0 016-2.1A3.4 3.4 0 0118 12c0 4.4-6 8-6 8z" fill="none" stroke="#b8406e" stroke-width="1.8"/>',
    weather: '<circle cx="12" cy="12" r="4" fill="#f0b429" stroke="#a8761a" stroke-width="1.4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.5 1.5M16.5 16.5L18 18M18 6l-1.5 1.5M7.5 16.5L6 18" stroke="#a8761a" stroke-width="1.6" stroke-linecap="round"/>',
    events: '<path d="M6 20V5" stroke="#7a4b12" stroke-width="2" stroke-linecap="round"/><path d="M6 6h11l-2 3.5L17 13H6z" fill="#e05a4a" stroke="#7a4b12" stroke-width="1.5"/>'
  };
  function row(host, glyph, title, sub, badge, fn) {
    const it = document.createElement('div');
    it.className = 'it';
    it.style.cssText = 'cursor:pointer;align-items:center;gap:9px;padding:8px';
    const box = document.createElement('div');
    box.style.cssText = 'flex:0 0 34px;width:34px;height:34px;border-radius:9px;background:linear-gradient(#fff8dd,#f0dfae);border:2px solid #d3b278;display:flex;align-items:center;justify-content:center';
    box.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20">' + (GLYPH[glyph] || GLYPH.orders) + '</svg>';
    it.appendChild(box);
    const t = document.createElement('div');
    t.style.cssText = 'flex:1;min-width:0;line-height:1.35';
    t.innerHTML = '<b style="font-size:15px">' + title + '</b><br><span style="font-size:12.5px;color:#6b4a22">' + sub + '</span>';
    it.appendChild(t);
    if (badge) {
      const b = document.createElement('span');
      b.style.cssText = 'flex:0 0 auto;background:#c0392b;color:#fff;font-weight:900;font-size:11px;padding:3px 7px;border-radius:9px';
      b.textContent = badge; it.appendChild(b);
    }
    const ar = document.createElement('div');
    ar.style.cssText = 'flex:0 0 12px;color:#9a7a4a;font-weight:900;font-size:16px';
    ar.textContent = '‹'; it.appendChild(ar);
    it.onclick = fn; host.appendChild(it);
  }
  function openHub() {
    fieldTick(); refreshOrders(); evNow();
    const d = dlg('مباني المزرعة', walletHtml() + '<div class="body list" id="hubBody"></div>');
    const body = d.querySelector('#hubBody');
    const ready = S.orders.list.filter(orderReady).length;
    const head = document.createElement('div');
    head.className = 'msg';
    head.style.cssText = 'font-size:13px;padding:6px 4px 8px';
    const bits = [];
    if (ready) bits.push(ready + ' طلب جاهز للتسليم');
    if (merchPhase().open) bits.push('التاجر واقف');
    if (boostActive()) bits.push('تعزيز شغال');
    head.textContent = bits.length ? bits.join(' · ') : 'اختار اللي تحبه من مباني المزرعة';
    body.appendChild(head);
    row(body, 'orders', 'لوحة الطلبات', 'زباين عايزين خلطات · ' + S.orders.list.length + ' طلب', ready ? ready + ' جاهز' : '', openOrders);
    row(body, 'field', 'حقل الجمع', 'خشب وحجر وحشيش وورد', '', openField);
    row(body, 'silo', 'الصومعة', 'محاصيل ' + fmt(cropsTotal()) + ' / ' + fmt(siloCap()), window.siloFull() ? 'مليانة' : '', openSilo);
    row(body, 'merchant', 'التاجر', merchPhase().open ? 'واقف دلوقتي · ديكور بخصم' : 'بيوصل كل شوية · ديكور بخصم', merchPhase().open ? 'وصل' : '', openMerchant);
    row(body, 'workers', 'عمال المزرعة', S.workers.length ? S.workers.length + ' عامل شغال' : 'وظّف عامل يشتغل لوحده', '', openWorkers);
    row(body, 'breed', 'محطة التربية', 'جوّز حيواناتك · سلالات', '', openBreed);
    row(body, 'weather', 'محطة الطقس', boostActive() ? 'تعزيز شغال دلوقتي' : 'تعزيزات بتتكسب مش بتتشرى', boostActive() ? 'شغال' : '', openWeather);
    row(body, 'events', 'الأحداث الموسمية', evNow().name, '', openEvent);
  }
  window.openFarmHub = openHub;

  /* ---------------- أداء: تعديل تلقائي لدقة الرسم على الأجهزة البطيئة ---------------- */
  (function perfGuard() {
    let frames = 0, total = 0, done = false, last = 0;
    function tick(ts) {
      if (done) return;
      if (last) { total += ts - last; frames++; }
      last = ts;
      if (frames >= 120) {
        done = true;
        const avg = total / frames;
        if (avg > 26 && typeof DPR !== 'undefined' && DPR > 1.4) {
          try {
            DPR = 1.35;
            const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
            cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
            const cf = document.querySelector('#conf');
            if (cf) { cf.width = cv.width; cf.height = cv.height; }
            clampCam();
            window.__perf = { avg: Math.round(avg), dpr: DPR };
          } catch (e) { }
        } else window.__perf = { avg: Math.round(avg), dpr: (typeof DPR !== 'undefined' ? DPR : null) };
        return;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------- زر في شريط الأدوات ---------------- */
  function addButton() {
    const tools = document.querySelector('#zoomrow'); if (!tools) return;
    if (document.getElementById('tbFarm')) return;
    const b = document.createElement('div');
    b.className = 'zb'; b.id = 'tbFarm'; b.title = 'مباني المزرعة';
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9l8-5 8 5v10H4z" fill="none" stroke="#fff4d0" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 19v-6h6v6" fill="none" stroke="#fff4d0" stroke-width="1.8"/></svg><em id="farmBadge" style="display:none">!</em>';
    b.onclick = openHub;
    tools.appendChild(b);
    refreshBadge();
  }
  function refreshBadge() {
    const el = document.getElementById('farmBadge'); if (!el) return;
    let n = 0;
    try {
      refreshOrders();
      n += S.orders.list.filter(orderReady).length;
      if (merchPhase().open) n++;
      const f = S.field;
      if (RESK.some(k => (f[k] || 0) >= fieldCap() * .9)) n++;
    } catch (e) { }
    el.style.display = n ? 'block' : 'none';
  }

  /* ---------------- التكامل مع اللعبة ---------------- */
  // عدّاد التغذية والبالغين + مضاعف المنتج حسب السلالة
  const _feed = feedAnimal;
  if (typeof _feed === 'function') {
    window.feedAnimal = function (k, quiet) {
      const a = S.animals[k];
      const before = a ? (a.fedCount || 0) : 0;
      const r = _feed(k, quiet);
      if (r && S.animals[k] && (S.animals[k].fedCount || 0) === before) { S.animals[k].fedCount = before + 1; dirty = true; }
      return r;
    };
  }
  const _ac = animalCollect;
  if (typeof _ac === 'function') {
    window.animalCollect = function (k, quiet) {
      const a = S.animals[k], d = a && ANIMALS.find(x => x.id === a.id);
      if (!a || !d || !animalReady(a)) return false;
      const tier = Math.min(3, a.tier || 1);
      const sun = boostNow() && boostNow().id === 'sun';
      const ok = _ac(k, quiet);
      const extra = (tier - 1) + (sun ? 1 : 0);
      if (ok && extra > 0) { S.prod[d.prod] = (S.prod[d.prod] || 0) + extra; dirty = true; hud(); }
      return ok;
    };
  }

  // تشغيل دوري: حقل الجمع + العمال + تحديث الشارة
  setInterval(() => {
    try {
      fieldTick(); workerTick(); refreshBadge();
      if (S.orders && S.orders.t && nowMs() - S.orders.t > ORDER_MS) refreshOrders();
      dirty = true;
    } catch (e) { }
  }, 5000);

  // أول ما الصفحة تحمّل
  const boot = () => { ensure(); addButton(); fieldTick(); refreshOrders(); evNow(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 800);
  setTimeout(boot, 2500);

  window.__farm = { openHub: openHub, orders: () => S.orders, field: () => S.field, siloCap: siloCap, cropsTotal: cropsTotal, merchPhase: merchPhase, ensure: ensure };
})();
