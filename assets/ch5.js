/* 第 5 章 留数：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, E = Math.E;
/* Laurent coefficients as bars: c(n) for n in [a, b]; c_{-1} drawn red */
function bars(id, a, b, yr, c, note){
  var p = new Plot(id, {x:34, y:22, w:176, h:120}, [a - 0.6, b + 0.6], yr);
  var xt = []; for (var n = a; n <= b; n++) xt.push(n);
  p.axes({xt:xt, yt:[], xl:'n', yl:'c_n', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−' + (-v) : String(v); }});
  for (n = a; n <= b; n++){ var v = c(n); if (!v) continue; var y0 = p.Y(0), y1 = p.Y(v);
    mk('rect', {x:p.X(n) - 7, y:Math.min(y0, y1), width:14, height:Math.abs(y1 - y0), class:n === -1 ? 'zone-red' : 'zone'}, p.g);
    mk('rect', {x:p.X(n) - 7, y:Math.min(y0, y1), width:14, height:Math.abs(y1 - y0), class:n === -1 ? 'cv3' : 'cvthin'}, p.g); }
  if (note) p.text(note[0], note[1], note[2], note[3] || 'tval', 'middle');
  return p;
}
function fact(k){ var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
bars('sg1F', -3, 4, [-0.3, 1.15], function(n){ return n >= 0 && n % 2 === 0 ? Math.pow(-1, n / 2) / fact(n + 1) : 0; }, [-2, 0.6, '无负幂项']);
bars('sg2F', -4, 2, [0, 3.2], function(n){ return n >= -2 ? E / fact(n + 2) : 0; }, [1, 2.7, '到 −2 为止', 'tval']);
bars('sg3F', -6, 1, [0, 1.15], function(n){ return n <= 0 ? 1 / fact(-n) : 0; }, [-3.6, 0.85, '无穷多个', 'tred']);

/* ---------- example 5-1 ---------- */
(function(){
  var p = CP('ex51F', 30, 30, 55, [-2, 2], [-1.3, 1.6]).plane();
  mk('circle', {cx:p.X(-1), cy:p.Y(0), r:5, class:'term'}, p.d); p.lab(-1, 0, '−1：可去', 0, -12, 'tval', 'middle');
  p.pole(1, 0, '', 0, 0); p.lab(1, 0, '1：一阶极点', 0, -12, 'tred', 'middle');
  p.lab(-2, -1.3, '(1) (z + 1)(z − 1)/((z + 1)(z − 1)^{2})', 0, 30, 't');
  var q = CP('ex51F', 370, 30, 55, [-1.6, 2.2], [-1.6, 1.6]).plane({O:'br'});
  q.pole(0, 0, '0：一阶', -8, -8, 'tred', 'end'); q.pole(0, 1, 'i：二阶', 8, 4); q.pole(0, -1, '−i：二阶', 8, 4);
  q.lab(-1.6, -1.6, '(2) 1/(z(z − i)^{2}(z + i)^{2})', 0, 30, 't');
})();

/* ---------- example 5-2 (4) ---------- */
(function(){
  var p = CP('ex52F', 40, 20, 60, [-1.4, 2.6], [-1.4, 1.4]).plane({O:'tl'});
  p.pole(0, 0, 'Res = −e', -6, 20, 'tred', 'end'); p.lab(0, 0, '本性奇点', -6, 36, 'ts', 'end');
  p.pole(1, 0, 'Res = e', 6, 20); p.lab(1, 0, '一阶极点', 6, 36, 'ts');
  p.rows(330, 50, ['f = e^{1/z}/(z(z − 1))', 'z = 1：lim e^{1/z}/z = e', 'z = 0：c_{−1} = −(1 + 1 + 1/2! + …) = −e', '两个留数之和为 0', '所以绕两点的闭路积分为 0'], ['t', 't', 't', 'tval', 'ts'], 'start', 32);
})();

/* ---------- example 5-3 ---------- */
(function(){
  var p = CP('ex53F', 40, 15, 80, [-1.5, 1.5], [-1.4, 1.5]).plane({O:'br'});
  p.circle(0, 0, 1, 'cvdash');
  var L = [['¼e^{−iπ/4}', 1], ['¼e^{−i3π/4}', -1], ['¼e^{i3π/4}', -1], ['¼e^{iπ/4}', 1]];
  [45, 135, 225, 315].forEach(function(a, k){ var x = cos(a * PI / 180), y = sin(a * PI / 180); p.pole(x, y, '');
    p.lab(x, y, L[k][0], L[k][1] * 9, y > 0 ? -8 : 18, 'tval', L[k][1] > 0 ? 'start' : 'end'); });
  p.rows(330, 50, ['z^{4} = −1：z_k = e^{i(π + 2kπ)/4}', 'Res = z^{2}/(4z^{3}) 在 z_k 处 = 1/(4z_k)', '1/z_k = z̄_k（|z_k| = 1）', '四个留数之和为 0'], ['t', 't', 'ts', 'tval'], 'start', 32);
})();

/* ---------- example 5-4 (1) ---------- */
(function(){
  var p = CP('ex54F', 40, 15, 50, [-2.6, 2.6], [-2.4, 2.4]).plane({O:false});
  p.circle(0, 0, 2, 'cv', [45]); p.circle(0, 0, 0.35, 'cv2'); p.circle(1, 0, 0.35, 'cv2');
  p.pole(0, 0, ''); p.pole(1, 0, ''); p.lab(0, 0, 'Res = 1', -8, 34, 'tval', 'end'); p.lab(1, 0, 'Res = 0', 0, 34, 'tval', 'middle');
  p.lab(1.414, 1.414, '|z| = 2', 6, -6, 'tval');
  p.rows(330, 50, ['f = e^{z}/(z(z − 1)^{2})', 'z = 0 一阶：e^{0}/(0 − 1)^{2} = 1', 'z = 1 二阶：(e^{z}/z)′|_{1} = 0', '∮ = 2πi(1 + 0) = 2πi'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- example 5-5 ---------- */
(function(){
  var p = CP('ex55F', 40, 15, 45, [-2.6, 3.8], [-2.4, 2.4]).plane({O:false});
  p.circle(0, 0, 2, 'cv', [100]); p.circle(0, 0, 1, 'cvdash');
  for (var k = 0; k < 5; k++){ var a = 2 * PI * k / 5; p.pole(cos(a), sin(a), ''); }
  p.pole(3, 0, '3', 0, -12, 'tred', 'middle'); p.lab(3.3, 2.1, '∞', 0, 0, 'tred', 'middle');
  p.lab(-1.414, 1.414, '|z| = 2', -6, -6, 'tval', 'end');
  p.rows(365, 50, ['圆内：5 个三阶极点（不算）', '圆外：Res[f, 3] = 1/242^{3}', 'Res[f, ∞] = 0', 'I = −2πi(1/242^{3} + 0)', '= −2πi/14172488'], ['ts', 't', 't', 'tval', 'tval'], 'start', 32);
})();

/* ---------- type 1 ---------- */
function unitFig(id, ins, outs, rws, cls){
  var p = CP(id, 40, 15, 70, [-2.4, 2.4], [-1.4, 1.5]).plane({O:false});
  p.disc(0, 0, 1, 'zone'); p.circle(0, 0, 1, 'cv', [60]);
  ins.forEach(function(q){ p.pole(q[0], 0, q[1], q[2] || 0, q[3] || -12, 'tred', q[4] || 'middle'); });
  outs.forEach(function(q){ p.pole(q[0], 0, q[1], 0, -12, 'ts', 'middle'); });
  p.lab(0.5, 0.87, '|z| = 1', 6, -6, 'tval');
  p.rows(400, 46, rws, cls, 'start', 32);
}
unitFig('ex56F', [[0, '0', -8, -8, 'end'], [0.5, 'p']], [[2, '1/p（圆外）']], ['p = 0.5，0 是二阶极点：', 'Res[f, 0] = −(1 + p^{2})/(2ip^{2}) = −2.5/i', 'Res[f, p] = (1 + p^{4})/(2ip^{2}(1 − p^{2})) = 2.83/i', 'I = 2π(−2.5 + 2.833) = 2π/3', '公式：2πp^{2}/(1 − p^{2}) = 2.094'], ['t', 't', 't', 'tval', 'tval']);
unitFig('ex57F', [[0, '0', 6, -8, 'start'], [-0.5, '−1/2']], [[-2, '−2（圆外）']], ['Res[f, 0] = 1/(4i)', 'Res[f, −1/2] = −5/(12i)', '2I = 2πi(1/(4i) − 5/(12i)) = −π/3', 'I = −π/6 ≈ −0.524'], ['t', 't', 't', 'tval']);

/* ---------- type 2: semicircle contour ---------- */
function halfFig(id, rho, ups, downs, rws, cls){
  var u = 25, p = CP(id, 40, 15, u, [-rho - 0.8, rho + 0.8], [-3.6, rho + 0.6]).plane({O:false});
  p.region([[-rho, 0], [rho, 0]].concat(samp(function(t){ return [rho * cos(t), rho * sin(t)]; }, 0, PI, 60)), 'zone');
  p.seg(-rho, 0, rho, 0, 'cv', 0.3); p.curve(function(t){ return rho * cos(t); }, function(t){ return rho * sin(t); }, 0, PI, 'cv', [PI / 4]);
  ups.forEach(function(q){ p.pole(q[0], q[1], q[2], q[0] ? 0 : 8, q[0] ? 20 : 4, 'tred', q[0] ? 'middle' : 'start'); });
  downs.forEach(function(q){ p.pole(q[0], q[1], q[2], 8, 4, 'ts'); });
  p.lab(rho * cos(PI / 4), rho * sin(PI / 4), 'C_{ρ}', 6, -6, 'tval'); p.lab(-rho, 0, '−ρ', 0, 18, 'ts', 'middle'); p.lab(rho, 0, 'ρ', 0, 18, 'ts', 'middle');
  p.rows(330, 46, rws, cls, 'start', 32);
}
halfFig('ex58F', 4, [[0, 1, 'i'], [0, 3, '3i']], [[0, -1, '−i'], [0, -3, '−3i']], ['上半平面：i、3i（一阶）', 'Res[R, i] = −(1 + i)/16', 'Res[R, 3i] = (3 − 7i)/48', '和 = −10i/48', 'I = 2πi·(−10i/48) = 5π/12 ≈ 1.309'], ['t', 't', 't', 't', 'tval']);
halfFig('ex59F', 4.2, [[1, 3, '1 + 3i']], [[1, -3, '1 − 3i']], ['|e^{iz}| = e^{−y} ≤ 1（上半平面）', 'Res = (1 + 3i)e^{−3+i}/(6i)', '∫xe^{ix}/(…) = (π/3)e^{−3}(1 + 3i)(cos 1 + i sin 1)', '实部 (π/3)e^{−3}(cos 1 − 3 sin 1) ≈ −0.103', '虚部 (π/3)e^{−3}(3 cos 1 + sin 1) ≈ 0.128'], ['t', 't', 't', 'tval', 'tblue']);

/* ---------- Rouche ---------- */
(function(){
  var p = new Plot('ex510F', {x:50, y:20, w:300, h:180}, [0, 2 * PI], [0, 6.5]);
  p.axes({xt:[PI / 2, PI, 3 * PI / 2, 2 * PI], yt:[1, 3, 4, 6], xl:'θ', yl:'', grid:true, xf:function(v){ return ['π/2', 'π', '3π/2', '2π'][Math.round(v / (PI / 2)) - 1]; }});
  p.fn(function(t){ return Math.hypot(1 - 5 * cos(5 * t), -5 * sin(5 * t)); }, 'cv', 0, 2 * PI, 600);
  p.fn(function(t){ return Math.hypot(cos(7 * t) - 2, sin(7 * t)); }, 'cv3', 0, 2 * PI, 600);
  rows(new Sch('ex510F'), 400, 50, ['|z| = 1，z = e^{iθ}', '|f| = |1 − 5z^{5}| ∈ [4, 6]（青绿）', '|g| = |z^{8} − 2z| = |z^{7} − 2| ∈ [1, 3]（红）', '处处 |f| > |g|', 'f 有 5 个零点 → 原方程 5 个根'], ['t', 'tval', 'tred', 't', 'tval'], 'start', 30);
})();

initPage(5);
})();
