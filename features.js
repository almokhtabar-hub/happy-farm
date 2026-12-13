/* ================================================================
   المزاريظة — المزارع (رسم عالي التفاصيل + دورة مشي حقيقية)
   بيستبدل رسم الشخصية القديم بواحد فيه وش وهدوم وتظليل ونور،
   و٤ اتجاهات، ومشي بـ frames (قدمين وأيدين بيتحركوا مع بعض).
   ================================================================ */
(function () {
  'use strict';

  const C = {
    skin: '#f4caa4', skinMid: '#e7b389', skinDark: '#c98f63', skinLine: '#a06a42',
    hair: '#4a2f1b', hairLite: '#6b4526',
    shirt: '#f6efdd', shirtShade: '#d9cdb2', shirtLine: '#b9a98a',
    plaid: 'rgba(178,58,48,.55)',
    denim: '#3d6ea8', denimDark: '#2a4f7c', denimLite: '#5b8dc4',
    boot: '#6a4423', bootDark: '#472c14', bootLite: '#8a5c31',
    straw: '#efd07a', strawMid: '#dcb356', strawDark: '#b98c31', strawLine: '#8a6320',
    band: '#a3452e', brass: '#d9a83a'
  };

  function rr(x, y, w, h, r, fill, stroke, lw) { rrect(ctx, x, y, w, h, r, fill, stroke, lw); }
  function el(x, y, rx, ry, fill, stroke, lw) { ell(ctx, x, y, rx, ry, fill, stroke, lw); }
  function gr(x0, y0, x1, y1, stops) { return lg(ctx, x0, y0, x1, y1, stops); }
  function path(pts, fill, stroke, lw) { poly(ctx, pts, fill, stroke, lw); }
  function curve(pts, fill, stroke, lw) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i + 2 < pts.length; i += 3) ctx.bezierCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], pts[i + 2][0], pts[i + 2][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }

  /* ---------------- أجزاء الجسم ---------------- */

  function boot(x, y, flip, lift) {
    ctx.save(); ctx.translate(x, y - lift);
    if (flip) ctx.scale(-1, 1);
    // نعل
    rr(-4.4, -2.4, 9.4, 2.9, 1.3, C.bootDark, '#2c1a08', .7);
    // جسم الجزمة
    curve([[-4.2, -2.2], [-5, -5.6], [-1.6, -6.4], [1.4, -6.4], [3.6, -6], [5.2, -5.2], [4.6, -2.2], [0, -1.8], [-4.2, -2.2]], gr(-4, -7, 5, -2, [[0, C.bootLite], [.55, C.boot], [1, C.bootDark]]), '#3a220e', .8);
    // لمعة
    ctx.globalAlpha = .35; el(0.4, -4.6, 2.2, 1, '#ffe9c0'); ctx.globalAlpha = 1;
    // رباط
    ctx.strokeStyle = '#e8d3a8'; ctx.lineWidth = .7; ctx.beginPath();
    ctx.moveTo(-1.2, -5.2); ctx.lineTo(1.6, -4.2); ctx.moveTo(-1.4, -3.9); ctx.lineTo(1.4, -3.1); ctx.stroke();
    ctx.restore();
  }

  function leg(dx, swing, lift, dark) {
    const g = gr(dx - 3.4, -24, dx + 3.4, -6, [[0, dark ? C.denimDark : C.denimLite], [.6, C.denim], [1, C.denimDark]]);
    rr(dx - 3.4, -24 + swing * .25, 6.8, 18 - swing * .25, 2.6, g, '#22405f', .8);
    // بنسة الكوعة
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(dx - .4, -22); ctx.lineTo(dx - .4, -9); ctx.stroke();
  }

  function arm(sx, swing, sleeveLen, skinVisible) {
    ctx.save(); ctx.translate(sx, -37.6); ctx.rotate(swing * .42);
    // كتف
    el(0, .6, 2.9, 2.6, gr(-2.4, -1, 2.4, 2, [[0, C.shirt], [1, C.shirtShade]]), C.shirtLine, .7);
    // كم القميص (مطوي)
    rr(-2.35, 0, 4.7, sleeveLen, 2.2, gr(-2.3, 0, 2.3, sleeveLen, [[0, '#fffaf0'], [.6, C.shirt], [1, C.shirtShade]]), C.shirtLine, .8);
    rr(-2.45, sleeveLen - 1.5, 4.9, 1.9, .9, C.shirtShade, C.shirtLine, .6);
    // دراع مكشوف
    rr(-1.75, sleeveLen + .2, 3.5, 4.6, 1.6, gr(-1.6, sleeveLen, 1.6, sleeveLen + 5, [[0, C.skin], [1, C.skinMid]]), C.skinLine, .6);
    // كف
    el(0, sleeveLen + 5.6, 2.4, 2.7, gr(-1.8, sleeveLen + 3, 1.8, sleeveLen + 8, [[0, '#ffdcbb'], [1, C.skinMid]]), C.skinLine, .7);
    if (skinVisible) { ctx.globalAlpha = .35; el(-.7, sleeveLen + 5.2, 1.1, 1.5, C.skinDark); ctx.globalAlpha = 1; }
    ctx.restore();
  }

  /* ---------------- الوش ---------------- */
  function headFront(cx, cy) {
    // رقبة
    rr(cx - 2.4, cy + 6.4, 4.8, 5.4, 2, gr(cx - 2, cy + 6, cx + 2, cy + 12, [[0, C.skinMid], [1, C.skinDark]]), C.skinLine, .7);
    // ودان
    el(cx - 8.1, cy + .4, 1.7, 2.6, C.skinMid, C.skinLine, .7);
    el(cx + 8.1, cy + .4, 1.7, 2.6, C.skinMid, C.skinLine, .7);
    // وش
    el(cx, cy, 8.1, 9, gr(cx - 7, cy - 8, cx + 7, cy + 9, [[0, '#ffdcbb'], [.55, C.skin], [1, C.skinMid]]), C.skinLine, .9);
    // ضل الفك
    ctx.globalAlpha = .28; el(cx + 2.6, cy + 3.4, 4.6, 5.2, C.skinDark); ctx.globalAlpha = 1;
    // شعر تحت القبعة
    curve([[cx - 8, cy - 2.4], [cx - 8.6, cy - 7], [cx - 4, cy - 10], [cx - 1, cy - 8.4], [cx + 2, cy - 10.4], [cx + 6.4, cy - 8], [cx + 8.2, cy - 3], [cx + 8, cy - 1.2], [cx + 6.6, cy - 2.6], [cx + 2, cy - 3.4], [cx - 3, cy - 2.6], [cx - 6.4, cy - 3.2], [cx - 8, cy - 2.4]], C.hair, '#2e1c0e', .6);
    // حواجب
    ctx.strokeStyle = C.hair; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 5, cy - 2.6); ctx.lineTo(cx - 1.8, cy - 3.4); ctx.moveTo(cx + 1.8, cy - 3.4); ctx.lineTo(cx + 5, cy - 2.6); ctx.stroke();
    // عينين
    [[-3.3, 1], [3.3, -1]].forEach(function (e) {
      const ex = cx + e[0], ey = cy + .3;
      el(ex, ey, 2.1, 2.4, '#fffdf6', C.skinLine, .5);
      el(ex + e[1] * .25, ey + .2, 1.15, 1.4, '#2b1a10');
      el(ex + e[1] * .55, ey - .5, .42, .5, '#fff');
    });
    // نور تحت العين
    ctx.globalAlpha = .3; el(cx - 3.3, cy + 2.6, 1.9, .7, '#ff9d8a'); el(cx + 3.3, cy + 2.6, 1.9, .7, '#ff9d8a'); ctx.globalAlpha = 1;
    // مناخير
    ctx.strokeStyle = C.skinDark; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(cx + .2, cy + 1.4); ctx.lineTo(cx + 1, cy + 3.2); ctx.lineTo(cx - .6, cy + 3.4); ctx.stroke();
    // بق
    ctx.strokeStyle = '#a04a38'; ctx.lineWidth = 1.05; ctx.beginPath(); ctx.arc(cx, cy + 4.2, 2.6, .35, Math.PI - .35); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.arc(cx, cy + 4.6, 1.6, .5, Math.PI - .5); ctx.stroke();
  }

  function headBack(cx, cy) {
    rr(cx - 2.4, cy + 6.4, 4.8, 5.4, 2, gr(cx - 2, cy + 6, cx + 2, cy + 12, [[0, C.skinMid], [1, C.skinDark]]), C.skinLine, .7);
    el(cx - 8.1, cy + .6, 1.6, 2.5, C.skinMid, C.skinLine, .7);
    el(cx + 8.1, cy + .6, 1.6, 2.5, C.skinMid, C.skinLine, .7);
    el(cx, cy, 8.1, 9, gr(cx - 7, cy - 8, cx + 7, cy + 9, [[0, C.hairLite], [1, C.hair]]), '#2e1c0e', .9);
    // خطوط الشعر
    ctx.strokeStyle = 'rgba(255,220,170,.22)'; ctx.lineWidth = .8;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 2.6, cy - 6); ctx.quadraticCurveTo(cx + i * 3.1, cy, cx + i * 2.2, cy + 6.6); ctx.stroke(); }
    // رقبة من ورا
    ctx.globalAlpha = .3; el(cx, cy + 8, 4, 2.4, '#3a2414'); ctx.globalAlpha = 1;
  }

  function hatFront(cx, cy) {
    // قبة القبعة
    curve([[cx - 8.4, cy + .4], [cx - 9.6, cy - 7.5], [cx - 3, cy - 11.6], [cx, cy - 11.4], [cx + 3.4, cy - 11.6], [cx + 9.6, cy - 7.5], [cx + 8.4, cy + .4], [cx + 4, cy + 2], [cx - 4, cy + 2], [cx - 8.4, cy + .4]], gr(cx - 8, cy - 12, cx + 8, cy + 2, [[0, '#ffe9a8'], [.45, C.straw], [1, C.strawMid]]), C.strawLine, 1);
    // خطوط القش
    ctx.strokeStyle = 'rgba(140,100,32,.35)'; ctx.lineWidth = .6;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 2.8, cy - 10); ctx.quadraticCurveTo(cx + i * 3.4, cy - 5, cx + i * 2.9, cy + .8); ctx.stroke(); }
    // شريط
    rr(cx - 8.3, cy - 3.2, 16.6, 3.4, 1.4, gr(cx - 8, cy - 3, cx + 8, cy, [[0, '#c25a3c'], [1, C.band]]), '#6d2a18', .8);
    // بريم القبعة
    el(cx, cy + 2.2, 12.6, 3.9, gr(cx - 13, cy - 2, cx + 13, cy + 5, [[0, '#ffeeb0'], [.5, C.straw], [1, C.strawDark]]), C.strawLine, 1);
    // حافة مظللة تحت البريم
    ctx.globalAlpha = .32; el(cx, cy + 3.1, 11.4, 2.4, '#6b4a12'); ctx.globalAlpha = 1;
    // لمعة
    ctx.globalAlpha = .4; el(cx - 3.4, cy - 8.4, 2.6, 1.1, '#fffbe0'); ctx.globalAlpha = 1;
  }

  /* ---------------- الجسم الكامل ---------------- */
  function bodyFront(walk, ph) {
    const s = walk ? Math.sin(ph) : 0;
    const sw = s * 3.6;
    // رجلين
    leg(-6.4, sw, Math.max(0, s) * 2.4, true);
    leg(0.4, -sw, Math.max(0, -s) * 2.4, false);
    boot(-6.4 + sw * .18, -4.6, false, Math.max(0, s) * 2.4);
    boot(0.4 - sw * .18, -4.6, true, Math.max(0, -s) * 2.4);
    // دراعات (اللي ورا الأول)
    ctx.save(); ctx.globalAlpha = .92; arm(-9.9, -s, 7.6, false); ctx.restore();
    // جسم: قميص
    rr(-9, -39, 18, 16, 5, gr(-9, -39, 9, -23, [[0, '#fffaf0'], [.5, C.shirt], [1, C.shirtShade]]), C.shirtLine, .9);
    // كاروهات
    ctx.strokeStyle = C.plaid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-8, -34); ctx.lineTo(8, -34); ctx.moveTo(-8, -28); ctx.lineTo(8, -28); ctx.stroke();
    ctx.strokeStyle = 'rgba(178,58,48,.3)'; ctx.beginPath(); ctx.moveTo(-3.6, -39); ctx.lineTo(-3.6, -23); ctx.moveTo(3.6, -39); ctx.lineTo(3.6, -23); ctx.stroke();
    // أفرول
    rr(-6.6, -37.4, 13.2, 12.4, 3, gr(-6, -37, 6, -24, [[0, C.denimLite], [.55, C.denim], [1, C.denimDark]]), '#22405f', .9);
    // حمالات
    ctx.strokeStyle = C.denim; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6.2, -37); ctx.lineTo(-4.4, -39.6); ctx.moveTo(6.2, -37); ctx.lineTo(4.4, -39.6); ctx.stroke();
    // جيب + خياطة
    rr(-4, -33.6, 8, 5.4, 1.6, 'rgba(255,255,255,.12)', 'rgba(255,255,255,.35)', .7);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-6, -27.4); ctx.lineTo(6, -27.4); ctx.stroke();
    // أزرار نحاس
    el(-4.6, -37.6, 1.15, 1.15, C.brass, '#8a6410', .6);
    el(4.6, -37.6, 1.15, 1.15, C.brass, '#8a6410', .6);
    // حزام
    rr(-7.4, -25.4, 14.8, 3.1, 1.2, gr(-7, -25, 7, -22, [[0, '#8a5a2a'], [1, '#5c3a16']]), '#3a2410', .7);
    rr(-2.1, -25.7, 4.2, 3.7, 1, C.brass, '#8a6410', .7);
    // خصر
    ctx.globalAlpha = .18; rr(-8.4, -26.4, 16.8, 2.6, 1, '#3a2410', null); ctx.globalAlpha = 1;
    // طرحة رقبة
    el(0, -39.6, 3.4, 2.1, '#c2432f', '#7d2416', .7);
    el(0, -40.6, 2.2, 1.2, '#e0604a');
    // دراع قدام
    arm(9.9, s, 7.6, true);
  }

  function bodySide(walk, ph) {
    const s = walk ? Math.sin(ph) : 0;
    const sw = s * 4.4;
    // رجل ورا (غامق)
    ctx.globalAlpha = .9;
    leg(-2.6 - sw * .5, -s * .8, Math.max(0, -s) * 2.6, true);
    boot(-2.6 - sw * .7, -4.6, false, Math.max(0, -s) * 2.6);
    ctx.globalAlpha = 1;
    // رجل قدام
    leg(1.6 + sw * .5, s * .8, Math.max(0, s) * 2.6, false);
    boot(2 + sw * .7, -4.6, false, Math.max(0, s) * 2.6);
    // دراع ورا
    ctx.globalAlpha = .85; arm(-4.8, -s * .9, 7.4, false); ctx.globalAlpha = 1;
    // جسم جانبي
    rr(-6.6, -39, 13.2, 16.4, 5, gr(-6, -39, 6, -23, [[0, '#fffaf0'], [.5, C.shirt], [1, C.shirtShade]]), C.shirtLine, .9);
    ctx.strokeStyle = C.plaid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(6, -34); ctx.stroke();
    rr(-5.4, -37.6, 11.4, 12.6, 3, gr(-5, -37, 5, -24, [[0, C.denimLite], [.55, C.denim], [1, C.denimDark]]), '#22405f', .9);
    ctx.strokeStyle = C.denim; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(3.2, -37.2); ctx.lineTo(1.6, -39.8); ctx.stroke();
    rr(-6.6, -25.4, 13.4, 3.1, 1.2, gr(-6, -25, 6, -22, [[0, '#8a5a2a'], [1, '#5c3a16']]), '#3a2410', .7);
    rr(1.2, -25.7, 3.8, 3.5, 1, C.brass, '#8a6410', .7);
    // دراع قدام
    arm(6.1, s * 1.15, 7.6, true);
  }

  function headSide(cx, cy, back) {
    rr(cx - 2, cy + 6.2, 4.4, 5.6, 2, gr(cx - 2, cy + 6, cx + 2, cy + 12, [[0, C.skinMid], [1, C.skinDark]]), C.skinLine, .7);
    // وش جانبي: أنف لقدام (يمين)
    curve([[cx - 6.4, cy - 4], [cx - 6.8, cy + 1], [cx - 5, cy + 7], [cx - 1, cy + 8.6], [cx + 2.4, cy + 7.6], [cx + 5.4, cy + 5], [cx + 6.6, cy + 1], [cx + 5, cy + 1.6], [cx + 4.6, cy - .4], [cx + 3.4, cy - 1], [cx + 2.6, cy - 2.4], [cx - 1.6, cy - 8.4], [cx - 6, cy - 6]], gr(cx - 6, cy - 8, cx + 6, cy + 9, [[0, '#ffdcbb'], [.6, C.skin], [1, C.skinMid]]), C.skinLine, .9);
    // مناخير
    curve([[cx + 5.2, cy + .6], [cx + 7.6, cy + 1.4], [cx + 7.4, cy + 3.2], [cx + 5.4, cy + 3.4], [cx + 5, cy + 3.2], [cx + 5, cy + 2.4], [cx + 5.2, cy + .6]], C.skinMid, C.skinLine, .7);
    // عين واحدة + حاجب
    el(cx + 2.4, cy - .6, 1.7, 2, '#fffdf6', C.skinLine, .5);
    el(cx + 3.1, cy - .4, 1, 1.25, '#2b1a10');
    el(cx + 3.4, cy - 1, .38, .45, '#fff');
    ctx.strokeStyle = C.hair; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + .6, cy - 3.6); ctx.lineTo(cx + 4.4, cy - 3.2); ctx.stroke();
    // بق
    ctx.strokeStyle = '#a04a38'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx + 4.4, cy + 4.6, 2.1, -.3, 1.5); ctx.stroke();
    // شعر
    curve([[cx - 6.4, cy - 2], [cx - 7.4, cy - 7], [cx - 3, cy - 10.4], [cx + .6, cy - 9.6], [cx + 3, cy - 9], [cx + 2.4, cy - 5], [cx - 1.6, cy - 5.4], [cx - 4.4, cy - 4], [cx - 6, cy - 2.6], [cx - 6.4, cy - 2]], C.hair, '#2e1c0e', .7);
    if (back) { ctx.globalAlpha = .35; el(cx - 1, cy + 2, 5.4, 6.4, C.hair); ctx.globalAlpha = 1; }
  }

  function hatSide(cx, cy) {
    curve([[cx - 7.6, cy + .6], [cx - 8.6, cy - 7.4], [cx - 2.6, cy - 11.4], [cx + .4, cy - 11.2], [cx + 3.6, cy - 11.2], [cx + 8.4, cy - 7.2], [cx + 7.4, cy + .6], [cx + 3, cy + 2.2], [cx - 3.6, cy + 2.2], [cx - 7.6, cy + .6]], gr(cx - 7, cy - 12, cx + 7, cy + 2, [[0, '#ffe9a8'], [.45, C.straw], [1, C.strawMid]]), C.strawLine, 1);
    ctx.strokeStyle = 'rgba(140,100,32,.32)'; ctx.lineWidth = .6;
    for (let i = -1; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 3, cy - 10); ctx.quadraticCurveTo(cx + i * 3.4, cy - 5, cx + i * 3, cy + 1); ctx.stroke(); }
    rr(cx - 7.4, cy - 3, 15, 3.3, 1.4, gr(cx - 7, cy - 3, cx + 7, cy, [[0, '#c25a3c'], [1, C.band]]), '#6d2a18', .8);
    // بريم واسع من قدام
    el(cx + .6, cy + 2.2, 12.4, 3.9, gr(cx - 11, cy - 2, cx + 13, cy + 5, [[0, '#ffeeb0'], [.5, C.straw], [1, C.strawDark]]), C.strawLine, 1);
    ctx.globalAlpha = .3; el(cx + .6, cy + 3.1, 11.2, 2.3, '#6b4a12'); ctx.globalAlpha = 1;
    ctx.globalAlpha = .4; el(cx - 2.6, cy - 8.2, 2.4, 1, '#fffbe0'); ctx.globalAlpha = 1;
  }

  /* ---------------- الرسمة النهائية ---------------- */
  function drawFarmerHQ(x, y) {
    const dir = ME.dir || 'df';
    const walk = !!ME.moving;
    const ph = (ME.ph || 0) * 10.5;
    const s = walk ? Math.sin(ph) : 0;
    const bob = walk ? Math.abs(Math.sin(ph)) * 1.9 : Math.sin(tAcc * 1.6) * .55;
    const tilt = walk ? Math.sin(ph) * .035 : Math.sin(tAcc * 1.1) * .012;

    ctx.save();
    // ظل على الأرض
    ctx.globalAlpha = .34; ctx.fillStyle = '#0d2a10';
    ctx.beginPath(); ctx.ellipse(x + 1.5, y + 1.2, 12.5, 4.3, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .18; ctx.beginPath(); ctx.ellipse(x + 1.5, y + 1.6, 17, 5.6, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.translate(x, y - bob);
    ctx.rotate(tilt);
    ctx.lineJoin = 'round';

    if (dir === 'db') {
      bodyFront(walk, ph);
      // نفس الجسم بس من ورا: نغطي الوش بالشعر ونشيل تفاصيل الوش
      ctx.save(); ctx.globalAlpha = 1;
      headBack(0, -50);
      hatFront(0, -57.6);
      ctx.restore();
    } else if (dir === 'dl' || dir === 'dr') {
      ctx.save();
      if (dir === 'dl') ctx.scale(-1, 1);
      bodySide(walk, ph);
      headSide(0.6, -50, false);
      hatSide(0.2, -57.8);
      ctx.restore();
    } else {
      bodyFront(walk, ph);
      headFront(0, -50);
      hatFront(0, -57.6);
    }

    // نور جانبي (زي باقي المباني)
    ctx.globalAlpha = .16; ctx.fillStyle = '#fff6cf';
    ctx.beginPath(); ctx.ellipse(-4.5, -34, 3.2, 9.5, -.2, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // استبدال الرسمة القديمة
  if (typeof drawFarmer === 'function' || true) {
    window.drawFarmer = drawFarmerHQ;
  }
  window.__farmer = { draw: drawFarmerHQ };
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
  function card(host, title, sub, badge, fn) {
    const c = document.createElement('div'); c.className = 'card';
    c.style.cssText = 'cursor:pointer;position:relative;min-height:0;padding:8px 10px';
    const h = document.createElement('h4'); h.textContent = title; c.appendChild(h);
    const p = document.createElement('p'); p.textContent = sub; c.appendChild(p);
    if (badge) {
      const b = document.createElement('span'); b.className = 'lv'; b.style.background = '#c0392b'; b.style.color = '#fff';
      b.textContent = badge; c.appendChild(b);
    }
    c.onclick = fn; host.appendChild(c);
  }
  function openHub() {
    fieldTick(); refreshOrders(); evNow();
    const d = dlg('مباني المزرعة', walletHtml() + '<div class="body"><div class="grid" style="grid-template-columns:1fr 1fr"></div></div>');
    const g = d.querySelector('.grid');
    const ordersReady = S.orders.list.filter(orderReady).length;
    card(g, 'لوحة الطلبات', 'زباين عايزين خلطات · ' + S.orders.list.length + ' طلب', ordersReady ? ordersReady + ' جاهز' : '', openOrders);
    card(g, 'حقل الجمع', 'خشب وحجر وحشيش وورد', '', openField);
    card(g, 'الصومعة', 'محاصيل ' + fmt(cropsTotal()) + ' / ' + fmt(siloCap()), window.siloFull() ? 'مليانة' : '', openSilo);
    card(g, 'التاجر', merchPhase().open ? 'واقف دلوقتي · ديكور بخصم' : 'مش موجود دلوقتي', merchPhase().open ? 'وصل' : '', openMerchant);
    card(g, 'عمال المزرعة', S.workers.length ? S.workers.length + ' عامل شغال' : 'وظّف عامل يشتغل لوحده', '', openWorkers);
    card(g, 'محطة التربية', 'جوّز حيواناتك · سلالات', '', openBreed);
    card(g, 'محطة الطقس', boostActive() ? 'تعزيز شغال' : 'تعزيزات بتتكسب', boostActive() ? 'شغال' : '', openWeather);
    card(g, 'الأحداث الموسمية', evNow().name, '', openEvent);
  }
  window.openFarmHub = openHub;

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
