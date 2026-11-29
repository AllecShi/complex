/* 第 1 章 复数与复变函数：全部配图与演示 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin, S3 = Math.sqrt(3);
function clr(id){ var s = document.getElementById(id); s.innerHTML = ''; s.__mk = null; return s; }
/* k·π/12 as a reduced fraction: 'TeX' or 'svg' text */
function fpi(deg, tex){
  var n = Math.round(deg / 15), d = 12, g = function(a, b){ return b ? g(b, a % b) : Math.abs(a); }, k = g(n, d) || 1;
  n /= k; d /= k; if (n === 0) return '0';
  var sg = n < 0 ? '−' : '', a = Math.abs(n), num = (a === 1 ? '' : a) + 'π';
  if (tex) return (n < 0 ? '-' : '') + (d === 1 ? (a === 1 ? '' : a) + '\\pi' : '\\frac{' + (a === 1 ? '' : a) + '\\pi}{' + d + '}');
  return sg + (d === 1 ? num : num + '/' + d);
}

/* ---------- three forms ---------- */
(function(){
  var p = CP('repF', 40, 25, 36, [-4.3, 1.6], [-2.6, 2.6]).plane();
  var x = -Math.sqrt(12), y = 2;
  p.seg(x, y, x, 0, 'cvdash'); p.seg(x, y, 0, y, 'cvdash'); p.seg(x, -y, x, 0, 'cvdash');
  p.arrow(0, 0, x, y, 'acc'); p.seg(0, 0, x, -y, 'cvthin');
  p.pt(x, y, 'z = −√12 + 2i', -10, -10, 't', 'start'); p.pt(x, -y, 'z̄ = −√12 − 2i', -10, 20, 'ts', 'start');
  p.ang(0, 0, 20, 0, 150, ''); p.lab(0, 0, 'θ', 4, -24, 'ts');
  p.lab(x, 0, '−√12', 0, 17, 'ts', 'middle'); p.lab(0, y, '2', 6, 5, 'ts');
  p.lab(-1.9, 1.1, 'r = 4', -2, 18, 'tval', 'end');
  p.rows(330, 48, ['x = −√12，y = 2', 'r = √(x^{2} + y^{2}) = √(12 + 4) = 4', '第二象限：θ = arctan(2/(−√12)) + π', '= −π/6 + π = 5π/6', 'z = 4(cos 5π/6 + i sin 5π/6) = 4e^{i5π/6}', 'z̄ = 4e^{−i5π/6}'], ['t', 't', 't', 'tval', 'tval', 'ts'], 'start', 30);
})();

/* ---------- example 1-1 ---------- */
(function(){
  var p = CP('ex11F', 40, 20, 40, [-3.8, 1.3], [-2.4, 1.6]).plane({O:'tr'});
  p.seg(-1, 1, -3, -1, 'cvdash'); p.seg(-2, -2, -3, -1, 'cvdash');
  p.arrow(0, 0, -1, 1, 'blue'); p.arrow(0, 0, -2, -2, 'amber'); p.arrow(0, 0, -3, -1, 'acc');
  p.lab(-1, 1, '−1 + i', 0, -9, 'tblue', 'middle'); p.lab(-2, -2, '−2 − 2i', 8, 8, 'tamber', 'start');
  p.pt(-3, -1, 'z = −3 − i', -8, 18, 'tval', 'end');
  p.seg(0, 0, 1.2, 0.4, 'cvdash'); p.lab(1.2, 0.4, 'arctan(1/3)', -4, -8, 'ts', 'middle');
  p.ang(0, 0, 16, 0, -161.6, '');
  p.rows(330, 50, ['2i/(1 − i) = −1 + i', '2(1 − i)/i = −2 − 2i', 'z = −3 − i（第三象限）', '|z| = √(9 + 1) = √10 ≈ 3.16', 'arg z = arctan(1/3) − π', '≈ 0.322 − 3.142 = −2.820（−161.6°）'], ['tblue', 'tamber', 't', 'tval', 't', 'tval'], 'start', 28);
})();

/* ---------- example 1-2 ---------- */
(function(){
  var p = CP('ex12F', 40, 14, 17, [-1, 11.5], [-6, 6]).plane({xl:'x', yl:'y'});
  p.seg(5, 5, 10, 0, 'cvdash'); p.seg(5, -5, 10, 0, 'cvdash');
  p.arrow(0, 0, 5, 5, 'acc'); p.arrow(0, 0, 5, -5, 'blue'); p.arrow(0, 0, 10, 0, 'red');
  p.lab(5, 5, 'z_1z̄_2 = 5 + 5i', 6, -4, 'tval'); p.lab(5, -5, 'z̄_1z_2 = 5 − 5i', 6, 14, 'tblue');
  p.lab(10, 0, '10', 0, -10, 'tred', 'middle');
  p.rows(330, 52, ['z_1 = 1 + 2i，z_2 = 3 + i', 'z_1z̄_2 = (1 + 2i)(3 − i) = 5 + 5i', 'z̄_1z_2 = 5 − 5i（它的共轭）', '两者关于实轴对称，虚部相消', '和 = 10 = 2 × 5 = 2Re(z_1z̄_2)'], ['t', 'tval', 'tblue', 'ts', 'tred'], 'start', 30);
})();

/* ---------- triangle inequality ---------- */
(function(){
  var p = CP('triF', 40, 15, 44, [-0.5, 4.6], [-0.4, 3.6]).plane();
  p.arrow(0, 0, 3, 1, 'blue'); p.arrow(3, 1, 4, 3, 'amber'); p.arrow(0, 0, 1, 2, 'amber'); p.arrow(0, 0, 4, 3, 'acc');
  p.seg(1, 2, 4, 3, 'cvdash');
  p.lab(3, 1, 'z_1', 6, 10, 'tblue'); p.lab(1, 2, 'z_2', -6, -4, 'tamber', 'end'); p.lab(4, 3, 'z_1 + z_2', 6, -4, 'tval');
  p.rows(330, 50, ['z_1 = 3 + i：|z_1| = √10 ≈ 3.16', 'z_2 = 1 + 2i：|z_2| = √5 ≈ 2.24', 'z_1 + z_2 = 4 + 3i：|z_1 + z_2| = 5', '5 ≤ 3.16 + 2.24 = 5.40', '|z_1| − |z_2| = 0.92 ≤ 5'], ['tblue', 'tamber', 'tval', 't', 'ts'], 'start', 30);
})();

/* ---------- argument by quadrant ---------- */
(function(){
  var p = CP('argF', 60, 22, 50, [-2.2, 1.8], [-1.8, 2.2]).plane({O:'br'});
  p.seg(0, 0, 1, -S3, 'cvdash'); p.seg(0, 0, 1.25, 1.25, 'cvdash');
  p.lab(1, -S3, 'arctan(−√3) = −π/3', 6, 6, 'ts'); p.lab(1.25, 1.25, 'arctan 1 = π/4', 6, -2, 'ts');
  p.arrow(0, 0, -1, S3, 'acc'); p.arrow(0, 0, -1, -1, 'blue');
  p.ang(0, 0, 16, 0, 120, ''); p.ang(0, 0, 26, 0, -135, '');
  p.lab(-1, S3, '−1 + √3i', -8, -2, 't', 'end'); p.lab(-1, S3, 'arg = 2π/3', -8, 16, 'tval', 'end');
  p.lab(-1, -1, '−1 − i', -8, 2, 't', 'end'); p.lab(-1, -1, 'arg = −3π/4', -8, 20, 'tblue', 'end');
  p.rows(360, 50, ['第二象限：x = −1，y = √3', 'arctan(y/x) = −π/3，指向第四象限', 'arg z = −π/3 + π = 2π/3', '第三象限：x = −1，y = −1', 'arctan(y/x) = π/4，指向第一象限', 'arg z = π/4 − π = −3π/4'], ['t', 'ts', 'tval', 't', 'ts', 'tblue'], 'start', 30);
})();
(function(){
  var out = document.getElementById('argOut');
  bindSliders(['dTh'], {dTh:function(v){ return fpi(v, true) + '\\;(' + v + '^\\circ)'; }}, function(v){
    var th = v.dTh, svg = clr('argDemo'), p = CP(svg, 60, 20, 50, [-2.2, 2.2], [-2, 2]).plane(), R = 1.6;
    var x = R * cos(th * D), y = R * sin(th * D), at = Math.abs(x) < 1e-9 ? (y > 0 ? 90 : -90) : Math.atan(y / x) / D;
    if (Math.abs(x) > 1e-9){ p.seg(0, 0, 1.9 * cos(at * D), 1.9 * sin(at * D), 'cvdash'); }
    p.arrow(0, 0, x, y, 'acc'); p.pt(x, y, 'z', 6, -6, 't');
    p.ang(0, 0, 22, 0, th, '');
    var q = x > 1e-9 ? (y >= 0 ? '一' : '四') : (x < -1e-9 ? (y >= 0 ? '二' : '三') : '虚轴');
    var fix = x > 1e-9 ? '不用修正' : (x < -1e-9 ? (y >= 0 ? '加 π' : '减 π') : '直接取 ±π/2');
    p.rows(330, 60, ['z = 1.6e^{iθ}，在' + (q === '虚轴' ? '虚轴上' : '第' + q + '象限'), Math.abs(x) < 1e-9 ? 'x = 0，arctan(y/x) 无定义' : 'arctan(y/x) = ' + fpi(Math.round(at), false), '修正：' + fix, 'arg z = ' + fpi(th, false)], ['t', 'ts', 't', 'tval'], 'start', 32);
    setTex(out, '虚线是 \\(\\arctan\\frac yx\\) 给出的方向' + (x < -1e-9 ? '，与 \\(z\\) 正好相反，所以要修正 \\(\\pm\\pi\\)。' : (x > 1e-9 ? '，与 \\(z\\) 同向。' : '。')));
  });
})();

/* ---------- multiplication ---------- */
(function(){
  var p = CP('mulF', 60, 20, 62, [-0.5, 2.3], [-0.3, 3.0]).plane();
  var a = S3 - 1, b = S3 + 1;
  p.ang(0, 0, 24, 0, 30, ''); p.ang(0, 0, 36, 0, 45, ''); p.ang(0, 0, 48, 0, 75, '');
  p.arrow(0, 0, 1, 1, 'blue'); p.arrow(0, 0, S3, 1, 'amber'); p.arrow(0, 0, a, b, 'acc');
  p.lab(1, 1, 'z_1', -4, -8, 'tblue', 'end'); p.lab(S3, 1, 'z_2', 6, 4, 'tamber'); p.lab(a, b, 'z_1z_2', 8, 2, 'tval');
  p.rows(330, 50, ['z_1 = 1 + i = √2e^{iπ/4}', 'z_2 = √3 + i = 2e^{iπ/6}', '模相乘：√2 × 2 = 2√2 ≈ 2.83', '辐角相加：π/4 + π/6 = 5π/12（75°）', 'z_1z_2 = 2√2e^{i5π/12}', '≈ 0.73 + 2.73i'], ['tblue', 'tamber', 't', 't', 'tval', 'tval'], 'start', 30);
})();

/* ---------- cube roots of −8 ---------- */
function rootsFig(svg, n, z0, r0, o){
  o = o || {};
  var u = o.u || 50, R = Math.pow(r0, 1 / n), L = R + 0.7;
  var p = CP(svg, 60, 15, u, [-L, L], [-L + 0.2, L - 0.2]).plane({O:o.O});
  p.circle(0, 0, R, 'cvdash');
  var pts = [];
  for (var k = 0; k < n; k++){ var a = (z0 + 360 * k) / n; pts.push([R * cos(a * D), R * sin(a * D), a]); }
  p.region(pts.map(function(q){ return [q[0], q[1]]; }), 'zone');
  pts.forEach(function(q, k){ p.seg(0, 0, q[0], q[1], 'cvthin'); mk('circle', {cx:p.X(q[0]), cy:p.Y(q[1]), r:5, class:'dot'}, p.d);
    if (o.labs) { var t = o.labs[k]; p.lab(q[0], q[1], t[0], t[1], t[2], 'tval', t[3]); }
    else p.lab(q[0], q[1], 'w_' + k, q[0] >= -0.01 ? 8 : -8, q[1] >= 0 ? -6 : 16, 'tval', q[0] >= -0.01 ? 'start' : 'end'); });
  return {p:p, R:R, pts:pts};
}
(function(){
  var r = rootsFig('rootF', 3, 180, 8, {labs:[['w_0 = 1 + √3i', 8, -6, 'start'], ['w_1 = −2', -8, -8, 'end'], ['w_2 = 1 − √3i', 8, 16, 'start']]}), p = r.p;
  p.ang(0, 0, 18, 0, 60, ''); p.lab(0, 0, 'π/3', 22, -6, 'ts');
  p.lab(0, 2, '2', 6, -6, 'ts');
  p.rows(370, 46, ['−8 = 8e^{iπ}：r = 8，θ = π', '|w_k| = ∛8 = 2', 'φ_k = (π + 2kπ)/3，k = 0, 1, 2', 'w_0 = 2e^{iπ/3} = 1 + √3i', 'w_1 = 2e^{iπ} = −2', 'w_2 = 2e^{i5π/3} = 1 − √3i', '相邻两根相差 2π/3'], ['t', 't', 't', 'tval', 'tval', 'tval', 'ts'], 'start', 28);
})();
(function(){
  var out = document.getElementById('rootOut');
  bindSliders(['dN'], {dN:function(v){ return String(v); }}, function(v){
    var n = v.dN, svg = clr('rootDemo'), r = rootsFig(svg, n, 180, 8, {u:40});
    r.p.rows(390, 60, ['z = −8 = 8e^{iπ}', 'n = ' + n + '：共 ' + n + ' 个根', '半径 ' + (n === 3 ? '∛8' : '8^{1/' + n + '}') + ' = ' + r.R.toFixed(3), '相邻两根相差 2π/' + n], ['t', 't', 'tval', 'ts'], 'start', 32);
    setTex(out, '\\(w_k=' + r.R.toFixed(3) + '\\,e^{\\,i\\frac{\\pi+2k\\pi}{' + n + '}}\\)，\\(k=0,1,\\cdots,' + (n - 1) + '\\)。\\(n\\) 个根构成正 \\(' + n + '\\) 边形，第一个根的辐角是 \\(\\frac{\\pi}{' + n + '}\\)。');
  });
})();

/* ---------- example 1-3 ---------- */
(function(){
  var p = CP('ex13F', 50, 20, 70, [-1.2, 1.6], [-1.4, 1.5]).plane();
  p.circle(0, 0, 1, 'cvdash');
  p.arrow(0, 0, 0, 1, 'blue'); p.arrow(0, 0, 1, -1, 'amber'); p.arrow(0, 0, -0.5, 0.5, 'acc');
  p.lab(0, 1, 'i = e^{iπ/2}', 6, -6, 'tblue'); p.lab(1, -1, '1 − i', 6, 14, 'tamber'); p.lab(-0.5, 0.5, 'i/(1 − i)', -6, -4, 'tval', 'end');
  p.ang(0, 0, 20, -45, 135, '');
  p.rows(330, 50, ['i = e^{iπ/2}，1 − i = √2e^{−iπ/4}', '模：1/√2 ≈ 0.707', '辐角：π/2 − (−π/4) = 3π/4', 'i/(1 − i) = (1/√2)e^{i3π/4}', '= −1/2 + (1/2)i'], ['t', 't', 't', 'tval', 'tval'], 'start', 30);
})();

/* ---------- example 1-4 ---------- */
(function(){
  var r = rootsFig('ex14F', 3, 0, 1, {u:80, O:'br', labs:[['z_0 = 1', 8, -8, 'start'], ['z_1 = −1/2 + (√3/2)i', -8, -6, 'end'], ['z_2 = −1/2 − (√3/2)i', -8, 18, 'end']]});
  r.p.ang(0, 0, 20, 0, 120, ''); r.p.lab(0, 0, '2π/3', 6, -26, 'ts');
  r.p.rows(380, 60, ['z^{3} = 1 = 1·e^{i0}', 'z_k = e^{i2kπ/3}，k = 0, 1, 2', '三个根均匀分布在单位圆上', '只写 z = 1 会丢掉两个根'], ['t', 'tval', 'ts', 'tred'], 'start', 30);
})();

/* ---------- curves ---------- */
(function(){
  var p = CP('cv1F', 30, 15, 50, [-0.8, 2.9], [-0.7, 2.6]).plane();
  p.disc(1, 1, 1, 'zone'); p.circle(1, 1, 1, 'cv'); p.pt(1, 1, '1 + i', -6, -6, 'ts', 'end'); p.seg(1, 1, 2, 1, 'cvthin'); p.lab(1.5, 1, 'r = 1', 0, 16, 'tval', 'middle');
})();
(function(){
  var p = CP('cv2F', 30, 15, 36, [-3, 2.5], [-2.3, 3]).plane();
  p.seg(-2, 0, 0, 2, 'cvdash'); p.seg(-2.3, 2.3, 2.2, -2.2, 'cv');
  p.pt(0, 2, '2i', 7, -2, 'ts'); p.pt(-2, 0, '−2', -4, -8, 'ts', 'end'); p.lab(1.4, -1.4, 'y = −x', 8, -2, 'tval');
})();
(function(){
  var p = CP('cv3F', 15, 15, 30, [-3.6, 3.6], [-2.8, 3.3]).plane(), b = Math.sqrt(5);
  p.curve(function(t){ return 3 * cos(t); }, function(t){ return b * sin(t); }, 0, 2 * PI, 'cv');
  p.seg(-2, 0, 0, b, 'cvdash'); p.seg(2, 0, 0, b, 'cvdash');
  p.pt(-2, 0, '−2', 0, 16, 'ts', 'middle'); p.pt(2, 0, '2', 0, 16, 'ts', 'middle'); p.pt(0, b, 'P', 6, -6, 't');
  p.lab(-1, b / 2, '3', -6, 0, 'tval', 'end'); p.lab(1, b / 2, '3', 6, 0, 'tval');
})();

/* ---------- example 1-5 ---------- */
(function(){
  var p = CP('ex15F', 30, 20, 34, [-3, 2.6], [-2.6, 3]).plane();
  p.seg(-2, 0, 0, 2, 'cvdash'); p.seg(-2.5, 2.5, 2.4, -2.4, 'cv');
  p.pt(0, 2, '2i', 7, -2, 'ts'); p.pt(-2, 0, '−2', -4, -8, 'ts', 'end'); p.lab(1.3, -1.3, '(1) y = −x', 8, -2, 'tval');
  var q = CP('ex15F', 370, 20, 52, [-1.2, 2.5], [-0.8, 3]).plane();
  q.seg(0, 1, 1.9, 1, 'cvdash'); q.seg(0, 1, 1.9, 2.9, 'cv', 0.6);
  mk('circle', {cx:q.X(0), cy:q.Y(1), r:4, class:'term'}, q.d); q.lab(0, 1, 'i', -6, 5, 't', 'end');
  q.ang(0, 1, 22, 0, 45, ''); q.lab(0, 1, 'π/4', 34, -4, 'ts');
  q.lab(1.2, 2.2, '(2) y = x + 1（x > 0）', 10, 16, 'tval');
})();

/* ---------- domains ---------- */
(function(){
  var p = CP('dom1F', 40, 15, 45, [-2.6, 2.6], [-2.4, 2.4]).plane({xl:'', yl:'', O:false});
  p.disc(0, 0, 2, 'zone'); p.circle(0, 0, 2, 'cvdash');
  var f = function(s){ return [function(t){ return s * (0.9 * cos(t) + 0.25 * cos(2 * t)) + 0.2; }, function(t){ return s * (0.8 * sin(t) + 0.15 * sin(3 * t)) - 0.1; }]; };
  var c1 = f(1.4), c2 = f(0.6);
  p.curve(c1[0], c1[1], 0, 2 * PI, 'cv2', [PI / 2]); p.curve(c2[0], c2[1], 0, 2 * PI, 'cvdash');
  p.arrow(1.35, -1.05, 0.75, -0.6, 'blue');
  p.lab(2, 0, '2', 4, 16, 'ts'); p.lab(c1[0](2.4), c1[1](2.4), 'C', -6, -4, 'tblue', 'end');
})();
(function(){
  var p = CP('dom2F', 40, 15, 45, [-2.6, 2.6], [-2.4, 2.4]).plane({xl:'', yl:''});
  var r = 2 * 45, r1 = 45, X = p.X(0), Y = p.Y(0);
  mk('path', {d:'M' + (X - r) + ',' + Y + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0 M' + (X - r1) + ',' + Y + ' a' + r1 + ',' + r1 + ' 0 1,0 ' + 2 * r1 + ',0 a' + r1 + ',' + r1 + ' 0 1,0 ' + (-2 * r1) + ',0', 'fill-rule':'evenodd', class:'zone'}, p.bg);
  p.circle(0, 0, 2, 'cvdash'); p.circle(0, 0, 1, 'cvdash');
  p.circle(0, 0, 1.5, 'cv2', [60, 240]);
  p.lab(0.25, 0.3, '洞', 0, 0, 'ts'); p.lab(1.5 * cos(PI / 4), 1.5 * sin(PI / 4), 'C', 6, -4, 'tblue');
  p.lab(1, 0, '1', -4, 16, 'ts', 'end'); p.lab(2, 0, '2', 4, 16, 'ts');
})();

/* ---------- Riemann sphere ---------- */
(function(){
  var s = new Sch('sphF'), U = 140, O = [200, 200], C = [200, 130], R = 70, N = [200, 60];
  s.line(40, 200, 600, 200, 'axis'); s.text(606, 205, 'x', 't');
  mk('circle', {cx:C[0], cy:C[1], r:R, class:'cvthin'}, s.g);
  [1, 2].forEach(function(xv, i){
    var Z = [O[0] + xv * U, O[1]], dx = Z[0] - N[0], dy = Z[1] - N[1];
    /* second intersection of line N + t(Z − N) with the circle */
    var fx = N[0] - C[0], fy = N[1] - C[1], a = dx * dx + dy * dy, b = 2 * (fx * dx + fy * dy), t = -b / a;
    var P = [N[0] + t * dx, N[1] + t * dy];
    s.line(N[0], N[1], Z[0], Z[1], i ? 'cv2' : 'cv');
    s.pt(P[0], P[1], 'P_' + (i + 1), 6, -8, i ? 'tblue' : 'tval');
    s.pt(Z[0], Z[1], ''); s.text(Z[0], Z[1] + 20, 'z = ' + xv, i ? 'tblue' : 'tval', 'middle');
  });
  s.pt(N[0], N[1], 'N（对应 ∞）', -8, -6, 't');
  mk('circle', {cx:O[0], cy:O[1], r:3.4, class:'node'}, s.g); s.text(O[0] - 6, O[1] + 18, 'S = O', 't', 'end');
  s.text(O[0] + U / 2, O[1] - 6, '1', 'ts', 'middle');
  rows(s, 430, 70, ['|z| 越大，P 越靠近 N', '|z| > R ↔ N 附近的一小块球面', '扩充复平面 = 复平面 + ∞'], ['t', 'ts', 'tval'], 'start', 26);
})();

/* ---------- example 1-6 ---------- */
(function(){
  var p = CP('ex16F', 40, 20, 55, [-0.6, 2], [-0.6, 2.4]).plane();
  p.pt(1, 1, 'z = 1 + i', 7, -7, 'tval');
  p.seg(1, 1, 1, 0, 'cvdash'); p.seg(1, 1, 0, 1, 'cvdash');
  var q = CP('ex16F', 390, 20, 55, [-0.6, 2], [-0.6, 2.4]).plane({xl:'u', yl:'v'});
  q.pt(1, 2, 'w = 1 + 2i', 7, -7, 'tval');
  q.seg(1, 2, 1, 0, 'cvdash'); q.seg(1, 2, 0, 2, 'cvdash');
  var s = new Sch('ex16F');
  mk('path', {d:'M210,80 Q290,40 370,80', class:'arr-acc', 'marker-end':s.mk.acc}, s.g); s.text(290, 44, 'w = z^{2} + 1', 't', 'middle');
  rows(s, 220, 140, ['u = x^{2} − y^{2} + 1 = 1', 'v = 2xy = 2'], 'tval', 'start', 24);
})();

/* ---------- example 1-7 ---------- */
(function(){
  var p = CP('ex17F', 40, 30, 150, [-0.3, 1.25], [-0.3, 1.25]).plane();
  p.region([[0, 0]].concat(samp(function(t){ return [cos(t), sin(t)]; }, 0, PI / 2, 40)), 'zone');
  p.seg(0, 0, 1, 0, 'cv'); p.curve(cos, sin, 0, PI / 2, 'cv2'); p.seg(0, 0, 0, 1, 'cv3');
  p.pt(0.5, 0.5, 'z = 1/2 + i/2', 0, 20, 'tval', 'middle'); p.lab(1, 0, '1', 0, 16, 'ts', 'middle'); p.lab(0, 1, 'i', 6, 4, 'ts');
  var q = CP('ex17F', 360, 30, 115, [-1.25, 1.25], [-0.3, 1.25]).plane({xl:'u', yl:'v'});
  q.region([[-1, 0], [1, 0]].concat(samp(function(t){ return [cos(t), sin(t)]; }, 0, PI, 60)), 'zone');
  q.seg(0, 0, 1, 0, 'cv'); q.curve(cos, sin, 0, PI, 'cv2'); q.seg(-1, 0, 0, 0, 'cv3');
  q.pt(0, 0.5, 'w = i/2', 7, -4, 'tval'); q.lab(1, 0, '1', 0, 16, 'ts', 'middle'); q.lab(-1, 0, '−1', 0, 16, 'ts', 'middle');
  var s = new Sch('ex17F');
  mk('path', {d:'M245,120 Q300,90 355,120', class:'arr-acc', 'marker-end':s.mk.acc}, s.g); s.text(300, 92, 'w = z^{2}', 't', 'middle');
  s.text(300, 150, '模平方', 'ts', 'middle'); s.text(300, 168, '辐角加倍', 'ts', 'middle');
})();

/* ---------- example 1-8 ---------- */
(function(){
  var p = CP('ex18F', 40, 20, 62, [-0.6, 2.5], [-0.5, 2.5]).plane();
  p.seg(2.2, 0.0, 0.12, 0.0, 'cv', 0.4); p.seg(0, 2.2, 0, 0.12, 'cv2', 0.4); p.seg(1.6, 1.6, 0.1, 0.1, 'cv4', 0.4);
  mk('circle', {cx:p.X(0), cy:p.Y(0), r:4, class:'term'}, p.d);
  p.lab(2.2, 0, 'y = 0：f = 1', -4, 20, 'tval', 'middle'); p.lab(0, 2.2, 'x = 0：f = −1', 10, 4, 'tblue');
  p.lab(1.6, 1.6, 'α = π/4：f = −i', 8, 0, 'tamber');
  p.rows(330, 60, ['f(z) = z̄/z', '沿射线 z = re^{iα}：f = e^{−2iα}', '与方向 α 有关', '所以 z → 0 时极限不存在'], ['t', 't', 'ts', 'tred'], 'start', 30);
})();

initPage(1);
})();
