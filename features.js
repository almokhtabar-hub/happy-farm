/* ================================================================
   المزاريظة — المزارع v5 (مرسوم باليد على مرجع FarmVille)
   ألوان مأخوذة من المرجع نفسه · تظليل بلوكات ناعم · مفيش حدود سودة
   الرسم ٤× ثم تصغير → حواف ناعمة زي الرسم المرسوم
   ================================================================ */
(function () {
  'use strict';

  const C = {
    hat: '#ffdf33', hatHi: '#fff3a0', hatMid: '#ffd21a', hatSh: '#ee9c16', hatDeep: '#bd6a1a',
    band: '#a8551a', bandSh: '#7d3a0e',
    hair: '#4a3009', hairHi: '#6b4a1c', hairSh: '#2e1c04',
    skin: '#f7c08d', skinHi: '#ffe3bd', skinMid: '#eaa972', skinSh: '#c47c4c', skinDeep: '#9c5528',
    mus: '#552e1b', musHi: '#7a4a2c', musSh: '#341a0c',
    shirt: '#e8281a', shirtHi: '#ff6a4a', shirtSh: '#b81607', shirtDeep: '#7d0d02',
    den: '#1e9bf0', denHi: '#57c8ff', denMid: '#0b74cf', denSh: '#0a49a8', denDeep: '#062a72',
    boot: '#a6632f', bootHi: '#c8874a', bootSh: '#6f3c15', bootDeep: '#4a2508',
    eye: '#2e1c0c'
  };

  const S = 4; // معامل الرسم

  /* ---------- أدوات ---------- */
  function p(g, fn) { g.beginPath(); fn(g); g.closePath(); }
  function fill(g, fn, col) { p(g, fn); g.fillStyle = col; g.fill(); }
  // تعبئة بتدرّج داخل شكل مقصوص
  function gradFill(g, fn, stops, x0, y0, x1, y1) {
    g.save(); p(g, fn); g.clip();
    const gd = g.createLinearGradient(x0, y0, x1, y1);
    for (const st of stops) gd.addColorStop(st[0], st[1]);
    g.fillStyle = gd; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  // بقعة ناعمة (ظل/نور) جوه شكل مقصوص
  function soft(g, clipFn, cx, cy, r, col, a) {
    g.save(); p(g, clipFn); g.clip();
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, col.replace('A', a));
    rg.addColorStop(1, col.replace('A', 0));
    g.fillStyle = rg; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  function ell(g, x, y, rx, ry, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7); g.closePath(); }
  function rr(g, x, y, w, h, r) {
    const q = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + q, y); g.lineTo(x + w - q, y); g.quadraticCurveTo(x + w, y, x + w, y + q);
    g.lineTo(x + w, y + h - q); g.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
    g.lineTo(x + q, y + h); g.quadraticCurveTo(x, y + h, x, y + h - q);
    g.lineTo(x, y + q); g.quadraticCurveTo(x, y, x + q, y);
    g.closePath();
  }

  /* ================= الأجزاء (إحداثيات التصميم، القدم عند 0) ================= */

  // الجزمة
  function boot(g, x, y, flip) {
    g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    const shape = gg => {
      gg.moveTo(-5.6, 0);
      gg.lineTo(-5.6, -5.4);
      gg.bezierCurveTo(-5.6, -9.4, -2.6, -11.2, 1.2, -11.2);
      gg.bezierCurveTo(5.2, -11.2, 7.2, -9.6, 7.2, -6.2);
      gg.bezierCurveTo(7.2, -2.2, 4.4, 0, 0, 0);
      gg.closePath();
    };
    gradFill(g, shape, [[0, C.bootHi], [.45, C.boot], [1, C.bootSh]], -5, -11, 7, 0);
    soft(g, shape, 2.2, -2.2, 6, 'rgba(60,28,6,A)', .45);
    soft(g, shape, -2.4, -8.4, 5, 'rgba(255,226,190,A)', .5);
    // نعل
    fill(g, gg => { gg.moveTo(-6, -0.4); gg.lineTo(7.6, -0.4); gg.lineTo(7.2, -2.2); gg.lineTo(-5.6, -2.2); gg.closePath(); }, C.bootDeep);
    // لمعة
    fill(g, gg => ell(gg, -2.2, -8.6, 2.6, 1.5, -.25), 'rgba(255,240,214,.55)');
    g.restore();
  }

  // رجل (فخذ + سمانة) — أصل الإحداثيات عند الفخذ
  function leg(g, ang, back) {
    g.save(); g.rotate(ang);
    const H = 23, W = 11.5;
    const shape = gg => {
      gg.moveTo(-W / 2, -1);
      gg.bezierCurveTo(-W / 2 - .8, H * .42, -W / 2 - .6, H * .74, -W / 2 + .4, H);
      gg.lineTo(W / 2 - .4, H);
      gg.bezierCurveTo(W / 2 + .8, H * .74, W / 2 + .9, H * .42, W / 2, -1);
      gg.closePath();
    };
    const base = back ? '#0b62bd' : C.den;
    gradFill(g, shape, [[0, back ? '#4aa8e8' : C.denHi], [.35, base], [1, back ? C.denDeep : C.denSh]], -W / 2, 0, W / 2, H);
    // ظل جوه الرجل من الناحية اليمين
    soft(g, shape, W * .52, H * .62, W * .8, 'rgba(4,26,86,A)', .55);
    // نور على الجنب الشمال
    soft(g, shape, -W * .42, H * .3, W * .7, 'rgba(190,240,255,A)', .5);
    // كرمشة الركبة
    fill(g, gg => { gg.moveTo(-W * .34, H * .5); gg.quadraticCurveTo(0, H * .5 - 2.2, W * .34, H * .5 + .4); gg.lineTo(W * .34, H * .5 + 1.4); gg.quadraticCurveTo(0, H * .5 - .8, -W * .34, H * .5 + 1.2); gg.closePath(); },
      'rgba(4,26,86,.28)');
    // خط الجناب
    fill(g, gg => { gg.moveTo(W * .1, 0); gg.lineTo(W * .12, H * .96); gg.lineTo(W * .2, H * .96); gg.lineTo(W * .18, 0); gg.closePath(); },
      'rgba(4,26,86,.18)');
    g.restore();
  }

  // دراع — أصل الإحداثيات عند الكتف
  function arm(g, ang, back) {
    g.save(); g.rotate(ang);
    const W = 8.4, SH = 13.5; // طول الكم
    // كم القميص
    const sleeve = gg => {
      gg.moveTo(-W / 2, -2.6);
      gg.bezierCurveTo(-W / 2 - 1.2, SH * .45, -W / 2 - 1.6, SH - 2.4, -W / 2 - .6, SH);
      gg.bezierCurveTo(-1, SH + 1.6, 1, SH + 1.6, W / 2 + .6, SH);
      gg.bezierCurveTo(W / 2 + 1.6, SH - 2.4, W / 2 + 1.2, SH * .45, W / 2, -2.6);
      gg.closePath();
    };
    const shBase = back ? '#b3140a' : C.shirt;
    gradFill(g, sleeve, [[0, back ? '#e02a18' : C.shirtHi], [.4, shBase], [1, back ? C.shirtDeep : C.shirtSh]], -W / 2, 0, W / 2, SH);
    soft(g, sleeve, W * .5, SH * .6, W * .9, 'rgba(90,8,2,A)', .5);
    soft(g, sleeve, -W * .45, SH * .28, W * .7, 'rgba(255,210,180,A)', .42);
    // كفّة الكم المطوية
    const cuff = gg => {
      gg.moveTo(-W / 2 - .8, SH - 3.2);
      gg.bezierCurveTo(-W * .2, SH - 1.4, W * .2, SH - 1.4, W / 2 + .8, SH - 3.2);
      gg.lineTo(W / 2 + 1.2, SH + .6);
      gg.bezierCurveTo(W * .2, SH + 2.4, -W * .2, SH + 2.4, -W / 2 - 1.2, SH + .6);
      gg.closePath();
    };
    gradFill(g, cuff, [[0, '#ff7454'], [1, back ? '#a81208' : '#c01c0c']], 0, SH - 3, 0, SH + 2);
    // ساعد
    const fore = gg => {
      gg.moveTo(-W * .36, SH + .4);
      gg.bezierCurveTo(-W * .4, SH + 6, -W * .34, SH + 10, -W * .3, SH + 13);
      gg.bezierCurveTo(-1, SH + 14.4, 1, SH + 14.4, W * .3, SH + 13);
      gg.bezierCurveTo(W * .34, SH + 10, W * .4, SH + 6, W * .36, SH + .4);
      gg.closePath();
    };
    gradFill(g, fore, [[0, back ? '#e6a878' : C.skinHi], [.5, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH, 3, SH + 14);
    soft(g, fore, 2, SH + 11, 5, 'rgba(140,70,30,A)', .45);
    // إيد
    const hand = gg => {
      gg.moveTo(-W * .34, SH + 12.4);
      gg.bezierCurveTo(-W * .5, SH + 17, -W * .34, SH + 21.4, 0, SH + 21.4);
      gg.bezierCurveTo(W * .34, SH + 21.4, W * .5, SH + 17, W * .34, SH + 12.4);
      gg.closePath();
    };
    gradFill(g, hand, [[0, back ? '#e6a878' : C.skinHi], [.6, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH + 12, 3, SH + 22);
    soft(g, hand, 1.6, SH + 18, 4.4, 'rgba(140,70,30,A)', .4);
    // صوابع
    g.save(); g.globalAlpha = .35; g.strokeStyle = '#a86038'; g.lineWidth = .9; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yy = SH + 16 + i * 1.9;
      g.beginPath(); g.moveTo(-W * .2, yy); g.quadraticCurveTo(0, yy + .9, W * .2, yy); g.stroke();
    }
    g.restore();
    g.restore();
  }

  // الجسم (قميص + أفرول)
  function torso(g, side) {
    const W = side ? 11.5 : 15, TOP = -62, BOT = -34;
    // قميص
    const shirt = gg => {
      gg.moveTo(-W, BOT);
      gg.bezierCurveTo(-W - 1.4, TOP + 14, -W + .4, TOP + 3, -W * .52, TOP - .6);
      gg.bezierCurveTo(-2, TOP - 2.6, 2, TOP - 2.6, W * .52, TOP - .6);
      gg.bezierCurveTo(W - .4, TOP + 3, W + 1.4, TOP + 14, W, BOT);
      gg.closePath();
    };
    gradFill(g, shirt, [[0, C.shirtHi], [.42, C.shirt], [1, C.shirtSh]], -W, TOP, W, BOT);
    soft(g, shirt, W * .62, BOT - 6, W * .9, 'rgba(90,8,2,A)', .55);
    soft(g, shirt, -W * .6, TOP + 8, W * .8, 'rgba(255,214,190,A)', .45);
    // رقبة
    const neck = gg => {
      gg.moveTo(-4.4, TOP - 6.4);
      gg.bezierCurveTo(-4.6, TOP + 2, -5, TOP + 4, -5.4, TOP + 5.4);
      gg.lineTo(5.4, TOP + 5.4);
      gg.bezierCurveTo(5, TOP + 4, 4.6, TOP + 2, 4.4, TOP - 6.4);
      gg.closePath();
    };
    gradFill(g, neck, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], -4, TOP - 6, 4, TOP + 5);
    soft(g, neck, 2.4, TOP + 2, 5, 'rgba(120,60,20,A)', .5);
    // ياقة
    if (!side) {
      fill(g, gg => { gg.moveTo(-4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 2.2, 4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 5.4, -4.8, TOP - .8); gg.closePath(); },
        '#d4381f');
    }
    // ظل تحت الذقن على الياقة
    soft(g, shirt, 0, TOP + 1, 8, 'rgba(70,6,0,A)', .5);
    // كرمشات تحت الإبط
    g.save(); g.globalAlpha = .22;
    fill(g, gg => { gg.moveTo(-W * .82, TOP + 12); gg.quadraticCurveTo(-W * .55, TOP + 16, -W * .5, BOT - 6); gg.lineTo(-W * .6, BOT - 6); gg.quadraticCurveTo(-W * .66, TOP + 16, -W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    fill(g, gg => { gg.moveTo(W * .82, TOP + 12); gg.quadraticCurveTo(W * .55, TOP + 16, W * .5, BOT - 6); gg.lineTo(W * .6, BOT - 6); gg.quadraticCurveTo(W * .66, TOP + 16, W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    g.restore();
    // أفرول
    const BW = side ? 9.2 : 10.2;
    const bib = gg => {
      gg.moveTo(-BW, BOT + 1.4);
      gg.lineTo(BW, BOT + 1.4);
      gg.lineTo(BW + .4, -52.6);
      gg.bezierCurveTo(BW * .5, -50.4, -BW * .5, -50.4, -BW - .4, -52.6);
      gg.closePath();
    };
    gradFill(g, bib, [[0, C.denHi], [.38, C.den], [1, C.denSh]], -BW, -53, BW, BOT);
    soft(g, bib, BW * .72, BOT - 8, BW * .9, 'rgba(4,26,86,A)', .55);
    soft(g, bib, -BW * .55, -48, BW * .8, 'rgba(200,245,255,A)', .45);
    // كرمشات الأفرول
    g.save(); g.globalAlpha = .3;
    fill(g, gg => { gg.moveTo(-BW * .5, -47); gg.quadraticCurveTo(-BW * .2, -42, -BW * .34, BOT); gg.lineTo(-BW * .12, BOT); gg.quadraticCurveTo(0, -42, -BW * .28, -47); gg.closePath(); }, '#062a72');
    g.restore();
    // جيب الصدر
    if (!side) {
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-5.4, -46.6); gg.lineTo(5.4, -46.6); gg.lineTo(5, -40.4); gg.quadraticCurveTo(0, -39.4, -5, -40.4); gg.closePath(); }, '#3fb8ff');
      g.restore();
      g.save(); g.globalAlpha = .35; g.strokeStyle = '#062a72'; g.lineWidth = .9;
      g.beginPath(); g.moveTo(-5.4, -46.6); g.lineTo(5.4, -46.6); g.stroke(); g.restore();
    }
    // ظل تحت حافة الأفرول عند الوسط
    g.save(); g.globalAlpha = .35;
    fill(g, gg => { gg.moveTo(-BW, -38.6); gg.quadraticCurveTo(0, -36.6, BW, -38.6); gg.lineTo(BW, -37.4); gg.quadraticCurveTo(0, -35.4, -BW, -37.4); gg.closePath(); }, '#04164a');
    g.restore();
    // حمالات
    const stW = 4.2;
    if (!side) {
      for (const sx of [-1, 1]) {
        const x0 = sx * BW * .62, x1 = sx * (BW * .74);
        const strap = gg => {
          gg.moveTo(x0 - stW / 2, -51.6);
          gg.lineTo(x1 - stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x1 + stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x0 + stW / 2, -51.6);
          gg.closePath();
        };
        gradFill(g, strap, [[0, C.denHi], [.5, C.den], [1, C.denSh]], x0, -63, x1, -51);
        // إبزيم
        fill(g, gg => rr(gg, x0 - 1.9, -51.4, 3.8, 2.6, .7), '#e8b83a');
        fill(g, gg => rr(gg, x0 - 1.4, -50.9, 2.8, 1.5, .5), '#8a6410');
      }
    } else {
      fill(g, gg => { gg.moveTo(-2.6, -51.6); gg.lineTo(-3.6, -63); gg.lineTo(.4, -63); gg.lineTo(1.2, -51.6); gg.closePath(); }, C.den);
    }
  }

  // الراس
  const HCY = -77.2, HRX = 13.0, HRY = 14.2;
  function head(g) {
    // ودان
    for (const sx of [-1, 1]) {
      const ear = gg => ell(gg, sx * (HRX - .6), HCY + 2.6, 3.1, 4.2);
      gradFill(g, ear, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], sx * 8, HCY - 2, sx * 16, HCY + 7);
      soft(g, ear, sx * (HRX - 1.4), HCY + 2.4, 3.4, 'rgba(150,80,35,A)', .45);
    }
    // الوش
    const face = gg => ell(gg, 0, HCY, HRX, HRY);
    gradFill(g, face, [[0, C.skinHi], [.42, C.skin], [1, C.skinMid]], -HRX, HCY - HRY, HRX, HCY + HRY);
    soft(g, face, HRX * .72, HCY + 5, HRX, 'rgba(150,80,35,A)', .5);
    soft(g, face, -HRX * .5, HCY - 3, HRX * .8, 'rgba(255,240,220,A)', .5);
    // ظل تحت القبعة
    soft(g, face, 0, HCY - HRY * .62, HRX * 1.05, 'rgba(120,70,30,A)', .22);
    // خدود
    g.save(); g.globalAlpha = .30;
    fill(g, gg => ell(gg, -6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    fill(g, gg => ell(gg, 6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    g.restore();
  }

  function faceFront(g) {
    const ey = HCY - 1.8, ex = 5.1;
    for (const sx of [-1, 1]) {
      // عين
      fill(g, gg => ell(gg, sx * ex, ey, 2.7, 3.1), '#fffdf6');
      fill(g, gg => ell(gg, sx * ex + .3, ey + .5, 1.55, 1.95), C.eye);
      fill(g, gg => ell(gg, sx * ex - .3, ey - .7, .7, .8), '#ffffff');
      // حاجب
      fill(g, gg => { gg.moveTo(sx * ex - 2.6, ey - 4.6); gg.quadraticCurveTo(sx * ex, ey - 6.2, sx * ex + 2.6, ey - 4.4); gg.lineTo(sx * ex + 2.6, ey - 3.4); gg.quadraticCurveTo(sx * ex, ey - 5, sx * ex - 2.6, ey - 3.6); gg.closePath(); }, C.hair);
    }
    // مناخير
    const nose = gg => {
      gg.moveTo(-1.2, HCY + .6);
      gg.bezierCurveTo(-2.4, HCY + 3.2, -1.6, HCY + 4.6, 0, HCY + 4.8);
      gg.bezierCurveTo(1.8, HCY + 4.6, 2.4, HCY + 3, 1.4, HCY + .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#dc9a68']], -2, HCY, 2, HCY + 5);
    soft(g, nose, 0, HCY + 4.4, 2.6, 'rgba(140,70,30,A)', .5);
    // شنب
    const mus = gg => {
      gg.moveTo(-6.6, HCY + 5.4);
      gg.bezierCurveTo(-6.8, HCY + 3.4, -3.2, HCY + 2.8, -.5, HCY + 4.4);
      gg.bezierCurveTo(1.3, HCY + 3.8, 3.2, HCY + 3.6, 4.6, HCY + 4.4);
      gg.bezierCurveTo(6.4, HCY + 3.8, 6.8, HCY + 4.2, 6.6, HCY + 5.6);
      gg.bezierCurveTo(5.9, HCY + 7.8, 2.6, HCY + 8.4, 0, HCY + 7.2);
      gg.bezierCurveTo(-2.6, HCY + 8.4, -5.9, HCY + 7.8, -6.6, HCY + 5.4);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 0, HCY + 2, 0, HCY + 9);
    soft(g, mus, -2, HCY + 4.6, 4.4, 'rgba(255,210,170,A)', .35);
    // بق
    g.save(); g.globalAlpha = .55;
    fill(g, gg => { gg.moveTo(-2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 10.4, 2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 9.6, -2.4, HCY + 8.6); gg.closePath(); }, '#8d4a2e');
    g.restore();
  }

  function hat(g) {
    const BYY = -90.8;
    // شعر تحت القبعة
    const hair = gg => {
      gg.moveTo(-12.6, BYY + 7.6);
      gg.bezierCurveTo(-13.4, BYY - 2.6, -7.8, BYY - 6, 0, BYY - 5.8);
      gg.bezierCurveTo(7.8, BYY - 6, 13.4, BYY - 2.6, 12.6, BYY + 7.6);
      gg.bezierCurveTo(7.6, BYY + 4.2, -7.6, BYY + 4.2, -12.6, BYY + 7.6);
      gg.closePath();
    };
    gradFill(g, hair, [[0, C.hairHi], [.5, C.hair], [1, C.hairSh]], -12, BYY - 6, 12, BYY + 8);
    // التاج
    const crown = gg => {
      gg.moveTo(-9.6, BYY + 2.2);
      gg.bezierCurveTo(-10.2, BYY - 7.6, -6.4, BYY - 11.6, 0, BYY - 11.6);
      gg.bezierCurveTo(6.4, BYY - 11.6, 10.2, BYY - 7.6, 9.4, BYY + 2.2);
      gg.closePath();
    };
    gradFill(g, crown, [[0, C.hatHi], [.34, C.hat], [1, C.hatMid]], -9, BYY - 13, 9, BYY + 2);
    soft(g, crown, 7.6, BYY - 2, 7.4, 'rgba(190,90,10,A)', .55);
    soft(g, crown, -3.6, BYY - 8, 6, 'rgba(255,255,220,A)', .5);
    // شريط
    const band = gg => {
      gg.moveTo(-9.6, BYY - .6);
      gg.bezierCurveTo(-5, BYY - 3, 5, BYY - 3, 9.6, BYY - .6);
      gg.lineTo(9.4, BYY + 2.4);
      gg.bezierCurveTo(5, BYY + .6, -5, BYY + .6, -9.4, BYY + 2.4);
      gg.closePath();
    };
    gradFill(g, band, [[0, '#c9701f'], [1, C.bandSh]], 0, BYY - 3, 0, BYY + 3);
    // الحافة
    const brim = gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17, BYY + 1.8, -9, BYY + .2, 0, BYY + .2);
      gg.bezierCurveTo(9, BYY + .2, 17, BYY + 1.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(17.4, BYY + 9.8, 9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(-9.4, BYY + 11.8, -17.4, BYY + 9.8, -19.4, BYY + 5.4);
      gg.closePath();
    };
    gradFill(g, brim, [[0, C.hatHi], [.3, C.hat], [.72, C.hatMid], [1, C.hatSh]], -20, BYY - 1, 20, BYY + 13);
    soft(g, brim, 10, BYY + 9, 13, 'rgba(190,90,10,A)', .6);
    soft(g, brim, -8, BYY + 3.4, 11, 'rgba(255,255,220,A)', .55);
    // سماكة الحافة الأمامية
    fill(g, gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17.4, BYY + 9.8, -9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(9.4, BYY + 11.8, 17.4, BYY + 9.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(16.4, BYY + 8, 8.6, BYY + 9.2, 0, BYY + 9.2);
      gg.bezierCurveTo(-8.6, BYY + 9.2, -16.4, BYY + 8, -19.4, BYY + 5.4);
      gg.closePath();
    }, 'rgba(200,120,20,.55)');
    // لمعة على الحافة
    fill(g, gg => ell(gg, -7.6, BYY + 3.2, 5.8, 1.6, -.16), 'rgba(255,252,214,.6)');
  }

  /* ================= التجميع ================= */
  function paintChar(g, dir, ph, walk) {
    const t = ph / 8 * Math.PI * 2;
    const s = walk ? Math.sin(t) : 0;
    const bob = walk ? -Math.abs(Math.cos(t)) * 1.6 : 0;
    const legA = s * .34, legB = -s * .34;
    const armA = -s * .30, armB = s * .30;

    g.save(); g.translate(0, bob);
    if (dir === 'df' || dir === 'db') {
      const back = dir === 'db';
      // ظل بين الرجلين
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-1.6, -34); gg.quadraticCurveTo(0, -24, -1.2, -13); gg.lineTo(1.2, -13); gg.quadraticCurveTo(0, -24, 1.6, -34); gg.closePath(); }, '#062a72');
      g.restore();
      // رجلين
      g.save(); g.translate(-5.4, -34); g.globalAlpha = .97; leg(g, legB, true); g.restore();
      boot(g, -5.4 + Math.sin(legB) * 23, 0, false);
      g.save(); g.translate(5.4, -34); leg(g, legA, false); g.restore();
      boot(g, 5.4 + Math.sin(legA) * 23, 0, false);
      // الدراعات
      torso(g, false);
      g.save(); g.translate(-13.4, -60.2); arm(g, armA - .14, back); g.restore();
      g.save(); g.translate(13.4, -60.2); arm(g, armB + .14, back); g.restore();
      if (back) { headBack(g); hatBack(g); }
      else { head(g); faceFront(g); hat(g); }
    } else {
      g.save(); if (dir === 'dl') g.scale(-1, 1);
      g.save(); g.translate(-1.6, -34); g.globalAlpha = .95; leg(g, legB * .7, true); g.restore();
      boot(g, -1.6 + Math.sin(legB * .7) * 23, 0, true);
      g.save(); g.translate(1.8, -34); leg(g, legA * .7, false); g.restore();
      boot(g, 1.8 + Math.sin(legA * .7) * 23, 0, true);
      g.save(); g.translate(-3.4, -59); g.globalAlpha = .93; arm(g, -armB * .8, true); g.restore();
      torso(g, true);
      g.save(); g.translate(4.6, -59); arm(g, armA * 1.05 + .06, false); g.restore();
      g.save(); g.translate(1.2, 0); head(g); faceSide(g, dir); hat(g); g.restore();
      g.restore();
    }
    g.restore();
  }

  function headBack(g) {
    const hb = gg => ell(gg, 0, HCY, HRX - .5, HRY - .5);
    gradFill(g, hb, [[0, C.hairHi], [.45, C.hair], [1, C.hairSh]], -HRX, HCY - 14, HRX, HCY + 14);
    soft(g, hb, 4, HCY + 4, 10, 'rgba(20,10,0,A)', .45);
    soft(g, hb, -4, HCY - 5, 8, 'rgba(140,100,50,A)', .4);
  }
  function hatBack(g) {
    hat(g);
  }
  function faceSide(g, dir) {
    const s = dir === 'dr' ? 1 : -1;
    g.save(); g.scale(s, 1);
    const ey = HCY - 1.4;
    fill(g, gg => ell(gg, 6.0, ey, 2.4, 2.8), '#fffdf6');
    fill(g, gg => ell(gg, 6.3, ey + .5, 1.4, 1.8), C.eye);
    fill(g, gg => ell(gg, 5.7, ey - .7, .65, .75), '#ffffff');
    fill(g, gg => { gg.moveTo(3.4, ey - 4.4); gg.quadraticCurveTo(6, ey - 6, 8.6, ey - 4.2); gg.lineTo(8.6, ey - 3.2); gg.quadraticCurveTo(6, ey - 4.8, 3.4, ey - 3.4); gg.closePath(); }, C.hair);
    const nose = gg => {
      gg.moveTo(10.2, HCY - .6);
      gg.bezierCurveTo(12.4, HCY + 1.6, 12.4, HCY + 4.2, 10.4, HCY + 4.8);
      gg.bezierCurveTo(9.6, HCY + 3.4, 9.4, HCY + 1.4, 10.2, HCY - .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#d8955f']], 9, HCY, 13, HCY + 5);
    const mus = gg => {
      gg.moveTo(3.4, HCY + 5.2);
      gg.bezierCurveTo(7, HCY + 3.6, 11.6, HCY + 4, 12.4, HCY + 6);
      gg.bezierCurveTo(10.4, HCY + 8.4, 6, HCY + 8.4, 3.2, HCY + 7);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 3, HCY + 3, 12, HCY + 8);
    g.restore();
  }

  /* ================= كاش ================= */
  const SPR = {};
  const LW = 108, LH = 128, BX = 54, BY = 116;
  function sprite(dir, ph, walk) {
    const key = dir + (walk ? 'w' + ph : 'i');
    if (SPR[key]) return SPR[key];
    const c = document.createElement('canvas');
    c.width = LW * S; c.height = LH * S;
    const g = c.getContext('2d');
    g.setTransform(S, 0, 0, S, 0, 0);
    g.translate(BX, BY);
    g.lineJoin = 'round';
    try { paintChar(g, dir, ph, walk); } catch (e) { }
    const d = document.createElement('canvas');
    d.width = LW; d.height = LH;
    const dg = d.getContext('2d');
    dg.imageSmoothingEnabled = true; dg.imageSmoothingQuality = 'high';
    dg.drawImage(c, 0, 0, LW * S, LH * S, 0, 0, LW, LH);
    SPR[key] = d;
    return d;
  }

  /* تحميل شيت المزارع المرسوم (ملف منفصل) */
  try {
    if (!window.__fshLoader) {
      window.__fshLoader = 1;
      const sc = document.createElement('script');
      sc.src = 'farmer_sheet.js'; sc.async = true;
      document.head.appendChild(sc);
    }
  } catch (e) { }

  const SROW = { df: 0, dr: 1, dl: 2, db: 3 };

  function drawFarmerHQ(x, y) {
    const dir = ME.dir || 'df';
    const walk = !!ME.moving;
    let ph = 0;
    if (walk) {
      const cyc = (ME.ph || 0) * 10.5 / (Math.PI * 2);
      ph = ((Math.floor(cyc * 8) % 8) + 8) % 8;
    }
    const SH = window.__fsh;
    if (SH) {
      // الشيت المرسوم: ٤ اتجاهات × ٤ فريمات
      const CW = 108, CH = 128, row = (SROW[dir] === undefined ? 0 : SROW[dir]);
      const fr = walk ? (ph % 4) : 0;
      ctx.save();
      ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
      ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.drawImage(SH, fr * CW, row * CH, CW, CH, x - 54, y - 116, CW, CH);
      ctx.restore();
      return;
    }
    const c = sprite(dir, ph, walk);
    ctx.save();
    ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
    ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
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
  const storeB = () => (S.builds || []).find(b => b.id === 'store');
  const storeLvl = () => { const b = storeB(); return b ? (b.lvl === undefined ? (S.silo.lvl || 0) : b.lvl) : (S.silo.lvl || 0); };
  const siloCap = () => Math.max(200 + storeLvl() * 100, cropsTotal());
  window.siloFull = () => cropsTotal() >= siloCap();
  const siloUpCost = () => ({ coins: 900 + (S.silo.lvl || 0) * 900, w: 18 + (S.silo.lvl || 0) * 10, st: 12 + (S.silo.lvl || 0) * 8 });
  function siloUpgrade() {
    fieldTick();
    const c = siloUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    if ((S.field.w || 0) < c.w || (S.field.st || 0) < c.st) { toast('محتاج ' + c.w + ' خشب و ' + c.st + ' حجر من حقل الجمع'); return; }
    S.coins -= c.coins; S.field.w -= c.w; S.field.st -= c.st; S.silo.lvl = (S.silo.lvl || 0) + 1;
    { const sb = (S.builds || []).find(x => x.id === 'store'); if (sb) sb.lvl = S.silo.lvl; }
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

  window.openStore = openSilo;
  window.__farm = { openHub: openHub, orders: () => S.orders, field: () => S.field, siloCap: siloCap, cropsTotal: cropsTotal, merchPhase: merchPhase, ensure: ensure };
})();
/* ================= طبقة الرسم المرسوم (painted art) ================= */
(function () {
  if (window.__paintedLayer) return; window.__paintedLayer = 1;
  var NAMES = ['cow', 'hen', 'house', 'barn', 'granary'];
  var P = {};
  var RS = 3;
  function addScript(src) {
    try { var s = document.createElement('script'); s.src = src; s.async = true; document.head.appendChild(s); } catch (e) { }
  }
  addScript('painted_art.js');
  function poll() {
    var D = window.PAINTED;
    if (D) {
      for (var i = 0; i < NAMES.length; i++) {
        var k = NAMES[i];
        if (P[k] || !D[k]) continue;
        (function (name) {
          var im = new Image();
          im.onload = function () { P[name] = im; };
          im.src = D[name];
        })(k);
      }
    }
    for (var j = 0; j < NAMES.length; j++) if (!P[NAMES[j]]) return false;
    return true;
  }
  var ticks = 0;
  var iv = setInterval(function () { ticks++; if (poll() || ticks > 400) clearInterval(iv); }, 200);
  function shadow(g, x, y, rx, ry, a) {
    g.save(); g.globalAlpha = a; g.fillStyle = '#12300f';
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.restore();
  }
  var ocow = window.cow, ochick = window.chick;
  window.cow = function (g) {
    var im = P.cow;
    if (!im) return ocow && ocow.apply(this, arguments);
    var w = 46, h = w * im.height / im.width;
    shadow(g, 0, .6, 17, 5.4, .26);
    g.drawImage(im, -24, -h, w, h);
  };
  window.chick = function (g, x, y, s, flip) {
    var im = P.hen;
    if (!im) return ochick && ochick.apply(this, arguments);
    g.save(); g.translate(x, y); g.scale((flip ? -1 : 1) * s, s);
    var h = 15.5, w = h * im.width / im.height;
    shadow(g, 0, .4, 6.2, 2.1, .28);
    g.drawImage(im, -w / 2, -h, w, h);
    g.restore();
  };
  function inkBox(c) {
    try {
      var cv = c.cv, w = cv.width, h = cv.height;
      var sc = document.createElement('canvas'); sc.width = w; sc.height = h;
      var sg = sc.getContext('2d'); sg.drawImage(cv, 0, 0);
      var d = sg.getImageData(0, 0, w, h).data;
      var x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 12) {
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return null;
      return { x: x0 / RS + c.bx, y: y0 / RS + c.by, w: (x1 - x0 + 1) / RS, h: (y1 - y0 + 1) / RS };
    } catch (e) { return null; }
  }
  function kindOf(key) {
    if (key === 'barn') return 'barn';
    if (key === 'house') return 'house';
    if (key.indexOf('gran_') === 0) return 'granary';
    return null;
  }
  function build(bx, by, bw, bh, fn) {
    var cv = document.createElement('canvas');
    cv.width = Math.ceil(bw * RS); cv.height = Math.ceil(bh * RS);
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    fn(g);
    return { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
  }
  var GSLOTS = [[-27, 8], [-1, 13], [25, 8], [1, -1], [-38, -1]];
  var ospr = window.spr, cache = {}, selfCache = {};
  window.spr = function (key, bx, by, bw, bh, fn) {
    var kind = kindOf(key);
    var im = kind && P[kind];
    if (!im) {
      if ((key === 'pen_cow' || key === 'pen_chicken') && P.cow && P.hen) {
        if (selfCache[key]) return selfCache[key];
        selfCache[key] = build(bx, by, bw, bh, fn);
        return selfCache[key];
      }
      return ospr.apply(this, arguments);
    }
    if (cache[key]) return cache[key];
    var base = ospr.apply(this, arguments);
    var bb = inkBox(base) || { x: bx, y: by, w: bw, h: bh };
    var cv = document.createElement('canvas');
    cv.width = base.cv.width; cv.height = base.cv.height;
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    var pad = Math.min(4, bb.h * .04);
    shadow(g, bb.x + bb.w * .5, bb.y + bb.h - pad * .6, bb.w * .40, bb.w * .12, .22);
    g.drawImage(im, bb.x, bb.y + pad, bb.w, bb.h - pad);
    if (kind === 'granary' && window.drawGoodsPile) {
      var sig = key.slice(5), parts = sig.match(/(jar|wheel|sack|basket|bale)(\d)/g) || [];
      for (var i = 0; i < parts.length; i++) {
        var sl = GSLOTS[i] || GSLOTS[0];
        try { window.drawGoodsPile(g, sl[0], sl[1], parts[i].replace(/\d/g, ''), +parts[i].replace(/\D/g, '')); } catch (e) { }
      }
    }
    cache[key] = { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
    return cache[key];
  };
  window.__painted = {
    ready: function () { return Object.keys(P); },
    reset: function () { for (var k in cache) delete cache[k]; for (var j in selfCache) delete selfCache[j]; }
  };
})();


/* ===== المخزن مبنى مستقل: تعريف + ترحيل للحفظ القديم ===== */
(function () {
  if (window.__storeBuild) return; window.__storeBuild = 1;
  function addDef() {
    try {
      if (typeof BUILDS === 'undefined' || !BUILDS) return false;
      if (BUILDS.some(function (b) { return b.id === 'store'; })) return true;
      BUILDS.push({
        id: 'store', name: 'مخزن', icon: 'silo', img: 'store', iw: 118, ib: 10,
        lvl: 1, cost: 600, xp: 40, build: 1,
        desc: 'المخزن بيحفظ المحاصيل والمنتجات — كل مستوى بيزوّد السعة ١٠٠'
      });
      return true;
    } catch (e) { return false; }
  }
  function freeSpot() {
    for (var y = 0; y < 10; y++) {
      for (var x = 0; x < 10; x++) {
        try {
          if (typeof buildOk === 'function' && !buildOk(x, y)) continue;
          var yr = (typeof yardRectFor === 'function') ? yardRectFor('store', x, y, 'dl') : null;
          if (yr && typeof rectFree === 'function' && !rectFree(yr)) continue;
          return [x, y];
        } catch (e) { }
      }
    }
    return null;
  }
  function migrate() {
    try {
      if (!window.__hf || !window.__hf.S) return false;
      if (window.__visit) return false;
      var S = window.__hf.S();
      if (!S || !S.builds) return false;
      if (S.storeMig === 1) return true;
      var b = null;
      for (var i = 0; i < S.builds.length; i++) if (S.builds[i] && S.builds[i].id === 'store') b = S.builds[i];
      if (b) { if (b.lvl === undefined) b.lvl = S.silo.lvl || 0; S.storeMig = 1; return true; }
      var spot = freeSpot();
      if (!spot) return false;
      S.builds.push({ id: 'store', x: spot[0], y: spot[1], job: null, lvl: (S.silo && S.silo.lvl) || 0, yard: 1 });
      S.storeMig = 1;
      try { if (window.__hf.save) window.__hf.save(); } catch (e) { }
      try { if (window.toast) toast('المخزن بقى مبنى لوحده في الأرض'); } catch (e) { }
      return true;
    } catch (e) { return false; }
  }
  var n = 0;
  var t = setInterval(function () {
    n++;
    if (addDef() && migrate()) { clearInterval(t); return; }
    if (n > 40) clearInterval(t);
  }, 700);
  window.__store = { migrate: migrate, def: addDef };
})();


/* ===== أيقونة المخزن في السوق ===== */
(function () {
  var t = setInterval(function () {
    try {
      if (!window.PAINTED || !window.PAINTED.granary) return;
      if (typeof IMGS === 'undefined' || !IMGS) return;
      if (IMGS.store) { clearInterval(t); return; }
      var im = new Image();
      im.onload = function () { IMGS.store = im; };
      im.src = window.PAINTED.granary;
      clearInterval(t);
    } catch (e) { }
  }, 500);
})();

/* ===== stage 1: top bar + neighbour strip styled after the old game ===== */
(function () {
  var st = document.getElementById('hudTune');
  if (!st) { st = document.createElement('style'); st.id = 'hudTune'; document.head.appendChild(st); }
  st.textContent += `
  #hud{padding:calc(env(safe-area-inset-top) + 4px) 5px 0}
  #hud .row:first-child{direction:rtl;gap:5px;align-items:flex-start}
  #farmname{order:1;flex:0 1 auto;min-width:96px;max-width:38vw;height:30px;line-height:26px;font-size:13px;background:linear-gradient(#f7e6bb,#dfc08a 60%,#c9a468);border:2px solid #7d4f1d;border-radius:8px;box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.35);color:#5a3410;padding:0 8px}
  #lvl{order:2}
  #xpwrap{order:3;flex:1 1 auto;min-width:90px}
  #goldbar{order:4}
  #coinbar{order:5}
  #hud .bar{height:26px;border:2px solid #7d4f1d;border-radius:9px;background:linear-gradient(#f7e6bb,#d9b979);box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.3);color:#4a2a0c;font-weight:900}
  #xpbar{height:22px;border-radius:11px;background:linear-gradient(#cfe6a0,#a8cf6c);position:relative;overflow:hidden}
  #xpfill{background:linear-gradient(#8ed13f,#4f9a1c);box-shadow:inset 0 1px 0 #c8f08a}
  #xptxt{direction:ltr;unicode-bidi:isolate;font-size:11px;color:#2f4a10;text-shadow:0 1px 0 #eaf8c8}
  #hud .row:nth-child(2){position:absolute;top:34px;right:6px;left:auto;height:auto;justify-content:flex-end;gap:4px;flex-direction:row-reverse}
  #moregold{height:18px;font-size:10.5px;padding:0 8px;border-radius:0 0 9px 9px;border-top:0;background:linear-gradient(#b98a4e,#8a5a22);color:#ffeec2;box-shadow:0 2px 0 #5f3a12}
  #moregold i{color:#ffd23a}
  #nbrwrap{margin-top:0;background:linear-gradient(#c79a5d,#a3743c);border:2px solid #6b4416;border-radius:10px 10px 0 0;box-shadow:inset 0 1px 0 #e3c491,0 -2px 8px rgba(0,0,0,.28)}
  #nbr{gap:4px}
  #nbr .nb{background:linear-gradient(#f8e9c4,#e0c48f);border:2px solid #7d4f1d;border-radius:8px;min-width:56px;box-shadow:inset 0 1px 0 #fff8e2,0 2px 0 #6b4416}
  #nbr .nb span{font-size:10px;color:#4a2a0c;font-weight:900}
  #nbr .nb small{color:#6b4416}
  .narr{background:linear-gradient(#c79a5d,#8a5a22);border:2px solid #6b4416;border-radius:8px}
`;
})();

/* ===== NPC neighbours: in-world farm characters (not real users) ===== */
(function () {
  const HF = window.__hf;
  if (!HF || window.__npcReady) return;
  window.__npcReady = true;

  const NPCS = [
    { id: 'npc1', name: 'عم رجب', farm: 'مزرعة النخيل', lvl: 24, seed: 11, av: 3 },
    { id: 'npc2', name: 'أم خيرية', farm: 'مزرعة البركة', lvl: 19, seed: 27, av: 5 },
    { id: 'npc3', name: 'حسن الفلاح', farm: 'أرض الحسن', lvl: 31, seed: 43, av: 7 },
    { id: 'npc4', name: 'ستيتة', farm: 'مزرعة الورد', lvl: 15, seed: 59, av: 9 },
    { id: 'npc5', name: 'عبده', farm: 'مزرعة الخير', lvl: 22, seed: 71, av: 2 },
    { id: 'npc6', name: 'زينب', farm: 'مزرعة الشمس', lvl: 12, seed: 87, av: 6 }
  ];
  const byId = {}; NPCS.forEach(n => byId[n.id] = n);

  const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  function npcFarm(n) {
    const R = rnd(n.seed);
    const t = now();
    const N = PC * PC;
    const plots = Array.from({ length: N }, () => ({ open: false, crop: null, t: 0, wet: 0 }));
    const ids = Object.keys(CROP).filter(k => CROP[k].lvl <= n.lvl);
    for (let i = 0; i < N; i++) {
      plots[i].open = true;
      if (R() < 0.92) {
        const cid = ids[Math.floor(R() * ids.length)];
        plots[i].crop = cid;
        plots[i].t = t - Math.floor(CROP[cid].time * 1000 * (0.15 + R() * 0.8));
        plots[i].wet = R() < 0.45 ? 1 : 0;
      }
    }
    return {
      v: 4, player: n.name, av: null, house: 0, land: [0, 0, 12, 12], landN: 0, pen: null, pens: null, fences: [],
      name: n.farm, coins: 1200 + n.lvl * 340, gold: 1 + (n.lvl % 4), xp: n.lvl * 40, level: n.lvl,
      plots, barn: {}, prod: {}, animals: [], builds: [], decor: [], gift: 0,
      stats: { planted: 0, harvested: 0, earned: 0, bought: 0 }, claimed: {}, nbr: {}, hand: null, created: t
    };
  }

  const dayKey = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  let rec = {};
  try { rec = JSON.parse(localStorage.getItem('hf_npc') || '{}'); } catch (e) { rec = {}; }
  if (rec.day !== dayKey()) rec = { day: dayKey(), acts: {}, total: 0 };
  const saveRec = () => { try { localStorage.setItem('hf_npc', JSON.stringify(rec)); } catch (e) { } };
  const MAXTOTAL = 6;
  const actLeft = id => (rec.acts[id] || []).length < 4 && rec.total < MAXTOTAL;

  function cards() {
    const w = document.getElementById('nbr'); if (!w) return;
    if (w.querySelector('.nb.npc')) return;
    NPCS.forEach(n => {
      const d = document.createElement('div');
      d.className = 'nb npc';
      d.innerHTML = '<i><svg viewBox="0 0 48 48"><use href="#i-star"/></svg><b>' + n.lvl + '</b></i>';
      try { const cv = avatar(n.av, 38, 36); cv.style.cssText = 'width:38px;height:36px'; d.appendChild(cv); } catch (e) { }
      const s = document.createElement('span'); s.textContent = n.name; d.appendChild(s);
      const sm = document.createElement('small'); sm.textContent = actLeft(n.id) ? 'زور' : 'خلصت'; d.appendChild(sm);
      d.onclick = () => visitNpc(n.id);
      w.appendChild(d);
    });
  }
  function watch() {
    const w = document.getElementById('nbr'); if (!w) return setTimeout(watch, 500);
    new MutationObserver(() => setTimeout(cards, 0)).observe(w, { childList: true });
    cards();
  }
  watch();

  let keep = null;
  function render() { try { HF.layoutAnimals(); } catch (e) { } try { HF.fitView(); } catch (e) { } try { HF.set(() => { }); } catch (e) { } }
  function banner(n) {
    let b = document.getElementById('npcBanner');
    if (!b) { b = document.createElement('div'); b.id = 'npcBanner'; document.body.appendChild(b); }
    const acts = rec.acts[n.id] || [];
    const btn = (k, label) => {
      const e = document.createElement('button');
      e.textContent = label + (acts.indexOf(k) >= 0 ? ' ✓' : '');
      e.disabled = acts.indexOf(k) >= 0 || !actLeft(n.id);
      e.onclick = () => act(n, k); return e;
    };
    b.innerHTML = '<div class="t">' + n.farm + ' — ' + n.name + ' · مستوى ' + n.lvl + '</div>';
    const row = document.createElement('div'); row.className = 'r';
    row.appendChild(btn('water', '💧 اسقي'));
    row.appendChild(btn('weed', '🌿 انزع حشيش'));
    row.appendChild(btn('pest', '🐛 ساعد ضد الحشرات'));
    row.appendChild(btn('steal', '🧺 اسرق حاجة'));
    b.appendChild(row);
    const back = document.createElement('button'); back.className = 'bk'; back.textContent = 'ارجع لمزرعتك';
    back.onclick = leave; b.appendChild(back);
    b.style.display = 'block';
  }
  function act(n, k) {
    const acts = rec.acts[n.id] = rec.acts[n.id] || [];
    if (acts.indexOf(k) >= 0 || !actLeft(n.id)) { toast('خلاص، جرب بكرة'); return; }
    acts.push(k); rec.total++; saveRec();
    const S = HF.S();
    const me = keep || S;
    if (k === 'water') { (S.plots || []).forEach(p => { if (p.open && p.crop) p.wet = 1; }); me.coins += 6; me.xp += 2; toast('سقيت زرعه. +6 عملة'); }
    else if (k === 'weed') { me.coins += 4; me.xp += 2; toast('نضفت الحشيش. +4 عملة'); }
    else if (k === 'pest') { me.coins += 8; me.xp += 3; toast('ساعدته ضد الحشرات. +8 عملة'); }
    else { const got = window.__stealFrom ? window.__stealFrom(n.id, S.plots) : null; if (!got) { acts.pop(); rec.total--; saveRec(); banner(n); toast('مفيش حاجة ناضجة تسرقها'); return; } me.barn = me.barn || {}; me.barn[got.crop] = (me.barn[got.crop] || 0) + got.n; toast('خدت ' + got.n + ' ' + got.name + ' من أرضه'); }
    render(); banner(n); cards();
  }
  function visitNpc(id) {
    const n = byId[id]; if (!n || window.__visit) return;
    keep = JSON.parse(JSON.stringify(HF.S()));
    window.__visit = true;
    const S = HF.S();
    Object.keys(S).forEach(k => delete S[k]);
    Object.assign(S, npcFarm(n));
    document.body.classList.add('visiting');
    render(); try { HF.cam.s = 1.5; HF.clampCam(); } catch (e) { }
    banner(n);
    toast('بتزور ' + n.farm);
  }
  function leave() {
    if (!window.__visit || !keep) return;
    const S = HF.S();
    Object.keys(S).forEach(k => delete S[k]);
    Object.assign(S, keep);
    keep = null; window.__visit = false;
    document.body.classList.remove('visiting');
    const b = document.getElementById('npcBanner'); if (b) b.style.display = 'none';
    render(); cards();
  }
  const st = document.createElement('style');
  st.textContent = '#npcBanner{position:fixed;left:8px;right:8px;bottom:12px;z-index:40;display:none;background:linear-gradient(#7b4b17,#5a3410);border:3px solid #e8c878;border-radius:14px;padding:8px 10px;color:#fff6d8;font:800 14px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;text-align:center;direction:rtl;box-shadow:0 6px 18px rgba(0,0,0,.4)}'
      + '#npcBanner .t{font-size:13px;margin-bottom:6px;color:#ffe9b0}'
      + '#npcBanner .r{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}'
      + '#npcBanner button{font:inherit;font-size:12px;padding:6px 10px;border-radius:10px;border:2px solid #f6e3b6;background:linear-gradient(#c99552,#9a6a2c);color:#fff;box-shadow:0 2px 0 #4a2a0c}'
      + '#npcBanner button:disabled{opacity:.45}'
      + '#npcBanner .bk{margin-top:8px;background:#b8452c;border-color:#fff;padding:5px 18px}'
      + '#nbr .nb.npc{outline:2px solid #ffd23a}';
  document.head.appendChild(st);
  window.__npc = { NPCS, visitNpc, leave, cards };
})();

/* ===== stage 2: shop window + tool palette styled after the old game ===== */
(function () {
  var st = document.getElementById('mzrStage2');
  if (!st) { st = document.createElement('style'); st.id = 'mzrStage2'; document.head.appendChild(st); }
  st.textContent += `
  #ov .dlg:has(.grid){width:min(96vw,660px);max-width:660px;border-radius:14px 14px 10px 10px;border-color:#8a5a22;box-shadow:0 10px 30px rgba(0,0,0,.45)}
  #ov .dlg:has(.grid)::before{content:'';display:block;height:16px;margin:-1px -1px 0;border-radius:12px 12px 0 0;
    background:repeating-linear-gradient(90deg,#d33a2a 0 14px,#f7e6bb 14px 28px);
    box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}
  #ov .dlg:has(.grid) h2{background:linear-gradient(#f3dfae,#dcbe86);border-bottom:2px solid #b98a4e}
  .tabs{gap:3px;padding:6px 6px 0;background:transparent}
  .tab{background:linear-gradient(#fdf3d8,#e8d3a6);border:2px solid #b98a4e;border-bottom:0;color:#5a3410;
    border-radius:9px 9px 0 0;font-size:11px;padding:4px 1px 3px}
  .tab.on{background:linear-gradient(#ffc94a,#e8951a);border-color:#b86c0c;color:#4a2200;transform:translateY(1px)}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  @media (min-width:520px){ .grid{grid-template-columns:repeat(4,minmax(0,1fr))} }
  .card{background:linear-gradient(#fffdf3,#f7edd2);border:2px solid #cbb083;border-radius:12px;min-height:150px;
    box-shadow:inset 0 1px 0 #fff,0 2px 0 #c9a468}
  .card .lv{position:absolute;top:4px;left:4px;background:radial-gradient(#7fc4ee,#2b7fb8);border:2px solid #fff;
    color:#fff;border-radius:50%;width:20px;height:20px;line-height:16px;padding:0;font-size:10.5px;box-shadow:0 1px 2px rgba(0,0,0,.3)}
  .card .buy{background:linear-gradient(#7ed957,#3f9a1a);border:2px solid #2f7412;color:#fff;border-radius:8px;
    box-shadow:0 2px 0 #265c0d;font-size:11.5px;padding:4px 6px;margin-top:auto;width:100%}
  .card .buy.gray{background:linear-gradient(#cfcfcf,#9a9a9a);border-color:#7a7a7a;box-shadow:0 2px 0 #6a6a6a}
  .card h4{font-size:12.5px}
  .card p{font-size:10px;line-height:1.25;max-height:2.6em;overflow:hidden}
  #tools{background:linear-gradient(#c08b4f,#8a5a22);border:2px solid #6b4416;border-radius:12px;box-shadow:inset 0 1px 0 #e3c491,0 3px 8px rgba(0,0,0,.4)}
  .tb{background:linear-gradient(#fff6d8,#e3c893);border:1px solid #9d6a2f;border-radius:7px}
  .tb.sel{background:linear-gradient(#ffe08a,#f0b429);border-color:#b86c0c;box-shadow:0 0 0 2px #fff6d8 inset}
  #zoomrow .zb{background:linear-gradient(#c79a5d,#8a5a22);border:2px solid #6b4416;border-radius:9px;box-shadow:inset 0 1px 0 #e3c491}
  `;
  return { ok: 1 };
})();

/* ===== mechanics: data tables, daily XP cap, real stealing rules ===== */
(function () {
  const HF = window.__hf;
  if (!HF || window.__mechReady) return;
  window.__mechReady = true;

  const DATA = window.MZR_DATA = {
    crops: [
      { id: 'clover', n: 'برسيم', lvl: 1, buy: 15, hours: 4, sell: 20 },
      { id: 'grape', n: 'عنب أخضر', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'peach', n: 'دراق', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'pineapple', n: 'أناناس', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'wheat', n: 'قمح', lvl: 3, buy: 35, hours: 12, sell: 48 },
      { id: 'grass', n: 'عشب', lvl: 4, buy: 15, hours: 1, sell: 17 },
      { id: 'corn', n: 'ذرة', lvl: 5, buy: 60, hours: 20, sell: 80 },
      { id: 'cucumber', n: 'خيار', lvl: 6, buy: 36, hours: 6, sell: 45 },
      { id: 'cactus', n: 'صبّار', lvl: 6, buy: 60, hours: 10, sell: 69 },
      { id: 'mushroom', n: 'فطر', lvl: 8, buy: 75, hours: 8, sell: 84 },
      { id: 'coffee', n: 'شجرة بن', lvl: 8, buy: 110, hours: 6, sell: 117 },
      { id: 'cactusflower', n: 'صبّار مزهر', lvl: 9, buy: 125, hours: 12, sell: 137 },
      { id: 'lavender', n: 'خزامى', lvl: 12, buy: 45, hours: 6, sell: 51 },
      { id: 'rice', n: 'أرز', lvl: 15, buy: 95, hours: 14, sell: 110 },
      { id: 'sugarcane', n: 'قصب السكر', lvl: 22, buy: 105, hours: 12, sell: 120 },
      { id: 'watermelon', n: 'بطيخ', lvl: 29, buy: 185, hours: 9, sell: 199 },
      { id: 'beans', n: 'فول', lvl: 30, buy: 370, hours: 14, sell: 383 },
      { id: 'leek', n: 'كراث', lvl: 30, buy: 350, hours: 16, sell: 365 },
      { id: 'sunflower', n: 'عبّاد الشمس', lvl: 31, buy: 215, hours: 15, sell: 231 },
      { id: 'tulip', n: 'توليب', lvl: 31, buy: 215, hours: 15, sell: 231 },
      { id: 'lettuce', n: 'خس', lvl: 35, buy: 160, hours: 8, sell: 170 },
      { id: 'tea', n: 'شاي', lvl: 38, buy: 110, hours: 12, sell: 126 },
      { id: 'dates', n: 'تمر', lvl: 43, buy: 160, hours: 18, sell: 180 },
      { id: 'pepper', n: 'فلفل أحمر', lvl: 60, buy: 740, hours: 14, sell: 765 }
    ],
    animals: [
      { id: 'bull', n: 'ثور فرنسي', lvl: 5, price: 2000, secs: 90, prod: 'لحم', sell: 20 },
      { id: 'cow', n: 'بقرة هولندية', lvl: 7, price: 2500, secs: 60, prod: 'حليب', sell: 25 },
      { id: 'rabbit', n: 'أرنب أنجورا', lvl: 8, price: 3500, secs: 90, prod: 'فرو', sell: 94 },
      { id: 'buffalo', n: 'جاموس', lvl: 9, price: 3000, secs: 75, prod: 'حليب جاموس', sell: 49 },
      { id: 'sheep', n: 'خروف', lvl: 12, price: 3000, secs: 90, prod: 'صوف', sell: 63 },
      { id: 'peacock', n: 'طاووس', lvl: 15, price: 10500, secs: 90, prod: 'ريش', sell: 126 },
      { id: 'ostrich', n: 'نعامة', lvl: 18, price: 4000, secs: 90, prod: 'ريش النعام', sell: 45 },
      { id: 'ram', n: 'كبش الأضحية', lvl: 30, price: 24000, secs: 120, prod: 'لحم ضأن', sell: 450 },
      { id: 'deer', n: 'غزال', lvl: 31, price: 28000, secs: 180, prod: 'لحم غزال', sell: 423 },
      { id: 'alpaca', n: 'ألبكة', lvl: 35, price: 25000, secs: 90, prod: 'صوف ألبكة', sell: 205 },
      { id: 'camel', n: 'جمل بني', lvl: 41, price: 50000, secs: 90, prod: 'حليب جمل', sell: 115 }
    ],
    factories: [
      { n: 'قن دجاج', lvl: 5, price: 900, secs: 120, prod: 'بيض', sell: 102 },
      { n: 'عصّارة', lvl: 6, price: 2500, secs: 60, prod: 'عصير عنب', sell: 126 },
      { n: 'آلة قهوة', lvl: 8, price: 3500, secs: 35, prod: 'قهوة موكا', sell: 177 },
      { n: 'آلة عطور', lvl: 12, price: 4000, secs: 50, prod: 'عطر', sell: 80 },
      { n: 'حليب ماعز', lvl: 15, price: 6000, secs: 70, prod: 'لبن بالبطيخ', sell: 276 },
      { n: 'مصنع كتشب', lvl: 16, price: 3000, secs: 45, prod: 'كتشب', sell: 55 },
      { n: 'معمل مربى', lvl: 20, price: 7000, secs: 60, prod: 'مربى أناناس', sell: 135 },
      { n: 'عصّارة قصب', lvl: 24, price: 8000, secs: 70, prod: 'سكر', sell: 138 },
      { n: 'آلة حلوى', lvl: 26, price: 9000, secs: 80, prod: 'حلوى الدراق', sell: 284 },
      { n: 'رزم الزهور', lvl: 27, price: 9000, secs: 60, prod: 'باقة أقحوان', sell: 251 },
      { n: 'آلة تغليف', lvl: 38, price: 12500, secs: 45, prod: 'فطر مغلف', sell: 100 },
      { n: 'آلة الشاي', lvl: 40, price: 15000, secs: 60, prod: 'شاي', sell: 166 },
      { n: 'معصرة زيت', lvl: 45, price: 30000, secs: 45, prod: 'زيت التمر', sell: 220 },
      { n: 'فرن البيتزا', lvl: 55, price: 80000, secs: 80, prod: 'بيتزا', sell: 1095 }
    ],
    land: [
      { n: 7, lvl: 5, price: 10000 }, { n: 8, lvl: 7, price: 20000 }, { n: 9, lvl: 9, price: 30000 },
      { n: 10, lvl: 11, price: 50000 }, { n: 11, lvl: 13, price: 70000 }, { n: 12, lvl: 15, price: 90000 },
      { n: 13, lvl: 17, price: 120000 }, { n: 14, lvl: 19, price: 150000 }, { n: 15, lvl: 21, price: 180000 },
      { n: 16, lvl: 23, price: 230000 }, { n: 17, lvl: 25, price: 300000 }, { n: 18, lvl: 27, price: 500000 }
    ],
    buildings: { sprinkler: 5000, greenhouse: 20000, secondField: 900000, castle: 3000 },
    xpCaps: [[1, 5, 150], [6, 10, 300], [11, 15, 450], [16, 20, 600], [21, 25, 750], [26, 999, 900]]
  };

  const dayKey = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const capFor = lvl => { const r = DATA.xpCaps.find(x => lvl >= x[0] && lvl <= x[1]); return r ? r[2] : 900; };
  let xpRec = {};
  try { xpRec = JSON.parse(localStorage.getItem('hf_xpcap') || '{}'); } catch (e) { xpRec = {}; }
  if (xpRec.day !== dayKey()) xpRec = { day: dayKey(), got: 0 };
  window.__xpCap = { used: () => xpRec.got, cap: () => capFor(HF.S().level || 1) };
  const addXp0 = HF.addXp;
  HF.addXp = function (n) {
    if (!n || n < 0) return addXp0.apply(null, arguments);
    const left = capFor(HF.S().level || 1) - xpRec.got;
    if (left <= 0) { try { toast('وصلت سقف الخبرة بتاع النهاردة، كمل بكرة'); } catch (e) { } return; }
    const give = Math.min(n, left);
    xpRec.got += give;
    try { localStorage.setItem('hf_xpcap', JSON.stringify(xpRec)); } catch (e) { }
    return addXp0.call(HF, give);
  };

  let st = {};
  try { st = JSON.parse(localStorage.getItem('hf_steal') || '{}'); } catch (e) { st = {}; }
  const saveSt = () => { try { localStorage.setItem('hf_steal', JSON.stringify(st)); } catch (e) { } };

  window.__stealFrom = function (npcId, plots) {
    const rec = st[npcId] = st[npcId] || {};
    const t = now();
    for (let i = 0; i < plots.length; i++) {
      const p = plots[i];
      if (!p.open || !p.crop) continue;
      const c = CROP[p.crop]; if (!c) continue;
      if (t - (p.t || 0) < c.time * 1000) continue;
      const cyc = String(p.t || 0);
      if (rec[i] === cyc) continue;
      const cap = 8;
      const take = Math.min(cap, 1 + Math.floor(Math.random() * 10));
      rec[i] = cyc; saveSt();
      return { crop: p.crop, name: c.name, n: take, plot: i };
    }
    return null;
  };

  window.__mech = { DATA, capFor, xpUsed: () => xpRec.got };
})();

/* ===== shop data: add the 24-crop table from the original game ===== */
(function () {
  const D = window.MZR_DATA;
  if (!D || window.__shopDataReady || typeof CROPS === 'undefined') return;
  window.__shopDataReady = true;

  /* art kind per crop id (we reuse the painted crop art we already have) */
  const KIND = {
    clover: 'clover', grape: 'tomato', peach: 'carrot', pineapple: 'pumpkin', wheat: 'wheat',
    grass: 'clover', corn: 'corn', cucumber: 'cucumber', cactus: 'lavender', mushroom: 'pumpkin',
    coffee: 'corn', cactusflower: 'lavender', lavender: 'lavender', rice: 'wheat',
    sugarcane: 'corn', watermelon: 'pumpkin', beans: 'clover', leek: 'carrot',
    sunflower: 'lavender', tulip: 'lavender', lettuce: 'clover', tea: 'lavender',
    dates: 'carrot', pepper: 'tomato'
  };
  const have = {}; CROPS.forEach(c => have[c.id] = true);
  D.crops.forEach(c => {
    if (have[c.id]) return;
    const kind = KIND[c.id] || 'clover';
    const secs = Math.max(45, Math.round(c.hours * 60));   /* 1 spec hour = 1 minute of play */
    CROPS.push({
      id: c.id, name: c.n, lvl: c.lvl, cost: c.buy, time: secs, sell: c.sell,
      xp: Math.max(2, Math.round((c.sell - c.buy) / 2)), kind, cat: 'محصول'
    });
    CROP[c.id] = CROPS[CROPS.length - 1];
  });
  CROPS.sort((a, b) => (a.lvl - b.lvl) || (a.time - b.time));
  window.__cropCount = () => CROPS.length;
})();

/* ===== stage 3: panels and dialogs styled after the old game ===== */
(function () {
  var st = document.getElementById('mzrStage3');
  if (!st) { st = document.createElement('style'); st.id = 'mzrStage3'; document.head.appendChild(st); }
  st.textContent += `
  #ov .dlg{background:linear-gradient(#fdf3d8,#f3e3bd);border:3px solid #8a5a22;border-radius:14px;
    box-shadow:inset 0 2px 0 #fff9e6,0 12px 34px rgba(0,0,0,.5);padding:0 0 8px}
  #ov .dlg h2{margin:0;padding:7px 42px;font-size:16px;color:#5a3410;text-align:center;
    background:linear-gradient(#f7e6bb,#dfc08a);border-bottom:3px solid #b98a4e;border-radius:11px 11px 0 0;
    text-shadow:0 1px 0 #fff8e2}
  #ov .dlg .x{position:absolute;top:-6px;left:-6px;width:34px;height:34px;border-radius:50%;
    background:radial-gradient(#e8543c,#b3231a);border:3px solid #fff3d0;color:#fff;font:900 20px/1 system-ui;
    box-shadow:0 3px 8px rgba(0,0,0,.45);z-index:3}
  #ov .dlg .wallet{margin:6px 10px 2px;justify-content:center}
  #ov .dlg .body{padding:6px 10px 2px}
  #ov .dlg .msg{padding:10px 14px;font-weight:800;color:#4a2a0c;text-align:center;font-size:14px}
  #ov .dlg .it{background:linear-gradient(#fffdf3,#f7edd2);border:2px solid #d3b278;border-radius:10px;
    padding:6px 8px;margin:6px 0;box-shadow:inset 0 1px 0 #fff}
  #ov .dlg .it2{border-bottom:1px dashed #cbb083;color:#4a2a0c}
  #ov .dlg .foot{padding:8px 10px 4px;display:flex;gap:8px;justify-content:center}
  #ov .dlg .buy{background:linear-gradient(#7ed957,#3f9a1a);border:2px solid #2f7412;color:#fff;border-radius:9px;
    box-shadow:0 2px 0 #265c0d;font-weight:900;font-size:13px;padding:6px 12px}
  #ov .dlg .buy.gray{background:linear-gradient(#d8d8d8,#a8a8a8);border-color:#8a8a8a;box-shadow:0 2px 0 #7a7a7a;color:#4a4a4a}
  #ov .dlg .buy.alt{background:linear-gradient(#8ec3f0,#3d7fbf);border-color:#2c5f93;box-shadow:0 2px 0 #234c76}
  #ov .dlg .list{max-height:58vh;overflow:auto}
  `;
  return { ok: 1 };
})();

/* ===== store window: pager (صفحة N + arrows) and a working search box ===== */
(function () {
  if (window.__storeReady) return;
  window.__storeReady = true;
  const PER = 8;
  let page = 0, q = '';

  function cards() { return [...document.querySelectorAll('#ov .dlg .grid > .card')]; }

  function apply() {
    const grid = document.querySelector('#ov .dlg .grid'); if (!grid) return;
    const all = cards();
    const norm = s => (s || '').replace(/[\u064B-\u065F]/g, '');
    all.forEach(c => { c.dataset.mzHide = (!q || norm(c.textContent).indexOf(norm(q)) >= 0) ? '' : '1'; });
    const shown = all.filter(c => c.dataset.mzHide !== '1');
    const pages = Math.max(1, Math.ceil(shown.length / PER));
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;
    shown.forEach((c, i) => { c.style.display = (i >= page * PER && i < (page + 1) * PER) ? '' : 'none'; });
    all.filter(c => c.dataset.mzHide === '1').forEach(c => { c.style.display = 'none'; });

    let foot = document.querySelector('#ov .mzFoot');
    if (!foot) {
      foot = document.createElement('div'); foot.className = 'mzFoot';
      const body = document.querySelector('#ov .dlg .body') || grid.parentNode;
      body.parentNode.insertBefore(foot, body.nextSibling);
      foot.addEventListener('click', e => {
        const d = e.target.getAttribute && e.target.getAttribute('data-mz');
        if (d === 'next') { page++; apply(); }
        else if (d === 'prev') { page--; apply(); }
      });
    }
    foot.innerHTML = '<button class="mzArrow" data-mz="prev"' + (page <= 0 ? ' disabled' : '') + '>‹</button>'
      + '<span class="mzPage">صفحة ' + (page + 1) + '</span>'
      + '<button class="mzArrow" data-mz="next"' + (page >= pages - 1 ? ' disabled' : '') + '>›</button>';
  }

  function addSearch() {
    const tabs = document.querySelector('#ov .dlg .tabs');
    if (!tabs || document.querySelector('#ov .mzSearch')) return;
    const wrap = document.createElement('div'); wrap.className = 'mzSearchWrap';
    const inp = document.createElement('input'); inp.className = 'mzSearch'; inp.placeholder = 'ابحث…';
    inp.oninput = () => { q = inp.value.trim(); page = 0; apply(); };
    wrap.appendChild(inp);
    tabs.parentNode.insertBefore(wrap, tabs);
  }

  let lastSig = '', tick = 0;
  function scan() {
    const grid = document.querySelector('#ov .dlg .grid'); if (!grid) { lastSig = ''; return; }
    const sig = grid.children.length + '|' + (grid.firstElementChild ? grid.firstElementChild.textContent.slice(0, 24) : '');
    if (sig === lastSig) return;
    lastSig = sig; addSearch(); page = 0; apply();
  }
  const mo = new MutationObserver(() => { clearTimeout(tick); tick = setTimeout(scan, 60); });
  mo.observe(document.body, { childList: true, subtree: true });

  const st = document.createElement('style');
  st.textContent = `
  #ov .mzSearchWrap{padding:6px 8px 0}
  #ov .mzSearch{width:100%;box-sizing:border-box;border:2px solid #b98a4e;border-radius:9px;padding:6px 10px;
    font:800 13px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;background:#fffdf3;color:#4a2a0c;direction:rtl}
  #ov .mzFoot{display:flex;align-items:center;justify-content:center;gap:14px;padding:6px 0 2px}
  #ov .mzArrow{width:38px;height:32px;border-radius:9px;border:2px solid #b86c0c;background:linear-gradient(#ffc94a,#e8951a);
    color:#5a2c00;font:900 18px/1 system-ui;box-shadow:0 2px 0 #a86a08}
  #ov .mzArrow:disabled{opacity:.4}
  #ov .mzPage{font:900 12.5px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;color:#5a3410}
  `;
  document.head.appendChild(st);
})();

/* ===== top-bar mission strip (like the old game's quest banner) ===== */
(function () {
  if (window.__questReady) return;
  window.__questReady = true;
  if (typeof GOALS === 'undefined' || typeof goalVal !== 'function') return;

  const el = document.createElement('div');
  el.id = 'mzQuest';
  el.onclick = () => { try { openGoals(); } catch (e) { } };
  document.body.appendChild(el);

  function tick() {
    const HF = window.__hf; if (!HF) return;
    const S = HF.S();
    const g = GOALS.find(x => !(S.claimed || {})[x.id]);
    if (!g) { el.style.display = 'none'; return; }
    const v = Math.min(g.n, goalVal(g));
    el.innerHTML = '<b>' + g.t + '</b><i>' + v + ' / ' + g.n + '</i>';
    el.style.display = 'block';
  }
  setInterval(tick, 2500); tick();

  const st = document.createElement('style');
  st.textContent = `
  #mzQuest{position:absolute;top:66px;left:50%;transform:translateX(-50%);z-index:6;max-width:58vw;cursor:pointer;
    background:linear-gradient(#f7e6bb,#dcbe86);border:2px solid #7d4f1d;border-radius:9px;
    box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.35);
    padding:3px 9px;font:800 11.5px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;color:#5a3410;direction:rtl}
  #mzQuest b{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #mzQuest i{display:block;font-style:normal;font-size:10.5px;color:#7a4a20}
  `;
  document.head.appendChild(st);
})();

/* ---------- stage 9: wooden top bar + painted soil (no external art) ---------- */
(function(){
  try{
    var old=document.getElementById('hudTune2'); if(old) old.remove();
    var st=document.createElement('style'); st.id='hudTune2';
    st.textContent=[
    '#hud{padding:calc(env(safe-area-inset-top) + 5px) 5px 0 !important}',
    '#hud .row{display:flex !important;direction:rtl !important;gap:5px !important;align-items:center !important;justify-content:flex-start !important}',
    '#hud .row:first-child{height:32px !important}',
    '#farmname{order:1 !important;height:30px !important;line-height:26px !important;font-size:13px !important;min-width:104px !important;max-width:40vw !important;background:linear-gradient(#fdf3d2,#eccf95 55%,#d0a966) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #5f3a12,0 3px 8px rgba(0,0,0,.35) !important;color:#5a3410 !important;font-weight:900 !important;text-align:center !important;padding:0 8px !important;box-sizing:border-box !important}',
    '#lvl{order:2 !important;flex:0 0 auto !important;width:30px !important;height:30px !important;font-size:12px !important;color:#5a3410 !important;background:radial-gradient(circle at 50% 35%,#ffe98a,#f5c02a 60%,#d99908) !important;border:2px solid #7d4f1d !important;border-radius:50% !important;box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12 !important;display:flex !important;align-items:center !important;justify-content:center !important;font-weight:900 !important}',
    '#xpwrap{order:3 !important;flex:1 1 auto !important;min-width:80px !important;height:30px !important;position:relative !important}',
    '#xpbar{height:22px !important;border:2px solid #7d4f1d !important;border-radius:11px !important;background:linear-gradient(#6f8f3f,#3f5a1e) !important;box-shadow:inset 0 2px 4px rgba(0,0,0,.45) !important;position:relative !important;overflow:hidden !important}',
    '#xpfill{background:linear-gradient(#c6f07a,#8ed13f 55%,#4f9a1c) !important;box-shadow:inset 0 1px 0 #e8ffc0 !important;border-radius:9px !important}',
    '#xptxt{direction:ltr !important;unicode-bidi:isolate !important;font-size:11px !important;color:#fffbe0 !important;text-shadow:0 1px 2px rgba(0,0,0,.6) !important;font-weight:900 !important}',
    '#coinbar,#goldbar{order:4 !important;flex:0 0 auto !important;height:28px !important;min-width:64px !important;background:linear-gradient(#fdf3d2,#eccf95 55%,#d0a966) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #5f3a12 !important;color:#5a3410 !important;font-weight:900 !important;font-size:13px !important;display:flex !important;align-items:center !important;justify-content:center !important;gap:3px !important;padding:0 5px !important}',
    '#goldbar{order:5 !important;min-width:52px !important}',
    '#hud .row:nth-child(2){position:absolute !important;top:38px !important;right:6px !important;left:auto !important;height:auto !important;justify-content:flex-end !important;gap:4px !important;flex-direction:row-reverse !important}',
    '#moregold{height:19px !important;font-size:10.5px !important;padding:0 9px !important;border-radius:0 0 9px 9px !important;border:2px solid #6b4416 !important;border-top:0 !important;background:linear-gradient(#c79a5d,#8a5a22) !important;color:#ffeec2 !important;box-shadow:0 2px 0 #5f3a12 !important;font-weight:900 !important}',
    '#nbrwrap{background:linear-gradient(#d0a468,#a3743c) !important;border:2px solid #6b4416 !important;border-radius:11px 11px 0 0 !important;box-shadow:inset 0 1px 0 #ecd3a6,0 -2px 9px rgba(0,0,0,.3) !important}',
    '#nbr .nb{background:linear-gradient(#fdf3d2,#e2c894) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #6b4416 !important}',
    '#nbr .nb span{color:#4a2a0c !important;font-weight:900 !important;font-size:10px !important}',
    '#nbr .nb small{color:#6b4416 !important;font-weight:800 !important}',
    '#nbr .nb.on{background:linear-gradient(#ffe9a8,#f0c96a) !important;border-color:#a06a12 !important}',
    '.narr{background:linear-gradient(#c79a5d,#8a5a22) !important;border:2px solid #6b4416 !important;border-radius:9px !important;color:#fff3d2 !important}',
    '#bottom{background:transparent !important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
})();
(function(){
  function paintSoil(){
    try{
      if(typeof IMGS==='undefined'||!IMGS.soil) return false;
      var W=417,H=300, cv=document.createElement('canvas'); cv.width=W; cv.height=H;
      var g=cv.getContext('2d'); g.lineJoin='round'; g.lineCap='round';
      var R=Math.random;
      function dia(cx,cy,hw,hh){ g.beginPath(); g.moveTo(cx,cy-hh); g.lineTo(cx+hw,cy); g.lineTo(cx,cy+hh); g.lineTo(cx-hw,cy); g.closePath(); }
      g.fillStyle='#4a2a12'; g.beginPath(); g.moveTo(2,150); g.lineTo(208,299); g.lineTo(208,313); g.lineTo(2,164); g.closePath(); g.fill();
      g.fillStyle='#341d0b'; g.beginPath(); g.moveTo(415,150); g.lineTo(208,299); g.lineTo(208,313); g.lineTo(415,164); g.closePath(); g.fill();
      g.save(); dia(208,150,208,150); g.clip();
      var grd=g.createLinearGradient(30,10,390,290);
      grd.addColorStop(0,'#a3743f'); grd.addColorStop(.35,'#8b5c2c'); grd.addColorStop(.72,'#6d441e'); grd.addColorStop(1,'#4f2f12');
      g.fillStyle=grd; g.fillRect(0,0,W,H);
      for(var k=-6;k<=6;k++){
        var y0=150+k*24;
        g.beginPath(); g.moveTo(-60,y0-24);
        g.bezierCurveTo(110,y0-14+(R()*6-3),300,y0+16+(R()*6-3),480,y0+34);
        g.lineTo(480,y0+52);
        g.bezierCurveTo(300,y0+34+(R()*6-3),110,y0+6+(R()*6-3),-60,y0-4);
        g.closePath(); g.fillStyle='rgba(48,26,10,'+(0.16+R()*0.10).toFixed(3)+')'; g.fill();
        g.beginPath(); g.moveTo(-60,y0-26);
        g.bezierCurveTo(110,y0-18+(R()*6-3),300,y0+10+(R()*6-3),480,y0+28);
        g.strokeStyle='rgba(226,186,132,'+(0.26+R()*0.12).toFixed(3)+')'; g.lineWidth=6+R()*4; g.stroke();
      }
      for(var i=0;i<130;i++){
        var x=R()*W,y=R()*H,r=1.6+R()*4.4,a=R()*3;
        g.beginPath(); g.ellipse(x,y,r,r*.58,a,0,7); g.fillStyle='rgba(52,28,11,'+(0.10+R()*0.18).toFixed(3)+')'; g.fill();
        g.beginPath(); g.ellipse(x-1,y-1.1,r*.62,r*.34,a,0,7); g.fillStyle='rgba(240,205,158,'+(0.12+R()*0.18).toFixed(3)+')'; g.fill();
      }
      for(var s=0;s<700;s++){ g.fillStyle='rgba('+(R()<.5?'255,226,180,':'30,16,6,')+(0.03+R()*0.07).toFixed(3)+')'; g.fillRect(R()*W,R()*H,1.6,1.6); }
      var rg2=g.createLinearGradient(60,40,400,300);
      rg2.addColorStop(0,'rgba(255,228,180,.10)'); rg2.addColorStop(.55,'rgba(0,0,0,0)'); rg2.addColorStop(1,'rgba(26,12,3,.34)');
      g.fillStyle=rg2; g.fillRect(0,0,W,H);
      g.restore();
      g.save(); dia(208,150,206,148); g.strokeStyle='rgba(255,231,187,.40)'; g.lineWidth=3.4; g.stroke(); g.restore();
      g.save(); dia(208,150,208,150); g.strokeStyle='rgba(62,34,12,.8)'; g.lineWidth=3; g.stroke(); g.restore();
      IMGS.soil.src=cv.toDataURL('image/png');
      return true;
    }catch(e){ return false; }
  }
  if(!paintSoil()){ var n=0, t=setInterval(function(){ if(paintSoil()||++n>20) clearInterval(t); },250); }
})();

/* ---------- stage 10-11b: quest strip clearance, spec crop table, time-speed switch ---------- */
/* stage 10: keep the quest strip clear of dialogs and neighbour visits */
(function(){
  if(window.__mzQuestFix) return 'already';
  window.__mzQuestFix=1;
  function tick(){
    try{
      var ov=document.getElementById('ov');
      var b=document.getElementById('npcBanner');
      var modal = !!(ov && ov.classList && ov.classList.contains('show'));
      var visiting = !!(b && b.offsetParent!==null && getComputedStyle(b).display!=='none');
      var q=document.getElementById('mzQuest');
      if(q){ var want = (modal||visiting)?'none':''; if(q.style.display!==want) q.style.display=want; }
    }catch(e){}
  }
  setInterval(tick,350);
  return 'questfix';
})();

/* stage 11: spec crop table (24) + real clock with a visible test-speed switch */
(function(){
  if(window.__mzSpec11) return 'already';
  window.__mzSpec11=1;
  var SPEC=[
    {id:'clover',name:'برسيم',lvl:1,cost:15,h:4,sell:20,kind:'g:5fc22a:leaf'},
    {id:'grape',name:'عنب أخضر',lvl:3,cost:105,h:10,sell:116,kind:'g:9ad63a:vine'},
    {id:'peach',name:'دراق',lvl:3,cost:105,h:10,sell:116,kind:'g:f2a05a:bush'},
    {id:'pineapple',name:'أناناس',lvl:3,cost:105,h:10,sell:116,kind:'g:e8c53a:bush'},
    {id:'wheat',name:'قمح',lvl:3,cost:35,h:12,sell:48,kind:'g:d9b23a:leaf'},
    {id:'grass',name:'عشب',lvl:4,cost:15,h:1,sell:17,kind:'g:6ec22a:leaf'},
    {id:'corn',name:'ذرة',lvl:5,cost:60,h:20,sell:80,kind:'g:f2d13a:bush'},
    {id:'cucumber',name:'خيار',lvl:6,cost:36,h:6,sell:45,kind:'g:4fa83a:pod'},
    {id:'cactus',name:'صبّار',lvl:6,cost:60,h:10,sell:69,kind:'g:4f9a5a:leaf'},
    {id:'mushroom',name:'فطر',lvl:8,cost:75,h:8,sell:84,kind:'g:e8dcc0:bush'},
    {id:'coffee',name:'شجرة بن',lvl:8,cost:110,h:6,sell:117,kind:'g:8a4a2a:bush'},
    {id:'cactusf',name:'صبّار مزهر',lvl:9,cost:125,h:12,sell:137,kind:'g:e05a8a:bush'},
    {id:'lavender',name:'خزامى',lvl:12,cost:45,h:6,sell:51,kind:'g:9a6ae0:leaf'},
    {id:'rice',name:'أرز',lvl:15,cost:95,h:14,sell:110,kind:'g:c8d24a:leaf'},
    {id:'sugarcane',name:'قصب السكر',lvl:22,cost:105,h:12,sell:120,kind:'g:7ac24a:leaf'},
    {id:'watermelon',name:'بطيخ',lvl:29,cost:185,h:9,sell:199,kind:'g:3a9a3a:vine'},
    {id:'fava',name:'فول',lvl:30,cost:370,h:14,sell:383,kind:'g:8ac04a:pod'},
    {id:'leek',name:'كراث',lvl:30,cost:350,h:16,sell:365,kind:'g:9ad86a:leaf'},
    {id:'sunflower',name:'عبّاد الشمس',lvl:31,cost:215,h:15,sell:231,kind:'g:f2c02a:bush'},
    {id:'tulip',name:'توليب',lvl:31,cost:215,h:15,sell:231,kind:'g:e0402a:leaf'},
    {id:'lettuce',name:'خس',lvl:35,cost:160,h:8,sell:170,kind:'g:8fe05a:leaf'},
    {id:'tea',name:'شاي',lvl:38,cost:110,h:12,sell:126,kind:'g:4a8a3a:leaf'},
    {id:'date',name:'تمر',lvl:43,cost:160,h:18,sell:180,kind:'g:9a5a2a:bush'},
    {id:'pepper',name:'فلفل أحمر',lvl:60,cost:740,h:14,sell:765,kind:'g:e2362a:pod'}
  ];
  function scale(){ var s=(window.__hf&&__hf.S)?__hf.S():null; return (s && s.tms===60)?60:1; }
  function apply(){
    var f=scale();
    if(!window.__mzAB){ window.__mzAB={}; if(typeof ANIMALS!=='undefined') ANIMALS.forEach(function(a){ window.__mzAB[a.id]=a.every; }); }
    if(typeof CROPS!=='undefined'){
      CROPS.length=0;
      SPEC.forEach(function(c){
        var o={id:c.id,name:c.name,cat:'',lvl:c.lvl,cost:c.cost,time:Math.round(c.h*3600/f),sell:c.sell,xp:Math.max(1,Math.round(c.h/2)),kind:c.kind};
        CROPS.push(o); if(typeof CROP!=='undefined') CROP[o.id]=o;
      });
    }
    if(typeof ANIMALS!=='undefined'){ ANIMALS.forEach(function(a){ var b=window.__mzAB[a.id]; if(b) a.every=Math.max(1,Math.round(b/f)); }); }
    if(typeof DECOR!=='undefined'){ DECOR.forEach(function(d){ if(d.every) d.every=Math.max(1,Math.round(d.every/f)); }); }
  }
  window.__mzApplySpeed=apply;
  try{ apply(); }catch(e){}
  if(window.openSettings && !window.__mzSetWrap){
    window.__mzSetWrap=1;
    var orig=window.openSettings;
    window.openSettings=function(){
      orig.apply(this,arguments);
      try{
        var d=document.querySelector('.dlg'); if(!d) return;
        var host=d.querySelector('.set'); if(!host) return;
        var cur=scale();
        var box=document.createElement('div'); box.id='mzSpeed';
        box.innerHTML='<h3>سرعة الوقت</h3>'+
          '<div class="lg"><button class="buy '+(cur===1?'':'gray')+'" data-tms="1">الوقت الحقيقي</button>'+
          '<button class="buy '+(cur===60?'':'gray')+'" data-tms="60">سريع للاختبار ×٦٠</button></div>'+
          '<div class="src" style="padding:2px 2px 8px">الحقيقي = وقت الاسبيك بالظبط (قمح ١٢ ساعة). السريع بيقسم كل وقت على ٦٠ عشان تجرب دورة محصول بسرعة.</div>';
        var anchor=Array.prototype.slice.call(host.querySelectorAll('h3')).filter(function(h){return h.textContent.indexOf('بياناتك')>=0;})[0];
        if(anchor){ host.insertBefore(box,anchor); } else { host.appendChild(box); }
        box.querySelectorAll('[data-tms]').forEach(function(b){
          b.onclick=function(){
            var v=+b.getAttribute('data-tms');
            var S=__hf.S(); S.tms=v; try{ save(); }catch(e){}
            apply(); openSettings();
            try{ toast(v===60?'الوقت بقى سريع ×٦٠':'الوقت بقى حقيقي'); }catch(e){}
          };
        });
      }catch(e){}
    };
  }
  try{
    var st=document.createElement('style'); st.id='mzNbrFix';
    st.textContent='#nbr .nb span{font-size:11px!important;letter-spacing:0}#nbr .nb{padding-bottom:3px!important}';
    document.head.appendChild(st);
  }catch(e){}
  return 'spec11 '+SPEC.length;
})();

/* stage 11b: show growth time in hours when it is long (spec vocabulary) */
(function(){
  if(window.__mzHours) return 'already';
  window.__mzHours=1;
  function fix(){
    try{
      var ps=document.querySelectorAll('.dlg .card p');
      for(var i=0;i<ps.length;i++){
        var t=ps[i].textContent, m=t.match(/^تنمو في (\d+) د/);
        if(!m) continue;
        var mm=+m[1]; if(mm<60) continue;
        var h=mm/60, s=(Math.round(h*10)/10);
        ps[i].textContent=t.replace(/^تنمو في \d+ د( و \d+ ث)?/,'تنمو في '+s+' ساعة');
      }
    }catch(e){}
  }
  if(window.openMarket && !window.__mzOMWrap){
    window.__mzOMWrap=1;
    var om=window.openMarket;
    window.openMarket=function(){ om.apply(this,arguments); setTimeout(fix,30); };
  }
  return 'hours';
})()

;

/* stage 12: settings panel layout pass (finished-panel look) */
(function(){
  if(window.__mzSet12) return 'already';
  window.__mzSet12=1;
  try{
    var st=document.createElement('style'); st.id='mzSetCss';
    st.textContent=[
      '.dlg.mzs{max-height:calc(100vh - 8px)!important;display:flex!important;flex-direction:column!important}',
      '.dlg.mzs .set{padding:0 13px 6px!important;overflow:auto!important;flex:1 1 auto!important;min-height:0!important}',
      '.dlg.mzs .set>h3{margin:7px 0 2px!important;padding-top:6px!important;border-top:2px solid rgba(122,61,0,.16)!important;font-size:13.5px!important;text-align:right!important;color:#7a3d00!important;letter-spacing:.2px}',
      '.dlg.mzs .set>h3:first-child{margin-top:2px!important;padding-top:0!important;border-top:0!important}',
      '.dlg.mzs .row{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important;margin:0!important}',
      '.dlg.mzs .row>span{width:auto!important;flex:0 0 auto!important;font-weight:700!important;font-size:13.5px!important;color:#6b3d12!important}',
      '.dlg.mzs .row>input[type=range]{flex:1 1 auto!important;max-width:170px!important;margin:0!important}',
      '.dlg.mzs .row>input[type=checkbox]{width:22px!important;height:22px!important;margin:0 4px 0 0!important}',
      '.dlg.mzs .row>button,.dlg.mzs .row .lg>button,.dlg.mzs .mzrow .lg>button{width:142px!important;min-width:142px!important;max-width:142px!important;height:32px!important;padding:0!important;font-size:12.5px!important;line-height:1!important;border-radius:9px!important}',
      '.dlg.mzs .lg{display:flex!important;gap:6px!important;align-items:center!important;flex:0 0 auto!important;justify-content:flex-end!important;padding:0!important}',
      '.dlg.mzs .mzrow{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important}',
      '.dlg.mzs .mzrow>h3{margin:0!important;padding:0!important;border:0!important;font-size:14px!important;color:#7a3d00!important;text-align:right!important}',
      '.dlg.mzs #wh{padding:0!important}',
      '.dlg.mzs #wh>div:first-child{justify-content:space-between!important;padding:2px 2px 5px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important}',
      '.dlg.mzs #wh b{font-size:15.5px!important}',
      '.dlg.mzs .mzlb{font-size:13.5px!important;font-weight:700!important;color:#6b3d12!important}',
      '.dlg.mzs .mzdiag{font-size:11px!important;color:#8a6a45!important;padding:0 2px 3px!important;text-align:right!important;line-height:1.35}',
      '.dlg.mzs .kv{display:flex!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.12)!important;font-size:13px!important;margin:0!important}',
      '.dlg.mzs .kv>span{color:#6b3d12!important;font-weight:700!important}',
      '.dlg.mzs .src{font-size:11px!important;opacity:.72!important;margin:6px 0 0!important;text-align:right!important;line-height:1.45!important}',
      '.dlg.mzs #acc{padding:6px 0 0!important}',
      '.dlg.mzs #acc .buy,.dlg.mzs #acc button{width:100%!important;min-width:0!important;max-width:none!important;height:32px!important;margin:0 0 4px!important;font-size:12.5px!important}',
      '.dlg.mzs .foot{padding:4px 13px 8px!important}',
      '.dlg.mzs .set>.lg>button,.dlg.mzs #mzSpeed .lg>button{width:142px!important;min-width:142px!important;max-width:142px!important;height:32px!important;font-size:12.5px!important;padding:0!important}','.dlg.mzs #mzSpeed .lg{justify-content:flex-end!important;padding:2px 2px 0!important}','.dlg.mzs #mzSpeed h3{margin:9px 0 3px!important;padding-top:7px!important;border-top:2px solid rgba(122,61,0,.16)!important;font-size:14px!important;text-align:right!important;color:#7a3d00!important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
  function mergeSection(d,label){
    try{
      var hs=d.querySelectorAll('.set>h3'),h=null;
      for(var i=0;i<hs.length;i++) if(hs[i].textContent.replace(/\s+/g,'')===label) h=hs[i];
      if(!h) return;
      var lg=h.nextElementSibling;
      if(!lg || !/(^|\s)lg(\s|$)/.test(lg.className)) return;
      var row=document.createElement('div'); row.className='mzrow';
      h.parentNode.insertBefore(row,h); row.appendChild(h); row.appendChild(lg);
    }catch(e){}
  }
  function fix(){
    try{
      var d=document.querySelector('.dlg'); if(!d || !d.querySelector('.set')) return;
      d.classList.add('mzs');
      var adg=d.querySelector('#adiag'), vm=d.querySelector('#vm');
      if(adg && vm){
        var row=vm.parentNode; while(row && String(row.className).indexOf('row')<0) row=row.parentNode;
        if(row && row.parentNode){ adg.className='mzdiag'; row.parentNode.insertBefore(adg,row.nextSibling); }
      }
      var wh=d.querySelector('#wh'), top=wh && wh.firstElementChild;
      if(top && !top.querySelector('.mzlb')){
        var lb=document.createElement('span'); lb.className='mzlb'; lb.textContent='الاسم';
        top.insertBefore(lb,top.firstChild);
      }
      mergeSection(d,'اللغة');
      /* the farm stats block duplicates the farm panel; settings keeps only settings */
      try{
        var hs=d.querySelectorAll('.set>h3');
        for(var i=0;i<hs.length;i++){
          if(hs[i].textContent.replace(/\s+/g,'').indexOf('بياناتالمزرعة')===0){
            var kill=[hs[i]],nx=hs[i].nextElementSibling;
            while(nx){ kill.push(nx); nx=nx.nextElementSibling; }
            for(var k=0;k<kill.length;k++) if(kill[k].parentNode) kill[k].parentNode.removeChild(kill[k]);
            break;
          }
        }
      }catch(e){}
      /* make sure the time-scale switch is always there, even if its own hook missed */
      try{
        if(!d.querySelector('#mzSpeed') && window.__hf && __hf.S){
          var cur=(__hf.S().tms===60)?60:1;
          var box=document.createElement('div'); box.id='mzSpeed';
          box.innerHTML='<h3>سرعة الوقت</h3><div class="lg"><button class="buy '+(cur===1?'':'gray')+'" data-tms="1">الوقت الحقيقي</button><button class="buy '+(cur===60?'':'gray')+'" data-tms="60">سريع للاختبار ×٦٠</button></div><div class="src" style="padding:2px 2px 4px">الحقيقي = وقت اللعبة، السريع يقسم كل وقت على ٦٠.</div>';
          var an=null,hh=d.querySelectorAll('.set>h3');
          for(var j=0;j<hh.length;j++) if(hh[j].textContent.replace(/\s+/g,'').indexOf('بياناتك')===0) an=hh[j];
          if(an) an.parentNode.insertBefore(box,an); else d.querySelector('.set').appendChild(box);
          var bs=box.querySelectorAll('[data-tms]');
          for(var b2=0;b2<bs.length;b2++) bs[b2].onclick=function(){
            var v=+this.getAttribute('data-tms'); var S2=__hf.S(); S2.tms=v;
            try{ save(); }catch(e){}
            try{ if(window.__mzApplySpeed) window.__mzApplySpeed(); }catch(e){}
            try{ openSettings(); }catch(e){}
          };
        }
      }catch(e){}
    }catch(e){}
  }
  window.__mzSetFix=fix;
  if(window.openSettings && !window.__mzSetWrap12){
    window.__mzSetWrap12=1;
    var o=window.openSettings;
    window.openSettings=function(){ var r=o.apply(this,arguments); fix(); return r; };
  }
  try{ if(document.querySelector('.dlg .set')) fix(); }catch(e){}
  return 'set12';
})();

;

/* stage 13: store cards — compact hours + one fixed card structure */
(function(){
  if(window.__mzCard13) return 'already';
  window.__mzCard13=1;
  try{
    var st=document.createElement('style'); st.id='mzCardCss';
    st.textContent=[
      '#ov .dlg .grid .card{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;height:196px!important;min-height:196px!important;padding:7px 5px 6px!important;box-sizing:border-box!important;overflow:hidden!important}',
      '#ov .dlg .grid .card>canvas{flex:0 0 auto!important}',
      '#ov .dlg .grid .card>h4{flex:0 0 auto!important;height:19px!important;line-height:19px!important;margin:4px 0 1px!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:13px!important}',
      '#ov .dlg .grid .card>.lv{flex:0 0 auto!important;height:15px!important;line-height:15px!important;font-size:10.5px!important;margin:0!important}',
      '#ov .dlg .grid .card>p{flex:0 0 auto!important;height:16px!important;line-height:16px!important;margin:1px 0 0!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:11px!important}',
      '#ov .dlg .grid .card>button.buy{flex:0 0 auto!important;margin-top:auto!important;height:30px!important;min-height:30px!important;padding:0 4px!important;font-size:11.5px!important;width:100%!important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
  function fmtT(mm){
    if(mm<60) return mm+' دقيقة';
    var h=mm/60, r=Math.round(h*10)/10;
    if(r===Math.round(r)) return Math.round(r)+' ساعة';
    return r+' ساعة';
  }
  function fix(){
    try{
      var d=document.querySelector('#ov .dlg'); if(!d) return;
      var cards=d.querySelectorAll('.grid .card');
      for(var i=0;i<cards.length;i++){
        var ps=cards[i].querySelectorAll('p');
        for(var j=0;j<ps.length;j++){
          var t=ps[j].textContent||'';
          var m=t.match(/تنمو في (\d+) د\b/);
          if(m){ ps[j].textContent=t.replace(m[0],'تنمو في '+fmtT(+m[1])); }
        }
      }
    }catch(e){}
  }
  window.__mzCardFix=fix;
  if(window.openMarket && !window.__mzCardWrap){
    window.__mzCardWrap=1;
    var om=window.openMarket;
    window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,25); return r; };
  }
  return 'cards13';
})();

;

/* stage 14: 13 spec animals (pens, products, timers, two dinar-priced) */
(function(){
  if(window.__mzAnim14) return 'already';
  window.__mzAnim14=1;
  var SPEC=[
    {id:'bull',n:'ثور فرنسي',lvl:5,cost:2000,every:90,prod:'beef',w:58,art:'cow',desc:'لحم كل دقيقة ونص'},
    {id:'cow',n:'بقرة هولندية',lvl:7,cost:2500,every:60,prod:'milk',w:58,art:'cow',desc:'لبن كل دقيقة'},
    {id:'rabbit',n:'أرنب أنجورا',lvl:8,cost:3500,every:90,prod:'fur',w:28,art:'rabbit',desc:'وبر الأنجورا كل دقيقة ونص'},
    {id:'buffalo',n:'جاموس',lvl:9,cost:3000,every:75,prod:'bmilk',w:58,art:'cow',desc:'حليب جاموس كل دقيقة وربع'},
    {id:'sheep',n:'خروف',lvl:12,cost:3000,every:90,prod:'wool',w:38,art:'sheep',desc:'صوف كل دقيقة ونص'},
    {id:'peacock',n:'طاووس',lvl:15,cost:10500,every:90,prod:'feather',w:28,art:'chicken',desc:'ريش كل دقيقة ونص'},
    {id:'ostrich',n:'نعامة سوداء',lvl:18,cost:4000,every:90,prod:'ofeather',w:28,art:'chicken',desc:'ريش النعام كل دقيقة ونص'},
    {id:'ram',n:'كبش الأضحية',lvl:30,cost:24000,every:120,prod:'lamb',w:38,art:'sheep',desc:'لحم ضأن كل دقيقتين'},
    {id:'deer',n:'غزال',lvl:31,cost:28000,every:180,prod:'venison',w:38,art:'goat',desc:'لحم غزال كل ٣ دقايق'},
    {id:'alpaca',n:'ألبكة بيضاء',lvl:35,cost:25000,every:90,prod:'apwool',w:38,art:'sheep',desc:'صوف ألبكة كل دقيقة ونص'},
    {id:'camel',n:'جمل بني',lvl:41,cost:50000,every:90,prod:'cmilk',w:58,art:'goat',desc:'حليب جمل كل دقيقة ونص'},
    {id:'bee',n:'خلية نحل طنّان',lvl:1,cost:15,cur:'gold',every:20,prod:'honey',w:28,art:'chicken',desc:'عسل كل ٢٠ ثانية'},
    {id:'desertcow',n:'بقر صحراوي',lvl:1,cost:35,cur:'gold',every:40,prod:'milk',w:58,art:'cow',desc:'لبن كل ٤٠ ثانية'}
  ];
  var PRODS={beef:['لحم',20],bmilk:['حليب جاموس',49],feather:['ريش',126],ofeather:['ريش النعام',45],lamb:['لحم ضأن',450],venison:['لحم غزال',423],apwool:['صوف ألبكة',205],cmilk:['حليب جمل',115],honey:['عسل',5]};
  function byName(n){ for(var i=0;i<SPEC.length;i++) if(SPEC[i].n===n) return SPEC[i]; return null; }
  function apply(){
    try{
      if(typeof PRODUCTS!=='undefined') for(var k in PRODS){ if(!PRODUCTS[k]) PRODUCTS[k]={id:k,name:PRODS[k][0],sell:PRODS[k][1]}; else { PRODUCTS[k].name=PRODS[k][0]; PRODUCTS[k].sell=PRODS[k][1]; } }
      if(typeof ANIMALS!=='undefined'){
        var legacy={}; ANIMALS.forEach(function(a){ legacy[a.id]=a; });
        ANIMALS.length=0;
        SPEC.forEach(function(s){
          var o={id:s.id,name:s.n,icon:s.art,lvl:s.lvl,cost:s.cost,prod:s.prod,every:s.every,w:s.w,desc:s.desc};
          if(s.cur) o.cur=s.cur;
          ANIMALS.push(o);
          try{ if(typeof IMGS!=='undefined' && IMGS['a_'+s.art] && !IMGS['a_'+s.id]) IMGS['a_'+s.id]=IMGS['a_'+s.art]; }catch(e){}
        });
        ['chicken','goat'].forEach(function(id){ var a=legacy[id]; if(a){ a.hide=1; if(!a.every) a.every=90; ANIMALS.push(a); } });
        try{ window.__mzAB={}; ANIMALS.forEach(function(a){ window.__mzAB[a.id]=a.every; }); if(window.__mzApplySpeed) window.__mzApplySpeed(); }catch(e){}
      }
    }catch(e){}
  }
  apply();
  window.__mzAnimApply=apply;
  try{
    if(window.buyItem && !window.__mzGoldBuy){
      window.__mzGoldBuy=1;
      var bi=window.buyItem;
      window.buyItem=function(t,d){
        try{
          if(t==='animal' && d && d.cur==='gold'){
            if(S.gold < d.cost){ toast('محتاج ' + d.cost + ' دينار'); return; }
            S.gold -= d.cost; var c0=S.coins; S.coins += d.cost;
            try{ bi(t,d); } finally { S.coins = c0; }
            return;
          }
        }catch(e){}
        return bi(t,d);
      };
    }
  }catch(e){}
  function storeFix(){
    try{
      var cards=document.querySelectorAll('#ov .dlg .grid .card');
      for(var i=cards.length-1;i>=0;i--){
        var h=cards[i].querySelector('h4'); var nm=h?(h.textContent||'').replace(/^حظيرة /,''):'';
        var sp=byName(nm);
        if(/^(دجاجة|معزة)$/.test(nm)){ cards[i].parentNode.removeChild(cards[i]); continue; }
        if(sp && h && /^حظيرة /.test(h.textContent||'')){
          h.textContent=sp.n;
          var ps=cards[i].querySelectorAll('p');
          if(ps[0]) ps[0].textContent='محتاجة حظيرة';
          if(ps[1]) ps[1].textContent=sp.desc;
        }
        if(sp && sp.cur==='gold'){
          var b=cards[i].querySelector('button.buy');
          if(b) b.innerHTML='شراء <svg viewBox="0 0 34 38" style="width:13px;height:15px;vertical-align:-3px;margin:0 2px"><use href="#i-gold"/></svg>'+sp.cost;
        }
      }
    }catch(e){}
  }
  window.__mzAnimStoreFix=storeFix;
  try{
    if(window.openMarket && !window.__mzAnimWrap){
      window.__mzAnimWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(storeFix,30); return r; };
      if(window.__hf && __hf.openMarket && !__hf.openMarket.__mzW){ var of=__hf.openMarket; __hf.openMarket=function(){ var r=of.apply(this,arguments); setTimeout(storeFix,30); return r; }; __hf.openMarket.__mzW=1; }
    }
  }catch(e){}
  return 'animals14 '+SPEC.length;
})();

;

/* stage 15: spec factories (14) + compact animal card text */
(function(){
  if(window.__mzFact15) return 'already';
  window.__mzFact15=1;
  var FAC=[
    {id:'henhouse',n:'قن دجاج',lvl:5,cost:900,t:120,prod:'cegg',pn:'بيض المزرعة',sell:102,inp:'wheat',q:2,img:'hive',xp:30},
    {id:'juicer',n:'عصّارة',lvl:6,cost:2500,t:60,prod:'gjuice',pn:'عصير عنب أخضر',sell:126,inp:'grape',q:3,img:'windmill',xp:35},
    {id:'coffeem',n:'آلة صنع قهوة',lvl:8,cost:3500,t:35,prod:'mocha',pn:'قهوة موكا',sell:177,inp:'coffee',q:2,img:'windmill',xp:40},
    {id:'perfume',n:'آلة عطور',lvl:12,cost:4000,t:50,prod:'perfume',pn:'عطر',sell:80,inp:'lavender',q:3,img:'b_kitchen',xp:45},
    {id:'goatmilk',n:'حليب ماعز',lvl:15,cost:6000,t:70,prod:'melonmilk',pn:'لبن بالبطيخ',sell:276,inp:'watermelon',q:2,img:'b_kitchen',xp:50},
    {id:'ketchup',n:'مصنع الكتشب',lvl:16,cost:3000,t:45,prod:'ketchup',pn:'كتشب',sell:55,inp:'pepper',q:2,img:'b_kitchen',xp:50},
    {id:'jam',n:'معمل مربى',lvl:20,cost:7000,t:60,prod:'jam',pn:'مربى أناناس',sell:135,inp:'pineapple',q:2,img:'b_kitchen',xp:60},
    {id:'canemill',n:'عصّارة قصب السكر',lvl:24,cost:8000,t:70,prod:'sugar',pn:'سكر',sell:138,inp:'sugarcane',q:3,img:'windmill',xp:70},
    {id:'candy',n:'آلة الحلوى',lvl:26,cost:9000,t:80,prod:'candy',pn:'حلوى الدراق',sell:284,inp:'peach',q:3,img:'b_kitchen',xp:75},
    {id:'bouquet',n:'رزم الزهور',lvl:27,cost:9000,t:60,prod:'bouquet',pn:'باقة أقحوان',sell:251,inp:'tulip',q:3,img:'b_bakery',xp:75},
    {id:'packer',n:'آلة تغليف',lvl:38,cost:12500,t:45,prod:'pmush',pn:'فطر مغلف',sell:100,inp:'mushroom',q:2,img:'windmill',xp:90},
    {id:'teamill',n:'آلة الشاي',lvl:40,cost:15000,t:60,prod:'teamade',pn:'شاي',sell:166,inp:'tea',q:3,img:'windmill',xp:95},
    {id:'oilpress',n:'معصرة زيت',lvl:45,cost:30000,t:45,prod:'dtoil',pn:'زيت التمر',sell:220,inp:'date',q:3,img:'windmill',xp:110},
    {id:'pizza',n:'فرن البيتزا',lvl:55,cost:80000,t:80,prod:'pizza',pn:'بيتزا الفلفل الأحمر',sell:1095,inp:'pepper',q:3,img:'b_bakery',xp:150}
  ];
  function tstr(sec){ if(sec%60===0) return (sec/60)+' دقيقة'; if(sec<60) return sec+' ث'; return Math.round(sec/60)+' دقيقة'; }
  function apply(){
    try{
      if(typeof PRODUCTS!=='undefined') FAC.forEach(function(f){ if(!PRODUCTS[f.prod]) PRODUCTS[f.prod]={id:f.prod,name:f.pn,sell:f.sell}; });
      if(typeof BUILDS!=='undefined'){
        FAC.forEach(function(f){
          var have=null; for(var i=0;i<BUILDS.length;i++) if(BUILDS[i].id===f.id) have=BUILDS[i];
          if(have){ have.name=f.n; have.lvl=f.lvl; have.cost=f.cost; have.img=f.img; have.icon='mill'; have.desc='يعمل '+f.pn+' من '+f.inp; if(have.recipes&&have.recipes[0]){ have.recipes[0].time=f.t; } return; }
          BUILDS.push({id:f.id,name:f.n,icon:'mill',img:f.img,iw:104,ib:8,lvl:f.lvl,cost:f.cost,xp:f.xp,
            desc:f.pn+' كل '+tstr(f.t),
            recipes:[{id:f.prod,name:f.pn,in:(function(){var o={};o[f.inp]=f.q;return o})(),out:(function(){var o={};o[f.prod]=1;return o})(),time:f.t}]});
        });
      }
      if(typeof ANIMALS!=='undefined' && typeof PRODUCTS!=='undefined'){
        ANIMALS.forEach(function(a){ try{ var p=PRODUCTS[a.prod]; if(p&&a.every) a.desc=p.name+' كل '+tstr(a.every); }catch(e){} });
      }
    }catch(e){}
  }
  apply();
  window.__mzFactApply=apply;
  try{
    if(window.openMarket && !window.__mzFactWrap){
      window.__mzFactWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){ try{apply();}catch(e){} },20); return r; };
    }
  }catch(e){}
  return 'factories15 '+FAC.length;
})();

;

/* stage 16: spec land ladder (plot 7..18) + no-ellipsis card text */
(function(){
  if(window.__mzLand16) return 'already';
  window.__mzLand16=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  function tstr(sec){ if(sec%60===0) return (sec/60)+' دقيقة'; if(sec<60) return sec+' ث'; return Math.round(sec/60)+' دقيقة'; }
  try{
    if(window.plotUnlockCost && !window.__mzPlotWrap){
      window.__mzPlotWrap=1;
      var po=window.plotUnlockCost;
      window.plotUnlockCost=function(k){
        try{ if(k>=0 && k<LAND.length) return LAND[k]; }catch(e){}
        return po.apply(this,arguments);
      };
    }
  }catch(e){}
  function apply(){
    try{
      if(typeof BUILDS!=='undefined'){
        BUILDS.forEach(function(b){
          if(!b.recipes || !b.recipes[0] || !b.recipes[0].time) return;
          if(b.id==='mill'||b.id==='bakery'||b.id==='apiary'||b.id==='kitchen'||b.id==='store') return;
          b.desc='إنتاجه كل '+tstr(b.recipes[0].time);
        });
      }
    }catch(e){}
  }
  apply();
  window.__mzLandApply=apply;
  try{
    if(window.openMarket && !window.__mzLandWrap){
      window.__mzLandWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){try{apply()}catch(e){}},20); return r; };
    }
  }catch(e){}
  return 'land16 '+LAND.length;
})();

;

/* stage 17: land ladder via buyPlot wrapper (plotUnlockCost is a const, cannot be reassigned) */
(function(){
  if(window.__mzLand17) return 'already';
  window.__mzLand17=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  try{
    var ob=window.buyPlot;
    if(typeof ob==='function'){
      window.buyPlot=function(i){
        try{
          var k=0;
          try{ k=S.plots.filter(function(p,j){ return p.open && !initiallyOpen(j); }).length; }catch(e){ k=-1; }
          if(k>=0 && k<LAND.length){
            var cost=LAND[k];
            confirmBox('تشتري قطعة الأرض دي بـ '+fmt(cost)+' عملة؟','اشتري',function(){
              if(S.coins<cost){ toast('العملات مش كفاية. محتاج '+fmt(cost)); return; }
              S.coins-=cost; S.plots[i].open=true; S.stats.bought++;
              try{ dirty=true; }catch(e){}
              hud();
              try{ var xy=plotXY(i); var w=iso(xy[0]+.5,xy[1]+.5); burst(w[0],w[1],10,['#ffd23a','#7ccf3a']); addXp(10,w[0],w[1]-40); }catch(e){}
              try{ save(); }catch(e){}
            });
            return;
          }
        }catch(e){}
        return ob.apply(this,arguments);
      };
    }
  }catch(e){}
  return 'land17';
})();

;

/* stage 18: drag placed decor / trees on the farm, snap on drop, refuse invalid drops */
(function(){
  if(window.__mzDecor18) return 'already';
  window.__mzDecor18=1;
  var cv=document.querySelector('canvas');
  if(!cv) return 'no canvas';
  var di=-1, pid=null, ox=0, oy=0;
  function tileAt(sx,sy){
    try{ var w=s2w(sx,sy); var t=w2t(w[0],w[1]); return [t[0],t[1]]; }catch(e){ return null; }
  }
  function snap(v){ return Math.round(v-0.5)+0.5; }
  function decorAt(sx,sy){
    var t=tileAt(sx,sy); if(!t) return -1;
    var list=S.decor||[];
    for(var i=0;i<list.length;i++){
      var o=list[i];
      if(typeof o.x!=='number'||typeof o.y!=='number') continue;
      if(Math.abs(o.x-t[0])<=0.9 && Math.abs(o.y-t[1])<=0.9) return i;
    }
    return -1;
  }
  function plotCells(){
    var set={};
    try{
      (S.plots||[]).forEach(function(p,j){ if(!p.open) return; var c=plotXY(j); set[c[0]+','+c[1]]=1; });
    }catch(e){}
    return set;
  }
  function valid(x,y){
    var tx=Math.round(x-0.5), ty=Math.round(y-0.5);
    try{
      var L=S.land||[-12,-12,12,12];
      if(tx<L[0]||ty<L[1]||tx>L[2]||ty>L[3]) return false;
    }catch(e){}
    try{ if(plotCells()[tx+','+ty]) return false; }catch(e){}
    return true;
  }
  cv.addEventListener('pointerdown', function(e){
    try{
      if(typeof placing!=='undefined' && placing) return;
      try{ if(typeof modalOpen==='function' && modalOpen()) return; }catch(e2){}
      var rc=cv.getBoundingClientRect();
      var i=decorAt(e.clientX-rc.left, e.clientY-rc.top);
      if(i<0) return;
      di=i; pid=e.pointerId; ox=S.decor[i].x; oy=S.decor[i].y;
      cv.setPointerCapture(e.pointerId);
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }, true);
  cv.addEventListener('pointermove', function(e){
    if(di<0 || e.pointerId!==pid) return;
    try{
      var rc=cv.getBoundingClientRect();
      var t=tileAt(e.clientX-rc.left, e.clientY-rc.top);
      if(!t) return;
      var o=S.decor[di];
      o.x=snap(t[0]); o.y=snap(t[1]);
      try{ dirty=true; }catch(e2){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }, true);
  cv.addEventListener('pointerup', function(e){
    if(di<0 || e.pointerId!==pid) return;
    try{ e.stopPropagation(); e.preventDefault(); }catch(err){}
    var o=S.decor[di], ok=valid(o.x,o.y);
    if(!ok){ o.x=ox; o.y=oy; try{ toast('مش مكانها — حاجة واقفة هنا'); }catch(e3){} }
    di=-1; pid=null;
    try{ dirty=true; save(); }catch(e2){}
  }, true);
  window.__mzDecorPos=function(){ return (S.decor||[]).map(function(o){ return {id:o.id,x:o.x,y:o.y}; }); };
  return 'decor18';
})();

;

/* stage 19: decor drag v2 — document-level capture, canvas resolved lazily */
(function(){
  if(window.__mzDecor19) return 'already';
  window.__mzDecor19=1;
  var di=-1, pid=null, ox=0, oy=0, cv=null;
  function tileAt(sx,sy){ try{ var w=s2w(sx,sy); var t=w2t(w[0],w[1]); return [t[0],t[1]]; }catch(e){ return null; } }
  function snap(v){ return Math.round(v-0.5)+0.5; }
  function decorAt(sx,sy){
    var t=tileAt(sx,sy); if(!t) return -1;
    var list=S.decor||[];
    for(var i=0;i<list.length;i++){
      var o=list[i];
      if(typeof o.x!=='number'||typeof o.y!=='number') continue;
      if(Math.abs(o.x-t[0])<=0.9 && Math.abs(o.y-t[1])<=0.9) return i;
    }
    return -1;
  }
  function valid(x,y){
    var tx=Math.round(x-0.5), ty=Math.round(y-0.5);
    try{ var L=S.land||[-12,-12,12,12]; if(tx<L[0]||ty<L[1]||tx>L[2]||ty>L[3]) return false; }catch(e){}
    try{
      var bad=false;
      (S.plots||[]).forEach(function(p,j){ if(!p.open) return; var c=plotXY(j); if(c[0]===tx&&c[1]===ty) bad=true; });
      if(bad) return false;
    }catch(e){}
    return true;
  }
  function onDown(e){
    try{
      var el=e.target;
      if(!el||el.tagName!=='CANVAS') return;
      if(typeof placing!=='undefined' && placing) return;
      try{ if(typeof modalOpen==='function' && modalOpen()) return; }catch(e2){}
      var rc=el.getBoundingClientRect();
      var i=decorAt(e.clientX-rc.left, e.clientY-rc.top);
      if(i<0) return;
      cv=el; di=i; pid=e.pointerId; ox=S.decor[i].x; oy=S.decor[i].y;
      try{ cv.setPointerCapture(e.pointerId); }catch(e3){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }
  function onMove(e){
    if(di<0 || e.pointerId!==pid) return;
    try{
      var rc=cv.getBoundingClientRect();
      var t=tileAt(e.clientX-rc.left, e.clientY-rc.top);
      if(!t) return;
      var o=S.decor[di];
      o.x=snap(t[0]); o.y=snap(t[1]);
      try{ dirty=true; }catch(e2){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }
  function onUp(e){
    if(di<0 || e.pointerId!==pid) return;
    try{ e.stopPropagation(); e.preventDefault(); }catch(err){}
    var o=S.decor[di], ok=valid(o.x,o.y);
    if(!ok){ o.x=ox; o.y=oy; try{ toast('مش مكانها — فيه حاجة واقفة هنا'); }catch(e3){} }
    di=-1; pid=null; cv=null;
    try{ dirty=true; save(); }catch(e2){}
  }
  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('pointermove', onMove, true);
  document.addEventListener('pointerup', onUp, true);
  document.addEventListener('pointercancel', onUp, true);
  window.__mzDecorPos=function(){ return (S.decor||[]).map(function(o){ return {id:o.id,x:o.x,y:o.y}; }); };
  return 'decor19';
})();

;

/* stage 20: no-truncation pass — shorten card text that clips in the store */
(function(){
  if(window.__mzText20) return 'already';
  window.__mzText20=1;
  var SHORT_ANIMAL={angora:'وبر',buffalo:'حليب جاموس',ostrich:'ريش',alpaca:'صوف',camel:'حليب جمل'};
  var SHORT_BUILD={mill:'بتطحن القمح',bakery:'بتخبز عيش بلدي',apiary:'بتعمل عسل',kitchen:'بتطبخ أكل',store:'بتبيع المحصول'};
  function tstr(sec){
    if(sec%60===0) return (sec/60)+' دقيقة';
    if(sec<60) return sec+' ث';
    var m=sec/60;
    if(Math.abs(m-1.5)<0.01) return 'دقيقة ونص';
    if(Math.abs(m-1.25)<0.01) return 'دقيقة وربع';
    return Math.round(m)+' دقيقة';
  }
  function apply(){
    try{
      if(typeof ANIMALS!=='undefined') ANIMALS.forEach(function(a){
        if(!a.t) return;
        var key=String(a.id||'');
        var nm=SHORT_ANIMAL[key]||(a.pn||a.name||'');
        var d=nm+' كل '+tstr(a.t);
        if(d.length>18) d='منتج كل '+tstr(a.t);
        a.desc=d;
      });
    }catch(e){}
    try{
      if(typeof BUILDS!=='undefined') BUILDS.forEach(function(b){
        if(SHORT_BUILD[b.id]){ b.desc=SHORT_BUILD[b.id]; return; }
        if(!b.recipes||!b.recipes[0]||!b.recipes[0].time) return;
        b.desc='إنتاجه كل '+tstr(b.recipes[0].time);
      });
    }catch(e){}
  }
  apply();
  window.__mzTextApply=apply;
  try{
    if(window.openMarket && !window.__mzTextWrap){
      window.__mzTextWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){ try{apply()}catch(e){} },20); return r; };
    }
  }catch(e){}
  return 'text20';
})();

;

/* stage 21: store card fit pass — no truncated text on any card */
(function(){
  if(window.__mzFit21) return 'already';
  window.__mzFit21=1;
  var ANI={
    'ثور فرنسي':'لحم كل دقيقة ونص',
    'بقرة هولندية':'لبن كل دقيقة',
    'أرنب أنجورا':'وبر كل دقيقة ونص',
    'جاموس':'حليب كل دقيقة وربع',
    'خروف':'صوف كل دقيقة ونص',
    'طاووس':'ريش كل دقيقة ونص',
    'نعامة سوداء':'ريش كل دقيقة ونص',
    'كبش الأضحية':'لحم ضأن كل دقيقتين',
    'غزال':'لحم غزال كل 3 دقايق',
    'ألبكة بيضاء':'صوف كل دقيقة ونص',
    'جمل بني':'حليب جمل كل دقيقة ونص',
    'خلية نحل طنّان':'عسل كل 20 ثانية',
    'بقر صحراوي':'لبن كل 40 ثانية'
  };
  var DEC={
    'شجرة تفاح':'تفاح كل دقيقتين ونص',
    'شجرة برتقان':'برتقان كل 3 دقايق',
    'شجرة زينة وردي':'شجرة زينة بزهور',
    'شجرة زينة':'شجرة خضرا للزينة',
    'حديقة ورد':'ورد بألوان مختلفة',
    'خلية زينة':'زينة على شكل خلية',
    'بالة قش':'بالة قش للمزرعة',
    'نافورة':'نافورة مية حجر',
    'بالون':'بالون في السما'
  };
  var BUILDNAME={'عصّارة قصب السكر':'عصّارة قصب','آلة صنع الشاي':'آلة شاي','معمل المربى':'معمل مربى'};
  function fits(el){ return el.scrollWidth <= el.clientWidth + 1; }
  function shrink(el){
    var fs=parseFloat(getComputedStyle(el).fontSize)||11;
    while(!fits(el) && fs>8.5){ fs-=0.5; el.style.fontSize=fs+'px'; }
  }
  function apply(){
    var cards=[].slice.call(document.querySelectorAll('.card'));
    cards.forEach(function(c){
      if(!c.getBoundingClientRect().width) return;
      var h=c.querySelector('h4');
      var name=h?(h.textContent||'').trim():'';
      if(BUILDNAME[name]){ h.textContent=BUILDNAME[name]; name=BUILDNAME[name]; }
      var ps=[].slice.call(c.querySelectorAll('p'));
      if(ANI[name] && ps.length){ ps[ps.length-1].textContent=ANI[name]; }
      else if(DEC[name] && ps.length){ ps[0].textContent=DEC[name]; }
      if(h && !fits(h)) shrink(h);
      ps.forEach(function(p){ if(!fits(p)) shrink(p); });
    });
  }
  window.__mzFit=apply;
  apply();
  setTimeout(apply, 400);
  try{
    if(window.openMarket && !window.__mzFitWrap){
      window.__mzFitWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(apply,60); setTimeout(apply,400); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(apply,120); setTimeout(apply,400); }, true); }catch(e){}
  return 'fit21';
})();

;

/* stage 22: universal card fit — shrink then shorten, never truncate with dots */
(function(){
  if(window.__mzFit22) return 'already';
  window.__mzFit22=1;
  function fits(el){ return el.scrollWidth <= el.clientWidth + 1; }
  function fit(el){
    if(!el || el.children.length) return;
    var txt=(el.textContent||'').trim();
    if(!txt) return;
    if(txt.indexOf('عملة كل')>0){ el.textContent=txt.replace(' عملة كل ',' · كل '); txt=(el.textContent||'').trim(); }
    var fs=parseFloat(getComputedStyle(el).fontSize)||11;
    while(!fits(el) && fs>8){ fs-=0.5; el.style.fontSize=fs+'px'; }
    var guard=0;
    while(!fits(el) && guard<6){
      var parts=(el.textContent||'').trim().split(/\s+/);
      if(parts.length<=2) break;
      parts.pop();
      el.textContent=parts.join(' ');
      guard++;
    }
  }
  function apply(){
    [].slice.call(document.querySelectorAll('.card h4, .card p, .card span, .card i, .card b')).forEach(function(el){
      if(!el.getBoundingClientRect().width) return;
      var cs=getComputedStyle(el);
      if((cs.textOverflow==='ellipsis'||cs.overflow==='hidden') && !fits(el)) fit(el);
      else if(!fits(el)) fit(el);
    });
  }
  window.__mzFit22=apply;
  apply();
  setTimeout(apply, 350);
  setTimeout(apply, 900);
  try{
    if(window.openMarket && !window.__mzFitWrap22){
      window.__mzFitWrap22=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(apply,80); setTimeout(apply,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(apply,150); setTimeout(apply,600); }, true); }catch(e){}
  return 'fit22';
})();

;

/* stage 23: animal cards show the right price and the right currency */
(function(){
  if(window.__mzPrice23) return 'already';
  window.__mzPrice23=1;
  function fix(){
    try{
      if(typeof ANIMALS==='undefined') return;
      var byName={};
      ANIMALS.forEach(function(a){ if(a && a.name) byName[a.name]=a; });
      var cards=[].slice.call(document.querySelectorAll('.card'));
      cards.forEach(function(c){
        if(!c.getBoundingClientRect().width) return;
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(!h||!b) return;
        var a=byName[(h.textContent||'').trim()];
        if(!a || typeof a.cost!=='number') return;
        if(a.cur==='gold'){
          b.innerHTML='شراء <svg viewBox="0 0 34 38" style="width:13px;height:15px;vertical-align:-3px;margin:0 2px"><use href="#i-gold"/></svg>'+a.cost;
        } else {
          b.innerHTML='ابني <svg viewBox="0 0 24 24" style="width:13px;height:13px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>'+a.cost;
        }
      });
    }catch(e){}
  }
  window.__mzPriceFix=fix;
  fix();
  setTimeout(fix,400);
  try{
    if(window.openMarket && !window.__mzPriceWrap){
      window.__mzPriceWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,90); setTimeout(fix,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(fix,160); setTimeout(fix,600); }, true); }catch(e){}
  return 'price23';
})();

;

/* stage 24: land cards show the real ladder price, not the old plot cost */
(function(){
  if(window.__mzLand24) return 'already';
  window.__mzLand24=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  function fix(){
    try{
      var cards=[].slice.call(document.querySelectorAll('.card'));
      var k=-1;
      try{ k=S.plots.filter(function(p,j){ return p.open && !initiallyOpen(j); }).length; }catch(e){ k=-1; }
      cards.forEach(function(c){
        if(!c.getBoundingClientRect().width) return;
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(!h||!b) return;
        var nm=(h.textContent||'').trim();
        if(nm.indexOf('قطعة أرض')<0) return;
        if(k<0 || k>=LAND.length) return;
        b.innerHTML='شراء <svg viewBox="0 0 24 24" style="width:13px;height:13px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>'+LAND[k];
      });
    }catch(e){}
  }
  window.__mzLandFix=fix;
  fix();
  setTimeout(fix,400);
  try{
    if(window.openMarket && !window.__mzLandWrap24){
      window.__mzLandWrap24=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,100); setTimeout(fix,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(fix,170); setTimeout(fix,650); }, true); }catch(e){}
  return 'land24';
})();

;

/* stage 25: the tending loop — thirsty / weedy / infested plots, tools, paused growth, withering */
(function(){
  if(window.__mzTend25) return 'already';
  window.__mzTend25=1;
  var KINDS={
    dry:{k:'dry', label:'عطشان', icon:'💧', act:'اسقي', xp:3, col:'#2f8fe0'},
    weed:{k:'weed', label:'فيه عشب', icon:'🌿', act:'اشيل العشب', xp:3, col:'#4a8f22'},
    bug:{k:'bug', label:'فيه حشرات', icon:'🐛', act:'ابيد الحشرات', xp:3, col:'#a3402a'}
  };
  var FIRST_MIN=30000, FIRST_MAX=55000, DEATH_MS=180000, TICK=1000;
  var layer=null, badges={}, lastTick=Date.now();

  function eligible(){
    var out=[];
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open||!p.crop||p.dead) return;
        if(p.bad) return;
        out.push(i);
      });
    }catch(e){}
    return out;
  }
  function makeBad(i){
    var p=S.plots[i];
    if(!p||!p.open||!p.crop||p.bad||p.dead) return;
    var keys=['dry','weed','bug'];
    var k=keys[Math.floor(Math.random()*keys.length)];
    p.bad=k; p.badT=Date.now(); p.badSince=0;
    try{ save(); }catch(e){}
  }
  function clearBad(i){
    var p=S.plots[i];
    if(!p) return;
    p.neglect=(p.neglect||0)+(p.badSince||0);
    p.bad=null; p.badT=0; p.badSince=0;
    try{ save(); }catch(e){}
  }
  function killPlot(i){
    var p=S.plots[i];
    if(!p) return;
    p.dead=1; p.deadCrop=p.crop||null; p.crop=null; p.t=0;
    p.bad=null; p.neglect=0;
    try{ toast('المحصول ذبل ومات — ازرع من جديد'); }catch(e){}
    try{ save(); }catch(e){}
  }

  /* ---- tick: spawn states, pause growth, wither ---- */
  function tick(){
    var dt=Date.now()-lastTick; lastTick=Date.now();
    if(dt<0||dt>60000) dt=TICK;
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open||!p.crop||p.dead) return;
        if(p.bad){
          p.t=(p.t||0)+dt;               /* growth timer paused while neglected */
          p.badSince=(p.badSince||0)+dt;
          if(p.badSince>=DEATH_MS) killPlot(i);
        }
      });
    }catch(e){}
    var list=eligible();
    if(list.length && Math.random()<0.14){
      var i=list[Math.floor(Math.random()*list.length)];
      var p=S.plots[i];
      if(Date.now()-(p.t||0)>FIRST_MIN) makeBad(i);
    }
  }
  setInterval(tick, TICK);

  /* ---- tap on a bad/dead plot fixes it (contextual tool) ---- */
  function tapFix(sx,sy){
    try{
      var w=s2w(sx,sy), t=w2t(w[0],w[1]);
      var tx=Math.floor(t[0]), ty=Math.floor(t[1]);
      var idx=-1;
      (S.plots||[]).forEach(function(p,j){
        if(idx>=0||!p.open) return;
        var c=plotXY(j);
        if(c[0]===tx&&c[1]===ty) idx=j;
      });
      if(idx<0) return false;
      var p=S.plots[idx];
      if(p.dead){ p.dead=0; p.deadCrop=null; p.crop=null; p.bad=null; p.t=0; try{ toast('شلت البقايا — القطعة فاضية'); }catch(e){} try{ dirty=true; save(); }catch(e){} return true; }
      if(!p.bad) return false;
      var kind=KINDS[p.bad]||KINDS.dry;
      clearBad(idx);
      try{ addXp(kind.xp); }catch(e){}
      try{ toast(kind.act+' ✓ +'+kind.xp+' خبرة'); }catch(e){}
      try{ dirty=true; }catch(e){}
      return true;
    }catch(e){ return false; }
  }
  document.addEventListener('pointerup', function(e){
    try{
      var el=e.target;
      if(!el||el.tagName!=='CANVAS') return;
      if(typeof placing!=='undefined'&&placing) return;
      try{ if(typeof modalOpen==='function'&&modalOpen()) return; }catch(e2){}
      var rc=el.getBoundingClientRect();
      if(tapFix(e.clientX-rc.left, e.clientY-rc.top)){ e.stopPropagation(); }
    }catch(err){}
  }, true);

  /* ---- harvest: dead = lost, neglected = one step less ---- */
  try{
    if(window.harvestAt && !window.__mzHarvWrap){
      window.__mzHarvWrap=1;
      var oh=window.harvestAt;
      window.harvestAt=function(i){
        var p=S.plots[i];
        if(p&&p.dead){ try{ toast('المحصول ده مات — مش هتحصد حاجة'); }catch(e){} return; }
        var crop=p?p.crop:null, neglect=p?(p.neglect||0):0;
        var r=oh.apply(this,arguments);
        if(p){ p.neglect=0; }
        if(crop&&neglect>15000){
          try{
            if(S.barn&&S.barn[crop]>1){ S.barn[crop]-=1; try{ toast('حصاد ناقص — المحصول اتأخر'); }catch(e){} }
          }catch(e){}
        }
        return r;
      };
    }
  }catch(e){}

  /* ---- overlay badges on the plots ---- */
  function ensureLayer(){
    if(layer&&document.body.contains(layer)) return layer;
    var cv=document.querySelector('canvas');
    if(!cv||!cv.parentNode) return null;
    try{ if(getComputedStyle(cv.parentNode).position==='static') cv.parentNode.style.position='relative'; }catch(e){}
    layer=document.createElement('div');
    layer.id='mz-tend-layer';
    layer.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden';
    cv.parentNode.appendChild(layer);
    return layer;
  }
  function badge(i){
    if(badges[i]) return badges[i];
    var d=document.createElement('div');
    d.style.cssText='position:absolute;transform:translate(-50%,-100%);font-size:15px;line-height:1;'+
      'background:rgba(255,255,255,.92);border:1.5px solid rgba(0,0,0,.25);border-radius:9px;'+
      'padding:1px 3px;box-shadow:0 1px 3px rgba(0,0,0,.25);display:none';
    ensureLayer().appendChild(d);
    badges[i]=d;
    return d;
  }
  function paint(){
    var L=ensureLayer();
    if(!L){ requestAnimationFrame(paint); return; }
    try{
      var rect=L.getBoundingClientRect();
      (S.plots||[]).forEach(function(p,i){
        var b=badge(i);
        if(!p.open||(!p.bad&&!p.dead)){ b.style.display='none'; return; }
        if(!p.dead && !p.crop){ b.style.display='none'; return; }
        var c=plotXY(i), w=iso(c[0]+0.5,c[1]+0.5);
        var sx=(w[0]-cam.x)*cam.s+W/2, sy=(w[1]-cam.y)*cam.s+H/2;
        b.style.display='block';
        b.style.left=sx+'px'; b.style.top=(sy-6)+'px';
        if(p.dead){ b.textContent='🥀'; b.style.background='rgba(210,200,190,.95)'; b.style.borderColor='#6b4a2a'; }
        else { var k=KINDS[p.bad]||KINDS.dry; b.textContent=k.icon; b.style.background='rgba(255,255,255,.95)'; b.style.borderColor=k.col; }
      });
    }catch(e){}
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);

  window.__mzTend={make:makeBad, clear:clearBad, kill:killPlot, kinds:KINDS, state:function(){
    return (S.plots||[]).map(function(p,i){ return {i:i, crop:p.crop, bad:p.bad||null, dead:p.dead||0, since:p.badSince||0}; })
      .filter(function(x){ return x.crop||x.dead; });
  }};
  return 'tend25';
})();

;
/* stage 30: painted in-scene states drawn inside the exact plot tile (replaces emoji badges) */
(function(){
  if(window.__mzArt30) return 'already';
  window.__mzArt30=1;
  var cv2=null, ctx=null, last=null;
  function ensure(){
    var gcv=document.querySelector('canvas');
    if(!gcv) return null;
    if(!cv2 || !document.body.contains(cv2)){
      cv2=document.createElement('canvas');
      cv2.id='mz-art-layer';
      cv2.style.cssText='position:fixed;left:0;top:0;pointer-events:none;z-index:4';
      document.body.appendChild(cv2);
      ctx=cv2.getContext('2d');
    }
    var r=gcv.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
    if(!last || last.w!==r.width || last.h!==r.height || last.x!==r.left || last.y!==r.top){
      cv2.width=Math.round(r.width*dpr); cv2.height=Math.round(r.height*dpr);
      cv2.style.width=r.width+'px'; cv2.style.height=r.height+'px';
      cv2.style.left=r.left+'px'; cv2.style.top=r.top+'px';
      last={w:r.width,h:r.height,x:r.left,y:r.top,dpr:dpr};
    }
    return {r:r,dpr:dpr};
  }
  function sxy(p,r){ return [(p[0]-cam.x)*cam.s+W/2, (p[1]-cam.y)*cam.s+H/2]; }
  function quad(i,r){
    var t=plotXY(i), tx=t[0], ty=t[1];
    return [sxy(iso(tx,ty),r), sxy(iso(tx+1,ty),r), sxy(iso(tx+1,ty+1),r), sxy(iso(tx,ty+1),r)];
  }
  function qpath(g,q){ g.beginPath(); g.moveTo(q[0][0],q[0][1]); g.lineTo(q[1][0],q[1][1]); g.lineTo(q[2][0],q[2][1]); g.lineTo(q[3][0],q[3][1]); g.closePath(); }
  function at(q,u,v){
    var tx=q[0][0]+(q[1][0]-q[0][0])*u, ty=q[0][1]+(q[1][1]-q[0][1])*u;
    var bx=q[3][0]+(q[2][0]-q[3][0])*u, by=q[3][1]+(q[2][1]-q[3][1])*u;
    return [tx+(bx-tx)*v, ty+(by-ty)*v];
  }
  function dims(q){
    var w=Math.hypot(q[1][0]-q[0][0], q[1][1]-q[0][1]);
    var h=Math.hypot(q[2][0]-q[1][0], q[2][1]-q[1][1]);
    return {w:w,h:h};
  }
  function dry(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    g.fillStyle='rgba(208,182,138,.62)'; g.fillRect(q[0][0]-d.w,q[0][1]-d.h,d.w*3,d.h*3);
    var crack=[[[.2,.18],[.34,.4],[.3,.62]],[[.5,.12],[.56,.34],[.46,.5]],[[.68,.3],[.78,.5],[.72,.74]],[[.38,.66],[.5,.8]]];
    g.strokeStyle='rgba(68,42,16,.92)'; g.lineCap='round'; g.lineJoin='round';
    for(var i=0;i<crack.length;i++){
      g.lineWidth=Math.max(1.6,d.w*0.042);
      g.beginPath();
      for(var k=0;k<crack[i].length;k++){
        var p=at(q,crack[i][k][0],crack[i][k][1]);
        if(k===0) g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]);
      }
      g.stroke();
    }
    g.fillStyle='rgba(96,66,32,.35)';
    for(var j=0;j<10;j++){
      var u=0.14+((j*37)%70)/100, v=0.16+((j*53)%68)/100;
      var pp=at(q,u,v);
      g.beginPath(); g.ellipse(pp[0],pp[1],Math.max(.6,d.w*0.009),Math.max(.4,d.w*0.006),0,0,7); g.fill();
    }
    g.restore();
    var c=at(q,0.8,0.2);
    var rr=Math.max(3,d.w*0.11);
    g.save(); g.translate(c[0],c[1]);
    g.beginPath();
    g.moveTo(0,-rr*2.1);
    g.bezierCurveTo(rr*1.35,-rr*0.25, rr*1.2,rr*1.35, 0,rr*1.35);
    g.bezierCurveTo(-rr*1.2,rr*1.35, -rr*1.35,-rr*0.25, 0,-rr*2.1);
    var gr=g.createLinearGradient(0,-rr*2,0,rr*1.4);
    gr.addColorStop(0,'#a8e2ff'); gr.addColorStop(.5,'#4fa9ee'); gr.addColorStop(1,'#2170bb');
    g.fillStyle=gr; g.fill();
    g.strokeStyle='rgba(16,64,104,.4)'; g.lineWidth=Math.max(.5,rr*0.22); g.stroke();
    g.beginPath(); g.ellipse(-rr*0.4,-rr*0.35,rr*0.3,rr*0.5,-0.3,0,7);
    g.fillStyle='rgba(255,255,255,.7)'; g.fill();
    g.restore();
  }
  function weeds(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    var base=at(q,0.5,0.86);
    var pts=[[-0.3,0.4],[-0.17,0.58],[-0.05,0.44],[0.06,0.62],[0.17,0.46],[0.3,0.38]];
    g.beginPath();
    g.moveTo(base[0]-d.w*0.27, base[1]);
    for(var i=0;i<pts.length;i++){
      var p=at(q,0.5+pts[i][0], 0.86-pts[i][1]);
      g.quadraticCurveTo((p[0]+base[0])/2, base[1]-d.h*0.34, p[0], p[1]);
    }
    g.lineTo(base[0]+d.w*0.27, base[1]);
    g.closePath();
    var lg=g.createLinearGradient(0,base[1]-d.h*0.6,0,base[1]);
    lg.addColorStop(0,'#83c73d'); lg.addColorStop(.55,'#4f8f1f'); lg.addColorStop(1,'#2c5a0d');
    g.fillStyle=lg; g.fill();
    g.strokeStyle='rgba(22,44,6,.55)'; g.lineWidth=Math.max(1,d.w*0.016); g.lineJoin='round'; g.stroke();
    var blades=[[-0.16,0.72,-0.5],[0.02,0.86,0],[0.18,0.7,0.45],[-0.04,0.5,-0.1]];
    for(var k=0;k<blades.length;k++){
      var b2=at(q,0.5+blades[k][0],0.86);
      var hh=d.h*blades[k][1];
      var sway=blades[k][2]*d.w*0.12+Math.sin(t/900+k)*d.w*0.015;
      g.beginPath(); g.moveTo(b2[0],b2[1]);
      g.quadraticCurveTo(b2[0]+sway*0.5,b2[1]-hh*0.6,b2[0]+sway,b2[1]-hh);
      g.strokeStyle=k%2?'#5ea528':'#3d7512'; g.lineWidth=Math.max(1.6,d.w*0.03); g.lineCap='round'; g.stroke();
      g.beginPath(); g.ellipse(b2[0]+sway,b2[1]-hh,Math.max(1.6,d.w*0.03),Math.max(1.1,d.w*0.018),sway*0.02,0,7);
      g.fillStyle=k%2?'#7cc136':'#5ea528'; g.fill();
    }
    g.restore();
  }
  function bugs(g,q,t){
    var d=dims(q);
    var spots=[[.4,.44,-.5],[.58,.54,.4],[.48,.68,.1]];
    for(var i=0;i<spots.length;i++){
      var c=at(q,spots[i][0],spots[i][1]);
      var wob=Math.sin(t/800+i*2)*d.w*0.012;
      var bl=d.w*0.185, bw=d.w*0.1;
      g.save(); g.translate(c[0]+wob,c[1]); g.rotate(spots[i][2]);
      g.fillStyle='rgba(20,12,6,.28)';
      g.beginPath(); g.ellipse(bl*0.25,bw*1.1,bl*0.9,bw*0.5,0,0,7); g.fill();
      g.strokeStyle='rgba(46,28,12,.9)'; g.lineWidth=Math.max(.7,d.w*0.014); g.lineCap='round';
      for(var k=-1;k<=1;k++){
        g.beginPath(); g.moveTo(k*bl*0.4,0); g.lineTo(k*bl*0.4-bl*0.5,bw*1.5); g.stroke();
        g.beginPath(); g.moveTo(k*bl*0.4,0); g.lineTo(k*bl*0.4+bl*0.5,bw*1.5); g.stroke();
      }
      g.fillStyle='#33200f';
      g.beginPath(); g.ellipse(0,0,bl,bw,0,0,7); g.fill();
      g.fillStyle='rgba(255,235,200,.35)';
      g.beginPath(); g.ellipse(-bl*0.3,-bw*0.3,bl*0.4,bw*0.35,-0.3,0,7); g.fill();
      g.fillStyle='#241606';
      g.beginPath(); g.ellipse(bl*0.92,0,bl*0.3,bw*0.55,0,0,7); g.fill();
      g.strokeStyle='rgba(40,24,10,.85)'; g.lineWidth=Math.max(.6,d.w*0.011);
      g.beginPath(); g.moveTo(bl*1.1,-bw*0.2); g.lineTo(bl*1.6,-bw*1.1); g.stroke();
      g.beginPath(); g.moveTo(bl*1.1,bw*0.2); g.lineTo(bl*1.6,bw*1.1); g.stroke();
      g.restore();
    }
  }
  function withered(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    g.fillStyle='rgba(120,96,60,.25)'; g.fillRect(q[0][0]-d.w,q[0][1]-d.h,d.w*3,d.h*3);
    var stems=[[.4,.78,-1],[.5,.82,0],[.6,.78,1]];
    for(var i=0;i<stems.length;i++){
      var base=at(q,stems[i][0],stems[i][1]);
      var hh=d.h*0.45;
      g.beginPath();
      g.moveTo(base[0],base[1]);
      g.quadraticCurveTo(base[0]+stems[i][2]*d.w*0.14, base[1]-hh*0.6, base[0]+stems[i][2]*d.w*0.24, base[1]-hh*0.35);
      g.strokeStyle=i%2?'#8b7a5c':'#6d5c42';
      g.lineWidth=Math.max(1,d.w*0.022); g.lineCap='round'; g.stroke();
      var tip=at(q,stems[i][0]+stems[i][2]*0.13, stems[i][1]-0.26);
      g.beginPath(); g.ellipse(tip[0],tip[1],Math.max(1.4,d.w*0.045),Math.max(.9,d.w*0.022),stems[i][2]*0.7+1.1,0,7);
      g.fillStyle=i%2?'#a08c69':'#82704f'; g.fill();
    }
    g.restore();
  }
  function paint(t){
    var info=ensure();
    if(!info){ requestAnimationFrame(paint); return; }
    var dpr=info.dpr, r=info.r;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,cv2.width/dpr,cv2.height/dpr);
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open) return;
        if(!p.bad && !p.dead) return;
        if(!p.dead && !p.crop) return;
        var q=quad(i,r);
        if(q[0][0]<-120||q[2][0]>r.width+120||q[0][1]<-120||q[2][1]>r.height+120) return;
        if(p.dead){ withered(ctx,q,t); return; }
        if(p.bad==='dry') dry(ctx,q,t);
        else if(p.bad==='weed') weeds(ctx,q,t);
        else if(p.bad==='bug') bugs(ctx,q,t);
      });
    }catch(e){}
    requestAnimationFrame(paint);
  }
  try{ var old=document.getElementById('mz-tend-layer'); if(old) old.style.display='none'; }catch(e){}
  requestAnimationFrame(paint);
  return 'art30';
})();

;
/* stage 27: hide the raw audio error line in settings (NotAllowedError) */
(function(){
  if(window.__mzSnd27) return;
  window.__mzSnd27=1;
  function scrub(){
    var all=document.querySelectorAll('div,span,p,small,em,label,b,i');
    for(var i=0;i<all.length;i++){
      var el=all[i];
      if(el.children && el.children.length) continue;
      var t=el.textContent||'';
      if(t.indexOf('NotAllowedError')>=0){ el.style.display='none'; el.setAttribute('data-mz-hidden','1'); }
    }
  }
  setInterval(scrub,600);
  document.addEventListener('click',function(){setTimeout(scrub,150)},true);
  setTimeout(scrub,300);
})();

;
/* stage 28: keep the emoji badge layer hidden for good (painted art replaces it) */
(function(){
  if(window.__mzNoEmoji28) return;
  window.__mzNoEmoji28=1;
  try{
    var st=document.createElement('style');
    st.id='mz-noemoji';
    st.textContent='#mz-tend-layer,#mz-tend-layer *{display:none!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  function hide(){ var e=document.getElementById('mz-tend-layer'); if(e&&e.style.display!=='none'){ e.style.display='none'; } }
  setInterval(hide,400);
  ['pointerdown','click','touchstart'].forEach(function(t){ document.addEventListener(t,function(){ setTimeout(hide,80); },true); });
  setTimeout(hide,200);
})();

;
/* stage 29: keep the painted state layer off the dialogs (settings/store/warehouse) */
(function(){
  if(window.__mzOv29) return;
  window.__mzOv29=1;
  function upd(){
    var cv=document.getElementById('mz-art-layer');
    if(!cv) return;
    var ov=document.getElementById('ov');
    var open=false;
    if(ov){
      try{ var cs=getComputedStyle(ov); open = cs.display!=='none' && cs.visibility!=='hidden' && (ov.className||'').toString().indexOf('show')>=0; }catch(e){}
    }
    var want = open ? 'none' : '';
    if(cv.style.display!==want) cv.style.display=want;
  }
  setInterval(upd,220);
  ['click','pointerdown'].forEach(function(t){ document.addEventListener(t,function(){ setTimeout(upd,90); },true); });
})();

;
/* stage 31: pen cards show the real pen price in coins; lost animals go back to their pen; coop art */
(function(){
  if(window.__mzPen31) return 'already';
  window.__mzPen31=1;
  var COIN='<svg viewBox="0 0 24 24" style="width:13px;height:13px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>';
  function penPrice(){ try{ return penCost(3); }catch(e){ return 260; } }
  function fixCards(){
    try{
      if(typeof ANIMALS==='undefined'||typeof penOfType!=='function') return;
      var byName={};
      ANIMALS.forEach(function(a){ if(a&&a.name) byName[a.name]=a; });
      var cards=[].slice.call(document.querySelectorAll('.card'));
      cards.forEach(function(c){
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(!h||!b) return;
        var a=byName[(h.textContent||'').trim()];
        if(!a) return;
        if(penOfType(a.id)>=0) return;               // real animal card, leave it
        b.innerHTML='ابني الحظيرة '+COIN+fmt(penPrice());
      });
    }catch(e){}
  }
  window.__mzPenCards31=fixCards;
  try{
    if(window.openMarket && !window.__mzPenWrap31){
      window.__mzPenWrap31=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fixCards,120); setTimeout(fixCards,600); return r; };
    }
    document.addEventListener('click',function(){ setTimeout(fixCards,200); setTimeout(fixCards,800); },true);
  }catch(e){}
  function rescue(){
    try{
      if(typeof S==='undefined'||!S.animals||!S.pens) return 0;
      var n=0;
      S.animals.forEach(function(a){
        if(a.x!=null&&a.y!=null) return;
        var pi=-1;
        for(var i=0;i<S.pens.length;i++){ if(S.pens[i].type===a.id){ pi=i; break; } }
        if(pi<0) return;
        var cell=null; try{ cell=freeCell(undefined,undefined,pi); }catch(e){}
        if(!cell) return;
        a.p=pi; a.c=cell.c; a.r=cell.r; n++;
      });
      if(n){ try{ layoutAnimals(); }catch(e){} try{ save(); }catch(e){} }
      return n;
    }catch(e){ return 0; }
  }
  window.__mzRescue31=rescue;
  function coop(){
    try{
      if(typeof BUILDS==='undefined') return;
      BUILDS.forEach(function(b){ if(b.id==='henhouse'){ b.img='b_bakery'; b.iw=104; b.ib=6; } });
    }catch(e){}
  }
  function prices(){
    try{
      if(typeof PRODUCTS==='undefined') return;
      if(PRODUCTS.fur) PRODUCTS.fur.sell=94;
      if(PRODUCTS.wool) PRODUCTS.wool.sell=63;
    }catch(e){}
  }
  coop(); prices();
  setTimeout(function(){ fixCards(); rescue(); },1200);
  setTimeout(function(){ fixCards(); rescue(); },4000);
  return 'pen31';
})();
/* ================================================================
   المزاريظة — المزارع v5 (مرسوم باليد على مرجع FarmVille)
   ألوان مأخوذة من المرجع نفسه · تظليل بلوكات ناعم · مفيش حدود سودة
   الرسم ٤× ثم تصغير → حواف ناعمة زي الرسم المرسوم
   ================================================================ */
(function () {
  'use strict';

  const C = {
    hat: '#ffdf33', hatHi: '#fff3a0', hatMid: '#ffd21a', hatSh: '#ee9c16', hatDeep: '#bd6a1a',
    band: '#a8551a', bandSh: '#7d3a0e',
    hair: '#4a3009', hairHi: '#6b4a1c', hairSh: '#2e1c04',
    skin: '#f7c08d', skinHi: '#ffe3bd', skinMid: '#eaa972', skinSh: '#c47c4c', skinDeep: '#9c5528',
    mus: '#552e1b', musHi: '#7a4a2c', musSh: '#341a0c',
    shirt: '#e8281a', shirtHi: '#ff6a4a', shirtSh: '#b81607', shirtDeep: '#7d0d02',
    den: '#1e9bf0', denHi: '#57c8ff', denMid: '#0b74cf', denSh: '#0a49a8', denDeep: '#062a72',
    boot: '#a6632f', bootHi: '#c8874a', bootSh: '#6f3c15', bootDeep: '#4a2508',
    eye: '#2e1c0c'
  };

  const S = 4; // معامل الرسم

  /* ---------- أدوات ---------- */
  function p(g, fn) { g.beginPath(); fn(g); g.closePath(); }
  function fill(g, fn, col) { p(g, fn); g.fillStyle = col; g.fill(); }
  // تعبئة بتدرّج داخل شكل مقصوص
  function gradFill(g, fn, stops, x0, y0, x1, y1) {
    g.save(); p(g, fn); g.clip();
    const gd = g.createLinearGradient(x0, y0, x1, y1);
    for (const st of stops) gd.addColorStop(st[0], st[1]);
    g.fillStyle = gd; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  // بقعة ناعمة (ظل/نور) جوه شكل مقصوص
  function soft(g, clipFn, cx, cy, r, col, a) {
    g.save(); p(g, clipFn); g.clip();
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, col.replace('A', a));
    rg.addColorStop(1, col.replace('A', 0));
    g.fillStyle = rg; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  function ell(g, x, y, rx, ry, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7); g.closePath(); }
  function rr(g, x, y, w, h, r) {
    const q = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + q, y); g.lineTo(x + w - q, y); g.quadraticCurveTo(x + w, y, x + w, y + q);
    g.lineTo(x + w, y + h - q); g.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
    g.lineTo(x + q, y + h); g.quadraticCurveTo(x, y + h, x, y + h - q);
    g.lineTo(x, y + q); g.quadraticCurveTo(x, y, x + q, y);
    g.closePath();
  }

  /* ================= الأجزاء (إحداثيات التصميم، القدم عند 0) ================= */

  // الجزمة
  function boot(g, x, y, flip) {
    g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    const shape = gg => {
      gg.moveTo(-5.6, 0);
      gg.lineTo(-5.6, -5.4);
      gg.bezierCurveTo(-5.6, -9.4, -2.6, -11.2, 1.2, -11.2);
      gg.bezierCurveTo(5.2, -11.2, 7.2, -9.6, 7.2, -6.2);
      gg.bezierCurveTo(7.2, -2.2, 4.4, 0, 0, 0);
      gg.closePath();
    };
    gradFill(g, shape, [[0, C.bootHi], [.45, C.boot], [1, C.bootSh]], -5, -11, 7, 0);
    soft(g, shape, 2.2, -2.2, 6, 'rgba(60,28,6,A)', .45);
    soft(g, shape, -2.4, -8.4, 5, 'rgba(255,226,190,A)', .5);
    // نعل
    fill(g, gg => { gg.moveTo(-6, -0.4); gg.lineTo(7.6, -0.4); gg.lineTo(7.2, -2.2); gg.lineTo(-5.6, -2.2); gg.closePath(); }, C.bootDeep);
    // لمعة
    fill(g, gg => ell(gg, -2.2, -8.6, 2.6, 1.5, -.25), 'rgba(255,240,214,.55)');
    g.restore();
  }

  // رجل (فخذ + سمانة) — أصل الإحداثيات عند الفخذ
  function leg(g, ang, back) {
    g.save(); g.rotate(ang);
    const H = 23, W = 11.5;
    const shape = gg => {
      gg.moveTo(-W / 2, -1);
      gg.bezierCurveTo(-W / 2 - .8, H * .42, -W / 2 - .6, H * .74, -W / 2 + .4, H);
      gg.lineTo(W / 2 - .4, H);
      gg.bezierCurveTo(W / 2 + .8, H * .74, W / 2 + .9, H * .42, W / 2, -1);
      gg.closePath();
    };
    const base = back ? '#0b62bd' : C.den;
    gradFill(g, shape, [[0, back ? '#4aa8e8' : C.denHi], [.35, base], [1, back ? C.denDeep : C.denSh]], -W / 2, 0, W / 2, H);
    // ظل جوه الرجل من الناحية اليمين
    soft(g, shape, W * .52, H * .62, W * .8, 'rgba(4,26,86,A)', .55);
    // نور على الجنب الشمال
    soft(g, shape, -W * .42, H * .3, W * .7, 'rgba(190,240,255,A)', .5);
    // كرمشة الركبة
    fill(g, gg => { gg.moveTo(-W * .34, H * .5); gg.quadraticCurveTo(0, H * .5 - 2.2, W * .34, H * .5 + .4); gg.lineTo(W * .34, H * .5 + 1.4); gg.quadraticCurveTo(0, H * .5 - .8, -W * .34, H * .5 + 1.2); gg.closePath(); },
      'rgba(4,26,86,.28)');
    // خط الجناب
    fill(g, gg => { gg.moveTo(W * .1, 0); gg.lineTo(W * .12, H * .96); gg.lineTo(W * .2, H * .96); gg.lineTo(W * .18, 0); gg.closePath(); },
      'rgba(4,26,86,.18)');
    g.restore();
  }

  // دراع — أصل الإحداثيات عند الكتف
  function arm(g, ang, back) {
    g.save(); g.rotate(ang);
    const W = 8.4, SH = 13.5; // طول الكم
    // كم القميص
    const sleeve = gg => {
      gg.moveTo(-W / 2, -2.6);
      gg.bezierCurveTo(-W / 2 - 1.2, SH * .45, -W / 2 - 1.6, SH - 2.4, -W / 2 - .6, SH);
      gg.bezierCurveTo(-1, SH + 1.6, 1, SH + 1.6, W / 2 + .6, SH);
      gg.bezierCurveTo(W / 2 + 1.6, SH - 2.4, W / 2 + 1.2, SH * .45, W / 2, -2.6);
      gg.closePath();
    };
    const shBase = back ? '#b3140a' : C.shirt;
    gradFill(g, sleeve, [[0, back ? '#e02a18' : C.shirtHi], [.4, shBase], [1, back ? C.shirtDeep : C.shirtSh]], -W / 2, 0, W / 2, SH);
    soft(g, sleeve, W * .5, SH * .6, W * .9, 'rgba(90,8,2,A)', .5);
    soft(g, sleeve, -W * .45, SH * .28, W * .7, 'rgba(255,210,180,A)', .42);
    // كفّة الكم المطوية
    const cuff = gg => {
      gg.moveTo(-W / 2 - .8, SH - 3.2);
      gg.bezierCurveTo(-W * .2, SH - 1.4, W * .2, SH - 1.4, W / 2 + .8, SH - 3.2);
      gg.lineTo(W / 2 + 1.2, SH + .6);
      gg.bezierCurveTo(W * .2, SH + 2.4, -W * .2, SH + 2.4, -W / 2 - 1.2, SH + .6);
      gg.closePath();
    };
    gradFill(g, cuff, [[0, '#ff7454'], [1, back ? '#a81208' : '#c01c0c']], 0, SH - 3, 0, SH + 2);
    // ساعد
    const fore = gg => {
      gg.moveTo(-W * .36, SH + .4);
      gg.bezierCurveTo(-W * .4, SH + 6, -W * .34, SH + 10, -W * .3, SH + 13);
      gg.bezierCurveTo(-1, SH + 14.4, 1, SH + 14.4, W * .3, SH + 13);
      gg.bezierCurveTo(W * .34, SH + 10, W * .4, SH + 6, W * .36, SH + .4);
      gg.closePath();
    };
    gradFill(g, fore, [[0, back ? '#e6a878' : C.skinHi], [.5, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH, 3, SH + 14);
    soft(g, fore, 2, SH + 11, 5, 'rgba(140,70,30,A)', .45);
    // إيد
    const hand = gg => {
      gg.moveTo(-W * .34, SH + 12.4);
      gg.bezierCurveTo(-W * .5, SH + 17, -W * .34, SH + 21.4, 0, SH + 21.4);
      gg.bezierCurveTo(W * .34, SH + 21.4, W * .5, SH + 17, W * .34, SH + 12.4);
      gg.closePath();
    };
    gradFill(g, hand, [[0, back ? '#e6a878' : C.skinHi], [.6, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH + 12, 3, SH + 22);
    soft(g, hand, 1.6, SH + 18, 4.4, 'rgba(140,70,30,A)', .4);
    // صوابع
    g.save(); g.globalAlpha = .35; g.strokeStyle = '#a86038'; g.lineWidth = .9; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yy = SH + 16 + i * 1.9;
      g.beginPath(); g.moveTo(-W * .2, yy); g.quadraticCurveTo(0, yy + .9, W * .2, yy); g.stroke();
    }
    g.restore();
    g.restore();
  }

  // الجسم (قميص + أفرول)
  function torso(g, side) {
    const W = side ? 11.5 : 15, TOP = -62, BOT = -34;
    // قميص
    const shirt = gg => {
      gg.moveTo(-W, BOT);
      gg.bezierCurveTo(-W - 1.4, TOP + 14, -W + .4, TOP + 3, -W * .52, TOP - .6);
      gg.bezierCurveTo(-2, TOP - 2.6, 2, TOP - 2.6, W * .52, TOP - .6);
      gg.bezierCurveTo(W - .4, TOP + 3, W + 1.4, TOP + 14, W, BOT);
      gg.closePath();
    };
    gradFill(g, shirt, [[0, C.shirtHi], [.42, C.shirt], [1, C.shirtSh]], -W, TOP, W, BOT);
    soft(g, shirt, W * .62, BOT - 6, W * .9, 'rgba(90,8,2,A)', .55);
    soft(g, shirt, -W * .6, TOP + 8, W * .8, 'rgba(255,214,190,A)', .45);
    // رقبة
    const neck = gg => {
      gg.moveTo(-4.4, TOP - 6.4);
      gg.bezierCurveTo(-4.6, TOP + 2, -5, TOP + 4, -5.4, TOP + 5.4);
      gg.lineTo(5.4, TOP + 5.4);
      gg.bezierCurveTo(5, TOP + 4, 4.6, TOP + 2, 4.4, TOP - 6.4);
      gg.closePath();
    };
    gradFill(g, neck, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], -4, TOP - 6, 4, TOP + 5);
    soft(g, neck, 2.4, TOP + 2, 5, 'rgba(120,60,20,A)', .5);
    // ياقة
    if (!side) {
      fill(g, gg => { gg.moveTo(-4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 2.2, 4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 5.4, -4.8, TOP - .8); gg.closePath(); },
        '#d4381f');
    }
    // ظل تحت الذقن على الياقة
    soft(g, shirt, 0, TOP + 1, 8, 'rgba(70,6,0,A)', .5);
    // كرمشات تحت الإبط
    g.save(); g.globalAlpha = .22;
    fill(g, gg => { gg.moveTo(-W * .82, TOP + 12); gg.quadraticCurveTo(-W * .55, TOP + 16, -W * .5, BOT - 6); gg.lineTo(-W * .6, BOT - 6); gg.quadraticCurveTo(-W * .66, TOP + 16, -W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    fill(g, gg => { gg.moveTo(W * .82, TOP + 12); gg.quadraticCurveTo(W * .55, TOP + 16, W * .5, BOT - 6); gg.lineTo(W * .6, BOT - 6); gg.quadraticCurveTo(W * .66, TOP + 16, W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    g.restore();
    // أفرول
    const BW = side ? 9.2 : 10.2;
    const bib = gg => {
      gg.moveTo(-BW, BOT + 1.4);
      gg.lineTo(BW, BOT + 1.4);
      gg.lineTo(BW + .4, -52.6);
      gg.bezierCurveTo(BW * .5, -50.4, -BW * .5, -50.4, -BW - .4, -52.6);
      gg.closePath();
    };
    gradFill(g, bib, [[0, C.denHi], [.38, C.den], [1, C.denSh]], -BW, -53, BW, BOT);
    soft(g, bib, BW * .72, BOT - 8, BW * .9, 'rgba(4,26,86,A)', .55);
    soft(g, bib, -BW * .55, -48, BW * .8, 'rgba(200,245,255,A)', .45);
    // كرمشات الأفرول
    g.save(); g.globalAlpha = .3;
    fill(g, gg => { gg.moveTo(-BW * .5, -47); gg.quadraticCurveTo(-BW * .2, -42, -BW * .34, BOT); gg.lineTo(-BW * .12, BOT); gg.quadraticCurveTo(0, -42, -BW * .28, -47); gg.closePath(); }, '#062a72');
    g.restore();
    // جيب الصدر
    if (!side) {
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-5.4, -46.6); gg.lineTo(5.4, -46.6); gg.lineTo(5, -40.4); gg.quadraticCurveTo(0, -39.4, -5, -40.4); gg.closePath(); }, '#3fb8ff');
      g.restore();
      g.save(); g.globalAlpha = .35; g.strokeStyle = '#062a72'; g.lineWidth = .9;
      g.beginPath(); g.moveTo(-5.4, -46.6); g.lineTo(5.4, -46.6); g.stroke(); g.restore();
    }
    // ظل تحت حافة الأفرول عند الوسط
    g.save(); g.globalAlpha = .35;
    fill(g, gg => { gg.moveTo(-BW, -38.6); gg.quadraticCurveTo(0, -36.6, BW, -38.6); gg.lineTo(BW, -37.4); gg.quadraticCurveTo(0, -35.4, -BW, -37.4); gg.closePath(); }, '#04164a');
    g.restore();
    // حمالات
    const stW = 4.2;
    if (!side) {
      for (const sx of [-1, 1]) {
        const x0 = sx * BW * .62, x1 = sx * (BW * .74);
        const strap = gg => {
          gg.moveTo(x0 - stW / 2, -51.6);
          gg.lineTo(x1 - stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x1 + stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x0 + stW / 2, -51.6);
          gg.closePath();
        };
        gradFill(g, strap, [[0, C.denHi], [.5, C.den], [1, C.denSh]], x0, -63, x1, -51);
        // إبزيم
        fill(g, gg => rr(gg, x0 - 1.9, -51.4, 3.8, 2.6, .7), '#e8b83a');
        fill(g, gg => rr(gg, x0 - 1.4, -50.9, 2.8, 1.5, .5), '#8a6410');
      }
    } else {
      fill(g, gg => { gg.moveTo(-2.6, -51.6); gg.lineTo(-3.6, -63); gg.lineTo(.4, -63); gg.lineTo(1.2, -51.6); gg.closePath(); }, C.den);
    }
  }

  // الراس
  const HCY = -77.2, HRX = 13.0, HRY = 14.2;
  function head(g) {
    // ودان
    for (const sx of [-1, 1]) {
      const ear = gg => ell(gg, sx * (HRX - .6), HCY + 2.6, 3.1, 4.2);
      gradFill(g, ear, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], sx * 8, HCY - 2, sx * 16, HCY + 7);
      soft(g, ear, sx * (HRX - 1.4), HCY + 2.4, 3.4, 'rgba(150,80,35,A)', .45);
    }
    // الوش
    const face = gg => ell(gg, 0, HCY, HRX, HRY);
    gradFill(g, face, [[0, C.skinHi], [.42, C.skin], [1, C.skinMid]], -HRX, HCY - HRY, HRX, HCY + HRY);
    soft(g, face, HRX * .72, HCY + 5, HRX, 'rgba(150,80,35,A)', .5);
    soft(g, face, -HRX * .5, HCY - 3, HRX * .8, 'rgba(255,240,220,A)', .5);
    // ظل تحت القبعة
    soft(g, face, 0, HCY - HRY * .62, HRX * 1.05, 'rgba(120,70,30,A)', .22);
    // خدود
    g.save(); g.globalAlpha = .30;
    fill(g, gg => ell(gg, -6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    fill(g, gg => ell(gg, 6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    g.restore();
  }

  function faceFront(g) {
    const ey = HCY - 1.8, ex = 5.1;
    for (const sx of [-1, 1]) {
      // عين
      fill(g, gg => ell(gg, sx * ex, ey, 2.7, 3.1), '#fffdf6');
      fill(g, gg => ell(gg, sx * ex + .3, ey + .5, 1.55, 1.95), C.eye);
      fill(g, gg => ell(gg, sx * ex - .3, ey - .7, .7, .8), '#ffffff');
      // حاجب
      fill(g, gg => { gg.moveTo(sx * ex - 2.6, ey - 4.6); gg.quadraticCurveTo(sx * ex, ey - 6.2, sx * ex + 2.6, ey - 4.4); gg.lineTo(sx * ex + 2.6, ey - 3.4); gg.quadraticCurveTo(sx * ex, ey - 5, sx * ex - 2.6, ey - 3.6); gg.closePath(); }, C.hair);
    }
    // مناخير
    const nose = gg => {
      gg.moveTo(-1.2, HCY + .6);
      gg.bezierCurveTo(-2.4, HCY + 3.2, -1.6, HCY + 4.6, 0, HCY + 4.8);
      gg.bezierCurveTo(1.8, HCY + 4.6, 2.4, HCY + 3, 1.4, HCY + .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#dc9a68']], -2, HCY, 2, HCY + 5);
    soft(g, nose, 0, HCY + 4.4, 2.6, 'rgba(140,70,30,A)', .5);
    // شنب
    const mus = gg => {
      gg.moveTo(-6.6, HCY + 5.4);
      gg.bezierCurveTo(-6.8, HCY + 3.4, -3.2, HCY + 2.8, -.5, HCY + 4.4);
      gg.bezierCurveTo(1.3, HCY + 3.8, 3.2, HCY + 3.6, 4.6, HCY + 4.4);
      gg.bezierCurveTo(6.4, HCY + 3.8, 6.8, HCY + 4.2, 6.6, HCY + 5.6);
      gg.bezierCurveTo(5.9, HCY + 7.8, 2.6, HCY + 8.4, 0, HCY + 7.2);
      gg.bezierCurveTo(-2.6, HCY + 8.4, -5.9, HCY + 7.8, -6.6, HCY + 5.4);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 0, HCY + 2, 0, HCY + 9);
    soft(g, mus, -2, HCY + 4.6, 4.4, 'rgba(255,210,170,A)', .35);
    // بق
    g.save(); g.globalAlpha = .55;
    fill(g, gg => { gg.moveTo(-2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 10.4, 2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 9.6, -2.4, HCY + 8.6); gg.closePath(); }, '#8d4a2e');
    g.restore();
  }

  function hat(g) {
    const BYY = -90.8;
    // شعر تحت القبعة
    const hair = gg => {
      gg.moveTo(-12.6, BYY + 7.6);
      gg.bezierCurveTo(-13.4, BYY - 2.6, -7.8, BYY - 6, 0, BYY - 5.8);
      gg.bezierCurveTo(7.8, BYY - 6, 13.4, BYY - 2.6, 12.6, BYY + 7.6);
      gg.bezierCurveTo(7.6, BYY + 4.2, -7.6, BYY + 4.2, -12.6, BYY + 7.6);
      gg.closePath();
    };
    gradFill(g, hair, [[0, C.hairHi], [.5, C.hair], [1, C.hairSh]], -12, BYY - 6, 12, BYY + 8);
    // التاج
    const crown = gg => {
      gg.moveTo(-9.6, BYY + 2.2);
      gg.bezierCurveTo(-10.2, BYY - 7.6, -6.4, BYY - 11.6, 0, BYY - 11.6);
      gg.bezierCurveTo(6.4, BYY - 11.6, 10.2, BYY - 7.6, 9.4, BYY + 2.2);
      gg.closePath();
    };
    gradFill(g, crown, [[0, C.hatHi], [.34, C.hat], [1, C.hatMid]], -9, BYY - 13, 9, BYY + 2);
    soft(g, crown, 7.6, BYY - 2, 7.4, 'rgba(190,90,10,A)', .55);
    soft(g, crown, -3.6, BYY - 8, 6, 'rgba(255,255,220,A)', .5);
    // شريط
    const band = gg => {
      gg.moveTo(-9.6, BYY - .6);
      gg.bezierCurveTo(-5, BYY - 3, 5, BYY - 3, 9.6, BYY - .6);
      gg.lineTo(9.4, BYY + 2.4);
      gg.bezierCurveTo(5, BYY + .6, -5, BYY + .6, -9.4, BYY + 2.4);
      gg.closePath();
    };
    gradFill(g, band, [[0, '#c9701f'], [1, C.bandSh]], 0, BYY - 3, 0, BYY + 3);
    // الحافة
    const brim = gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17, BYY + 1.8, -9, BYY + .2, 0, BYY + .2);
      gg.bezierCurveTo(9, BYY + .2, 17, BYY + 1.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(17.4, BYY + 9.8, 9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(-9.4, BYY + 11.8, -17.4, BYY + 9.8, -19.4, BYY + 5.4);
      gg.closePath();
    };
    gradFill(g, brim, [[0, C.hatHi], [.3, C.hat], [.72, C.hatMid], [1, C.hatSh]], -20, BYY - 1, 20, BYY + 13);
    soft(g, brim, 10, BYY + 9, 13, 'rgba(190,90,10,A)', .6);
    soft(g, brim, -8, BYY + 3.4, 11, 'rgba(255,255,220,A)', .55);
    // سماكة الحافة الأمامية
    fill(g, gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17.4, BYY + 9.8, -9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(9.4, BYY + 11.8, 17.4, BYY + 9.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(16.4, BYY + 8, 8.6, BYY + 9.2, 0, BYY + 9.2);
      gg.bezierCurveTo(-8.6, BYY + 9.2, -16.4, BYY + 8, -19.4, BYY + 5.4);
      gg.closePath();
    }, 'rgba(200,120,20,.55)');
    // لمعة على الحافة
    fill(g, gg => ell(gg, -7.6, BYY + 3.2, 5.8, 1.6, -.16), 'rgba(255,252,214,.6)');
  }

  /* ================= التجميع ================= */
  function paintChar(g, dir, ph, walk) {
    const t = ph / 8 * Math.PI * 2;
    const s = walk ? Math.sin(t) : 0;
    const bob = walk ? -Math.abs(Math.cos(t)) * 1.6 : 0;
    const legA = s * .34, legB = -s * .34;
    const armA = -s * .30, armB = s * .30;

    g.save(); g.translate(0, bob);
    if (dir === 'df' || dir === 'db') {
      const back = dir === 'db';
      // ظل بين الرجلين
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-1.6, -34); gg.quadraticCurveTo(0, -24, -1.2, -13); gg.lineTo(1.2, -13); gg.quadraticCurveTo(0, -24, 1.6, -34); gg.closePath(); }, '#062a72');
      g.restore();
      // رجلين
      g.save(); g.translate(-5.4, -34); g.globalAlpha = .97; leg(g, legB, true); g.restore();
      boot(g, -5.4 + Math.sin(legB) * 23, 0, false);
      g.save(); g.translate(5.4, -34); leg(g, legA, false); g.restore();
      boot(g, 5.4 + Math.sin(legA) * 23, 0, false);
      // الدراعات
      torso(g, false);
      g.save(); g.translate(-13.4, -60.2); arm(g, armA - .14, back); g.restore();
      g.save(); g.translate(13.4, -60.2); arm(g, armB + .14, back); g.restore();
      if (back) { headBack(g); hatBack(g); }
      else { head(g); faceFront(g); hat(g); }
    } else {
      g.save(); if (dir === 'dl') g.scale(-1, 1);
      g.save(); g.translate(-1.6, -34); g.globalAlpha = .95; leg(g, legB * .7, true); g.restore();
      boot(g, -1.6 + Math.sin(legB * .7) * 23, 0, true);
      g.save(); g.translate(1.8, -34); leg(g, legA * .7, false); g.restore();
      boot(g, 1.8 + Math.sin(legA * .7) * 23, 0, true);
      g.save(); g.translate(-3.4, -59); g.globalAlpha = .93; arm(g, -armB * .8, true); g.restore();
      torso(g, true);
      g.save(); g.translate(4.6, -59); arm(g, armA * 1.05 + .06, false); g.restore();
      g.save(); g.translate(1.2, 0); head(g); faceSide(g, dir); hat(g); g.restore();
      g.restore();
    }
    g.restore();
  }

  function headBack(g) {
    const hb = gg => ell(gg, 0, HCY, HRX - .5, HRY - .5);
    gradFill(g, hb, [[0, C.hairHi], [.45, C.hair], [1, C.hairSh]], -HRX, HCY - 14, HRX, HCY + 14);
    soft(g, hb, 4, HCY + 4, 10, 'rgba(20,10,0,A)', .45);
    soft(g, hb, -4, HCY - 5, 8, 'rgba(140,100,50,A)', .4);
  }
  function hatBack(g) {
    hat(g);
  }
  function faceSide(g, dir) {
    const s = dir === 'dr' ? 1 : -1;
    g.save(); g.scale(s, 1);
    const ey = HCY - 1.4;
    fill(g, gg => ell(gg, 6.0, ey, 2.4, 2.8), '#fffdf6');
    fill(g, gg => ell(gg, 6.3, ey + .5, 1.4, 1.8), C.eye);
    fill(g, gg => ell(gg, 5.7, ey - .7, .65, .75), '#ffffff');
    fill(g, gg => { gg.moveTo(3.4, ey - 4.4); gg.quadraticCurveTo(6, ey - 6, 8.6, ey - 4.2); gg.lineTo(8.6, ey - 3.2); gg.quadraticCurveTo(6, ey - 4.8, 3.4, ey - 3.4); gg.closePath(); }, C.hair);
    const nose = gg => {
      gg.moveTo(10.2, HCY - .6);
      gg.bezierCurveTo(12.4, HCY + 1.6, 12.4, HCY + 4.2, 10.4, HCY + 4.8);
      gg.bezierCurveTo(9.6, HCY + 3.4, 9.4, HCY + 1.4, 10.2, HCY - .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#d8955f']], 9, HCY, 13, HCY + 5);
    const mus = gg => {
      gg.moveTo(3.4, HCY + 5.2);
      gg.bezierCurveTo(7, HCY + 3.6, 11.6, HCY + 4, 12.4, HCY + 6);
      gg.bezierCurveTo(10.4, HCY + 8.4, 6, HCY + 8.4, 3.2, HCY + 7);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 3, HCY + 3, 12, HCY + 8);
    g.restore();
  }

  /* ================= كاش ================= */
  const SPR = {};
  const LW = 108, LH = 128, BX = 54, BY = 116;
  function sprite(dir, ph, walk) {
    const key = dir + (walk ? 'w' + ph : 'i');
    if (SPR[key]) return SPR[key];
    const c = document.createElement('canvas');
    c.width = LW * S; c.height = LH * S;
    const g = c.getContext('2d');
    g.setTransform(S, 0, 0, S, 0, 0);
    g.translate(BX, BY);
    g.lineJoin = 'round';
    try { paintChar(g, dir, ph, walk); } catch (e) { }
    const d = document.createElement('canvas');
    d.width = LW; d.height = LH;
    const dg = d.getContext('2d');
    dg.imageSmoothingEnabled = true; dg.imageSmoothingQuality = 'high';
    dg.drawImage(c, 0, 0, LW * S, LH * S, 0, 0, LW, LH);
    SPR[key] = d;
    return d;
  }

  /* تحميل شيت المزارع المرسوم (ملف منفصل) */
  try {
    if (!window.__fshLoader) {
      window.__fshLoader = 1;
      const sc = document.createElement('script');
      sc.src = 'farmer_sheet.js'; sc.async = true;
      document.head.appendChild(sc);
    }
  } catch (e) { }

  const SROW = { df: 0, dr: 1, dl: 2, db: 3 };

  function drawFarmerHQ(x, y) {
    const dir = ME.dir || 'df';
    const walk = !!ME.moving;
    let ph = 0;
    if (walk) {
      const cyc = (ME.ph || 0) * 10.5 / (Math.PI * 2);
      ph = ((Math.floor(cyc * 8) % 8) + 8) % 8;
    }
    const SH = window.__fsh;
    if (SH) {
      // الشيت المرسوم: ٤ اتجاهات × ٤ فريمات
      const CW = 108, CH = 128, row = (SROW[dir] === undefined ? 0 : SROW[dir]);
      const fr = walk ? (ph % 4) : 0;
      ctx.save();
      ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
      ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.drawImage(SH, fr * CW, row * CH, CW, CH, x - 54, y - 116, CW, CH);
      ctx.restore();
      return;
    }
    const c = sprite(dir, ph, walk);
    ctx.save();
    ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
    ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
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
  const storeB = () => (S.builds || []).find(b => b.id === 'store');
  const storeLvl = () => { const b = storeB(); return b ? (b.lvl === undefined ? (S.silo.lvl || 0) : b.lvl) : (S.silo.lvl || 0); };
  const siloCap = () => Math.max(200 + storeLvl() * 100, cropsTotal());
  window.siloFull = () => cropsTotal() >= siloCap();
  const siloUpCost = () => ({ coins: 900 + (S.silo.lvl || 0) * 900, w: 18 + (S.silo.lvl || 0) * 10, st: 12 + (S.silo.lvl || 0) * 8 });
  function siloUpgrade() {
    fieldTick();
    const c = siloUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    if ((S.field.w || 0) < c.w || (S.field.st || 0) < c.st) { toast('محتاج ' + c.w + ' خشب و ' + c.st + ' حجر من حقل الجمع'); return; }
    S.coins -= c.coins; S.field.w -= c.w; S.field.st -= c.st; S.silo.lvl = (S.silo.lvl || 0) + 1;
    { const sb = (S.builds || []).find(x => x.id === 'store'); if (sb) sb.lvl = S.silo.lvl; }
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

  window.openStore = openSilo;
  window.__farm = { openHub: openHub, orders: () => S.orders, field: () => S.field, siloCap: siloCap, cropsTotal: cropsTotal, merchPhase: merchPhase, ensure: ensure };
})();
/* ================= طبقة الرسم المرسوم (painted art) ================= */
(function () {
  if (window.__paintedLayer) return; window.__paintedLayer = 1;
  var NAMES = ['cow', 'hen', 'house', 'barn', 'granary'];
  var P = {};
  var RS = 3;
  function addScript(src) {
    try { var s = document.createElement('script'); s.src = src; s.async = true; document.head.appendChild(s); } catch (e) { }
  }
  addScript('painted_art.js');
  function poll() {
    var D = window.PAINTED;
    if (D) {
      for (var i = 0; i < NAMES.length; i++) {
        var k = NAMES[i];
        if (P[k] || !D[k]) continue;
        (function (name) {
          var im = new Image();
          im.onload = function () { P[name] = im; };
          im.src = D[name];
        })(k);
      }
    }
    for (var j = 0; j < NAMES.length; j++) if (!P[NAMES[j]]) return false;
    return true;
  }
  var ticks = 0;
  var iv = setInterval(function () { ticks++; if (poll() || ticks > 400) clearInterval(iv); }, 200);
  function shadow(g, x, y, rx, ry, a) {
    g.save(); g.globalAlpha = a; g.fillStyle = '#12300f';
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.restore();
  }
  var ocow = window.cow, ochick = window.chick;
  window.cow = function (g) {
    var im = P.cow;
    if (!im) return ocow && ocow.apply(this, arguments);
    var w = 46, h = w * im.height / im.width;
    shadow(g, 0, .6, 17, 5.4, .26);
    g.drawImage(im, -24, -h, w, h);
  };
  window.chick = function (g, x, y, s, flip) {
    var im = P.hen;
    if (!im) return ochick && ochick.apply(this, arguments);
    g.save(); g.translate(x, y); g.scale((flip ? -1 : 1) * s, s);
    var h = 15.5, w = h * im.width / im.height;
    shadow(g, 0, .4, 6.2, 2.1, .28);
    g.drawImage(im, -w / 2, -h, w, h);
    g.restore();
  };
  function inkBox(c) {
    try {
      var cv = c.cv, w = cv.width, h = cv.height;
      var sc = document.createElement('canvas'); sc.width = w; sc.height = h;
      var sg = sc.getContext('2d'); sg.drawImage(cv, 0, 0);
      var d = sg.getImageData(0, 0, w, h).data;
      var x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 12) {
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return null;
      return { x: x0 / RS + c.bx, y: y0 / RS + c.by, w: (x1 - x0 + 1) / RS, h: (y1 - y0 + 1) / RS };
    } catch (e) { return null; }
  }
  function kindOf(key) {
    if (key === 'barn') return 'barn';
    if (key === 'house') return 'house';
    if (key.indexOf('gran_') === 0) return 'granary';
    return null;
  }
  function build(bx, by, bw, bh, fn) {
    var cv = document.createElement('canvas');
    cv.width = Math.ceil(bw * RS); cv.height = Math.ceil(bh * RS);
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    fn(g);
    return { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
  }
  var GSLOTS = [[-27, 8], [-1, 13], [25, 8], [1, -1], [-38, -1]];
  var ospr = window.spr, cache = {}, selfCache = {};
  window.spr = function (key, bx, by, bw, bh, fn) {
    var kind = kindOf(key);
    var im = kind && P[kind];
    if (!im) {
      if ((key === 'pen_cow' || key === 'pen_chicken') && P.cow && P.hen) {
        if (selfCache[key]) return selfCache[key];
        selfCache[key] = build(bx, by, bw, bh, fn);
        return selfCache[key];
      }
      return ospr.apply(this, arguments);
    }
    if (cache[key]) return cache[key];
    var base = ospr.apply(this, arguments);
    var bb = inkBox(base) || { x: bx, y: by, w: bw, h: bh };
    var cv = document.createElement('canvas');
    cv.width = base.cv.width; cv.height = base.cv.height;
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    var pad = Math.min(4, bb.h * .04);
    shadow(g, bb.x + bb.w * .5, bb.y + bb.h - pad * .6, bb.w * .40, bb.w * .12, .22);
    g.drawImage(im, bb.x, bb.y + pad, bb.w, bb.h - pad);
    if (kind === 'granary' && window.drawGoodsPile) {
      var sig = key.slice(5), parts = sig.match(/(jar|wheel|sack|basket|bale)(\d)/g) || [];
      for (var i = 0; i < parts.length; i++) {
        var sl = GSLOTS[i] || GSLOTS[0];
        try { window.drawGoodsPile(g, sl[0], sl[1], parts[i].replace(/\d/g, ''), +parts[i].replace(/\D/g, '')); } catch (e) { }
      }
    }
    cache[key] = { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
    return cache[key];
  };
  window.__painted = {
    ready: function () { return Object.keys(P); },
    reset: function () { for (var k in cache) delete cache[k]; for (var j in selfCache) delete selfCache[j]; }
  };
})();


/* ===== المخزن مبنى مستقل: تعريف + ترحيل للحفظ القديم ===== */
(function () {
  if (window.__storeBuild) return; window.__storeBuild = 1;
  function addDef() {
    try {
      if (typeof BUILDS === 'undefined' || !BUILDS) return false;
      if (BUILDS.some(function (b) { return b.id === 'store'; })) return true;
      BUILDS.push({
        id: 'store', name: 'مخزن', icon: 'silo', img: 'store', iw: 118, ib: 10,
        lvl: 1, cost: 600, xp: 40, build: 1,
        desc: 'المخزن بيحفظ المحاصيل والمنتجات — كل مستوى بيزوّد السعة ١٠٠'
      });
      return true;
    } catch (e) { return false; }
  }
  function freeSpot() {
    for (var y = 0; y < 10; y++) {
      for (var x = 0; x < 10; x++) {
        try {
          if (typeof buildOk === 'function' && !buildOk(x, y)) continue;
          var yr = (typeof yardRectFor === 'function') ? yardRectFor('store', x, y, 'dl') : null;
          if (yr && typeof rectFree === 'function' && !rectFree(yr)) continue;
          return [x, y];
        } catch (e) { }
      }
    }
    return null;
  }
  function migrate() {
    try {
      if (!window.__hf || !window.__hf.S) return false;
      if (window.__visit) return false;
      var S = window.__hf.S();
      if (!S || !S.builds) return false;
      if (S.storeMig === 1) return true;
      var b = null;
      for (var i = 0; i < S.builds.length; i++) if (S.builds[i] && S.builds[i].id === 'store') b = S.builds[i];
      if (b) { if (b.lvl === undefined) b.lvl = S.silo.lvl || 0; S.storeMig = 1; return true; }
      var spot = freeSpot();
      if (!spot) return false;
      S.builds.push({ id: 'store', x: spot[0], y: spot[1], job: null, lvl: (S.silo && S.silo.lvl) || 0, yard: 1 });
      S.storeMig = 1;
      try { if (window.__hf.save) window.__hf.save(); } catch (e) { }
      try { if (window.toast) toast('المخزن بقى مبنى لوحده في الأرض'); } catch (e) { }
      return true;
    } catch (e) { return false; }
  }
  var n = 0;
  var t = setInterval(function () {
    n++;
    if (addDef() && migrate()) { clearInterval(t); return; }
    if (n > 40) clearInterval(t);
  }, 700);
  window.__store = { migrate: migrate, def: addDef };
})();


/* ===== أيقونة المخزن في السوق ===== */
(function () {
  var t = setInterval(function () {
    try {
      if (!window.PAINTED || !window.PAINTED.granary) return;
      if (typeof IMGS === 'undefined' || !IMGS) return;
      if (IMGS.store) { clearInterval(t); return; }
      var im = new Image();
      im.onload = function () { IMGS.store = im; };
      im.src = window.PAINTED.granary;
      clearInterval(t);
    } catch (e) { }
  }, 500);
})();

/* ===== stage 1: top bar + neighbour strip styled after the old game ===== */
(function () {
  var st = document.getElementById('hudTune');
  if (!st) { st = document.createElement('style'); st.id = 'hudTune'; document.head.appendChild(st); }
  st.textContent += `
  #hud{padding:calc(env(safe-area-inset-top) + 4px) 5px 0}
  #hud .row:first-child{direction:rtl;gap:5px;align-items:flex-start}
  #farmname{order:1;flex:0 1 auto;min-width:96px;max-width:38vw;height:30px;line-height:26px;font-size:13px;background:linear-gradient(#f7e6bb,#dfc08a 60%,#c9a468);border:2px solid #7d4f1d;border-radius:8px;box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.35);color:#5a3410;padding:0 8px}
  #lvl{order:2}
  #xpwrap{order:3;flex:1 1 auto;min-width:90px}
  #goldbar{order:4}
  #coinbar{order:5}
  #hud .bar{height:26px;border:2px solid #7d4f1d;border-radius:9px;background:linear-gradient(#f7e6bb,#d9b979);box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.3);color:#4a2a0c;font-weight:900}
  #xpbar{height:22px;border-radius:11px;background:linear-gradient(#cfe6a0,#a8cf6c);position:relative;overflow:hidden}
  #xpfill{background:linear-gradient(#8ed13f,#4f9a1c);box-shadow:inset 0 1px 0 #c8f08a}
  #xptxt{direction:ltr;unicode-bidi:isolate;font-size:11px;color:#2f4a10;text-shadow:0 1px 0 #eaf8c8}
  #hud .row:nth-child(2){position:absolute;top:34px;right:6px;left:auto;height:auto;justify-content:flex-end;gap:4px;flex-direction:row-reverse}
  #moregold{height:18px;font-size:10.5px;padding:0 8px;border-radius:0 0 9px 9px;border-top:0;background:linear-gradient(#b98a4e,#8a5a22);color:#ffeec2;box-shadow:0 2px 0 #5f3a12}
  #moregold i{color:#ffd23a}
  #nbrwrap{margin-top:0;background:linear-gradient(#c79a5d,#a3743c);border:2px solid #6b4416;border-radius:10px 10px 0 0;box-shadow:inset 0 1px 0 #e3c491,0 -2px 8px rgba(0,0,0,.28)}
  #nbr{gap:4px}
  #nbr .nb{background:linear-gradient(#f8e9c4,#e0c48f);border:2px solid #7d4f1d;border-radius:8px;min-width:56px;box-shadow:inset 0 1px 0 #fff8e2,0 2px 0 #6b4416}
  #nbr .nb span{font-size:10px;color:#4a2a0c;font-weight:900}
  #nbr .nb small{color:#6b4416}
  .narr{background:linear-gradient(#c79a5d,#8a5a22);border:2px solid #6b4416;border-radius:8px}
`;
})();

/* ===== NPC neighbours: in-world farm characters (not real users) ===== */
(function () {
  const HF = window.__hf;
  if (!HF || window.__npcReady) return;
  window.__npcReady = true;

  const NPCS = [
    { id: 'npc1', name: 'عم رجب', farm: 'مزرعة النخيل', lvl: 24, seed: 11, av: 3 },
    { id: 'npc2', name: 'أم خيرية', farm: 'مزرعة البركة', lvl: 19, seed: 27, av: 5 },
    { id: 'npc3', name: 'حسن الفلاح', farm: 'أرض الحسن', lvl: 31, seed: 43, av: 7 },
    { id: 'npc4', name: 'ستيتة', farm: 'مزرعة الورد', lvl: 15, seed: 59, av: 9 },
    { id: 'npc5', name: 'عبده', farm: 'مزرعة الخير', lvl: 22, seed: 71, av: 2 },
    { id: 'npc6', name: 'زينب', farm: 'مزرعة الشمس', lvl: 12, seed: 87, av: 6 }
  ];
  const byId = {}; NPCS.forEach(n => byId[n.id] = n);

  const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  function npcFarm(n) {
    const R = rnd(n.seed);
    const t = now();
    const N = PC * PC;
    const plots = Array.from({ length: N }, () => ({ open: false, crop: null, t: 0, wet: 0 }));
    const ids = Object.keys(CROP).filter(k => CROP[k].lvl <= n.lvl);
    for (let i = 0; i < N; i++) {
      plots[i].open = true;
      if (R() < 0.92) {
        const cid = ids[Math.floor(R() * ids.length)];
        plots[i].crop = cid;
        plots[i].t = t - Math.floor(CROP[cid].time * 1000 * (0.15 + R() * 0.8));
        plots[i].wet = R() < 0.45 ? 1 : 0;
      }
    }
    return {
      v: 4, player: n.name, av: null, house: 0, land: [0, 0, 12, 12], landN: 0, pen: null, pens: null, fences: [],
      name: n.farm, coins: 1200 + n.lvl * 340, gold: 1 + (n.lvl % 4), xp: n.lvl * 40, level: n.lvl,
      plots, barn: {}, prod: {}, animals: [], builds: [], decor: [], gift: 0,
      stats: { planted: 0, harvested: 0, earned: 0, bought: 0 }, claimed: {}, nbr: {}, hand: null, created: t
    };
  }

  const dayKey = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  let rec = {};
  try { rec = JSON.parse(localStorage.getItem('hf_npc') || '{}'); } catch (e) { rec = {}; }
  if (rec.day !== dayKey()) rec = { day: dayKey(), acts: {}, total: 0 };
  const saveRec = () => { try { localStorage.setItem('hf_npc', JSON.stringify(rec)); } catch (e) { } };
  const MAXTOTAL = 6;
  const actLeft = id => (rec.acts[id] || []).length < 4 && rec.total < MAXTOTAL;

  function cards() {
    const w = document.getElementById('nbr'); if (!w) return;
    if (w.querySelector('.nb.npc')) return;
    NPCS.forEach(n => {
      const d = document.createElement('div');
      d.className = 'nb npc';
      d.innerHTML = '<i><svg viewBox="0 0 48 48"><use href="#i-star"/></svg><b>' + n.lvl + '</b></i>';
      try { const cv = avatar(n.av, 38, 36); cv.style.cssText = 'width:38px;height:36px'; d.appendChild(cv); } catch (e) { }
      const s = document.createElement('span'); s.textContent = n.name; d.appendChild(s);
      const sm = document.createElement('small'); sm.textContent = actLeft(n.id) ? 'زور' : 'خلصت'; d.appendChild(sm);
      d.onclick = () => visitNpc(n.id);
      w.appendChild(d);
    });
  }
  function watch() {
    const w = document.getElementById('nbr'); if (!w) return setTimeout(watch, 500);
    new MutationObserver(() => setTimeout(cards, 0)).observe(w, { childList: true });
    cards();
  }
  watch();

  let keep = null;
  function render() { try { HF.layoutAnimals(); } catch (e) { } try { HF.fitView(); } catch (e) { } try { HF.set(() => { }); } catch (e) { } }
  function banner(n) {
    let b = document.getElementById('npcBanner');
    if (!b) { b = document.createElement('div'); b.id = 'npcBanner'; document.body.appendChild(b); }
    const acts = rec.acts[n.id] || [];
    const btn = (k, label) => {
      const e = document.createElement('button');
      e.textContent = label + (acts.indexOf(k) >= 0 ? ' ✓' : '');
      e.disabled = acts.indexOf(k) >= 0 || !actLeft(n.id);
      e.onclick = () => act(n, k); return e;
    };
    b.innerHTML = '<div class="t">' + n.farm + ' — ' + n.name + ' · مستوى ' + n.lvl + '</div>';
    const row = document.createElement('div'); row.className = 'r';
    row.appendChild(btn('water', '💧 اسقي'));
    row.appendChild(btn('weed', '🌿 انزع حشيش'));
    row.appendChild(btn('pest', '🐛 ساعد ضد الحشرات'));
    row.appendChild(btn('steal', '🧺 اسرق حاجة'));
    b.appendChild(row);
    const back = document.createElement('button'); back.className = 'bk'; back.textContent = 'ارجع لمزرعتك';
    back.onclick = leave; b.appendChild(back);
    b.style.display = 'block';
  }
  function act(n, k) {
    const acts = rec.acts[n.id] = rec.acts[n.id] || [];
    if (acts.indexOf(k) >= 0 || !actLeft(n.id)) { toast('خلاص، جرب بكرة'); return; }
    acts.push(k); rec.total++; saveRec();
    const S = HF.S();
    const me = keep || S;
    if (k === 'water') { (S.plots || []).forEach(p => { if (p.open && p.crop) p.wet = 1; }); me.coins += 6; me.xp += 2; toast('سقيت زرعه. +6 عملة'); }
    else if (k === 'weed') { me.coins += 4; me.xp += 2; toast('نضفت الحشيش. +4 عملة'); }
    else if (k === 'pest') { me.coins += 8; me.xp += 3; toast('ساعدته ضد الحشرات. +8 عملة'); }
    else { const got = window.__stealFrom ? window.__stealFrom(n.id, S.plots) : null; if (!got) { acts.pop(); rec.total--; saveRec(); banner(n); toast('مفيش حاجة ناضجة تسرقها'); return; } me.barn = me.barn || {}; me.barn[got.crop] = (me.barn[got.crop] || 0) + got.n; toast('خدت ' + got.n + ' ' + got.name + ' من أرضه'); }
    render(); banner(n); cards();
  }
  function visitNpc(id) {
    const n = byId[id]; if (!n || window.__visit) return;
    keep = JSON.parse(JSON.stringify(HF.S()));
    window.__visit = true;
    const S = HF.S();
    Object.keys(S).forEach(k => delete S[k]);
    Object.assign(S, npcFarm(n));
    document.body.classList.add('visiting');
    render(); try { HF.cam.s = 1.5; HF.clampCam(); } catch (e) { }
    banner(n);
    toast('بتزور ' + n.farm);
  }
  function leave() {
    if (!window.__visit || !keep) return;
    const S = HF.S();
    Object.keys(S).forEach(k => delete S[k]);
    Object.assign(S, keep);
    keep = null; window.__visit = false;
    document.body.classList.remove('visiting');
    const b = document.getElementById('npcBanner'); if (b) b.style.display = 'none';
    render(); cards();
  }
  const st = document.createElement('style');
  st.textContent = '#npcBanner{position:fixed;left:8px;right:8px;bottom:12px;z-index:40;display:none;background:linear-gradient(#7b4b17,#5a3410);border:3px solid #e8c878;border-radius:14px;padding:8px 10px;color:#fff6d8;font:800 14px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;text-align:center;direction:rtl;box-shadow:0 6px 18px rgba(0,0,0,.4)}'
      + '#npcBanner .t{font-size:13px;margin-bottom:6px;color:#ffe9b0}'
      + '#npcBanner .r{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}'
      + '#npcBanner button{font:inherit;font-size:12px;padding:6px 10px;border-radius:10px;border:2px solid #f6e3b6;background:linear-gradient(#c99552,#9a6a2c);color:#fff;box-shadow:0 2px 0 #4a2a0c}'
      + '#npcBanner button:disabled{opacity:.45}'
      + '#npcBanner .bk{margin-top:8px;background:#b8452c;border-color:#fff;padding:5px 18px}'
      + '#nbr .nb.npc{outline:2px solid #ffd23a}';
  document.head.appendChild(st);
  window.__npc = { NPCS, visitNpc, leave, cards };
})();

/* ===== stage 2: shop window + tool palette styled after the old game ===== */
(function () {
  var st = document.getElementById('mzrStage2');
  if (!st) { st = document.createElement('style'); st.id = 'mzrStage2'; document.head.appendChild(st); }
  st.textContent += `
  #ov .dlg:has(.grid){width:min(96vw,660px);max-width:660px;border-radius:14px 14px 10px 10px;border-color:#8a5a22;box-shadow:0 10px 30px rgba(0,0,0,.45)}
  #ov .dlg:has(.grid)::before{content:'';display:block;height:16px;margin:-1px -1px 0;border-radius:12px 12px 0 0;
    background:repeating-linear-gradient(90deg,#d33a2a 0 14px,#f7e6bb 14px 28px);
    box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}
  #ov .dlg:has(.grid) h2{background:linear-gradient(#f3dfae,#dcbe86);border-bottom:2px solid #b98a4e}
  .tabs{gap:3px;padding:6px 6px 0;background:transparent}
  .tab{background:linear-gradient(#fdf3d8,#e8d3a6);border:2px solid #b98a4e;border-bottom:0;color:#5a3410;
    border-radius:9px 9px 0 0;font-size:11px;padding:4px 1px 3px}
  .tab.on{background:linear-gradient(#ffc94a,#e8951a);border-color:#b86c0c;color:#4a2200;transform:translateY(1px)}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  @media (min-width:520px){ .grid{grid-template-columns:repeat(4,minmax(0,1fr))} }
  .card{background:linear-gradient(#fffdf3,#f7edd2);border:2px solid #cbb083;border-radius:12px;min-height:150px;
    box-shadow:inset 0 1px 0 #fff,0 2px 0 #c9a468}
  .card .lv{position:absolute;top:4px;left:4px;background:radial-gradient(#7fc4ee,#2b7fb8);border:2px solid #fff;
    color:#fff;border-radius:50%;width:20px;height:20px;line-height:16px;padding:0;font-size:10.5px;box-shadow:0 1px 2px rgba(0,0,0,.3)}
  .card .buy{background:linear-gradient(#7ed957,#3f9a1a);border:2px solid #2f7412;color:#fff;border-radius:8px;
    box-shadow:0 2px 0 #265c0d;font-size:11.5px;padding:4px 6px;margin-top:auto;width:100%}
  .card .buy.gray{background:linear-gradient(#cfcfcf,#9a9a9a);border-color:#7a7a7a;box-shadow:0 2px 0 #6a6a6a}
  .card h4{font-size:12.5px}
  .card p{font-size:10px;line-height:1.25;max-height:2.6em;overflow:hidden}
  #tools{background:linear-gradient(#c08b4f,#8a5a22);border:2px solid #6b4416;border-radius:12px;box-shadow:inset 0 1px 0 #e3c491,0 3px 8px rgba(0,0,0,.4)}
  .tb{background:linear-gradient(#fff6d8,#e3c893);border:1px solid #9d6a2f;border-radius:7px}
  .tb.sel{background:linear-gradient(#ffe08a,#f0b429);border-color:#b86c0c;box-shadow:0 0 0 2px #fff6d8 inset}
  #zoomrow .zb{background:linear-gradient(#c79a5d,#8a5a22);border:2px solid #6b4416;border-radius:9px;box-shadow:inset 0 1px 0 #e3c491}
  `;
  return { ok: 1 };
})();

/* ===== mechanics: data tables, daily XP cap, real stealing rules ===== */
(function () {
  const HF = window.__hf;
  if (!HF || window.__mechReady) return;
  window.__mechReady = true;

  const DATA = window.MZR_DATA = {
    crops: [
      { id: 'clover', n: 'برسيم', lvl: 1, buy: 15, hours: 4, sell: 20 },
      { id: 'grape', n: 'عنب أخضر', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'peach', n: 'دراق', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'pineapple', n: 'أناناس', lvl: 3, buy: 105, hours: 10, sell: 116 },
      { id: 'wheat', n: 'قمح', lvl: 3, buy: 35, hours: 12, sell: 48 },
      { id: 'grass', n: 'عشب', lvl: 4, buy: 15, hours: 1, sell: 17 },
      { id: 'corn', n: 'ذرة', lvl: 5, buy: 60, hours: 20, sell: 80 },
      { id: 'cucumber', n: 'خيار', lvl: 6, buy: 36, hours: 6, sell: 45 },
      { id: 'cactus', n: 'صبّار', lvl: 6, buy: 60, hours: 10, sell: 69 },
      { id: 'mushroom', n: 'فطر', lvl: 8, buy: 75, hours: 8, sell: 84 },
      { id: 'coffee', n: 'شجرة بن', lvl: 8, buy: 110, hours: 6, sell: 117 },
      { id: 'cactusflower', n: 'صبّار مزهر', lvl: 9, buy: 125, hours: 12, sell: 137 },
      { id: 'lavender', n: 'خزامى', lvl: 12, buy: 45, hours: 6, sell: 51 },
      { id: 'rice', n: 'أرز', lvl: 15, buy: 95, hours: 14, sell: 110 },
      { id: 'sugarcane', n: 'قصب السكر', lvl: 22, buy: 105, hours: 12, sell: 120 },
      { id: 'watermelon', n: 'بطيخ', lvl: 29, buy: 185, hours: 9, sell: 199 },
      { id: 'beans', n: 'فول', lvl: 30, buy: 370, hours: 14, sell: 383 },
      { id: 'leek', n: 'كراث', lvl: 30, buy: 350, hours: 16, sell: 365 },
      { id: 'sunflower', n: 'عبّاد الشمس', lvl: 31, buy: 215, hours: 15, sell: 231 },
      { id: 'tulip', n: 'توليب', lvl: 31, buy: 215, hours: 15, sell: 231 },
      { id: 'lettuce', n: 'خس', lvl: 35, buy: 160, hours: 8, sell: 170 },
      { id: 'tea', n: 'شاي', lvl: 38, buy: 110, hours: 12, sell: 126 },
      { id: 'dates', n: 'تمر', lvl: 43, buy: 160, hours: 18, sell: 180 },
      { id: 'pepper', n: 'فلفل أحمر', lvl: 60, buy: 740, hours: 14, sell: 765 }
    ],
    animals: [
      { id: 'bull', n: 'ثور فرنسي', lvl: 5, price: 2000, secs: 90, prod: 'لحم', sell: 20 },
      { id: 'cow', n: 'بقرة هولندية', lvl: 7, price: 2500, secs: 60, prod: 'حليب', sell: 25 },
      { id: 'rabbit', n: 'أرنب أنجورا', lvl: 8, price: 3500, secs: 90, prod: 'فرو', sell: 94 },
      { id: 'buffalo', n: 'جاموس', lvl: 9, price: 3000, secs: 75, prod: 'حليب جاموس', sell: 49 },
      { id: 'sheep', n: 'خروف', lvl: 12, price: 3000, secs: 90, prod: 'صوف', sell: 63 },
      { id: 'peacock', n: 'طاووس', lvl: 15, price: 10500, secs: 90, prod: 'ريش', sell: 126 },
      { id: 'ostrich', n: 'نعامة', lvl: 18, price: 4000, secs: 90, prod: 'ريش النعام', sell: 45 },
      { id: 'ram', n: 'كبش الأضحية', lvl: 30, price: 24000, secs: 120, prod: 'لحم ضأن', sell: 450 },
      { id: 'deer', n: 'غزال', lvl: 31, price: 28000, secs: 180, prod: 'لحم غزال', sell: 423 },
      { id: 'alpaca', n: 'ألبكة', lvl: 35, price: 25000, secs: 90, prod: 'صوف ألبكة', sell: 205 },
      { id: 'camel', n: 'جمل بني', lvl: 41, price: 50000, secs: 90, prod: 'حليب جمل', sell: 115 }
    ],
    factories: [
      { n: 'قن دجاج', lvl: 5, price: 900, secs: 120, prod: 'بيض', sell: 102 },
      { n: 'عصّارة', lvl: 6, price: 2500, secs: 60, prod: 'عصير عنب', sell: 126 },
      { n: 'آلة قهوة', lvl: 8, price: 3500, secs: 35, prod: 'قهوة موكا', sell: 177 },
      { n: 'آلة عطور', lvl: 12, price: 4000, secs: 50, prod: 'عطر', sell: 80 },
      { n: 'حليب ماعز', lvl: 15, price: 6000, secs: 70, prod: 'لبن بالبطيخ', sell: 276 },
      { n: 'مصنع كتشب', lvl: 16, price: 3000, secs: 45, prod: 'كتشب', sell: 55 },
      { n: 'معمل مربى', lvl: 20, price: 7000, secs: 60, prod: 'مربى أناناس', sell: 135 },
      { n: 'عصّارة قصب', lvl: 24, price: 8000, secs: 70, prod: 'سكر', sell: 138 },
      { n: 'آلة حلوى', lvl: 26, price: 9000, secs: 80, prod: 'حلوى الدراق', sell: 284 },
      { n: 'رزم الزهور', lvl: 27, price: 9000, secs: 60, prod: 'باقة أقحوان', sell: 251 },
      { n: 'آلة تغليف', lvl: 38, price: 12500, secs: 45, prod: 'فطر مغلف', sell: 100 },
      { n: 'آلة الشاي', lvl: 40, price: 15000, secs: 60, prod: 'شاي', sell: 166 },
      { n: 'معصرة زيت', lvl: 45, price: 30000, secs: 45, prod: 'زيت التمر', sell: 220 },
      { n: 'فرن البيتزا', lvl: 55, price: 80000, secs: 80, prod: 'بيتزا', sell: 1095 }
    ],
    land: [
      { n: 7, lvl: 5, price: 10000 }, { n: 8, lvl: 7, price: 20000 }, { n: 9, lvl: 9, price: 30000 },
      { n: 10, lvl: 11, price: 50000 }, { n: 11, lvl: 13, price: 70000 }, { n: 12, lvl: 15, price: 90000 },
      { n: 13, lvl: 17, price: 120000 }, { n: 14, lvl: 19, price: 150000 }, { n: 15, lvl: 21, price: 180000 },
      { n: 16, lvl: 23, price: 230000 }, { n: 17, lvl: 25, price: 300000 }, { n: 18, lvl: 27, price: 500000 }
    ],
    buildings: { sprinkler: 5000, greenhouse: 20000, secondField: 900000, castle: 3000 },
    xpCaps: [[1, 5, 150], [6, 10, 300], [11, 15, 450], [16, 20, 600], [21, 25, 750], [26, 999, 900]]
  };

  const dayKey = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const capFor = lvl => { const r = DATA.xpCaps.find(x => lvl >= x[0] && lvl <= x[1]); return r ? r[2] : 900; };
  let xpRec = {};
  try { xpRec = JSON.parse(localStorage.getItem('hf_xpcap') || '{}'); } catch (e) { xpRec = {}; }
  if (xpRec.day !== dayKey()) xpRec = { day: dayKey(), got: 0 };
  window.__xpCap = { used: () => xpRec.got, cap: () => capFor(HF.S().level || 1) };
  const addXp0 = HF.addXp;
  HF.addXp = function (n) {
    if (!n || n < 0) return addXp0.apply(null, arguments);
    const left = capFor(HF.S().level || 1) - xpRec.got;
    if (left <= 0) { try { toast('وصلت سقف الخبرة بتاع النهاردة، كمل بكرة'); } catch (e) { } return; }
    const give = Math.min(n, left);
    xpRec.got += give;
    try { localStorage.setItem('hf_xpcap', JSON.stringify(xpRec)); } catch (e) { }
    return addXp0.call(HF, give);
  };

  let st = {};
  try { st = JSON.parse(localStorage.getItem('hf_steal') || '{}'); } catch (e) { st = {}; }
  const saveSt = () => { try { localStorage.setItem('hf_steal', JSON.stringify(st)); } catch (e) { } };

  window.__stealFrom = function (npcId, plots) {
    const rec = st[npcId] = st[npcId] || {};
    const t = now();
    for (let i = 0; i < plots.length; i++) {
      const p = plots[i];
      if (!p.open || !p.crop) continue;
      const c = CROP[p.crop]; if (!c) continue;
      if (t - (p.t || 0) < c.time * 1000) continue;
      const cyc = String(p.t || 0);
      if (rec[i] === cyc) continue;
      const cap = 8;
      const take = Math.min(cap, 1 + Math.floor(Math.random() * 10));
      rec[i] = cyc; saveSt();
      return { crop: p.crop, name: c.name, n: take, plot: i };
    }
    return null;
  };

  window.__mech = { DATA, capFor, xpUsed: () => xpRec.got };
})();

/* ===== shop data: add the 24-crop table from the original game ===== */
(function () {
  const D = window.MZR_DATA;
  if (!D || window.__shopDataReady || typeof CROPS === 'undefined') return;
  window.__shopDataReady = true;

  /* art kind per crop id (we reuse the painted crop art we already have) */
  const KIND = {
    clover: 'clover', grape: 'tomato', peach: 'carrot', pineapple: 'pumpkin', wheat: 'wheat',
    grass: 'clover', corn: 'corn', cucumber: 'cucumber', cactus: 'lavender', mushroom: 'pumpkin',
    coffee: 'corn', cactusflower: 'lavender', lavender: 'lavender', rice: 'wheat',
    sugarcane: 'corn', watermelon: 'pumpkin', beans: 'clover', leek: 'carrot',
    sunflower: 'lavender', tulip: 'lavender', lettuce: 'clover', tea: 'lavender',
    dates: 'carrot', pepper: 'tomato'
  };
  const have = {}; CROPS.forEach(c => have[c.id] = true);
  D.crops.forEach(c => {
    if (have[c.id]) return;
    const kind = KIND[c.id] || 'clover';
    const secs = Math.max(45, Math.round(c.hours * 60));   /* 1 spec hour = 1 minute of play */
    CROPS.push({
      id: c.id, name: c.n, lvl: c.lvl, cost: c.buy, time: secs, sell: c.sell,
      xp: Math.max(2, Math.round((c.sell - c.buy) / 2)), kind, cat: 'محصول'
    });
    CROP[c.id] = CROPS[CROPS.length - 1];
  });
  CROPS.sort((a, b) => (a.lvl - b.lvl) || (a.time - b.time));
  window.__cropCount = () => CROPS.length;
})();

/* ===== stage 3: panels and dialogs styled after the old game ===== */
(function () {
  var st = document.getElementById('mzrStage3');
  if (!st) { st = document.createElement('style'); st.id = 'mzrStage3'; document.head.appendChild(st); }
  st.textContent += `
  #ov .dlg{background:linear-gradient(#fdf3d8,#f3e3bd);border:3px solid #8a5a22;border-radius:14px;
    box-shadow:inset 0 2px 0 #fff9e6,0 12px 34px rgba(0,0,0,.5);padding:0 0 8px}
  #ov .dlg h2{margin:0;padding:7px 42px;font-size:16px;color:#5a3410;text-align:center;
    background:linear-gradient(#f7e6bb,#dfc08a);border-bottom:3px solid #b98a4e;border-radius:11px 11px 0 0;
    text-shadow:0 1px 0 #fff8e2}
  #ov .dlg .x{position:absolute;top:-6px;left:-6px;width:34px;height:34px;border-radius:50%;
    background:radial-gradient(#e8543c,#b3231a);border:3px solid #fff3d0;color:#fff;font:900 20px/1 system-ui;
    box-shadow:0 3px 8px rgba(0,0,0,.45);z-index:3}
  #ov .dlg .wallet{margin:6px 10px 2px;justify-content:center}
  #ov .dlg .body{padding:6px 10px 2px}
  #ov .dlg .msg{padding:10px 14px;font-weight:800;color:#4a2a0c;text-align:center;font-size:14px}
  #ov .dlg .it{background:linear-gradient(#fffdf3,#f7edd2);border:2px solid #d3b278;border-radius:10px;
    padding:6px 8px;margin:6px 0;box-shadow:inset 0 1px 0 #fff}
  #ov .dlg .it2{border-bottom:1px dashed #cbb083;color:#4a2a0c}
  #ov .dlg .foot{padding:8px 10px 4px;display:flex;gap:8px;justify-content:center}
  #ov .dlg .buy{background:linear-gradient(#7ed957,#3f9a1a);border:2px solid #2f7412;color:#fff;border-radius:9px;
    box-shadow:0 2px 0 #265c0d;font-weight:900;font-size:13px;padding:6px 12px}
  #ov .dlg .buy.gray{background:linear-gradient(#d8d8d8,#a8a8a8);border-color:#8a8a8a;box-shadow:0 2px 0 #7a7a7a;color:#4a4a4a}
  #ov .dlg .buy.alt{background:linear-gradient(#8ec3f0,#3d7fbf);border-color:#2c5f93;box-shadow:0 2px 0 #234c76}
  #ov .dlg .list{max-height:58vh;overflow:auto}
  `;
  return { ok: 1 };
})();

/* ===== store window: pager (صفحة N + arrows) and a working search box ===== */
(function () {
  if (window.__storeReady) return;
  window.__storeReady = true;
  const PER = 8;
  let page = 0, q = '';

  function cards() { return [...document.querySelectorAll('#ov .dlg .grid > .card')]; }

  function apply() {
    const grid = document.querySelector('#ov .dlg .grid'); if (!grid) return;
    const all = cards();
    const norm = s => (s || '').replace(/[\u064B-\u065F]/g, '');
    all.forEach(c => { c.dataset.mzHide = (!q || norm(c.textContent).indexOf(norm(q)) >= 0) ? '' : '1'; });
    const shown = all.filter(c => c.dataset.mzHide !== '1');
    const pages = Math.max(1, Math.ceil(shown.length / PER));
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;
    shown.forEach((c, i) => { c.style.display = (i >= page * PER && i < (page + 1) * PER) ? '' : 'none'; });
    all.filter(c => c.dataset.mzHide === '1').forEach(c => { c.style.display = 'none'; });

    let foot = document.querySelector('#ov .mzFoot');
    if (!foot) {
      foot = document.createElement('div'); foot.className = 'mzFoot';
      const body = document.querySelector('#ov .dlg .body') || grid.parentNode;
      body.parentNode.insertBefore(foot, body.nextSibling);
      foot.addEventListener('click', e => {
        const d = e.target.getAttribute && e.target.getAttribute('data-mz');
        if (d === 'next') { page++; apply(); }
        else if (d === 'prev') { page--; apply(); }
      });
    }
    foot.innerHTML = '<button class="mzArrow" data-mz="prev"' + (page <= 0 ? ' disabled' : '') + '>‹</button>'
      + '<span class="mzPage">صفحة ' + (page + 1) + '</span>'
      + '<button class="mzArrow" data-mz="next"' + (page >= pages - 1 ? ' disabled' : '') + '>›</button>';
  }

  function addSearch() {
    const tabs = document.querySelector('#ov .dlg .tabs');
    if (!tabs || document.querySelector('#ov .mzSearch')) return;
    const wrap = document.createElement('div'); wrap.className = 'mzSearchWrap';
    const inp = document.createElement('input'); inp.className = 'mzSearch'; inp.placeholder = 'ابحث…';
    inp.oninput = () => { q = inp.value.trim(); page = 0; apply(); };
    wrap.appendChild(inp);
    tabs.parentNode.insertBefore(wrap, tabs);
  }

  let lastSig = '', tick = 0;
  function scan() {
    const grid = document.querySelector('#ov .dlg .grid'); if (!grid) { lastSig = ''; return; }
    const sig = grid.children.length + '|' + (grid.firstElementChild ? grid.firstElementChild.textContent.slice(0, 24) : '');
    if (sig === lastSig) return;
    lastSig = sig; addSearch(); page = 0; apply();
  }
  const mo = new MutationObserver(() => { clearTimeout(tick); tick = setTimeout(scan, 60); });
  mo.observe(document.body, { childList: true, subtree: true });

  const st = document.createElement('style');
  st.textContent = `
  #ov .mzSearchWrap{padding:6px 8px 0}
  #ov .mzSearch{width:100%;box-sizing:border-box;border:2px solid #b98a4e;border-radius:9px;padding:6px 10px;
    font:800 13px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;background:#fffdf3;color:#4a2a0c;direction:rtl}
  #ov .mzFoot{display:flex;align-items:center;justify-content:center;gap:14px;padding:6px 0 2px}
  #ov .mzArrow{width:38px;height:32px;border-radius:9px;border:2px solid #b86c0c;background:linear-gradient(#ffc94a,#e8951a);
    color:#5a2c00;font:900 18px/1 system-ui;box-shadow:0 2px 0 #a86a08}
  #ov .mzArrow:disabled{opacity:.4}
  #ov .mzPage{font:900 12.5px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;color:#5a3410}
  `;
  document.head.appendChild(st);
})();

/* ===== top-bar mission strip (like the old game's quest banner) ===== */
(function () {
  if (window.__questReady) return;
  window.__questReady = true;
  if (typeof GOALS === 'undefined' || typeof goalVal !== 'function') return;

  const el = document.createElement('div');
  el.id = 'mzQuest';
  el.onclick = () => { try { openGoals(); } catch (e) { } };
  document.body.appendChild(el);

  function tick() {
    const HF = window.__hf; if (!HF) return;
    const S = HF.S();
    const g = GOALS.find(x => !(S.claimed || {})[x.id]);
    if (!g) { el.style.display = 'none'; return; }
    const v = Math.min(g.n, goalVal(g));
    el.innerHTML = '<b>' + g.t + '</b><i>' + v + ' / ' + g.n + '</i>';
    el.style.display = 'block';
  }
  setInterval(tick, 2500); tick();

  const st = document.createElement('style');
  st.textContent = `
  #mzQuest{position:absolute;top:66px;left:50%;transform:translateX(-50%);z-index:6;max-width:58vw;cursor:pointer;
    background:linear-gradient(#f7e6bb,#dcbe86);border:2px solid #7d4f1d;border-radius:9px;
    box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12,0 3px 7px rgba(0,0,0,.35);
    padding:3px 9px;font:800 11.5px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;color:#5a3410;direction:rtl}
  #mzQuest b{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #mzQuest i{display:block;font-style:normal;font-size:10.5px;color:#7a4a20}
  `;
  document.head.appendChild(st);
})();

/* ---------- stage 9: wooden top bar + painted soil (no external art) ---------- */
(function(){
  try{
    var old=document.getElementById('hudTune2'); if(old) old.remove();
    var st=document.createElement('style'); st.id='hudTune2';
    st.textContent=[
    '#hud{padding:calc(env(safe-area-inset-top) + 5px) 5px 0 !important}',
    '#hud .row{display:flex !important;direction:rtl !important;gap:5px !important;align-items:center !important;justify-content:flex-start !important}',
    '#hud .row:first-child{height:32px !important}',
    '#farmname{order:1 !important;height:30px !important;line-height:26px !important;font-size:13px !important;min-width:104px !important;max-width:40vw !important;background:linear-gradient(#fdf3d2,#eccf95 55%,#d0a966) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #5f3a12,0 3px 8px rgba(0,0,0,.35) !important;color:#5a3410 !important;font-weight:900 !important;text-align:center !important;padding:0 8px !important;box-sizing:border-box !important}',
    '#lvl{order:2 !important;flex:0 0 auto !important;width:30px !important;height:30px !important;font-size:12px !important;color:#5a3410 !important;background:radial-gradient(circle at 50% 35%,#ffe98a,#f5c02a 60%,#d99908) !important;border:2px solid #7d4f1d !important;border-radius:50% !important;box-shadow:inset 0 1px 0 #fff6d8,0 2px 0 #5f3a12 !important;display:flex !important;align-items:center !important;justify-content:center !important;font-weight:900 !important}',
    '#xpwrap{order:3 !important;flex:1 1 auto !important;min-width:80px !important;height:30px !important;position:relative !important}',
    '#xpbar{height:22px !important;border:2px solid #7d4f1d !important;border-radius:11px !important;background:linear-gradient(#6f8f3f,#3f5a1e) !important;box-shadow:inset 0 2px 4px rgba(0,0,0,.45) !important;position:relative !important;overflow:hidden !important}',
    '#xpfill{background:linear-gradient(#c6f07a,#8ed13f 55%,#4f9a1c) !important;box-shadow:inset 0 1px 0 #e8ffc0 !important;border-radius:9px !important}',
    '#xptxt{direction:ltr !important;unicode-bidi:isolate !important;font-size:11px !important;color:#fffbe0 !important;text-shadow:0 1px 2px rgba(0,0,0,.6) !important;font-weight:900 !important}',
    '#coinbar,#goldbar{order:4 !important;flex:0 0 auto !important;height:28px !important;min-width:64px !important;background:linear-gradient(#fdf3d2,#eccf95 55%,#d0a966) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #5f3a12 !important;color:#5a3410 !important;font-weight:900 !important;font-size:13px !important;display:flex !important;align-items:center !important;justify-content:center !important;gap:3px !important;padding:0 5px !important}',
    '#goldbar{order:5 !important;min-width:52px !important}',
    '#hud .row:nth-child(2){position:absolute !important;top:38px !important;right:6px !important;left:auto !important;height:auto !important;justify-content:flex-end !important;gap:4px !important;flex-direction:row-reverse !important}',
    '#moregold{height:19px !important;font-size:10.5px !important;padding:0 9px !important;border-radius:0 0 9px 9px !important;border:2px solid #6b4416 !important;border-top:0 !important;background:linear-gradient(#c79a5d,#8a5a22) !important;color:#ffeec2 !important;box-shadow:0 2px 0 #5f3a12 !important;font-weight:900 !important}',
    '#nbrwrap{background:linear-gradient(#d0a468,#a3743c) !important;border:2px solid #6b4416 !important;border-radius:11px 11px 0 0 !important;box-shadow:inset 0 1px 0 #ecd3a6,0 -2px 9px rgba(0,0,0,.3) !important}',
    '#nbr .nb{background:linear-gradient(#fdf3d2,#e2c894) !important;border:2px solid #7d4f1d !important;border-radius:9px !important;box-shadow:inset 0 1px 0 #fffbe8,0 2px 0 #6b4416 !important}',
    '#nbr .nb span{color:#4a2a0c !important;font-weight:900 !important;font-size:10px !important}',
    '#nbr .nb small{color:#6b4416 !important;font-weight:800 !important}',
    '#nbr .nb.on{background:linear-gradient(#ffe9a8,#f0c96a) !important;border-color:#a06a12 !important}',
    '.narr{background:linear-gradient(#c79a5d,#8a5a22) !important;border:2px solid #6b4416 !important;border-radius:9px !important;color:#fff3d2 !important}',
    '#bottom{background:transparent !important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
})();
(function(){
  function paintSoil(){
    try{
      if(typeof IMGS==='undefined'||!IMGS.soil) return false;
      var W=417,H=300, cv=document.createElement('canvas'); cv.width=W; cv.height=H;
      var g=cv.getContext('2d'); g.lineJoin='round'; g.lineCap='round';
      var R=Math.random;
      function dia(cx,cy,hw,hh){ g.beginPath(); g.moveTo(cx,cy-hh); g.lineTo(cx+hw,cy); g.lineTo(cx,cy+hh); g.lineTo(cx-hw,cy); g.closePath(); }
      g.fillStyle='#4a2a12'; g.beginPath(); g.moveTo(2,150); g.lineTo(208,299); g.lineTo(208,313); g.lineTo(2,164); g.closePath(); g.fill();
      g.fillStyle='#341d0b'; g.beginPath(); g.moveTo(415,150); g.lineTo(208,299); g.lineTo(208,313); g.lineTo(415,164); g.closePath(); g.fill();
      g.save(); dia(208,150,208,150); g.clip();
      var grd=g.createLinearGradient(30,10,390,290);
      grd.addColorStop(0,'#a3743f'); grd.addColorStop(.35,'#8b5c2c'); grd.addColorStop(.72,'#6d441e'); grd.addColorStop(1,'#4f2f12');
      g.fillStyle=grd; g.fillRect(0,0,W,H);
      for(var k=-6;k<=6;k++){
        var y0=150+k*24;
        g.beginPath(); g.moveTo(-60,y0-24);
        g.bezierCurveTo(110,y0-14+(R()*6-3),300,y0+16+(R()*6-3),480,y0+34);
        g.lineTo(480,y0+52);
        g.bezierCurveTo(300,y0+34+(R()*6-3),110,y0+6+(R()*6-3),-60,y0-4);
        g.closePath(); g.fillStyle='rgba(48,26,10,'+(0.16+R()*0.10).toFixed(3)+')'; g.fill();
        g.beginPath(); g.moveTo(-60,y0-26);
        g.bezierCurveTo(110,y0-18+(R()*6-3),300,y0+10+(R()*6-3),480,y0+28);
        g.strokeStyle='rgba(226,186,132,'+(0.26+R()*0.12).toFixed(3)+')'; g.lineWidth=6+R()*4; g.stroke();
      }
      for(var i=0;i<130;i++){
        var x=R()*W,y=R()*H,r=1.6+R()*4.4,a=R()*3;
        g.beginPath(); g.ellipse(x,y,r,r*.58,a,0,7); g.fillStyle='rgba(52,28,11,'+(0.10+R()*0.18).toFixed(3)+')'; g.fill();
        g.beginPath(); g.ellipse(x-1,y-1.1,r*.62,r*.34,a,0,7); g.fillStyle='rgba(240,205,158,'+(0.12+R()*0.18).toFixed(3)+')'; g.fill();
      }
      for(var s=0;s<700;s++){ g.fillStyle='rgba('+(R()<.5?'255,226,180,':'30,16,6,')+(0.03+R()*0.07).toFixed(3)+')'; g.fillRect(R()*W,R()*H,1.6,1.6); }
      var rg2=g.createLinearGradient(60,40,400,300);
      rg2.addColorStop(0,'rgba(255,228,180,.10)'); rg2.addColorStop(.55,'rgba(0,0,0,0)'); rg2.addColorStop(1,'rgba(26,12,3,.34)');
      g.fillStyle=rg2; g.fillRect(0,0,W,H);
      g.restore();
      g.save(); dia(208,150,206,148); g.strokeStyle='rgba(255,231,187,.40)'; g.lineWidth=3.4; g.stroke(); g.restore();
      g.save(); dia(208,150,208,150); g.strokeStyle='rgba(62,34,12,.8)'; g.lineWidth=3; g.stroke(); g.restore();
      IMGS.soil.src=cv.toDataURL('image/png');
      return true;
    }catch(e){ return false; }
  }
  if(!paintSoil()){ var n=0, t=setInterval(function(){ if(paintSoil()||++n>20) clearInterval(t); },250); }
})();

/* ---------- stage 10-11b: quest strip clearance, spec crop table, time-speed switch ---------- */
/* stage 10: keep the quest strip clear of dialogs and neighbour visits */
(function(){
  if(window.__mzQuestFix) return 'already';
  window.__mzQuestFix=1;
  function tick(){
    try{
      var ov=document.getElementById('ov');
      var b=document.getElementById('npcBanner');
      var modal = !!(ov && ov.classList && ov.classList.contains('show'));
      var visiting = !!(b && b.offsetParent!==null && getComputedStyle(b).display!=='none');
      var q=document.getElementById('mzQuest');
      if(q){ var want = (modal||visiting)?'none':''; if(q.style.display!==want) q.style.display=want; }
    }catch(e){}
  }
  setInterval(tick,350);
  return 'questfix';
})();

/* stage 11: spec crop table (24) + real clock with a visible test-speed switch */
(function(){
  if(window.__mzSpec11) return 'already';
  window.__mzSpec11=1;
  var SPEC=[
    {id:'clover',name:'برسيم',lvl:1,cost:15,h:4,sell:20,kind:'g:5fc22a:leaf'},
    {id:'grape',name:'عنب أخضر',lvl:3,cost:105,h:10,sell:116,kind:'g:9ad63a:vine'},
    {id:'peach',name:'دراق',lvl:3,cost:105,h:10,sell:116,kind:'g:f2a05a:bush'},
    {id:'pineapple',name:'أناناس',lvl:3,cost:105,h:10,sell:116,kind:'g:e8c53a:bush'},
    {id:'wheat',name:'قمح',lvl:3,cost:35,h:12,sell:48,kind:'g:d9b23a:leaf'},
    {id:'grass',name:'عشب',lvl:4,cost:15,h:1,sell:17,kind:'g:6ec22a:leaf'},
    {id:'corn',name:'ذرة',lvl:5,cost:60,h:20,sell:80,kind:'g:f2d13a:bush'},
    {id:'cucumber',name:'خيار',lvl:6,cost:36,h:6,sell:45,kind:'g:4fa83a:pod'},
    {id:'cactus',name:'صبّار',lvl:6,cost:60,h:10,sell:69,kind:'g:4f9a5a:leaf'},
    {id:'mushroom',name:'فطر',lvl:8,cost:75,h:8,sell:84,kind:'g:e8dcc0:bush'},
    {id:'coffee',name:'شجرة بن',lvl:8,cost:110,h:6,sell:117,kind:'g:8a4a2a:bush'},
    {id:'cactusf',name:'صبّار مزهر',lvl:9,cost:125,h:12,sell:137,kind:'g:e05a8a:bush'},
    {id:'lavender',name:'خزامى',lvl:12,cost:45,h:6,sell:51,kind:'g:9a6ae0:leaf'},
    {id:'rice',name:'أرز',lvl:15,cost:95,h:14,sell:110,kind:'g:c8d24a:leaf'},
    {id:'sugarcane',name:'قصب السكر',lvl:22,cost:105,h:12,sell:120,kind:'g:7ac24a:leaf'},
    {id:'watermelon',name:'بطيخ',lvl:29,cost:185,h:9,sell:199,kind:'g:3a9a3a:vine'},
    {id:'fava',name:'فول',lvl:30,cost:370,h:14,sell:383,kind:'g:8ac04a:pod'},
    {id:'leek',name:'كراث',lvl:30,cost:350,h:16,sell:365,kind:'g:9ad86a:leaf'},
    {id:'sunflower',name:'عبّاد الشمس',lvl:31,cost:215,h:15,sell:231,kind:'g:f2c02a:bush'},
    {id:'tulip',name:'توليب',lvl:31,cost:215,h:15,sell:231,kind:'g:e0402a:leaf'},
    {id:'lettuce',name:'خس',lvl:35,cost:160,h:8,sell:170,kind:'g:8fe05a:leaf'},
    {id:'tea',name:'شاي',lvl:38,cost:110,h:12,sell:126,kind:'g:4a8a3a:leaf'},
    {id:'date',name:'تمر',lvl:43,cost:160,h:18,sell:180,kind:'g:9a5a2a:bush'},
    {id:'pepper',name:'فلفل أحمر',lvl:60,cost:740,h:14,sell:765,kind:'g:e2362a:pod'}
  ];
  function scale(){ var s=(window.__hf&&__hf.S)?__hf.S():null; return (s && s.tms===60)?60:1; }
  function apply(){
    var f=scale();
    if(!window.__mzAB){ window.__mzAB={}; if(typeof ANIMALS!=='undefined') ANIMALS.forEach(function(a){ window.__mzAB[a.id]=a.every; }); }
    if(typeof CROPS!=='undefined'){
      CROPS.length=0;
      SPEC.forEach(function(c){
        var o={id:c.id,name:c.name,cat:'',lvl:c.lvl,cost:c.cost,time:Math.round(c.h*3600/f),sell:c.sell,xp:Math.max(1,Math.round(c.h/2)),kind:c.kind};
        CROPS.push(o); if(typeof CROP!=='undefined') CROP[o.id]=o;
      });
    }
    if(typeof ANIMALS!=='undefined'){ ANIMALS.forEach(function(a){ var b=window.__mzAB[a.id]; if(b) a.every=Math.max(1,Math.round(b/f)); }); }
    if(typeof DECOR!=='undefined'){ DECOR.forEach(function(d){ if(d.every) d.every=Math.max(1,Math.round(d.every/f)); }); }
  }
  window.__mzApplySpeed=apply;
  try{ apply(); }catch(e){}
  if(window.openSettings && !window.__mzSetWrap){
    window.__mzSetWrap=1;
    var orig=window.openSettings;
    window.openSettings=function(){
      orig.apply(this,arguments);
      try{
        var d=document.querySelector('.dlg'); if(!d) return;
        var host=d.querySelector('.set'); if(!host) return;
        var cur=scale();
        var box=document.createElement('div'); box.id='mzSpeed';
        box.innerHTML='<h3>سرعة الوقت</h3>'+
          '<div class="lg"><button class="buy '+(cur===1?'':'gray')+'" data-tms="1">الوقت الحقيقي</button>'+
          '<button class="buy '+(cur===60?'':'gray')+'" data-tms="60">سريع للاختبار ×٦٠</button></div>'+
          '<div class="src" style="padding:2px 2px 8px">الحقيقي = وقت الاسبيك بالظبط (قمح ١٢ ساعة). السريع بيقسم كل وقت على ٦٠ عشان تجرب دورة محصول بسرعة.</div>';
        var anchor=Array.prototype.slice.call(host.querySelectorAll('h3')).filter(function(h){return h.textContent.indexOf('بياناتك')>=0;})[0];
        if(anchor){ host.insertBefore(box,anchor); } else { host.appendChild(box); }
        box.querySelectorAll('[data-tms]').forEach(function(b){
          b.onclick=function(){
            var v=+b.getAttribute('data-tms');
            var S=__hf.S(); S.tms=v; try{ save(); }catch(e){}
            apply(); openSettings();
            try{ toast(v===60?'الوقت بقى سريع ×٦٠':'الوقت بقى حقيقي'); }catch(e){}
          };
        });
      }catch(e){}
    };
  }
  try{
    var st=document.createElement('style'); st.id='mzNbrFix';
    st.textContent='#nbr .nb span{font-size:11px!important;letter-spacing:0}#nbr .nb{padding-bottom:3px!important}';
    document.head.appendChild(st);
  }catch(e){}
  return 'spec11 '+SPEC.length;
})();

/* stage 11b: show growth time in hours when it is long (spec vocabulary) */
(function(){
  if(window.__mzHours) return 'already';
  window.__mzHours=1;
  function fix(){
    try{
      var ps=document.querySelectorAll('.dlg .card p');
      for(var i=0;i<ps.length;i++){
        var t=ps[i].textContent, m=t.match(/^تنمو في (\d+) د/);
        if(!m) continue;
        var mm=+m[1]; if(mm<60) continue;
        var h=mm/60, s=(Math.round(h*10)/10);
        ps[i].textContent=t.replace(/^تنمو في \d+ د( و \d+ ث)?/,'تنمو في '+s+' ساعة');
      }
    }catch(e){}
  }
  if(window.openMarket && !window.__mzOMWrap){
    window.__mzOMWrap=1;
    var om=window.openMarket;
    window.openMarket=function(){ om.apply(this,arguments); setTimeout(fix,30); };
  }
  return 'hours';
})()

;

/* stage 12: settings panel layout pass (finished-panel look) */
(function(){
  if(window.__mzSet12) return 'already';
  window.__mzSet12=1;
  try{
    var st=document.createElement('style'); st.id='mzSetCss';
    st.textContent=[
      '.dlg.mzs{max-height:calc(100vh - 8px)!important;display:flex!important;flex-direction:column!important}',
      '.dlg.mzs .set{padding:0 13px 6px!important;overflow:auto!important;flex:1 1 auto!important;min-height:0!important}',
      '.dlg.mzs .set>h3{margin:7px 0 2px!important;padding-top:6px!important;border-top:2px solid rgba(122,61,0,.16)!important;font-size:13.5px!important;text-align:right!important;color:#7a3d00!important;letter-spacing:.2px}',
      '.dlg.mzs .set>h3:first-child{margin-top:2px!important;padding-top:0!important;border-top:0!important}',
      '.dlg.mzs .row{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important;margin:0!important}',
      '.dlg.mzs .row>span{width:auto!important;flex:0 0 auto!important;font-weight:700!important;font-size:13.5px!important;color:#6b3d12!important}',
      '.dlg.mzs .row>input[type=range]{flex:1 1 auto!important;max-width:170px!important;margin:0!important}',
      '.dlg.mzs .row>input[type=checkbox]{width:22px!important;height:22px!important;margin:0 4px 0 0!important}',
      '.dlg.mzs .row>button,.dlg.mzs .row .lg>button,.dlg.mzs .mzrow .lg>button{width:142px!important;min-width:142px!important;max-width:142px!important;height:32px!important;padding:0!important;font-size:12.5px!important;line-height:1!important;border-radius:9px!important}',
      '.dlg.mzs .lg{display:flex!important;gap:6px!important;align-items:center!important;flex:0 0 auto!important;justify-content:flex-end!important;padding:0!important}',
      '.dlg.mzs .mzrow{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important}',
      '.dlg.mzs .mzrow>h3{margin:0!important;padding:0!important;border:0!important;font-size:14px!important;color:#7a3d00!important;text-align:right!important}',
      '.dlg.mzs #wh{padding:0!important}',
      '.dlg.mzs #wh>div:first-child{justify-content:space-between!important;padding:2px 2px 5px!important;border-bottom:1px dashed rgba(122,61,0,.13)!important}',
      '.dlg.mzs #wh b{font-size:15.5px!important}',
      '.dlg.mzs .mzlb{font-size:13.5px!important;font-weight:700!important;color:#6b3d12!important}',
      '.dlg.mzs .mzdiag{font-size:11px!important;color:#8a6a45!important;padding:0 2px 3px!important;text-align:right!important;line-height:1.35}',
      '.dlg.mzs .kv{display:flex!important;justify-content:space-between!important;gap:8px!important;padding:3px 2px!important;border-bottom:1px dashed rgba(122,61,0,.12)!important;font-size:13px!important;margin:0!important}',
      '.dlg.mzs .kv>span{color:#6b3d12!important;font-weight:700!important}',
      '.dlg.mzs .src{font-size:11px!important;opacity:.72!important;margin:6px 0 0!important;text-align:right!important;line-height:1.45!important}',
      '.dlg.mzs #acc{padding:6px 0 0!important}',
      '.dlg.mzs #acc .buy,.dlg.mzs #acc button{width:100%!important;min-width:0!important;max-width:none!important;height:32px!important;margin:0 0 4px!important;font-size:12.5px!important}',
      '.dlg.mzs .foot{padding:4px 13px 8px!important}',
      '.dlg.mzs .set>.lg>button,.dlg.mzs #mzSpeed .lg>button{width:142px!important;min-width:142px!important;max-width:142px!important;height:32px!important;font-size:12.5px!important;padding:0!important}','.dlg.mzs #mzSpeed .lg{justify-content:flex-end!important;padding:2px 2px 0!important}','.dlg.mzs #mzSpeed h3{margin:9px 0 3px!important;padding-top:7px!important;border-top:2px solid rgba(122,61,0,.16)!important;font-size:14px!important;text-align:right!important;color:#7a3d00!important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
  function mergeSection(d,label){
    try{
      var hs=d.querySelectorAll('.set>h3'),h=null;
      for(var i=0;i<hs.length;i++) if(hs[i].textContent.replace(/\s+/g,'')===label) h=hs[i];
      if(!h) return;
      var lg=h.nextElementSibling;
      if(!lg || !/(^|\s)lg(\s|$)/.test(lg.className)) return;
      var row=document.createElement('div'); row.className='mzrow';
      h.parentNode.insertBefore(row,h); row.appendChild(h); row.appendChild(lg);
    }catch(e){}
  }
  function fix(){
    try{
      var d=document.querySelector('.dlg'); if(!d || !d.querySelector('.set')) return;
      d.classList.add('mzs');
      var adg=d.querySelector('#adiag'), vm=d.querySelector('#vm');
      if(adg && vm){
        var row=vm.parentNode; while(row && String(row.className).indexOf('row')<0) row=row.parentNode;
        if(row && row.parentNode){ adg.className='mzdiag'; row.parentNode.insertBefore(adg,row.nextSibling); }
      }
      var wh=d.querySelector('#wh'), top=wh && wh.firstElementChild;
      if(top && !top.querySelector('.mzlb')){
        var lb=document.createElement('span'); lb.className='mzlb'; lb.textContent='الاسم';
        top.insertBefore(lb,top.firstChild);
      }
      mergeSection(d,'اللغة');
      /* the farm stats block duplicates the farm panel; settings keeps only settings */
      try{
        var hs=d.querySelectorAll('.set>h3');
        for(var i=0;i<hs.length;i++){
          if(hs[i].textContent.replace(/\s+/g,'').indexOf('بياناتالمزرعة')===0){
            var kill=[hs[i]],nx=hs[i].nextElementSibling;
            while(nx){ kill.push(nx); nx=nx.nextElementSibling; }
            for(var k=0;k<kill.length;k++) if(kill[k].parentNode) kill[k].parentNode.removeChild(kill[k]);
            break;
          }
        }
      }catch(e){}
      /* make sure the time-scale switch is always there, even if its own hook missed */
      try{
        if(!d.querySelector('#mzSpeed') && window.__hf && __hf.S){
          var cur=(__hf.S().tms===60)?60:1;
          var box=document.createElement('div'); box.id='mzSpeed';
          box.innerHTML='<h3>سرعة الوقت</h3><div class="lg"><button class="buy '+(cur===1?'':'gray')+'" data-tms="1">الوقت الحقيقي</button><button class="buy '+(cur===60?'':'gray')+'" data-tms="60">سريع للاختبار ×٦٠</button></div><div class="src" style="padding:2px 2px 4px">الحقيقي = وقت اللعبة، السريع يقسم كل وقت على ٦٠.</div>';
          var an=null,hh=d.querySelectorAll('.set>h3');
          for(var j=0;j<hh.length;j++) if(hh[j].textContent.replace(/\s+/g,'').indexOf('بياناتك')===0) an=hh[j];
          if(an) an.parentNode.insertBefore(box,an); else d.querySelector('.set').appendChild(box);
          var bs=box.querySelectorAll('[data-tms]');
          for(var b2=0;b2<bs.length;b2++) bs[b2].onclick=function(){
            var v=+this.getAttribute('data-tms'); var S2=__hf.S(); S2.tms=v;
            try{ save(); }catch(e){}
            try{ if(window.__mzApplySpeed) window.__mzApplySpeed(); }catch(e){}
            try{ openSettings(); }catch(e){}
          };
        }
      }catch(e){}
    }catch(e){}
  }
  window.__mzSetFix=fix;
  if(window.openSettings && !window.__mzSetWrap12){
    window.__mzSetWrap12=1;
    var o=window.openSettings;
    window.openSettings=function(){ var r=o.apply(this,arguments); fix(); return r; };
  }
  try{ if(document.querySelector('.dlg .set')) fix(); }catch(e){}
  return 'set12';
})();

;

/* stage 13: store cards — compact hours + one fixed card structure */
(function(){
  if(window.__mzCard13) return 'already';
  window.__mzCard13=1;
  try{
    var st=document.createElement('style'); st.id='mzCardCss';
    st.textContent=[
      '#ov .dlg .grid .card{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;height:196px!important;min-height:196px!important;padding:7px 5px 6px!important;box-sizing:border-box!important;overflow:hidden!important}',
      '#ov .dlg .grid .card>canvas{flex:0 0 auto!important}',
      '#ov .dlg .grid .card>h4{flex:0 0 auto!important;height:19px!important;line-height:19px!important;margin:4px 0 1px!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:13px!important}',
      '#ov .dlg .grid .card>.lv{flex:0 0 auto!important;height:15px!important;line-height:15px!important;font-size:10.5px!important;margin:0!important}',
      '#ov .dlg .grid .card>p{flex:0 0 auto!important;height:16px!important;line-height:16px!important;margin:1px 0 0!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:11px!important}',
      '#ov .dlg .grid .card>button.buy{flex:0 0 auto!important;margin-top:auto!important;height:30px!important;min-height:30px!important;padding:0 4px!important;font-size:11.5px!important;width:100%!important}'
    ].join('\n');
    document.head.appendChild(st);
  }catch(e){}
  function fmtT(mm){
    if(mm<60) return mm+' دقيقة';
    var h=mm/60, r=Math.round(h*10)/10;
    if(r===Math.round(r)) return Math.round(r)+' ساعة';
    return r+' ساعة';
  }
  function fix(){
    try{
      var d=document.querySelector('#ov .dlg'); if(!d) return;
      var cards=d.querySelectorAll('.grid .card');
      for(var i=0;i<cards.length;i++){
        var ps=cards[i].querySelectorAll('p');
        for(var j=0;j<ps.length;j++){
          var t=ps[j].textContent||'';
          var m=t.match(/تنمو في (\d+) د\b/);
          if(m){ ps[j].textContent=t.replace(m[0],'تنمو في '+fmtT(+m[1])); }
        }
      }
    }catch(e){}
  }
  window.__mzCardFix=fix;
  if(window.openMarket && !window.__mzCardWrap){
    window.__mzCardWrap=1;
    var om=window.openMarket;
    window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,25); return r; };
  }
  return 'cards13';
})();

;

/* stage 14: 13 spec animals (pens, products, timers, two dinar-priced) */
(function(){
  if(window.__mzAnim14) return 'already';
  window.__mzAnim14=1;
  var SPEC=[
    {id:'bull',n:'ثور فرنسي',lvl:5,cost:2000,every:90,prod:'beef',w:58,art:'cow',desc:'لحم كل دقيقة ونص'},
    {id:'cow',n:'بقرة هولندية',lvl:7,cost:2500,every:60,prod:'milk',w:58,art:'cow',desc:'لبن كل دقيقة'},
    {id:'rabbit',n:'أرنب أنجورا',lvl:8,cost:3500,every:90,prod:'fur',w:28,art:'rabbit',desc:'وبر الأنجورا كل دقيقة ونص'},
    {id:'buffalo',n:'جاموس',lvl:9,cost:3000,every:75,prod:'bmilk',w:58,art:'cow',desc:'حليب جاموس كل دقيقة وربع'},
    {id:'sheep',n:'خروف',lvl:12,cost:3000,every:90,prod:'wool',w:38,art:'sheep',desc:'صوف كل دقيقة ونص'},
    {id:'peacock',n:'طاووس',lvl:15,cost:10500,every:90,prod:'feather',w:28,art:'chicken',desc:'ريش كل دقيقة ونص'},
    {id:'ostrich',n:'نعامة سوداء',lvl:18,cost:4000,every:90,prod:'ofeather',w:28,art:'chicken',desc:'ريش النعام كل دقيقة ونص'},
    {id:'ram',n:'كبش الأضحية',lvl:30,cost:24000,every:120,prod:'lamb',w:38,art:'sheep',desc:'لحم ضأن كل دقيقتين'},
    {id:'deer',n:'غزال',lvl:31,cost:28000,every:180,prod:'venison',w:38,art:'goat',desc:'لحم غزال كل ٣ دقايق'},
    {id:'alpaca',n:'ألبكة بيضاء',lvl:35,cost:25000,every:90,prod:'apwool',w:38,art:'sheep',desc:'صوف ألبكة كل دقيقة ونص'},
    {id:'camel',n:'جمل بني',lvl:41,cost:50000,every:90,prod:'cmilk',w:58,art:'goat',desc:'حليب جمل كل دقيقة ونص'},
    {id:'bee',n:'خلية نحل طنّان',lvl:1,cost:15,cur:'gold',every:20,prod:'honey',w:28,art:'chicken',desc:'عسل كل ٢٠ ثانية'},
    {id:'desertcow',n:'بقر صحراوي',lvl:1,cost:35,cur:'gold',every:40,prod:'milk',w:58,art:'cow',desc:'لبن كل ٤٠ ثانية'}
  ];
  var PRODS={beef:['لحم',20],bmilk:['حليب جاموس',49],feather:['ريش',126],ofeather:['ريش النعام',45],lamb:['لحم ضأن',450],venison:['لحم غزال',423],apwool:['صوف ألبكة',205],cmilk:['حليب جمل',115],honey:['عسل',5]};
  function byName(n){ for(var i=0;i<SPEC.length;i++) if(SPEC[i].n===n) return SPEC[i]; return null; }
  function apply(){
    try{
      if(typeof PRODUCTS!=='undefined') for(var k in PRODS){ if(!PRODUCTS[k]) PRODUCTS[k]={id:k,name:PRODS[k][0],sell:PRODS[k][1]}; else { PRODUCTS[k].name=PRODS[k][0]; PRODUCTS[k].sell=PRODS[k][1]; } }
      if(typeof ANIMALS!=='undefined'){
        var legacy={}; ANIMALS.forEach(function(a){ legacy[a.id]=a; });
        ANIMALS.length=0;
        SPEC.forEach(function(s){
          var o={id:s.id,name:s.n,icon:s.art,lvl:s.lvl,cost:s.cost,prod:s.prod,every:s.every,w:s.w,desc:s.desc};
          if(s.cur) o.cur=s.cur;
          ANIMALS.push(o);
          try{ if(typeof IMGS!=='undefined' && IMGS['a_'+s.art] && !IMGS['a_'+s.id]) IMGS['a_'+s.id]=IMGS['a_'+s.art]; }catch(e){}
        });
        ['chicken','goat'].forEach(function(id){ var a=legacy[id]; if(a){ a.hide=1; if(!a.every) a.every=90; ANIMALS.push(a); } });
        try{ window.__mzAB={}; ANIMALS.forEach(function(a){ window.__mzAB[a.id]=a.every; }); if(window.__mzApplySpeed) window.__mzApplySpeed(); }catch(e){}
      }
    }catch(e){}
  }
  apply();
  window.__mzAnimApply=apply;
  try{
    if(window.buyItem && !window.__mzGoldBuy){
      window.__mzGoldBuy=1;
      var bi=window.buyItem;
      window.buyItem=function(t,d){
        try{
          if(t==='animal' && d && d.cur==='gold'){
            if(S.gold < d.cost){ toast('محتاج ' + d.cost + ' دينار'); return; }
            S.gold -= d.cost; var c0=S.coins; S.coins += d.cost;
            try{ bi(t,d); } finally { S.coins = c0; }
            return;
          }
        }catch(e){}
        return bi(t,d);
      };
    }
  }catch(e){}
  function storeFix(){
    try{
      var cards=document.querySelectorAll('#ov .dlg .grid .card');
      for(var i=cards.length-1;i>=0;i--){
        var h=cards[i].querySelector('h4'); var nm=h?(h.textContent||'').replace(/^حظيرة /,''):'';
        var sp=byName(nm);
        if(/^(دجاجة|معزة)$/.test(nm)){ cards[i].parentNode.removeChild(cards[i]); continue; }
        if(sp && h && /^حظيرة /.test(h.textContent||'')){
          h.textContent=sp.n;
          var ps=cards[i].querySelectorAll('p');
          if(ps[0]) ps[0].textContent='محتاجة حظيرة';
          if(ps[1]) ps[1].textContent=sp.desc;
        }
        if(sp && sp.cur==='gold'){
          var b=cards[i].querySelector('button.buy');
          if(b) b.innerHTML='شراء <svg viewBox="0 0 34 38" style="width:13px;height:15px;vertical-align:-3px;margin:0 2px"><use href="#i-gold"/></svg>'+sp.cost;
        }
      }
    }catch(e){}
  }
  window.__mzAnimStoreFix=storeFix;
  try{
    if(window.openMarket && !window.__mzAnimWrap){
      window.__mzAnimWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(storeFix,30); return r; };
      if(window.__hf && __hf.openMarket && !__hf.openMarket.__mzW){ var of=__hf.openMarket; __hf.openMarket=function(){ var r=of.apply(this,arguments); setTimeout(storeFix,30); return r; }; __hf.openMarket.__mzW=1; }
    }
  }catch(e){}
  return 'animals14 '+SPEC.length;
})();

;

/* stage 15: spec factories (14) + compact animal card text */
(function(){
  if(window.__mzFact15) return 'already';
  window.__mzFact15=1;
  var FAC=[
    {id:'henhouse',n:'قن دجاج',lvl:5,cost:900,t:120,prod:'cegg',pn:'بيض المزرعة',sell:102,inp:'wheat',q:2,img:'hive',xp:30},
    {id:'juicer',n:'عصّارة',lvl:6,cost:2500,t:60,prod:'gjuice',pn:'عصير عنب أخضر',sell:126,inp:'grape',q:3,img:'windmill',xp:35},
    {id:'coffeem',n:'آلة صنع قهوة',lvl:8,cost:3500,t:35,prod:'mocha',pn:'قهوة موكا',sell:177,inp:'coffee',q:2,img:'windmill',xp:40},
    {id:'perfume',n:'آلة عطور',lvl:12,cost:4000,t:50,prod:'perfume',pn:'عطر',sell:80,inp:'lavender',q:3,img:'b_kitchen',xp:45},
    {id:'goatmilk',n:'حليب ماعز',lvl:15,cost:6000,t:70,prod:'melonmilk',pn:'لبن بالبطيخ',sell:276,inp:'watermelon',q:2,img:'b_kitchen',xp:50},
    {id:'ketchup',n:'مصنع الكتشب',lvl:16,cost:3000,t:45,prod:'ketchup',pn:'كتشب',sell:55,inp:'pepper',q:2,img:'b_kitchen',xp:50},
    {id:'jam',n:'معمل مربى',lvl:20,cost:7000,t:60,prod:'jam',pn:'مربى أناناس',sell:135,inp:'pineapple',q:2,img:'b_kitchen',xp:60},
    {id:'canemill',n:'عصّارة قصب السكر',lvl:24,cost:8000,t:70,prod:'sugar',pn:'سكر',sell:138,inp:'sugarcane',q:3,img:'windmill',xp:70},
    {id:'candy',n:'آلة الحلوى',lvl:26,cost:9000,t:80,prod:'candy',pn:'حلوى الدراق',sell:284,inp:'peach',q:3,img:'b_kitchen',xp:75},
    {id:'bouquet',n:'رزم الزهور',lvl:27,cost:9000,t:60,prod:'bouquet',pn:'باقة أقحوان',sell:251,inp:'tulip',q:3,img:'b_bakery',xp:75},
    {id:'packer',n:'آلة تغليف',lvl:38,cost:12500,t:45,prod:'pmush',pn:'فطر مغلف',sell:100,inp:'mushroom',q:2,img:'windmill',xp:90},
    {id:'teamill',n:'آلة الشاي',lvl:40,cost:15000,t:60,prod:'teamade',pn:'شاي',sell:166,inp:'tea',q:3,img:'windmill',xp:95},
    {id:'oilpress',n:'معصرة زيت',lvl:45,cost:30000,t:45,prod:'dtoil',pn:'زيت التمر',sell:220,inp:'date',q:3,img:'windmill',xp:110},
    {id:'pizza',n:'فرن البيتزا',lvl:55,cost:80000,t:80,prod:'pizza',pn:'بيتزا الفلفل الأحمر',sell:1095,inp:'pepper',q:3,img:'b_bakery',xp:150}
  ];
  function tstr(sec){ if(sec%60===0) return (sec/60)+' دقيقة'; if(sec<60) return sec+' ث'; return Math.round(sec/60)+' دقيقة'; }
  function apply(){
    try{
      if(typeof PRODUCTS!=='undefined') FAC.forEach(function(f){ if(!PRODUCTS[f.prod]) PRODUCTS[f.prod]={id:f.prod,name:f.pn,sell:f.sell}; });
      if(typeof BUILDS!=='undefined'){
        FAC.forEach(function(f){
          var have=null; for(var i=0;i<BUILDS.length;i++) if(BUILDS[i].id===f.id) have=BUILDS[i];
          if(have){ have.name=f.n; have.lvl=f.lvl; have.cost=f.cost; have.img=f.img; have.icon='mill'; have.desc='يعمل '+f.pn+' من '+f.inp; if(have.recipes&&have.recipes[0]){ have.recipes[0].time=f.t; } return; }
          BUILDS.push({id:f.id,name:f.n,icon:'mill',img:f.img,iw:104,ib:8,lvl:f.lvl,cost:f.cost,xp:f.xp,
            desc:f.pn+' كل '+tstr(f.t),
            recipes:[{id:f.prod,name:f.pn,in:(function(){var o={};o[f.inp]=f.q;return o})(),out:(function(){var o={};o[f.prod]=1;return o})(),time:f.t}]});
        });
      }
      if(typeof ANIMALS!=='undefined' && typeof PRODUCTS!=='undefined'){
        ANIMALS.forEach(function(a){ try{ var p=PRODUCTS[a.prod]; if(p&&a.every) a.desc=p.name+' كل '+tstr(a.every); }catch(e){} });
      }
    }catch(e){}
  }
  apply();
  window.__mzFactApply=apply;
  try{
    if(window.openMarket && !window.__mzFactWrap){
      window.__mzFactWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){ try{apply();}catch(e){} },20); return r; };
    }
  }catch(e){}
  return 'factories15 '+FAC.length;
})();

;

/* stage 16: spec land ladder (plot 7..18) + no-ellipsis card text */
(function(){
  if(window.__mzLand16) return 'already';
  window.__mzLand16=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  function tstr(sec){ if(sec%60===0) return (sec/60)+' دقيقة'; if(sec<60) return sec+' ث'; return Math.round(sec/60)+' دقيقة'; }
  try{
    if(window.plotUnlockCost && !window.__mzPlotWrap){
      window.__mzPlotWrap=1;
      var po=window.plotUnlockCost;
      window.plotUnlockCost=function(k){
        try{ if(k>=0 && k<LAND.length) return LAND[k]; }catch(e){}
        return po.apply(this,arguments);
      };
    }
  }catch(e){}
  function apply(){
    try{
      if(typeof BUILDS!=='undefined'){
        BUILDS.forEach(function(b){
          if(!b.recipes || !b.recipes[0] || !b.recipes[0].time) return;
          if(b.id==='mill'||b.id==='bakery'||b.id==='apiary'||b.id==='kitchen'||b.id==='store') return;
          b.desc='إنتاجه كل '+tstr(b.recipes[0].time);
        });
      }
    }catch(e){}
  }
  apply();
  window.__mzLandApply=apply;
  try{
    if(window.openMarket && !window.__mzLandWrap){
      window.__mzLandWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){try{apply()}catch(e){}},20); return r; };
    }
  }catch(e){}
  return 'land16 '+LAND.length;
})();

;

/* stage 17: land ladder via buyPlot wrapper (plotUnlockCost is a const, cannot be reassigned) */
(function(){
  if(window.__mzLand17) return 'already';
  window.__mzLand17=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  try{
    var ob=window.buyPlot;
    if(typeof ob==='function'){
      window.buyPlot=function(i){
        try{
          var k=0;
          try{ k=S.plots.filter(function(p,j){ return p.open && !initiallyOpen(j); }).length; }catch(e){ k=-1; }
          if(k>=0 && k<LAND.length){
            var cost=LAND[k];
            confirmBox('تشتري قطعة الأرض دي بـ '+fmt(cost)+' عملة؟','اشتري',function(){
              if(S.coins<cost){ toast('العملات مش كفاية. محتاج '+fmt(cost)); return; }
              S.coins-=cost; S.plots[i].open=true; S.stats.bought++;
              try{ dirty=true; }catch(e){}
              hud();
              try{ var xy=plotXY(i); var w=iso(xy[0]+.5,xy[1]+.5); burst(w[0],w[1],10,['#ffd23a','#7ccf3a']); addXp(10,w[0],w[1]-40); }catch(e){}
              try{ save(); }catch(e){}
            });
            return;
          }
        }catch(e){}
        return ob.apply(this,arguments);
      };
    }
  }catch(e){}
  return 'land17';
})();

;

/* stage 18: drag placed decor / trees on the farm, snap on drop, refuse invalid drops */
(function(){
  if(window.__mzDecor18) return 'already';
  window.__mzDecor18=1;
  var cv=document.querySelector('canvas');
  if(!cv) return 'no canvas';
  var di=-1, pid=null, ox=0, oy=0;
  function tileAt(sx,sy){
    try{ var w=s2w(sx,sy); var t=w2t(w[0],w[1]); return [t[0],t[1]]; }catch(e){ return null; }
  }
  function snap(v){ return Math.round(v-0.5)+0.5; }
  function decorAt(sx,sy){
    var t=tileAt(sx,sy); if(!t) return -1;
    var list=S.decor||[];
    for(var i=0;i<list.length;i++){
      var o=list[i];
      if(typeof o.x!=='number'||typeof o.y!=='number') continue;
      if(Math.abs(o.x-t[0])<=0.9 && Math.abs(o.y-t[1])<=0.9) return i;
    }
    return -1;
  }
  function plotCells(){
    var set={};
    try{
      (S.plots||[]).forEach(function(p,j){ if(!p.open) return; var c=plotXY(j); set[c[0]+','+c[1]]=1; });
    }catch(e){}
    return set;
  }
  function valid(x,y){
    var tx=Math.round(x-0.5), ty=Math.round(y-0.5);
    try{
      var L=S.land||[-12,-12,12,12];
      if(tx<L[0]||ty<L[1]||tx>L[2]||ty>L[3]) return false;
    }catch(e){}
    try{ if(plotCells()[tx+','+ty]) return false; }catch(e){}
    return true;
  }
  cv.addEventListener('pointerdown', function(e){
    try{
      if(typeof placing!=='undefined' && placing) return;
      try{ if(typeof modalOpen==='function' && modalOpen()) return; }catch(e2){}
      var rc=cv.getBoundingClientRect();
      var i=decorAt(e.clientX-rc.left, e.clientY-rc.top);
      if(i<0) return;
      di=i; pid=e.pointerId; ox=S.decor[i].x; oy=S.decor[i].y;
      cv.setPointerCapture(e.pointerId);
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }, true);
  cv.addEventListener('pointermove', function(e){
    if(di<0 || e.pointerId!==pid) return;
    try{
      var rc=cv.getBoundingClientRect();
      var t=tileAt(e.clientX-rc.left, e.clientY-rc.top);
      if(!t) return;
      var o=S.decor[di];
      o.x=snap(t[0]); o.y=snap(t[1]);
      try{ dirty=true; }catch(e2){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }, true);
  cv.addEventListener('pointerup', function(e){
    if(di<0 || e.pointerId!==pid) return;
    try{ e.stopPropagation(); e.preventDefault(); }catch(err){}
    var o=S.decor[di], ok=valid(o.x,o.y);
    if(!ok){ o.x=ox; o.y=oy; try{ toast('مش مكانها — حاجة واقفة هنا'); }catch(e3){} }
    di=-1; pid=null;
    try{ dirty=true; save(); }catch(e2){}
  }, true);
  window.__mzDecorPos=function(){ return (S.decor||[]).map(function(o){ return {id:o.id,x:o.x,y:o.y}; }); };
  return 'decor18';
})();

;

/* stage 19: decor drag v2 — document-level capture, canvas resolved lazily */
(function(){
  if(window.__mzDecor19) return 'already';
  window.__mzDecor19=1;
  var di=-1, pid=null, ox=0, oy=0, cv=null;
  function tileAt(sx,sy){ try{ var w=s2w(sx,sy); var t=w2t(w[0],w[1]); return [t[0],t[1]]; }catch(e){ return null; } }
  function snap(v){ return Math.round(v-0.5)+0.5; }
  function decorAt(sx,sy){
    var t=tileAt(sx,sy); if(!t) return -1;
    var list=S.decor||[];
    for(var i=0;i<list.length;i++){
      var o=list[i];
      if(typeof o.x!=='number'||typeof o.y!=='number') continue;
      if(Math.abs(o.x-t[0])<=0.9 && Math.abs(o.y-t[1])<=0.9) return i;
    }
    return -1;
  }
  function valid(x,y){
    var tx=Math.round(x-0.5), ty=Math.round(y-0.5);
    try{ var L=S.land||[-12,-12,12,12]; if(tx<L[0]||ty<L[1]||tx>L[2]||ty>L[3]) return false; }catch(e){}
    try{
      var bad=false;
      (S.plots||[]).forEach(function(p,j){ if(!p.open) return; var c=plotXY(j); if(c[0]===tx&&c[1]===ty) bad=true; });
      if(bad) return false;
    }catch(e){}
    return true;
  }
  function onDown(e){
    try{
      var el=e.target;
      if(!el||el.tagName!=='CANVAS') return;
      if(typeof placing!=='undefined' && placing) return;
      try{ if(typeof modalOpen==='function' && modalOpen()) return; }catch(e2){}
      var rc=el.getBoundingClientRect();
      var i=decorAt(e.clientX-rc.left, e.clientY-rc.top);
      if(i<0) return;
      cv=el; di=i; pid=e.pointerId; ox=S.decor[i].x; oy=S.decor[i].y;
      try{ cv.setPointerCapture(e.pointerId); }catch(e3){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }
  function onMove(e){
    if(di<0 || e.pointerId!==pid) return;
    try{
      var rc=cv.getBoundingClientRect();
      var t=tileAt(e.clientX-rc.left, e.clientY-rc.top);
      if(!t) return;
      var o=S.decor[di];
      o.x=snap(t[0]); o.y=snap(t[1]);
      try{ dirty=true; }catch(e2){}
      e.stopPropagation(); e.preventDefault();
    }catch(err){}
  }
  function onUp(e){
    if(di<0 || e.pointerId!==pid) return;
    try{ e.stopPropagation(); e.preventDefault(); }catch(err){}
    var o=S.decor[di], ok=valid(o.x,o.y);
    if(!ok){ o.x=ox; o.y=oy; try{ toast('مش مكانها — فيه حاجة واقفة هنا'); }catch(e3){} }
    di=-1; pid=null; cv=null;
    try{ dirty=true; save(); }catch(e2){}
  }
  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('pointermove', onMove, true);
  document.addEventListener('pointerup', onUp, true);
  document.addEventListener('pointercancel', onUp, true);
  window.__mzDecorPos=function(){ return (S.decor||[]).map(function(o){ return {id:o.id,x:o.x,y:o.y}; }); };
  return 'decor19';
})();

;

/* stage 20: no-truncation pass — shorten card text that clips in the store */
(function(){
  if(window.__mzText20) return 'already';
  window.__mzText20=1;
  var SHORT_ANIMAL={angora:'وبر',buffalo:'حليب جاموس',ostrich:'ريش',alpaca:'صوف',camel:'حليب جمل'};
  var SHORT_BUILD={mill:'بتطحن القمح',bakery:'بتخبز عيش بلدي',apiary:'بتعمل عسل',kitchen:'بتطبخ أكل',store:'بتبيع المحصول'};
  function tstr(sec){
    if(sec%60===0) return (sec/60)+' دقيقة';
    if(sec<60) return sec+' ث';
    var m=sec/60;
    if(Math.abs(m-1.5)<0.01) return 'دقيقة ونص';
    if(Math.abs(m-1.25)<0.01) return 'دقيقة وربع';
    return Math.round(m)+' دقيقة';
  }
  function apply(){
    try{
      if(typeof ANIMALS!=='undefined') ANIMALS.forEach(function(a){
        if(!a.t) return;
        var key=String(a.id||'');
        var nm=SHORT_ANIMAL[key]||(a.pn||a.name||'');
        var d=nm+' كل '+tstr(a.t);
        if(d.length>18) d='منتج كل '+tstr(a.t);
        a.desc=d;
      });
    }catch(e){}
    try{
      if(typeof BUILDS!=='undefined') BUILDS.forEach(function(b){
        if(SHORT_BUILD[b.id]){ b.desc=SHORT_BUILD[b.id]; return; }
        if(!b.recipes||!b.recipes[0]||!b.recipes[0].time) return;
        b.desc='إنتاجه كل '+tstr(b.recipes[0].time);
      });
    }catch(e){}
  }
  apply();
  window.__mzTextApply=apply;
  try{
    if(window.openMarket && !window.__mzTextWrap){
      window.__mzTextWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(function(){ try{apply()}catch(e){} },20); return r; };
    }
  }catch(e){}
  return 'text20';
})();

;

/* stage 21: store card fit pass — no truncated text on any card */
(function(){
  if(window.__mzFit21) return 'already';
  window.__mzFit21=1;
  var ANI={
    'ثور فرنسي':'لحم كل دقيقة ونص',
    'بقرة هولندية':'لبن كل دقيقة',
    'أرنب أنجورا':'وبر كل دقيقة ونص',
    'جاموس':'حليب كل دقيقة وربع',
    'خروف':'صوف كل دقيقة ونص',
    'طاووس':'ريش كل دقيقة ونص',
    'نعامة سوداء':'ريش كل دقيقة ونص',
    'كبش الأضحية':'لحم ضأن كل دقيقتين',
    'غزال':'لحم غزال كل 3 دقايق',
    'ألبكة بيضاء':'صوف كل دقيقة ونص',
    'جمل بني':'حليب جمل كل دقيقة ونص',
    'خلية نحل طنّان':'عسل كل 20 ثانية',
    'بقر صحراوي':'لبن كل 40 ثانية'
  };
  var DEC={
    'شجرة تفاح':'تفاح كل دقيقتين ونص',
    'شجرة برتقان':'برتقان كل 3 دقايق',
    'شجرة زينة وردي':'شجرة زينة بزهور',
    'شجرة زينة':'شجرة خضرا للزينة',
    'حديقة ورد':'ورد بألوان مختلفة',
    'خلية زينة':'زينة على شكل خلية',
    'بالة قش':'بالة قش للمزرعة',
    'نافورة':'نافورة مية حجر',
    'بالون':'بالون في السما'
  };
  var BUILDNAME={'عصّارة قصب السكر':'عصّارة قصب','آلة صنع الشاي':'آلة شاي','معمل المربى':'معمل مربى'};
  function fits(el){ return el.scrollWidth <= el.clientWidth + 1; }
  function shrink(el){
    var fs=parseFloat(getComputedStyle(el).fontSize)||11;
    while(!fits(el) && fs>8.5){ fs-=0.5; el.style.fontSize=fs+'px'; }
  }
  function apply(){
    var cards=[].slice.call(document.querySelectorAll('.card'));
    cards.forEach(function(c){
      if(!c.getBoundingClientRect().width) return;
      var h=c.querySelector('h4');
      var name=h?(h.textContent||'').trim():'';
      if(BUILDNAME[name]){ h.textContent=BUILDNAME[name]; name=BUILDNAME[name]; }
      var ps=[].slice.call(c.querySelectorAll('p'));
      if(ANI[name] && ps.length){ ps[ps.length-1].textContent=ANI[name]; }
      else if(DEC[name] && ps.length){ ps[0].textContent=DEC[name]; }
      if(h && !fits(h)) shrink(h);
      ps.forEach(function(p){ if(!fits(p)) shrink(p); });
    });
  }
  window.__mzFit=apply;
  apply();
  setTimeout(apply, 400);
  try{
    if(window.openMarket && !window.__mzFitWrap){
      window.__mzFitWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(apply,60); setTimeout(apply,400); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(apply,120); setTimeout(apply,400); }, true); }catch(e){}
  return 'fit21';
})();

;

/* stage 22: universal card fit — shrink then shorten, never truncate with dots */
(function(){
  if(window.__mzFit22) return 'already';
  window.__mzFit22=1;
  function fits(el){ return el.scrollWidth <= el.clientWidth + 1; }
  function fit(el){
    if(!el || el.children.length) return;
    var txt=(el.textContent||'').trim();
    if(!txt) return;
    if(txt.indexOf('عملة كل')>0){ el.textContent=txt.replace(' عملة كل ',' · كل '); txt=(el.textContent||'').trim(); }
    var fs=parseFloat(getComputedStyle(el).fontSize)||11;
    while(!fits(el) && fs>8){ fs-=0.5; el.style.fontSize=fs+'px'; }
    var guard=0;
    while(!fits(el) && guard<6){
      var parts=(el.textContent||'').trim().split(/\s+/);
      if(parts.length<=2) break;
      parts.pop();
      el.textContent=parts.join(' ');
      guard++;
    }
  }
  function apply(){
    [].slice.call(document.querySelectorAll('.card h4, .card p, .card span, .card i, .card b')).forEach(function(el){
      if(!el.getBoundingClientRect().width) return;
      var cs=getComputedStyle(el);
      if((cs.textOverflow==='ellipsis'||cs.overflow==='hidden') && !fits(el)) fit(el);
      else if(!fits(el)) fit(el);
    });
  }
  window.__mzFit22=apply;
  apply();
  setTimeout(apply, 350);
  setTimeout(apply, 900);
  try{
    if(window.openMarket && !window.__mzFitWrap22){
      window.__mzFitWrap22=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(apply,80); setTimeout(apply,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(apply,150); setTimeout(apply,600); }, true); }catch(e){}
  return 'fit22';
})();

;

/* stage 23: animal cards show the right price and the right currency */
(function(){
  if(window.__mzPrice23) return 'already';
  window.__mzPrice23=1;
  function fix(){
    try{
      if(typeof ANIMALS==='undefined') return;
      var byName={};
      ANIMALS.forEach(function(a){ if(a && a.name) byName[a.name]=a; });
      var cards=[].slice.call(document.querySelectorAll('.card'));
      cards.forEach(function(c){
        if(!c.getBoundingClientRect().width) return;
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(!h||!b) return;
        var a=byName[(h.textContent||'').trim()];
        if(!a || typeof a.cost!=='number') return;
        if(a.cur==='gold'){
          b.innerHTML='شراء <svg viewBox="0 0 34 38" style="width:13px;height:15px;vertical-align:-3px;margin:0 2px"><use href="#i-gold"/></svg>'+a.cost;
        } else {
          b.innerHTML='ابني <svg viewBox="0 0 24 24" style="width:13px;height:13px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>'+a.cost;
        }
      });
    }catch(e){}
  }
  window.__mzPriceFix=fix;
  fix();
  setTimeout(fix,400);
  try{
    if(window.openMarket && !window.__mzPriceWrap){
      window.__mzPriceWrap=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,90); setTimeout(fix,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(fix,160); setTimeout(fix,600); }, true); }catch(e){}
  return 'price23';
})();

;

/* stage 24: land cards show the real ladder price, not the old plot cost */
(function(){
  if(window.__mzLand24) return 'already';
  window.__mzLand24=1;
  var LAND=[10000,20000,30000,50000,70000,90000,120000,150000,180000,230000,300000,500000];
  function fix(){
    try{
      var cards=[].slice.call(document.querySelectorAll('.card'));
      var k=-1;
      try{ k=S.plots.filter(function(p,j){ return p.open && !initiallyOpen(j); }).length; }catch(e){ k=-1; }
      cards.forEach(function(c){
        if(!c.getBoundingClientRect().width) return;
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(!h||!b) return;
        var nm=(h.textContent||'').trim();
        if(nm.indexOf('قطعة أرض')<0) return;
        if(k<0 || k>=LAND.length) return;
        b.innerHTML='شراء <svg viewBox="0 0 24 24" style="width:13px;height:13px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>'+LAND[k];
      });
    }catch(e){}
  }
  window.__mzLandFix=fix;
  fix();
  setTimeout(fix,400);
  try{
    if(window.openMarket && !window.__mzLandWrap24){
      window.__mzLandWrap24=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,100); setTimeout(fix,500); return r; };
    }
  }catch(e){}
  try{ document.addEventListener('click', function(){ setTimeout(fix,170); setTimeout(fix,650); }, true); }catch(e){}
  return 'land24';
})();

;

/* stage 25: the tending loop — thirsty / weedy / infested plots, tools, paused growth, withering */
(function(){
  if(window.__mzTend25) return 'already';
  window.__mzTend25=1;
  var KINDS={
    dry:{k:'dry', label:'عطشان', icon:'💧', act:'اسقي', xp:3, col:'#2f8fe0'},
    weed:{k:'weed', label:'فيه عشب', icon:'🌿', act:'اشيل العشب', xp:3, col:'#4a8f22'},
    bug:{k:'bug', label:'فيه حشرات', icon:'🐛', act:'ابيد الحشرات', xp:3, col:'#a3402a'}
  };
  var FIRST_MIN=30000, FIRST_MAX=55000, DEATH_MS=180000, TICK=1000;
  var layer=null, badges={}, lastTick=Date.now();

  function eligible(){
    var out=[];
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open||!p.crop||p.dead) return;
        if(p.bad) return;
        out.push(i);
      });
    }catch(e){}
    return out;
  }
  function makeBad(i){
    var p=S.plots[i];
    if(!p||!p.open||!p.crop||p.bad||p.dead) return;
    var keys=['dry','weed','bug'];
    var k=keys[Math.floor(Math.random()*keys.length)];
    p.bad=k; p.badT=Date.now(); p.badSince=0;
    try{ save(); }catch(e){}
  }
  function clearBad(i){
    var p=S.plots[i];
    if(!p) return;
    p.neglect=(p.neglect||0)+(p.badSince||0);
    p.bad=null; p.badT=0; p.badSince=0;
    try{ save(); }catch(e){}
  }
  function killPlot(i){
    var p=S.plots[i];
    if(!p) return;
    p.dead=1; p.deadCrop=p.crop||null; p.crop=null; p.t=0;
    p.bad=null; p.neglect=0;
    try{ toast('المحصول ذبل ومات — ازرع من جديد'); }catch(e){}
    try{ save(); }catch(e){}
  }

  /* ---- tick: spawn states, pause growth, wither ---- */
  function tick(){
    var dt=Date.now()-lastTick; lastTick=Date.now();
    if(dt<0||dt>60000) dt=TICK;
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open||!p.crop||p.dead) return;
        if(p.bad){
          p.t=(p.t||0)+dt;               /* growth timer paused while neglected */
          p.badSince=(p.badSince||0)+dt;
          if(p.badSince>=DEATH_MS) killPlot(i);
        }
      });
    }catch(e){}
    var list=eligible();
    if(list.length && Math.random()<0.14){
      var i=list[Math.floor(Math.random()*list.length)];
      var p=S.plots[i];
      if(Date.now()-(p.t||0)>FIRST_MIN) makeBad(i);
    }
  }
  setInterval(tick, TICK);

  /* ---- tap on a bad/dead plot fixes it (contextual tool) ---- */
  function tapFix(sx,sy){
    try{
      var w=s2w(sx,sy), t=w2t(w[0],w[1]);
      var tx=Math.floor(t[0]), ty=Math.floor(t[1]);
      var idx=-1;
      (S.plots||[]).forEach(function(p,j){
        if(idx>=0||!p.open) return;
        var c=plotXY(j);
        if(c[0]===tx&&c[1]===ty) idx=j;
      });
      if(idx<0) return false;
      var p=S.plots[idx];
      if(p.dead){ p.dead=0; p.deadCrop=null; p.crop=null; p.bad=null; p.t=0; try{ toast('شلت البقايا — القطعة فاضية'); }catch(e){} try{ dirty=true; save(); }catch(e){} return true; }
      if(!p.bad) return false;
      var kind=KINDS[p.bad]||KINDS.dry;
      clearBad(idx);
      try{ addXp(kind.xp); }catch(e){}
      try{ toast(kind.act+' ✓ +'+kind.xp+' خبرة'); }catch(e){}
      try{ dirty=true; }catch(e){}
      return true;
    }catch(e){ return false; }
  }
  document.addEventListener('pointerup', function(e){
    try{
      var el=e.target;
      if(!el||el.tagName!=='CANVAS') return;
      if(typeof placing!=='undefined'&&placing) return;
      try{ if(typeof modalOpen==='function'&&modalOpen()) return; }catch(e2){}
      var rc=el.getBoundingClientRect();
      if(tapFix(e.clientX-rc.left, e.clientY-rc.top)){ e.stopPropagation(); }
    }catch(err){}
  }, true);

  /* ---- harvest: dead = lost, neglected = one step less ---- */
  try{
    if(window.harvestAt && !window.__mzHarvWrap){
      window.__mzHarvWrap=1;
      var oh=window.harvestAt;
      window.harvestAt=function(i){
        var p=S.plots[i];
        if(p&&p.dead){ try{ toast('المحصول ده مات — مش هتحصد حاجة'); }catch(e){} return; }
        var crop=p?p.crop:null, neglect=p?(p.neglect||0):0;
        var r=oh.apply(this,arguments);
        if(p){ p.neglect=0; }
        if(crop&&neglect>15000){
          try{
            if(S.barn&&S.barn[crop]>1){ S.barn[crop]-=1; try{ toast('حصاد ناقص — المحصول اتأخر'); }catch(e){} }
          }catch(e){}
        }
        return r;
      };
    }
  }catch(e){}

  /* ---- overlay badges on the plots ---- */
  function ensureLayer(){
    if(layer&&document.body.contains(layer)) return layer;
    var cv=document.querySelector('canvas');
    if(!cv||!cv.parentNode) return null;
    try{ if(getComputedStyle(cv.parentNode).position==='static') cv.parentNode.style.position='relative'; }catch(e){}
    layer=document.createElement('div');
    layer.id='mz-tend-layer';
    layer.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden';
    cv.parentNode.appendChild(layer);
    return layer;
  }
  function badge(i){
    if(badges[i]) return badges[i];
    var d=document.createElement('div');
    d.style.cssText='position:absolute;transform:translate(-50%,-100%);font-size:15px;line-height:1;'+
      'background:rgba(255,255,255,.92);border:1.5px solid rgba(0,0,0,.25);border-radius:9px;'+
      'padding:1px 3px;box-shadow:0 1px 3px rgba(0,0,0,.25);display:none';
    ensureLayer().appendChild(d);
    badges[i]=d;
    return d;
  }
  function paint(){
    var L=ensureLayer();
    if(!L){ requestAnimationFrame(paint); return; }
    try{
      var rect=L.getBoundingClientRect();
      (S.plots||[]).forEach(function(p,i){
        var b=badge(i);
        if(!p.open||(!p.bad&&!p.dead)){ b.style.display='none'; return; }
        if(!p.dead && !p.crop){ b.style.display='none'; return; }
        var c=plotXY(i), w=iso(c[0]+0.5,c[1]+0.5);
        var sx=(w[0]-cam.x)*cam.s+W/2, sy=(w[1]-cam.y)*cam.s+H/2;
        b.style.display='block';
        b.style.left=sx+'px'; b.style.top=(sy-6)+'px';
        if(p.dead){ b.textContent='🥀'; b.style.background='rgba(210,200,190,.95)'; b.style.borderColor='#6b4a2a'; }
        else { var k=KINDS[p.bad]||KINDS.dry; b.textContent=k.icon; b.style.background='rgba(255,255,255,.95)'; b.style.borderColor=k.col; }
      });
    }catch(e){}
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);

  window.__mzTend={make:makeBad, clear:clearBad, kill:killPlot, kinds:KINDS, state:function(){
    return (S.plots||[]).map(function(p,i){ return {i:i, crop:p.crop, bad:p.bad||null, dead:p.dead||0, since:p.badSince||0}; })
      .filter(function(x){ return x.crop||x.dead; });
  }};
  return 'tend25';
})();

;
/* stage 30: painted in-scene states drawn inside the exact plot tile (replaces emoji badges) */
(function(){
  if(window.__mzArt30) return 'already';
  window.__mzArt30=1;
  var cv2=null, ctx=null, last=null;
  function ensure(){
    var gcv=document.querySelector('canvas');
    if(!gcv) return null;
    if(!cv2 || !document.body.contains(cv2)){
      cv2=document.createElement('canvas');
      cv2.id='mz-art-layer';
      cv2.style.cssText='position:fixed;left:0;top:0;pointer-events:none;z-index:4';
      document.body.appendChild(cv2);
      ctx=cv2.getContext('2d');
    }
    var r=gcv.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
    if(!last || last.w!==r.width || last.h!==r.height || last.x!==r.left || last.y!==r.top){
      cv2.width=Math.round(r.width*dpr); cv2.height=Math.round(r.height*dpr);
      cv2.style.width=r.width+'px'; cv2.style.height=r.height+'px';
      cv2.style.left=r.left+'px'; cv2.style.top=r.top+'px';
      last={w:r.width,h:r.height,x:r.left,y:r.top,dpr:dpr};
    }
    return {r:r,dpr:dpr};
  }
  function sxy(p,r){ return [(p[0]-cam.x)*cam.s+W/2, (p[1]-cam.y)*cam.s+H/2]; }
  function quad(i,r){
    var t=plotXY(i), tx=t[0], ty=t[1];
    return [sxy(iso(tx,ty),r), sxy(iso(tx+1,ty),r), sxy(iso(tx+1,ty+1),r), sxy(iso(tx,ty+1),r)];
  }
  function qpath(g,q){ g.beginPath(); g.moveTo(q[0][0],q[0][1]); g.lineTo(q[1][0],q[1][1]); g.lineTo(q[2][0],q[2][1]); g.lineTo(q[3][0],q[3][1]); g.closePath(); }
  function at(q,u,v){
    var tx=q[0][0]+(q[1][0]-q[0][0])*u, ty=q[0][1]+(q[1][1]-q[0][1])*u;
    var bx=q[3][0]+(q[2][0]-q[3][0])*u, by=q[3][1]+(q[2][1]-q[3][1])*u;
    return [tx+(bx-tx)*v, ty+(by-ty)*v];
  }
  function dims(q){
    var w=Math.hypot(q[1][0]-q[0][0], q[1][1]-q[0][1]);
    var h=Math.hypot(q[2][0]-q[1][0], q[2][1]-q[1][1]);
    return {w:w,h:h};
  }
  function dry(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    g.fillStyle='rgba(208,182,138,.62)'; g.fillRect(q[0][0]-d.w,q[0][1]-d.h,d.w*3,d.h*3);
    var crack=[[[.2,.18],[.34,.4],[.3,.62]],[[.5,.12],[.56,.34],[.46,.5]],[[.68,.3],[.78,.5],[.72,.74]],[[.38,.66],[.5,.8]]];
    g.strokeStyle='rgba(68,42,16,.92)'; g.lineCap='round'; g.lineJoin='round';
    for(var i=0;i<crack.length;i++){
      g.lineWidth=Math.max(1.6,d.w*0.042);
      g.beginPath();
      for(var k=0;k<crack[i].length;k++){
        var p=at(q,crack[i][k][0],crack[i][k][1]);
        if(k===0) g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]);
      }
      g.stroke();
    }
    g.fillStyle='rgba(96,66,32,.35)';
    for(var j=0;j<10;j++){
      var u=0.14+((j*37)%70)/100, v=0.16+((j*53)%68)/100;
      var pp=at(q,u,v);
      g.beginPath(); g.ellipse(pp[0],pp[1],Math.max(.6,d.w*0.009),Math.max(.4,d.w*0.006),0,0,7); g.fill();
    }
    g.restore();
    var c=at(q,0.8,0.2);
    var rr=Math.max(3,d.w*0.11);
    g.save(); g.translate(c[0],c[1]);
    g.beginPath();
    g.moveTo(0,-rr*2.1);
    g.bezierCurveTo(rr*1.35,-rr*0.25, rr*1.2,rr*1.35, 0,rr*1.35);
    g.bezierCurveTo(-rr*1.2,rr*1.35, -rr*1.35,-rr*0.25, 0,-rr*2.1);
    var gr=g.createLinearGradient(0,-rr*2,0,rr*1.4);
    gr.addColorStop(0,'#a8e2ff'); gr.addColorStop(.5,'#4fa9ee'); gr.addColorStop(1,'#2170bb');
    g.fillStyle=gr; g.fill();
    g.strokeStyle='rgba(16,64,104,.4)'; g.lineWidth=Math.max(.5,rr*0.22); g.stroke();
    g.beginPath(); g.ellipse(-rr*0.4,-rr*0.35,rr*0.3,rr*0.5,-0.3,0,7);
    g.fillStyle='rgba(255,255,255,.7)'; g.fill();
    g.restore();
  }
  function weeds(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    var base=at(q,0.5,0.86);
    var pts=[[-0.3,0.4],[-0.17,0.58],[-0.05,0.44],[0.06,0.62],[0.17,0.46],[0.3,0.38]];
    g.beginPath();
    g.moveTo(base[0]-d.w*0.27, base[1]);
    for(var i=0;i<pts.length;i++){
      var p=at(q,0.5+pts[i][0], 0.86-pts[i][1]);
      g.quadraticCurveTo((p[0]+base[0])/2, base[1]-d.h*0.34, p[0], p[1]);
    }
    g.lineTo(base[0]+d.w*0.27, base[1]);
    g.closePath();
    var lg=g.createLinearGradient(0,base[1]-d.h*0.6,0,base[1]);
    lg.addColorStop(0,'#83c73d'); lg.addColorStop(.55,'#4f8f1f'); lg.addColorStop(1,'#2c5a0d');
    g.fillStyle=lg; g.fill();
    g.strokeStyle='rgba(22,44,6,.55)'; g.lineWidth=Math.max(1,d.w*0.016); g.lineJoin='round'; g.stroke();
    var blades=[[-0.16,0.72,-0.5],[0.02,0.86,0],[0.18,0.7,0.45],[-0.04,0.5,-0.1]];
    for(var k=0;k<blades.length;k++){
      var b2=at(q,0.5+blades[k][0],0.86);
      var hh=d.h*blades[k][1];
      var sway=blades[k][2]*d.w*0.12+Math.sin(t/900+k)*d.w*0.015;
      g.beginPath(); g.moveTo(b2[0],b2[1]);
      g.quadraticCurveTo(b2[0]+sway*0.5,b2[1]-hh*0.6,b2[0]+sway,b2[1]-hh);
      g.strokeStyle=k%2?'#5ea528':'#3d7512'; g.lineWidth=Math.max(1.6,d.w*0.03); g.lineCap='round'; g.stroke();
      g.beginPath(); g.ellipse(b2[0]+sway,b2[1]-hh,Math.max(1.6,d.w*0.03),Math.max(1.1,d.w*0.018),sway*0.02,0,7);
      g.fillStyle=k%2?'#7cc136':'#5ea528'; g.fill();
    }
    g.restore();
  }
  function bugs(g,q,t){
    var d=dims(q);
    var spots=[[.4,.44,-.5],[.58,.54,.4],[.48,.68,.1]];
    for(var i=0;i<spots.length;i++){
      var c=at(q,spots[i][0],spots[i][1]);
      var wob=Math.sin(t/800+i*2)*d.w*0.012;
      var bl=d.w*0.185, bw=d.w*0.1;
      g.save(); g.translate(c[0]+wob,c[1]); g.rotate(spots[i][2]);
      g.fillStyle='rgba(20,12,6,.28)';
      g.beginPath(); g.ellipse(bl*0.25,bw*1.1,bl*0.9,bw*0.5,0,0,7); g.fill();
      g.strokeStyle='rgba(46,28,12,.9)'; g.lineWidth=Math.max(.7,d.w*0.014); g.lineCap='round';
      for(var k=-1;k<=1;k++){
        g.beginPath(); g.moveTo(k*bl*0.4,0); g.lineTo(k*bl*0.4-bl*0.5,bw*1.5); g.stroke();
        g.beginPath(); g.moveTo(k*bl*0.4,0); g.lineTo(k*bl*0.4+bl*0.5,bw*1.5); g.stroke();
      }
      g.fillStyle='#33200f';
      g.beginPath(); g.ellipse(0,0,bl,bw,0,0,7); g.fill();
      g.fillStyle='rgba(255,235,200,.35)';
      g.beginPath(); g.ellipse(-bl*0.3,-bw*0.3,bl*0.4,bw*0.35,-0.3,0,7); g.fill();
      g.fillStyle='#241606';
      g.beginPath(); g.ellipse(bl*0.92,0,bl*0.3,bw*0.55,0,0,7); g.fill();
      g.strokeStyle='rgba(40,24,10,.85)'; g.lineWidth=Math.max(.6,d.w*0.011);
      g.beginPath(); g.moveTo(bl*1.1,-bw*0.2); g.lineTo(bl*1.6,-bw*1.1); g.stroke();
      g.beginPath(); g.moveTo(bl*1.1,bw*0.2); g.lineTo(bl*1.6,bw*1.1); g.stroke();
      g.restore();
    }
  }
  function withered(g,q,t){
    var d=dims(q);
    g.save(); qpath(g,q); g.clip();
    g.fillStyle='rgba(120,96,60,.25)'; g.fillRect(q[0][0]-d.w,q[0][1]-d.h,d.w*3,d.h*3);
    var stems=[[.4,.78,-1],[.5,.82,0],[.6,.78,1]];
    for(var i=0;i<stems.length;i++){
      var base=at(q,stems[i][0],stems[i][1]);
      var hh=d.h*0.45;
      g.beginPath();
      g.moveTo(base[0],base[1]);
      g.quadraticCurveTo(base[0]+stems[i][2]*d.w*0.14, base[1]-hh*0.6, base[0]+stems[i][2]*d.w*0.24, base[1]-hh*0.35);
      g.strokeStyle=i%2?'#8b7a5c':'#6d5c42';
      g.lineWidth=Math.max(1,d.w*0.022); g.lineCap='round'; g.stroke();
      var tip=at(q,stems[i][0]+stems[i][2]*0.13, stems[i][1]-0.26);
      g.beginPath(); g.ellipse(tip[0],tip[1],Math.max(1.4,d.w*0.045),Math.max(.9,d.w*0.022),stems[i][2]*0.7+1.1,0,7);
      g.fillStyle=i%2?'#a08c69':'#82704f'; g.fill();
    }
    g.restore();
  }
  function paint(t){
    var info=ensure();
    if(!info){ requestAnimationFrame(paint); return; }
    var dpr=info.dpr, r=info.r;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,cv2.width/dpr,cv2.height/dpr);
    try{
      (S.plots||[]).forEach(function(p,i){
        if(!p.open) return;
        if(!p.bad && !p.dead) return;
        if(!p.dead && !p.crop) return;
        var q=quad(i,r);
        if(q[0][0]<-120||q[2][0]>r.width+120||q[0][1]<-120||q[2][1]>r.height+120) return;
        if(p.dead){ withered(ctx,q,t); return; }
        if(p.bad==='dry') dry(ctx,q,t);
        else if(p.bad==='weed') weeds(ctx,q,t);
        else if(p.bad==='bug') bugs(ctx,q,t);
      });
    }catch(e){}
    requestAnimationFrame(paint);
  }
  try{ var old=document.getElementById('mz-tend-layer'); if(old) old.style.display='none'; }catch(e){}
  requestAnimationFrame(paint);
  return 'art30';
})();

;
/* stage 27: hide the raw audio error line in settings (NotAllowedError) */
(function(){
  if(window.__mzSnd27) return;
  window.__mzSnd27=1;
  function scrub(){
    var all=document.querySelectorAll('div,span,p,small,em,label,b,i');
    for(var i=0;i<all.length;i++){
      var el=all[i];
      if(el.children && el.children.length) continue;
      var t=el.textContent||'';
      if(t.indexOf('NotAllowedError')>=0){ el.style.display='none'; el.setAttribute('data-mz-hidden','1'); }
    }
  }
  setInterval(scrub,600);
  document.addEventListener('click',function(){setTimeout(scrub,150)},true);
  setTimeout(scrub,300);
})();

;
/* stage 28: keep the emoji badge layer hidden for good (painted art replaces it) */
(function(){
  if(window.__mzNoEmoji28) return;
  window.__mzNoEmoji28=1;
  try{
    var st=document.createElement('style');
    st.id='mz-noemoji';
    st.textContent='#mz-tend-layer,#mz-tend-layer *{display:none!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  function hide(){ var e=document.getElementById('mz-tend-layer'); if(e&&e.style.display!=='none'){ e.style.display='none'; } }
  setInterval(hide,400);
  ['pointerdown','click','touchstart'].forEach(function(t){ document.addEventListener(t,function(){ setTimeout(hide,80); },true); });
  setTimeout(hide,200);
})();

;
/* stage 29: keep the painted state layer off the dialogs (settings/store/warehouse) */
(function(){
  if(window.__mzOv29) return;
  window.__mzOv29=1;
  function upd(){
    var cv=document.getElementById('mz-art-layer');
    if(!cv) return;
    var ov=document.getElementById('ov');
    var open=false;
    if(ov){
      try{ var cs=getComputedStyle(ov); open = cs.display!=='none' && cs.visibility!=='hidden' && (ov.className||'').toString().indexOf('show')>=0; }catch(e){}
    }
    var want = open ? 'none' : '';
    if(cv.style.display!==want) cv.style.display=want;
  }
  setInterval(upd,220);
  ['click','pointerdown'].forEach(function(t){ document.addEventListener(t,function(){ setTimeout(upd,90); },true); });
})();
