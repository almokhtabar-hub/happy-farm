/* MZ build 78f 2026-12-14T16:28Z */
/* MZ build 40d 2026-12-14T06:53Z */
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
        if(isFinite(a.x)&&isFinite(a.y)&&a.p!=null) return;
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

;
/* stage 34: animal cards state both prices (pen + animal) and no card text is ever clipped */
(function(){
  if(window.__mzCards34) return 'already';
  window.__mzCards34=1;
  var COIN='<svg viewBox="0 0 24 24" style="width:12px;height:12px;vertical-align:-2px;margin:0 2px"><use href="#i-coin1"/></svg>';
  var GOLD='<svg viewBox="0 0 34 38" style="width:12px;height:14px;vertical-align:-3px;margin:0 2px"><use href="#i-gold"/></svg>';
  function money(c,cur){ return (cur==='gold'?GOLD:COIN)+fmt(c); }
  function txt(el){ return (el.textContent||'').replace(/\s+/g,' ').trim(); }
  function unclip(e){
    e.style.setProperty('white-space','normal','important');
    e.style.setProperty('overflow','visible','important');
    e.style.setProperty('text-overflow','clip','important');
    e.style.setProperty('-webkit-line-clamp','unset','important');
    e.style.setProperty('max-height','none','important');
    e.style.setProperty('height','auto','important');
    e.style.setProperty('min-height','0','important');
  }
  function twoLine(b){
    b.style.setProperty('height','auto','important');
    b.style.setProperty('min-height','35px','important');
    b.style.display='flex'; b.style.flexDirection='column';
    b.style.alignItems='center'; b.style.justifyContent='center';
    b.style.paddingTop='3px'; b.style.paddingBottom='3px';
  }
  function fix(){
    try{
      var cards=[].slice.call(document.querySelectorAll('#ov .card'));
      if(!cards.length) return;
      var penC=260; try{ penC=penCost(3); }catch(e){}
      cards.forEach(function(c){
        c.style.setProperty('height','auto','important');
        c.style.setProperty('min-height','0','important');
        var h=c.querySelector('h4'), b=c.querySelector('button.buy');
        if(h&&b){
          var nm=txt(h), a=null;
          if(typeof ANIMALS!=='undefined') ANIMALS.forEach(function(x){ if(x&&x.name===nm) a=x; });
          if(a){
            var hasPen=(typeof penOfType==='function'&&penOfType(a.id)>=0);
            if(hasPen){
              var wantOwn='شراء '+fmt(a.cost);
              if(txt(b)!==wantOwn){ b.innerHTML='شراء '+money(a.cost,a.cur); }
              b.style.setProperty('height','','important');
              b.style.minHeight=''; b.style.display=''; b.style.flexDirection='';
              b.style.alignItems=''; b.style.justifyContent='';
              b.style.paddingTop=''; b.style.paddingBottom='';
            } else {
              var want='شراء '+fmt(a.cost)+'+ حظيرة '+fmt(penC);
              if(txt(b)!==want){
                b.innerHTML='<span style="display:block;line-height:1.15">شراء '+money(a.cost,a.cur)+'</span>'+
                  '<small style="display:block;font-size:10px;font-weight:700;line-height:1.2;opacity:.92">+ حظيرة '+fmt(penC)+'</small>';
              }
              twoLine(b);
            }
          }
        }
        [].slice.call(c.querySelectorAll('h4,p,small,span')).forEach(unclip);
        if(c.dataset.mz34s==='1'){
          [].slice.call(c.querySelectorAll('h4,p,small,button')).forEach(function(e){ e.style.fontSize=''; });
          delete c.dataset.mz34s;
        }
      });
      cards.forEach(function(c){
        var els=[].slice.call(c.querySelectorAll('h4,p,small,button'));
        for(var pass=0;pass<6;pass++){
          var over=els.some(function(e){ return e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+0.5; });
          if(!over) break;
          els.forEach(function(e){ var fs=parseFloat(getComputedStyle(e).fontSize)||12; if(fs>8.5) e.style.fontSize=(fs-0.7)+'px'; });
          c.dataset.mz34s='1';
        }
      });
    }catch(e){}
  }
  window.__mzCardsFix34=fix;
  window.__mzCardsMeasure34=function(){
    var out=[];
    try{
      [].slice.call(document.querySelectorAll('#ov .card')).forEach(function(c){
        [].slice.call(c.querySelectorAll('h4,p,small,button')).forEach(function(e){
          if(e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+0.5) out.push(e.tagName+':'+txt(e).slice(0,30));
        });
        if(c.scrollHeight>c.clientHeight+0.5) out.push('CARD');
      });
    }catch(e){}
    return out;
  };
  fix();
  setTimeout(fix,300); setTimeout(fix,1200); setTimeout(fix,3000);
  try{
    if(window.openMarket && !window.__mzCardsWrap34){
      window.__mzCardsWrap34=1;
      var om=window.openMarket;
      window.openMarket=function(){ var r=om.apply(this,arguments); setTimeout(fix,60); setTimeout(fix,350); setTimeout(fix,900); setTimeout(fix,1800); return r; };
      if(window.__hf && __hf.openMarket && !__hf.openMarket.__mz34){ var of=__hf.openMarket; __hf.openMarket=function(){ var r=of.apply(this,arguments); setTimeout(fix,60); setTimeout(fix,400); setTimeout(fix,1200); return r; }; __hf.openMarket.__mz34=1; }
    }
    document.addEventListener('click',function(){ setTimeout(fix,100); setTimeout(fix,400); setTimeout(fix,900); },true);
  }catch(e){}
  try{
    setInterval(function(){
      try{ if(document.querySelector('#ov .card')) fix(); }catch(e){}
    },450);
  }catch(e){}
  return 'cards34';
})();

;
/* stage 35: missions panel — live goals over the actions the game already has */
(function(){
  if(window.__mzMissions35) return 'already';
  window.__mzMissions35=1;
  var OPEN=false;

  function cropName(id){ try{ return (CROP[id]||{}).name||id; }catch(e){ return id; } }
  function pickCrop(){
    try{
      var ks=Object.keys(CROP).filter(function(k){ return CROP[k].lvl<=S.level; });
      return ks[Math.floor(Math.random()*ks.length)];
    }catch(e){ return 'wheat'; }
  }
  function rollSet(){
    var gens=[
      function(){ var c=pickCrop(); return {t:'harvest',arg:c,n:3,txt:'احصد 3 '+cropName(c),rw:{k:'coins',v:180}}; },
      function(){ return {t:'plant',n:3,txt:'ازرع 3 بذور',rw:{k:'coins',v:120}}; },
      function(){ return {t:'collect',n:2,txt:'اجمع 2 منتج من الحيوانات',rw:{k:'coins',v:160}}; },
      function(){ return {t:'feed',n:2,txt:'علّف 2 حيوانات',rw:{k:'xp',v:30}}; },
      function(){ return {t:'sell',n:3,txt:'بيع 3 حاجات من المخزن',rw:{k:'coins',v:150}}; },
      function(){ return {t:'build',n:1,txt:'ابني مصنع في أرضك',rw:{k:'coins',v:500}}; },
      function(){ return {t:'land',n:1,txt:'وسّع أرضك قطعة واحدة',rw:{k:'coins',v:800}}; }
    ];
    var pool=gens.slice(), out=[];
    while(out.length<3 && pool.length){
      var j=Math.floor(Math.random()*pool.length), m=pool.splice(j,1)[0]();
      m.p=0; m.done=0; m.id='m'+Math.random().toString(36).slice(2,8);
      out.push(m);
    }
    return out;
  }
  function newOne(exclude){
    for(var t=0;t<40;t++){
      var fresh=rollSet();
      for(var i=0;i<fresh.length;i++){ if(exclude.indexOf(fresh[i].t)<0) return fresh[i]; }
    }
    return null;
  }
  function ensure(){
    if(!S.mzM || !S.mzM.list || !S.mzM.list.length){ S.mzM={gen:1,list:rollSet()}; }
    try{
      var keep=[], seen={}, bad=false;
      (S.mzM.list||[]).forEach(function(m){
        if(seen[m.t]){ bad=true; return; }
        seen[m.t]=1; keep.push(m);
      });
      if(bad){
        while(keep.length<3){
          var types=keep.map(function(x){ return x.t; });
          var n=newOne(types); if(!n) break; keep.push(n);
        }
        S.mzM.list=keep;
        try{ save(); }catch(e){}
      }
    }catch(e){}
    return S.mzM;
  }
  function rwText(rw){
    if(!rw) return '';
    if(rw.k==='coins') return fmt(rw.v)+' عملة';
    if(rw.k==='xp') return rw.v+' خبرة';
    return rw.v+' بذور';
  }
  function render(){
    if(!OPEN) return;
    var M=ensure(), box=document.getElementById('mzMlist');
    if(!box) return;
    box.innerHTML='';
    M.list.forEach(function(m){
      var ready=!m.done && m.p>=m.n;
      var row=document.createElement('div');
      row.className='it';
      row.style.cssText='display:flex;align-items:center;gap:8px;opacity:'+(m.done?'.55':'1');
      var pct=Math.min(100,Math.round((m.p/m.n)*100));
      row.innerHTML='<div style="flex:1;min-width:0">'+
        '<b style="font-size:13px">'+m.txt+'</b>'+
        '<div style="margin-top:4px;height:8px;border-radius:5px;background:#00000022;overflow:hidden"><i style="display:block;height:100%;width:'+pct+'%;background:linear-gradient(#8ede6a,#4fa72f)"></i></div>'+
        '<div style="font-size:11px;margin-top:3px;opacity:.8">'+m.p+' / '+m.n+' · الجائزة: '+rwText(m.rw)+'</div>'+
        '</div>';
      var b=document.createElement('button');
      b.className='buy'+(ready?'':' gray');
      b.textContent=m.done?'خلصت':(ready?'استلم':'لسه');
      b.style.cssText='min-width:74px;font-size:12px';
      b.onclick=function(){ if(ready) claim(m.id); };
      row.appendChild(b);
      box.appendChild(row);
    });
  }
  function openPanel(){
    var M=ensure();
    var d=dlg('المهام','<div class="msg" style="font-size:12px;opacity:.8;margin:0 0 6px">مهام بسيطة من شغل المزرعة. خلّصها واستلم جائزتها.</div><div class="body list" id="mzMlist"></div>');
    OPEN=true;
    var btn=d.querySelector('.x')||d.querySelector('button');
    render();
    var obs=new MutationObserver(function(){ if(!document.body.contains(d)){ OPEN=false; obs.disconnect(); } });
    obs.observe(document.body,{childList:true,subtree:true});
  }
  function claim(id){
    var M=ensure(), m=null;
    M.list.forEach(function(x){ if(x.id===id) m=x; });
    if(!m||m.done||m.p<m.n) return;
    m.done=1;
    try{
      if(m.rw.k==='coins') addCoins(m.rw.v);
      else if(m.rw.k==='xp') addXp(m.rw.v);
      else S.barn[m.rw.crop]=(S.barn[m.rw.crop]||0)+m.rw.v;
    }catch(e){}
    save(); try{hud()}catch(e){}
    try{ toast('استلمت الجائزة: '+rwText(m.rw)); }catch(e){}
    if(M.list.every(function(x){ return x.done; })){
      M.gen=(M.gen||1)+1; M.list=rollSet(); save();
      try{ toast('مجموعة مهام جديدة'); }catch(e){}
    }
    render(); badge();
  }
  function bump(t,arg,n){
    try{
      var M=ensure(), changed=false;
      M.list.forEach(function(m){
        if(m.done||m.t!==t) return;
        if(t==='harvest' && arg && m.arg && m.arg!==arg) return;
        m.p=Math.min(m.n,(m.p||0)+n); changed=true;
        if(m.p>=m.n) toast('مهمة خلصت: '+m.txt);
      });
      if(changed){ save(); render(); badge(); }
    }catch(e){}
  }
  function badge(){
    try{
      var b=document.getElementById('mzMbadge');
      if(!b) return;
      var n=ensure().list.filter(function(m){ return !m.done && m.p>=m.n; }).length;
      b.textContent=n?String(n):'';
      b.style.display=n?'flex':'none';
    }catch(e){}
  }
  function button(){
    if(document.getElementById('mzMbtn')) return;
    var wrap=document.createElement('div');
    wrap.id='mzMbtn';
    wrap.style.cssText='position:absolute;right:14px;bottom:212px;width:46px;height:46px;border-radius:13px;background:linear-gradient(#f8e8c4,#d7b478);border:2px solid #8a6a3a;box-shadow:0 3px 0 #6d4f28,inset 0 1px 0 #fff8;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:60';
    wrap.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26"><rect x="5" y="4.5" width="14" height="16.5" rx="3" fill="#fdf3dc" stroke="#8a6a3a" stroke-width="1.6"/><rect x="9" y="2.6" width="6" height="3.6" rx="1.4" fill="#c9a86a" stroke="#8a6a3a" stroke-width="1.2"/><path d="M8.6 11.2h6.8M8.6 14.2h6.8M8.6 17.2h4.4" stroke="#8a6a3a" stroke-width="1.6" stroke-linecap="round"/></svg>'+
      '<span id="mzMbadge" style="position:absolute;top:-6px;left:-6px;min-width:19px;height:19px;border-radius:10px;background:#d8402c;color:#fff;font:700 11px/19px system-ui;text-align:center;display:none;box-shadow:0 1px 2px #0006"></span>';
    wrap.onclick=function(){ openPanel(); };
    (document.getElementById('app')||document.body).appendChild(wrap);
    badge();
  }
  /* hooks on the real gameplay functions */
  function hook(name, after){
    try{
      var orig=window[name];
      if(typeof orig!=='function'||orig.__mz35) return;
      var w=function(){ var r=orig.apply(this,arguments); try{ after.apply(this,arguments); }catch(e){} return r; };
      w.__mz35=1; window[name]=w;
    }catch(e){}
  }
  try{
    var _s=window.sell;
    var ws=function(tab,id,n){
      var store=(tab===0?S.barn:S.prod), before=(store&&store[id])||0;
      var r=_s.apply(this,arguments);
      var after=(store&&store[id])||0;
      if(before>after) bump('sell',null,before-after);
      return r;
    }; ws.__mz35=1; window.sell=ws;
  }catch(e){}
  try{
    var _pa=window.placeAt;
    var wpa=function(){
      var nb=S.builds.length;
      var r=_pa.apply(this,arguments);
      if(S.builds.length>nb){ var b=S.builds[S.builds.length-1]; if(b&&b.id!=='store') bump('build',null,1); }
      return r;
    }; wpa.__mz35=1; window.placeAt=wpa;
  }catch(e){}
  try{
    var _bp=window.buyPlot;
    var wbp=function(i){
      var was=S.plots[i]&&S.plots[i].open;
      var r=_bp.apply(this,arguments);
      if(!was && S.plots[i] && S.plots[i].open) bump('land',null,1);
      return r;
    }; wbp.__mz35=1; window.buyPlot=wbp;
  }catch(e){}

  /* progress watcher: reads the game's own save counters, so UI actions count too */
  var last={h:{}, prod:{}, planted:0, builds:0, open:0, ready:false};
  var ANIMAL_PROD={};
  try{ (typeof ANIMALS!=='undefined'?ANIMALS:[]).forEach(function(a){ if(a&&a.prod) ANIMAL_PROD[a.prod]=1; }); }catch(e){}
  function snap(){
    var S2=__hf.S();
    last.h={}; for(var k in S2.barn) last.h[k]=S2.barn[k];
    last.prod={}; for(var p in S2.prod) last.prod[p]=S2.prod[p];
    last.planted=(S2.stats&&S2.stats.planted)||0;
    last.builds=S2.builds.length;
    last.open=S2.plots.filter(function(x){ return x.open; }).length;
    last.ready=true;
  }
  function poll(){
    try{
      if(!last.ready){ snap(); return; }
      var S2=__hf.S();
      for(var k in S2.barn){ var d=(S2.barn[k]||0)-(last.h[k]||0); if(d>0) bump('harvest',k,d); }
      for(var p in S2.prod){ if(!ANIMAL_PROD[p]) continue; var dp=(S2.prod[p]||0)-(last.prod[p]||0); if(dp>0) bump('collect',p,dp); }
      var pl=(S2.stats&&S2.stats.planted)||0; if(pl>last.planted) bump('plant',null,pl-last.planted);
      if(S2.builds.length>last.builds) bump('build',null,S2.builds.length-last.builds);
      var op=S2.plots.filter(function(x){ return x.open; }).length; if(op>last.open) bump('land',null,op-last.open);
      snap();
    }catch(e){}
  }
  window.__mzPoll35=poll;
  setTimeout(function(){ snap(); setInterval(poll,700); },900);
  ensure();
  if(document.readyState==='complete') button(); else window.addEventListener('load',button);
  setTimeout(button,800); setTimeout(button,2500); setTimeout(badge,3000);
  window.__mzMOpen=openPanel; window.__mzMState=function(){ return ensure(); };
  window.__mzMClaim=claim; window.__mzMBump=bump;
  return 'missions35';
})();

/* ===== stage39: اخفاء زرار المهام وقت فتح اي لوحة ===== */
;(function(){
  try{
    if(document.getElementById('mzHideMbtn39')) return 'stage39';
    var st=document.createElement('style');
    st.id='mzHideMbtn39';
    st.textContent='#ov.show ~ #mzMbtn{display:none!important}';
    document.head.appendChild(st);
  }catch(e){}
  return 'stage39';
})();

/* ===== stage40: الحظيرة بتتكربس · الحيوانات بتوقف انتاج · نضّفها بضغطة ===== */
;(function(){
  if(window.__mzPen40) return 'already';
  window.__mzPen40=1;
  var DIRT_BASE=60*60*1000;              /* ساعة كاملة عند السرعة العادية */
  function sp(){ return (typeof SPEED!=='undefined' && SPEED>1)?SPEED:1; }
  function dirtMs(){ return DIRT_BASE/sp(); }
  function sv(){ try{ return __hf.S(); }catch(e){ return null; } }
  function pens(){ var S=sv(); return (S&&S.pens)||[]; }
  function frac(p){
    if(!p) return 0;
    if(!p.cleanT){ p.cleanT=Date.now(); return 0; }
    return Math.max(0,Math.min(1,(Date.now()-p.cleanT)/dirtMs()));
  }
  function penOf(a){ var ps=pens(); return ps[(a.p|0)]||null; }
  function isDirty(p){ return frac(p)>=1; }
  window.__mzPenState=function(){
    return pens().map(function(p,i){ var f=frac(p); return {i:i,type:p.type,f:Math.round(f*100)/100,dirty:f>=1}; });
  };
  window.__mzPenClean=function(pi){ return clean(pi); };

  /* ---- وقف الانتاج في الحظيرة المكربسة ---- */
  var oReady=window.animalReady, oFeed=window.feedAnimal;
  if(typeof oReady==='function') window.animalReady=function(a){
    var p=penOf(a); if(p&&isDirty(p)) return false;
    return oReady(a);
  };
  if(typeof oFeed==='function') window.feedAnimal=function(k,quiet){
    var S=sv(), a=S&&S.animals?S.animals[k]:null, p=a?penOf(a):null;
    if(p&&isDirty(p)){ if(!quiet&&window.toast) toast('الحظيرة مكربسة · نضّفها الأول عشان الحيوانات تاكل'); return false; }
    return oFeed(k,quiet);
  };

  /* ---- رسم الوساخة على الأرض ---- */
  var TEX=null;
  function tex(){
    if(TEX) return TEX;
    var c=document.createElement('canvas'); c.width=72; c.height=46;
    var g=c.getContext('2d'), s=12345;
    function rnd(){ s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff; }
    for(var i=0;i<10;i++){
      var x=10+rnd()*52, y=8+rnd()*30, r=4+rnd()*7;
      var gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,'rgba(84,60,30,.82)');
      gr.addColorStop(.55,'rgba(98,74,38,.48)');
      gr.addColorStop(1,'rgba(92,68,33,0)');
      g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,7); g.fill();
    }
    g.strokeStyle='rgba(198,166,88,.75)'; g.lineWidth=1.5;
    for(var j=0;j<8;j++){ var sx=6+rnd()*58, sy=6+rnd()*32; g.beginPath(); g.moveTo(sx,sy); g.lineTo(sx+3+rnd()*5,sy+1+rnd()*3); g.stroke(); }
    TEX=c.toDataURL('image/png'); return TEX;
  }

  var STYLE=null;
  function style(){
    if(STYLE) return;
    STYLE=document.createElement('style'); STYLE.id='mzPen40css';
    STYLE.textContent=
      '@keyframes mzFly40{0%{transform:translate(0,0)}25%{transform:translate(7px,-6px)}50%{transform:translate(-3px,-11px)}75%{transform:translate(-8px,-3px)}100%{transform:translate(0,0)}}'+
      '#mz-pen-layer{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6;overflow:hidden}'+
      '.mzp-mess{position:absolute;pointer-events:none;transition:opacity .4s}'+
      '.mzp-fly{position:absolute;width:4px;height:4px;border-radius:50%;background:#3b2b12;box-shadow:0 0 2px rgba(0,0,0,.5);animation:mzFly40 2.6s ease-in-out infinite}'+
      '.mzp-btn{position:absolute;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:5px;'+
        'padding:4px 9px 4px 7px;border-radius:13px;background:linear-gradient(#fff8e2,#f3dfae);border:2px solid #8a5a06;'+
        'color:#5a3a06;font:800 12px "Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif;box-shadow:0 2px 5px rgba(0,0,0,.35);white-space:nowrap}'+
      '.mzp-btn:active{transform:translateY(1px)}'+
      '.mzp-btn svg{width:14px;height:14px;display:block}';
    document.head.appendChild(STYLE);
  }

  var LAYER=null, items={};
  function layer(){
    if(LAYER&&LAYER.parentNode) return LAYER;
    style();
    LAYER=document.getElementById('mz-pen-layer');
    if(!LAYER){ LAYER=document.createElement('div'); LAYER.id='mz-pen-layer'; (document.querySelector('#app')||document.body).appendChild(LAYER); }
    return LAYER;
  }
  var BROOM='<svg viewBox="0 0 24 24"><path d="M14 2l8 3-1.6 4-8-3z" fill="#c9935a" stroke="#6b4a2a" stroke-width="1.3" stroke-linejoin="round"/><path d="M12.4 6.2l-3.6 9 3.2 1.3 3.6-9z" fill="#e2b87c" stroke="#6b4a2a" stroke-width="1.3" stroke-linejoin="round"/><path d="M8.8 15.2c-1.6 1-2.8 2.6-3.2 4.6-.1.6.4 1 1 1 2-.3 3.7-1.3 4.8-2.9z" fill="#f0d089" stroke="#6b4a2a" stroke-width="1.3" stroke-linejoin="round"/></svg>';

  function mk(pi){
    var l=layer(), d={};
    d.mess=document.createElement('div'); d.mess.className='mzp-mess';
    var t=tex();
    d.mess.style.background='radial-gradient(ellipse at 50% 56%, rgba(96,74,34,.12), rgba(96,74,34,0) 74%), url('+t+') 13% 33%/40% 34% no-repeat, url('+t+') 56% 20%/34% 32% no-repeat, url('+t+') 33% 56%/38% 34% no-repeat, url('+t+') 66% 55%/30% 30% no-repeat';
    l.appendChild(d.mess);
    d.flies=[];
    for(var i=0;i<3;i++){ var f=document.createElement('div'); f.className='mzp-fly'; f.style.animationDelay=(i*0.7)+'s'; l.appendChild(f); d.flies.push(f); }
    d.btn=document.createElement('div'); d.btn.className='mzp-btn'; d.btn.innerHTML=BROOM+'<span>نضّف</span>';
    d.btn.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); clean(pi); });
    l.appendChild(d.btn);
    items[pi]=d; return d;
  }
  function box(p){
    var pts=[[p.x,p.y],[p.x+p.w,p.y],[p.x,p.y+p.h],[p.x+p.w,p.y+p.h]].map(function(c){
      var w=iso(c[0],c[1]);
      return [(w[0]-cam.x)*cam.s+W/2,(w[1]-cam.y)*cam.s+H/2];
    });
    var xs=pts.map(function(q){return q[0];}), ys=pts.map(function(q){return q[1];});
    var x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys);
    return {x:x0, y:y0, w:Math.max(1,x1-x0), h:Math.max(1,y1-y0)};
  }
  var wasDirty={}, tick=0;
  function paint(){
    try{
      var ps=pens();
      if(ps.length){
        for(var i=0;i<ps.length;i++){
          var p=ps[i], f=frac(p), d=items[i]||mk(i);
          var vis=f>=0.5;
          var r=box(p);
          if(!vis){ d.mess.style.display='none'; d.btn.style.display='none'; d.flies.forEach(function(x){x.style.display='none';}); }
          else{
            d.mess.style.display='block';
            d.mess.style.left=r.x+'px'; d.mess.style.top=r.y+'px';
            d.mess.style.width=r.w+'px'; d.mess.style.height=r.h+'px';
            d.mess.style.opacity=String(Math.min(0.92,(f-0.45)/0.55));
            d.btn.style.display='flex';
            var _bx=Math.round(r.x+8),_by=Math.round(r.y-6);try{var _cv=document.querySelector('canvas');if(_cv&&LAYER){var _LR=LAYER.getBoundingClientRect(),_CR=_cv.getBoundingClientRect();var _bw=d.btn.offsetWidth||68,_bh=d.btn.offsetHeight||26,_M=8;var _cl=_CR.left-_LR.left,_ct=_CR.top-_LR.top,_cr=_CR.right-_LR.left,_cb=_CR.bottom-_LR.top;var _bt=document.getElementById('bottom');if(_bt){var _BRt=_bt.getBoundingClientRect();if(_BRt.width>4){var _btop=_BRt.top-_LR.top;if(_btop>_ct+_bh+2*_M&&_btop<_cb)_cb=_btop;}}if(_cr-_cl>_bw+2*_M){if(_bx<_cl+_M)_bx=Math.round(_cl+_M);if(_bx+_bw>_cr-_M)_bx=Math.round(_cr-_M-_bw);}if(_cb-_ct>_bh+2*_M){if(_by<_ct+_M)_by=Math.round(_ct+_M);if(_by+_bh>_cb-_M)_by=Math.round(_cb-_M-_bh);}var _obs=[];['bubbles','stick','bottom'].forEach(function(id){var _e=document.getElementById(id);if(_e){var _q=_e.getBoundingClientRect();if(_q.width>4)_obs.push({l:_q.left-_LR.left,t:_q.top-_LR.top,r:_q.right-_LR.left,b:_q.bottom-_LR.top});}});var _hit=function(x,y){for(var _i=0;_i<_obs.length;_i++){var _q=_obs[_i];if(!(x+_bw<_q.l-4||x>_q.r+4||y+_bh<_q.t-4||y>_q.b+4))return true;}return false;};var _ok=function(x,y){return x>=_cl+_M&&y>=_ct+_M&&x+_bw<=_cr-_M&&y+_bh<=_cb-_M&&!_hit(x,y);};if(_hit(_bx,_by)){var _cs=[];for(var _i=0;_i<_obs.length;_i++){var _q=_obs[_i];_cs.push([_q.r+8,_by]);_cs.push([_q.l-8-_bw,_by]);_cs.push([_bx,_q.t-8-_bh]);_cs.push([_bx,_q.b+8]);}_cs.sort(function(a,b){var da=Math.abs(a[0]-_bx)+Math.abs(a[1]-_by),db=Math.abs(b[0]-_bx)+Math.abs(b[1]-_by);return da-db;});var _done=0;for(var _i=0;_i<_cs.length&&!_done;_i++){var _x=Math.round(_cs[_i][0]),_y=Math.round(_cs[_i][1]);if(_ok(_x,_y)){_bx=_x;_by=_y;_done=1;}}}}}catch(_e){}d.btn.style.left=_bx+'px'; d.btn.style.top=_by+'px';
            for(var k=0;k<d.flies.length;k++){
              var fl=d.flies[k]; fl.style.display='block';
              fl.style.left=Math.round(r.x+r.w*(0.25+0.25*k))+'px';
              fl.style.top=Math.round(r.y+r.h*(0.35+0.12*k))+'px';
            }
          }
          var dr=isDirty(p);
          if(dr&&!wasDirty[i]){ wasDirty[i]=1; if(window.toast) toast('حظيرة '+penName(p.type)+' مكربسة · اضغط «نضّف» عشان الإنتاج يرجع'); }
          if(!dr&&wasDirty[i]) wasDirty[i]=0;
        }
        for(var key in items){ if(+key>=ps.length){ var it=items[key]; it.mess.remove(); it.btn.remove(); it.flies.forEach(function(x){x.remove();}); delete items[key]; } }
      }
    }catch(e){}
    requestAnimationFrame(paint);
  }
  var PENNAME={chicken:'الدجاج',cow:'البقر',bull:'الثيران',sheep:'الغنم',goat:'المعيز',rabbit:'الأرانب',peacock:'الطواويس',ostrich:'النعام',buffalo:'الجاموس',ram:'الكباش',deer:'الغزلان',alpaca:'الألبكة',camel:'الجمال',bee:'النحل',desertcow:'البقر الصحراوي'};
  function anName(t){ try{ var d=ANIMALS.find(function(a){return a.id===t;}); return d?d.name:''; }catch(e){ return ''; } }
  function penName(t){ return PENNAME[t]||anName(t)||'الحيوانات'; }
  function clean(pi){
    var S=sv(); if(!S||!S.pens||!S.pens[pi]) return false;
    var p=S.pens[pi];
    p.cleanT=Date.now();
    (S.animals||[]).forEach(function(a){ if((a.p|0)===pi && a.fed) a.fed=Date.now(); });
    wasDirty[pi]=0;
    try{ if(typeof dirty!=='undefined') dirty=true; if(window.hud) hud(); if(typeof save==='function') save(); }catch(e){}
    if(window.toast) toast('نضّفت حظيرة '+penName(p.type)+' · الإنتاج رجع من دلوقتي');
    return true;
  }
  if(document.readyState==='complete') setTimeout(function(){ layer(); requestAnimationFrame(paint); },900);
  else window.addEventListener('load',function(){ setTimeout(function(){ layer(); requestAnimationFrame(paint); },900); });
  setTimeout(function(){ layer(); },2500);
  return 'stage40';
})();

/* ===== stage41: رسم مميز لكل معمل — قاعدة + هيكل خلفي + لوحة منتج + تفصيلة قدام ===== */
;(function(){
  if(window.__mzArt41) return 'already';
  window.__mzArt41=1;
  var CW=360, CH=460;
  var MAP={
    juicer:   {base:'barn',      back:'silo',  backSide:'r', front:'crates',  col:'#5f9a2a', g:'gjuice', roof:'cupola'},
    coffeem:  {base:'windmill',  back:'stack', backSide:'r', front:'sacks',   col:'#6b3f1c', g:'mocha'},
    canemill: {base:'barn',      back:'pipe',  backSide:'r', front:'cane',    col:'#8aa63a', g:'sugar', roof:'vent'},
    packer:   {base:'h_ul',      back:'crate', backSide:'r', front:'crateBox',col:'#a4805a', g:'pmush', roof:'cupola'},
    teamill:  {base:'b_kitchen', back:'stack', backSide:'r', front:'jars',    col:'#c68a1e', g:'teamade', roof:'cupola'},
    oilpress: {base:'windmill',  back:'tower', backSide:'l', front:'barrels', col:'#b07a12', g:'dtoil'},
    perfume:  {base:'h_dl',      back:'dome',  backSide:'r', front:'jars',    col:'#9a6ec2', g:'perfume', roof:'vent'},
    goatmilk: {base:'barn',      back:'tower', backSide:'l', front:'churn',   col:'#4f8ec4', g:'melonmilk', roof:'bell'},
    ketchup:  {base:'b_bakery',  back:'stack', backSide:'r', front:'crates',  col:'#b52a1a', g:'ketchup', roof:'cupola'},
    jam:      {base:'b_kitchen', back:'dome',  backSide:'l', front:'crateBox',col:'#c0452e', g:'jam', roof:'bell'},
    candy:    {base:'b_bakery',  back:'vane',  backSide:'r', front:'sacks',   col:'#d05a9a', g:'candy', roof:'finial'},
    bouquet:  {base:'h_ur',      back:'vane',  backSide:'l', front:'flowers', col:'#c46a9a', g:'bouquet', roof:'finial'},
    pizza:    {base:'b_bakery',  back:'pipe',  backSide:'l', front:'barrels', col:'#c9541f', g:'pizza', roof:'vent'}
  };
  var INK='#4a3016';

  /* ---------- mask: صفوف الصورة العريضة، والأرض، وحدود المبنى ---------- */
  var MASKS={};
  function maskOf(key){
    if(MASKS[key]!==undefined) return MASKS[key];
    var im=IMGS[key]; if(!im||!im.naturalWidth){ MASKS[key]=null; return null; }
    var w=im.naturalWidth, h=im.naturalHeight;
    var c=document.createElement('canvas'); c.width=w; c.height=h;
    var g=c.getContext('2d'); g.drawImage(im,0,0);
    var d=g.getImageData(0,0,w,h).data;
    var x0=new Int32Array(h), x1=new Int32Array(h), topY=new Int32Array(w);
    for(var x=0;x<w;x++) topY[x]=-1;
    for(var y=0;y<h;y++){ var a=-1,b=-1;
      for(var x=0;x<w;x++){ if(d[(y*w+x)*4+3]>140){ if(a<0)a=x; b=x; if(topY[x]<0) topY[x]=y; } }
      x0[y]=a; x1[y]=b;
    }
    var gy=h-1;
    while(gy>0 && (x0[gy]<0 || (x1[gy]-x0[gy])<w*0.22)) gy--;
    var bodyW=0;
    var bLo=Math.round(gy-h*0.60), bHi=Math.round(gy-h*0.12);
    for(var yy=bLo;yy<=bHi;yy++){ if(x0[yy]<0) continue; var sp=x1[yy]-x0[yy]; if(sp>bodyW) bodyW=sp; }
    var fy=Math.max(0,Math.round(gy-h*0.05));
    var m={w:w,h:h,x0:x0,x1:x1,topY:topY,ground:gy,bodyW:bodyW,
           fx0:Math.max(0,x0[fy]<0?0:x0[fy]), fx1:(x1[fy]<0?w-1:x1[fy])};
    MASKS[key]=m; return m;
  }

  /* ---------- أدوات رسم ---------- */
  function rr(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
  function lg(g,x1,y1,x2,y2,st){ var q=g.createLinearGradient(x1,y1,x2,y2); for(var i=0;i<st.length;i++) q.addColorStop(st[i][0],st[i][1]); return q; }
  function ell(g,x,y,rx,ry,f,st,lw){ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); if(f){g.fillStyle=f;g.fill();} if(st){g.strokeStyle=st;g.lineWidth=lw||1;g.stroke();} }
  function poly(g,p,f,st,lw){ g.beginPath(); g.moveTo(p[0][0],p[0][1]); for(var i=1;i<p.length;i++) g.lineTo(p[i][0],p[i][1]); g.closePath(); if(f){g.fillStyle=f;g.fill();} if(st){g.strokeStyle=st;g.lineWidth=lw||1;g.stroke();} }

  /* ---------- الهياكل الخلفية (بتتغير منها الصلوت) ---------- */
  function backStack(g,cx,gy,dh,col){
    var w=Math.max(20,dh*0.135), h=dh*0.70, x=cx-w/2, y=gy-h;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.4;
    g.fillStyle=lg(g,x,0,x+w,0,[[0,'#a8523a'],[.5,'#c4694a'],[1,'#8a3f2c']]);
    g.beginPath(); g.rect(x,y,w,h); g.fill(); g.stroke();
    g.strokeStyle='rgba(70,40,25,.45)'; g.lineWidth=1.4;
    for(var i=1;i<8;i++){ g.beginPath(); g.moveTo(x,y+i*h/8); g.lineTo(x+w,y+i*h/8); g.stroke(); }
    g.strokeStyle=INK; g.lineWidth=2.2;
    g.fillStyle=col; g.beginPath(); g.rect(x-3,y+4,w+6,h*0.13); g.fill(); g.stroke();
    g.fillStyle='#5d4a3a'; g.beginPath(); g.rect(x-4,y-9,w+8,10); g.fill(); g.stroke();
    g.restore();
  }
  function backSilo(g,cx,gy,dh,col){
    var w=Math.max(26,dh*0.205), h=dh*0.58, x=cx-w/2, y=gy-h;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.4;
    g.fillStyle=lg(g,x,0,x+w,0,[[0,'#b9c3c9'],[.4,'#e6edf1'],[1,'#98a4ab']]);
    g.beginPath(); g.rect(x,y+w*0.5,w,h-w*0.5); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx,y+w*0.5,w/2,Math.PI,0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(x,y+h*0.42,w,h*0.14); g.fill(); g.stroke();
    g.strokeStyle='rgba(70,70,80,.35)'; g.lineWidth=1.3;
    for(var i=1;i<5;i++){ g.beginPath(); g.moveTo(x,y+h*0.14*i+h*0.14); g.lineTo(x+w,y+h*0.14*i+h*0.14); g.stroke(); }
    g.restore();
  }
  function backPipe(g,cx,gy,dh,col){
    var w=Math.max(14,dh*0.085), h=dh*0.64, x=cx-w/2, y=gy-h;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.2;
    g.fillStyle=lg(g,x,0,x+w,0,[[0,'#9aa6ad'],[.45,'#dfe7ec'],[1,'#7d8a91']]);
    g.beginPath(); g.rect(x,y,w,h); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(x-3,y+3,w+6,h*0.09); g.fill(); g.stroke();
    g.fillStyle='#c8d2d8'; g.beginPath(); g.rect(x-5,y-10,w+10,11); g.fill(); g.stroke();
    g.strokeStyle=INK; g.lineWidth=3;
    g.beginPath(); g.moveTo(cx,y+h*0.62); g.lineTo(cx+w*0.9,y+h*0.62); g.stroke();
    g.beginPath(); g.arc(cx+w*0.9,y+h*0.62,w*0.42,0,7); g.stroke();
    g.restore();
  }
  function backTank(g,cx,gy,dh,col){
    var r=Math.max(16,dh*0.115), cy=gy-dh*0.58;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.4;
    g.fillStyle='#8d7a66';
    for(var i=-1;i<=1;i+=2){ g.beginPath(); g.moveTo(cx+i*r*0.7,cy+r*0.4); g.lineTo(cx+i*r*0.95,gy); g.stroke(); }
    g.beginPath(); g.moveTo(cx-r*0.9,gy-dh*0.03); g.lineTo(cx+r*0.9,gy-dh*0.03); g.stroke();
    g.fillStyle=lg(g,cx-r,cy-r,cx+r,cy+r,[[0,'#e8eef2'],[.55,'#c3ced6'],[1,'#93a1aa']]);
    g.beginPath(); g.arc(cx,cy,r,0,7); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(cx-r,cy-r*0.28,r*2,r*0.5); g.fill(); g.stroke();
    g.restore();
  }
  function backVane(g,cx,gy,dh,col){
    var h=dh*0.74, w=Math.max(6,dh*0.035);
    g.save(); g.strokeStyle=INK; g.lineWidth=2.2;
    g.fillStyle='#8a7a66'; g.beginPath(); g.rect(cx-w/2,gy-h,w,h); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.moveTo(cx+w/2,gy-h+2); g.lineTo(cx+w/2+dh*0.16,gy-h+dh*0.05); g.lineTo(cx+w/2,gy-h+dh*0.10); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx,gy-h+dh*0.012,dh*0.016,0,7); g.fillStyle='#e8c14a'; g.fill(); g.stroke();
    g.restore();
  }
  function backTower(g,cx,gy,dh,col){
    var r=Math.max(15,dh*0.095), cy=gy-dh*0.48;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.2; g.fillStyle='#7d6a54';
    for(var i=-1;i<=1;i+=2){
      var lw2=Math.max(4,r*0.20);
      g.beginPath(); g.moveTo(cx+i*r*0.55-lw2*0.5,cy+r*0.5); g.lineTo(cx+i*r*0.55+lw2*0.5,cy+r*0.5);
      g.lineTo(cx+i*r*1.15+lw2*0.5,gy); g.lineTo(cx+i*r*1.15-lw2*0.5,gy); g.closePath();
      g.fillStyle='#7d6a54'; g.fill(); g.stroke();
    }
    g.fillStyle='#8d7a66'; g.beginPath(); g.rect(cx-r*1.0,cy+r*1.0,r*2,Math.max(3,r*0.16)); g.fill(); g.stroke();
    g.fillStyle=lg(g,cx-r,cy,cx+r,cy,[[0,'#a9743c'],[.45,'#d3a06a'],[1,'#8a5a2a']]);
    g.beginPath(); g.rect(cx-r,cy-r*0.9,r*2,r*1.8); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(cx-r,cy-r*0.2,r*2,r*0.42); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx,cy-r*0.9,r,r*0.3,0,0,7); g.fillStyle='#6b4a2a'; g.fill(); g.stroke();
    g.restore();
  }
  function backDome(g,cx,gy,dh,col){
    var w=Math.max(30,dh*0.215), h=dh*0.32, x=cx-w/2, y=gy-h;
    g.save(); g.strokeStyle=INK; g.lineWidth=2.4;
    g.fillStyle=lg(g,x,0,x+w,0,[[0,'#b8a48c'],[.4,'#e0cfb4'],[1,'#a08c74']]);
    g.beginPath(); g.rect(x,y+w*0.35,w,h-w*0.35); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx,y+w*0.35,w/2,Math.PI,0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(x,y+h*0.55,w,h*0.16); g.fill(); g.stroke();
    g.fillStyle='#3a2a1a'; g.beginPath(); g.arc(cx,y+h*0.92,w*0.20,Math.PI,0); g.closePath(); g.fill();
    g.restore();
  }
  function backCrate(g,cx,gy,dh,col){
    var w=Math.max(20,dh*0.145);
    g.save(); g.strokeStyle=INK; g.lineWidth=2.2;
    for(var r=0;r<3;r++){
      for(var c2=0;c2<(r===2?1:2);c2++){
        var x=cx-w*0.5+ (r===2? w*0.5 : c2*w*0.55) - w*0.25;
        var y=gy-r*w*0.72;
        g.fillStyle='#c9935a'; rr(g,x,y-w*0.72,w,w*0.72,2.5); g.fill(); g.stroke();
        g.strokeStyle='rgba(70,45,20,.5)'; g.lineWidth=1.4;
        g.beginPath(); g.moveTo(x,y-w*0.36); g.lineTo(x+w,y-w*0.36); g.stroke();
        g.strokeStyle=INK; g.lineWidth=2.2;
      }
    }
    g.fillStyle=col; rr(g,cx-w*0.22,gy-w*2.9,w*0.44,w*0.34,2); g.fill(); g.stroke();
    g.restore();
  }
  /* ---------- تفصيلات على السطح ---------- */
  function roofCupola(g,cx,by,s,col){
    var w=s*1.5,h=s*1.5;
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle=lg(g,cx-w/2,0,cx+w/2,0,[[0,'#e6d9c0'],[1,'#bda887']]);
    g.beginPath(); g.rect(cx-w/2,by-h,w,h); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.rect(cx-w/2,by-h*0.62,w,h*0.26); g.fill(); g.stroke();
    g.fillStyle='#3a2a18'; g.beginPath(); g.rect(cx-w*0.18,by-h*0.52,w*0.36,h*0.36); g.fill();
    g.fillStyle='#8a5a3a'; g.beginPath(); g.moveTo(cx-w*0.62,by-h); g.lineTo(cx,by-h-s*0.85); g.lineTo(cx+w*0.62,by-h); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#d8b64a'; g.beginPath(); g.arc(cx,by-h-s*0.85,s*0.18,0,7); g.fill(); g.stroke();
    g.restore();
  }
  function roofBell(g,cx,by,s,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle=lg(g,cx-s*0.8,0,cx+s*0.8,0,[[0,'#d9c9ab'],[1,'#a8916f']]);
    g.beginPath(); g.moveTo(cx-s*0.8,by); g.lineTo(cx-s*0.8,by-s*0.9); g.quadraticCurveTo(cx,by-s*2.0,cx+s*0.8,by-s*0.9); g.lineTo(cx+s*0.8,by); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#3a2a18'; g.beginPath(); g.arc(cx,by-s*0.75,s*0.4,Math.PI,0); g.closePath(); g.fill();
    g.fillStyle=col; g.beginPath(); g.arc(cx,by-s*0.62,s*0.22,0,7); g.fill(); g.stroke();
    g.restore();
  }
  function roofVent(g,cx,by,s,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle='#8d949a'; g.beginPath(); g.rect(cx-s*0.14,by-s*0.9,s*0.28,s*0.9); g.fill(); g.stroke();
    g.fillStyle=lg(g,cx-s*0.55,by-s*1.6,cx+s*0.55,by-s*0.9,[[0,'#e8eef2'],[1,'#9aa6ad']]);
    g.beginPath(); g.arc(cx,by-s*1.05,s*0.55,0,7); g.fill(); g.stroke();
    g.strokeStyle=col; g.lineWidth=Math.max(2,s*0.22);
    for(var i=0;i<3;i++){ var a=i*2.09; g.beginPath(); g.moveTo(cx,by-s*1.05); g.lineTo(cx+Math.cos(a)*s*0.5,by-s*1.05+Math.sin(a)*s*0.5); g.stroke(); }
    g.restore();
  }
  function roofFinial(g,cx,by,s,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle='#8a7a66'; g.beginPath(); g.rect(cx-s*0.1,by-s*1.5,s*0.2,s*1.5); g.fill(); g.stroke();
    g.fillStyle='#d8b64a'; g.beginPath(); g.arc(cx,by-s*1.6,s*0.26,0,7); g.fill(); g.stroke();
    g.fillStyle=col; g.beginPath(); g.moveTo(cx+s*0.1,by-s*1.85); g.lineTo(cx+s*0.95,by-s*1.7); g.lineTo(cx+s*0.1,by-s*1.5); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }
  function roofChimney(g,cx,by,s,col){
    var w=s*0.95,h=s*1.7;
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle=lg(g,cx-w/2,0,cx+w/2,0,[[0,'#a8523a'],[.5,'#c4694a'],[1,'#8a3f2c']]);
    g.beginPath(); g.rect(cx-w/2,by-h,w,h); g.fill(); g.stroke();
    g.strokeStyle='rgba(70,40,25,.45)'; g.lineWidth=1.3;
    for(var i=1;i<4;i++){ g.beginPath(); g.moveTo(cx-w/2,by-h+i*h/4); g.lineTo(cx+w/2,by-h+i*h/4); g.stroke(); }
    g.strokeStyle=INK; g.lineWidth=2;
    g.fillStyle=col; g.beginPath(); g.rect(cx-w*0.6,by-h*0.62,w*1.2,h*0.2); g.fill(); g.stroke();
    g.fillStyle='#5d4a3a'; g.beginPath(); g.rect(cx-w*0.62,by-h-4,w*1.24,5); g.fill(); g.stroke();
    g.restore();
  }
  var ROOF={cupola:roofCupola, bell:roofBell, vent:roofVent, finial:roofFinial, chimney:roofChimney};
  var BACK={stack:backStack, silo:backSilo, pipe:backPipe, tank:backTank, vane:backVane, tower:backTower, dome:backDome, crate:backCrate};

  /* ---------- تفصيلات قدام المبنى ---------- */
  function frontCrates(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    for(var i=0;i<2;i++){ var w=fw*0.16, x=cx-w-i*w*1.05, y=gy-i*w*0.85;
      g.fillStyle='#c9935a'; rr(g,x,y-w,w,w,2.5); g.fill(); g.stroke();
      g.strokeStyle='rgba(70,45,20,.5)'; g.beginPath(); g.moveTo(x,y-w*0.5); g.lineTo(x+w,y-w*0.5); g.stroke();
      g.strokeStyle=INK;
      g.fillStyle=col; g.beginPath(); g.arc(x+w*0.3,y-w*1.02,w*0.16,0,7); g.fill(); g.stroke();
      g.beginPath(); g.arc(x+w*0.66,y-w*1.06,w*0.15,0,7); g.fill(); g.stroke();
    }
    g.restore();
  }
  function frontCrateBox(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    var w=fw*0.20, x=cx-w, y=gy-w*0.9;
    g.fillStyle='#b9854e'; rr(g,x,y,w,w*0.9,3); g.fill(); g.stroke();
    g.fillStyle='#d8ab74'; rr(g,x+3,y+3,w-6,w*0.32,2); g.fill(); g.stroke();
    g.fillStyle=col; rr(g,x+w*0.28,y+w*0.45,w*0.44,w*0.34,3); g.fill(); g.stroke();
    g.restore();
  }
  function frontBarrels(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    for(var i=0;i<2;i++){ var w=fw*0.15, x=cx-w-i*w*0.9, y=gy-i*w*0.2;
      g.fillStyle=lg(g,x,0,x+w,0,[[0,'#8a5a2a'],[.45,'#c08a4a'],[1,'#7d4f24']]);
      g.beginPath(); g.moveTo(x,y-w*1.25); g.lineTo(x+w,y-w*1.25); g.lineTo(x+w*1.12,y); g.lineTo(x-w*0.12,y); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle='#5a3a1a'; g.beginPath(); g.moveTo(x-w*0.03,y-w*0.85); g.lineTo(x+w*1.05,y-w*0.85); g.moveTo(x-w*0.06,y-w*0.4); g.lineTo(x+w*1.08,y-w*0.4); g.stroke();
      g.strokeStyle=INK; g.fillStyle=col; g.beginPath(); g.ellipse(x+w*0.5,y-w*1.25,w*0.5,w*0.14,0,0,7); g.fill(); g.stroke();
    }
    g.restore();
  }
  function frontSacks(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    for(var i=0;i<2;i++){ var w=fw*0.17, x=cx-w-i*w*0.85, y=gy-i*w*0.12;
      g.fillStyle=lg(g,x,0,x+w,0,[[0,'#c7b189'],[.5,'#e6d5ac'],[1,'#b9a179']]);
      g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x-w*0.1,y-w*1.3,x+w*0.5,y-w*1.42);
      g.quadraticCurveTo(x+w*1.1,y-w*1.3,x+w,y); g.closePath(); g.fill(); g.stroke();
      g.fillStyle=col; g.beginPath(); g.ellipse(x+w*0.5,y-w*1.42,w*0.3,w*0.16,0,0,7); g.fill(); g.stroke();
    }
    g.restore();
  }
  function frontJars(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=1.8;
    var w=fw*0.105;
    for(var i=0;i<3;i++){ var x=cx-w*2.2+i*w*1.15;
      g.fillStyle=col; rr(g,x,gy-w*1.9,w,w*1.9,3); g.fill(); g.stroke();
      g.fillStyle='rgba(255,255,255,.35)'; rr(g,x+w*0.15,gy-w*1.6,w*0.25,w*1.1,2); g.fill();
      g.fillStyle='#f4e6c4'; rr(g,x-w*0.05,gy-w*2.35,w*1.1,w*0.5,2); g.fill(); g.stroke();
    }
    g.restore();
  }
  function frontChurn(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    for(var i=0;i<2;i++){ var w=fw*0.14, x=cx-w-i*w*0.85;
      g.fillStyle=lg(g,x,0,x+w,0,[[0,'#a9b8c2'],[.45,'#e3ebef'],[1,'#93a3ad']]);
      g.beginPath(); g.moveTo(x,gy); g.lineTo(x+w*0.12,gy-w*2.1); g.lineTo(x+w*0.88,gy-w*2.1); g.lineTo(x+w,gy); g.closePath(); g.fill(); g.stroke();
      g.fillStyle=col; rr(g,x+w*0.1,gy-w*1.7,w*0.8,w*0.42,2); g.fill(); g.stroke();
      g.fillStyle='#b9c6cd'; g.beginPath(); g.ellipse(x+w*0.5,gy-w*2.1,w*0.38,w*0.13,0,0,7); g.fill(); g.stroke();
    }
    g.restore();
  }
  function frontCane(g,cx,gy,fw,col){
    g.save(); g.lineWidth=6; g.lineCap='round';
    for(var i=0;i<3;i++){
      var x=cx-fw*0.10+i*fw*0.05;
      g.strokeStyle=col; g.beginPath(); g.moveTo(x,gy); g.lineTo(x+fw*0.03,gy-fw*0.36); g.stroke();
      g.strokeStyle=INK; g.lineWidth=1.6; g.beginPath(); g.moveTo(x,gy); g.lineTo(x+fw*0.03,gy-fw*0.36); g.stroke();
      g.lineWidth=6;
    }
    g.restore();
  }
  function frontFlowers(g,cx,gy,fw,col){
    g.save(); g.strokeStyle=INK; g.lineWidth=2;
    var w=fw*0.24, x=cx-w, y=gy-w*0.55;
    g.fillStyle='#b9854e'; rr(g,x,y,w,w*0.55,3); g.fill(); g.stroke();
    for(var i=0;i<3;i++){
      g.strokeStyle='#3f7a24'; g.lineWidth=2; g.beginPath(); g.moveTo(x+w*0.2+i*w*0.3,y); g.lineTo(x+w*0.2+i*w*0.3,y-w*0.42); g.stroke();
      g.fillStyle=col; g.beginPath(); g.arc(x+w*0.2+i*w*0.3,y-w*0.5,w*0.16,0,7); g.fill(); g.strokeStyle=INK; g.lineWidth=1.6; g.stroke();
      g.fillStyle='#ffe27a'; g.beginPath(); g.arc(x+w*0.2+i*w*0.3,y-w*0.5,w*0.06,0,7); g.fill();
    }
    g.restore();
  }
  var FRONT={crates:frontCrates, crateBox:frontCrateBox, barrels:frontBarrels, sacks:frontSacks, jars:frontJars, churn:frontChurn, cane:frontCane, flowers:frontFlowers};

  /* ---------- رسومات المنتج على اللوحة ---------- */
  var GLYPH={
    gjuice:function(g){ /* كوب عصير عنب */
      poly(g,[[-7,-9],[7,-9],[5,9],[-5,9]],lg(g,0,-9,0,9,[[0,'#bfe86a'],[1,'#5f9a2a']]),INK,1.1);
      ell(g,0,-9,7,2.4,'#e8f7c0',INK,1);
      ell(g,9,-8,3.2,3.2,'#7a4bb5',INK,1); ell(g,12.5,-5.5,3.2,3.2,'#8f5fc9',INK,1); ell(g,10.5,-11,3,3,'#6b3fa8',INK,1);
      g.strokeStyle='#3f7a24'; g.lineWidth=1.4; g.beginPath(); g.moveTo(9.5,-12); g.lineTo(11,-15); g.stroke();
    },
    mocha:function(g){ /* فنجان قهوة */
      poly(g,[[-8,-4],[8,-4],[6.5,8],[-6.5,8]],'#f6f1e6',INK,1.1);
      ell(g,0,-4,8,2.8,'#5a3418',INK,1);
      g.strokeStyle=INK; g.lineWidth=2; g.beginPath(); g.arc(9.5,1.5,3.4,-1.2,1.2); g.stroke();
      ell(g,0,9,8,1.8,'#e2d8c4',INK,1);
      g.strokeStyle='#c8bda8'; g.lineWidth=1.4;
      g.beginPath(); g.moveTo(-3,-9); g.quadraticCurveTo(-1,-12,-3,-15); g.stroke();
      g.beginPath(); g.moveTo(2,-9); g.quadraticCurveTo(4,-12,2,-15); g.stroke();
    },
    sugar:function(g){ /* سكر */
      poly(g,[[-8,-2],[2,-6],[2,6],[-8,10]],'#fbf8ee',INK,1.1);
      poly(g,[[2,-6],[10,-2],[10,10],[2,6]],lg(g,2,0,10,0,[[0,'#fff'],[1,'#d8d2c0']]),INK,1.1);
      poly(g,[[-8,-2],[0,-6],[10,-2],[2,2]],'#ffffff',INK,1.1);
      g.strokeStyle='#5f9a2a'; g.lineWidth=2.6; g.beginPath(); g.moveTo(-6,8); g.lineTo(6,-12); g.stroke();
      g.strokeStyle=INK; g.lineWidth=1.1; g.beginPath(); g.moveTo(-6,8); g.lineTo(6,-12); g.stroke();
    },
    pmush:function(g){ /* فطر مغلف */
      ell(g,0,-4,9,7,'#c0452e',INK,1.1);
      poly(g,[[-4,-1],[4,-1],[5,7],[-5,7]],'#f6efdc',INK,1.1);
      ell(g,-4,-6,2.2,1.8,'#fbf3e0'); ell(g,3,-7,2,1.6,'#fbf3e0'); ell(g,0,-9,1.8,1.4,'#fbf3e0');
      g.strokeStyle='#8a5a2a'; g.lineWidth=1.6; g.beginPath(); g.moveTo(-9,9); g.lineTo(9,9); g.stroke();
      g.fillStyle='#c9935a'; rr(g,-9,9,18,4,1.5); g.fill(); g.strokeStyle=INK; g.lineWidth=1.1; g.stroke();
    },
    teamade:function(g){ /* براد شاي */
      ell(g,0,1,8.5,7.5,lg(g,-8,0,8,0,[[0,'#f0c060'],[.5,'#c68a1e'],[1,'#a06a10']]),INK,1.1);
      ell(g,0,-6,8,2.6,'#e8dcc0',INK,1);
      ell(g,0,-8.5,2.6,1.8,'#b07a12',INK,1);
      g.strokeStyle=INK; g.lineWidth=2.2; g.beginPath(); g.moveTo(8,2); g.quadraticCurveTo(14,2,13,-4); g.stroke();
      g.beginPath(); g.moveTo(-8.5,0); g.quadraticCurveTo(-14,-1,-13,4); g.stroke();
      ell(g,0,1,5,4,'rgba(255,255,255,.25)');
    },
    dtoil:function(g){ /* زيت */
      poly(g,[[-3,-12],[3,-12],[3,-6],[6,6],[6,9],[-6,9],[-6,6],[-3,-6]],lg(g,-6,0,6,0,[[0,'#f2c74a'],[.5,'#d9a01a'],[1,'#a87a08']]),INK,1.1);
      g.fillStyle='#8a5a2a'; rr(g,-3.4,-14,6.8,3.2,1.2); g.fill(); g.strokeStyle=INK; g.lineWidth=1.1; g.stroke();
      g.fillStyle='#f6efdc'; rr(g,-5,2,10,4.6,1.2); g.fill(); g.stroke();
      ell(g,0,-2.5,2.6,2.2,'#6b3f1c',INK,.9);
    },
    perfume:function(g){ /* عطر */
      rr(g,-6.5,-2,13,11,3,lg(g,-6,0,6,0,[[0,'#c9a6e8'],[.5,'#a97ad6'],[1,'#7d4fb0']]),INK,1.1);
      rr(g,-2.4,-6,4.8,4,1.2,'#e8dcc0',INK,1);
      rr(g,-3.4,-9.5,6.8,3.6,1.4,'#d8b64a',INK,1);
      g.strokeStyle=INK; g.lineWidth=1.4; g.beginPath(); g.moveTo(3.4,-9); g.lineTo(7,-11); g.stroke();
      ell(g,-2,2,1.4,3,'rgba(255,255,255,.55)');
      g.fillStyle='#fff8e0'; g.beginPath(); g.moveTo(7,-2); g.lineTo(8.4,0); g.lineTo(9.8,-2); g.lineTo(8.4,-4); g.closePath(); g.fill();
    },
    melonmilk:function(g){ /* لبن بالبطيخ */
      poly(g,[[-5,-11],[5,-11],[6,8],[-6,8]],lg(g,-6,0,6,0,[[0,'#dfe6ea'],[.5,'#fff'],[1,'#b9c4cc']]),INK,1.1);
      ell(g,0,-11,5,1.9,'#eef2f5',INK,1);
      rr(g,-5.2,-4,10.4,5.6,1.4,'#4f8ec4',INK,1);
      g.save(); g.translate(8.5,3.5); g.rotate(.5);
      g.beginPath(); g.arc(0,0,5.6,Math.PI,0); g.closePath(); g.fillStyle='#3f8a3a'; g.fill(); g.strokeStyle=INK; g.lineWidth=1.1; g.stroke();
      g.beginPath(); g.arc(0,0,4.2,Math.PI,0); g.closePath(); g.fillStyle='#e8637a'; g.fill();
      g.restore();
    },
    ketchup:function(g){ /* كتشب */
      poly(g,[[-2.6,-9],[2.6,-9],[2.6,-5],[5.5,7],[5.5,9],[-5.5,9],[-5.5,7],[-2.6,-5]],lg(g,-6,0,6,0,[[0,'#e04a3a'],[.5,'#b52a1a'],[1,'#8a1a10']]),INK,1.1);
      g.fillStyle='#f2f2ec'; rr(g,-2.8,-12.5,5.6,3.4,1.2); g.fill(); g.strokeStyle=INK; g.lineWidth=1.1; g.stroke();
      g.fillStyle='#f6efdc'; rr(g,-4.6,1,9.2,4.6,1.2); g.fill(); g.stroke();
      ell(g,0,3.3,2,1.4,'#c0452e');
    },
    jam:function(g){ /* مربى */
      rr(g,-7,-2,14,11,3,lg(g,-6,0,6,0,[[0,'#e05a44'],[.5,'#c0452e'],[1,'#8a2a1a']]),INK,1.1);
      rr(g,-7.8,-5,15.6,3.4,1.4,'#f4e6c4',INK,1);
      rr(g,-5.6,1,11.2,4.6,1.2,'#fbf6e8',INK,1);
      ell(g,0,3.3,2.4,1.6,'#c0452e');
      g.strokeStyle='#8a2a1a'; g.lineWidth=1.2; g.beginPath(); g.moveTo(-5,6.5); g.lineTo(5,6.5); g.stroke();
    },
    candy:function(g){ /* حلوى ملفوفة */
      poly(g,[[-9,-5],[-4,-2],[-4,2],[-9,5]],'#f4a8cc',INK,1.1);
      poly(g,[[9,-5],[4,-2],[4,2],[9,5]],'#f4a8cc',INK,1.1);
      ell(g,0,0,5.2,5.6,lg(g,-5,0,5,0,[[0,'#f7c4dc'],[.5,'#e87ab0'],[1,'#c9528e']]),INK,1.1);
      g.strokeStyle='#fff'; g.lineWidth=1.6;
      g.beginPath(); g.arc(-1,-1,2.6,2.6,5.2); g.stroke();
    },
    bouquet:function(g){ /* باقة زهور */
      poly(g,[[-6,1],[6,1],[2.5,10],[-2.5,10]],lg(g,0,1,0,10,[[0,'#e6d5ac'],[1,'#b9854e']]),INK,1.1);
      g.strokeStyle='#3f7a24'; g.lineWidth=1.8;
      g.beginPath(); g.moveTo(-2,-4); g.lineTo(0,2); g.moveTo(2,-5); g.lineTo(1,2); g.moveTo(0,-6); g.lineTo(-1,2); g.stroke();
      var cols=['#e8637a','#f2c74a','#f6f1e6'];
      for(var i=0;i<3;i++){
        var x=-4.5+i*4.5, y=-6-Math.abs(i-1)*1.5;
        for(var j=0;j<5;j++){ var a=j*1.2566; ell(g,x+Math.cos(a)*2.2,y+Math.sin(a)*2.2,1.5,1.5,cols[i]); }
        ell(g,x,y,1.3,1.3,'#ffd23a');
      }
    },
    pizza:function(g){ /* بيتزا */
      poly(g,[[-9,7],[9,7],[0,-9]],lg(g,0,-9,0,7,[[0,'#f2c74a'],[1,'#d9a01a']]),INK,1.1);
      poly(g,[[-8,7],[8,7],[7.2,9.6],[-7.2,9.6]],'#c9853a',INK,1.1);
      var pos=[[-4,5.2],[0,4],[4,5.2],[-2,1.4],[2,1.4],[0,-2.4]];
      for(var i=0;i<pos.length;i++) ell(g,pos[i][0],pos[i][1],1.5,1.5,'#c0452e',INK,.7);
    }
  };

  function drawGlyph(g,id,cx,cy,s){
    var f=GLYPH[id]; if(!f) return false;
    try{ g.save(); g.translate(cx,cy); g.scale(s,s); g.lineJoin='round'; f(g); g.restore(); return true; }
    catch(e){ try{g.restore();}catch(e2){} return false; }
  }

  /* ---------- اللوحة ---------- */
  function signBox(M,k,dx,dy,dh){
    var fx0=dx+M.fx0*k, fx1=dx+M.fx1*k, fw=Math.max(40,fx1-fx0);
    var gy=dy+M.ground*k;
    var bodyW=Math.max(M.bodyW, M.fx1-M.fx0)*k;
    var pick=Math.round(M.ground-M.h*0.58);
    if(pick<0||pick>=M.h||M.x0[pick]<0) pick=Math.round(M.ground-M.h*0.42);
    if(pick<0||pick>=M.h||M.x0[pick]<0) pick=Math.round(M.ground-M.h*0.30);
    var span=((M.x1[pick]-M.x0[pick])*k)||fw;
    var w=Math.min(bodyW*0.55, span*0.90, 210);
    if(w<44) w=Math.min(bodyW*0.55, Math.max(44,fw*0.5));
    var h=w*0.42;
    var rowCy=dy+pick*k;
    var cx=dx+((M.x0[pick]>=0?(M.x0[pick]+M.x1[pick])/2:M.w/2))*k;
    var top=rowCy-h*0.5;
    if(top<dy+dh*0.05) top=dy+dh*0.05;
    if(top+h>gy-dh*0.04) top=gy-dh*0.04-h;
    return {x:cx-w/2, y:top, w:w, h:h};
  }

  function drawSign(g,b,id,col){
    var w=b.w,h=b.h,x=b.x,y=b.y;
    g.save();
    /* ظل على الحيطة */
    g.fillStyle='rgba(30,20,8,.22)';
    rr(g,x+w*0.03,y+h*0.10,w,h,w*0.07); g.fill();
    /* سماكة خشب */
    g.fillStyle='#8a6334'; rr(g,x+w*0.012,y+h*0.045,w,h,w*0.07); g.fill();
    /* اللوح */
    g.fillStyle=lg(g,0,y,0,y+h,[[0,'#e7cf9c'],[.55,'#d8b982'],[1,'#bd9455']]);
    g.strokeStyle='#5b3d1c'; g.lineWidth=Math.max(2.2,w*0.024);
    rr(g,x,y,w,h,w*0.07); g.fill(); g.stroke();
    g.save(); rr(g,x,y,w,h,w*0.07); g.clip();
    /* صبغة لون المعمل */
    g.globalAlpha=.22; g.fillStyle=col; g.fillRect(x,y,w,h); g.globalAlpha=1;
    /* شريط اللون */
    var sh=h*0.22;
    g.fillStyle=col; g.fillRect(x,y,w,sh);
    g.fillStyle='rgba(255,255,255,.22)'; g.fillRect(x,y,w,sh*0.30);
    g.fillStyle='rgba(0,0,0,.16)'; g.fillRect(x,y+sh*0.82,w,sh*0.18);
    /* خطوط خشب */
    g.strokeStyle='rgba(120,85,45,.22)'; g.lineWidth=Math.max(1,w*0.008);
    for(var i=1;i<4;i++){ g.beginPath(); g.moveTo(x,y+sh+(h-sh)*i/4); g.lineTo(x+w,y+sh+(h-sh)*i/4); g.stroke(); }
    g.restore();
    g.strokeStyle='rgba(91,61,28,.55)'; g.lineWidth=Math.max(1.2,w*0.012);
    g.beginPath(); g.moveTo(x+w*0.04,y+sh); g.lineTo(x+w*0.96,y+sh); g.stroke();
    /* مسامير */
    g.fillStyle='#8d949a';
    [[0.06,0.10],[0.94,0.10],[0.06,0.90],[0.94,0.90]].forEach(function(p){
      g.beginPath(); g.arc(x+w*p[0],y+h*p[1],Math.max(1.6,w*0.022),0,7); g.fill();
    });
    var gs=Math.min(w*0.60/22, (h-sh)*0.92/22);
    drawGlyph(g,id,x+w*0.5,y+sh+(h-sh)*0.55,gs);
    g.restore();
  }

  function crop(c){
    var g=c.getContext('2d'), d=g.getImageData(0,0,c.width,c.height).data;
    var x0=c.width,y0=c.height,x1=-1,y1=-1;
    for(var y=0;y<c.height;y++){ for(var x=0;x<c.width;x++){ if(d[(y*c.width+x)*4+3]>10){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } } }
    if(x1<0) return c;
    var pad=3; x0=Math.max(0,x0-pad); y0=Math.max(0,y0-pad); x1=Math.min(c.width-1,x1+pad); y1=Math.min(c.height-1,y1+pad);
    var w=x1-x0+1, h=y1-y0+1;
    var o=document.createElement('canvas'); o.width=w; o.height=h;
    o.getContext('2d').drawImage(c,x0,y0,w,h,0,0,w,h);
    return o;
  }

  var WW=420, WH=520;
  function compose(baseKey,m){
    var im=IMGS[baseKey], M=maskOf(baseKey);
    if(!im||!M) return null;
    var k=Math.min(1.25, 300/M.w, 430/M.h);
    var dw=M.w*k, dh=M.h*k, dx=(WW-dw)/2, dy=WH-4-dh;
    var gy=dy+M.ground*k, fx0=dx+M.fx0*k, fx1=dx+M.fx1*k, fw=Math.max(40,fx1-fx0);
    var c=document.createElement('canvas'); c.width=WW; c.height=WH;
    var g=c.getContext('2d'); g.lineJoin='round'; g.lineCap='round';
    var bf=BACK[m.back];
    if(bf){ var bwd=dw*0.16; var bx=(m.backSide==='l')?(dx+dw*0.02-bwd*0.55):(dx+dw*0.98+bwd*0.55); bf(g,bx,gy,dh,m.col); }
    g.drawImage(im,dx,dy,dw,dh);
    if(m.roof && ROOF[m.roof]){
      var cxi=Math.round((M.fx0+M.fx1)/2);
      var ty=M.topY[cxi]; if(ty<0) ty=0;
      ROOF[m.roof](g, dx+cxi*k, dy+ty*k+3, dh*0.055, m.col);
    }
    var box=signBox(M,k,dx,dy,dh);
    drawSign(g,box,m.g,m.col);
    var ff=FRONT[m.front];
    if(ff) ff(g,fx1-fw*0.03,gy,fw,m.col);
    return crop(c);
  }

  var applied=false;
  function apply(){
    if(applied) return 'done';
    try{
      if(typeof BUILDS==='undefined') return 'nobuilds';
      var ids=Object.keys(MAP), ready=true;
      ids.forEach(function(id){ if(!maskOf(MAP[id].base)) ready=false; });
      if(!ready) return 'wait';
      ids.forEach(function(id){
        var m=MAP[id], cv=compose(m.base,m);
        if(!cv) return;
        var key='bz_'+id;
        try{
          Object.defineProperty(cv,'naturalWidth',{value:cv.width,configurable:true});
          Object.defineProperty(cv,'naturalHeight',{value:cv.height,configurable:true});
        }catch(e){}
        IMGS[key]=cv;
        BUILDS.filter(function(x){return x.id===id;}).forEach(function(d){ d.img=key; d.imgkey=key; });
      });
      applied=true; return 'applied';
    }catch(e){ return 'err:'+(e&&e.message); }
  }
  window.__mzArt41Apply=apply;
  window.__mzArt41MAP=MAP;
  window.__mzArt41Sheet=function(keys,px){
    var o=document.getElementById('sheet41'); if(o) o.remove();
    var d=document.createElement('div'); d.id='sheet41';
    d.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#9ec96f;display:flex;flex-wrap:wrap;gap:4px;padding:4px;direction:ltr';
    (keys||Object.keys(MAP)).forEach(function(id){
      var src=IMGS['bz_'+id];
      var cv=document.createElement('canvas'); cv.width=src?src.width:360; cv.height=src?src.height:460;
      cv.style.cssText='width:'+(px||150)+'px;height:auto;border:1px solid #333;background:#9ec96f';
      if(src) cv.getContext('2d').drawImage(src,0,0);
      d.appendChild(cv);
    });
    document.body.appendChild(d); return 'ok';
  };
  var tries=0;
  var iv=setInterval(function(){ tries++; var r=apply(); if(r==='applied'||tries>60) clearInterval(iv); },250);
  setTimeout(apply,1200);
  return 'stage41';
})();

/* ===== stage42: واجهة كلاسيك — خشب وجلد مطبوع ===== */
;(function(){
  if(window.__mzUi42) return 'already';
  window.__mzUi42=1;
  var CSS="/* ===== stage42: \u0643\u0644\u0627\u0633\u064a\u0643 \u2014 \u062c\u0644\u062f \u062e\u0634\u0628 \u0648\u0644\u0648\u062d\u0627\u062a \u0645\u0637\u0628\u0648\u0639\u0629 \u0639\u0644\u0649 \u0648\u0627\u062c\u0647\u0629 \u0627\u0644\u0644\u0639\u0628\u0629 ===== */\n#hud .bar{\n  background:linear-gradient(#8b5a26,#5a3312)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 rgba(255,226,166,.45), inset 0 -2px 0 rgba(30,14,2,.5), 0 4px 8px rgba(0,0,0,.35)!important;\n  color:#ffe98a!important;\n  text-shadow:0 1px 0 #3a1e04, 0 2px 0 rgba(0,0,0,.35)!important;\n  letter-spacing:.3px;\n}\n#hud .bar svg{filter:drop-shadow(0 1px 0 rgba(0,0,0,.4))}\n#xpbar{\n  background:linear-gradient(#3a2008,#241204)!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 4px rgba(0,0,0,.55)!important;\n  border:2px solid #3a2008!important;\n  color:#ffe9a8!important;text-shadow:0 1px 0 #241204!important;\n}\n#xpfill{\n  background:linear-gradient(#c8f36a,#7dc32a 55%,#4e9a12)!important;\n  box-shadow:inset 0 2px 0 rgba(255,255,255,.5), inset 0 -2px 0 rgba(40,90,10,.5)!important;\n  border-radius:6px!important;\n}\n#lvl svg{filter:drop-shadow(0 0 2px #3a2008) drop-shadow(0 2px 0 rgba(0,0,0,.45))!important}\n#lvl b{color:#5a2c00!important;text-shadow:0 1px 0 #ffe9a8!important;font-size:15px!important}\n#hud .plank{\n  background:\n    repeating-linear-gradient(92deg, rgba(96,56,20,.18) 0 2px, transparent 2px 9px),\n    linear-gradient(#e9cf95,#cfa963 60%,#b98f4c)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 rgba(255,248,214,.75), inset 0 -2px 0 rgba(110,70,26,.4), 0 3px 7px rgba(0,0,0,.3)!important;\n  color:#4a2a08!important;text-shadow:0 1px 0 rgba(255,248,214,.8)!important;\n}\n#bottom{\n  background:\n    repeating-linear-gradient(90deg, rgba(60,34,10,.22) 0 3px, transparent 3px 13px),\n    linear-gradient(#a8702f,#6d3f16 60%,#54300f)!important;\n  box-shadow:0 -2px 0 #3a2008, 0 -6px 14px rgba(0,0,0,.35), inset 0 3px 0 rgba(255,220,160,.35)!important;\n}\n#nbrwrap,#tools{\n  background:\n    repeating-linear-gradient(90deg, rgba(70,40,12,.2) 0 2px, transparent 2px 10px),\n    linear-gradient(#c08b4a,#8d5a24)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 rgba(255,232,180,.5), inset 0 -3px 0 rgba(40,20,4,.4), 0 3px 8px rgba(0,0,0,.4)!important;\n}\n#nbrwrap:before{\n  background:linear-gradient(#8b5a26,#5a3312)!important;\n  border:2px solid #3a2008!important;border-bottom:0!important;\n  box-shadow:0 0 0 2px #2b1705!important;color:#ffe9a8!important;text-shadow:0 1px 0 #3a1e04!important;\n}\n.tb{\n  background:linear-gradient(#fdf3d2,#e4c88b 65%,#c9a45f)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 1px #2b1705, inset 0 2px 0 #fffdf0, inset 0 -3px 0 rgba(120,78,30,.45), 0 2px 0 #4a2a08!important;\n  border-radius:7px!important;\n}\n.tb.sel{\n  background:linear-gradient(#fff6c8,#ffd45c 60%,#e8a41c)!important;\n  box-shadow:0 0 0 2px #3a2008, 0 0 10px rgba(255,214,90,.85), inset 0 2px 0 #fffdf0!important;\n}\n.tb:active{transform:translateY(1px)}\n.zb{\n  background:linear-gradient(#c08b4a,#8d5a24)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 rgba(255,232,180,.5), 0 2px 0 #3a1e04!important;\n}\n.bub{\n  background:radial-gradient(circle at 35% 30%,#fffdf2,#f2e3bd 62%,#d3bb84)!important;\n  border:3px solid #3a2008!important;\n  box-shadow:0 0 0 2px #8d5a24, 0 3px 8px rgba(0,0,0,.4)!important;\n}\n.bub em{background:#c8331c!important;border:2px solid #fff6d8!important;box-shadow:0 1px 0 rgba(0,0,0,.3)!important}\n#harvestall{\n  background:linear-gradient(#f0b13a,#c97a10)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 rgba(255,240,190,.8), 0 3px 0 #6b3f10!important;\n  color:#4a2a08!important;text-shadow:0 1px 0 rgba(255,240,190,.9)!important;\n}\n#hand{\n  background:linear-gradient(#fdf3d2,#e4c88b)!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #2b1705, inset 0 2px 0 #fffdf0, 0 3px 0 #6b3f10!important;\n  color:#4a2a08!important;\n}\n#stick{\n  background:radial-gradient(circle at 50% 42%,rgba(255,244,208,.35),rgba(58,32,8,.35))!important;\n  border:2px solid #3a2008!important;\n  box-shadow:0 0 0 2px #8d5a24, inset 0 0 12px rgba(58,32,8,.5)!important;\n}\n/* \u062f\u0641\u0621 \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0645\u0644\u0639\u0628 */\n#app:after{\n  content:\"\";position:absolute;inset:0;pointer-events:none;z-index:2;\n  background:radial-gradient(ellipse at 50% 22%, rgba(255,238,170,.20), rgba(255,214,120,.08) 42%, rgba(60,30,0,0) 62%),\n             radial-gradient(ellipse at 50% 100%, rgba(40,20,0,.18), rgba(0,0,0,0) 55%);\n  mix-blend-mode:soft-light;\n}\n";
  function put(){
    if(document.getElementById('mz42')) return 'ok';
    var s=document.createElement('style'); s.id='mz42'; s.textContent=CSS;
    document.head.appendChild(s); return 'ok';
  }
  put(); setTimeout(put,800); setTimeout(put,2500);
  window.__mzUi42Put=put;
  return 'stage42';
})();

/* ===== MZ stage47: ground pass 2 — flat grass, dark grid plots, no wooden yards ===== */
(function () {
  if (window.__mzStage47) return;
  window.__mzStage47 = 1;
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R = rng(4711);
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; Object.defineProperty(c, 'naturalWidth', { value: w }); Object.defineProperty(c, 'naturalHeight', { value: h }); return c; }
  var IM = null; try { IM = typeof IMGS !== 'undefined' ? IMGS : null; } catch (e) {}
  if (!IM) return;

  /* ---------- grass: flat saturated green + faint vertical texture ---------- */
  var W = 256, H = 256, gc = mk(W, H), g = gc.getContext('2d');
  g.fillStyle = '#5fbb3d'; g.fillRect(0, 0, W, H);
  var i, ox, oy, x, y;
  // very soft large tone drift (keeps it from looking printed)
  for (i = 0; i < 14; i++) {
    x = R() * W; y = R() * H; var rad = 60 + R() * 90;
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) {
      var gr = g.createRadialGradient(x + ox * W, y + oy * H, 0, x + ox * W, y + oy * H, rad);
      gr.addColorStop(0, R() < 0.5 ? 'rgba(88,180,52,0.20)' : 'rgba(106,199,66,0.20)');
      gr.addColorStop(1, 'rgba(95,187,61,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x + ox * W, y + oy * H, rad, 0, 6.2832); g.fill();
    }
  }
  // faint vertical grass texture
  g.lineWidth = 1;
  for (i = 0; i < 2600; i++) {
    x = R() * W; y = R() * H; var l = 3 + R() * 6, t = R();
    g.strokeStyle = t < 0.45 ? 'rgba(72,158,40,0.30)' : t < 0.85 ? 'rgba(120,206,76,0.28)' : 'rgba(160,225,110,0.22)';
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) {
      g.beginPath(); g.moveTo(x + ox * W, y + oy * H); g.lineTo(x + ox * W + (R() - 0.5) * 1.2, y + oy * H - l); g.stroke();
    }
  }

  /* ---------- tilled plot: dark brown with small-square grid + green rim ---------- */
  var SW = 100, SH = 72, sc = mk(SW, SH), s = sc.getContext('2d');
  function dia(ctx, k) {
    var cx = 50, cy = 36;
    ctx.beginPath();
    ctx.moveTo(cx + (0 - cx) * k, cy + (36 - cy) * k);
    ctx.lineTo(cx + (50 - cx) * k, cy + (0 - cy) * k);
    ctx.lineTo(cx + (100 - cx) * k, cy + (36 - cy) * k);
    ctx.lineTo(cx + (50 - cx) * k, cy + (72 - cy) * k);
    ctx.closePath();
  }
  // bright green rim (outer half stays visible after the fill)
  s.save();
  dia(s, 1.0);
  s.strokeStyle = '#7ad336'; s.lineWidth = 5; s.lineJoin = 'round'; s.stroke();
  s.restore();
  s.save();
  dia(s, 1.0); s.clip();
  var bg = s.createLinearGradient(10, 10, 90, 62);
  bg.addColorStop(0, '#55351b'); bg.addColorStop(0.5, '#442a14'); bg.addColorStop(1, '#33200d');
  s.fillStyle = bg; s.fillRect(0, 0, SW, SH);
  var L = [0, 36], T = [50, 0], Rr = [100, 36], B = [50, 72];
  function lerp(p, q, t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
  var n = 6, k2;
  // small squares: two families of iso lines
  s.strokeStyle = 'rgba(206,170,104,0.34)'; s.lineWidth = 1;
  for (k2 = 1; k2 < n; k2++) {
    var t2 = k2 / n;
    var p1 = lerp(L, B, t2), p2 = lerp(T, Rr, t2);
    s.beginPath(); s.moveTo(p1[0], p1[1]); s.lineTo(p2[0], p2[1]); s.stroke();
    var p3 = lerp(L, T, t2), p4 = lerp(B, Rr, t2);
    s.beginPath(); s.moveTo(p3[0], p3[1]); s.lineTo(p4[0], p4[1]); s.stroke();
  }
  // per-cell tone variation + crumbs
  for (i = 0; i < 90; i++) {
    var px = R() * SW, py = R() * SH;
    s.fillStyle = R() < 0.5 ? 'rgba(255,214,160,0.10)' : 'rgba(20,8,0,0.16)';
    s.beginPath(); s.ellipse(px, py, 1 + R() * 2.2, 0.8 + R() * 1.2, R() * 3, 0, 6.2832); s.fill();
  }
  s.restore();
  // thin light border on the plot itself
  s.save(); dia(s, 0.965);
  s.strokeStyle = 'rgba(214,182,120,0.55)'; s.lineWidth = 1.2; s.stroke();
  s.restore();

  IM.grass = gc; IM.soil = sc;
  try { gpat = null; } catch (e) {}

  /* ---------- yards: no wooden decks; keep only the placement preview ---------- */
  var orig = window.drawYards;
  window.drawYards = function () {
    try {
      try { if (typeof yardMigrate === 'function') yardMigrate(); } catch (e0) {}
      /* draw each open plot at full cell size so neighbouring plots touch */
      try {
        var SP2 = __hf.S(), i2;
        for (i2 = 0; i2 < SP2.plots.length; i2++) {
          if (!SP2.plots[i2].open) continue;
          var tp = plotXY(i2);
          var pA = iso(tp[0], tp[1]), pB = iso(tp[0] + 1, tp[1]), pC = iso(tp[0] + 1, tp[1] + 1), pD = iso(tp[0], tp[1] + 1);
          var mnX = Math.min(pA[0], pB[0], pC[0], pD[0]), mxX = Math.max(pA[0], pB[0], pC[0], pD[0]);
          var mnY = Math.min(pA[1], pB[1], pC[1], pD[1]), mxY = Math.max(pA[1], pB[1], pC[1], pD[1]);
          ctx.drawImage(sc, mnX, mnY, mxX - mnX, mxY - mnY);
        }
      } catch (e3) {}
      if (placing && pend && (placing.kind === 'house' || placing.recipes)) {
        var yr = newBuildYard(pend.x, pend.y);
        if (yr) diamond(yr, rectFree(yr) ? '#a8ff6a' : '#ff6a5a', .4, '#fff');
      }
    } catch (e) { if (orig) { try { orig(); } catch (e2) {} } }
  };
  window.__mzStage47Info = { grass: [gc.naturalWidth, gc.naturalHeight], soil: [sc.naturalWidth, sc.naturalHeight] };
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok47';
})();

/* stage48: bamboo animal pens (poles + X-braces, trough, milk cans, straw floor) */
(function () {
  if (window.__mzStage48) return;
  var origPush = window.pushFenceRect, origDiamond = window.diamond;
  if (typeof origPush !== 'function' || typeof origDiamond !== 'function') return;
  var strawCache = {};
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  function cane(g, x1, y1, x2, y2, w, col) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < .5) return;
    var nx = -dy / L, ny = dx / L;
    g.beginPath();
    g.moveTo(x1 + nx * w / 2, y1 + ny * w / 2); g.lineTo(x2 + nx * w / 2, y2 + ny * w / 2);
    g.lineTo(x2 - nx * w / 2, y2 - ny * w / 2); g.lineTo(x1 - nx * w / 2, y1 - ny * w / 2); g.closePath();
    g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(96,66,26,.62)'; g.lineWidth = .7; g.stroke();
  }

  function bambooRun(g, a, b, n) {
    var hgt = 16, pts = [], i;
    for (i = 0; i <= n; i++) pts.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
    [.40, .78].forEach(function (lv) {
      for (var k = 0; k < n; k++) {
        var p = pts[k], q = pts[k + 1];
        cane(g, p[0], p[1] - hgt * lv, q[0], q[1] - hgt * lv, 2.6, '#d8b878');
        var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 - hgt * lv;
        g.strokeStyle = 'rgba(120,86,38,.72)'; g.lineWidth = .9;
        g.beginPath(); g.moveTo(mx - 1.1, my - 1.3); g.lineTo(mx + 1.1, my + 1.3); g.stroke();
      }
    });
    pts.forEach(function (p, k) {
      cane(g, p[0], p[1] + .6, p[0], p[1] - hgt - 2, 3.2, '#d3b273');
      g.strokeStyle = 'rgba(120,86,38,.68)'; g.lineWidth = .8;
      for (var r = 1; r <= 2; r++) { var yy = p[1] - hgt * (r / 3) - 1; g.beginPath(); g.moveTo(p[0] - 1.4, yy); g.lineTo(p[0] + 1.4, yy); g.stroke(); }
      g.fillStyle = '#efe0b8'; g.beginPath(); g.ellipse(p[0], p[1] - hgt - 2, 1.7, 1.1, 0, 0, 7); g.fill();
      if (k < n) {
        var q = pts[k + 1];
        g.strokeStyle = 'rgba(96,64,26,.66)'; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(p[0], p[1] - 2); g.lineTo(q[0], q[1] - hgt * .62); g.stroke();
        g.beginPath(); g.moveTo(q[0], q[1] - 2); g.lineTo(p[0], p[1] - hgt * .62); g.stroke();
      }
    });
  }

  function milkCan(g, x, y, s) {
    s = s || 1; g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(0,0,0,.16)'; g.beginPath(); g.ellipse(0, 1, 6.5, 2.8, 0, 0, 7); g.fill();
    var grd = g.createLinearGradient(-6, 0, 6, 0);
    grd.addColorStop(0, '#98a1ab'); grd.addColorStop(.45, '#eef2f6'); grd.addColorStop(1, '#b4bdc6');
    g.beginPath();
    g.moveTo(-5.4, 0); g.lineTo(-5.4, -11); g.quadraticCurveTo(-5.4, -13.6, -2.6, -14.2);
    g.lineTo(-2.6, -17); g.lineTo(2.6, -17); g.lineTo(2.6, -14.2);
    g.quadraticCurveTo(5.4, -13.6, 5.4, -11); g.lineTo(5.4, 0); g.closePath();
    g.fillStyle = grd; g.fill(); g.strokeStyle = '#5c646d'; g.lineWidth = .9; g.stroke();
    g.strokeStyle = 'rgba(92,100,109,.55)'; g.lineWidth = .7;
    g.beginPath(); g.moveTo(-5.2, -4.6); g.lineTo(5.2, -4.6); g.stroke();
    g.beginPath(); g.moveTo(-5.2, -10.2); g.lineTo(5.2, -10.2); g.stroke();
    g.fillStyle = '#8f98a2'; g.beginPath(); g.ellipse(0, -17, 2.6, 1.1, 0, 0, 7); g.fill();
    g.strokeStyle = '#5c646d'; g.lineWidth = .8; g.beginPath(); g.arc(4.6, -15.6, 2.3, -1.1, 1.1); g.stroke();
    g.restore();
  }

  function penFloor(r) {
    var A = iso(r[0], r[1]), B = iso(r[2], r[1]), C = iso(r[2], r[3]), D = iso(r[0], r[3]);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]); ctx.closePath();
    var g = ctx.createLinearGradient(A[0], A[1], C[0], C[1]);
    g.addColorStop(0, '#ead8a6'); g.addColorStop(.55, '#e0ca94'); g.addColorStop(1, '#ceb57b');
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); ctx.clip();
    var key = r.join('_'), pts = strawCache[key];
    if (!pts) {
      var R = rnd(Math.abs(r[0] * 73 + r[1] * 131 + r[2] * 17 + r[3] * 7) + 7);
      pts = [];
      var mnx = Math.min(A[0], B[0], C[0], D[0]), mxx = Math.max(A[0], B[0], C[0], D[0]);
      var mny = Math.min(A[1], B[1], C[1], D[1]), mxy = Math.max(A[1], B[1], C[1], D[1]);
      var i;
      for (i = 0; i < 7; i++) pts.push(['patch', mnx + R() * (mxx - mnx), mny + R() * (mxy - mny), 9 + R() * 15, 4 + R() * 7]);
      for (i = 0; i < 180; i++) {
        var x = mnx + R() * (mxx - mnx), y = mny + R() * (mxy - mny), a = (R() - .5) * .9, l = 2 + R() * 4.5;
        pts.push([x, y, Math.cos(a) * l, Math.sin(a) * l, R() < .34 ? 'rgba(150,112,58,.42)' : 'rgba(255,246,214,.48)']);
      }
      strawCache[key] = pts;
    }
    for (var k = 0; k < pts.length; k++) {
      var p = pts[k];
      if (p[0] === 'patch') { ctx.fillStyle = 'rgba(168,132,74,.15)'; ctx.beginPath(); ctx.ellipse(p[1], p[2], p[3], p[4], 0, 0, 7); ctx.fill(); }
      else { ctx.strokeStyle = p[4]; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + p[2], p[1] + p[3]); ctx.stroke(); }
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(112,84,38,.28)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }

  window.diamond = function (r, fill, al, stroke) {
    if (fill === '#e2d1a0') {
      ctx.save(); if (al != null) ctx.globalAlpha = al;
      penFloor(r);
      ctx.restore(); return;
    }
    return origDiamond(r, fill, al, stroke);
  };

  window.pushFenceRect = function (L, x0, y0, x1, y1, post, rail, hgt) {
    if (post !== '#a8733a') return origPush(L, x0, y0, x1, y1, post, rail, hgt);
    var T = iso(x0, y0), R = iso(x1, y0), B = iso(x1, y1), Lp = iso(x0, y1);
    var nx = Math.max(1, Math.round((x1 - x0) * 1.6)), ny = Math.max(1, Math.round((y1 - y0) * 1.6));
    L.push([x0 + y0 - .3, function () {
      bambooRun(ctx, Lp, T, ny); bambooRun(ctx, T, R, nx);
      try {
        var tp = iso(x1 - .75, y0 + .8), cp = iso(x1 - 1.75, y0 + .55);
        if (typeof trough === 'function') trough(ctx, tp[0], tp[1]);
        milkCan(ctx, cp[0], cp[1], 1);
        milkCan(ctx, cp[0] + 9, cp[1] + 2, .92);
      } catch (e) {}
    }]);
    L.push([x1 + y1 + .3, function () {
      bambooRun(ctx, Lp, B, nx); bambooRun(ctx, B, R, ny);
    }]);
  };

  window.__mzStage48 = 1;
  window.__mzStage48Info = 'bamboo pens + straw floor + trough + milk cans';
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok48';
})();

/* stage49: animals drawn larger relative to the plots (reference proportion) */
(function () {
  if (window.__mzStage49) return;
  var orig = window.imgB;
  if (typeof orig !== 'function') return;
  var BIG = 1.22;
  window.imgB = function (n, cx, by, w) {
    if (typeof n === 'string' && (n === 'cow' || n.indexOf('a_') === 0)) return orig(n, cx, by, w * BIG);
    return orig(n, cx, by, w);
  };
  window.__mzStage49 = 1;
  window.__mzStage49Info = 'animals x' + BIG;
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok49';
})();

/* stage51: big-eyed cartoon animals (cow, chicken, sheep) drawn from scratch */
(function () {
  if (window.__mzStage51) return;
  var S = 4.8;
  var OUT = 'rgba(58,40,22,.85)';

  function lg(g, x0, y0, x1, y1, stops) {
    var gr = g.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    return gr;
  }
  function ell(g, x, y, rx, ry, fill, stroke, lw, rot) {
    g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }
  function rr(g, x, y, w, h, r, fill, stroke, lw) {
    g.beginPath();
    g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }
  function shadow(g, x, y, rx, ry, a) { ell(g, x, y, rx, ry, 'rgba(30,50,15,' + a + ')'); }
  function shade(g, x, y, rx, ry, rot, a) {
    g.save();
    g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7); g.clip();
    var gr = g.createRadialGradient(x - rx * .25, y - ry * .45, Math.min(rx, ry) * .1, x, y + ry * .25, Math.max(rx, ry) * 1.15);
    gr.addColorStop(0, 'rgba(255,255,255,.35)');
    gr.addColorStop(.55, 'rgba(255,255,255,0)');
    gr.addColorStop(1, 'rgba(96,80,52,' + (a || .30) + ')');
    g.fillStyle = gr; g.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    g.restore();
  }
  function eye(g, x, y, rx, ry, px, py, look) {
    ell(g, x, y, rx, ry, '#ffffff', 'rgba(70,50,30,.55)', 0.8);
    ell(g, x + (look || 0), y + (py || 0), rx * 0.55, ry * 0.6, '#241a12');
    ell(g, x + (look || 0) - rx * 0.2, y + (py || 0) - ry * 0.28, rx * 0.22, ry * 0.24, 'rgba(255,255,255,.92)');
    ell(g, x + (look || 0) + rx * 0.22, y + (py || 0) + ry * 0.22, rx * 0.11, ry * 0.12, 'rgba(255,255,255,.55)');
  }

  /* ---------------- cow ---------------- */
  function cowArt(g) {
    shadow(g, 50, 97, 31, 7, .18);
    // back legs
    rr(g, 61, 72, 10, 26, 3.5, '#efeade', OUT, .9);
    rr(g, 73, 74, 10, 24, 3.5, '#e3ddd0', OUT, .9);
    // front legs
    rr(g, 23, 72, 10, 26, 3.5, '#f5f0e5', OUT, .9);
    rr(g, 35, 74, 10, 24, 3.5, '#e8e2d4', OUT, .9);
    // hooves
    [[23, 92], [35, 94], [61, 94], [73, 94]].forEach(function (p, i) {
      rr(g, p[0] + .6, p[1], 8.8, 5.6, 2.2, i % 2 ? '#4a3d33' : '#544639', 'rgba(30,20,12,.9)', .7);
    });
    // body
    ell(g, 52, 60, 33, 21, lg(g, 0, 39, 0, 81, [[0, '#ffffff'], [.6, '#f6f2e8'], [1, '#e2dccc']]), OUT, 1.25);
    g.save(); g.beginPath(); g.ellipse(52, 60, 33, 21, 0, 0, 7); g.clip();
    ell(g, 41, 50, 14, 9.5, '#2b2b2b', null, 0, -.15);
    ell(g, 63, 66, 12, 9, '#2b2b2b', null, 0, .12);
    ell(g, 56, 46, 7, 5, '#2b2b2b', null, 0, -.3);
    ell(g, 78, 52, 6, 8, '#2b2b2b', null, 0, .1);
    g.restore();
    shade(g, 52, 60, 33, 21, 0, .30);
    // udder
    ell(g, 68, 79, 9.5, 6.5, '#f7aebe', 'rgba(150,50,70,.6)', 1);
    ell(g, 64.5, 83, 1.5, 2.4, '#e8879c'); ell(g, 71, 83.5, 1.5, 2.4, '#e8879c');
    // tail
    g.strokeStyle = '#4a3a2a'; g.lineWidth = 1.6; g.beginPath();
    g.moveTo(84, 55); g.quadraticCurveTo(91, 62, 88, 74); g.stroke();
    ell(g, 88, 76, 2.6, 3.6, '#2b2b2b');
    // head
    ell(g, 21, 42, 18.5, 16.5, lg(g, 0, 26, 0, 58, [[0, '#ffffff'], [1, '#eee8da']]), OUT, 1.3);
    // ears
    ell(g, 2.5, 31, 6.5, 4.2, '#ffffff', OUT, 1, -.3);
    ell(g, 3, 31, 3.8, 2.2, '#f7aebe', null, 0, -.3);
    ell(g, 38, 30, 6.5, 4.2, '#ffffff', OUT, 1, .25);
    ell(g, 37.5, 30, 3.8, 2.2, '#f7aebe', null, 0, .25);
    // horns
    g.beginPath(); g.moveTo(11, 27); g.quadraticCurveTo(9, 21, 13.5, 20.5);
    g.quadraticCurveTo(13.5, 24, 15, 26.5); g.closePath();
    g.fillStyle = '#f0e2b8'; g.fill(); g.strokeStyle = OUT; g.lineWidth = .9; g.stroke();
    g.beginPath(); g.moveTo(28, 26); g.quadraticCurveTo(30, 20, 34, 20.5);
    g.quadraticCurveTo(31.5, 23.5, 31.5, 26.5); g.closePath();
    g.fillStyle = '#f0e2b8'; g.fill(); g.stroke();
    // tuft
    g.beginPath(); g.moveTo(17, 27); g.quadraticCurveTo(20, 21, 24, 26);
    g.quadraticCurveTo(21, 24.5, 17, 27); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = OUT; g.lineWidth = .8; g.stroke();
    // muzzle
    ell(g, 10, 52, 12.5, 9.5, '#f8b2c0', 'rgba(150,50,70,.7)', 1.1);
    ell(g, 5.5, 50.5, 1.7, 2.4, '#a53c53', null, 0, -.2);
    ell(g, 13, 51, 1.7, 2.4, '#a53c53', null, 0, .2);
    g.strokeStyle = 'rgba(150,50,70,.55)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(4, 56); g.quadraticCurveTo(10, 59.5, 16, 55.5); g.stroke();
    shade(g, 21, 42, 18.5, 16.5, 0, .26);
    // BIG eyes
    eye(g, 13.5, 37.5, 7, 8.2, 0, .6, .5);
    eye(g, 29, 36.5, 7, 8.2, 0, .6, -.3);
  }

  /* ---------------- chicken ---------------- */
  function chickenArt(g) {
    shadow(g, 50, 130, 22, 5.5, .18);
    // legs
    g.strokeStyle = '#e08a1c'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(45, 104); g.lineTo(44, 127); g.stroke();
    g.beginPath(); g.moveTo(57, 104); g.lineTo(59, 127); g.stroke();
    g.lineWidth = 2;
    [[44, 127], [59, 127]].forEach(function (p) {
      g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] - 5, p[1] + 4); g.stroke();
      g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + 1, p[1] + 5); g.stroke();
      g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + 6, p[1] + 3.5); g.stroke();
    });
    // tail feathers
    [[74, 78, 24, 8, -.85, '#f2eee2'], [78, 84, 26, 9, -.6, '#e6e1d2'], [70, 88, 22, 8, -1.05, '#fbf8ee']].forEach(function (f) {
      ell(g, f[0], f[1], f[2], f[3], f[5], OUT, 1, f[4]);
    });
    // body
    ell(g, 50, 88, 27, 25, lg(g, 0, 63, 0, 113, [[0, '#ffffff'], [.65, '#f7f3e8'], [1, '#e0dac8']]), OUT, 1.25);
    // wing
    ell(g, 58, 90, 15, 13, lg(g, 0, 77, 0, 103, [[0, '#fbf8ee'], [1, '#ddd6c2']]), OUT, 1, -.12);
    g.strokeStyle = 'rgba(150,140,110,.45)'; g.lineWidth = 1;
    for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(50 + i * 4, 84); g.quadraticCurveTo(56 + i * 4, 90, 52 + i * 4, 98); g.stroke(); }
    shade(g, 50, 88, 27, 25, 0, .28);
    // neck
    ell(g, 38, 66, 13, 14, lg(g, 0, 52, 0, 80, [[0, '#ffffff'], [1, '#efe9da']]), OUT, 1.1);
    // head
    ell(g, 33, 44, 16, 15, lg(g, 0, 29, 0, 59, [[0, '#ffffff'], [1, '#f0ead9']]), OUT, 1.25);
    // comb
    [[24, 30], [32, 27], [40, 30]].forEach(function (p) {
      ell(g, p[0], p[1], 5.5, 6.5, '#e53935', 'rgba(140,20,20,.7)', 1);
    });
    // beak
    g.beginPath(); g.moveTo(19, 44); g.lineTo(6, 49); g.lineTo(19, 53); g.closePath();
    g.fillStyle = '#f6a41a'; g.fill(); g.strokeStyle = 'rgba(150,90,10,.8)'; g.lineWidth = 1; g.stroke();
    g.strokeStyle = 'rgba(150,90,10,.55)'; g.beginPath(); g.moveTo(8, 49); g.lineTo(18, 49); g.stroke();
    // wattle
    ell(g, 21, 58, 3.8, 5.6, '#e53935', 'rgba(140,20,20,.7)', .9);
    shade(g, 33, 44, 16, 15, 0, .24);
    // BIG eyes
    eye(g, 28, 41, 7.4, 8.4, 0, .4, -.6);
    eye(g, 42, 42.5, 6.2, 7.4, 0, .4, .4);
  }

  /* ---------------- sheep ---------------- */
  function sheepArt(g) {
    shadow(g, 50, 110, 24, 6, .18);
    // legs
    [[30, 80], [42, 84], [58, 84], [70, 80]].forEach(function (p) {
      rr(g, p[0], p[1], 5.6, 28, 2.6, '#4a4440', 'rgba(20,15,10,.8)', .8);
    });
    // wool body
    var puff = [[-16, -18, 13], [-2, -23, 14], [13, -19, 14], [-7, -7, 15], [11, -6, 14], [24, -10, 11], [-23, -6, 11], [0, -30, 11], [2, 2, 12], [-14, 3, 11], [17, 2, 10]];
    puff.forEach(function (p) { ell(g, 50 + p[0], 74 + p[1], p[2], p[2] * .9, '#cfc7b4', OUT, 1); });
    puff.forEach(function (p) { ell(g, 50 + p[0] - 1, 74 + p[1] - 1.8, p[2] * .88, p[2] * .78, '#fdfbf3'); });
    // wool curl detail
    g.strokeStyle = 'rgba(190,182,162,.5)'; g.lineWidth = .9;
    for (var i = 0; i < 14; i++) {
      var a = i * 1.7, x = 50 + Math.cos(a) * (14 + (i % 4) * 5), y = 62 + Math.sin(a) * (10 + (i % 3) * 4);
      g.beginPath(); g.arc(x, y, 3.2, .4, 2.4); g.stroke();
    }
    ell(g, 50, 84, 27, 11, '#e8e3d4', OUT, 1);
    ell(g, 50, 83, 25, 9, '#fbf8ee');
    shade(g, 50, 70, 34, 26, 0, .34);
    // head
    ell(g, 27, 62, 13, 14, '#4a4440', 'rgba(20,15,10,.85)', 1.2);
    // ears
    ell(g, 13, 55, 7, 4, '#4a4440', 'rgba(20,15,10,.85)', 1, -.35);
    ell(g, 41, 54, 7, 4, '#4a4440', 'rgba(20,15,10,.85)', 1, .3);
    // top tuft
    [[24, 47], [31, 45], [36, 49]].forEach(function (p) { ell(g, p[0], p[1], 5, 4.6, '#fdfbf3', OUT, .9); });
    // muzzle
    ell(g, 25, 72, 9, 6, '#5a534c', 'rgba(20,15,10,.7)', 1);
    ell(g, 21.5, 71, 1.4, 2, '#2a2420'); ell(g, 28.5, 71, 1.4, 2, '#2a2420');
    g.strokeStyle = 'rgba(30,24,20,.6)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(21, 75.5); g.quadraticCurveTo(25, 77.5, 29, 75.5); g.stroke();
    shade(g, 27, 62, 13, 14, 0, .22);
    // BIG eyes
    eye(g, 20, 60, 6.6, 7.6, 0, .5, -.5);
    eye(g, 34, 60, 6.6, 7.6, 0, .5, .5);
  }

  function make(w, h, fn) {
    var cv = document.createElement('canvas');
    cv.width = Math.round(w * S); cv.height = Math.round(h * S);
    var g = cv.getContext('2d');
    g.scale(S, S); g.lineJoin = 'round'; g.lineCap = 'round';
    fn(g);
    var img = new Image();
    img.src = cv.toDataURL('image/png');
    return img;
  }

  var cow = make(100, 102.1, cowArt);
  var chick = make(100, 136.6, chickenArt);
  var sheep = make(100, 113.4, sheepArt);

  cow.onload = function () { IMGS.cow = cow; IMGS.a_cow = cow; };
  chick.onload = function () { IMGS.a_chicken = chick; };
  sheep.onload = function () { IMGS.a_sheep = sheep; IMGS.a_ram = sheep; };
  IMGS.cow = cow; IMGS.a_cow = cow;
  IMGS.a_chicken = chick;
  IMGS.a_sheep = sheep;

  window.__mzStage51 = 1;
  window.__mzStage51Info = 'big-eyed cow/chicken/sheep';
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok51';
})();

/* stage53: classic dark-wood bars with gold frames + drawn tool icons */
(function () {
  if (window.__mzStage53) return;

  /* ---------- 1. bars / plaques / buttons ---------- */
  var css = document.getElementById('mz53css');
  if (!css) { css = document.createElement('style'); css.id = 'mz53css'; document.head.appendChild(css); }
  css.textContent = [
    '#hud{background:linear-gradient(#6b4520,#42270f 55%,#2c1a0a)!important;border:2px solid #e0b45a!important;border-radius:12px!important;',
    'box-shadow:inset 0 0 0 2px rgba(60,32,8,.85),inset 0 2px 0 rgba(255,220,150,.25),0 3px 8px rgba(0,0,0,.45)!important;',
    'padding:2px 6px!important;box-sizing:border-box!important;}',
    '#hud{position:relative;}',
    '#hud:before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:10px;',
    'background:repeating-linear-gradient(90deg,rgba(0,0,0,.10) 0 2px,rgba(255,220,150,.05) 2px 5px,rgba(0,0,0,.07) 5px 9px);}',
    '#coinbar,#goldbar{box-sizing:border-box!important;background:linear-gradient(#2a1708,#140c04)!important;border:2px solid #d8a94a!important;border-radius:9px!important;',
    'box-shadow:inset 0 3px 6px rgba(0,0,0,.85),0 1px 0 rgba(255,225,160,.35)!important;color:#ffe9a8!important;',
    'font-weight:800!important;text-shadow:0 1px 0 #000!important;}',
    '#xpwrap{box-sizing:border-box!important;background:linear-gradient(#241305,#0f0803)!important;border:2px solid #d8a94a!important;border-radius:9px!important;',
    'box-shadow:inset 0 3px 7px rgba(0,0,0,.9),0 1px 0 rgba(255,225,160,.3)!important;overflow:visible!important;}',
    '#xpwrap>*{background:linear-gradient(#ffe06a,#f0a81e 55%,#c07a08)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.5)!important;}',
    '#moregold,#farmname{background:linear-gradient(#7a5227,#4a2c11)!important;border:2px solid #e0b45a!important;border-radius:9px!important;',
    'box-shadow:inset 0 1px 0 rgba(255,225,160,.35),0 2px 4px rgba(0,0,0,.4)!important;color:#ffeec2!important;}',
    '#bottom{box-sizing:border-box!important;background:linear-gradient(#5a3818,#3a2210 60%,#26160a)!important;border-top:3px solid #e0b45a!important;',
    'box-shadow:inset 0 2px 0 rgba(255,220,150,.22),0 -3px 10px rgba(0,0,0,.45)!important;}',
    '#nbrwrap{background:linear-gradient(#5a3818,#3a2210)!important;border:2px solid #d8a94a!important;border-radius:10px!important;}',
    '#tools{box-sizing:border-box!important;background:linear-gradient(#6b4520,#42270f 60%,#2c1a0a)!important;border:2px solid #e0b45a!important;border-radius:12px!important;',
    'box-shadow:inset 0 0 0 2px rgba(60,32,8,.8),0 2px 6px rgba(0,0,0,.45)!important;}',
    '.tb{box-sizing:border-box!important;position:relative!important;background:radial-gradient(circle at 50% 30%,#f8ecc8,#e0c489 60%,#b8934f)!important;border:2px solid #7a4a22!important;',
    'border-radius:8px!important;box-shadow:inset 0 -2px 4px rgba(120,80,30,.45),inset 0 2px 2px rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.45)!important;',
    'overflow:visible!important;}',
    '.tb svg{display:none!important;}',
    '.tb.sel{box-shadow:0 0 0 2px #ffd24a,inset 0 -2px 4px rgba(120,80,30,.45),0 1px 3px rgba(0,0,0,.5)!important;',
    'background:radial-gradient(circle at 50% 30%,#fff6d0,#f0d79a 60%,#caa45f)!important;}',
    '.tb[data-mzicon]{background-image:var(--mzi)!important;background-repeat:no-repeat!important;background-position:center!important;background-size:76% 76%!important;}',
    '.tb em{position:absolute!important;right:-3px!important;bottom:-3px!important;font-style:normal!important;}'
  ].join('');

  /* ---------- 2. drawn tool icons ---------- */
  var OUT = 'rgba(58,34,12,.9)';
  function cv() { var c = document.createElement('canvas'); c.width = 72; c.height = 72; return c; }
  function E(g, x, y, rx, ry, f, s, lw, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); } }
  function R(g, x, y, w, h, r, f, s, lw) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
    if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); }
  }
  function P(g, pts, f, s, lw) {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.closePath(); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); }
  }
  function LG(g, x0, y0, x1, y1, a, b) { var q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; }

  var ICONS = {
    cursor: function (g) {
      P(g, [[26, 12], [26, 44], [34, 36], [40, 52], [48, 48], [42, 33], [54, 31]], '#f7d9a0', OUT, 2.4);
      P(g, [[30, 18], [30, 38], [37, 32]], 'rgba(255,255,255,.45)');
    },
    water: function (g) {
      R(g, 16, 30, 34, 26, 6, LG(g, 16, 30, 50, 56, '#7fd14a', '#3f8a1a'), OUT, 2.4);
      P(g, [[50, 34], [64, 22], [60, 16], [46, 26]], '#9ad85f', OUT, 2.2);
      R(g, 12, 24, 20, 8, 4, '#a7e06a', OUT, 2);
      for (var i = 0; i < 3; i++) E(g, 62 - i * 6, 40 + i * 5, 3.2, 4.2, '#5ec8f0', 'rgba(20,80,120,.7)', 1.4, .4);
      E(g, 33, 44, 9, 6, 'rgba(255,255,255,.25)');
    },
    center: function (g) {
      E(g, 36, 36, 20, 20, 'rgba(255,248,220,.9)', OUT, 2.4);
      E(g, 36, 36, 13, 13, 'rgba(210,170,110,.35)', 'rgba(120,80,30,.6)', 1.6);
      P(g, [[36, 8], [42, 20], [30, 20]], '#c0392b', OUT, 2);
      P(g, [[36, 64], [42, 52], [30, 52]], '#c0392b', OUT, 2);
      P(g, [[8, 36], [20, 30], [20, 42]], '#c0392b', OUT, 2);
      P(g, [[64, 36], [52, 30], [52, 42]], '#c0392b', OUT, 2);
      E(g, 36, 36, 4, 4, '#7a4a22', OUT, 1.6);
    },
    remove: function (g) {
      g.save(); g.translate(36, 36); g.rotate(-.12);
      R(g, -18, -18, 36, 36, 6, LG(g, -18, -18, 18, 18, '#f0e0b8', '#c9a86a'), OUT, 2.4);
      g.strokeStyle = '#c0392b'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-10, -10); g.lineTo(10, 10); g.stroke();
      g.beginPath(); g.moveTo(10, -10); g.lineTo(-10, 10); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-10, -11.5); g.lineTo(9, 8.5); g.stroke();
      g.restore();
    },
    barn: function (g) {
      R(g, 14, 32, 44, 28, 3, LG(g, 14, 32, 58, 60, '#d94b3a', '#9c2318'), OUT, 2.4);
      P(g, [[10, 34], [36, 12], [62, 34]], '#b8352a', OUT, 2.4);
      R(g, 26, 40, 20, 20, 3, '#f6e7c2', OUT, 2);
      g.strokeStyle = 'rgba(120,80,30,.8)'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(26, 50); g.lineTo(46, 50); g.stroke();
      g.beginPath(); g.moveTo(36, 40); g.lineTo(36, 60); g.stroke();
      R(g, 18, 38, 5, 22, 1.5, 'rgba(255,255,255,.25)');
    },
    market: function (g) {
      P(g, [[12, 26], [58, 26], [52, 44], [18, 44]], LG(g, 12, 26, 58, 44, '#e0b45a', '#a8762c'), OUT, 2.4);
      g.strokeStyle = '#8a5a22'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(20, 44); g.lineTo(16, 58); g.stroke();
      g.beginPath(); g.moveTo(50, 44); g.lineTo(54, 58); g.stroke();
      E(g, 24, 58, 6, 6, '#5a3a18', OUT, 2); E(g, 46, 58, 6, 6, '#5a3a18', OUT, 2);
      E(g, 26, 22, 5, 5, '#e04a3a', OUT, 1.6); E(g, 36, 20, 5, 5, '#f0b21e', OUT, 1.6); E(g, 46, 22, 5, 5, '#6bbf3a', OUT, 1.6);
    },
    gift: function (g) {
      R(g, 16, 30, 40, 30, 4, LG(g, 16, 30, 56, 60, '#e04a3a', '#a01f14'), OUT, 2.4);
      R(g, 12, 22, 48, 12, 3, '#ef5a48', OUT, 2.2);
      R(g, 32, 22, 8, 38, 1.5, '#f6d24a', OUT, 1.6);
      E(g, 26, 20, 8, 6, '#f6d24a', OUT, 1.8, -.5); E(g, 46, 20, 8, 6, '#f6d24a', OUT, 1.8, .5);
    },
    medal: function (g) {
      P(g, [[24, 10], [32, 10], [40, 34], [30, 34]], '#3f6fb5', OUT, 2);
      P(g, [[48, 10], [40, 10], [32, 34], [42, 34]], '#c0392b', OUT, 2);
      E(g, 36, 44, 16, 16, LG(g, 22, 30, 50, 58, '#ffe07a', '#c8901a'), OUT, 2.4);
      E(g, 36, 44, 11, 11, 'rgba(255,255,255,.18)', 'rgba(150,100,20,.6)', 1.4);
      g.fillStyle = '#a8760c'; g.font = 'bold 15px sans-serif'; g.textAlign = 'center'; g.fillText('★', 36, 50);
    }
  };

  function paint() {
    [].slice.call(document.querySelectorAll('#tools .tb')).forEach(function (b) {
      var t = b.getAttribute('data-tool');
      if (!t || b.getAttribute('data-mzicon') === t) return;
      var fn = ICONS[t]; if (!fn) return;
      var c = cv(), g = c.getContext('2d');
      g.lineJoin = 'round'; g.lineCap = 'round';
      fn(g);
      b.style.setProperty('--mzi', 'url(' + c.toDataURL('image/png') + ')');
      b.setAttribute('data-mzicon', t);
    });
  }
  paint();
  var n = 0, iv = setInterval(function () { paint(); if (++n > 12) clearInterval(iv); }, 400);

  window.__mzStage53 = 1;
  window.__mzStage53Info = 'classic wood bars + drawn tool icons';
  return 'ok53';
})();

/* stage55: classic wood-and-gold modal frame (shop, barn, gifts...) + center tool icon fix */
(function () {
  if (window.__mzStage55) return;

  var css = document.getElementById('mz55css');
  if (!css) { css = document.createElement('style'); css.id = 'mz55css'; document.head.appendChild(css); }
  css.textContent = [
    '#ov .dlg{background:linear-gradient(#6b4520,#472a11 42%,#2f1c0a)!important;border:3px solid #e0b45a!important;',
    'border-radius:16px!important;box-shadow:inset 0 0 0 2px rgba(56,30,8,.9),inset 0 2px 0 rgba(255,225,160,.25),0 8px 22px rgba(0,0,0,.5)!important;',
    'padding-top:0!important;}',
    '#ov .dlg:before{background:linear-gradient(#8a5c2a,#5a3818 55%,#3a2210)!important;border-bottom:2px solid #e0b45a!important;',
    'box-shadow:inset 0 2px 0 rgba(255,225,160,.25)!important;height:14px!important;}',
    '#ov .dlg h2{background:linear-gradient(#f6e2b0,#dcbb7c 60%,#b8934f)!important;border:2px solid #e0b45a!important;border-radius:10px!important;',
    'box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 2px 5px rgba(0,0,0,.45)!important;color:#4a2c0a!important;',
    'text-shadow:0 1px 0 rgba(255,255,255,.55)!important;margin:10px 46px 6px!important;}',
    '#ov .dlg .wallet{background:linear-gradient(#2a1708,#150c04)!important;border:2px solid #d8a94a!important;border-radius:10px!important;',
    'box-shadow:inset 0 3px 6px rgba(0,0,0,.8)!important;color:#ffe9a8!important;}',
    '#ov .dlg .tabs button,#ov .dlg .tabs>div{background:linear-gradient(#8a5c2a,#5a3818)!important;border:2px solid #7a4a22!important;',
    'border-radius:9px!important;box-shadow:inset 0 1px 0 rgba(255,225,160,.35),0 1px 2px rgba(0,0,0,.4)!important;color:#ffeec2!important;}',
    '#ov .dlg .tabs button.on,#ov .dlg .tabs>div.on,#ov .dlg .tabs .on{background:linear-gradient(#f6e2b0,#dcbb7c 60%,#b8934f)!important;',
    'border-color:#e0b45a!important;color:#4a2c0a!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 0 2px rgba(255,210,74,.7)!important;}',
    '#ov .dlg .body{background:linear-gradient(#f8eecf,#f1e2bd)!important;border:0!important;border-radius:10px!important;',
    'box-shadow:inset 0 0 0 2px #b8934f,inset 0 3px 8px rgba(120,90,40,.32)!important;}',
    '#ov .dlg .mzSearchWrap input{background:#fbf4dd!important;border:2px solid #b8934f!important;border-radius:9px!important;',
    'box-shadow:inset 0 2px 4px rgba(120,90,40,.3)!important;color:#4a2c0a!important;}',
    '#ov .dlg .mzFoot{background:linear-gradient(#5a3818,#3a2210)!important;border:2px solid #d8a94a!important;border-radius:10px!important;color:#ffeec2!important;}',
    '#ov .dlg .x{background:radial-gradient(circle at 40% 30%,#f0e0b8,#c9a86a 65%,#8a5a22)!important;border:2px solid #7a4a22!important;',
    'color:#8a1f12!important;font-weight:900!important;box-shadow:inset 0 -2px 4px rgba(120,80,30,.5),0 2px 4px rgba(0,0,0,.45)!important;}'
  ].join('');

  /* re-draw the "center" tool icon as four arrows (readable at 30px) */
  var c = document.createElement('canvas'); c.width = 72; c.height = 72;
  var g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  var OUT = 'rgba(58,34,12,.9)';
  function arrow(g, x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11, w = 6;
    g.strokeStyle = OUT; g.lineWidth = 6.4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = col; g.lineWidth = 3.6; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - Math.cos(a - .62) * L, y2 - Math.sin(a - .62) * L);
    g.lineTo(x2 - Math.cos(a + .62) * L, y2 - Math.sin(a + .62) * L);
    g.closePath();
    g.fillStyle = col; g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.8; g.stroke();
  }
  g.fillStyle = 'rgba(255,248,220,.95)'; g.beginPath(); g.arc(36, 36, 13, 0, 7); g.fill();
  g.strokeStyle = OUT; g.lineWidth = 2.2; g.stroke();
  arrow(g, 36, 30, 36, 13, '#c0392b');
  arrow(g, 36, 42, 36, 59, '#c0392b');
  arrow(g, 30, 36, 13, 36, '#c0392b');
  arrow(g, 42, 36, 59, 36, '#c0392b');
  g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(36, 36, 4.2, 0, 7); g.fill();
  g.strokeStyle = OUT; g.lineWidth = 1.6; g.stroke();

  function paint() {
    var b = document.querySelector('#tools .tb[data-tool=center]');
    if (b && b.getAttribute('data-mzicon2') !== '1') {
      b.style.setProperty('--mzi', 'url(' + c.toDataURL('image/png') + ')');
      b.setAttribute('data-mzicon', 'center');
      b.setAttribute('data-mzicon2', '1');
    }
  }
  paint();
  var n = 0, iv = setInterval(function () { paint(); if (++n > 10) clearInterval(iv); }, 400);

  window.__mzStage55 = 1;
  window.__mzStage55Info = 'wood/gold modal frame + center icon';
  return 'ok55';
})();

/* stage57: hand-painted flat farmer + wood/gold joystick, neighbour cards and gold button */
(function () {
  if (window.__mzStage57) return;

  /* ---------------- 1. the farmer, redrawn flat and painted ---------------- */
  var OL = 'rgba(96,64,30,.85)';
  function E(g, x, y, rx, ry, f, s, lw, rot) {
    g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7);
    if (f) { g.fillStyle = f; g.fill(); }
    if (s) { g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); }
  }
  function R(g, x, y, w, h, r, f, s, lw) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
    if (f) { g.fillStyle = f; g.fill(); }
    if (s) { g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); }
  }

  window.drawFarmer = function (x, y) {
    var dir = ME.dir, walk = ME.moving, ph = ME.ph * 11;
    var bob = walk ? Math.abs(Math.sin(ph)) * 1.7 : Math.sin(tAcc * 1.7) * .6;
    var sw = walk ? Math.sin(ph) : 0;
    var skin = '#f2c8a2', skinD = '#dfae83';
    var shirt = '#6aa93c', shirtD = '#558c2c', pants = '#43719f', pantsD = '#35608a';
    var boot = '#6b431d', bootD = '#4e2f12', straw = '#e8c76e', strawD = '#c9a44e', band = '#b07a33';

    ctx.save();
    ctx.globalAlpha = .26; ctx.fillStyle = '#241a0a';
    ctx.beginPath(); ctx.ellipse(x, y + 1, 9.5, 3.6, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.translate(x, y - bob);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    /* legs */
    R(ctx, -5.6, -16 + sw * .8, 4.6, 12 - sw * .8, 2, pants, OL, .8);
    R(ctx, 1, -16 - sw * .8, 4.6, 12 + sw * .8, 2, pants, OL, .8);
    R(ctx, 2.4, -15 - sw * .8, 1.5, 9, 1, pantsD, null);
    /* boots */
    E(ctx, -3.3, -2 + sw * .3, 3.5, 2.3, boot, OL, .8);
    E(ctx, 3.3, -2 - sw * .3, 3.5, 2.3, boot, OL, .8);
    ctx.strokeStyle = bootD; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(-6.4, -1.1 + sw * .3); ctx.lineTo(-1.2, -1.1 + sw * .3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1.2, -1.1 - sw * .3); ctx.lineTo(6.4, -1.1 - sw * .3); ctx.stroke();

    /* arms */
    E(ctx, -8.2, -23.8 + sw * 1.2, 2.7, 5.4, skin, OL, .8);
    E(ctx, 8.2, -23.8 - sw * 1.2, 2.7, 5.4, skin, OL, .8);
    E(ctx, 8.7, -23 - sw * 1.2, 1.1, 4.4, skinD, null);

    /* shirt */
    R(ctx, -7.8, -31, 15.6, 16, 5, shirt, OL, 1);
    R(ctx, 3.6, -30, 4.2, 14, 2.6, shirtD, null);
    ctx.globalAlpha = .10; R(ctx, -7.8, -30, 3.4, 13, 2.4, '#0b2a08', null); ctx.globalAlpha = 1;

    /* overalls */
    R(ctx, -6.3, -24.5, 12.6, 10, 3, pants, OL, .9);
    ctx.strokeStyle = pantsD; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-4.6, -30.5); ctx.lineTo(-3.4, -24); ctx.moveTo(4.6, -30.5); ctx.lineTo(3.4, -24); ctx.stroke();
    ctx.fillStyle = '#e8c76e';
    E(ctx, -3.4, -24.4, 1, 1, '#f0d489', OL, .6);
    E(ctx, 3.4, -24.4, 1, 1, '#f0d489', OL, .6);
    ctx.strokeStyle = 'rgba(40,70,110,.5)'; ctx.lineWidth = .9;
    ctx.beginPath(); ctx.moveTo(-5.4, -17.6); ctx.lineTo(5.4, -17.6); ctx.stroke();

    /* head */
    E(ctx, 0, -38, 6.8, 7.2, skin, OL, .9);
    E(ctx, 4.6, -37.4, 1.1, 5, skinD, null);
    /* hair peeking under the brim */
    E(ctx, -5.5, -41.3, 1.7, 1.6, '#5a3a1c', null);
    E(ctx, 5.5, -41.3, 1.7, 1.6, '#5a3a1c', null);
    /* cheeks */
    ctx.globalAlpha = .3; E(ctx, -4.2, -35.6, 1.9, 1.3, '#e8896a'); E(ctx, 4.2, -35.6, 1.9, 1.3, '#e8896a'); ctx.globalAlpha = 1;

    /* hat */
    E(ctx, 0, -42.6, 10.8, 3.6, strawD, OL, 1);
    E(ctx, 0, -43.4, 10.2, 3.1, straw, null);
    R(ctx, -5.6, -49.8, 11.2, 7.8, 3.6, straw, OL, 1);
    R(ctx, 1.2, -49.6, 4, 7.4, 2.6, strawD, null);
    ctx.fillStyle = band; ctx.fillRect(-5.6, -45.6, 11.2, 2.3);
    ctx.globalAlpha = .35; E(ctx, -2.4, -47.6, 2.6, 1.6, '#f6e0a4', null); ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(140,100,40,.55)'; ctx.lineWidth = .7;
    ctx.beginPath(); ctx.moveTo(-4, -47.4); ctx.lineTo(-3.4, -44.4); ctx.moveTo(3.6, -47.6); ctx.lineTo(4.2, -44.6); ctx.stroke();
    /* brim shadow on the face */
    ctx.globalAlpha = .16; ctx.fillStyle = '#7a4a18';
    ctx.beginPath(); ctx.ellipse(0, -41.6, 6.4, 2.2, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;

    /* face */
    if (dir === 'db') {
      E(ctx, 0, -37.2, 5.2, 5.4, '#3a2414');
    } else {
      var ex = dir === 'dl' ? -1.6 : dir === 'dr' ? 1.6 : 0;
      E(ctx, ex - 2.2, -38.2, 1.15, 1.5, '#2a1a10');
      E(ctx, ex + 2.2, -38.2, 1.15, 1.5, '#2a1a10');
      E(ctx, ex - 2.45, -38.7, .38, .45, 'rgba(255,255,255,.85)');
      E(ctx, ex + 1.95, -38.7, .38, .45, 'rgba(255,255,255,.85)');
      /* moustache */
      E(ctx, ex - 1.5, -36.6, 1.75, .9, '#4a2c14', null);
      E(ctx, ex + 1.5, -36.6, 1.75, .9, '#4a2c14', null);
      ctx.strokeStyle = 'rgba(120,60,40,.85)'; ctx.lineWidth = .9;
      ctx.beginPath(); ctx.arc(ex, -35.1, 2.1, .35, Math.PI - .35); ctx.stroke();
    }
    ctx.restore();
  };

  /* ---------------- 2. joystick, neighbour cards, gold button ---------------- */
  var css = document.getElementById('mz57css');
  if (!css) { css = document.createElement('style'); css.id = 'mz57css'; document.head.appendChild(css); }
  css.textContent = [
    /* joystick: carved wood ring with a gold rim, wooden knob */
    '#stick{background:radial-gradient(circle at 50% 38%,#8a5c2a,#5a3818 55%,#2f1c0a 100%)!important;',
    'border:3px solid #e0b45a!important;box-shadow:inset 0 0 0 3px rgba(50,28,8,.85),inset 0 3px 8px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45)!important;}',
    '#stick>*{background:radial-gradient(circle at 36% 28%,#f8ecc8,#e0c489 55%,#b8934f 100%)!important;',
    'border:2px solid #7a4a22!important;box-shadow:inset 0 -2px 4px rgba(120,80,30,.5),inset 0 2px 3px rgba(255,255,255,.7),0 2px 5px rgba(0,0,0,.45)!important;}',
    /* neighbour cards */
    '.nb{background:linear-gradient(#7d5326,#4a2c11)!important;border:2px solid #e0b45a!important;border-radius:10px!important;',
    'box-shadow:inset 0 1px 0 rgba(255,225,160,.3),0 2px 5px rgba(0,0,0,.45)!important;color:#ffeec2!important;}',
    '.nb span,.nb small{color:#ffeec2!important;text-shadow:0 1px 0 rgba(0,0,0,.55)!important;}',
    '.nb.help{background:linear-gradient(#8a5c2a,#4a2c11)!important;}',
    '.nb.help>div,.nb.help span{color:#ffe9a8!important;}',
    '#nL,#nR{background:linear-gradient(#8a5c2a,#5a3818)!important;border:2px solid #d8a94a!important;color:#ffeec2!important;}',
    /* "get more gold" plank */
    '#moregold{background:linear-gradient(#8a5c2a,#4a2c11)!important;border:2px solid #e0b45a!important;border-radius:9px!important;',
    'box-shadow:inset 0 1px 0 rgba(255,225,160,.35),0 2px 5px rgba(0,0,0,.45)!important;color:#ffe9a8!important;}',
    '#moregold *{color:#ffe9a8!important;}'
  ].join('');

  window.__mzStage57 = 1;
  window.__mzStage57Info = 'flat painted farmer + wood joystick/cards/gold button';
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok57';
})();

/* MZ stage59: wood+gold controls inside every dialog (shop, barn, gifts...) */
(function () {
  if (window.__mzStage59) return;
  var css = ''
    + '#ov .dlg .buy{background:linear-gradient(#9c7534,#68471b)!important;border:2px solid #d9b262!important;color:#fdf1cf!important;'
    + 'box-shadow:inset 0 1px 0 rgba(255,240,200,.45),inset 0 -2px 0 rgba(0,0,0,.28),0 2px 0 #3a2710!important;text-shadow:0 1px 0 rgba(0,0,0,.5)!important}'
    + '#ov .dlg .buy.alt{background:linear-gradient(#c99c46,#96702a)!important;border-color:#f2d68f!important}'
    + '#ov .dlg .buy.gray{background:linear-gradient(#8d8272,#685f51)!important;border-color:#c9bda6!important}'
    + '#ov .dlg .buy svg{filter:drop-shadow(0 1px 0 rgba(0,0,0,.4))}'
    + '#ov .dlg .x{background:radial-gradient(circle at 35% 30%,#b9542f,#8a2f18)!important;border:2px solid #e9c583!important;color:#ffeccb!important;box-shadow:0 2px 0 #4a1a0c!important}'
    + '#ov .dlg .tab{background:linear-gradient(#ecd9a8,#d8bb80)!important;border:2px solid #a97c39!important;color:#5b3c14!important}'
    + '#ov .dlg .tab.on{background:linear-gradient(#a87b33,#7d5620)!important;color:#fdeec6!important;border-color:#e6c47f!important}';
  var st = document.createElement('style');
  st.id = 'mz59';
  st.textContent = css;
  document.head.appendChild(st);
  window.__mzStage59 = 1;
  window.__mzStage59Info = 'wood/gold buttons+tabs inside dialogs';
})();

/* MZ stage61: painted farmer with soft shading, sleeves, moustache and cloth folds */
(function () {
  if (window.__mzStage61) return;
  var OL = 'rgba(92,58,26,.9)';
  function E(g, x, y, rx, ry, f, s, lw, rot) {
    g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7);
    if (f) { g.fillStyle = f; g.fill(); }
    if (s) { g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); }
  }
  function R(g, x, y, w, h, r, f, s, lw) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
    if (f) { g.fillStyle = f; g.fill(); }
    if (s) { g.strokeStyle = s; g.lineWidth = lw || 1; g.stroke(); }
  }
  function LG(g, x0, y0, x1, y1, st) {
    var gr = g.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < st.length; i++) gr.addColorStop(st[i][0], st[i][1]);
    return gr;
  }
  function RG(g, x0, y0, r0, x1, y1, r1, st) {
    var gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < st.length; i++) gr.addColorStop(st[i][0], st[i][1]);
    return gr;
  }

  window.drawFarmer = function (x, y) {
    var dir = ME.dir, walk = ME.moving, ph = ME.ph * 11;
    var bob = walk ? Math.abs(Math.sin(ph)) * 1.7 : Math.sin(tAcc * 1.7) * .6;
    var sw = walk ? Math.sin(ph) : 0;
    var skinHi = '#f8d9b6', skinLo = '#dcab80';
    var shirtA = '#86c451', shirtB = '#4c8a27', shirtC = '#3d7320';
    var pantA = '#5487b6', pantB = '#33587d';
    var strawA = '#f4da94', strawB = '#c9a44e';

    ctx.save();
    ctx.globalAlpha = .26; ctx.fillStyle = '#241a0a';
    ctx.beginPath(); ctx.ellipse(x, y + 1, 10.5, 4, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .13;
    ctx.beginPath(); ctx.ellipse(x + .5, y + 1.7, 15, 5.6, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.translate(x, y - bob);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    /* legs */
    R(ctx, -5.7, -16 + sw * .8, 4.9, 12.6 - sw * .8, 2.3,
      LG(ctx, -5.7, -16, -.8, -4, [[0, pantA], [1, pantB]]), OL, .8);
    R(ctx, .8, -16 - sw * .8, 4.9, 12.6 + sw * .8, 2.3,
      LG(ctx, .8, -16, 5.7, -4, [[0, pantA], [1, pantB]]), OL, .8);
    ctx.strokeStyle = 'rgba(28,56,88,.32)'; ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(-4.3, -11 + sw * .8); ctx.lineTo(-1.7, -10.5 + sw * .8);
    ctx.moveTo(2.3, -12 - sw * .8); ctx.lineTo(4.9, -11.5 - sw * .8);
    ctx.stroke();

    /* boots */
    E(ctx, -3.3, -2 + sw * .3, 3.8, 2.5, LG(ctx, -6.8, -4.2, -.2, .2, [[0, '#7d4e23'], [1, '#43260e']]), OL, .8);
    E(ctx, 3.3, -2 - sw * .3, 3.8, 2.5, LG(ctx, .2, -4.2, 6.8, .2, [[0, '#7d4e23'], [1, '#43260e']]), OL, .8);
    ctx.strokeStyle = 'rgba(40,22,6,.55)'; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(-6.6, -1.2 + sw * .3); ctx.lineTo(-1.4, -1.2 + sw * .3);
    ctx.moveTo(1.4, -1.2 - sw * .3); ctx.lineTo(6.6, -1.2 - sw * .3); ctx.stroke();

    /* arms: rolled sleeve, forearm, hand */
    R(ctx, -10.5, -30.8 + sw * 1.3, 4.8, 7.4, 2.3,
      LG(ctx, -10.5, -30.8, -5.7, -23.4, [[0, shirtA], [.6, shirtB], [1, shirtC]]), OL, .8);
    R(ctx, 5.7, -30.8 - sw * 1.3, 4.8, 7.4, 2.3,
      LG(ctx, 5.7, -30.8, 10.5, -23.4, [[0, shirtA], [.6, shirtB], [1, shirtC]]), OL, .8);
    E(ctx, -8.1, -22.4 + sw * 1.4, 2.2, 4.2, LG(ctx, -10.3, -26, -5.9, -18.4, [[0, skinHi], [1, skinLo]]), OL, .75);
    E(ctx, 8.1, -22.4 - sw * 1.4, 2.2, 4.2, LG(ctx, 5.9, -26, 10.3, -18.4, [[0, skinHi], [1, skinLo]]), OL, .75);
    E(ctx, -8.1, -17.7 + sw * 1.5, 2.35, 2.1, LG(ctx, -10.2, -19.4, -6, -16, [[0, skinHi], [1, skinLo]]), OL, .75);
    E(ctx, 8.1, -17.7 - sw * 1.5, 2.35, 2.1, LG(ctx, 6, -19.4, 10.2, -16, [[0, skinHi], [1, skinLo]]), OL, .75);

    /* shirt */
    R(ctx, -7.9, -31.2, 15.8, 16.8, 5,
      LG(ctx, 0, -31.2, 0, -14.4, [[0, shirtA], [.45, '#69aa39'], [1, shirtC]]), OL, 1);
    ctx.globalAlpha = .40;
    E(ctx, -2.4, -28.6, 5.4, 4.6, RG(ctx, -2.4, -28.6, .4, -2.4, -28.6, 5.6,
      [[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]), null);
    ctx.globalAlpha = 1;
    ctx.globalAlpha = .16;
    R(ctx, -7.9, -21.6, 15.8, 7.2, 4.5, '#0e2a08', null);
    ctx.globalAlpha = 1;
    /* cloth folds */
    ctx.strokeStyle = 'rgba(30,60,12,.30)'; ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(-5.6, -20.4); ctx.lineTo(-2.6, -19.2);
    ctx.moveTo(2.4, -19.8); ctx.lineTo(5.4, -20.8);
    ctx.stroke();

    /* overalls */
    R(ctx, -6.4, -24.6, 12.8, 10.6, 3.2,
      LG(ctx, 0, -24.6, 0, -14, [[0, pantA], [1, pantB]]), OL, .9);
    ctx.globalAlpha = .30;
    R(ctx, -6.4, -16.6, 12.8, 2.8, 1.6, '#0f2a44', null);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(18,44,70,.5)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-.1, -24.2); ctx.lineTo(-.1, -14.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(180,215,245,.35)'; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(-5.2, -22.6); ctx.lineTo(-5.2, -16.4); ctx.stroke();
    /* straps */
    ctx.strokeStyle = pantB; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-4.7, -30.6); ctx.lineTo(-3.4, -24.2);
    ctx.moveTo(4.7, -30.6); ctx.lineTo(3.4, -24.2); ctx.stroke();
    /* buttons */
    E(ctx, -3.4, -24.6, 1.05, 1.05, RG(ctx, -3.7, -24.9, .1, -3.4, -24.6, 1.3,
      [[0, '#ffe9a8'], [1, '#b8912f']]), OL, .55);
    E(ctx, 3.4, -24.6, 1.05, 1.05, RG(ctx, 3.1, -24.9, .1, 3.4, -24.6, 1.3,
      [[0, '#ffe9a8'], [1, '#b8912f']]), OL, .55);

    /* head */
    E(ctx, 0, -38, 6.9, 7.3, RG(ctx, -2.2, -41, 1, 0, -38, 8.4,
      [[0, '#fadfbe'], [.62, '#f0c6a0'], [1, skinLo]]), 'rgba(120,80,40,.7)', .8);
    /* hair under the brim */
    E(ctx, -5.6, -41.2, 1.9, 1.7, '#5a3a1c', null);
    E(ctx, 5.6, -41.2, 1.9, 1.7, '#5a3a1c', null);
    /* cheeks */
    ctx.globalAlpha = .22;
    E(ctx, -4.4, -35.4, 1.7, 1.2, RG(ctx, -4.4, -35.4, .2, -4.4, -35.4, 2.0,
      [[0, 'rgba(226,124,92,.95)'], [1, 'rgba(226,124,92,0)']]), null);
    E(ctx, 4.4, -35.4, 1.7, 1.2, RG(ctx, 4.4, -35.4, .2, 4.4, -35.4, 2.0,
      [[0, 'rgba(226,124,92,.95)'], [1, 'rgba(226,124,92,0)']]), null);
    ctx.globalAlpha = 1;

    /* hat */
    E(ctx, 0, -42.4, 11.2, 3.9, LG(ctx, -11, -42.4, 11, -42.4,
      [[0, strawB], [.45, strawA], [1, '#b8913f']]), OL, 1);
    R(ctx, -5.7, -50, 11.4, 8, 3.7, LG(ctx, -5.7, -50, 5.7, -42,
      [[0, strawA], [.55, '#e5c778'], [1, strawB]]), OL, 1);
    ctx.fillStyle = '#a86f2b';
    R(ctx, -5.7, -45.8, 11.4, 2.4, .5, '#a86f2b', null);
    ctx.globalAlpha = .38;
    E(ctx, -2.4, -47.8, 2.8, 1.7, '#fff2c6', null);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(140,100,40,.5)'; ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(-4, -47.6); ctx.lineTo(-3.4, -44.6);
    ctx.moveTo(3.6, -47.8); ctx.lineTo(4.2, -44.8);
    ctx.stroke();
    /* brim shadow across the face */
    ctx.globalAlpha = .20;
    E(ctx, 0, -41.4, 6.6, 2.3, RG(ctx, 0, -41.4, .3, 0, -41.4, 6.8,
      [[0, 'rgba(96,58,18,.9)'], [1, 'rgba(96,58,18,0)']]), null);
    ctx.globalAlpha = 1;

    /* face */
    if (dir === 'db') {
      E(ctx, 0, -37.2, 5.2, 5.4, '#3a2414');
    } else {
      var ex = dir === 'dl' ? -1.6 : dir === 'dr' ? 1.6 : 0;
      E(ctx, ex - 2.2, -38.7, .95, 1.15, '#2a1a10');
      E(ctx, ex + 2.2, -38.7, .95, 1.15, '#2a1a10');
      E(ctx, ex - 2.42, -39.05, .28, .32, 'rgba(255,255,255,.85)');
      E(ctx, ex + 1.98, -39.05, .28, .32, 'rgba(255,255,255,.85)');
      /* moustache */
      E(ctx, ex - 1.45, -36.1, 1.6, .72, LG(ctx, ex - 2.9, -36.8, ex, -35.4,
        [[0, '#7a5230'], [1, '#4a2c14']]), null);
      E(ctx, ex + 1.45, -36.1, 1.6, .72, LG(ctx, ex, -36.8, ex + 2.9, -35.4,
        [[0, '#6b4423'], [1, '#42280f']]), null);
      /* smile */
      ctx.strokeStyle = 'rgba(120,60,40,.85)'; ctx.lineWidth = .9;
      ctx.beginPath(); ctx.arc(ex, -34.9, 1.9, .38, Math.PI - .38); ctx.stroke();
      /* nose */
      ctx.strokeStyle = 'rgba(200,140,105,.7)'; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.arc(ex, -37.2, .9, .2, Math.PI - .2); ctx.stroke();
    }
    ctx.restore();
  };
  window.__mzStage61 = 1;
  window.__mzStage61Info = 'painted farmer: soft shading, sleeves, moustache, folds';
})();

/* MZ stage60: farmer back to the 54a height + painted portrait on the joystick knob */
(function () {
  if (window.__mzStage60) return;
  var K = 1.807, DY = -5.1;
  if (window.drawFarmer) {
    var inner = window.drawFarmer;
    window.drawFarmer = function (x, y) {
      ctx.save(); ctx.translate(x, y + DY); ctx.scale(K, K); ctx.translate(-x, -y);
      inner(x, y);
      ctx.restore();
    };
  }
  var st = document.getElementById('stick');
  if (st && st.firstElementChild) {
    var kn = st.firstElementChild;
    var cv = document.createElement('canvas'); cv.width = 96; cv.height = 96;
    var g = cv.getContext('2d');
    var gr = g.createRadialGradient(36, 30, 6, 48, 48, 48);
    gr.addColorStop(0, '#fdf3d2'); gr.addColorStop(.62, '#e7c887'); gr.addColorStop(1, '#b8934f');
    g.fillStyle = gr; g.beginPath(); g.arc(48, 48, 47, 0, 7); g.fill();
    g.fillStyle = '#6aa93c';
    g.beginPath(); g.ellipse(48, 74, 20, 15, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#f2c8a2';
    g.beginPath(); g.ellipse(48, 50, 18, 19, 0, 0, 7); g.fill();
    g.fillStyle = '#e8c76e';
    g.beginPath(); g.ellipse(48, 36, 27, 7.5, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(48, 27, 15, 11, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#b07a33'; g.fillRect(33, 31, 30, 4);
    g.fillStyle = '#2b1c10';
    g.beginPath(); g.arc(41, 50, 2.7, 0, 7); g.fill();
    g.beginPath(); g.arc(55, 50, 2.7, 0, 7); g.fill();
    g.fillStyle = 'rgba(212,116,86,.5)';
    g.beginPath(); g.arc(34, 58, 3.4, 0, 7); g.fill();
    g.beginPath(); g.arc(62, 58, 3.4, 0, 7); g.fill();
    g.strokeStyle = '#8a4a2a'; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.arc(48, 55, 6, .35, Math.PI - .35); g.stroke();
    kn.style.setProperty('background', 'url(' + cv.toDataURL() + ') center/100% 100% no-repeat', 'important');
    kn.style.setProperty('border', '2px solid #7a4a20', 'important');
    kn.style.setProperty('box-shadow', '0 2px 5px rgba(0,0,0,.45)', 'important');
  }
  window.__mzStage60 = 1;
  window.__mzStage60Info = 'farmer scaled to 54a height + knob portrait';
})();

/* MZ stage62: painted neighbour portraits, wood resource buttons + wax-seal badges, furrowed soil */
(function () {
  if (window.__mzStage62) return;

  /* ---------- 1. neighbour portraits ---------- */
  var SHIRT = ['#c2452f', '#3f7fbf', '#6aa93c', '#b8862e', '#7a4fa8', '#2f8a7a'];
  var SCARF = ['#b8432f', '#2f6a9a', '#8a5c2a', '#a8452f', '#4a7a3a', '#7a4fa8'];
  function drawPortrait(cv, name, idx) {
    var g = cv.getContext('2d'), W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H);
    var bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#f7e8c2'); bg.addColorStop(1, '#d9bd85');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var vg = g.createRadialGradient(W / 2, H * .42, 4, W / 2, H * .5, W * .8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(88,58,22,.38)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);

    var female = /أم|ة\s*$/.test(name);
    var skin = g.createRadialGradient(W / 2 - 5, 28, 2, W / 2, 34, 20);
    skin.addColorStop(0, '#fbdcb8'); skin.addColorStop(.65, '#eec29a'); skin.addColorStop(1, '#cf9a6e');
    /* shoulders */
    g.fillStyle = SHIRT[idx % SHIRT.length];
    g.beginPath(); g.ellipse(W / 2, H + 8, 25, 17, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.12)';
    g.beginPath(); g.ellipse(W / 2, H + 10, 25, 15, 0, 0, Math.PI); g.fill();
    /* neck */
    g.fillStyle = '#d9a87c'; g.fillRect(W / 2 - 5, 46, 10, 10);
    /* head */
    g.fillStyle = skin;
    g.beginPath(); g.ellipse(W / 2, 34, 16.5, 17.5, 0, 0, 7); g.fill();
    if (female) {
      g.fillStyle = SCARF[idx % SCARF.length];
      g.beginPath(); g.ellipse(W / 2, 30, 19, 18, 0, Math.PI * .98, Math.PI * 2.02); g.fill();
      g.beginPath(); g.ellipse(W / 2, 40, 19, 14, 0, Math.PI * 1.02, Math.PI * 1.98); g.fill();
      g.fillStyle = skin;
      g.beginPath(); g.ellipse(W / 2, 38, 12.5, 13.5, 0, 0, 7); g.fill();
    } else {
      g.fillStyle = '#4a2c14';
      g.beginPath(); g.ellipse(W / 2, 24, 16.5, 11, 0, Math.PI, Math.PI * 2); g.fill();
      if (/حسن/.test(name)) {
        g.fillStyle = '#e8c76e';
        g.beginPath(); g.ellipse(W / 2, 22, 22, 6, 0, 0, 7); g.fill();
        g.beginPath(); g.ellipse(W / 2, 16, 12, 8, 0, Math.PI, Math.PI * 2); g.fill();
        g.fillStyle = '#b07a33'; g.fillRect(W / 2 - 12, 19, 24, 3);
      }
    }
    /* face */
    var ey = female ? 39 : 36;
    g.fillStyle = '#2a1a10';
    g.beginPath(); g.arc(W / 2 - 6, ey, 2.1, 0, 7); g.fill();
    g.beginPath(); g.arc(W / 2 + 6, ey, 2.1, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath(); g.arc(W / 2 - 6.7, ey - 1, .8, 0, 7); g.fill();
    g.beginPath(); g.arc(W / 2 + 5.3, ey - 1, .8, 0, 7); g.fill();
    if (!female) {
      g.fillStyle = '#4a2c14';
      g.beginPath(); g.ellipse(W / 2 - 3.6, ey + 6.4, 4.2, 2, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(W / 2 + 3.6, ey + 6.4, 4.2, 2, 0, 0, 7); g.fill();
    } else {
      g.strokeStyle = 'rgba(120,60,40,.8)'; g.lineWidth = 1.4;
      g.beginPath(); g.arc(W / 2, ey + 4.6, 4, .35, Math.PI - .35); g.stroke();
    }
    /* blush */
    g.globalAlpha = .22; g.fillStyle = '#d9744f';
    g.beginPath(); g.ellipse(W / 2 - 10, ey + 4, 4, 2.6, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(W / 2 + 10, ey + 4, 4, 2.6, 0, 0, 7); g.fill();
    g.globalAlpha = 1;
  }
  function paintCards() {
    var cards = document.querySelectorAll('.nb.npc');
    for (var i = 0; i < cards.length; i++) {
      var cv = cards[i].querySelector('canvas');
      var sp = cards[i].querySelector('span');
      if (!cv || !sp) continue;
      cv.style.opacity = '0';
      var ov = cards[i].querySelector('canvas.mzp');
      if (!ov) {
        var card = cards[i];
        if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
        ov = document.createElement('canvas');
        ov.className = 'mzp';
        ov.width = cv.width; ov.height = cv.height;
        ov.style.cssText = 'position:absolute;left:' + cv.offsetLeft + 'px;top:' + cv.offsetTop + 'px;'
          + 'width:' + (cv.offsetWidth || 38) + 'px;height:' + (cv.offsetHeight || 36) + 'px;z-index:3;';
        card.appendChild(ov);
        drawPortrait(ov, sp.textContent || '', i);
      }
    }
  }
  paintCards();
  var lastP = 0;
  (function loop(t) {
    if (!t || t - lastP > 120) { lastP = t || 0; paintCards(); }
    requestAnimationFrame(loop);
  })(0);

  /* ---------- 2. resource buttons + badges ---------- */
  function icon(draw) {
    var c = document.createElement('canvas'); c.width = 96; c.height = 96;
    var g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round'; draw(g);
    return c.toDataURL();
  }
  var milk = icon(function (g) {
    var gr = g.createLinearGradient(30, 0, 66, 0);
    gr.addColorStop(0, '#eef3f6'); gr.addColorStop(.45, '#c8d4dc'); gr.addColorStop(1, '#8fa0ac');
    g.fillStyle = gr; g.strokeStyle = '#5d6d78'; g.lineWidth = 3;
    g.beginPath();
    g.moveTo(34, 26); g.lineTo(62, 26); g.lineTo(66, 74); g.quadraticCurveTo(66, 82, 57, 82);
    g.lineTo(39, 82); g.quadraticCurveTo(30, 82, 30, 74); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#b6c3cc'; g.beginPath(); g.ellipse(48, 26, 14, 6, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#9aa9b4'; g.fillRect(36, 16, 24, 8);
    g.strokeRect(36, 16, 24, 8);
    g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(38, 34); g.lineTo(37, 70); g.stroke();
  });
  var wheat = icon(function (g) {
    g.strokeStyle = '#a87c2c'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(48, 88); g.lineTo(48, 40); g.stroke();
    for (var i = 0; i < 5; i++) {
      var y = 22 + i * 11;
      g.fillStyle = i % 2 ? '#f0cf6a' : '#e0b84e';
      g.strokeStyle = '#a87c2c'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(40, y, 7, 5, -.6, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(56, y, 7, 5, .6, 0, 7); g.fill(); g.stroke();
    }
    g.fillStyle = '#f5dd8c'; g.strokeStyle = '#a87c2c';
    g.beginPath(); g.ellipse(48, 16, 6, 9, 0, 0, 7); g.fill(); g.stroke();
  });
  var css = document.getElementById('mz62css');
  if (!css) { css = document.createElement('style'); css.id = 'mz62css'; document.head.appendChild(css); }
  css.textContent = [
    '#bubbles .bub{background-color:#4a2c11!important;border:2px solid #e0b45a!important;border-radius:50%!important;',
    'box-shadow:inset 0 0 0 2px rgba(52,30,8,.9),inset 0 2px 4px rgba(0,0,0,.45),0 2px 5px rgba(0,0,0,.45)!important;',
    'background-repeat:no-repeat!important;background-position:center!important;background-size:74% 74%!important;}',
    '#bubbles .bub canvas{opacity:0!important;}',
    '#bubbles .bub em{background:radial-gradient(circle at 34% 28%,#ea6152,#a8200f 68%,#6d1109)!important;',
    'border:2px solid #f0d18a!important;border-radius:50%!important;color:#fff6d8!important;font-weight:800!important;',
    'text-shadow:0 1px 0 rgba(0,0,0,.55)!important;box-shadow:0 2px 4px rgba(0,0,0,.45)!important;}',
    '.nb.npc canvas{border:1.5px solid #d9b262!important;border-radius:4px!important;box-shadow:0 1px 2px rgba(0,0,0,.4)!important;}',
    '.nb:not(.npc)>div:first-child{background:linear-gradient(#9c7534,#68471b)!important;border:2px solid #d9b262!important;',
    'color:#ffeec2!important;border-radius:6px!important;text-shadow:0 1px 0 rgba(0,0,0,.5)!important;}'
  ].join('');
  var bp = document.getElementById('bubProd'), bc = document.getElementById('bubCrop');
  if (bp) bp.style.setProperty('background-image', 'url(' + milk + ')', 'important');
  if (bc) bc.style.setProperty('background-image', 'url(' + wheat + ')', 'important');

  /* ---------- 3. furrowed, warmer soil ---------- */
  try {
    var sw = 100, sh = 72;
    var c2 = document.createElement('canvas'); c2.width = sw; c2.height = sh;
    var s = c2.getContext('2d');
    var bg2 = s.createLinearGradient(0, 0, 0, sh);
    bg2.addColorStop(0, '#8a5c31'); bg2.addColorStop(.55, '#744a26'); bg2.addColorStop(1, '#5b3819');
    s.fillStyle = bg2; s.fillRect(0, 0, sw, sh);
    /* furrows */
    for (var y = 4; y < sh; y += 8) {
      s.strokeStyle = 'rgba(48,26,10,.55)'; s.lineWidth = 2.2;
      s.beginPath();
      for (var x = 0; x <= sw; x += 10) {
        var yy = y + Math.sin((x + y) * .11) * 1.2;
        if (x === 0) s.moveTo(x, yy); else s.lineTo(x, yy);
      }
      s.stroke();
      s.strokeStyle = 'rgba(196,150,96,.5)'; s.lineWidth = 1.6;
      s.beginPath();
      for (var x2 = 0; x2 <= sw; x2 += 10) {
        var yy2 = y + 3 + Math.sin((x2 + y) * .11) * 1.2;
        if (x2 === 0) s.moveTo(x2, yy2); else s.lineTo(x2, yy2);
      }
      s.stroke();
    }
    /* speckles */
    for (var k = 0; k < 90; k++) {
      s.fillStyle = k % 3 ? 'rgba(38,20,8,.30)' : 'rgba(214,168,112,.28)';
      s.beginPath(); s.arc(Math.random() * sw, Math.random() * sh, .8 + Math.random() * 1.1, 0, 7); s.fill();
    }
    /* soft grid edges so plots still read apart */
    s.strokeStyle = 'rgba(30,16,6,.45)'; s.lineWidth = 2;
    s.beginPath(); s.moveTo(0, sh - 1); s.lineTo(sw, sh - 1); s.moveTo(sw - 1, 0); s.lineTo(sw - 1, sh); s.stroke();
    var img = new Image();
    img.onload = function () { IMGS.soil = img; };
    img.src = c2.toDataURL();
  } catch (e) { }

  window.__mzStage62 = 1;
  window.__mzStage62Info = 'painted neighbour portraits + wood resource bubbles + furrowed soil';
})();

/* MZ stage63 v2: painted windmill matching the classic reference */
(function(){
  var W=351,H=520;
  var cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  var g=cv.getContext('2d');
  var seed=771113;
  function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  function lg(x0,y0,x1,y1,st){ var gr=g.createLinearGradient(x0,y0,x1,y1); for(var i=0;i<st.length;i++)gr.addColorStop(st[i][0],st[i][1]); return gr; }
  function ell(x,y,rx,ry,fill,rot){ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,7); if(fill){g.fillStyle=fill; g.fill();} }
  function poly(pts){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]); g.closePath(); }
  var CX=175;

  /* ---------- grassy mound ---------- */
  var mg=lg(0,462,0,512,[[0,'#8dbf4a'],[1,'#5f9430']]);
  ell(CX,494,112,26,mg);
  for(var i=0;i<80;i++){
    var a=rnd()*6.283, rr=0.55+rnd()*0.45;
    var gx=CX+Math.cos(a)*112*rr, gy=494+Math.sin(a)*26*rr;
    g.beginPath(); g.moveTo(gx,gy+5); g.quadraticCurveTo(gx+2,gy-2,gx+5+rnd()*2,gy-7-rnd()*4);
    g.strokeStyle='rgba(96,150,52,'+(0.45+rnd()*0.4)+')'; g.lineWidth=2+rnd()*1.6; g.stroke();
  }
  /* little rocks */
  for(var r=0;r<9;r++){
    var ra=rnd()*6.283, rx2=CX+Math.cos(ra)*100, ry2=494+Math.sin(ra)*22;
    ell(rx2,ry2,5+rnd()*3,3.5+rnd()*2,lg(rx2-4,ry2-3,rx2+4,ry2+3,[[0,'#c9c3b4'],[1,'#8e887a']]));
  }

  /* ---------- tower ---------- */
  var BOT=502, TOP=212, bw=88, tw=66;
  function hw(y){ var t=(BOT-y)/(BOT-TOP); if(t<0)t=0; if(t>1)t=1; return bw+(tw-bw)*t; }
  g.beginPath();
  g.moveTo(CX-bw,BOT);
  for(var y=BOT;y>=TOP;y-=8){ g.lineTo(CX-hw(y),y); }
  g.lineTo(CX-tw,TOP);
  for(var y2=TOP;y2<=BOT;y2+=8){ g.lineTo(CX+hw(y2),y2); }
  g.closePath();
  g.fillStyle=lg(CX-bw,0,CX+bw,0,[[0,'#fffdf6'],[.28,'#f4efe2'],[.62,'#e3dbc9'],[1,'#c3b79f']]);
  g.fill();
  g.save(); g.clip();
  /* painted stone blocks */
  var yy=TOP+4, row=0;
  while(yy<BOT){
    var bh=13+((row%3)*3), h=hw(yy);
    var off=(row%2)?11:0;
    g.strokeStyle='rgba(150,132,104,.42)'; g.lineWidth=1.3;
    g.beginPath(); g.moveTo(CX-h, yy); g.lineTo(CX+h, yy+Math.sin(row)*1.2); g.stroke();
    for(var bx=CX-h+off;bx<CX+h-4;bx+=24){
      g.beginPath(); g.moveTo(bx,yy+1); g.lineTo(bx+((row%2)?1:-1),yy+bh-1); g.strokeStyle='rgba(150,132,104,.30)'; g.lineWidth=1.1; g.stroke();
      g.fillStyle='rgba(255,255,248,'+(0.05+rnd()*0.10)+')';
      g.fillRect(bx+2,yy+2,20,bh-4);
    }
    yy+=bh; row++;
  }
  /* soft warm shading right + light left */
  g.fillStyle=lg(CX,0,CX+bw,0,[[0,'rgba(150,120,80,0)'],[.72,'rgba(150,118,78,.12)'],[1,'rgba(120,90,58,.34)']]);
  g.fillRect(CX-100,TOP-4,200,BOT-TOP+8);
  g.fillStyle=lg(CX-bw,0,CX-10,0,[[0,'rgba(255,255,248,.55)'],[1,'rgba(255,255,248,0)']]);
  g.fillRect(CX-100,TOP-4,110,BOT-TOP+8);
  /* base occlusion */
  g.fillStyle=lg(0,440,0,BOT,[[0,'rgba(96,76,46,0)'],[1,'rgba(96,76,46,.34)']]);
  g.fillRect(CX-100,440,200,70);
  g.restore();
  /* left/right contour lines */
  g.beginPath(); g.moveTo(CX-bw,BOT);
  for(var y3=BOT;y3>=TOP;y3-=8) g.lineTo(CX-hw(y3),y3);
  g.strokeStyle='rgba(120,100,72,.55)'; g.lineWidth=2; g.stroke();
  g.beginPath(); g.moveTo(CX+bw,BOT);
  for(var y4=BOT;y4>=TOP;y4-=8) g.lineTo(CX+hw(y4),y4);
  g.strokeStyle='rgba(110,88,60,.5)'; g.lineWidth=2; g.stroke();

  /* ---------- door ---------- */
  var dW=22,dTop=444;
  g.beginPath(); g.moveTo(CX-dW,500); g.lineTo(CX-dW,dTop+16); g.quadraticCurveTo(CX-dW,dTop,CX,dTop); g.quadraticCurveTo(CX+dW,dTop,CX+dW,dTop+16); g.lineTo(CX+dW,500); g.closePath();
  g.fillStyle=lg(CX-dW,0,CX+dW,0,[[0,'#7d4d24'],[.5,'#5f3617'],[1,'#43240f']]); g.fill();
  g.strokeStyle='#33200f'; g.lineWidth=2; g.stroke();
  g.save(); g.beginPath(); g.moveTo(CX-dW,500); g.lineTo(CX-dW,dTop+16); g.quadraticCurveTo(CX-dW,dTop,CX,dTop); g.quadraticCurveTo(CX+dW,dTop,CX+dW,dTop+16); g.lineTo(CX+dW,500); g.closePath(); g.clip();
  for(var px=CX-dW+6;px<CX+dW;px+=7){ g.beginPath(); g.moveTo(px,dTop-4); g.lineTo(px,500); g.strokeStyle='rgba(30,18,8,.4)'; g.lineWidth=1.3; g.stroke(); }
  g.restore();

  /* ---------- small windows ---------- */
  function wopen(cy,s){
    var w2=11*s,h2=13*s;
    g.fillStyle='#fbf8ee'; g.fillRect(CX-w2-3,cy-h2-3,(w2+3)*2,(h2+3)*2);
    g.fillStyle='#3b2c20'; g.fillRect(CX-w2,cy-h2,w2*2,h2*2);
    g.fillStyle='rgba(120,170,200,.35)'; g.fillRect(CX-w2+1,cy-h2+1,w2*2-2,h2-2);
    g.strokeStyle='rgba(90,72,48,.8)'; g.lineWidth=1.6; g.strokeRect(CX-w2,cy-h2,w2*2,h2*2);
  }
  wopen(402,1); wopen(348,.9); wopen(300,.82);

  /* ---------- wooden collar under the cap ---------- */
  var cTop=212,cBot=234;
  poly([[CX-76,cTop],[CX+76,cTop],[CX+72,cBot],[CX-72,cBot]]);
  g.fillStyle=lg(CX-76,0,CX+76,0,[[0,'#6b4526'],[.45,'#54331a'],[1,'#3a2210']]); g.fill();
  g.strokeStyle='rgba(30,18,8,.6)'; g.lineWidth=1.6; g.stroke();
  for(var vx=CX-68;vx<CX+72;vx+=11){
    g.beginPath(); g.moveTo(vx,cTop+1); g.lineTo(vx-1,cBot-1);
    g.strokeStyle='rgba(140,100,60,.35)'; g.lineWidth=2; g.stroke();
  }

  /* ---------- red domed cap ---------- */
  var capBase=210, capRx=79, capRy=104, crown=capBase-capRy;
  function domePath(rx,ry,base){
    g.beginPath();
    g.moveTo(CX-rx,base);
    g.bezierCurveTo(CX-rx, base-ry*0.62, CX-rx*0.58, base-ry, CX, base-ry);
    g.bezierCurveTo(CX+rx*0.58, base-ry, CX+rx, base-ry*0.62, CX+rx, base);
    g.closePath();
  }
  /* brim */
  ell(CX,capBase+3,capRx+5,15,lg(CX-capRx,capBase,CX+capRx,capBase,[[0,'#b03a20'],[.5,'#8e2b16'],[1,'#6d1f0f']]));
  /* dome body */
  domePath(capRx,capRy,capBase);
  g.fillStyle=lg(CX-capRx,0,CX+capRx,0,[[0,'#ef6a45'],[.22,'#dd4f30'],[.55,'#c33d22'],[.8,'#a5311a'],[1,'#82250f']]);
  g.fill();
  g.save(); domePath(capRx,capRy,capBase); g.clip();
  /* stepped plank rings */
  for(var k=1;k<=7;k++){
    var t2=k/7.8, rxr=capRx*(1-Math.pow(t2,1.9))+capRx*0.03, ryr=capRy*0.115;
    var cyr=capBase-capRy*Math.pow(t2,1.35)*0.94;
    g.beginPath(); g.ellipse(CX,cyr+2.2,rxr,ryr,0,0,Math.PI);
    g.strokeStyle='rgba(104,26,10,.42)'; g.lineWidth=4.2; g.stroke();
    g.beginPath(); g.ellipse(CX,cyr-1.4,rxr,ryr,0,0,Math.PI);
    g.strokeStyle='rgba(255,186,150,.34)'; g.lineWidth=2.6; g.stroke();
  }
  /* radial seams */
  for(var a=-88;a<=88;a+=16){
    var rad=a*Math.PI/180;
    g.beginPath(); g.moveTo(CX+Math.sin(rad)*4,capBase-capRy+6);
    g.quadraticCurveTo(CX+Math.sin(rad)*capRx*0.55,capBase-capRy*0.55,CX+Math.sin(rad)*capRx*0.99,capBase-1);
    g.strokeStyle='rgba(110,28,12,.26)'; g.lineWidth=1.7; g.stroke();
  }
  /* highlight + shadow on the dome */
  g.fillStyle=lg(CX-capRx,0,CX-capRx*0.15,0,[[0,'rgba(255,220,200,.34)'],[1,'rgba(255,220,200,0)']]);
  g.fillRect(CX-capRx,capBase-capRy,capRx*0.9,capRy+6);
  g.fillStyle=lg(CX+capRx*0.15,0,CX+capRx,0,[[0,'rgba(80,20,8,0)'],[1,'rgba(80,20,8,.34)']]);
  g.fillRect(CX,capBase-capRy,capRx,capRy+6);
  g.restore();
  /* crown knob */
  ell(CX,capBase-capRy+2,7,6,lg(CX-7,capBase-capRy-4,CX+7,capBase-capRy+8,[[0,'#f0b9a0'],[1,'#b8482c']]));

  /* ---------- sails ---------- */
  var HUB=[CX,238], LEN=200;
  var angles=[-40,50,140,230];
  function sailPanel(L0,L1,off,hgt){
    /* lattice panel: two rails + cross bars */
    g.fillStyle='rgba(236,241,243,.96)';
    g.beginPath(); g.moveTo(L0,-off); g.lineTo(L1,-off); g.lineTo(L1-3,-off-hgt); g.lineTo(L0+2,-off-hgt+2); g.closePath(); g.fill();
    g.strokeStyle='rgba(140,155,162,.85)'; g.lineWidth=1.6; g.stroke();
    for(var t=L0+9;t<L1-4;t+=12){
      g.beginPath(); g.moveTo(t,-off-1); g.lineTo(t-1,-off-hgt+1);
      g.strokeStyle='rgba(214,224,228,.95)'; g.lineWidth=4; g.stroke();
      g.beginPath(); g.moveTo(t,-off-1); g.lineTo(t-1,-off-hgt+1);
      g.strokeStyle='rgba(150,164,170,.45)'; g.lineWidth=1; g.stroke();
    }
    /* inner longitudinal rails */
    for(var q=0;q<2;q++){
      var yq=-off-hgt*(0.36+q*0.34);
      g.beginPath(); g.moveTo(L0+1,yq); g.lineTo(L1-2,yq-1);
      g.strokeStyle='rgba(226,234,237,.95)'; g.lineWidth=4.2; g.stroke();
      g.beginPath(); g.moveTo(L0+1,yq); g.lineTo(L1-2,yq-1);
      g.strokeStyle='rgba(150,164,170,.4)'; g.lineWidth=1; g.stroke();
    }
  }
  for(var s=0;s<4;s++){
    var ang=angles[s]*Math.PI/180;
    g.save(); g.translate(HUB[0],HUB[1]); g.rotate(ang);
    /* spar */
    g.beginPath(); g.moveTo(6,-5); g.lineTo(LEN,-3.4); g.lineTo(LEN,3.4); g.lineTo(6,5); g.closePath();
    g.fillStyle=lg(0,-5,0,5,[[0,'#fbfdfd'],[.45,'#e8eef0'],[1,'#b9c6cb']]); g.fill();
    g.strokeStyle='rgba(130,146,152,.8)'; g.lineWidth=1.4; g.stroke();
    sailPanel(0.30*LEN, LEN-2, 5, 30);
    g.restore();
  }
  /* hub cross */
  g.save(); g.translate(HUB[0],HUB[1]);
  g.fillStyle=lg(-18,-18,18,18,[[0,'#fdfefe'],[.5,'#e6ecee'],[1,'#b6c3c8']]);
  for(var h=0;h<2;h++){
    g.save(); g.rotate(h*Math.PI/2);
    g.beginPath(); g.moveTo(-22,-7); g.quadraticCurveTo(0,-10,22,-7); g.lineTo(22,7); g.quadraticCurveTo(0,10,-22,7); g.closePath(); g.fill();
    g.strokeStyle='rgba(130,146,152,.75)'; g.lineWidth=1.5; g.stroke();
    g.restore();
  }
  ell(0,0,10,10,lg(-10,-10,10,10,[[0,'#ffffff'],[1,'#c2ced3']]));
  g.strokeStyle='rgba(120,136,142,.85)'; g.lineWidth=1.6; g.beginPath(); g.arc(0,0,10,0,7); g.stroke();
  ell(0,0,3.6,3.6,'#9fb0b6');
  g.restore();

  /* ---------- painted grain ---------- */
  for(var n=0;n<2200;n++){
    var nx=rnd()*W, ny=rnd()*H;
    g.fillStyle='rgba(255,255,255,'+(rnd()*0.045)+')'; g.fillRect(nx,ny,1,1);
    g.fillStyle='rgba(96,78,52,'+(rnd()*0.04)+')'; g.fillRect(W-nx,H-ny,1,1);
  }

  var im=new Image();
  im.onload=function(){ IMGS.windmill=im; try{window.dirty=true;}catch(e){} try{frame(performance.now());}catch(e){} };
  im.src=cv.toDataURL('image/png');
  window.__mzWM2=cv;
  window.__mzStage63=1;
  return 'ok63v2';
})();


/* stage64: windmill sails pulled in so they no longer cross the house roof */
/* stage64: painted farmhouse + windmill sails pulled in */
(function(){
  var CX=186, LEN=170;
  (function(){
    var W=351,H=520;
    var cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    var g=cv.getContext('2d'); var seed=771113;
    function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
    function lg(x0,y0,x1,y1,st){ var gr=g.createLinearGradient(x0,y0,x1,y1); for(var i=0;i<st.length;i++)gr.addColorStop(st[i][0],st[i][1]); return gr; }
    function ell(x,y,rx,ry,fill,rot){ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,7); if(fill){g.fillStyle=fill; g.fill();} }
    function poly(pts){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]); g.closePath(); }
    var mg=lg(0,462,0,512,[[0,'#8dbf4a'],[1,'#5f9430']]);
    ell(CX,494,112,26,mg);
    for(var i=0;i<80;i++){ var a=rnd()*6.283, rr=0.55+rnd()*0.45;
      var gx=CX+Math.cos(a)*112*rr, gy=494+Math.sin(a)*26*rr;
      g.beginPath(); g.moveTo(gx,gy+5); g.quadraticCurveTo(gx+2,gy-2,gx+5+rnd()*2,gy-7-rnd()*4);
      g.strokeStyle='rgba(96,150,52,'+(0.45+rnd()*0.4)+')'; g.lineWidth=2+rnd()*1.6; g.stroke(); }
    for(var r=0;r<9;r++){ var ra=rnd()*6.283, rx2=CX+Math.cos(ra)*100, ry2=494+Math.sin(ra)*22;
      ell(rx2,ry2,5+rnd()*3,3.5+rnd()*2,lg(rx2-4,ry2-3,rx2+4,ry2+3,[[0,'#c9c3b4'],[1,'#8e887a']])); }
    var BOT=502, TOP=212, bw=88, tw=66;
    function hw(y){ var t=(BOT-y)/(BOT-TOP); if(t<0)t=0; if(t>1)t=1; return bw+(tw-bw)*t; }
    g.beginPath(); g.moveTo(CX-bw,BOT);
    for(var y=BOT;y>=TOP;y-=8){ g.lineTo(CX-hw(y),y); }
    g.lineTo(CX-tw,TOP);
    for(var y2=TOP;y2<=BOT;y2+=8){ g.lineTo(CX+hw(y2),y2); }
    g.closePath();
    g.fillStyle=lg(CX-bw,0,CX+bw,0,[[0,'#fffdf6'],[.28,'#f4efe2'],[.62,'#e3dbc9'],[1,'#c3b79f']]); g.fill();
    g.save(); g.clip();
    var yy=TOP+4, row=0;
    while(yy<BOT){ var bh=13+((row%3)*3), h=hw(yy), off=(row%2)?11:0;
      g.strokeStyle='rgba(150,132,104,.42)'; g.lineWidth=1.3;
      g.beginPath(); g.moveTo(CX-h,yy); g.lineTo(CX+h,yy+Math.sin(row)*1.2); g.stroke();
      for(var bx=CX-h+off;bx<CX+h-4;bx+=24){
        g.beginPath(); g.moveTo(bx,yy+1); g.lineTo(bx+((row%2)?1:-1),yy+bh-1); g.strokeStyle='rgba(150,132,104,.30)'; g.lineWidth=1.1; g.stroke();
        g.fillStyle='rgba(255,255,248,'+(0.05+rnd()*0.10)+')'; g.fillRect(bx+2,yy+2,20,bh-4); }
      yy+=bh; row++; }
    g.fillStyle=lg(CX,0,CX+bw,0,[[0,'rgba(150,120,80,0)'],[.72,'rgba(150,118,78,.12)'],[1,'rgba(120,90,58,.34)']]); g.fillRect(CX-100,TOP-4,200,BOT-TOP+8);
    g.fillStyle=lg(CX-bw,0,CX-10,0,[[0,'rgba(255,255,248,.55)'],[1,'rgba(255,255,248,0)']]); g.fillRect(CX-100,TOP-4,110,BOT-TOP+8);
    g.fillStyle=lg(0,440,0,BOT,[[0,'rgba(96,76,46,0)'],[1,'rgba(96,76,46,.34)']]); g.fillRect(CX-100,440,200,70);
    g.restore();
    g.beginPath(); g.moveTo(CX-bw,BOT);
    for(var y3=BOT;y3>=TOP;y3-=8) g.lineTo(CX-hw(y3),y3);
    g.strokeStyle='rgba(120,100,72,.55)'; g.lineWidth=2; g.stroke();
    g.beginPath(); g.moveTo(CX+bw,BOT);
    for(var y4=BOT;y4>=TOP;y4-=8) g.lineTo(CX+hw(y4),y4);
    g.strokeStyle='rgba(110,88,60,.5)'; g.lineWidth=2; g.stroke();
    var dW=22,dTop=444;
    g.beginPath(); g.moveTo(CX-dW,500); g.lineTo(CX-dW,dTop+16); g.quadraticCurveTo(CX-dW,dTop,CX,dTop); g.quadraticCurveTo(CX+dW,dTop,CX+dW,dTop+16); g.lineTo(CX+dW,500); g.closePath();
    g.fillStyle=lg(CX-dW,0,CX+dW,0,[[0,'#7d4d24'],[.5,'#5f3617'],[1,'#43240f']]); g.fill();
    g.strokeStyle='#33200f'; g.lineWidth=2; g.stroke();
    g.save(); g.beginPath(); g.moveTo(CX-dW,500); g.lineTo(CX-dW,dTop+16); g.quadraticCurveTo(CX-dW,dTop,CX,dTop); g.quadraticCurveTo(CX+dW,dTop,CX+dW,dTop+16); g.lineTo(CX+dW,500); g.closePath(); g.clip();
    for(var px=CX-dW+6;px<CX+dW;px+=7){ g.beginPath(); g.moveTo(px,dTop-4); g.lineTo(px,500); g.strokeStyle='rgba(30,18,8,.4)'; g.lineWidth=1.3; g.stroke(); }
    g.restore();
    function wopen(cy,s){ var w2=11*s,h2=13*s;
      g.fillStyle='#fbf8ee'; g.fillRect(CX-w2-3,cy-h2-3,(w2+3)*2,(h2+3)*2);
      g.fillStyle='#3b2c20'; g.fillRect(CX-w2,cy-h2,w2*2,h2*2);
      g.fillStyle='rgba(120,170,200,.35)'; g.fillRect(CX-w2+1,cy-h2+1,w2*2-2,h2-2);
      g.strokeStyle='rgba(90,72,48,.8)'; g.lineWidth=1.6; g.strokeRect(CX-w2,cy-h2,w2*2,h2*2); }
    wopen(402,1); wopen(348,.9); wopen(300,.82);
    poly([[CX-76,212],[CX+76,212],[CX+72,234],[CX-72,234]]);
    g.fillStyle=lg(CX-76,0,CX+76,0,[[0,'#6b4526'],[.45,'#54331a'],[1,'#3a2210']]); g.fill();
    g.strokeStyle='rgba(30,18,8,.6)'; g.lineWidth=1.6; g.stroke();
    for(var vx=CX-68;vx<CX+72;vx+=11){ g.beginPath(); g.moveTo(vx,213); g.lineTo(vx-1,233);
      g.strokeStyle='rgba(140,100,60,.35)'; g.lineWidth=2; g.stroke(); }
    var capBase=210, capRx=79, capRy=104;
    function domePath(rx,ry,base){ g.beginPath(); g.moveTo(CX-rx,base);
      g.bezierCurveTo(CX-rx,base-ry*0.62,CX-rx*0.58,base-ry,CX,base-ry);
      g.bezierCurveTo(CX+rx*0.58,base-ry,CX+rx,base-ry*0.62,CX+rx,base); g.closePath(); }
    ell(CX,capBase+3,capRx+5,15,lg(CX-capRx,capBase,CX+capRx,capBase,[[0,'#b03a20'],[.5,'#8e2b16'],[1,'#6d1f0f']]));
    domePath(capRx,capRy,capBase);
    g.fillStyle=lg(CX-capRx,0,CX+capRx,0,[[0,'#ef6a45'],[.22,'#dd4f30'],[.55,'#c33d22'],[.8,'#a5311a'],[1,'#82250f']]); g.fill();
    g.save(); domePath(capRx,capRy,capBase); g.clip();
    for(var k=1;k<=7;k++){ var t2=k/7.8, rxr=capRx*(1-Math.pow(t2,1.9))+capRx*0.03, ryr=capRy*0.115;
      var cyr=capBase-capRy*Math.pow(t2,1.35)*0.94;
      g.beginPath(); g.ellipse(CX,cyr+2.2,rxr,ryr,0,0,Math.PI); g.strokeStyle='rgba(104,26,10,.42)'; g.lineWidth=4.2; g.stroke();
      g.beginPath(); g.ellipse(CX,cyr-1.4,rxr,ryr,0,0,Math.PI); g.strokeStyle='rgba(255,186,150,.34)'; g.lineWidth=2.6; g.stroke(); }
    for(var a2=-88;a2<=88;a2+=16){ var rad=a2*Math.PI/180;
      g.beginPath(); g.moveTo(CX+Math.sin(rad)*4,capBase-capRy+6);
      g.quadraticCurveTo(CX+Math.sin(rad)*capRx*0.55,capBase-capRy*0.55,CX+Math.sin(rad)*capRx*0.99,capBase-1);
      g.strokeStyle='rgba(110,28,12,.26)'; g.lineWidth=1.7; g.stroke(); }
    g.fillStyle=lg(CX-capRx,0,CX-capRx*0.15,0,[[0,'rgba(255,220,200,.34)'],[1,'rgba(255,220,200,0)']]); g.fillRect(CX-capRx,capBase-capRy,capRx*0.9,capRy+6);
    g.fillStyle=lg(CX+capRx*0.15,0,CX+capRx,0,[[0,'rgba(80,20,8,0)'],[1,'rgba(80,20,8,.34)']]); g.fillRect(CX,capBase-capRy,capRx,capRy+6);
    g.restore();
    ell(CX,capBase-capRy+2,7,6,lg(CX-7,capBase-capRy-4,CX+7,capBase-capRy+8,[[0,'#f0b9a0'],[1,'#b8482c']]));
    var HUB=[CX,238];
    var angles=[-40,50,140,230];
    function sailPanel(L0,L1,off,hgt){
      g.fillStyle='rgba(236,241,243,.96)';
      g.beginPath(); g.moveTo(L0,-off); g.lineTo(L1,-off); g.lineTo(L1-3,-off-hgt); g.lineTo(L0+2,-off-hgt+2); g.closePath(); g.fill();
      g.strokeStyle='rgba(140,155,162,.85)'; g.lineWidth=1.6; g.stroke();
      for(var t=L0+9;t<L1-4;t+=12){ g.beginPath(); g.moveTo(t,-off-1); g.lineTo(t-1,-off-hgt+1);
        g.strokeStyle='rgba(214,224,228,.95)'; g.lineWidth=4; g.stroke();
        g.beginPath(); g.moveTo(t,-off-1); g.lineTo(t-1,-off-hgt+1); g.strokeStyle='rgba(150,164,170,.45)'; g.lineWidth=1; g.stroke(); }
      for(var q=0;q<2;q++){ var yq=-off-hgt*(0.36+q*0.34);
        g.beginPath(); g.moveTo(L0+1,yq); g.lineTo(L1-2,yq-1); g.strokeStyle='rgba(226,234,237,.95)'; g.lineWidth=4.2; g.stroke();
        g.beginPath(); g.moveTo(L0+1,yq); g.lineTo(L1-2,yq-1); g.strokeStyle='rgba(150,164,170,.4)'; g.lineWidth=1; g.stroke(); }
    }
    for(var s2=0;s2<4;s2++){ var ang=angles[s2]*Math.PI/180;
      g.save(); g.translate(HUB[0],HUB[1]); g.rotate(ang);
      g.beginPath(); g.moveTo(6,-5); g.lineTo(LEN,-3.4); g.lineTo(LEN,3.4); g.lineTo(6,5); g.closePath();
      g.fillStyle=lg(0,-5,0,5,[[0,'#fbfdfd'],[.45,'#e8eef0'],[1,'#b9c6cb']]); g.fill();
      g.strokeStyle='rgba(130,146,152,.8)'; g.lineWidth=1.4; g.stroke();
      sailPanel(0.30*LEN,LEN-2,5,30);
      g.restore(); }
    g.save(); g.translate(HUB[0],HUB[1]);
    g.fillStyle=lg(-18,-18,18,18,[[0,'#fdfefe'],[.5,'#e6ecee'],[1,'#b6c3c8']]);
    for(var h2=0;h2<2;h2++){ g.save(); g.rotate(h2*Math.PI/2);
      g.beginPath(); g.moveTo(-22,-7); g.quadraticCurveTo(0,-10,22,-7); g.lineTo(22,7); g.quadraticCurveTo(0,10,-22,7); g.closePath(); g.fill();
      g.strokeStyle='rgba(130,146,152,.75)'; g.lineWidth=1.5; g.stroke(); g.restore(); }
    ell(0,0,10,10,lg(-10,-10,10,10,[[0,'#ffffff'],[1,'#c2ced3']]));
    g.strokeStyle='rgba(120,136,142,.85)'; g.lineWidth=1.6; g.beginPath(); g.arc(0,0,10,0,7); g.stroke();
    ell(0,0,3.6,3.6,'#9fb0b6');
    g.restore();
    for(var n=0;n<2200;n++){ var nx=rnd()*W, ny=rnd()*H;
      g.fillStyle='rgba(255,255,255,'+(rnd()*0.045)+')'; g.fillRect(nx,ny,1,1);
      g.fillStyle='rgba(96,78,52,'+(rnd()*0.04)+')'; g.fillRect(W-nx,H-ny,1,1); }
    cv.naturalWidth=cv.width; cv.naturalHeight=cv.height;
    IMGS.windmill=cv;
  })();

  window.__mzStage64=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
})();
/* stage67: reference-style wooden farmhouse (vertical planks, timber frame, shingle roof with edge thickness, stone base) */
(function(){
  var W=230,H=222;
  var cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  var g=cv.getContext('2d'); var seed=515151;
  function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  function lg(x0,y0,x1,y1,st){ var gr=g.createLinearGradient(x0,y0,x1,y1); for(var i=0;i<st.length;i++)gr.addColorStop(st[i][0],st[i][1]); return gr; }
  function ell(x,y,rx,ry,fill){ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); if(fill){g.fillStyle=fill; g.fill();} }
  function poly(pts,fill,stroke,lw){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]); g.closePath();
    if(fill){g.fillStyle=fill; g.fill();} if(stroke){g.strokeStyle=stroke; g.lineWidth=lw||1.4; g.stroke();} }
  function lerp(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]; }

  /* ---------- geometry ---------- */
  var N=[94,206], A=[26,172], B=[180,184], WH=66;
  var At=[26,106], Nt=[94,140], Bt=[180,118];
  var L0=[12,100], L1=[94,146], R1=[194,112];
  var R0=[48,40], R2=[142,74];

  /* ground shadow */
  var sh=g.createRadialGradient(104,200,14,104,200,118);
  sh.addColorStop(0,'rgba(46,36,16,.38)'); sh.addColorStop(.55,'rgba(46,36,16,.16)'); sh.addColorStop(1,'rgba(46,36,16,0)');
  g.fillStyle=sh; g.beginPath(); g.ellipse(104,200,114,26,0,0,7); g.fill();

  /* ---------- walls: vertical wood planks ---------- */
  function planks(pts, dirSign, tone){
    poly(pts, tone[0]);
    g.save(); poly(pts); g.clip();
    var x0=20,x1=190;
    for(var x=x0;x<x1;x+=6){
      var shade=0.06+0.10*rnd();
      g.fillStyle='rgba('+(dirSign>0?'255,238,196':'120,84,40')+','+shade.toFixed(3)+')';
      g.fillRect(x,90,6,124);
      g.beginPath(); g.moveTo(x,90); g.lineTo(x,214);
      g.strokeStyle='rgba(112,74,32,.34)'; g.lineWidth=1.2; g.stroke();
      g.beginPath(); g.moveTo(x+1.4,90); g.lineTo(x+1.4,214);
      g.strokeStyle='rgba(255,246,214,.20)'; g.lineWidth=1; g.stroke();
    }
    /* plank end grain shadow at the bottom */
    g.fillStyle=lg(0,176,0,212,[[0,'rgba(96,64,26,0)'],[1,'rgba(96,64,26,.34)']]); g.fillRect(16,170,180,46);
    g.restore();
  }
  planks([A,N,Nt,At], 1, [lg(0,106,0,206,[[0,'#f0cf8e'],[.5,'#e5c07a'],[1,'#cfa663']])]);
  planks([N,B,Bt,Nt], -1, [lg(0,118,0,206,[[0,'#d8b273'],[.55,'#c8a065'],[1,'#a9814c']])]);

  /* ---------- stone base ---------- */
  g.save();
  poly([A,N,B,Bt,Nt,At]); g.clip();
  poly([[0,190],[230,198],[230,212],[0,204]], lg(0,190,0,212,[[0,'#cdbfa4'],[1,'#a4906f']]));
  for(var s2=0;s2<26;s2++){
    var sx=6+s2*9.2, sy=193+s2*0.44;
    ell(sx,sy+2,5.4,3.6, s2%3===0?'#b9a888':(s2%3===1?'#d3c4a6':'#a89madd'.slice(0,7)));
    ell(sx,sy+1,5.4,3.2,'rgba(255,250,236,'+(0.05+rnd()*0.10)+')');
    g.beginPath(); g.ellipse(sx,sy+2,5.4,3.6,0,0,7); g.strokeStyle='rgba(96,78,52,.34)'; g.lineWidth=1; g.stroke();
  }
  g.restore();

  /* ---------- dark timber frame ---------- */
  var TIMBER=lg(0,90,0,214,[[0,'#6b4526'],[1,'#4a2d16']]);
  /* corner posts */
  poly([[A[0]-2,At[1]],[A[0]+5,At[1]+1],[A[0]+5,N[1]],[A[0]-2,N[1]]], TIMBER, 'rgba(40,24,10,.6)',1.1);
  poly([[N[0]-4,Nt[1]],[N[0]+4,Nt[1]+1],[N[0]+4,N[1]],[N[0]-4,N[1]]], TIMBER, 'rgba(40,24,10,.6)',1.1);
  poly([[B[0]-5,Bt[1]],[B[0]+2,Bt[1]],[B[0]+2,B[1]],[B[0]-5,B[1]]], TIMBER, 'rgba(40,24,10,.6)',1.1);
  /* top plate beams under the eaves */
  poly([[A[0]-2,At[1]],[N[0],Nt[1]],[N[0],Nt[1]+5],[A[0]-2,At[1]+5]], TIMBER, 'rgba(40,24,10,.55)',1);
  poly([[N[0],Nt[1]],[B[0],Bt[1]],[B[0],Bt[1]+5],[N[0],Nt[1]+5]], TIMBER, 'rgba(40,24,10,.55)',1);
  /* sill beams */
  poly([[A[0]-2,186],[N[0],192],[N[0],198],[A[0]-2,192]], TIMBER, 'rgba(40,24,10,.5)',1);
  poly([[N[0],192],[B[0],190],[B[0],196],[N[0],198]], TIMBER, 'rgba(40,24,10,.5)',1);
  /* mid rail on the long face */
  poly([[N[0]+2,164],[B[0]-4,158],[B[0]-4,163],[N[0]+2,169]], TIMBER, 'rgba(40,24,10,.4)',1);

  /* ---------- roof ---------- */
  poly([L0,R0,R2,L1], lg(0,40,0,146,[[0,'#c9542f'],[.4,'#b84627'],[1,'#93351a']]));
  g.save(); poly([L0,R0,R2,L1]); g.clip();
  var ROWS=8;
  for(var r2=0;r2<ROWS;r2++){
    var t0=r2/ROWS, t1=(r2+1)/ROWS;
    var a0=lerp(L0,R0,t0), a1=lerp(L0,R0,t1);
    var b0=lerp(L1,R2,t0), b1=lerp(L1,R2,t1);
    /* course base */
    poly([a0,b0,b1,a1], (r2%2)?'#bb4a29':'#c2532f');
    var n=12;
    for(var k=0;k<n;k++){
      var u0=k/n, u1=(k+1)/n;
      var p0=lerp(a0,b0,u0), p1=lerp(a0,b0,u1);
      var q0=lerp(a1,b1,u0), q1=lerp(a1,b1,u1);
      var tone=rnd();
      var base=(r2%2)? (tone>0.5?'#cf5c33':'#ab4023') : (tone>0.5?'#df6b3f':'#bd4d2a');
      poly([p0,p1,q1,q0], base);
      /* shingle rounded bottom */
      g.beginPath();
      g.moveTo(p0[0],p0[1]);
      g.quadraticCurveTo((p0[0]+p1[0])/2,(p0[1]+p1[1])/2+3.4,p1[0],p1[1]);
      g.strokeStyle='rgba(84,24,8,.55)'; g.lineWidth=1.6; g.stroke();
      /* highlight along the shingle's top */
      g.beginPath();
      g.moveTo(q0[0]+1,q0[1]+1);
      g.quadraticCurveTo((q0[0]+q1[0])/2,(q0[1]+q1[1])/2+2,q1[0]-1,q1[1]+1);
      g.strokeStyle='rgba(255,196,150,.34)'; g.lineWidth=1.8; g.stroke();
      /* vertical gap */
      g.beginPath(); g.moveTo(p0[0],p0[1]); g.lineTo(q0[0],q0[1]);
      g.strokeStyle='rgba(92,26,8,.42)'; g.lineWidth=1.3; g.stroke();
    }
  }
  /* light/shadow across the slope */
  g.fillStyle=lg(10,0,110,0,[[0,'rgba(255,226,190,.26)'],[1,'rgba(255,226,190,0)']]); g.fillRect(6,30,120,124);
  g.fillStyle=lg(120,0,198,0,[[0,'rgba(76,20,6,0)'],[1,'rgba(76,20,6,.34)']]); g.fillRect(112,30,90,124);
  g.restore();
  /* right slope */
  poly([L1,R2,R1], lg(0,74,0,146,[[0,'#a8401f'],[1,'#792c14']]));
  g.save(); poly([L1,R2,R1]); g.clip();
  for(var r3=0;r3<5;r3++){
    var u=r3/5;
    var s0=lerp(R2,L1,u), s1=lerp(R2,R1,u);
    g.beginPath(); g.moveTo(s0[0],s0[1]); g.lineTo(s1[0],s1[1]);
    g.strokeStyle='rgba(80,22,6,.44)'; g.lineWidth=1.7; g.stroke();
    for(var k2=0;k2<9;k2++){
      var v0=k2/9, v1=(k2+1)/9;
      var m0=lerp(s0,s1,v0), m1=lerp(s0,s1,v1);
      g.beginPath(); g.moveTo(m0[0],m0[1]); g.lineTo(m1[0],m1[1]);
      g.strokeStyle='rgba(66,18,6,.26)'; g.lineWidth=1.2; g.stroke();
    }
  }
  g.restore();
  /* ridge cap */
  poly([[R0[0]-5,R0[1]-3],[R2[0]+3,R2[1]-7],[R2[0]+7,R2[1]+4],[R0[0]+2,R0[1]+8]], lg(0,34,0,84,[[0,'#a94225'],[1,'#7d2d14']]), 'rgba(66,20,6,.6)',1.2);
  /* ROOF EDGE THICKNESS + white fascia (the reference's key read) */
  poly([[L0[0]-3,L0[1]],[L1[0],L1[1]],[L1[0],L1[1]+9],[L0[0]-3,L0[1]+9]], lg(0,100,0,156,[[0,'#7a2b13'],[1,'#521a0a']]), 'rgba(48,14,4,.6)',1.1);
  poly([[L0[0]-3,L0[1]+9],[L1[0],L1[1]+9],[L1[0],L1[1]+15],[L0[0]-3,L0[1]+15]], lg(0,109,0,162,[[0,'#fffaf0'],[1,'#e0cdaa']]), 'rgba(120,90,56,.5)',1.1);
  poly([[L1[0],L1[1]],[R1[0],R1[1]],[R1[0],R1[1]+9],[L1[0],L1[1]+9]], lg(0,112,0,156,[[0,'#6d2611'],[1,'#481708']]), 'rgba(48,14,4,.6)',1.1);
  poly([[L1[0],L1[1]+9],[R1[0],R1[1]+9],[R1[0],R1[1]+15],[L1[0],L1[1]+15]], lg(0,121,0,162,[[0,'#fdf7ea'],[1,'#d9c6a2']]), 'rgba(120,90,56,.5)',1.1);
  /* eave shadow on the walls */
  g.fillStyle=lg(0,106,0,132,[[0,'rgba(56,34,12,.42)'],[1,'rgba(56,34,12,0)']]);
  g.beginPath(); g.moveTo(A[0],At[1]+6); g.lineTo(N[0],Nt[1]+6); g.lineTo(N[0],Nt[1]+30); g.lineTo(A[0],At[1]+30); g.closePath(); g.fill();
  g.fillStyle=lg(0,118,0,144,[[0,'rgba(56,34,12,.36)'],[1,'rgba(56,34,12,0)']]);
  g.beginPath(); g.moveTo(N[0],Nt[1]+6); g.lineTo(B[0],Bt[1]+6); g.lineTo(B[0],Bt[1]+30); g.lineTo(N[0],Nt[1]+30); g.closePath(); g.fill();

  /* ---------- windows (white 2x2 frames) ---------- */
  function win(x,y,w,h){
    poly([[x-3,y-3],[x+w+3,y-3],[x+w+3,y+h+3],[x-3,y+h+3]], '#fdf8ec', 'rgba(96,70,38,.55)',1.2);
    poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]], lg(x,y,x+w,y+h,[[0,'#6f8ea2'],[1,'#3c5464']]));
    g.beginPath(); g.moveTo(x+w/2,y); g.lineTo(x+w/2,y+h); g.moveTo(x,y+h/2); g.lineTo(x+w,y+h/2);
    g.strokeStyle='rgba(252,248,238,.92)'; g.lineWidth=2.2; g.stroke();
    g.fillStyle='rgba(255,252,240,.30)'; g.fillRect(x+1,y+1,w/2-2,h/2-2);
    g.fillStyle='rgba(28,38,46,.34)'; g.fillRect(x,y,w,2.6);
  }
  win(46,138,24,20);
  win(150,146,22,19);
  /* gable window */
  poly([[78,110],[98,110],[98,126],[78,126]], '#fdf8ec', 'rgba(96,70,38,.5)',1.1);
  poly([[80,112],[96,112],[96,124],[80,124]], lg(80,112,96,124,[[0,'#6f8ea2'],[1,'#3c5464']]));
  g.beginPath(); g.moveTo(88,112); g.lineTo(88,124); g.strokeStyle='rgba(252,248,238,.9)'; g.lineWidth=1.8; g.stroke();

  /* ---------- door ---------- */
  var dL=104,dR=130,dT=150,dB=196;
  poly([[dL-5,dT-6],[dR+5,dT-6],[dR+5,dB+2],[dL-5,dB+2]], '#5a3418', 'rgba(40,22,8,.65)',1.3);
  poly([[dL,dT],[dR,dT],[dR,dB],[dL,dB]], lg(dL,0,dR,0,[[0,'#fffaf0'],[.55,'#f4ead4'],[1,'#ddcdb0']]), 'rgba(96,70,38,.5)',1.1);
  poly([[dL+4,dT+5],[dR-4,dT+5],[dR-4,dT+20],[dL+4,dT+20]], 'rgba(110,140,158,.55)');
  ell(dR-7,dT+26,2.2,2.2,'#c8a45c');

  /* ---------- deck ---------- */
  poly([[46,200],[140,200],[176,190],[82,190]], lg(0,190,0,200,[[0,'#a8703c'],[1,'#7c4e25']]), 'rgba(60,36,14,.55)',1.2);
  for(var d2=0;d2<5;d2++){
    var dy=192+d2*2;
    g.beginPath(); g.moveTo(46+d2*8,200-d2*2); g.lineTo(140+d2*8,200-d2*2);
    g.strokeStyle='rgba(50,28,10,.35)'; g.lineWidth=1.1; g.stroke();
  }

  /* grass tufts */
  for(var q=0;q<22;q++){
    var gx=22+rnd()*186, gy=194+rnd()*14;
    g.beginPath(); g.moveTo(gx,gy+6); g.quadraticCurveTo(gx+2,gy-1,gx+5,gy-8);
    g.strokeStyle='rgba(96,150,52,'+(0.40+rnd()*0.4)+')'; g.lineWidth=2+rnd()*1.3; g.stroke();
  }
  for(var n2=0;n2<1200;n2++){
    g.fillStyle='rgba(255,255,255,'+(rnd()*0.035)+')'; g.fillRect(rnd()*W,rnd()*H,1,1);
    g.fillStyle='rgba(96,70,40,'+(rnd()*0.03)+')'; g.fillRect(rnd()*W,rnd()*H,1,1);
  }

  function fix(c){ c.naturalWidth=c.width; c.naturalHeight=c.height; return c; }
  var mir=document.createElement('canvas'); mir.width=W; mir.height=H;
  var mg=mir.getContext('2d'); mg.translate(W,0); mg.scale(-1,1); mg.drawImage(cv,0,0);
  fix(cv); fix(mir);
  IMGS.h_dl=cv; IMGS.h_dr=mir; IMGS.h_ul=cv; IMGS.h_ur=mir;
  window.__mzStage67=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
  return 'ok67';
})();
/* stage68: painted scenery trees (apple / orange / blossom) in the reference's painted style */
(function(){
  if(window.__mzStage68) return 'already';
  var W=120,H=150;
  function mk(){ var cv=document.createElement('canvas'); cv.width=W; cv.height=H; cv.naturalWidth=W; cv.naturalHeight=H; return cv; }
  function ell(g,x,y,rx,ry,c){ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,rx,ry,0,0,6.2832); g.fill(); }
  function blob(g,x,y,r,c1,c2){ var gr=g.createRadialGradient(x-r*.35,y-r*.45,r*.12,x,y,r*1.06); gr.addColorStop(0,c1); gr.addColorStop(1,c2); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill(); }
  function trunk(g,cx,topW,botW,topY,botY,c1,c2){
    g.beginPath(); g.moveTo(cx-topW/2,topY); g.lineTo(cx+topW/2,topY);
    g.quadraticCurveTo(cx+botW*1.15/2,botY-(botY-topY)*.4,cx+botW/2,botY);
    g.lineTo(cx-botW/2,botY);
    g.quadraticCurveTo(cx-botW*1.15/2,botY-(botY-topY)*.4,cx-topW/2,topY);
    g.closePath();
    var gr=g.createLinearGradient(cx-botW/2,0,cx+botW/2,0);
    gr.addColorStop(0,c1); gr.addColorStop(.55,c2); gr.addColorStop(1,'#3a2412');
    g.fillStyle=gr; g.fill(); g.strokeStyle='rgba(35,20,8,.55)'; g.lineWidth=1.2; g.stroke();
  }
  function dapple(g,cx,cy,r,color,al,n,seed){
    var s=seed||1;
    for(var i=0;i<n;i++){
      s=(s*1103515245+12345)%2147483647;
      var a=(s%1000)/1000*6.2832, d=Math.sqrt(((s>>7)%1000)/1000)*r*.82;
      g.globalAlpha=al; ell(g,cx+Math.cos(a)*d,cy+Math.sin(a)*d*.9,r*(.10+((s>>3)%7)/70),r*(.07+((s>>5)%5)/90),color); g.globalAlpha=1;
    }
  }
  function base(g){ ell(g,W*.5,H-4,W*.30,7,'rgba(20,60,20,.20)'); ell(g,W*.5,H-3,W*.20,4,'rgba(20,60,20,.16)'); }
  function canopy(g,cx,cy,r,hi,mid,lo){
    var cl=[[0,-.46,.44],[-.50,-.22,.42],[.50,-.20,.42],[-.34,.20,.40],[.36,.18,.40],[0,.02,.52],[-.14,-.62,.30],[.16,-.64,.28]];
    for(var i=0;i<cl.length;i++){
      var x=cx+cl[i][0]*r, y=cy+cl[i][1]*r, rr=cl[i][2]*r;
      blob(g,x,y,rr,hi,mid);
    }
    blob(g,cx,cy+r*.10,r*.62,mid,lo);
    for(var i=0;i<cl.length;i++){
      var x=cx+cl[i][0]*r, y=cy+cl[i][1]*r, rr=cl[i][2]*r;
      if(cl[i][1]>-.1){ var gg=g.createRadialGradient(x,y-rr*.2,rr*.1,x,y+rr*.5,rr*1.05); gg.addColorStop(0,'rgba(30,70,20,0)'); gg.addColorStop(1,'rgba(24,58,16,.55)'); g.fillStyle=gg; g.beginPath(); g.arc(x,y,rr,0,6.2832); g.fill(); }
    }
    dapple(g,cx-r*.18,cy-r*.30,r,hi,.55,24,17);
    dapple(g,cx+r*.12,cy+r*.16,r,lo,.35,18,29);
    g.strokeStyle='rgba(22,48,14,.20)'; g.lineWidth=2; g.beginPath(); g.arc(cx,cy+r*.14,r*.88,Math.PI*.18,Math.PI*.82); g.stroke();
  }
  function fruit(g,cx,cy,r,col,glow,n,seed){
    var s=seed;
    for(var i=0;i<n;i++){
      s=(s*1103515245+12345)%2147483647;
      var a=(s%1000)/1000*6.2832, d=Math.sqrt(((s>>7)%1000)/1000)*r*.62;
      var fx=cx+Math.cos(a)*d, fy=cy+Math.sin(a)*d*.78+r*.10;
      ell(g,fx,fy,r*.085+1.4,r*.085+1.4,col);
      ell(g,fx-r*.03,fy-r*.035,r*.028,r*.026,glow);
    }
  }
  function makeTree(kind){
    var cv=mk(), g=cv.getContext('2d');
    base(g);
    trunk(g,W*.5,7,13,H*.54,H-3,'#7d5a36','#5a3d22');
    g.strokeStyle='rgba(48,28,12,.45)'; g.lineWidth=1.1;
    g.beginPath(); g.moveTo(W*.5-2,H*.62); g.lineTo(W*.5-1,H*.86); g.stroke();
    g.beginPath(); g.moveTo(W*.5+3,H*.66); g.lineTo(W*.5+2,H*.9); g.stroke();
    if(kind==='blossom'){
      canopy(g,W*.5,H*.40,45,'#ffd6e6','#f0a8c6','#c2688f');
      dapple(g,W*.5,H*.40,45,'#fff0f6',.45,20,71);
      fruit(g,W*.5,H*.42,45,'#fdf6ff','#ffffff',15,53);
    } else if(kind==='orange'){
      canopy(g,W*.5,H*.40,45,'#a6e05a','#63b031','#2f6f1c');
      fruit(g,W*.5,H*.42,45,'#f2911c','#ffd08a',11,37);
    } else {
      canopy(g,W*.5,H*.40,45,'#9fdd52','#5aa72c','#2c6a1a');
      fruit(g,W*.5,H*.42,45,'#d8392a','#ff9a86',10,23);
    }
    return cv;
  }
  try{ IMGS.tree_apple=makeTree('apple'); IMGS.tree_orange=makeTree('orange'); IMGS.tree_blossom=makeTree('blossom'); }catch(e){}
  window.__mzStage68=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
  return 'ok68';
})();
/* stage69: painted wooden fences (darker posts with caps and grain, two rails with edge light) */
(function(){
  if(window.__mzStage69) return 'already';
  if(typeof window.fenceRun!=='function') return 'nofence';
  function rrectPath(g,x,y,w,h,r){
    r=Math.min(r,w/2,h/2);
    g.beginPath();
    g.moveTo(x+r,y); g.lineTo(x+w-r,y); g.quadraticCurveTo(x+w,y,x+w,y+r);
    g.lineTo(x+w,y+h-r); g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    g.lineTo(x+r,y+h); g.quadraticCurveTo(x,y+h,x,y+h-r);
    g.lineTo(x,y+r); g.quadraticCurveTo(x,y,x+r,y); g.closePath();
  }
  function shade(c,f){
    var m=/^#([0-9a-f]{6})$/i.exec(c); if(!m) return c;
    var n=parseInt(m[1],16), r=(n>>16)&255, gg=(n>>8)&255, b=n&255;
    function q(v){ v=Math.round(f<1? v*f : v+(255-v)*(f-1)); return Math.max(0,Math.min(255,v)); }
    return 'rgb('+q(r)+','+q(gg)+','+q(b)+')';
  }
  function bambooRun(g,a,b,n,post,rail,hgt){
    var pts=[]; for(var i=0;i<=n;i++) pts.push([a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n]);
    var stalk=shade(rail,.92), stalkDark=shade(post,.85), hi=shade(rail,1.18);
    for(var li=0; li<2; li++){
      var lvl=[.34,.74][li];
      g.beginPath(); pts.forEach(function(p,i){ i? g.lineTo(p[0],p[1]-hgt*lvl) : g.moveTo(p[0],p[1]-hgt*lvl); });
      g.lineCap='round';
      g.strokeStyle='rgba(70,44,12,.42)'; g.lineWidth=3.2; g.stroke();
      g.strokeStyle=stalk; g.lineWidth=2.0; g.stroke();
      g.strokeStyle=hi; g.lineWidth=.7; g.stroke();
      g.lineCap='butt';
    }
    for(var i=0;i<pts.length-1;i++){
      var p=pts[i], q=pts[i+1];
      g.strokeStyle='rgba(70,44,12,.40)'; g.lineWidth=2.6; g.lineCap='round';
      g.beginPath(); g.moveTo(p[0],p[1]-hgt*.94); g.lineTo(q[0],q[1]-hgt*.06); g.stroke();
      g.beginPath(); g.moveTo(p[0],p[1]-hgt*.06); g.lineTo(q[0],q[1]-hgt*.94); g.stroke();
      g.strokeStyle=stalk; g.lineWidth=1.5;
      g.beginPath(); g.moveTo(p[0],p[1]-hgt*.94); g.lineTo(q[0],q[1]-hgt*.06); g.stroke();
      g.beginPath(); g.moveTo(p[0],p[1]-hgt*.06); g.lineTo(q[0],q[1]-hgt*.94); g.stroke();
      g.lineCap='butt';
    }
    pts.forEach(function(p){
      g.save();
      g.fillStyle='rgba(30,16,6,.16)'; g.beginPath(); g.ellipse(p[0],p[1]+1,3.0,1.4,0,0,6.2832); g.fill();
      var gr=g.createLinearGradient(p[0]-1.5,0,p[0]+1.5,0);
      gr.addColorStop(0,hi); gr.addColorStop(.5,stalk); gr.addColorStop(1,stalkDark);
      g.fillStyle=gr; rrectPath(g,p[0]-1.5,p[1]-hgt-2.2,3.0,hgt+2.2,1.2); g.fill();
      g.strokeStyle='rgba(70,44,12,.45)'; g.lineWidth=.7; g.stroke();
      g.strokeStyle='rgba(80,52,16,.35)'; g.lineWidth=.8;
      g.beginPath(); g.moveTo(p[0]-1.3,p[1]-hgt*.62); g.lineTo(p[0]+1.3,p[1]-hgt*.62); g.stroke();
      g.restore();
    });
  }
  window.fenceRun=function(g,a,b,n,post,rail,hgt){
    hgt=hgt||12;
    if(post==='#a8733a'){ bambooRun(g,a,b,n,post,rail,hgt); return; }
    var pts=[]; for(var i=0;i<=n;i++) pts.push([a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n]);
    var dark=shade(post,.62), lite=shade(rail,1.25);
    for(var li=0; li<2; li++){
      var lvl=[.36,.78][li];
      g.beginPath(); pts.forEach(function(p,i){ i? g.lineTo(p[0],p[1]-hgt*lvl) : g.moveTo(p[0],p[1]-hgt*lvl); });
      g.lineCap='round';
      g.strokeStyle='rgba(58,30,12,.55)'; g.lineWidth=4.2; g.stroke();
      g.strokeStyle=rail; g.lineWidth=3.0; g.stroke();
      g.strokeStyle=lite; g.lineWidth=1.1; g.stroke();
      g.lineCap='butt';
    }
    pts.forEach(function(p){
      g.save();
      g.fillStyle='rgba(30,16,6,.18)'; g.beginPath(); g.ellipse(p[0],p[1]+1.2,4.2,1.7,0,0,6.2832); g.fill();
      rrectPath(g,p[0]-2.3,p[1]-hgt-2.6,4.6,hgt+2.6,1.4);
      var gr=g.createLinearGradient(p[0]-2.3,0,p[0]+2.3,0);
      gr.addColorStop(0,lite); gr.addColorStop(.45,post); gr.addColorStop(1,dark);
      g.fillStyle=gr; g.fill();
      g.strokeStyle='rgba(52,26,10,.55)'; g.lineWidth=.9; g.stroke();
      rrectPath(g,p[0]-2.9,p[1]-hgt-3.6,5.8,2.4,.9);
      g.fillStyle=shade(post,1.08); g.fill(); g.strokeStyle='rgba(52,26,10,.5)'; g.lineWidth=.8; g.stroke();
      g.restore();
    });
  };
  window.__mzStage69=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
  return 'ok69';
})();
/* stage70: motion pass — crops sway, animals idle and bob, chickens hop-walk */
(function(){
  if(window.__mzStage70) return 'already';
  if(typeof window.imgC!=='function'||typeof window.imgB!=='function') return 'nohooks';
  var _imgC=window.imgC, _imgB=window.imgB;
  function now2(){ return performance.now()/1000; }
  window.imgC=function(n,cx,cy,w,fy){
    var i=IMGS[n]; if(!i||!i.naturalWidth){ return; }
    var h=w*i.naturalHeight/i.naturalWidth;
    var t=now2();
    var s=Math.sin(t*1.5+cx*0.05+cy*0.021);
    var ang=s*0.02;
    var sc=1+0.006*Math.sin(t*2.1+cx*0.08);
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(ang); ctx.scale(sc,sc);
    ctx.drawImage(i,-w/2,-fy*h,w,h);
    ctx.restore();
  };
  window.imgB=function(n,cx,by,w){
    var i=IMGS[n]; if(!i||!i.naturalWidth) return;
    var animal=(n==='cow'||n.indexOf('a_')===0);
    if(!animal){ return _imgB(n,cx,by,w); }
    var h=w*i.naturalHeight/i.naturalWidth, t=now2();
    var seed=cx*0.13+by*0.07;
    var hen=(n.indexOf('hen')>=0||n.indexOf('chick')>=0);
    var hop=Math.max(0,Math.sin(t*(hen?2.9:1.9)+seed));
    var sway=Math.sin(t*(hen?1.7:0.9)+seed);
    var dx=sway*w*(hen?0.09:0.035);
    var dy=-hop*w*(hen?0.05:0.02);
    var br=1+0.014*Math.sin(t*1.6+seed);
    ctx.save(); ctx.translate(cx+dx,by+dy); ctx.scale(1,br);
    ctx.drawImage(i,-w/2,-h,w,h);
    ctx.restore();
  };
  window.__mzStage70=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
  return 'ok70';
})();
/* stage71: coin pops on harvest and animal collection, drawn in world space */
(function(){
  if(window.__mzStage71) return 'already';
  if(typeof window.frame!=='function') return 'noframe';
  var coins=[];
  window.__mzCoins=function(wx,wy,n){
    n=n||7;
    for(var i=0;i<n;i++){
      coins.push({x:wx+(Math.random()-.5)*16, y:wy-6, vx:(Math.random()-.5)*46, vy:-70-Math.random()*70, t:0, life:.85+Math.random()*.35, r:4.6+Math.random()*1.6, sp:Math.random()*6.28});
    }
    if(coins.length>90) coins.splice(0,coins.length-90);
  };
  function drawCoin(g,x,y,r,sp){
    var w=Math.abs(Math.cos(sp))*r+r*.35;
    var gr=g.createRadialGradient(x-w*.3,y-r*.35,r*.1,x,y,r*1.15);
    gr.addColorStop(0,'#fff6b0'); gr.addColorStop(.5,'#ffd23a'); gr.addColorStop(1,'#c88a08');
    g.fillStyle=gr; g.beginPath(); g.ellipse(x,y,w,r,0,0,6.2832); g.fill();
    g.strokeStyle='rgba(120,72,0,.55)'; g.lineWidth=.9; g.stroke();
    if(w>r*.55){ g.fillStyle='rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x-w*.22,y-r*.30,w*.22,r*.26,0,0,6.2832); g.fill(); }
  }
  var _frame=window.frame;
  window.frame=function(ts){
    _frame(ts);
    if(!coins.length) return;
    var dt=1/60;
    try{
      ctx.save();
      ctx.translate(W/2,H/2); ctx.scale(cam.s,cam.s); ctx.translate(-cam.x,-cam.y);
      for(var i=coins.length-1;i>=0;i--){
        var c=coins[i]; c.t+=dt; c.vy+=210*dt; c.x+=c.vx*dt; c.y+=c.vy*dt;
        if(c.t>c.life){ coins.splice(i,1); continue; }
        ctx.globalAlpha=Math.min(1,(c.life-c.t)*2.6);
        drawCoin(ctx,c.x,c.y,c.r,c.sp+c.t*11);
      }
      ctx.globalAlpha=1; ctx.restore();
    }catch(e){ coins.length=0; }
  };
  var _harvest=window.harvestAt;
  if(typeof _harvest==='function'){
    window.harvestAt=function(i,bulk){
      var ok=_harvest.apply(this,arguments);
      if(ok!==false){ try{ var t=plotXY(i), p=iso(t[0]+.5,t[1]+.5); window.__mzCoins(p[0],p[1],8); }catch(e){} }
      return ok;
    };
  }
  var _collect=window.animalCollect;
  if(typeof _collect==='function'){
    window.animalCollect=function(k,q){
      var ok=_collect.apply(this,arguments);
      if(ok!==false){ try{ var a=S.animals[k], p=iso(a.x,a.y); window.__mzCoins(p[0],p[1]-14,6); }catch(e){} }
      return ok;
    };
  }
  window.__mzStage71=1;
  try{ window.dirty=true; }catch(e){}
  try{ frame(performance.now()); }catch(e){}
  return 'ok71';
})();

;
/* stage74: full-window canvas, reference zoom, grass #6CB915, ridged diamond plots, farmer scale */
(function(){
  if(window.__mzStage74) return 'already';
  var st=document.createElement('style');
  st.textContent='#app{max-width:none!important}#boot{max-width:none!important}html,body{background:#6CB915}';
  (document.head||document.documentElement).appendChild(st);
  var GRASS='#6CB915';
  function mkGrass(){
    var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d');
    g.fillStyle=GRASS; g.fillRect(0,0,64,64);
    for(var i=0;i<110;i++){ g.fillStyle='rgba(88,168,14,'+(0.05+Math.random()*0.09).toFixed(3)+')'; g.fillRect(Math.random()*64,Math.random()*64,2,5+Math.random()*4); }
    for(var j=0;j<50;j++){ g.fillStyle='rgba(132,205,44,'+(0.05+Math.random()*0.08).toFixed(3)+')'; g.fillRect(Math.random()*64,Math.random()*64,1,4); }
    return c;
  }
  function mkSoil(){
    var w=100,h=76,c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d');
    function dia(k){ g.beginPath(); g.moveTo(w/2,h*(1-k)/2); g.lineTo(w/2+w*k/2,h/2); g.lineTo(w/2,h/2+h*k/2); g.lineTo(w/2-w*k/2,h/2); g.closePath(); }
    dia(1); g.fillStyle=GRASS; g.fill();
    g.save(); dia(0.9); g.clip();
    g.fillStyle='rgb(55,32,0)'; g.fillRect(0,0,w,h);
    g.translate(w/2,h/2); g.rotate(-0.32); g.translate(-w,-h/2);
    for(var x=-w;x<2*w;x+=8){
      g.fillStyle='rgb(100,76,38)'; g.fillRect(x,0,4,h*2);
      g.fillStyle='rgba(55,32,0,.9)'; g.fillRect(x+4,0,4,h*2);
    }
    g.restore();
    dia(1); g.strokeStyle='rgba(50,80,10,.45)'; g.lineWidth=1.6; g.stroke();
    var im=new Image(); im.src=c.toDataURL('image/png'); return im;
  }
  function paint(){
    try{
      var cv=document.getElementById('cv'); if(!cv) return;
      var ctx=cv.getContext('2d');
      if(ctx && !ctx.__mzPat){
        var proto=Object.getPrototypeOf(ctx), d=Object.getOwnPropertyDescriptor(proto,'fillStyle');
        if(d&&d.set){
          var pat=ctx.createPattern(mkGrass(),'repeat');
          Object.defineProperty(ctx,'fillStyle',{configurable:true,
            get:function(){ return d.get.call(this); },
            set:function(v){ var isP=false; try{ isP=!!(v&&typeof v==='object'&&v.constructor&&String(v.constructor.name)==='CanvasPattern'); }catch(e){} if(isP){ d.set.call(this,pat); } else { d.set.call(this,v); } }});
          ctx.__mzPat=1;
        }
      }
      if(typeof IMGS!=='undefined'&&IMGS&&!window.__mzSoil){ IMGS.soil=mkSoil(); window.__mzSoil=1; }
      if(typeof window.drawFarmer==='function'&&!window.drawFarmer.__mz){
        var orig=window.drawFarmer, K=0.8;
        var wf=function(x,y){ var c=ctx; c.save(); c.translate(x,y); c.scale(K,K); c.translate(-x,-y); try{ orig.call(this,x,y); }finally{ c.restore(); } };
        wf.__mz=1; window.drawFarmer=wf;
      }
    }catch(e){ window.__mzErr=String(e&&e.message||e); }
  }
  function kick(){
    paint();
    var cv=document.getElementById('cv'); if(!cv) return;
    var r=cv.getBoundingClientRect();
    if(Math.abs(r.width-(window.__mzW||0))>1||Math.abs(r.height-(window.__mzH||0))>1){
      window.__mzW=r.width; window.__mzH=r.height;
      try{ dispatchEvent(new Event('resize')); }catch(e){}
    }
    if(!window.__mzZoomed){
      var o=document.getElementById('zOut');
      if(o){ o.click(); o.click(); window.__mzZoomed=1; }
    }
  }
  setTimeout(kick,80); setTimeout(kick,700); setTimeout(kick,1800);
  addEventListener('resize',function(){ setTimeout(kick,60); });
  window.__mzStage74=1;
  return 'ok74';
})();

;
/* stage75: thin fences + repainted windmill */
(function(){
  if(window.__mzStage75) return 'already';
  function mkMill(){
    var W=124,H=160,c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    var cx=W/2, base=H-10;
    g.save();
    g.fillStyle='rgba(40,30,10,.22)'; g.beginPath(); g.ellipse(cx, base+2, 34, 9, 0, 0, 7); g.fill();
    // body (tapered tower)
    var bt=base, tt=base-84, bw=24, tw=16;
    var grd=g.createLinearGradient(cx-bw,0,cx+bw,0);
    grd.addColorStop(0,'#ffffff'); grd.addColorStop(.55,'#f2ece0'); grd.addColorStop(1,'#cfc6b2');
    g.beginPath(); g.moveTo(cx-bw,bt); g.lineTo(cx-tw,tt); g.lineTo(cx+tw,tt); g.lineTo(cx+bw,bt); g.closePath();
    g.fillStyle=grd; g.fill(); g.strokeStyle='rgba(90,74,50,.55)'; g.lineWidth=1.6; g.stroke();
    // base skirt
    g.fillStyle='#e3dccb'; g.beginPath(); g.ellipse(cx,bt, bw+3, 7, 0, 0, 7); g.fill(); g.strokeStyle='rgba(90,74,50,.45)'; g.lineWidth=1.4; g.stroke();
    // gallery
    g.fillStyle='#b98d54'; g.fillRect(cx-tw-6, tt+26, (tw+6)*2, 4);
    g.strokeStyle='rgba(80,54,20,.6)'; g.lineWidth=1; g.strokeRect(cx-tw-6, tt+26, (tw+6)*2, 4);
    // door
    g.fillStyle='#8a6a3a'; g.beginPath(); g.moveTo(cx-5,bt); g.lineTo(cx-5,bt-14); g.quadraticCurveTo(cx,bt-20,cx+5,bt-14); g.lineTo(cx+5,bt); g.closePath(); g.fill();
    g.strokeStyle='rgba(70,45,15,.7)'; g.lineWidth=1; g.stroke();
    // cap
    g.beginPath(); g.moveTo(cx-tw-3,tt+2); g.quadraticCurveTo(cx, tt-24, cx+tw+3, tt+2); g.closePath();
    var cg=g.createLinearGradient(0,tt-20,0,tt+2); cg.addColorStop(0,'#e05a4a'); cg.addColorStop(1,'#a8332a');
    g.fillStyle=cg; g.fill(); g.strokeStyle='rgba(90,20,14,.6)'; g.lineWidth=1.4; g.stroke();
    // sails
    var hx=cx, hy=tt-8;
    g.save(); g.translate(hx,hy);
    for(var i=0;i<4;i++){
      g.save(); g.rotate(i*Math.PI/2 + 0.35);
      g.fillStyle='#f7f3e6'; g.strokeStyle='rgba(90,74,50,.75)'; g.lineWidth=1.2;
      g.beginPath(); g.rect(2,-44,11,46); g.fill(); g.stroke();
      g.strokeStyle='rgba(90,74,50,.5)'; g.lineWidth=.9;
      for(var k=-40;k<2;k+=4.5){ g.beginPath(); g.moveTo(2,k); g.lineTo(13,k+3); g.stroke(); }
      g.beginPath(); g.moveTo(7.5,-44); g.lineTo(7.5,2); g.stroke();
      g.restore();
    }
    g.fillStyle='#8a5a2a'; g.beginPath(); g.arc(0,0,3.4,0,7); g.fill();
    g.restore();
    g.restore();
    var im=new Image(); im.src=c.toDataURL('image/png'); return im;
  }
  function wrapCtx(){
    try{
      var cv=document.getElementById('cv'); if(!cv) return;
      var ctx=cv.getContext('2d'); if(!ctx) return;
      var proto=Object.getPrototypeOf(ctx);
      var nf=Object.getOwnPropertyDescriptor(proto,'fillStyle'), ns=Object.getOwnPropertyDescriptor(proto,'strokeStyle');
      var kill={'rgba(10,50,16,.2)':1,'rgba(255,255,230,.16)':1,'rgba(255,255,230,.5)':1};
      var curF=Object.getOwnPropertyDescriptor(ctx,'fillStyle');
      var fGet=curF?curF.get:nf.get, fSet=curF?curF.set:nf.set;
      if(fSet&&!fSet.__mzKill){
        var setF=function(v){
          if(typeof v==='string'){ var kk=v.replace(/\s+/g,'').toLowerCase();
            if(kill[kk]){ fSet.call(this,'rgba(0,0,0,0)'); return; }
            if(kk==='#e2d1a0'){ fSet.call(this,'#a8895e'); return; }
          }
          fSet.call(this,v);
        };
        setF.__mzKill=1;
        Object.defineProperty(ctx,'fillStyle',{configurable:true,get:function(){return fGet.call(this);},set:setF});
      }
      var curS=Object.getOwnPropertyDescriptor(ctx,'strokeStyle');
      var sGet=curS?curS.get:ns.get, sSet=curS?curS.set:ns.set;
      if(sSet&&!sSet.__mzKill){
        var setS=function(v){
          if(typeof v==='string'){ var kk2=v.replace(/\s+/g,'').toLowerCase(); if(kill[kk2]){ sSet.call(this,'rgba(0,0,0,0)'); return; } }
          sSet.call(this,v);
        };
        setS.__mzKill=1;
        Object.defineProperty(ctx,'strokeStyle',{configurable:true,get:function(){return sGet.call(this);},set:setS});
      }
      ctx.__mzGuard=1;
    }catch(e){ window.__mzErr3=String(e&&e.message||e); }
  }
  function paint(){
    try{
      wrapCtx();
      var st2=document.getElementById('mz-css2');
      if(!st2){ st2=document.createElement('style'); st2.id='mz-css2';
        st2.textContent='.mzp-mess{filter:brightness(.55) saturate(.45) !important;opacity:.4 !important}';
        document.head.appendChild(st2); }
      if(typeof IMGS!=='undefined'&&IMGS){ if(!window.__mzMillImg){ window.__mzMillImg=mkMill(); } if(IMGS.windmill!==window.__mzMillImg){ IMGS.windmill=window.__mzMillImg; } }
      if(typeof window.fenceRun==='function'&&!window.fenceRun.__mz){
        window.fenceRun=function(g,a,b,n,post,rail,hgt){
          hgt=hgt||12;
          var pts=[],i; for(i=0;i<=n;i++) pts.push([a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n]);
          g.save(); g.lineCap='round';
          for(var li=0;li<2;li++){ var lvl=li?0.8:0.4;
            g.beginPath(); for(i=0;i<pts.length;i++){ var p=pts[i]; if(i)g.lineTo(p[0],p[1]-hgt*lvl); else g.moveTo(p[0],p[1]-hgt*lvl); }
            g.strokeStyle='rgba(60,30,10,.42)'; g.lineWidth=2.2; g.stroke();
            g.strokeStyle=rail; g.lineWidth=1.4; g.stroke();
          }
          for(i=0;i<pts.length;i++){ var q=pts[i];
            g.fillStyle='rgba(60,30,10,.5)'; g.fillRect(q[0]-1.15,q[1]-hgt-1,2.3,hgt+1);
            g.fillStyle=post; g.fillRect(q[0]-0.95,q[1]-hgt-0.6,1.7,hgt+0.6);
          }
          g.restore();
        };
        window.fenceRun.__mz=1;
      }
    }catch(e){ window.__mzErr2=String(e&&e.message||e); }
  }
  paint(); setTimeout(paint,300); setTimeout(paint,1200); setTimeout(paint,2500);
  window.__mzStage75=1;
  return 'ok75';
})();

;
/* stage76: repainted cow sprite (bigger, detailed) */
(function(){
  if(window.__mzStage76) return 'already';
  function mkCow(){
    var W=220,H=150,c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    g.lineJoin='round'; g.lineCap='round';
    var OUT='#5b3a1d';
    function fillPath(pts,col,stroke,lw){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]); g.closePath(); g.fillStyle=col; g.fill(); if(stroke){ g.strokeStyle=stroke; g.lineWidth=lw||2; g.stroke(); } }
    function ell(x,y,rx,ry,col,stroke,lw){ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); g.fillStyle=col; g.fill(); if(stroke){ g.strokeStyle=stroke; g.lineWidth=lw||2; g.stroke(); } }
    // shadow
    g.globalAlpha=.22; ell(115,142,78,10,'#2a1a08'); g.globalAlpha=1;
    // legs
    var legs=[[70,112],[96,112],[140,112],[162,112]];
    legs.forEach(function(p,i){
      var x=p[0],y=p[1];
      fillPath([[x-9,y],[x+9,y],[x+8,y+26],[x-8,y+26]], i%2? '#8a5a30':'#9c6a3c', OUT,2);
      fillPath([[x-8,y+20],[x+8,y+20],[x+8,y+27],[x-8,y+27]],'#3f2a14',OUT,1.6);
    });
    // tail
    g.beginPath(); g.moveTo(46,74); g.quadraticCurveTo(24,84,28,112); g.strokeStyle='#8a5a30'; g.lineWidth=6; g.stroke();
    ell(29,116,7,9,'#4a2f16',OUT,1.6);
    // body
    ell(108,88,62,40,'#a9713f',OUT,2.6);
    // white patches
    g.save(); g.beginPath(); g.ellipse(108,88,60,38,0,0,7); g.clip();
    ell(84,74,22,15,'#f6efe3');
    ell(132,102,26,16,'#f6efe3');
    ell(150,66,14,11,'#f6efe3');
    g.restore();
    // belly shade
    g.globalAlpha=.18; ell(108,112,52,16,'#3a2410'); g.globalAlpha=1;
    // neck + head
    ell(168,80,34,31,'#a9713f',OUT,2.6);
    // muzzle
    ell(190,94,20,15,'#f0b1ae',OUT,2.2);
    ell(185,92,3.2,4.2,'#8a4a48');
    ell(197,92,3.2,4.2,'#8a4a48');
    // eyes
    ell(160,70,9,10,'#ffffff',OUT,1.8);
    ell(179,68,8.5,9.5,'#ffffff',OUT,1.8);
    ell(162,71,4.6,5.2,'#241408');
    ell(181,69,4.4,5,'#241408');
    ell(163.5,69,1.7,1.9,'#ffffff');
    ell(182.5,67,1.6,1.8,'#ffffff');
    // brows / friendly
    g.strokeStyle='#5b3a1d'; g.lineWidth=2;
    g.beginPath(); g.moveTo(152,58); g.quadraticCurveTo(160,54,168,58); g.stroke();
    g.beginPath(); g.moveTo(173,56); g.quadraticCurveTo(180,53,187,57); g.stroke();
    // ears (floppy)
    g.save(); g.translate(146,74); g.rotate(-0.5); ell(0,0,15,9,'#8f5c33',OUT,2.2); g.restore();
    g.save(); g.translate(192,58); g.rotate(0.55); ell(0,0,14,8,'#8f5c33',OUT,2.2); g.restore();
    // horns
    g.beginPath(); g.moveTo(154,50); g.quadraticCurveTo(150,36,160,34); g.strokeStyle='#e8dcc0'; g.lineWidth=6; g.stroke();
    g.beginPath(); g.moveTo(186,46); g.quadraticCurveTo(192,33,200,38); g.strokeStyle='#e8dcc0'; g.lineWidth=6; g.stroke();
    // forehead tuft
    ell(168,50,10,7,'#8f5c33',OUT,1.6);
    var im=new Image(); im.src=c.toDataURL('image/png'); return im;
  }
  function paint(){
    try{
      if(typeof IMGS!=='undefined'&&IMGS){ if(!window.__mzCowImg) window.__mzCowImg=mkCow(); if(IMGS.cow!==window.__mzCowImg) IMGS.cow=window.__mzCowImg; }
      if(typeof window.imgB==='function'&&!window.imgB.__mz){
        var o=window.imgB;
        var wf=function(n,cx,by,w){ if(n==='cow') w=w; return o.call(this,n,cx,by,w); };
        wf.__mz=1; window.imgB=wf;
      }
    }catch(e){ window.__mzErr4=String(e&&e.message||e); }
  }
  paint(); setTimeout(paint,400); setTimeout(paint,1500); setTimeout(paint,3000);
  window.__mzStage76=1;
  return 'ok76';
})();

;
/* stage77: cow v2 - flat wide muzzle, soft 3D shading, four visible legs, drooping ears, bigger */
(function(){
  if(window.__mzStage77) return 'already';
  function mkCow(){
    var W=250,H=185,c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    g.lineJoin='round'; g.lineCap='round';
    var OUT='#4e3117';
    function E(x,y,rx,ry,col,st,lw,rot){ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,7); g.fillStyle=col; g.fill(); if(st){g.strokeStyle=st;g.lineWidth=lw||2;g.stroke();} }
    function gr(x0,y0,x1,y1,c0,c1){ var q=g.createLinearGradient(x0,y0,x1,y1); q.addColorStop(0,c0); q.addColorStop(1,c1); return q; }
    // ground shadow
    g.globalAlpha=.20; E(122,172,80,9,'#241505'); g.globalAlpha=1;
    // legs (four, clearly below body)
    var legs=[[68,118],[92,120],[146,120],[170,118]];
    for(var i=0;i<legs.length;i++){
      var x=legs[i][0], y=legs[i][1], far=(i===1||i===3);
      var col = far? gr(x,y,x,164,'#8a5a30','#6d451f') : gr(x,y,x,164,'#a5703f','#82552b');
      g.beginPath(); g.moveTo(x-7,y); g.lineTo(x+7,y); g.lineTo(x+6,162); g.lineTo(x-6,162); g.closePath();
      g.fillStyle=col; g.fill(); g.strokeStyle=OUT; g.lineWidth=1.8; g.stroke();
      g.beginPath(); g.moveTo(x-7,156); g.lineTo(x+7,156); g.lineTo(x+7,164); g.lineTo(x-7,164); g.closePath();
      g.fillStyle='#33200e'; g.fill();
    }
    // tail
    g.beginPath(); g.moveTo(48,86); g.quadraticCurveTo(24,98,30,132); g.strokeStyle='#8a5a30'; g.lineWidth=6; g.stroke();
    E(30,138,7,10,'#43290f',OUT,1.6);
    // body with vertical shading
    g.beginPath(); g.ellipse(106,98,64,42,0,0,7);
    g.fillStyle=gr(0,56,0,140,'#c08a52','#7c4f28'); g.fill();
    g.strokeStyle=OUT; g.lineWidth=2.4; g.stroke();
    // white patches (soft)
    g.save(); g.beginPath(); g.ellipse(106,98,62,40,0,0,7); g.clip();
    g.globalAlpha=.97; E(80,82,23,15,'#f7f1e6'); E(130,112,26,15,'#f7f1e6'); E(148,72,15,11,'#f7f1e6'); g.globalAlpha=1;
    // belly shade
    g.globalAlpha=.30; g.beginPath(); g.ellipse(106,126,54,16,0,0,7); g.fillStyle='#3a2410'; g.fill(); g.globalAlpha=1;
    // top light
    g.globalAlpha=.22; g.beginPath(); g.ellipse(100,70,46,12,0,0,7); g.fillStyle='#ffe6c2'; g.fill(); g.globalAlpha=1;
    g.restore();
    // head
    g.beginPath(); g.ellipse(176,86,35,32,0,0,7); g.fillStyle=gr(150,52,176,120,'#c08a52','#8a5a30'); g.fill();
    g.strokeStyle=OUT; g.lineWidth=2.4; g.stroke();
    // flat wide muzzle
    g.beginPath(); g.ellipse(190,102,26,13,0,0,7); g.fillStyle=gr(0,90,0,116,'#f0c3b4','#d99e90'); g.fill();
    g.strokeStyle='#a8746a'; g.lineWidth=1.6; g.stroke();
    E(183,100,3,3.6,'#8a4a48'); E(198,100,3,3.6,'#8a4a48');
    g.beginPath(); g.moveTo(182,110); g.quadraticCurveTo(190,114,198,110); g.strokeStyle='#a8746a'; g.lineWidth=1.8; g.stroke();
    // eyes
    E(164,74,9.5,10.5,'#ffffff',OUT,1.8); E(184,72,9,10,'#ffffff',OUT,1.8);
    E(166,75,4.8,5.4,'#231206'); E(186,73,4.6,5.2,'#231206');
    E(167.6,72.8,1.8,2,'#ffffff'); E(187.6,70.8,1.7,1.9,'#ffffff');
    g.strokeStyle='#4e3117'; g.lineWidth=2;
    g.beginPath(); g.moveTo(156,62); g.quadraticCurveTo(164,58,172,62); g.stroke();
    g.beginPath(); g.moveTo(178,60); g.quadraticCurveTo(185,57,192,61); g.stroke();
    // drooping ears
    g.save(); g.translate(150,92); g.rotate(1.15); E(0,0,17,8,'#a06a3c',OUT,2); g.restore();
    g.save(); g.translate(200,78); g.rotate(1.35); E(0,0,16,8,'#a06a3c',OUT,2); g.restore();
    // horns
    g.beginPath(); g.moveTo(158,60); g.quadraticCurveTo(152,44,163,42); g.strokeStyle='#ecdfc4'; g.lineWidth=6.5; g.stroke();
    g.beginPath(); g.moveTo(190,54); g.quadraticCurveTo(197,40,206,46); g.strokeStyle='#ecdfc4'; g.lineWidth=6.5; g.stroke();
    // forehead tuft
    E(176,56,11,7,'#a06a3c',OUT,1.6);
    var im=new Image(); im.src=c.toDataURL('image/png'); return im;
  }
  function paint(){
    try{
      if(typeof IMGS!=='undefined'&&IMGS){ if(!window.__mzCow2) window.__mzCow2=mkCow(); if(IMGS.cow!==window.__mzCow2) IMGS.cow=window.__mzCow2; }
      if(typeof window.imgB==='function'&&!window.imgB.__mz2){
        var o=window.imgB;
        var wf=function(n,cx,by,w){ if(n==='cow') w=w; return o.call(this,n,cx,by,w); };
        wf.__mz2=1; window.imgB=wf;
      }
    }catch(e){ window.__mzErr5=String(e&&e.message||e); }
  }
  paint(); setTimeout(paint,400); setTimeout(paint,1500); setTimeout(paint,3000);
  window.__mzStage77=1;
  return 'ok77';
})();

/* stage78: cow scale via imgB+imgC, target ~2.8x of base 43.5 */
(function(){
  if(window.__mzStage78) return 'already';
  var F=2.8;
  function wrap(name){
    var o=window[name];
    if(typeof o!=='function'||o.__mz78) return;
    var wf=function(n,cx,by,w){ if(n==='cow'){ w=w*F; } return o.apply(this,arguments); };
    wf.__mz78=1; window[name]=wf;
  }
  function paint(){
    try{
      if(typeof IMGS!=='undefined'&&IMGS&&window.__mzCow2&&IMGS.cow!==window.__mzCow2) IMGS.cow=window.__mzCow2;
      wrap('imgB'); wrap('imgC');
    }catch(e){ window.__mzErr8=String(e&&e.message||e); }
  }
  paint(); setTimeout(paint,500); setTimeout(paint,2000); setTimeout(paint,4000);
  window.__mzStage78=1;
  return 'ok78';
})();

/* stage79: draw the repainted cow directly through the canvas (bypass broken IMGS table) */
(function(){
  if(window.__mzStage79) return 'already';
  var F=2.9;
  function paint(){
    try{
      var img=window.__mzCow2;
      if(!img||!img.naturalWidth) return;
      var cv=document.querySelector('#cv'); if(!cv) return;
      var c2=cv.getContext('2d');
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz79) return;
      var wf=function(n,cx,by,w){
        if(n==='cow'){
          var ww=w*F, hh=ww*img.naturalHeight/img.naturalWidth;
          try{ c2.drawImage(img,cx-ww/2,by-hh-6,ww,hh); }catch(e){ window.__mzErr9=String(e&&e.message||e); }
          return;
        }
        return o.apply(this,arguments);
      };
      wf.__mz79=1; window.imgB=wf;
    }catch(e){ window.__mzErr9=String(e&&e.message||e); }
  }
  paint(); setTimeout(paint,600); setTimeout(paint,2500); setTimeout(paint,5000);
  window.__mzStage79=1;
  return 'ok79';
})();


/* stage80: reference-cut cow sprite */
(function(){
  if(window.__mzStage80) return 'already';
  var F=2.4;
  var img=new Image();
  img.src='data:image/png;base64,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';
  window.__mzCowRef=img;
  function paint(){
    try{
      if(!img.naturalWidth) return;
      var cv=document.querySelector('#cv'); if(!cv) return;
      var c2=cv.getContext('2d');
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz80) return;
      var wf=function(n,cx,by,w){
        if(n==='cow'){
          var ww=w*F, hh=ww*img.naturalHeight/img.naturalWidth;
          try{ c2.drawImage(img,cx-ww/2,by-hh-2,ww,hh); }catch(e){ window.__mzErr80=String(e&&e.message||e); }
          return;
        }
        return o.apply(this,arguments);
      };
      wf.__mz80=1; window.imgB=wf;
    }catch(e){ window.__mzErr80=String(e&&e.message||e); }
  }
  img.onload=paint; paint();
  setTimeout(paint,600); setTimeout(paint,2000); setTimeout(paint,4000);
  window.__mzStage80=1;
  return 'ok80';
})();

/* stage81: keep the reference-cut cow wrapper outermost (later stages re-wrap imgB) */
(function(){
  if(window.__mzStage81) return 'already';
  var F=2.4;
  function paint(){
    try{
      var img=window.__mzCowRef;
      if(!img||!img.naturalWidth) return;
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz81) return;
      var cv=document.querySelector('#cv'); if(!cv) return;
      var c2=cv.getContext('2d');
      var wf=function(n,cx,by,w){
        if(n==='cow'){
          var ww=w*F, hh=ww*img.naturalHeight/img.naturalWidth;
          try{ c2.drawImage(img,cx-ww/2,by-hh-2,ww,hh); }catch(e){ window.__mzErr81=String(e&&e.message||e); }
          return;
        }
        return o.apply(this,arguments);
      };
      wf.__mz81=1; window.imgB=wf;
    }catch(e){ window.__mzErr81=String(e&&e.message||e); }
  }
  setInterval(paint,500);
  paint();
  window.__mzStage81=1;
  return 'ok81';
})();

/* stage83: cow traced from ref3 - grey body, 2 big patches, big low head, wide flat muzzle, two frames */
(function(){
  if(window.__mzStage83b) return 'already';
  var F=2.2;
  function mkCow(down){
    var W=300,H=240,c=document.createElement('canvas');c.width=W;c.height=H;
    var g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';
    var OUT='#4d4d48';
    function E(x,y,rx,ry,col,st,lw,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,7);if(col){g.fillStyle=col;g.fill();}if(st){g.strokeStyle=st;g.lineWidth=lw||2;g.stroke();}}
    function lg(x0,y0,x1,y1,a,b){var q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q;}
    /* ground shadow */
    g.globalAlpha=.22;E(140,212,86,11,'#20201a');g.globalAlpha=1;
    /* tail */
    g.beginPath();g.moveTo(52,118);g.quadraticCurveTo(24,132,32,172);g.strokeStyle='#a9a9a3';g.lineWidth=7;g.stroke();
    E(32,180,8,12,'#3b3b36',OUT,1.8);
    /* far legs */
    function leg(x,far){
      var a=far?'#9f9f99':'#c4c4be', b=far?'#87877f':'#a5a59f';
      g.beginPath();g.moveTo(x-10,140);g.lineTo(x+10,140);g.lineTo(x+9,199);g.lineTo(x-9,199);g.closePath();
      g.fillStyle=lg(x,140,x,199,a,b);g.fill();g.strokeStyle=OUT;g.lineWidth=2;g.stroke();
      g.beginPath();g.moveTo(x-10,185);g.lineTo(x+10,185);g.lineTo(x+9,200);g.lineTo(x-9,200);g.closePath();
      g.fillStyle=lg(x,185,x,200,'#403f39','#25241f');g.fill();g.strokeStyle='#25241f';g.lineWidth=1.5;g.stroke();
    }
    leg(158,true);leg(108,true);
    /* body */
    g.beginPath();g.ellipse(120,122,76,47,0,0,7);
    g.fillStyle=lg(0,76,0,170,'#dcdcd7','#b2b2ac');g.fill();g.strokeStyle=OUT;g.lineWidth=2.6;g.stroke();
    g.save();g.beginPath();g.ellipse(120,122,74,45,0,0,7);g.clip();
    /* two big black patches: shoulder + back */
    E(150,104,44,31,'#2b2b2b',null,0,-.10);
    E(74,126,30,26,'#2b2b2b',null,0,.12);
    /* belly shade */
    g.globalAlpha=.34;g.beginPath();g.ellipse(120,156,62,17,0,0,7);g.fillStyle='#9a9a93';g.fill();g.globalAlpha=1;
    /* top light */
    g.globalAlpha=.28;g.beginPath();g.ellipse(112,88,54,12,0,0,7);g.fillStyle='#f4f4f0';g.fill();g.globalAlpha=1;
    /* brush texture */
    for(var i=0;i<120;i++){
      var bx=44+Math.random()*152, by=82+Math.random()*80;
      g.globalAlpha=.05+Math.random()*.06;
      g.strokeStyle=Math.random()<.5?'#ffffff':'#6d6d66';g.lineWidth=1.2;
      g.beginPath();g.moveTo(bx,by);g.lineTo(bx+3+Math.random()*6,by-1+Math.random()*2);g.stroke();
    }
    g.globalAlpha=1;
    g.restore();
    leg(190,false);leg(70,false);
    /* neck + head */
    var hx=down?206:212, hy=down?166:108, rot=down?0.62:-0.10;
    g.beginPath();g.moveTo(150,86);g.lineTo(hx-22,hy-26);g.lineTo(hx-4,hy+30);g.lineTo(160,152);g.closePath();
    g.fillStyle=lg(150,86,165,152,'#d2d2cc','#ababa5');g.fill();
    g.save();g.globalCompositeOperation='destination-over';g.restore();
    g.save();g.translate(hx,hy);g.rotate(rot);
    /* ears drooping sideways */
    g.save();g.translate(-40,4);g.rotate(1.15);E(0,0,22,11,'#c8c8c2',OUT,2);g.restore();
    g.save();g.translate(38,0);g.rotate(1.30);E(0,0,20,10,'#c8c8c2',OUT,2);g.restore();
    /* small light horns pointing up */
    function horn(x,y,dx,dy){
      g.beginPath();g.moveTo(x-6,y);g.quadraticCurveTo(x+dx*.4,y+dy*.7,x+dx,y+dy);
      g.quadraticCurveTo(x+dx*.55,y+dy*1.05,x+6,y+2);g.closePath();
      g.fillStyle=lg(x,y,x+dx,y+dy,'#efeade','#c9c2b0');g.fill();g.strokeStyle='#9d9683';g.lineWidth=1.6;g.stroke();
    }
    horn(-20,-30,-13,-25);horn(18,-32,15,-24);
    /* big head */
    g.beginPath();g.ellipse(0,0,48,43,0,0,7);g.fillStyle=lg(-24,-44,12,44,'#d9d9d4','#adada7');g.fill();g.strokeStyle=OUT;g.lineWidth=2.6;g.stroke();
    /* forehead tuft */
    E(-4,-36,15,9,'#c2c2bc',OUT,1.6);
    /* wide flat muzzle covering most of the face */
    g.beginPath();g.ellipse(4,26,39,17,0,0,7);g.fillStyle=lg(0,10,0,44,'#f0b7a9','#db9787');g.fill();
    g.strokeStyle='#b3827a';g.lineWidth=2;g.stroke();
    g.beginPath();g.ellipse(4,20,35,10,0,0,7);g.fillStyle='rgba(255,222,214,.42)';g.fill();
    g.beginPath();g.moveTo(-16,-6);g.quadraticCurveTo(-4,6,-6,18);g.strokeStyle='rgba(150,120,112,.35)';g.lineWidth=2;g.stroke();
    E(-6,24,4.6,6,'#8a4f48');E(14,24,4.6,6,'#8a4f48');
    g.beginPath();g.moveTo(-9,38);g.quadraticCurveTo(4,44,17,37);g.strokeStyle='#b3827a';g.lineWidth=2.2;g.stroke();
    /* half-closed sleepy eyes with heavy lid + brow */
    function eye(ex,ey){
      E(ex,ey,12,12,'#fdfdfb',OUT,2);
      E(ex+1,ey+1,5.4,5.6,'#221d18');
      E(ex+2.4,ey-1.6,1.8,2,'#ffffff');
      g.save();g.beginPath();g.ellipse(ex,ey,12.4,12.4,0,0,7);g.clip();
      g.beginPath();g.ellipse(ex,ey-8,13,8.5,0,0,7);g.fillStyle='#c6c6c0';g.fill();
      g.beginPath();g.ellipse(ex,ey-8,13,8.5,0,0,7);g.strokeStyle=OUT;g.lineWidth=1.8;g.stroke();
      g.restore();
      g.beginPath();g.moveTo(ex-13,ey-12);g.quadraticCurveTo(ex,ey-20,ex+13,ey-12);g.strokeStyle='#4a4a46';g.lineWidth=2.6;g.stroke();
    }
    eye(-18,-8);eye(14,-10);
    g.restore();
    var im=new Image();im.src=c.toDataURL('image/png');return im;
  }
  var A=mkCow(false),B=mkCow(true);
  window.__mzCowA=A;window.__mzCowB=B;
  /* ---- lighter ploughed soil, no green edges ---- */
  function mkSoil(){
    var sw=100,sh=72,c=document.createElement('canvas');c.width=sw;c.height=sh;
    var s=c.getContext('2d');
    var bg=s.createLinearGradient(0,0,0,sh);
    bg.addColorStop(0,'#b6976a');bg.addColorStop(.55,'#a8895e');bg.addColorStop(1,'#957a52');
    s.fillStyle=bg;s.fillRect(0,0,sw,sh);
    for(var y=5;y<sh;y+=9){
      s.strokeStyle='rgba(120,94,60,.55)';s.lineWidth=2.6;
      s.beginPath();
      for(var x=0;x<=sw;x+=10){var yy=y+Math.sin((x+y)*.11)*1.4;if(x===0)s.moveTo(x,yy);else s.lineTo(x,yy);}
      s.stroke();
      s.strokeStyle='rgba(214,186,146,.55)';s.lineWidth=1.8;
      s.beginPath();
      for(var x2=0;x2<=sw;x2+=10){var yy2=y+4+Math.sin((x2+y)*.11)*1.4;if(x2===0)s.moveTo(x2,yy2);else s.lineTo(x2,yy2);}
      s.stroke();
    }
    for(var k=0;k<110;k++){
      s.fillStyle=k%3?'rgba(124,96,60,.28)':'rgba(226,201,164,.30)';
      s.beginPath();s.arc(Math.random()*sw,Math.random()*sh,.8+Math.random()*1.2,0,7);s.fill();
    }
    s.strokeStyle='rgba(112,88,56,.45)';s.lineWidth=2;
    s.beginPath();s.moveTo(0,sh-1);s.lineTo(sw,sh-1);s.moveTo(sw-1,0);s.lineTo(sw-1,sh);s.stroke();
    var img=new Image();img.src=c.toDataURL();
    return {cv:c,im:img};
  }
  var soil=mkSoil();
  window.__mzSoil83=soil;
  var T0=Date.now();
  function paint(){
    try{
      if(window.__mzNoWrap85||window.__mzKillCowWrappers) return;
      if(typeof IMGS!=='undefined'&&IMGS&&IMGS.soil!==soil.im){IMGS.soil=soil.im;}
      try{ if(typeof IM!=='undefined'&&IM&&IM.soil!==soil.cv){IM.soil=soil.cv;} }catch(e){}
      var cv=document.querySelector('#cv');if(!cv)return;
      var c2=cv.getContext('2d');
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz83b)return;
      var wf=function(n,cx,by,w){
        if(window.__mzKillCowWrappers) return o.apply(this,arguments);
        if(n==='cow'||n==='a_cow'||/bull|calf|cow/i.test(String(n))){
          var t=((Date.now()-T0)/1000)%16, down=(t>10&&t<14.5);
          var img=down?B:A;
          if(!img||!img.naturalWidth)return;
          var bob=down?Math.sin((Date.now()-T0)/90)*1.2:0;
          var ww=w*F, hh=ww*img.naturalHeight/img.naturalWidth;
          try{c2.drawImage(img,cx-ww/2,by-hh-2+bob,ww,hh);}catch(e){window.__mzErr83b=String(e&&e.message||e);}
          return;
        }
        return o.apply(this,arguments);
      };
      wf.__mz83=1;window.imgB=wf;
    }catch(e){window.__mzErr83b=String(e&&e.message||e);}
  }
  try{ if(window.__mzCowRef) window.__mzCowRef.src=''; }catch(e){}
  setInterval(paint,400);paint();
  window.__mzStage83b=1;window.__mzStage83=1;
  return 'ok83';
})();

/* stage84: repaint the plot soil tile in place (lighter furrowed soil, no green edges) */
(function(){
  if(window.__mzStage84) return 'already';
  function paintTile(){
    try{
      var tile=(typeof IM!=='undefined'&&IM&&IM.soil&&IM.soil.getContext)?IM.soil:null;
      if(!tile) return false;
      var w=tile.width,h=tile.height;
      if(!window.__mzSoilMask||window.__mzSoilMask.width!==w){
        var mk=document.createElement('canvas');mk.width=w;mk.height=h;
        mk.getContext('2d').drawImage(tile,0,0);
        window.__mzSoilMask=mk;
      }
      var tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;
      var g=tmp.getContext('2d');
      var bg=g.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,'#bc9e72');bg.addColorStop(.5,'#a8895e');bg.addColorStop(1,'#92774e');
      g.fillStyle=bg;g.fillRect(0,0,w,h);
      for(var y=4;y<h;y+=8){
        g.strokeStyle='rgba(120,94,60,.50)';g.lineWidth=2.2;
        g.beginPath();
        for(var x=0;x<=w;x+=8){var yy=y+Math.sin((x+y)*.13)*1.2;if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy);}
        g.stroke();
        g.strokeStyle='rgba(228,203,166,.55)';g.lineWidth=1.6;
        g.beginPath();
        for(var x2=0;x2<=w;x2+=8){var yy2=y+3+Math.sin((x2+y)*.13)*1.2;if(x2===0)g.moveTo(x2,yy2);else g.lineTo(x2,yy2);}
        g.stroke();
      }
      for(var k=0;k<70;k++){g.fillStyle=k%3?'rgba(124,96,60,.25)':'rgba(232,208,172,.28)';g.beginPath();g.arc(Math.random()*w,Math.random()*h,.7+Math.random()*1.1,0,7);g.fill();}
      g.globalCompositeOperation='destination-in';
      g.drawImage(window.__mzSoilMask,0,0);
      var g2=tile.getContext('2d');g2.clearRect(0,0,w,h);g2.drawImage(tmp,0,0);
      window.__mzSoilTile=tile;
      return true;
    }catch(e){window.__mzErr84=String(e&&e.message||e);return false;}
  }
  setInterval(paintTile,2500);
  paintTile();
  window.__mzStage84=1;
})();

/* stage85: cow walks to the pen trough, eats from it, and milking gives milk into storage */
(function(){
  if(window.__mzStage85) return 'already';
  var OFF={cow:-0.56,bull:1.06,calf:-0.56};   /* trough offset in units of the animal width */
  var ST={};window.__mzST=ST;window.__mzNoWrap85=1;
  function phaseOf(key){
    if(!ST[key]) ST[key]={t0:Date.now()+Math.random()*8000};
    var t=((Date.now()-ST[key].t0)/1000)%40;
    if(t<17) return {mv:0,down:false,face:1};
    if(t<19.5){var p=(t-17)/2.5;return {mv:p,down:false,face:-1};}
    if(t<29) return {mv:1,down:true,face:-1};
    if(t<31.5){var q=1-(t-29)/2.5;return {mv:q,down:false,face:1};}
    return {mv:0,down:false,face:1};
  }
  var floats=[];
  function addFloat(x,y,txt,col){floats.push({x:x,y:y,t:Date.now(),txt:txt,col:col||'#fff'});}
  function drawFloats(c2){
    var now=Date.now();
    for(var i=floats.length-1;i>=0;i--){
      var f=floats[i], age=(now-f.t)/1000;
      if(age>1.6){floats.splice(i,1);continue;}
      c2.save();
      c2.globalAlpha=Math.max(0,1-age/1.6);
      c2.font='bold 9px sans-serif';c2.textAlign='center';
      c2.fillStyle='rgba(0,0,0,.55)';c2.fillText(f.txt,f.x+0.5,f.y-age*14+0.5);
      c2.fillStyle=f.col;c2.fillText(f.txt,f.x,f.y-age*14);
      c2.restore();
    }
  }
  function animalFor(name){
    try{
      var id=(name==='cow'||name==='a_cow')?'cow':(String(name).indexOf('bull')>=0?'bull':'cow');
      for(var i=0;i<S.animals.length;i++){ if(S.animals[i].id===id) return {i:i,a:S.animals[i]}; }
    }catch(e){}
    return null;
  }
  var lastRect={};
  function drawTrough(c2,x,y,w){
    var tw=w*0.62, th=w*0.26;
    c2.save();
    c2.translate(x,y);
    /* shadow */
    c2.globalAlpha=.20;c2.fillStyle='#1f1f18';
    c2.beginPath();c2.ellipse(0,0,tw*0.58,th*0.34,0,0,7);c2.fill();c2.globalAlpha=1;
    /* hay */
    c2.fillStyle='#d9b45c';
    c2.beginPath();c2.ellipse(0,-th*0.62,tw*0.46,th*0.30,0,0,7);c2.fill();
    c2.strokeStyle='#b08f36';c2.lineWidth=w*0.014;
    for(var i=-3;i<=3;i++){c2.beginPath();c2.moveTo(i*tw*0.12,-th*0.78);c2.lineTo(i*tw*0.14,-th*0.42);c2.stroke();}
    /* wooden body */
    c2.fillStyle='#8a5a2f';
    c2.beginPath();
    c2.moveTo(-tw*0.5,-th*0.55);c2.lineTo(tw*0.5,-th*0.55);c2.lineTo(tw*0.42,th*0.2);c2.lineTo(-tw*0.42,th*0.2);c2.closePath();
    c2.fill();
    c2.strokeStyle='#5c3a1a';c2.lineWidth=w*0.016;c2.stroke();
    c2.strokeStyle='rgba(58,34,12,.55)';c2.lineWidth=w*0.012;
    c2.beginPath();c2.moveTo(-tw*0.46,-th*0.10);c2.lineTo(tw*0.46,-th*0.10);c2.stroke();
    c2.restore();
  }
  function paint(){
    try{
      var cv=document.querySelector('#cv');if(!cv)return;
      var c2=cv.getContext('2d');
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz85)return;
      var wf=function(n,cx,by,w){
        if(window.__mzKillCowWrappers) return o.apply(this,arguments);
        if(n==='cow'||n==='a_cow'||/bull|calf|cow/i.test(String(n))){
          var A=window.__mzCowA,B=window.__mzCowB;
          if(!A||!B)return;
          var key=(/bull/i.test(String(n))?'bull':'cow');
          var ph=phaseOf(key);
          var img=(ph.down||false)?B:A;
          var bob=ph.down?Math.sin((Date.now())/90)*1.2:0;
          var ww=w*1.22, hh=ww*img.naturalHeight/img.naturalWidth;
          var dx=(OFF[key]||0)*w*ph.mv;
          try{ drawTrough(c2,cx+(OFF[key]||0)*w,by-w*0.02,w); }catch(e){}
          lastRect[key]={x:cx+dx,y:by-hh,w:ww,h:hh};
          try{
            c2.save();c2.translate(cx+dx,by);
            if(ph.face<0)c2.scale(-1,1);
            c2.drawImage(img,-ww/2,-hh-2+bob,ww,hh);
            c2.restore();
          }catch(e){window.__mzErr85=String(e&&e.message||e);}
          drawFloats(c2);
          return;
        }
        var r=o.apply(this,arguments);
        drawFloats(c2);
        return r;
      };
      wf.__mz85=1;window.imgB=wf;
    }catch(e){window.__mzErr85=String(e&&e.message||e);}
  }
  /* milking: click the cow */
  document.addEventListener('click',function(e){
    try{
      var cv=document.querySelector('#cv');if(!cv)return;
      var r=cv.getBoundingClientRect();
      var sx=(e.clientX-r.left)*(cv.width/r.width), sy=(e.clientY-r.top)*(cv.height/r.height);
      var hit=null;
      for(var k in lastRect){
        var q=lastRect[k];
        if(sx>=q.x-q.w/2-6&&sx<=q.x+q.w/2+6&&sy>=q.y-6&&sy<=q.y+q.h+6){hit=k;break;}
      }
      if(!hit)return;
      var ref=animalFor(hit); if(!ref)return;
      var cx=lastRect[hit].x, cy=lastRect[hit].y-6;
      if(window.animalReady&&window.animalReady(ref.a)){
        var before=(S.prod&&S.prod.milk)||0;
        if(window.animalCollect)window.animalCollect(ref.i);
        var after=(S.prod&&S.prod.milk)||0;
        var gain=after-before;
        addFloat(cx,cy,'+'+gain+' لبن','#fff6d8');
      }else{
        addFloat(cx,cy,'لسه بيجهز','#ffe0b0');
      }
    }catch(err){window.__mzErr85b=String(err&&err.message||err);}
  },true);
  setInterval(paint,400);paint();
  window.__mzStage85=1;
  return 'ok85';
})();

/* stage86: swap the dark plot soil tile for a light furrowed one (patched at draw time) */
(function(){
  if(window.__mzStage86b) return 'already';
  var SW=100,SH=72,light=null,mask=null;
  function build(){
    var t=document.createElement('canvas');t.width=SW;t.height=SH;
    var g=t.getContext('2d');
    g.beginPath();g.moveTo(0,36);g.lineTo(50,0);g.lineTo(100,36);g.lineTo(50,72);g.closePath();
    g.save();g.clip();
    var bg=g.createLinearGradient(0,0,0,SH);
    bg.addColorStop(0,'#b4936a');bg.addColorStop(.5,'#a4855c');bg.addColorStop(1,'#8b7150');
    g.fillStyle=bg;g.fillRect(0,0,SW,SH);
    for(var y=4;y<SH+6;y+=5){
      g.strokeStyle='rgba(84,62,40,.34)';g.lineWidth=1.15;
      g.beginPath();
      for(var x=0;x<=SW;x+=5){var yy=y+Math.sin((x*0.9+y*1.7)*.11)*1.05;if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy);}
      g.stroke();
      g.strokeStyle='rgba(212,186,148,.26)';g.lineWidth=.9;
      g.beginPath();
      for(var x2=0;x2<=SW;x2+=5){var yy2=y+1.6+Math.sin((x2*0.9+y*1.7)*.11)*1.05;if(x2===0)g.moveTo(x2,yy2);else g.lineTo(x2,yy2);}
      g.stroke();
    }
    for(var k=0;k<220;k++){g.fillStyle=k%3?'rgba(96,72,44,.16)':'rgba(226,204,170,.18)';g.beginPath();g.arc(Math.random()*SW,Math.random()*SH,.5+Math.random()*.9,0,7);g.fill();}
    for(var c2=0;c2<14;c2++){var cxx=Math.random()*SW,cyy=Math.random()*SH,rr=1.4+Math.random()*1.8;
      g.fillStyle='rgba(122,94,60,.20)';g.beginPath();g.ellipse(cxx,cyy,rr*1.4,rr*.8,0,0,7);g.fill();
      g.fillStyle='rgba(226,203,166,.16)';g.beginPath();g.ellipse(cxx-.6,cyy-.9,rr*1.1,rr*.55,0,0,7);g.fill();}
    g.restore();
    g.strokeStyle='rgba(150,122,84,.40)';g.lineWidth=1;
    g.beginPath();g.moveTo(0,36);g.lineTo(50,0);g.lineTo(100,36);g.lineTo(50,72);g.closePath();g.stroke();
    return t;
  }
  function patch(){
    try{
      if(typeof ctx==='undefined'||!ctx) return;
      if(ctx.drawImage&&ctx.drawImage.__mz86) return;
      var od=ctx.drawImage.bind(ctx);
      var f=function(src){
        try{
          if(src&&src.width===SW&&src.height===SH&&(src.tagName==='CANVAS'||src.tagName==='IMG')){
            if(!light) light=build();
            if(light) arguments[0]=light;
          }
        }catch(e){}
        return od.apply(ctx,arguments);
      };
      f.__mz86=1;
      ctx.drawImage=f;
    }catch(e){window.__mzErr86=String(e&&e.message||e);}
  }
  setInterval(patch,600);patch();
  window.__mzStage86b=1;window.__mzStage86=1;
})();


/* stage88b (89): record cow click boxes in real canvas pixels so the milk click lands */
(function(){
  if(window.__mzStage89) return 'already';
  window.__mzStage89=1;
  var iv=setInterval(function(){
    var cv0=document.querySelector('#cv');
    if(!cv0) return;
    clearInterval(iv);
    try{ boot(cv0); }catch(e){ window.__mzErr89boot=String(e&&e.message||e); }
  },200);
  function boot(cv){
  var c2=cv.getContext('2d');
  function px(m,x,y){return {x:m.a*x+m.c*y+m.e, y:m.b*x+m.d*y+m.f};}
  function patch(){
    try{
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz89) return;
      var wf=function(n,cx,by,w){
        var r=o.apply(this,arguments);
        try{
          if(/cow|bull|calf/i.test(String(n))){
            var m=c2.getTransform?c2.getTransform():{a:1,b:0,c:0,d:1,e:0,f:0};
            var hh=w*1.22*(240/300);
            var p=px(m,cx,by-hh);
            var p2=px(m,cx+w*1.22,by+4);
            var box={x:(p.x+p2.x)/2,y:(p.y+p2.y)/2,w:Math.abs(p2.x-p.x),h:Math.abs(p2.y-p.y)};
            window.__mzCowBox=window.__mzCowBox||{};
            window.__mzCowBox[/bull/i.test(String(n))?'bull':'cow']=box;
          }
        }catch(e){window.__mzErr89=String(e&&e.message||e);}
        try{
          var f=window.__mzMilkFloat;
          if(f&&Date.now()-f.t<1700){
            var m2=c2.getTransform?c2.getTransform():{a:1,b:0,c:0,d:1,e:0,f:0};
            c2.save();c2.setTransform(1,0,0,1,0,0);
            c2.font='bold 17px Tahoma,Arial,sans-serif';c2.textAlign='center';
            var rise=(Date.now()-f.t)/1000*22;
            c2.lineWidth=3;c2.strokeStyle='rgba(60,40,20,.85)';
            c2.strokeText(f.txt,f.x,f.y-f.h/2-10-rise);
            c2.fillStyle='#fff6d8';
            c2.fillText(f.txt,f.x,f.y-f.h/2-10-rise);
            c2.restore();
          }
        }catch(e){}
        return r;
      };
      wf.__mz89=1;
      window.imgB=wf;
    }catch(e){window.__mzErr89=String(e&&e.message||e);}
  }
  document.addEventListener('click',function(e){
    try{
      var boxes=window.__mzCowBox; if(!boxes) return;
      var r=cv.getBoundingClientRect();
      var sx=(e.clientX-r.left)*(cv.width/r.width), sy=(e.clientY-r.top)*(cv.height/r.height);
      var hit=null;
      for(var k in boxes){var q=boxes[k];if(sx>=q.x-q.w/2-10&&sx<=q.x+q.w/2+10&&sy>=q.y-q.h/2-10&&sy<=q.y+q.h/2+10){hit=k;break;}}
      if(!hit) return;
      var idx=-1;
      for(var i=0;i<S.animals.length;i++){ if(S.animals[i].id===hit){idx=i;break;} }
      if(idx<0) return;
      window.__mzMilkHit=hit;
      if(window.animalReady&&window.animalReady(S.animals[idx])){
        var before=(S.prod&&S.prod.milk)||0;
        if(window.animalCollect) window.animalCollect(idx);
        var gain=((S.prod&&S.prod.milk)||0)-before;
        window.__mzMilkFloat={txt:'+'+gain+' لبن',t:Date.now(),x:boxes[hit].x,y:boxes[hit].y};
      }else{
        window.__mzMilkFloat={txt:'لسه بيجهز',t:Date.now(),x:boxes[hit].x,y:boxes[hit].y};
      }
    }catch(err){window.__mzErr89c=String(err&&err.message||err);}
  },true);
  setInterval(patch,150);patch();
  return 'ok89';
  }
})();

/* stage88: cow walks to the pen trough and eats there; milking gives milk into storage */
(function(){
  if(window.__mzStage88) return 'already';
  window.__mzKillCowWrappers=1;
  var ST={};window.__mzST=ST;
  var rects={},floats=[];
  function phase(key){
    if(!ST[key]) ST[key]={t0:Date.now()+Math.random()*9000};
    var t=((Date.now()-ST[key].t0)/1000)%44;
    if(t<17) return {mv:0,down:false,face:1};
    if(t<19.5){var p=(t-17)/2.5;return {mv:p,down:false,face:-1};}
    if(t<30) return {mv:1,down:true,face:-1};
    if(t<32.5){var q=1-(t-30)/2.5;return {mv:q,down:false,face:1};}
    return {mv:0,down:false,face:1};
  }
  function penOf(a){
    try{ for(var i=0;i<S.pens.length;i++){var p=S.pens[i]; if(a.x>=p.x-0.6&&a.x<=p.x+p.w+0.6&&a.y>=p.y-0.6&&a.y<=p.y+p.h+0.6) return p;} }catch(e){}
    return null;
  }
  function drawTrough(c2,x,y,w){
    var tw=w*0.66,th=w*0.30;
    c2.save();c2.translate(x,y);
    c2.globalAlpha=.20;c2.fillStyle='#1f1f18';
    c2.beginPath();c2.ellipse(0,0,tw*0.58,th*0.34,0,0,7);c2.fill();c2.globalAlpha=1;
    c2.fillStyle='#d9b45c';
    c2.beginPath();c2.ellipse(0,-th*0.66,tw*0.44,th*0.28,0,0,7);c2.fill();
    c2.strokeStyle='#b08f36';c2.lineWidth=w*0.014;
    for(var i=-3;i<=3;i++){c2.beginPath();c2.moveTo(i*tw*0.11,-th*0.80);c2.lineTo(i*tw*0.13,-th*0.44);c2.stroke();}
    c2.fillStyle='#8a5a2f';
    c2.beginPath();c2.moveTo(-tw*0.5,-th*0.58);c2.lineTo(tw*0.5,-th*0.58);c2.lineTo(tw*0.42,th*0.22);c2.lineTo(-tw*0.42,th*0.22);c2.closePath();
    c2.fill();c2.strokeStyle='#5c3a1a';c2.lineWidth=w*0.016;c2.stroke();
    c2.strokeStyle='rgba(58,34,12,.5)';c2.lineWidth=w*0.012;
    c2.beginPath();c2.moveTo(-tw*0.46,-th*0.10);c2.lineTo(tw*0.46,-th*0.10);c2.stroke();
    c2.restore();
  }
  function drawFloats(c2){
    var now=Date.now();
    for(var i=floats.length-1;i>=0;i--){
      var f=floats[i],age=(now-f.t)/1000;
      if(age>1.6){floats.splice(i,1);continue;}
      c2.save();c2.globalAlpha=Math.max(0,1-age/1.6);
      c2.font='bold 9px sans-serif';c2.textAlign='center';
      c2.fillStyle='rgba(0,0,0,.55)';c2.fillText(f.txt,f.x+.6,f.y-age*14+.6);
      c2.fillStyle=f.col;c2.fillText(f.txt,f.x,f.y-age*14);
      c2.restore();
    }
  }
  function paint(){
    try{
      var cv=document.querySelector('#cv');if(!cv)return;
      var c2=cv.getContext('2d');
      var o=window.imgB;
      if(typeof o!=='function'||o.__mz88)return;
      var wf=function(n,cx,by,w){
        if(n==='cow'||n==='a_cow'||/bull|calf|cow/i.test(String(n))){
          var A=window.__mzCowA,B=window.__mzCowB;
          if(!A||!B)return;
          var key=(/bull/i.test(String(n))?'bull':'cow');
          var ref=null;
          try{ for(var i2=0;i2<S.animals.length;i2++){ if(S.animals[i2].id===key){ref=S.animals[i2];break;} } }catch(e){}
          var ph=phase(key);
          var img=ph.down?B:A;
          var ww=w*1.22, hh=ww*img.naturalHeight/img.naturalWidth;
          var dx=0,dy=0;
          try{
            if(ref){
              var pen=penOf(ref);
              if(pen){
                var k=Math.abs(iso(1,0)[0]-iso(0,0)[0]);
                var tx=pen.x+pen.w-0.75, ty=pen.y+0.8;
                var ddx=(tx-ref.x)-(ty-ref.y), ddy=((tx-ref.x)+(ty-ref.y))*0.5;
                dx=ddx*k*ph.mv*0.85; dy=ddy*k*ph.mv*0.85;
              }
            }
          }catch(e){window.__mzErr88b=String(e&&e.message||e);}
          rects[key]={x:cx+dx,y:by-hh+dy,w:ww,h:hh};
          try{
            c2.save();c2.translate(cx+dx,by+dy);
            if(ph.face<0)c2.scale(-1,1);
            c2.drawImage(img,-ww/2,-hh-2+(ph.down?Math.sin(Date.now()/90)*1.2:0),ww,hh);
            c2.restore();
          }catch(e){window.__mzErr88=String(e&&e.message||e);}
          try{ if(ref){ var pn=penOf(ref); if(pn){ var kk=Math.abs(iso(1,0)[0]-iso(0,0)[0]); var tx2=pn.x+pn.w-0.75,ty2=pn.y+0.8;
            drawTrough(c2,cx+((tx2-ref.x)-(ty2-ref.y))*kk, by+(((tx2-ref.x)+(ty2-ref.y))*0.5)*kk+3, ww*0.5); } } }catch(e){}
          drawFloats(c2);
          return;
        }
        var r=o.apply(this,arguments);
        drawFloats(c2);
        return r;
      };
      wf.__mz88=1;
      window.imgB=wf;
    }catch(e){window.__mzErr88=String(e&&e.message||e);}
  }
  setInterval(paint,150);paint();
  window.__mzStage88=1;
  return 'ok88';
})();
