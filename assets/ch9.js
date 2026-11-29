/* 第 9 章 拉普拉斯变换：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, exp = Math.exp;
function curveFig(id, xr, yr, xt, yt, fns, labs, rws, cls, yl){
  var p = new Plot(id, {x:50, y:25, w:290, h:150}, xr, yr);
  p.axes({xt:xt, yt:yt, xl:'t', yl:yl || '', grid:true, xAtBottom:true}); if (yr[0] < 0) p.hline(0, 'cvthin');
  fns.forEach(function(f){ p.fn(f[0], f[1], f[2], f[3]); });
  (labs || []).forEach(function(l){ p.text(l[0], l[1], l[2], l[3]); });
  if (rws) rows(new Sch(id), 400, 50, rws, cls, 'start', 30);
  return p;
}

/* damping factor */
(function(){
  var p = curveFig('dampF', [0, 3], [0, 8], [1, 2, 3], [1, 4, 8], [[function(t){ return exp(t); }, 'cv3'], [function(t){ return exp(-t); }, 'cv']],
    [[2.1, 7.5, 'e^{t}（发散）', 'tred'], [1.2, 0.9, 'e^{t}·e^{−2t} = e^{−t}', 'tval']],
    ['∫_{0}^{∞} e^{t}dt 发散', '乘 e^{−βt}（β = 2）后收敛', 'ℒ[e^{t}] = ∫e^{(1−s)t}dt = 1/(s − 1)', '要求 Re s > 1'], ['tred', 't', 'tval', 'ts']);
})();

/* example 9-1 (2) */
(function(){
  curveFig('ex91F', [0, 3], [-0.06, 0.14], [1, 2, 3], [-0.05, 0.05, 0.1], [[function(t){ return t * exp(-3 * t) * sin(2 * t); }, 'cv']],
    [[0.75, 0.115, 'te^{−3t}sin 2t', 'tval']],
    ['ℒ[e^{−3t}sin 2t] = 2/((s + 3)^{2} + 4)', '乘 t ↔ 对 s 求导再取负号', 'F(s) = 4(s + 3)/[(s + 3)^{2} + 4]^{2}', 'F(0) = 12/169 ≈ 0.071 = ∫_{0}^{∞}f dt'], ['t', 'ts', 'tval', 'ts']);
})();

/* example 9-2: sin t / t */
(function(){
  var p = new Plot('ex92F', {x:50, y:25, w:300, h:150}, [0, 16], [-0.3, 1.1]);
  p.axes({xt:[PI, 2 * PI, 3 * PI, 4 * PI], yt:[1], xl:'t', yl:'', grid:false, xf:function(v){ var k = Math.round(v / PI); return (k === 1 ? '' : k) + 'π'; }});
  var pts = [[0, 0]]; for (var i = 0; i <= 300; i++){ var t = 16 * i / 300; pts.push([t, t ? sin(t) / t : 1]); } pts.push([16, 0]);
  mk('polygon', {points:pts.map(function(q){ return p.X(q[0]).toFixed(1) + ',' + p.Y(q[1]).toFixed(1); }).join(' '), class:'zone'}, p.g);
  p.fn(function(t){ return t ? sin(t) / t : 1; }, 'cv', 0, 16, 400);
  p.text(4.5, 0.6, 'sin t / t', 'tval');
  rows(new Sch('ex92F'), 400, 50, ['ℒ[sin t / t] = arccot s', 's = 0：∫_{0}^{∞} sin t / t dt = π/2', '正负面积相消，总和 ≈ 1.571', '(2) s/(s^{2} + 4) 在 s = 3：3/13', '(3) (1/2)ln 2 ≈ 0.347'], ['t', 'tval', 'ts', 't', 't'], 'start', 30);
})();

/* Bromwich contour */
(function(){
  var p = CP('bromF', 40, 15, 34, [-5, 4], [-3.2, 3.2]).plane({xl:'Re s', yl:'Im s', O:'br'});
  var b = 2.8, R = 3.1;
  p.seg(b, -R, b, R, 'cv', 0.6);
  p.curve(function(t){ return b + R * cos(t); }, function(t){ return R * sin(t); }, PI / 2, 3 * PI / 2, 'cv', [PI]);
  p.pole(-1, 0, '−1', 0, -10, 'tred', 'middle'); p.pole(2, 0, '2', 0, -10, 'tred', 'middle');
  p.lab(b, -R, 'Re s = β', 6, 4, 'tval'); p.lab(b - R, 1.2, 'C_R', -6, 0, 'tval', 'end');
  p.rows(400, 50, ['F(s) = (5s − 1)/((s + 1)(s − 2))', 'Res[Fe^{st}, −1] = 2e^{−t}', 'Res[Fe^{st}, 2] = 3e^{2t}', 'f(t) = 2e^{−t} + 3e^{2t}'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* example 9-3 (2) */
curveFig('ex93F', [0, 1.5], [0, 7], [0.5, 1, 1.5], [2, 4, 6], [[function(t){ return exp(2 * t) - exp(t) - t * exp(t); }, 'cv']],
  [[0.75, 5.6, 'e^{2t} − e^{t} − te^{t}', 'tval']],
  ['s = 2 一阶：e^{2t}', 's = 1 二阶：−e^{t} − te^{t}', 'f(0) = 0，f(1) = e^{2} − 2e ≈ 1.95'], ['t', 't', 'tval']);

/* example 9-4 */
curveFig('ex94F', [0, 20], [-10, 10], [5, 10, 15, 20], [-5, 5], [[function(t){ return t / 2; }, 'cvdash'], [function(t){ return -t / 2; }, 'cvdash'], [function(t){ return (t * cos(t) + sin(t)) / 2; }, 'cv', 0, 20]],
  [[14, 8.6, '±t/2', 'ts']],
  ['cos t * cos t = (t cos t + sin t)/2', '振幅随 t 线性增长', '（共振：输入频率等于固有频率）'], ['tval', 't', 'ts']);

/* ODE flow */
(function(){
  var s = new Sch('odeF');
  function box(x, y, w, l1, l2, c){ mk('rect', {x:x, y:y, width:w, height:52, rx:8, class:'body'}, s.g); s.text(x + w / 2, y + 22, l1, c || 't', 'middle'); s.text(x + w / 2, y + 42, l2, 'ts', 'middle'); }
  box(10, 30, 170, '微分方程 + 初值', 'x‴ + 3x″ + 3x′ + x = 6e^{−t}');
  box(240, 30, 160, '代数方程', '(s + 1)^{3}X = 6/(s + 1)', 'tval');
  box(460, 30, 170, '解 x(t)', 'x = t^{3}e^{−t}', 'tval');
  s.arrow(182, 56, 236, 56, '', 'acc'); s.arrow(402, 56, 456, 56, '', 'acc');
  s.text(209, 110, '取拉氏变换', 'ts', 'middle'); s.text(429, 110, '解出 X(s) 后求逆变换', 'ts', 'middle');
  s.text(209, 128, '代入初值', 'ts', 'middle');
})();

/* example 9-5 */
(function(){
  var p = curveFig('ex95F', [0, 10], [0, 1.6], [3, 6, 9], [0.5, 1, 1.5], [[function(t){ return t * t * t * exp(-t); }, 'cv']], [[3.4, 1.45, 'x(3) = 27e^{−3} ≈ 1.34', 'tval']],
    ['X(s) = 3!/(s + 1)^{4}', 'x(t) = t^{3}e^{−t}', 'x′ = t^{2}e^{−t}(3 − t) = 0 → t = 3'], ['t', 'tval', 'ts']);
  p.dot(3, 27 * exp(-3));
})();

/* example 9-6 */
(function(){
  var s = new Sch('ex96F');
  rows(s, 30, 40, ['x = y = e^{t}，x(0) = y(0) = 1', '第一式：x′ + x − y = e^{t} + e^{t} − e^{t} = e^{t} ✓', '第二式：y′ + 3x − 2y = e^{t} + 3e^{t} − 2e^{t} = 2e^{t} ✓', 'X(s) = Y(s) = 1/(s − 1)'], ['t', 'tval', 'tval', 't'], 'start', 34);
  var p = new Plot('ex96F', {x:430, y:20, w:170, h:130}, [0, 1.5], [0, 4.6]);
  p.axes({xt:[0.5, 1, 1.5], yt:[1, 2, 4], xl:'t', yl:'', grid:true, xAtBottom:true}); p.fn(exp, 'cv'); p.text(0.08, 3.9, 'x = y = e^{t}', 'tval');
})();

/* example 9-7: RL circuit */
(function(){
  var p = curveFig('ex97F', [0, 1.2], [0, 2.4], [0.2, 0.4, 0.6, 0.8, 1], [1, 1.26, 2], [[function(t){ return 2; }, 'cvdash'], [function(t){ return 2 * (1 - exp(-5 * t)); }, 'cv']],
    [[0.62, 2.18, '稳态 2 A', 'ts']],
    ['i(t) = (E/R)(1 − e^{−Rt/L})', 'E/R = 2 A，L/R = 0.2 s', 'i(0.2) = 2(1 − e^{−1}) ≈ 1.26 A'], ['t', 't', 'tval'], 'i/A');
  p.dot(0.2, 2 * (1 - exp(-1)));
})();

initPage(9);
})();
