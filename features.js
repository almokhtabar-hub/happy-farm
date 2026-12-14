/* MZ build 43a 2026-12-14T08:40Z */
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
            d.btn.style.left=Math.round(r.x+8)+'px'; d.btn.style.top=Math.round(r.y-6)+'px';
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

/* ===== MZ stage43: classic ground pass (grass, tilled soil, dirt yards) ===== */
(function () {
  if (window.__mzStage43) return;
  window.__mzStage43 = 1;
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R = rng(20261214);
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; Object.defineProperty(c, 'naturalWidth', { value: w }); Object.defineProperty(c, 'naturalHeight', { value: h }); return c; }
  function imgs() { try { return typeof IMGS !== 'undefined' ? IMGS : null; } catch (e) { return null; } }
  var IM = imgs(); if (!IM) return;

  /* ---- seamless grass ---- */
  var W = 840, H = 840, gc = mk(W, H), g = gc.getContext('2d'), i, ox, oy, x, y;
  g.fillStyle = '#6ba338'; g.fillRect(0, 0, W, H);
  for (i = 0; i < 80; i++) {
    x = R() * W; y = R() * H; var rad = 50 + R() * 140, dk = R() < 0.52;
    var col = dk ? 'rgba(70,116,32,' : 'rgba(156,202,88,';
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) {
      var grd = g.createRadialGradient(x + ox * W, y + oy * H, 0, x + ox * W, y + oy * H, rad);
      grd.addColorStop(0, col + '0.30)'); grd.addColorStop(0.6, col + '0.12)'); grd.addColorStop(1, col + '0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x + ox * W, y + oy * H, rad, 0, 6.2832); g.fill();
    }
  }
  g.lineWidth = 1; g.lineCap = 'round';
  for (i = 0; i < 3400; i++) {
    x = R() * W; y = R() * H; var l = 2 + R() * 4.5, a = -0.9 + R() * 1.8, t = R();
    g.strokeStyle = t < 0.40 ? 'rgba(52,98,26,0.50)' : t < 0.85 ? 'rgba(148,200,82,0.42)' : 'rgba(198,228,132,0.55)';
    var dx = Math.sin(a) * l, dy = -Math.cos(a) * l;
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) { g.beginPath(); g.moveTo(x + ox * W, y + oy * H); g.lineTo(x + ox * W + dx, y + oy * H + dy); g.stroke(); }
  }
  for (i = 0; i < 70; i++) {
    x = R() * W; y = R() * H; var fw = R() < 0.55;
    g.fillStyle = fw ? 'rgba(250,246,220,0.75)' : 'rgba(248,226,120,0.8)';
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) { g.beginPath(); g.arc(x + ox * W, y + oy * H, 1.5, 0, 6.2832); g.fill(); }
  }

  /* ---- tilled soil plot ---- */
  var SW = 417, SH = 300, sc = mk(SW, SH), s = sc.getContext('2d');
  s.save();
  s.beginPath(); s.moveTo(0, 150); s.lineTo(208.5, 0); s.lineTo(417, 150); s.lineTo(208.5, 300); s.closePath(); s.clip();
  var bg = s.createLinearGradient(40, 30, 380, 270);
  bg.addColorStop(0, '#8b5c34'); bg.addColorStop(0.55, '#74482a'); bg.addColorStop(1, '#5a3519');
  s.fillStyle = bg; s.fillRect(0, 0, SW, SH);
  for (var k = 0; k <= 11; k++) {
    var t2 = k / 11;
    var ax = 208.5 * t2, ay = 150 + 150 * t2, bx = 208.5 + 208.5 * t2, by = 150 * t2;
    s.beginPath(); s.moveTo(ax, ay); s.lineTo(bx, by);
    s.strokeStyle = 'rgba(40,20,8,0.30)'; s.lineWidth = 7; s.stroke();
    s.beginPath(); s.moveTo(ax + 2, ay + 3.5); s.lineTo(bx + 2, by + 3.5);
    s.strokeStyle = 'rgba(255,208,155,0.20)'; s.lineWidth = 3; s.stroke();
  }
  for (i = 0; i < 380; i++) {
    var px = R() * SW, py = R() * SH;
    if (Math.abs(px - 208.5) / 208.5 + Math.abs(py - 150) / 150 > 0.96) continue;
    var rr = 1.4 + R() * 4.0;
    s.fillStyle = R() < 0.5 ? 'rgba(255,214,164,0.18)' : 'rgba(26,11,2,0.20)';
    s.beginPath(); s.ellipse(px, py, rr, rr * 0.6, R() * 3, 0, 6.2832); s.fill();
  }
  s.restore();
  s.beginPath(); s.moveTo(208.5, 0); s.lineTo(417, 150); s.lineTo(208.5, 300);
  s.strokeStyle = 'rgba(30,14,4,0.5)'; s.lineWidth = 5; s.stroke();
  s.beginPath(); s.moveTo(0, 150); s.lineTo(208.5, 0); s.lineTo(417, 150);
  s.strokeStyle = 'rgba(255,222,175,0.26)'; s.lineWidth = 3; s.stroke();

  /* ---- packed dirt for building yards ---- */
  var DW = 128, dirt = mk(DW, DW), dg = dirt.getContext('2d');
  dg.fillStyle = '#9c7444'; dg.fillRect(0, 0, DW, DW);
  for (i = 0; i < 900; i++) {
    x = R() * DW; y = R() * DW; var dr = 0.8 + R() * 2.4, dkc = R() < 0.55;
    dg.fillStyle = dkc ? 'rgba(96,64,32,0.30)' : 'rgba(214,182,132,0.28)';
    for (ox = -1; ox <= 1; ox++) for (oy = -1; oy <= 1; oy++) { dg.beginPath(); dg.arc(x + ox * DW, y + oy * DW, dr, 0, 6.2832); dg.fill(); }
  }

  IM.grass = gc; IM.soil = sc;
  try { gpat = null; } catch (e) {}

  var dirtPat = null;
  try { var cvEl = document.getElementById('cv'); var c2 = cvEl && cvEl.getContext ? cvEl.getContext('2d') : null; if (c2) { dirtPat = c2.createPattern(dirt, 'repeat'); if (dirtPat && dirtPat.setTransform) dirtPat.setTransform(new DOMMatrix().scale(0.5)); } } catch (e) {}

  window.__mzStage43Info = { soil: [sc.naturalWidth, sc.naturalHeight], grass: [gc.naturalWidth, gc.naturalHeight] };
  if (typeof frame === 'function') { try { frame(performance.now()); } catch (e) {} }
  return 'ok43';
})();
/* MZ build 42a 2026-12-14T08:15Z */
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
            d.btn.style.left=Math.round(r.x+8)+'px'; d.btn.style.top=Math.round(r.y-6)+'px';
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
