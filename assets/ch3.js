/* 第 3 章 复变函数的积分：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin;
function sinh(x){ return (Math.exp(x) - Math.exp(-x)) / 2; }
function cosh(x){ return (Math.exp(x) + Math.exp(-x)) / 2; }
/* a smooth blob around (cx,cy): returns [fx, fy] */
function blob(cx, cy, a, b){ return [function(t){ return cx + a * (cos(t) + 0.18 * cos(2 * t) - 0.06 * sin(3 * t)); }, function(t){ return cy + b * (sin(t) + 0.12 * sin(2 * t) + 0.08 * cos(3 * t)); }]; }
/* annulus-like region between a closed curve and a small circle (evenodd) */
function ringRegion(p, f, cx, cy, r){
  var d = '', i, n = 120;
  for (i = 0; i <= n; i++){ var t = 2 * PI * i / n; d += (i ? 'L' : 'M') + p.X(f[0](t)).toFixed(1) + ',' + p.Y(f[1](t)).toFixed(1); }
  var R = r * p.b.w / (p.xr[1] - p.xr[0]), X = p.X(cx), Y = p.Y(cy);
  d += 'Z M' + (X - R) + ',' + Y + ' a' + R + ',' + R + ' 0 1,0 ' + 2 * R + ',0 a' + R + ',' + R + ' 0 1,0 ' + (-2 * R) + ',0Z';
  mk('path', {d:d, 'fill-rule':'evenodd', class:'zone'}, p.bg);
}

/* ---------- example 3-1: three paths ---------- */
(function(){
  var p = CP('pathsF', 40, 20, 170, [-0.15, 1.3], [-0.15, 1.3]).plane();
  p.seg(0, 0, 1, 0, 'cv', 0.55); p.seg(1, 0, 1, 1, 'cv', 0.55); p.seg(0, 0, 1, 1, 'cv2', 0.62);
  p.curve(function(t){ return t * t; }, function(t){ return t; }, 0, 1, 'cv4', [0.5]);
  p.lab(0.5, 0, 'C_1', 0, 18, 'tval', 'middle'); p.lab(1, 0.5, 'C_2', 8, 4, 'tval'); p.lab(0.66, 0.5, 'C_3', 0, 0, 'tblue'); p.lab(0.12, 0.62, 'C_4', 0, 0, 'tamber');
  p.pt(1, 1, '1 + i', 6, -6, 't'); p.lab(1, 0, '1', 6, 16, 'ts');
  p.lab(0.05, 1.2, 'C_4：x = y^{2}', 0, 0, 'tamber');
  p.rows(330, 46, ['∫z dz：C_1 + C_2、C_3、C_4 上都等于 i', '∫z̄ dz：C_1 + C_2 上 = 1 + i', '　　　　C_3 上 = 1（与路径有关）', '闭路 C_1 + C_2 − C_3：∮z̄ dz = i', '= 2i × 三角形面积 1/2'], ['tval', 't', 't', 'tred', 'ts'], 'start', 32);
})();

/* ---------- basic integral ---------- */
(function(){
  var p = CP('basicF', 40, 15, 58, [-0.6, 2.6], [-0.5, 2.6]).plane();
  p.circle(1, 1, 1, 'cv', [120, 300]);
  var a = 35 * PI / 180; p.seg(1, 1, 1 + cos(a), 1 + sin(a), 'cvthin'); p.pt(1 + cos(a), 1 + sin(a), 'z = z_0 + re^{iθ}', 6, -6, 'ts');
  p.pole(1, 1, 'z_0', -8, 16); p.ang(1, 1, 18, 0, 35, ''); p.lab(1, 1, 'θ', 24, -2, 'ts'); p.lab(1 + cos(a) / 2, 1 + sin(a) / 2, 'r', -2, -6, 'ts', 'end');
  p.rows(330, 50, ['dz = ire^{iθ}dθ，θ：0 → 2π', '∮dz/(z − z_0)^{n} = (i/r^{n−1})∫e^{i(1−n)θ}dθ', 'n = 1：被积函数为 i，结果 2πi', 'n = 2：∫e^{−iθ}dθ = 0', '与 z_0、r 都无关'], ['t', 't', 'tval', 'tblue', 'ts'], 'start', 32);
})();

/* ---------- ML estimates ---------- */
(function(){
  var p = CP('mlF', 40, 15, 48, [-0.6, 3.6], [-0.4, 4.4]).plane();
  p.seg(0, 0, 3, 4, 'cv', 0.75); p.pt(3, 4, '3 + 4i', 6, 4, 't');
  p.pole(0, 1, 'i', -8, 4); p.seg(0, 1, 0.48, 0.64, 'cvdash'); p.pt(0.48, 0.64, '', 0, 0);
  p.lab(0.48, 0.64, 't = 4/25', 8, 14, 'ts'); p.lab(0.24, 0.82, '3/5', 2, -8, 'tval');
  p.rows(330, 50, ['L = |3 + 4i| = 5', '|z − i| = √(25t^{2} − 8t + 1) ≥ 3/5', '最近点 0.48 + 0.64i', 'M = 1/(3/5) = 5/3', '|∫dz/(z − i)| ≤ ML = 25/3'], ['t', 't', 'ts', 't', 'tval'], 'start', 32);
})();
(function(){
  var p = CP('ml2F', 40, 20, 80, [-1.4, 1.6], [-0.4, 1.4]).plane();
  p.curve(cos, sin, 0, PI, 'cv', [PI / 2]);
  p.pt(1, 0, 'z = 1：|f| = e', 6, 16, 'tval'); p.pt(-1, 0, 'z = −1：|f| = e^{−1}', -4, 16, 'ts', 'end');
  p.lab(0.6, 0.85, 'C', 6, -4, 'tval');
  p.rows(360, 50, ['|z| = 1，|e^{z}| = e^{x}', '|e^{z}/z| = e^{x} ≤ e（−1 ≤ x ≤ 1）', 'L = π', '|∫e^{z}/z dz| ≤ eπ ≈ 8.54'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- Cauchy theorem (Green) ---------- */
(function(){
  var p = CP('greenF', 40, 15, 60, [-0.4, 3], [-0.4, 2.6]).plane();
  var f = blob(1.4, 1.1, 1.05, 0.85);
  p.region(samp(function(t){ return [f[0](t), f[1](t)]; }, 0, 2 * PI, 120), 'zone');
  p.curve(f[0], f[1], 0, 2 * PI, 'cv', [PI / 2, 3 * PI / 2]);
  p.lab(1.3, 1.0, 'G', 0, 0, 't'); p.lab(f[0](0.4), f[1](0.4), 'C', 8, -4, 'tval');
  p.rows(330, 46, ['∮(u dx − v dy) = ∬(−v_x − u_y)dxdy', '∮(v dx + u dy) = ∬(u_x − v_y)dxdy', 'C-R：u_y = −v_x，u_x = v_y', '两个二重积分都为 0', '→ ∮_{C} f dz = 0'], ['t', 't', 'tblue', 'ts', 'tval'], 'start', 32);
})();

/* ---------- deformation ---------- */
(function(){
  var p = CP('defF', 40, 15, 60, [-0.4, 3.2], [-0.4, 2.8]).plane();
  var f = blob(1.5, 1.2, 1.2, 0.95);
  ringRegion(p, f, 1.4, 1.2, 0.4);
  p.curve(f[0], f[1], 0, 2 * PI, 'cv', [PI / 2]); p.circle(1.4, 1.2, 0.4, 'cv2', [90]);
  p.pole(1.4, 1.2, 'z_0', -30, 5); p.lab(f[0](5.5), f[1](5.5), 'Γ', 8, 8, 'tval'); p.lab(1.4, 1.6, 'C', 0, -8, 'tblue', 'middle');
  p.rows(330, 50, ['阴影区域内没有奇点', '∮_{Γ} = ∮_{C}（闭路变形）', 'n = 1：2πi', 'n ≠ 1：0'], ['ts', 't', 'tval', 'tval'], 'start', 32);
})();

/* ---------- example 3-4 ---------- */
(function(){
  var p = CP('ex34F', 30, 25, 48, [-2.4, 3.8], [-1.4, 1.4]).plane({O:false});
  p.curve(function(t){ return 2 * cos(t); }, function(t){ return sin(t); }, 0, 2 * PI, 'cv', [PI / 2]);
  p.circle(0, 0, 1 / 3, 'cv2'); p.circle(1, 0, 1 / 3, 'cv2'); p.circle(3, 0, 0.5, 'cv4', [90]);
  p.pole(0, 0, '0', -6, 26, 'tred', 'end'); p.pole(1, 0, '1', 4, 26);
  p.lab(-1.5, 0.66, 'C', -4, -6, 'tval', 'end'); p.lab(3, 0.5, '|z − 3| = 1/2', 0, -8, 'tamber', 'middle');
  p.rows(360, 50, ['(2z − 1)/(z^{2} − z) = 1/z + 1/(z − 1)', '(1) 圆内无奇点：积分 = 0', '(2) 椭圆内有 0、1：', '沿 C_1、C_2 之和 = 2πi + 2πi = 4πi'], ['t', 'tamber', 't', 'tval'], 'start', 32);
})();

/* ---------- example 3-5 ---------- */
(function(){
  var p = CP('ex35F', 40, 20, 90, [-0.3, 2.5], [-0.4, 1.4]).plane();
  p.curve(function(t){ return 1 - cos(t); }, function(t){ return sin(t); }, 0, PI, 'cv', [PI / 2]);
  p.seg(0, 0, 2, 0, 'cv2', 0.55);
  p.lab(1, 1, 'C', 0, -8, 'tval', 'middle'); p.lab(1, 0, 'Γ', 0, 18, 'tblue', 'middle'); p.lab(2, 0, '2', 6, 16, 'ts');
  p.rows(330, 50, ['sin z 处处解析，积分与路径无关', '∫_{C} sin z dz = ∫_{0}^{2} sin x dx', '= −cos z |_{0}^{2} = 1 − cos 2', '≈ 1 + 0.416 = 1.416'], ['ts', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- Cauchy integral formula derivation ---------- */
(function(){
  var p = CP('cifDF', 40, 15, 60, [-0.4, 3.2], [-0.4, 2.6]).plane();
  var f = blob(1.5, 1.1, 1.2, 0.9);
  ringRegion(p, f, 1.3, 1.0, 0.3);
  p.curve(f[0], f[1], 0, 2 * PI, 'cv', [PI / 2]); p.circle(1.3, 1.0, 0.3, 'cv2', [90]);
  p.pole(1.3, 1.0, '', 0, 0); p.lab(1.3, 1.0, 'z_0', -24, 5, 'tred', 'end');
  p.seg(1.3, 1.0, 1.3 + 0.3 * cos(-0.6), 1.0 + 0.3 * sin(-0.6), 'cvthin'); p.lab(1.55, 0.86, 'δ', 6, 8, 'ts');
  p.lab(f[0](5.6), f[1](5.6), 'C', 8, 8, 'tval'); p.lab(1.3, 1.3, 'K', 0, -6, 'tblue', 'middle');
  p.rows(330, 46, ['∮_{C} = ∮_{K}（中间无奇点）', '= f(z_0)·2πi + ∮_{K}[f(z) − f(z_0)]/(z − z_0)dz', '|余项| ≤ (ε/δ)·2πδ = 2πε → 0', '∮_{C} f(z)/(z − z_0)dz = 2πi f(z_0)'], ['t', 't', 'ts', 'tval'], 'start', 32);
})();

/* ---------- example 3-6 ---------- */
(function(){
  var p = CP('ex36F', 30, 20, 55, [-1.4, 3.4], [-1.3, 1.3]).plane({O:'tl'});
  p.circle(0, 0, 1, 'cv', [60]); p.circle(2, 0, 1, 'cv2', [60]);
  p.pole(0, 0, '', 0, 0); p.lab(0, 0, '0', 6, 18, 'tred'); p.lab(2, 0, '2', 4, 16, 'ts');
  p.lab(-0.7, 0.7, 'C_1', -6, -6, 'tval', 'end'); p.lab(2.7, 0.7, 'C_2', 6, -6, 'tblue');
  p.rows(330, 50, ['(1) 0 在 C_1 内，f = cos z', '∮ = 2πi cos 0 = 2πi', '(2) |0 − 2| = 2 > 1，0 在 C_2 外', '∮ = 0（柯西定理）'], ['t', 'tval', 't', 'tblue'], 'start', 32);
})();

/* ---------- example 3-7 ---------- */
(function(){
  var p = CP('ex37F', 30, 15, 36, [-3.8, 3.8], [-2.6, 2.6]).plane();
  p.circle(0, 0, 2, 'cv', [45]);
  p.pole(3, 0, '3', 0, -10, 'tred', 'middle'); p.pole(-3, 0, '−3', 0, -10, 'tred', 'middle'); p.pole(0, -1, '−i', 8, 6);
  p.lab(1.414, 1.414, '|z| = 2', 6, -6, 'tval');
  p.rows(330, 46, ['奇点 ±3（圆外）、−i（圆内）', 'f(z) = z/(9 − z^{2})', 'f(−i) = −i/(9 + 1) = −i/10', '∮ = 2πi·(−i/10) = π/5'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- example 3-8 ---------- */
(function(){
  var p = CP('ex38F', 30, 15, 60, [-1.5, 1.6], [-0.4, 2.4]).plane();
  p.circle(0, 1, 1, 'cv', [30]); p.pole(0, 1, 'i', 8, 4);
  p.lab(0.87, 1.5, '|z − i| = 1', 6, -4, 'tval');
  p.rows(330, 46, ['i 是三阶奇点：n + 1 = 3 → n = 2', 'f = cos z', 'f″(i) = −cos i = −cosh 1 ≈ −1.543', '∮ = (2πi/2!)·(−cosh 1)', '= −πi cosh 1 ≈ −4.85i'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- example 3-9 ---------- */
(function(){
  var p = CP('ex39F', 30, 15, 46, [-2.6, 2.6], [-2.5, 2.5]).plane();
  var d = 'M' + p.X(-2) + ',' + p.Y(0) + ' a92,92 0 1,0 184,0 a92,92 0 1,0 -184,0Z';
  [1, -1].forEach(function(s){ var R = 0.45 * 46, X = p.X(0), Y = p.Y(s); d += ' M' + (X - R) + ',' + Y + ' a' + R + ',' + R + ' 0 1,0 ' + 2 * R + ',0 a' + R + ',' + R + ' 0 1,0 ' + (-2 * R) + ',0Z'; });
  mk('path', {d:d, 'fill-rule':'evenodd', class:'zone'}, p.bg);
  p.circle(0, 0, 2, 'cv', [45]); p.circle(0, 1, 0.45, 'cv2', [0]); p.circle(0, -1, 0.45, 'cv2', [0]);
  p.pole(0, 1, 'i', -24, 5, 'tred', 'end'); p.pole(0, -1, '−i', -24, 5, 'tred', 'end');
  p.lab(0.45, 1, 'C_1', 6, 4, 'tblue'); p.lab(0.45, -1, 'C_2', 6, 4, 'tblue'); p.lab(1.414, 1.414, 'C', 6, -6, 'tval');
  p.rows(310, 46, ['I_1 = 2πi·[e^{z}/(z + i)^{2}]′|_{z=i} = (π/2)(1 − i)e^{i}', 'I_2 = 2πi·[e^{z}/(z − i)^{2}]′|_{z=−i} = −(π/2)(1 + i)e^{−i}', 'I = πi(sin 1 − cos 1)', '= √2πi sin(1 − π/4) ≈ 0.946i'], ['t', 't', 'tval', 'tval'], 'start', 34);
})();

/* ---------- flowchart ---------- */
(function(){
  var s = new Sch('flowF');
  function box(cx, cy, w, l1, l2, cls){ mk('rect', {x:cx - w / 2, y:cy - 24, width:w, height:48, rx:8, class:'body'}, s.g); s.text(cx, l2 ? cy - 4 : cy + 5, l1, cls || 't', 'middle'); if (l2) s.text(cx, cy + 16, l2, 'ts', 'middle'); }
  box(320, 30, 220, '① 找出全部奇点'); box(320, 105, 260, '② 判断每个奇点的位置', '|z_k − 圆心| 与半径比较');
  s.arrow(320, 54, 320, 79, '', 'ink');
  var xs = [85, 240, 400, 560], ys = 210;
  xs.forEach(function(x){ s.arrow(320, 129, x, ys - 26, '', 'ink'); });
  box(85, ys, 140, '内部无奇点', '结果为 0', 'tval'); box(240, ys, 150, '内部一个奇点', '柯西公式 / 高阶导数', 'tval');
  box(400, ys, 150, '内部多个奇点', '复合闭路 / 留数定理', 'tval'); box(560, ys, 140, '奇点在曲线上', '积分不存在', 'tred');
})();

initPage(3);
})();
