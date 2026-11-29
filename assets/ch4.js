/* 第 4 章 级数：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, S2 = Math.SQRT2;
function ringPath(p, cx, cy, r1, r2, cls){
  /* region r1 < |z - c| < r2 (r1 = 0: disc; r2 = Infinity: the whole box outside r1) */
  var X = p.X(cx), Y = p.Y(cy), u = p.b.w / (p.xr[1] - p.xr[0]), d = '';
  function circ(r){ var R = r * u; return 'M' + (X - R) + ',' + Y + ' a' + R + ',' + R + ' 0 1,0 ' + 2 * R + ',0 a' + R + ',' + R + ' 0 1,0 ' + (-2 * R) + ',0Z '; }
  if (r2 === Infinity) d += 'M' + p.b.x + ',' + p.b.y + ' h' + p.b.w + ' v' + p.b.h + ' h' + (-p.b.w) + 'Z ';
  else d += circ(r2);
  if (r1 > 0) d += circ(r1);
  mk('path', {d:d, 'fill-rule':'evenodd', class:cls || 'zone'}, p.bg);
}

/* ---------- partial sums of Σ i^n/√n ---------- */
(function(){
  var p = CP('psumF', 40, 15, 190, [-0.9, 0.35], [-0.1, 1.2]).plane({O:'br'});
  var x = 0, y = 0, pts = [[0, 0]], re = [0, -1, 0, 1], im = [1, 0, -1, 0];
  for (var n = 1; n <= 80; n++){ x += re[(n - 1) % 4] / Math.sqrt(n); y += im[(n - 1) % 4] / Math.sqrt(n); pts.push([x, y]); }
  p.poly(pts, 'cvthin'); pts.slice(1, 9).forEach(function(q, i){ mk('circle', {cx:p.X(q[0]), cy:p.Y(q[1]), r:2.6, class:'node'}, p.d); });
  p.lab(pts[1][0], pts[1][1], 'S_1 = i', 6, -4, 'ts'); p.lab(pts[2][0], pts[2][1], 'S_2', -6, -4, 'ts', 'end'); p.lab(pts[3][0], pts[3][1], 'S_3', -6, 12, 'ts', 'end');
  var L = [-0.4277, 0.6677]; mk('circle', {cx:p.X(L[0]), cy:p.Y(L[1]), r:5, class:'dot'}, p.d);
  p.rows(330, 50, ['S_n = Σ_{k≤n} i^{k}/√k', '实部、虚部都是交错级数，收敛', '但 Σ|z_n| = Σ1/√n 发散', '→ 条件收敛', '和 ≈ −0.428 + 0.668i（红点）', '图中画出 S_1 到 S_{80}'], ['t', 't', 'tred', 'tval', 'tred', 'ts'], 'start', 32);
})();

/* ---------- convergence circles ---------- */
(function(){
  var p = CP('radF', 30, 15, 62, [-1.6, 1.9], [-1.5, 1.5]).plane();
  p.disc(0, 0, 1, 'zone'); p.circle(0, 0, 1, 'cv'); p.pole(1, 0, '1', 6, -8);
  p.lab(-0.7, -0.7, 'R = 1', -6, 14, 'tval', 'end'); p.lab(0.2, 0.3, 'Σz^{n}', 0, 0, 'ts');
  var q = CP('radF', 340, 15, 52, [-1.7, 2.2], [-0.6, 2.6]).plane();
  q.disc(0, 1, S2, 'zone'); q.circle(0, 1, S2, 'cv'); q.pole(1, 0, '1', 6, 16); q.pt(0, 1, 'i', -6, -6, 'ts', 'end');
  q.seg(0, 1, 1, 0, 'cvthin'); q.lab(1.15, 2.2, 'R = √2', 0, 0, 'tval');
})();

/* ---------- example 4-2 (4) ---------- */
(function(){
  var r = 1 / Math.E, p = CP('ex42F', 40, 20, 150, [-0.2, 1.6], [-0.55, 0.55]).plane({O:'tl'});
  p.disc(1, 0, r, 'zone'); p.circle(1, 0, r, 'cv'); p.pt(1, 0, '1', 0, 16, 'ts', 'middle');
  p.seg(1, 0, 1 + r, 0, 'cvthin'); p.lab(1 + r / 2, 0, '1/e', 0, -6, 'tval', 'middle');
  p.rows(360, 50, ['|c_n|^{1/n} = (1 + 1/n)^{n} → e', 'R = 1/e ≈ 0.368', '收敛圆 |z − 1| < 1/e'], ['t', 'tval', 't'], 'start', 32);
})();

/* ---------- example 4-4 ---------- */
(function(){
  var p = CP('ex44F', 30, 15, 45, [-2.4, 3.4], [-2.3, 2.3]).plane();
  p.seg(-2.4, 0, -1, 0, 'cut'); p.circle(0, 0, 1, 'cv'); p.circle(1, 0, 2, 'cv2');
  p.pole(-1, 0, '−1', -4, -10, 'tred', 'end'); p.pt(1, 0, '1', 4, 16, 'ts');
  p.lab(0.6, 0.8, 'R = 1', 2, 0, 'tval'); p.lab(2.4, 1.4, 'R = 2', 4, 0, 'tblue');
  p.rows(330, 50, ['奇点 z = −1（红色虚线是主值支的割线）', '在 0 展开：R = |0 − (−1)| = 1', '在 1 展开：R = |1 − (−1)| = 2', 'ln(1 + z) = ln 2 + Σ(−1)^{n}(z − 1)^{n+1}/((n+1)2^{n+1})'], ['ts', 'tval', 'tblue', 't'], 'start', 32);
})();

/* ---------- example 4-5: partial sums of sin^2 x ---------- */
(function(){
  var p = new Plot('ex45F', {x:50, y:20, w:300, h:190}, [-3, 3], [-0.6, 2]);
  p.axes({xt:[-2, -1, 1, 2], yt:[1, 2], xl:'x', yl:'', grid:true});
  var s2 = function(x){ return Math.pow(sin(x), 2); };
  p.fn(function(x){ return x * x; }, 'cv4'); p.fn(function(x){ return x * x - Math.pow(x, 4) / 3; }, 'cv3'); p.fn(function(x){ return x * x - Math.pow(x, 4) / 3 + 2 * Math.pow(x, 6) / 45; }, 'cv2');
  p.fn(s2, 'cv');
  rows(new Sch('ex45F'), 400, 50, ['sin^{2}x（青绿）', 'x^{2}（琥珀）', 'x^{2} − x^{4}/3（红）', 'x^{2} − x^{4}/3 + 2x^{6}/45（蓝）', 'x = 1：sin^{2}1 = 0.708', '三项和 = 0.711'], ['tval', 'tamber', 'tred', 'tblue', 't', 't'], 'start', 28);
})();

/* ---------- example 4-6: three annuli ---------- */
function lauFig(id, k){
  var p = CP(id, 30, 15, 50, [-2.8, 3.2], [-2.3, 2.3]).plane();
  ringPath(p, 0, 0, [0, 1, 2][k], [1, 2, Infinity][k], 'zone');
  p.circle(0, 0, 1, 'cvdash'); p.circle(0, 0, 2, 'cvdash');
  p.pole(1, 0, '1', 4, 18); p.pole(2, 0, '2', 4, 18);
  var t = [0.5, 1.5, 3][k]; mk('circle', {cx:p.X(t), cy:p.Y(0), r:4.5, class:'dot'}, p.d); p.lab(t, 0, 'z = ' + t, 0, -10, 'tval', 'middle');
  var rws = [
    ['① 0 ≤ |z| < 1：两项都提出常数', 'f = Σ(1 − 1/2^{n+1})z^{n}', '检验 z = 0.5：', 'f(0.5) = 1/((−0.5)(−1.5)) = 4/3', '级数：Σ0.5^{n} − Σ0.5^{n}/2^{n+1} = 2 − 2/3'],
    ['② 1 < |z| < 2：1/(1 − z) 提出 z', 'f = −Σ1/z^{n+1} − Σz^{n}/2^{n+1}', '检验 z = 1.5：f = 1/(0.5 × (−0.5)) = −4', '−Σ1/1.5^{n+1} = −2', '−Σ1.5^{n}/2^{n+1} = −2，合计 −4'],
    ['③ |z| > 2：两项都提出 z', 'f = Σ(2^{n} − 1)/z^{n+1}', '检验 z = 3：f = 1/(2 × 1) = 1/2', 'Σ2^{n}/3^{n+1} = 1，Σ1/3^{n+1} = 1/2', '1 − 1/2 = 1/2']][k];
  p.rows(375, 50, rws, ['t', 'tval', 'ts', 't', 't'], 'start', 32);
}
lauFig('lau1F', 0); lauFig('lau2F', 1); lauFig('lau3F', 2);

/* ---------- example 4-7 ---------- */
(function(){
  var p = CP('ex47F', 30, 15, 50, [-2.6, 2.6], [-1.4, 3.4]).plane();
  ringPath(p, 0, 1, 0, 2, 'zone'); ringPath(p, 0, 1, 2, Infinity, 'zone-blue');
  p.circle(0, 1, 2, 'cvdash'); p.pole(0, 1, 'i', 8, -6); p.pole(0, -1, '−i', 8, 16);
  p.lab(-1.2, 1.5, '①', 0, 0, 'tval'); p.lab(-2.3, 3.0, '②', 0, 0, 'tblue'); p.seg(0, 1, 2 * cos(PI / 6), 1 + 2 * sin(PI / 6), 'cvthin'); p.lab(0.9, 1.5, '2', 6, 16, 'ts');
  p.rows(330, 50, ['① 0 < |z − i| < 2', 'f = Σ(−1)^{n}(z − i)^{n−1}/(2i)^{n+1}', '② |z − i| > 2', 'f = Σ(−2i)^{n}/(z − i)^{n+2}', '① 中 c_{−1} = 1/(2i) = −i/2'], ['tval', 't', 'tblue', 't', 'tred'], 'start', 32);
})();

/* ---------- example 4-8 ---------- */
(function(){
  var p = CP('ex48F', 30, 15, 60, [-0.8, 2.9], [-1.5, 1.6]).plane({O:'tl'});
  ringPath(p, 1, 0, 0, 1, 'zone'); p.circle(1, 0, 1, 'cvdash');
  p.pole(1, 0, '1（二阶）', 0, -12, 'tred', 'middle'); p.pole(2, 0, '2', 4, 18);
  p.rows(300, 46, ['w = z − 1：f = (1/w + 1/w^{2})·1/(1 − w)', '① 0 < |z − 1| < 1：', 'f = 1/(z − 1)^{2} + 2Σ(z − 1)^{n−1}', 'c_{−2} = 1，c_{−1} = 2', '② |z − 1| > 1：f = −1/(z − 1)^{2} − 2Σ_{n≥3}(z − 1)^{−n}'], ['t', 'tval', 'tval', 'tred', 't'], 'start', 32);
})();

/* ---------- example 4-9: coefficients ---------- */
(function(){
  var p = new Plot('ex49F', {x:50, y:20, w:300, h:170}, [-5.5, 3.5], [0, 1.1]);
  p.axes({xt:[-5, -4, -3, -2, -1, 0, 1, 2, 3], yt:[0.5, 1], xl:'n', yl:'c_n', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−' + (-v) : String(v); }});
  var f = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
  for (var n = 3; n >= -5; n--){ var c = 1 / f[3 - n]; mk('rect', {x:p.X(n) - 9, y:p.Y(c), width:18, height:p.Y(0) - p.Y(c), class:n === -1 ? 'zone-red' : 'zone'}, p.g);
    mk('rect', {x:p.X(n) - 9, y:p.Y(c), width:18, height:p.Y(0) - p.Y(c), class:n === -1 ? 'cv3' : 'cvthin'}, p.g); }
  p.text(-1, 1 / 24 + 0.06, '1/24', 'tred', 'middle'); p.text(0, 1 / 6 + 0.06, '1/6', 'ts', 'middle'); p.text(1, 0.56, '1/2', 'ts', 'middle');
  rows(new Sch('ex49F'), 400, 50, ['z^{3}e^{1/z} = Σ_{k≥0} z^{3−k}/k!', 'c_n = 1/(3 − n)!', '负幂项无穷多个 → 本性奇点', 'c_{−1} = 1/4! = 1/24（红）', 'e^{z}/z^{2}：c_{−2} = 1，c_{−1} = 1'], ['t', 't', 'ts', 'tred', 't'], 'start', 30);
})();

initPage(4);
})();
