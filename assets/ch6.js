/* 第 6 章 共形映射：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, S2 = Math.SQRT2;
/* complex helpers on [re, im] */
function cadd(a, b){ return [a[0] + b[0], a[1] + b[1]]; }
function csub(a, b){ return [a[0] - b[0], a[1] - b[1]]; }
function cmul(a, b){ return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
function cdiv(a, b){ var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
function bridge(id, x1, x2, y, lab, up){ var s = new Sch(id); mk('path', {d:'M' + x1 + ',' + y + ' Q' + (x1 + x2) / 2 + ',' + (y - (up || 34)) + ' ' + x2 + ',' + y, class:'arr-acc', 'marker-end':s.mk.acc}, s.g); if (lab) s.text((x1 + x2) / 2, y - (up || 34) / 2 - 12, lab, 't', 'middle'); return s; }
function dot(p, x, y){ mk('circle', {cx:p.X(x), cy:p.Y(y), r:4, class:'dot'}, p.d); }

/* ---------- geometry of the derivative: w = z^2 at 1 + i ---------- */
(function(){
  var p = CP('geoF', 40, 25, 80, [-0.3, 2.2], [-0.3, 2.2]).plane();
  p.seg(0, 1, 2.1, 1, 'cv'); p.seg(1, 0, 1, 2.1, 'cv2');
  p.arrow(1, 1, 1.55, 1, 'acc'); p.arrow(1, 1, 1, 1.55, 'blue'); dot(p, 1, 1);
  p.lab(1, 1, 'z_0 = 1 + i', -8, -8, 't', 'end'); p.lab(2.1, 1, 'y = 1', -4, -8, 'tval', 'end'); p.lab(1, 2.1, 'x = 1', 8, 4, 'tblue');
  var q = CP('geoF', 360, 25, 34, [-3.3, 3.4], [-0.4, 4.6]).plane({xl:'u', yl:'v', O:'br'});
  q.curve(function(t){ return t * t - 1; }, function(t){ return 2 * t; }, 0, 2.1, 'cv'); q.curve(function(t){ return 1 - t * t; }, function(t){ return 2 * t; }, 0, 2.1, 'cv2');
  q.arrow(0, 2, 0.6, 2.6, 'acc'); q.arrow(0, 2, -0.6, 2.6, 'blue'); dot(q, 0, 2);
  q.lab(0, 2, 'w_0 = 2i', 10, 5, 't'); q.lab(3, 4.2, 'u = v^{2}/4 − 1', -4, 0, 'tval', 'end'); q.lab(-3, 4.2, 'u = 1 − v^{2}/4', 4, 0, 'tblue');
  q.ang(0, 2, 16, 45, 135, '');
  bridge('geoF', 250, 350, 100, 'w = z^{2}');
  rows(new Sch('geoF'), 262, 140, ['f′(z_0) = 2 + 2i', '伸缩率 2√2', '旋转角 π/4'], ['tval', 't', 't'], 'start', 20);
})();

/* ---------- example 6-1 ---------- */
(function(){
  var p = CP('ex61F', 30, 25, 45, [-1.2, 3.6], [-1.4, 2.2]).plane();
  p.seg(-1.2, 1, 3.6, 1, 'cv', 0.85); p.pole(0, -1, '−i ↦ ∞', 8, 4); p.lab(3.6, 1, '∞ ↦ 2', -4, 20, 'ts', 'end');
  [[0, 'i'], [1, '1 + i'], [2, '2 + i']].forEach(function(t){ dot(p, t[0], 1); p.lab(t[0], 1, t[1], 4, -8, 'tval'); });
  var q = CP('ex61F', 360, 25, 110, [-0.2, 2.3], [-0.8, 0.8]).plane({xl:'u', yl:'v'});
  q.circle(1.5, 0, 0.5, 'cv', [45]);
  [[1, 0, '1', -6, -8, 'end'], [1.2, -0.4, '6/5 − 2i/5', -8, 14, 'end'], [1.5, -0.5, '3/2 − i/2', 6, 18, 'start'], [2, 0, '2', 4, -8, 'start']].forEach(function(t){ dot(q, t[0], t[1]); q.lab(t[0], t[1], t[2], t[3], t[4], 'tval', t[5]); });
  q.lab(1.5, 0.5, '|w − 3/2| = 1/2', 0, -10, 't', 'middle');
  bridge('ex61F', 230, 350, 70, 'w = 2z/(z + i)');
})();

/* ---------- example 6-2 ---------- */
(function(){
  var p = CP('ex62F', 30, 20, 42, [-2.6, 2.4], [-2.4, 2.6]).plane({O:'br'});
  p.region([[-2.4, -2.4], [2.4, 2.4], [-2.6, 2.6], [-2.6, -2.4]], 'zone');
  p.seg(-2.4, -2.4, 2.4, 2.4, 'cv'); dot(p, 0, 1); p.lab(0, 1, 'i', 8, 4, 'tval');
  dot(p, -1, -1); p.lab(-1, -1, '−1 − i', -8, 4, 't', 'end'); dot(p, 0, 0); p.lab(1.9, 1.9, 'y = x', 6, 14, 'tval');
  p.lab(-1.8, 1.6, 'D', 0, 0, 't'); p.pole(0, -1, '', 0, 0); p.lab(0, -1, '−i', 8, 12, 'tred');
  var q = CP('ex62F', 370, 30, 110, [-1.4, 0.6], [-1.3, 0.5]).plane({xl:'u', yl:'v', O:'tr'});
  q.disc(-0.5, -0.5, S2 / 2, 'zone'); q.circle(-0.5, -0.5, S2 / 2, 'cv');
  dot(q, 0, -0.5); q.lab(0, -0.5, '−i/2（i 的像）', -8, 4, 'tval', 'end'); dot(q, -1, 0); q.lab(-1, 0, '−1', -6, -8, 't', 'end'); dot(q, 0, -1); q.lab(0, -1, '−i', 6, 12, 't');
  q.lab(-0.55, -1.0, 'G', 0, 0, 't');
  bridge('ex62F', 250, 360, 80, 'w = 1/(z + i)');
})();

/* ---------- example 6-3: lens to angle ---------- */
(function(){
  var p = CP('ex63F', 30, 20, 75, [-1.5, 1.5], [-1.4, 1.5]).plane({O:'br'});
  var R = S2, arcR = samp(function(t){ return [-1 + R * cos(t), R * sin(t)]; }, -PI / 4, PI / 4, 40), arcL = samp(function(t){ return [1 + R * cos(t), R * sin(t)]; }, 3 * PI / 4, 5 * PI / 4, 40);
  p.region(arcR.concat(arcL), 'zone');
  p.curve(function(t){ return -1 + R * cos(t); }, function(t){ return R * sin(t); }, -PI / 4, PI / 4, 'cv', [0]);
  p.curve(function(t){ return 1 + R * cos(t); }, function(t){ return R * sin(t); }, 3 * PI / 4, 5 * PI / 4, 'cv2', [PI]);
  p.lab(S2 - 1, 0, 'C_1', 6, -8, 'tval'); p.lab(1 - S2, 0, 'C_2', -6, -8, 'tblue', 'end');
  dot(p, 0, 1); p.lab(0, 1, 'i ↦ 0', 8, -4, 't'); p.pole(0, -1, '−i ↦ ∞', 8, 12); dot(p, 0, 0); p.lab(-1.5, -1.4, '内点 0 ↦ −1', 0, 30, 'ts');
  var q = CP('ex63F', 380, 30, 60, [-2.4, 1], [-1.9, 1.9]).plane({xl:'u', yl:'v', O:'br'});
  q.region([[0, 0], [-1.9, -1.9], [-2.4, -1.9], [-2.4, 1.9], [-1.9, 1.9]], 'zone');
  q.seg(0, 0, -1.85, -1.85, 'cv', 0.6); q.seg(0, 0, -1.85, 1.85, 'cv2', 0.6);
  dot(q, -1, 0); q.lab(-1, 0, '−1', 0, 18, 'tval', 'middle');
  q.lab(-1.85, 1.85, 'arg w = 3π/4', 6, 4, 'tblue'); q.lab(-1.85, -1.85, 'arg w = −3π/4', 6, 4, 'tval');
  bridge('ex63F', 260, 370, 80, 'w = (z − i)/(z + i)');
})();

/* ---------- upper half-plane to unit disc ---------- */
(function(){
  var p = CP('typF', 30, 30, 55, [-2.2, 2.2], [-0.6, 2.4]).plane({O:false}); p.lab(2.2, 0, '∞ ↦ 1', -4, -10, 'ts', 'end');
  p.region([[-2.2, 0], [2.2, 0], [2.2, 2.4], [-2.2, 2.4]], 'zone'); p.seg(-2.2, 0, 2.2, 0, 'cv', 0.85);
  [[-1, '−1'], [0, '0'], [1, '1']].forEach(function(t){ dot(p, t[0], 0); p.lab(t[0], 0, t[1], t[0] ? 0 : 5, 18, 'tval', t[0] ? 'middle' : 'start'); });
  dot(p, 0, 1); p.lab(0, 1, 'i', 8, 4, 't');
  var q = CP('typF', 380, 25, 80, [-1.3, 1.5], [-1.3, 1.3]).plane({xl:'u', yl:'v', O:false});
  q.disc(0, 0, 1, 'zone'); q.circle(0, 0, 1, 'cv', [300]);
  [[0, 1, 'i'], [-1, 0, '−1'], [0, -1, '−i'], [1, 0, '1']].forEach(function(t){ dot(q, t[0], t[1]); q.lab(t[0], t[1], t[2], t[0] < 0 ? -6 : 6, t[1] > 0 ? -6 : (t[1] < 0 ? 16 : -8), 'tval', t[0] < 0 ? 'end' : 'start'); });
  dot(q, 0, 0); q.lab(0, 0, '0', 6, -6, 't');
  bridge('typF', 270, 370, 90, 'w = (z − i)/(z + i)');
})();

/* ---------- example 6-4: half disc to first quadrant ---------- */
(function(){
  var p = CP('ex64F', 30, 30, 85, [-1.4, 1.4], [-0.4, 1.4]).plane({O:false});
  p.region([[-1, 0], [1, 0]].concat(samp(function(t){ return [cos(t), sin(t)]; }, 0, PI, 60)), 'zone');
  p.seg(-1, 0, 1, 0, 'cv', 0.5); p.curve(cos, sin, 0, PI, 'cv2', [PI / 3]);
  [[-1, '−1 ↦ 0'], [0, '0 ↦ 1'], [1, '1 ↦ ∞']].forEach(function(t){ dot(p, t[0], 0); p.lab(t[0], 0, t[1], t[0] === 0 ? 4 : 0, 18, 'ts', t[0] === 0 ? 'start' : 'middle'); });
  dot(p, 0, 1); p.lab(0, 1, 'i ↦ i', 8, -6, 'tblue'); dot(p, 0, 0.5); p.lab(0, 0.5, 'i/2', 8, 4, 'tval');
  var q = CP('ex64F', 390, 30, 65, [-0.4, 2.6], [-0.4, 2.3]).plane({xl:'u', yl:'v', O:'tl'});
  q.region([[0, 0], [2.6, 0], [2.6, 2.3], [0, 2.3]], 'zone');
  q.seg(0, 0, 2.5, 0, 'cv', 0.8); q.seg(0, 0, 0, 2.2, 'cv2', 0.8);
  dot(q, 1, 0); q.lab(1, 0, '1', 0, 18, 'tval', 'middle'); dot(q, 0, 1); q.lab(0, 1, 'i', 8, 4, 'tblue');
  dot(q, 0.6, 0.8); q.lab(0.6, 0.8, '0.6 + 0.8i', 8, -4, 'tval');
  bridge('ex64F', 270, 385, 90, 'w = −(z + 1)/(z − 1)');
})();

/* ---------- example 6-5: disc to disc ---------- */
(function(){
  var p = CP('ex65F', 30, 25, 85, [-1.3, 1.4], [-1.3, 1.3]).plane({O:'tl'});
  p.disc(0, 0, 1, 'zone'); p.circle(0, 0, 1, 'cv', [60]);
  dot(p, 0.5, 0); p.lab(0.5, 0, '1/2', 0, 18, 'tval', 'middle'); dot(p, 0, 0); p.lab(0, 0, '0', -6, 16, 't', 'end');
  var q = CP('ex65F', 380, 25, 85, [-1.3, 1.4], [-1.3, 1.3]).plane({xl:'u', yl:'v', O:'tl'});
  q.disc(0, 0, 1, 'zone'); q.circle(0, 0, 1, 'cv', [60]);
  dot(q, 0, 0); q.lab(0, 0, '0', 6, 18, 'tval'); dot(q, -0.5, 0); q.lab(-0.5, 0, '−1/2', 0, -10, 't', 'middle');
  bridge('ex65F', 265, 375, 80, 'w = (2z − 1)/(2 − z)');
  rows(new Sch('ex65F'), 250, 170, ['1/2 ↦ 0，0 ↦ −1/2', 'f′(1/2) = 4/3 > 0', 'arg f′(1/2) = 0'], ['ts', 'ts'], 'start', 20);
})();

/* ---------- example 6-6: sector ---------- */
(function(){
  function sector(id, x0, u, a0, a1, r, lim, labs){
    var p = CP(id, x0, 30, u, lim[0], lim[1]).plane({xl:labs[0], yl:labs[1], O:false});
    p.region([[0, 0]].concat(samp(function(t){ return [r * cos(t), r * sin(t)]; }, a0, a1, 40)), 'zone');
    p.seg(0, 0, r * cos(a0), r * sin(a0), 'cv'); p.seg(0, 0, r * cos(a1), r * sin(a1), 'cv2'); p.curve(function(t){ return r * cos(t); }, function(t){ return r * sin(t); }, a0, a1, 'cv4');
    return p;
  }
  var a = sector('ex66F', 20, 45, PI / 4, PI / 2, 2, [[-0.4, 2.4], [-0.4, 2.4]], ['x', 'y']);
  a.lab(0, 2, '2i', -6, 4, 'ts', 'end'); a.lab(0.5, 1.2, 'D', 0, 0, 't');
  var b = sector('ex66F', 220, 45, 0, PI / 4, 2, [[-0.4, 2.4], [-0.4, 2.4]], ['', '']);
  b.lab(2, 0, '2', 0, 18, 'ts', 'middle'); b.lab(0, 2.2, 'w_1 = ze^{−iπ/4}', 0, 0, 'tval');
  var c = sector('ex66F', 430, 5.6, 0, PI, 16, [[-17, 18], [-3, 19]], ['u', 'v']);
  c.lab(16, 0, '16', 0, 18, 'tval', 'middle'); c.lab(-16, 0, '−16', 0, 18, 'tval', 'middle'); c.lab(9, 15, 'w = w_1^{4}', 0, 0, 'tval');
  bridge('ex66F', 135, 225, 70, '旋转 −π/4', 26); bridge('ex66F', 335, 435, 70, '四次方', 26);
})();

/* ---------- example 6-7: four steps ---------- */
function panel(id, x0, kind){
  var p = CP(id, x0, 40, 48, [-1.3, 1.3], [-1.3, 1.3]).plane({xl:'', yl:'', O:false});
  if (kind === 'half'){ p.region([[-1, 0], [1, 0]].concat(samp(function(t){ return [cos(t), sin(t)]; }, 0, PI, 40)), 'zone'); p.seg(-1, 0, 1, 0, 'cv'); p.curve(cos, sin, 0, PI, 'cv2'); }
  if (kind === 'quad'){ p.region([[0, 0], [1.3, 0], [1.3, 1.3], [0, 1.3]], 'zone'); p.seg(0, 0, 1.25, 0, 'cv'); p.seg(0, 0, 0, 1.25, 'cv2'); }
  if (kind === 'upper'){ p.region([[-1.3, 0], [1.3, 0], [1.3, 1.3], [-1.3, 1.3]], 'zone'); p.seg(0, 0, 1.25, 0, 'cv'); p.seg(-1.25, 0, 0, 0, 'cv2'); }
  if (kind === 'disc'){ p.disc(0, 0, 1, 'zone'); p.circle(0, 0, 1, 'cv'); }
  return p;
}
(function(){
  panel('ex67F', 15, 'half'); panel('ex67F', 175, 'quad'); panel('ex67F', 335, 'upper'); panel('ex67F', 495, 'disc');
  var s = new Sch('ex67F');
  [[145, 175, 'z_1 = −(z + 1)/(z − 1)'], [305, 335, 'z_2 = z_1^{2}'], [465, 495, 'w = (z_2 − i)/(z_2 + i)']].forEach(function(t, i){ s.arrow(t[0] - 8, 62, t[1] + 6, 62, '', 'acc'); s.text((t[0] + t[1]) / 2 - 3, 190 + (i % 2) * 20, t[2], 't', 'middle'); });
  ['D：上半圆盘', '第一象限', '上半平面', '单位圆'].forEach(function(t, i){ s.text(15 + 160 * i, 22, t, 'ts', 'start'); });
})();

/* ---------- example 6-8: tangent circles ---------- */
(function(){
  var p = CP('ex68F', 10, 40, 30, [-2.3, 2.3], [-2.3, 2.3]).plane({xl:'', yl:'', O:false});
  var d = 'M' + p.X(-2) + ',' + p.Y(0) + ' a60,60 0 1,0 120,0 a60,60 0 1,0 -120,0Z M' + p.X(0) + ',' + p.Y(0) + ' a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0Z';
  mk('path', {d:d, 'fill-rule':'evenodd', class:'zone'}, p.bg);
  p.circle(0, 0, 2, 'cv'); p.circle(1, 0, 1, 'cv2'); dot(p, 2, 0); p.lab(2, 0, '2', 6, 14, 'tred'); p.lab(-2, 0, '−2', -4, -6, 'ts', 'end');
  var q = CP('ex68F', 170, 40, 120, [-0.25, 0.75], [-0.6, 0.6]).plane({xl:'', yl:'', O:false});
  q.region([[0, -0.6], [0.5, -0.6], [0.5, 0.6], [0, 0.6]], 'zone'); q.seg(0, -0.6, 0, 0.6, 'cv2'); q.seg(0.5, -0.6, 0.5, 0.6, 'cv');
  q.lab(0.5, -0.6, '1/2', 4, 14, 'ts'); q.lab(0, -0.6, '0', -4, 14, 'ts', 'end');
  var r = CP('ex68F', 320, 40, 34, [-2, 2], [-0.6, 3.6]).plane({xl:'', yl:'', O:false});
  r.region([[-2, 0], [2, 0], [2, PI], [-2, PI]], 'zone'); r.seg(-2, 0, 2, 0, 'cv2'); r.seg(-2, PI, 2, PI, 'cv'); r.lab(0, PI, 'πi', 6, -6, 'ts');
  var t = CP('ex68F', 490, 40, 55, [-1.3, 1.3], [-1.3, 1.3]).plane({xl:'', yl:'', O:false});
  t.disc(0, 0, 1, 'zone'); t.circle(0, 0, 1, 'cv');
  var s = new Sch('ex68F');
  [[150, 172, 'z_1 = z/(z − 2)'], [300, 322, 'z_3 = 2πiz_1'], [462, 492, 'w = (e^{ζ} − i)/(e^{ζ} + i)，ζ = z_3']].forEach(function(a, i){ s.arrow(a[0], 62, a[1], 62, '', 'acc'); s.text((a[0] + a[1]) / 2, 222 + (i % 2) * 20, a[2], 't', 'middle'); });
  ['D', '0 < Re z_1 < 1/2', '0 < Im z_3 < π', '单位圆'].forEach(function(x, i){ s.text([10, 170, 320, 490][i], 22, x, 'ts', 'start'); });
})();

function lazy(name, fn){ var d = document.querySelector('details[data-demo="' + name + '"]'); if (!d) return;
  d.addEventListener('toggle', function(){ if (d.open && !d.__done){ d.__done = true; fn(); } }); }
function clr(id){ var s = document.getElementById(id); s.innerHTML = ''; s.__mk = null; return s; }

/* ---------- local grid under w = z^2 (drawn on first open) ---------- */
lazy('grid', function(){
  bindSliders(['gx', 'gy'], {gx:function(v){ return 'x_0=' + nf(v, 1); }, gy:function(v){ return 'y_0=' + nf(v, 1); }}, function(v){
    var x0 = v.gx, y0 = v.gy, svg = clr('gridF'), h = 0.1, n = 6, m = 2 * Math.hypot(x0, y0);
    var p = CP(svg, 20, 10, 60, [-2, 2], [-2, 2]).plane();
    for (var k = -n / 2; k <= n / 2; k++){
      p.seg(x0 - n / 2 * h, y0 + k * h, x0 + n / 2 * h, y0 + k * h, 'cv'); p.seg(x0 + k * h, y0 - n / 2 * h, x0 + k * h, y0 + n / 2 * h, 'cv2'); }
    dot(p, x0, y0);
    /* right: true image of the same grid lines under z^2 */
    var q = CP(svg, 360, 10, 27, [-4.5, 4.5], [-4.5, 4.5]).plane({xl:'u', yl:'v'});
    for (var j = -n / 2; j <= n / 2; j++){ (function(c){
      q.curve(function(t){ return t * t - c * c; }, function(t){ return 2 * t * c; }, x0 - n / 2 * h, x0 + n / 2 * h, 'cv', null, 30); })(y0 + j * h);
      (function(c){ q.curve(function(t){ return c * c - t * t; }, function(t){ return 2 * c * t; }, y0 - n / 2 * h, y0 + n / 2 * h, 'cv2', null, 30); })(x0 + j * h); }
    dot(q, x0 * x0 - y0 * y0, 2 * x0 * y0);
    var ang = Math.atan2(y0, x0) * 180 / PI;
    setTex(document.getElementById('gridOut'), "\\(f'(z_0)=2z_0=" + nf(2 * x0, 1) + (y0 < 0 ? '-' : '+') + nf(Math.abs(2 * y0), 1) + "i\\)　伸缩率 \\(|f'|=" + m.toFixed(2) + "\\)　旋转角 \\(\\arg f'=" + (m < 1e-9 ? '\\text{无定义}' : ang.toFixed(0) + '^\\circ') + "\\)");
  });
});

/* ---------- hands-on 6-1: e^z at 1 + iπ/2 ---------- */
(function(){
  var p = CP('expGeoF', 30, 25, 55, [-0.4, 2.4], [-0.3, 3.1]).plane();
  p.seg(-0.4, PI / 2, 2.4, PI / 2, 'cv', 0.9); p.seg(1, -0.3, 1, 3.1, 'cv2', 0.95);
  p.arrow(1, PI / 2, 1.6, PI / 2, 'acc'); p.arrow(1, PI / 2, 1, PI / 2 + 0.6, 'blue'); dot(p, 1, PI / 2);
  p.lab(1, PI / 2, 'z_0 = 1 + πi/2', 8, -10, 't'); p.lab(2.4, PI / 2, 'y = π/2', -4, 18, 'tval', 'end'); p.lab(1, 3.1, 'x = 1', 8, 6, 'tblue');
  var q = CP('expGeoF', 360, 20, 36, [-3.2, 3.4], [-0.6, 5.6]).plane({xl:'u', yl:'v', O:'br'});
  q.seg(0, 0.3, 0, 5.6, 'cv', 0.95); q.curve(function(t){ return Math.E * cos(t); }, function(t){ return Math.E * sin(t); }, 0, PI, 'cv2', [0.4]);
  var e = Math.E; q.arrow(0, e, 0, e + 1.0, 'acc'); q.arrow(0, e, -1.0, e, 'blue'); dot(q, 0, e);
  q.lab(0, e, 'w_0 = ei', 8, -10, 't'); q.lab(e, 0, '|w| = e', 4, 16, 'tblue'); q.lab(0, 4.6, '射线 arg w = π/2', 10, 0, 'tval');
  bridge('expGeoF', 230, 330, 100, 'w = e^{z}');
  rows(new Sch('expGeoF'), 232, 150, ['f′(z_0) = ei', '伸缩率 e ≈ 2.72', '旋转角 π/2'], ['tval', 't', 't'], 'start', 20);
})();

/* ---------- inversion: |z - 1| = 1 -> u = 1/2 ---------- */
(function(){
  var p = CP('invF', 30, 30, 75, [-0.6, 2.6], [-1.3, 1.4]).plane();
  p.circle(1, 0, 1, 'cv', [45, 225]);
  [[2, 0, '2', 6, -8], [1, 1, '1 + i', 6, -8], [1, -1, '1 − i', 6, 14]].forEach(function(t){ dot(p, t[0], t[1]); p.lab(t[0], t[1], t[2], t[3], t[4], 'tval'); });
  p.lab(0, 0, '0 ↦ ∞', 8, 16, 'tred');
  var q = CP('invF', 370, 30, 110, [-0.4, 1.6], [-0.95, 0.95]).plane({xl:'u', yl:'v'});
  q.seg(0.5, -0.95, 0.5, 0.95, 'cv', 0.3);
  [[0.5, 0, '1/2', 6, 14], [0.5, -0.5, '1/2 − i/2', 6, 4], [0.5, 0.5, '1/2 + i/2', 6, 4]].forEach(function(t){ dot(q, t[0], t[1]); q.lab(t[0], t[1], t[2], t[3], t[4], 'tval'); });
  q.lab(0.5, 0.95, 'u = 1/2', 6, 10, 't');
  bridge('invF', 250, 380, 80, 'w = 1/z');
})();

/* ---------- symmetric points and an orthogonal circle ---------- */
(function(){
  var p = CP('symF', 40, 15, 70, [-1.3, 2.6], [-1.2, 1.9]).plane();
  p.circle(0, 0, 1, 'cvthin');
  var cx = 1.25, cy = 0.75, r = Math.sqrt(cx * cx + cy * cy - 1), T = [0.2139, 0.9768];
  p.circle(cx, cy, r, 'cv2');
  p.seg(0, 0, T[0], T[1], 'cv3'); p.seg(T[0], T[1], cx, cy, 'cvdash');
  dot(p, 0.5, 0); dot(p, 2, 0); dot(p, T[0], T[1]); dot(p, cx, cy);
  p.lab(0.5, 0, 'z_1 = 0.5', 0, 32, 'tval', 'middle'); p.lab(2, 0, 'z_2 = 2', 4, 16, 'tval');
  p.lab(T[0], T[1], 'T', 6, 22, 't');
  p.lab(-0.71, -0.71, '|z| = 1', -6, 14, 'ts', 'end');
  rows(new Sch('symF'), 360, 60, ['|z_1| · |z_2| = 0.5 × 2 = 1 = R^{2}', '蓝圆过 z_1、z_2：圆心 1.25 + 0.75i，半径 ≈ 1.06', '圆心到原点距离² = 2.125 = 1 + 1.125', '所以两圆在 T 处正交，OT 是切线'], ['tval', 'ts', 'ts', 't'], 'start', 30);
})();

/* ---------- hands-on 6-2: three points ---------- */
(function(){
  var p = CP('threeF', 30, 15, 34, [-3.2, 3.2], [-4.3, 1.8]).plane({O:'tl'});
  p.circle(0, -1.5, 2.5, 'cv', [200]);
  [[2, 0, 'z_1 = 2', 6, -8, 'start'], [0, 1, 'z_2 = i', 8, -8, 'start'], [-2, 0, 'z_3 = −2', -6, -8, 'end']].forEach(function(t){ dot(p, t[0], t[1]); p.lab(t[0], t[1], t[2], t[3], t[4], 'tval', t[5]); });
  p.pole(0, -2 / 3, '−2i/3', 8, 4);
  p.lab(2.165, -2.75, '|z + 3i/2| = 5/2', 8, 14, 'ts');
  var q = CP('threeF', 400, 30, 85, [-1.4, 1.4], [-1.3, 1.4]).plane({xl:'u', yl:'v'});
  q.circle(0, 0, 1, 'cv', [200], true);
  [[-1, 0, 'w_1 = −1', -6, 16, 'end'], [0, 1, 'w_2 = i', 6, -6, 'start'], [1, 0, 'w_3 = 1', 6, 16, 'start']].forEach(function(t){ dot(q, t[0], t[1]); q.lab(t[0], t[1], t[2], t[3], t[4], 'tval', t[5]); });
  q.lab(0.72, -0.72, '|w| = 1', 8, 14, 'ts');
  bridge('threeF', 255, 390, 150, 'w = (z − 6i)/(3iz − 2)', 30);
})();

/* ---------- e^z: strip of width h -> angle h (drawn on first open) ---------- */
lazy('expm', function(){
  bindSliders(['eh'], {eh:function(v){ return 'h=' + v.toFixed(1); }}, function(v){
    var h = v.eh, svg = clr('expDemo');
    var p = CP(svg, 20, 15, 34, [-2, 2], [-0.4, 6.5]).plane();
    p.region([[-2, 0], [2, 0], [2, h], [-2, h]], 'zone');
    p.seg(-2, 0, 2, 0, 'cv'); p.seg(-2, h, 2, h, 'cv3');
    [-1, 0, 0.5].forEach(function(x){ p.seg(x, 0, x, h, 'cv2'); });
    [h / 3, 2 * h / 3].forEach(function(y){ p.seg(-2, y, 2, y, 'cvdash'); });
    p.lab(2, h, 'y = h', -4, -6, 'tred', 'end');
    var R = 2.2, q = CP(svg, 330, 20, 60, [-2.3, 2.3], [-2.3, 2.3]).plane({xl:'u', yl:'v', O:false});
    var a = Math.min(h, 2 * PI - 0.01);
    q.region([[0, 0]].concat(samp(function(t){ return [R * cos(t), R * sin(t)]; }, 0, a, 80)), 'zone');
    q.seg(0, 0, R, 0, 'cv'); q.seg(0, 0, R * cos(a), R * sin(a), 'cv3');
    [-1, 0, 0.5].forEach(function(x){ var r = Math.exp(x); q.curve(function(t){ return r * cos(t); }, function(t){ return r * sin(t); }, 0, a, 'cv2'); });
    [h / 3, 2 * h / 3].forEach(function(y){ q.seg(0, 0, R * cos(y), R * sin(y), 'cvdash'); });
    setTex(document.getElementById('expOut'), '带形 \\(0\\lt\\operatorname{Im}z\\lt' + h.toFixed(1) + '\\) \\(\\longrightarrow\\) 角形 \\(0\\lt\\arg w\\lt' + h.toFixed(1) + '\\)（\\(' + (h * 180 / PI).toFixed(0) + '^\\circ\\)）' + (Math.abs(h - PI) < 0.11 ? '，接近上半平面' : ''));
  });
});

/* ---------- hands-on 6-3: strip -> first quadrant -> upper half plane ---------- */
(function(){
  var p = CP('stripF', 20, 30, 40, [-2, 2], [-0.4, 2.3]).plane();
  p.region([[-2, 0], [2, 0], [2, PI / 2], [-2, PI / 2]], 'zone');
  p.seg(-2, 0, 2, 0, 'cv', 0.8); p.seg(2, PI / 2, -2, PI / 2, 'cv3', 0.8); dot(p, 0, PI / 4);
  p.lab(-2, PI / 2, 'y = π/2', 2, -8, 'tred'); p.lab(0, PI / 4, 'πi/4', 6, 4, 'tval');
  var q = CP('stripF', 240, 40, 55, [-0.3, 2], [-0.3, 2]).plane({xl:'', yl:''});
  q.region([[0, 0], [2, 0], [2, 2], [0, 2]], 'zone'); q.seg(0, 0, 2, 0, 'cv', 0.6); q.seg(0, 2, 0, 0, 'cv3', 0.6);
  dot(q, S2 / 2, S2 / 2); q.lab(S2 / 2, S2 / 2, 'e^{πi/4}', 6, -6, 'tval');
  var r = CP('stripF', 420, 40, 50, [-2, 2], [-0.3, 2]).plane({xl:'', yl:''});
  r.region([[-2, 0], [2, 0], [2, 2], [-2, 2]], 'zone'); r.seg(0, 0, 2, 0, 'cv', 0.6); r.seg(-2, 0, 0, 0, 'cv3', 0.4);
  dot(r, 0, 1); r.lab(0, 1, 'i', 6, -6, 'tval');
  bridge('stripF', 190, 250, 60, 'e^{z}', 26); bridge('stripF', 365, 420, 60, 'w_1^{2}', 26);
  rows(new Sch('stripF'), 20, 215, ['复合：w = (e^{z})^{2} = e^{2z}，也可以先 2z 再 e^{z}'], 'tval');
})();

initPage(6);
})();
