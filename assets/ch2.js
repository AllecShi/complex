/* 第 2 章 解析函数：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, S3 = Math.sqrt(3), E = Math.E;
function sinh(x){ return (Math.exp(x) - Math.exp(-x)) / 2; }
function cosh(x){ return (Math.exp(x) + Math.exp(-x)) / 2; }
/* dashed arrow from one point to another inside a plot (image of a point) */
function mapArrow(p, a, b, c){ var s = new Sch(p.svg); var x1 = p.X(a[0]), y1 = p.Y(a[1]), x2 = p.X(b[0]), y2 = p.Y(b[1]), L = Math.hypot(x2 - x1, y2 - y1), k = 9 / L;
  mk('line', {x1:x1 + (x2 - x1) * k, y1:y1 + (y2 - y1) * k, x2:x2 - (x2 - x1) * k, y2:y2 - (y2 - y1) * k, class:'arr-' + (c || 'acc'), style:'stroke-dasharray:5 4', 'marker-end':s.mk[c || 'acc']}, s.g); }
function bridge(id, x1, x2, y, lab){ var s = new Sch(id); mk('path', {d:'M' + x1 + ',' + y + ' Q' + (x1 + x2) / 2 + ',' + (y - 40) + ' ' + x2 + ',' + y, class:'arr-acc', 'marker-end':s.mk.acc}, s.g); s.text((x1 + x2) / 2, y - 26, lab, 't', 'middle'); return s; }

/* ---------- Δz approaching along two directions ---------- */
function approach(id, z0, hl, vl, rws, cls){
  var p = CP(id, 40, 20, 62, [-0.5, 3.2], [-0.5, 2.7]).plane();
  p.seg(z0[0] + 1.3, z0[1], z0[0] + 0.12, z0[1], 'cv', 0.5); p.seg(z0[0], z0[1] + 1.3, z0[0], z0[1] + 0.12, 'cv2', 0.5);
  p.pt(z0[0], z0[1], 'z_0', -8, -8, 't', 'end');
  p.lab(z0[0] + 0.15, z0[1], hl, 0, 24, 'tval'); p.lab(z0[0], z0[1] + 1.3, vl, 10, 6, 'tblue');
  p.rows(330, 50, rws, cls, 'start', 30);
}
approach('dzF', [1.4, 1], 'Δz = Δx → 差商 1', 'Δz = iΔy → 差商 2', ['f(z) = x + 2iy', 'Δw = Δx + 2iΔy', '水平：Δw/Δz = Δx/Δx = 1', '竖直：Δw/Δz = 2iΔy/(iΔy) = 2', '1 ≠ 2：极限与方向有关，不可导'], ['t', 't', 'tval', 'tblue', 'tred']);
approach('crF', [1.4, 1], 'u_x + iv_x = 2 + 2i', 'v_y − iu_y = 2 + 2i', ['f = z^{2}，z_0 = 1 + i', 'u = x^{2} − y^{2}，v = 2xy', 'u_x = 2，v_y = 2（相等）', 'u_y = −2，v_x = 2（互为相反数）', 'f′(z_0) = 2 + 2i = 2z_0'], ['t', 't', 'tval', 'tval', 't']);

/* ---------- example 2-1 ---------- */
(function(){
  var p = CP('ex21F', 40, 20, 110, [-1.2, 1.4], [-0.75, 0.85]).plane({O:'br'});
  p.pole(-0.5, 0, 'z = −1/2', -8, -10); p.pole(0.5, 0, 'z = 1/2', 8, -10);
  p.pt(0, 0); p.lab(0, 0, 'f(0) = −3，f′(0) = −1', 8, 34, 'tval');
  p.rows(360, 50, ['分母 4z^{2} − 1 = 0 → z = ±1/2', '解析区域：除去 ±1/2 的全平面', 'f′(z) = (−4z^{2} − 24z − 1)/(4z^{2} − 1)^{2}', 'f′(0) = −1/1 = −1'], ['t', 'tval', 't', 'tval'], 'start', 30);
})();

/* ---------- example 2-2 ---------- */
(function(){
  var p = CP('ex22F', 30, 30, 55, [-0.6, 2.2], [-1.6, 1.6]).plane();
  p.arrow(0, 0, 1, 1, 'acc'); p.arrow(0, 0, 1, -1, 'blue'); p.seg(1, 1, 1, -1, 'cvdash');
  p.lab(1, 1, 'z = 1 + i', 6, -4, 'tval'); p.lab(1, -1, 'z̄ = 1 − i', 6, 12, 'tblue');
  p.rows(30, 225, ['(1) u_x = 1，v_y = −1：处处不等'], 'tred');
  var q = CP('ex22F', 370, 30, 55, [-0.6, 2.6], [-0.6, 2.6]).plane({O:'br'});
  q.seg(-0.5, -0.5, 2.4, 2.4, 'cv'); q.pt(1, 1, 'f′(1 + i) = 2', 8, 12, 'tval');
  q.lab(2.2, 2.2, 'y = x', -8, -4, 'tval', 'end');
  q.rows(320, 225, ['(2) 只有直线 y = x 上 `C-R` 成立'], 'tval');
})();

/* ---------- example 2-3 ---------- */
(function(){
  var p = CP('ex23F', 40, 20, 55, [-0.5, 1.8], [-0.4, 2.4]).plane();
  p.pt(1, PI / 2, 'z = 1 + (π/2)i', 8, -4, 'tval'); p.seg(1, PI / 2, 1, 0, 'cvdash'); p.lab(1, 0, '1', 0, 16, 'ts', 'middle');
  var q = CP('ex23F', 300, 20, 55, [-0.5, 1.2], [-0.4, 3.2]).plane({xl:'u', yl:'v'});
  q.pt(0, E, 'f = ei ≈ 2.718i', 8, 4, 'tval');
  bridge('ex23F', 178, 296, 160, 'f = e^{z}');
  q.rows(470, 60, ['u_x = e cos(π/2) = 0', 'v_y = e cos(π/2) = 0', 'u_y = −e sin(π/2) = −e', 'v_x = e sin(π/2) = e', 'f′ = u_x + iv_x = ei = f'], ['ts', 'ts', 'ts', 'ts', 'tval'], 'start', 26);
})();

/* ---------- example 2-4 ---------- */
(function(){
  var s = new Sch('ex24F');
  rows(s, 30, 40, ['u_x = 2x + Ay　　v_y = Dx + 2y', 'u_x = v_y：x 的系数 2 = D，y 的系数 A = 2', 'u_y = Ax + 2By　　v_x = 2Cx + Dy', 'u_y = −v_x：A = −2C，2B = −D', '→ A = 2，B = −1，C = −1，D = 2'], ['t', 'tval', 't', 'tval', 'tred'], 'start', 32);
  var p = CP('ex24F', 420, 20, 40, [-0.5, 3], [-0.5, 3]).plane();
  p.pt(1, 1, 'z = 1 + i', 6, 14, 't'); p.pt(2, 2, 'f = 2 + 2i', 6, -6, 'tval');
  mapArrow(p, [1, 1], [2, 2]);
})();

/* ---------- level curves of z^2 ---------- */
(function(){
  var p = CP('harmF', 40, 15, 46, [-2.6, 2.6], [-2.6, 2.6]).plane({O:false});
  [1, 3].forEach(function(c){
    var a = Math.sqrt(c), T = Math.acosh(Math.hypot(2.6, 2.6) / a) ;
    [1, -1].forEach(function(sg){
      p.curve(function(t){ return sg * a * cosh(t); }, function(t){ return a * sinh(t); }, -T, T, 'cv');
      p.curve(function(t){ return a * sinh(t); }, function(t){ return sg * a * cosh(t); }, -T, T, 'cv');
    });
  });
  [1, 3, -1, -3].forEach(function(c){
    p.fn(function(x){ return c / (2 * x); }, 'cv2', 0.05, 2.6); p.fn(function(x){ return c / (2 * x); }, 'cv2', -2.6, -0.05);
  });
  /* clip curves to the square */
  var cp = mk('clipPath', {id:'harmClip'}, p.svg); mk('rect', {x:p.X(-2.6), y:p.Y(2.6), width:p.b.w, height:p.b.h}, cp); p.g.setAttribute('clip-path', 'url(#harmClip)');
  p.rows(330, 50, ['f = z^{2} = (x^{2} − y^{2}) + i·2xy', 'u = x^{2} − y^{2} = ±1, ±3（青绿）', 'v = 2xy = ±1, ±3（蓝）', 'u_{xx} + u_{yy} = 2 − 2 = 0', '两族曲线处处正交'], ['t', 'tval', 'tblue', 't', 'ts'], 'start', 30);
})();

/* ---------- example 2-5 ---------- */
(function(){
  var p = CP('ex25F', 40, 20, 55, [-2.4, 1.6], [-1.4, 2.4]).plane();
  p.pt(0, 1, 'i', 8, -2, 'tblue'); p.pt(0, -1, 'f(i) = −i', 8, 4, 'tval'); mapArrow(p, [0, 1], [0, -1]);
  p.pt(1, 1, '1 + i', 6, -6, 'tblue'); p.pt(-2, 2, 'f(1 + i)', 0, -10, 'tval', 'middle'); mapArrow(p, [1, 1], [-2, 2]);
  p.rows(320, 46, ['偏积分：v = 3x^{2}y − y^{3} + c', '不定积分：f′ = 3z^{2}，f = z^{3} + iC', 'f(i) = −i + iC = −i → C = 0', 'f(z) = z^{3}', '检验：(1 + i)^{3} = −2 + 2i'], ['t', 't', 't', 'tval', 'ts'], 'start', 32);
})();

/* ---------- example 2-6 ---------- */
(function(){
  var p = CP('ex26F', 40, 20, 60, [-0.6, 2.6], [-1.5, 1.6]).plane();
  p.pt(2, 0, '2', 0, -10, 'tblue', 'middle'); p.pt(0, -1, 'f(2) = −i', 8, 14, 'tval'); mapArrow(p, [2, 0], [0, -1]);
  p.pt(1, 1, '1 + i', 6, -6, 'tblue'); p.pt(0, 1, 'f(1 + i) = i', -6, -8, 'tval', 'end'); mapArrow(p, [1, 1], [0, 1]);
  p.pt(1, 0, 'f(1) = 0', 0, 18, 'ts', 'middle');
  p.rows(300, 46, ['u = 2(x − 1)y，u_x = 2y，u_y = 2(x − 1)', 'f′ = u_x − iu_y → −2i(z − 1)', 'f = −i(z − 1)^{2} + iC，f(2) = −i → C = 0', 'f(z) = −i(z − 1)^{2}', 'v = y^{2} − (x − 1)^{2}'], ['t', 't', 't', 'tval', 'ts'], 'start', 32);
})();

/* ---------- exponential map ---------- */
(function(){
  var a = Math.log(2), b = PI / 3;
  var p = CP('expF', 40, 20, 50, [-1, 2], [-0.6, 3.6]).plane();
  p.seg(a, -0.5, a, 3.5, 'cv2'); p.seg(-0.9, b, 1.9, b, 'cv4'); p.pt(a, b, '', 0, 0);
  p.lab(a, 3.5, 'x = ln 2', 6, 10, 'tblue'); p.lab(1.9, b, 'y = π/3', -4, -8, 'tamber', 'end'); p.lab(a, b, 'ln 2 + (π/3)i', 6, 16, 'tval');
  var q = CP('expF', 370, 20, 40, [-2.7, 2.7], [-2.6, 2.6]).plane({xl:'u', yl:'v', O:'br'});
  q.circle(0, 0, 2, 'cv2', [200]); q.seg(0, 0, 2.6 * cos(b), 2.6 * sin(b), 'cv4', 0.9);
  q.pt(1, S3, '1 + √3i', 8, -2, 'tval'); q.lab(-2, 0, '|w| = 2', -4, -8, 'tblue', 'end');
  bridge('expF', 200, 350, 90, 'w = e^{z}');
})();

/* ---------- logarithm ---------- */
(function(){
  var p = CP('lnF', 30, 40, 48, [-2.3, 2.3], [-1.7, 1.7]).plane({O:'br'});
  p.region([[-2.3, -1.7], [2.3, -1.7], [2.3, 1.7], [-2.3, 1.7]], 'zone');
  p.seg(-2.3, 0, 0, 0, 'cut');
  p.pt(-1, 0, '−1', 0, -10, 't', 'middle'); p.pt(1, 1, '1 + i', 6, -6, 't'); p.pt(0, -1, '−i', 8, 6, 't');
  p.lab(-2.2, -1.2, '除去负实轴', 0, 0, 'tred');
  var q = new Plot('lnF', {x:400, y:15, w:150, h:240}, [-1.2, 1.4], [-4.2, 10.2]); q.axes({xt:[], yt:[], xl:'u', yl:'v', grid:false});
  q.region([[-1.2, -PI], [1.4, -PI], [1.4, PI], [-1.2, PI]], 'zone');
  q.seg(-1.2, PI, 1.4, PI, 'cvb'); q.seg(-1.2, -PI, 1.4, -PI, 'cvdash');
  q.lab(-1.2, PI, 'π', -6, 5, 'ts', 'end'); q.lab(-1.2, -PI, '−π', -6, 5, 'ts', 'end');
  q.pt(0, PI, 'ln(−1) = πi', 8, 16, 'tval'); q.pt(0, -PI / 2, 'ln(−i) = −(π/2)i', 8, 4, 'tval'); q.pt(0.347, 0.785, 'ln(1 + i)', 8, -4, 'tval');
  q.pt(0, 3 * PI, 'Ln(−1) 的另一个值 3πi', 8, 4, 'ts'); q.pt(0, -PI, '', 0, 0); q.lab(0, -PI, '−πi', 8, 16, 'ts');
  bridge('lnF', 250, 390, 110, 'w = ln z');
})();

/* ---------- example 2-8 ---------- */
(function(){
  var p = CP('ex28F', 30, 25, 75, [-1.4, 1.4], [-1.3, 1.3]).plane({O:'br'});
  p.circle(0, 0, 1, 'cvdash');
  for (var k = 0; k <= 6; k++){ var a = 2 * Math.SQRT2 * k * PI; var x = cos(a), y = sin(a); mk('circle', {cx:p.X(x), cy:p.Y(y), r:4.5, class:'dot'}, p.d);
    p.lab(x, y, 'k=' + k, x >= 0 ? 7 : -7, y >= 0 ? -5 : 14, 'ts', x >= 0 ? 'start' : 'end'); }
  p.lab(0, -1.3, '1^{√2} = e^{2√2kπi}（无穷多个）', 0, 22, 'tval', 'middle');
  /* log scale number line for i^i */
  var q = new Plot('ex28F', {x:330, y:90, w:280, h:40}, [-4, 3], [0, 1]), g = q.g;
  q.seg(-4, 0, 3, 0, 'axis');
  [-4, -3, -2, -1, 0, 1, 2, 3].forEach(function(e){ q.seg(e, -0.08, e, 0.08, 'axis'); q.lab(e, 0, '10^{' + (e < 0 ? '−' + (-e) : e) + '}', 0, 34, 'ts', 'middle'); });
  [[Math.exp(-PI / 2), 'k = 0：0.208'], [Math.exp(-5 * PI / 2), 'k = 1：3.9×10^{−4}'], [Math.exp(3 * PI / 2), 'k = −1：111.3']].forEach(function(v, i){
    var L = Math.log10(v[0]); mk('circle', {cx:q.X(L), cy:q.Y(0), r:5, class:'dot'}, q.d); q.lab(L, 0, v[1], 0, -14 - (i === 0 ? 18 : 0), i ? 'ts' : 'tval', 'middle'); });
  q.lab(-4, 0, 'i^{i} = e^{−(π/2 + 2kπ)}（对数刻度）', 0, -70, 't');
})();

/* ---------- |sin iy| grows ---------- */
(function(){
  var p = new Plot('sinF', {x:50, y:20, w:250, h:190}, [0, 3.2], [0, 11]);
  p.axes({xt:[1, 2, 3], yt:[1, 5, 10], xl:'y', yl:'', grid:true});
  p.hline(1, 'cvdash'); p.fn(sinh, 'cv'); p.fn(cosh, 'cv2');
  [[1, sinh(1)], [2, sinh(2)], [3, sinh(3)]].forEach(function(v){ p.dot(v[0], v[1]); });
  p.text(0.15, 9.2, '|sin iy| = sinh y', 'tval'); p.text(0.15, 7.6, '|cos iy| = cosh y', 'tblue');
  p.text(2.2, 1.5, '|sin x| ≤ 1（实轴）', 'ts');
  rows(new Sch('sinF'), 400, 60, ['sin(iy) = i sinh y', '|sin i| = sinh 1 ≈ 1.175', '|sin 2i| = sinh 2 ≈ 3.627', '|sin 3i| = sinh 3 ≈ 10.02', '|sin z| ≤ 1 不再成立'], ['t', 'tval', 'tval', 'tval', 'tred'], 'start', 30);
})();

/* ---------- example 2-9 ---------- */
(function(){
  var p = CP('ex29F', 40, 25, 58, [-0.5, 3.8], [-0.5, 2.5]).plane();
  p.pt(cosh(1), 0, 'cos i ≈ 1.543', 0, -10, 'tval', 'middle'); p.pt(cos(1), 0, 'cos 1 ≈ 0.540', 2, 18, 'ts', 'start');
  var x = sin(1) * cosh(2), y = cos(1) * sinh(2);
  p.pt(x, y, 'sin(1 + 2i)', -8, -8, 'tval', 'end'); p.seg(x, y, x, 0, 'cvdash'); p.seg(x, y, 0, y, 'cvdash');
  p.lab(x, 0, '3.166', 0, 18, 'ts', 'middle'); p.lab(0, y, '1.960', -6, 5, 'ts', 'end');
  p.rows(330, 50, ['cos i = (e^{−1} + e)/2 = cosh 1 ≈ 1.543', 'sin(1 + 2i) = sin 1 cosh 2 + i cos 1 sinh 2', '= 0.841 × 3.762 + i·0.540 × 3.627', '≈ 3.166 + 1.960i'], ['tval', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- example 2-10 ---------- */
(function(){
  var L = Math.log(2 + S3);
  var p = CP('ex210F', 40, 20, 26, [-8, 8.2], [-2.2, 2.2]).plane({O:'br'});
  [-1, 0, 1].forEach(function(k){ [1, -1].forEach(function(s){ mk('circle', {cx:p.X(2 * k * PI), cy:p.Y(s * L), r:5, class:'dot'}, p.d); }); if (k) p.lab(2 * k * PI, 0, (k < 0 ? '−' : '') + '2π', 0, 18, 'ts', 'middle'); });
  p.seg(-8, L, 8.2, L, 'cvdash'); p.lab(-8, L, '1.317i', 0, -6, 'tval');
  p.lab(0, -L, '−1.317i', 8, 16, 'tval');
  p.rows(40, 165, ['t = e^{iz}：t^{2} − 4t + 1 = 0，t = 2 ± √3', 'z = 2kπ ± i ln(2 + √3) ≈ 2kπ ± 1.317i', '验证：cos(1.317i) = cosh 1.317 ≈ 2.00'], ['t', 'tval', 'ts'], 'start', 24);
})();

initPage(2);
})();
