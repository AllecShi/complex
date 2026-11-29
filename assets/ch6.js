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

initPage(6);
})();
