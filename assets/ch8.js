/* 第 8 章 傅里叶变换：全部配图与演示 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, exp = Math.exp;
function clr(id){ var s = document.getElementById(id); s.innerHTML = ''; s.__mk = null; return s; }
function sinc2(a){ return function(w){ return Math.abs(w) < 1e-9 ? 2 * a : 2 * sin(a * w) / w; }; }
function piLab(v){ return v < 0 ? '−π' : 'π'; }
/* draw a demo the first time its <details data-demo> is opened */
function lazy(name, fn){ var d = document.querySelector('details[data-demo="' + name + '"]'); if (!d) return;
  d.addEventListener('toggle', function(){ if (d.open && !d.__done){ d.__done = true; fn(); } }); }
/* area between curve and axis, split by sign */
function signFill(p, f, a, b){
  var up = [[a, 0]], dn = [[a, 0]];
  for (var i = 0; i <= 200; i++){ var x = a + (b - a) * i / 200, y = f(x); up.push([x, Math.max(y, 0)]); dn.push([x, Math.min(y, 0)]); }
  up.push([b, 0]); dn.push([b, 0]); p.region(up, 'zone'); p.region(dn, 'zone-red');
}

/* orthogonality */
(function(){
  var p = new Plot('orthF', {x:40, y:25, w:250, h:150}, [-PI, PI], [-1.3, 1.3]);
  signFill(p, function(x){ return cos(x) * cos(2 * x); }, -PI, PI);
  p.axes({xt:[-PI, PI], yt:[1], xl:'x', grid:false, xf:piLab});
  p.fn(function(x){ return cos(x) * cos(2 * x); }, 'cv');
  var q = new Plot('orthF', {x:370, y:25, w:230, h:150}, [-PI, PI], [-0.3, 1.3]);
  signFill(q, function(x){ return cos(2 * x) * cos(2 * x); }, -PI, PI);
  q.axes({xt:[-PI, PI], yt:[1], xl:'x', grid:false, xf:piLab});
  q.fn(function(x){ return cos(2 * x) * cos(2 * x); }, 'cv');
  var s = new Sch('orthF');
  s.text(165, 215, 'cos x · cos 2x：积分 = 0', 'tval', 'middle');
  s.text(485, 215, 'cos^{2} 2x：积分 = π ≈ 3.14', 'tval', 'middle');
})();

/* two counter-rotating phasors add up to cos θ */
(function(){
  bindSliders(['phTh'], {phTh:function(v){ return v.toFixed(1) + '\\ \\mathrm{rad}'; }}, function(v){
    var th = v.phTh, svg = clr('phasorF');
    var p = CP(svg, 40, 30, 80, [-1.2, 1.2], [-1.2, 1.2]);
    p.plane({xl:'Re', yl:'Im', O:false});
    p.circle(0, 0, 0.5, 'cvdash');
    var c = 0.5 * cos(th), s = 0.5 * sin(th);
    p.seg(c, s, 2 * c, 0, 'cvdash'); p.seg(c, -s, 2 * c, 0, 'cvdash');
    p.arrow(0, 0, c, s, 'acc'); p.arrow(0, 0, c, -s, 'blue');
    mk('circle', {cx:p.X(2 * c), cy:p.Y(0), r:5, class:'dot'}, p.d);
    var q = new Plot(svg, {x:340, y:40, w:260, h:150}, [0, 2 * PI], [-1.2, 1.2]);
    q.axes({xt:[PI, 2 * PI], yt:[1, -1], xl:'θ', yl:'cos θ', grid:false, xf:function(x){ return x > 4 ? '2π' : 'π'; }});
    q.fn(cos, 'cv3'); q.dot(th, cos(th));
    setTex(document.getElementById('phOut'), '\\(\\tfrac12e^{j\\theta}=' + nf(c) + (s < 0 ? '-' : '+') + nf(Math.abs(s)) + 'j\\)　\\(\\tfrac12e^{-j\\theta}=' + nf(c) + (s < 0 ? '+' : '-') + nf(Math.abs(s)) + 'j\\)　和 \\(=' + nf(2 * c) + '=\\cos\\theta\\)');
  });
})();

/* square wave partial sums (drawn on first open) */
lazy('sq', function(){
  bindSliders(['sqN'], {sqN:function(v){ return 'N=' + v; }}, function(v){
    var N = v.sqN, svg = clr('sqF');
    var S = function(t){ var s = 0; for (var n = 1; n <= N; n += 2) s += 4 / (n * PI) * sin(n * t); return s; };
    var p = new Plot(svg, {x:40, y:20, w:540, h:170}, [-2 * PI, 2 * PI], [-1.5, 1.5]);
    p.hline(0, 'grid'); p.axes({xt:[-PI, PI], yt:[1, -1], xl:'t', grid:false, xf:piLab, xAtBottom:true});
    p.poly([[-2 * PI, 1], [-PI, 1], [-PI, -1], [0, -1], [0, 1], [PI, 1], [PI, -1], [2 * PI, -1]], 'cvthin');
    p.fn(S, 'cv', -2 * PI, 2 * PI, 800);
    var mx = 0; for (var i = 1; i < 400; i++){ var t = PI * i / 400; mx = Math.max(mx, S(t)); }
    setTex(document.getElementById('sqOut'), '取到第 \\(N\\) 次谐波：\\(\\sum_{n\\ \\text{奇}}^{N}\\frac4{n\\pi}\\sin nt\\)　\\(b_1=' + (4 / PI).toFixed(3) + '\\)　部分和最大值 \\(' + mx.toFixed(3) + '\\)（间断点附近的过冲，\\(N\\) 增大也不消失）');
  });
});

/* rectangular pulse and its spectrum (example 8-1) */
(function(){
  var a = 1;
  var p = new Plot('rectF', {x:40, y:30, w:220, h:140}, [-2.5, 2.5], [-0.3, 1.4]);
  p.axes({xt:[-a, a], yt:[1], xl:'t', yl:'f(t)', grid:false, xf:function(v){ return (v < 0 ? '−' : '') + Math.abs(v); }});
  p.poly([[-2.5, 0], [-a, 0], [-a, 1], [a, 1], [a, 0], [2.5, 0]], 'cv');
  var q = new Plot('rectF', {x:350, y:30, w:250, h:140}, [-10, 10], [-1.2, 4.3]);
  q.hline(0, 'cvthin'); q.axes({xt:[-PI / a, PI / a], yt:[2 * a], xl:'ω', yl:'F(ω)', grid:false, xAtBottom:true, xf:function(v){ return (v < 0 ? '−' : '') + (Math.abs(v)).toFixed(2); }, yf:function(v){ return String(+v.toFixed(2)); }});
  q.fn(sinc2(a), 'cv2', -10, 10, 500);
  q.text(0.4, 2.15, 'F(0) = 2a = 2', 'tval'); q.text(PI + 0.3, 0.5, 'π/a', 'ts');
  rows(new Sch('rectF'), 40, 225, ['F(ω) = 2 sin aω/ω，a = 1'], 'tval');
})();

/* period T -> infinity: lines T·c_n on the envelope 2 sin(aω)/ω */
(function(){
  bindSliders(['dT', 'dA'], {dT:function(v){ return 'T=' + v; }, dA:function(v){ return 'a=' + v.toFixed(2); }}, function(v){
    var T = v.dT, a = v.dA, svg = clr('rectDemo'), w0 = 2 * PI / T;
    var p = new Plot(svg, {x:40, y:20, w:540, h:80}, [-20, 20], [-0.2, 1.3]);
    p.axes({xt:T <= 20 ? [T] : [], yt:[1], xl:'t', yl:'f_T(t)', grid:false, xf:function(){ return 'T'; }});
    var pts = [[-20, 0]];
    for (var k = -Math.ceil(20 / T) - 1; k <= Math.ceil(20 / T) + 1; k++){ var c = k * T, l = Math.max(c - a, -20), r = Math.min(c + a, 20); if (r <= -20 || l >= 20) continue;
      pts.push([l, 0], [l, 1], [r, 1], [r, 0]); }
    pts.push([20, 0]); p.poly(pts, 'cv');
    var q = new Plot(svg, {x:40, y:150, w:540, h:110}, [-10, 10], [-1.2, 4.4]);
    q.hline(0, 'cvthin');
    q.axes({xt:[-PI / a, PI / a], yt:[2 * a], xl:'ω', yl:'Tc_n', grid:false, xAtBottom:true, xf:function(x){ return nf(x); }, yf:function(x){ return String(+x.toFixed(2)); }});
    q.fn(sinc2(a), 'cvdash', -10, 10, 400);
    var cnt = 0;
    for (var n = -Math.floor(10 / w0); n <= Math.floor(10 / w0); n++){ var w = n * w0, h = sinc2(a)(w);
      mk('line', {x1:q.X(w).toFixed(1), y1:q.Y(0).toFixed(1), x2:q.X(w).toFixed(1), y2:q.Y(h).toFixed(1), class:'cv2'}, q.g);
      mk('circle', {cx:q.X(w).toFixed(1), cy:q.Y(h).toFixed(1), r:2.2, class:'node'}, q.d);
      if (Math.abs(w) < PI / a - 1e-9) cnt++; }
    setTex(document.getElementById('rectOut'), '谱线间隔 \\(\\omega_0=\\frac{2\\pi}T=' + w0.toFixed(3) + '\\)　主瓣 \\(|\\omega|\\lt\\frac\\pi a=' + (PI / a).toFixed(2) + '\\) 内有 \\(' + cnt + '\\) 根谱线　\\(Tc_0=2a=' + (2 * a).toFixed(2) + '\\)');
  });
})();

/* single-sided exponential */
(function(){
  var p = new Plot('expF', {x:40, y:25, w:220, h:140}, [-1, 4], [-0.2, 1.2]);
  p.axes({xt:[1, 2, 3], yt:[1], xl:'t', yl:'f(t)', grid:false});
  p.poly([[-1, 0], [0, 0]], 'cv'); p.fn(function(t){ return exp(-t); }, 'cv', 0, 4); p.dot(0, 1);
  p.text(1.1, 0.5, 'e^{−t}u(t)', 'tval');
  var q = new Plot('expF', {x:350, y:25, w:250, h:140}, [-6, 6], [0, 1.2]);
  q.axes({xt:[-1, 1], yt:[1], xl:'ω', yl:'|F(ω)|', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−1' : '1'; }});
  q.fn(function(w){ return 1 / Math.sqrt(1 + w * w); }, 'cv2'); q.dot(1, 1 / Math.SQRT2); q.dot(0, 1);
  q.text(1.25, 0.76, '|F(1)| = 0.707', 'tblue'); q.text(0.3, 1.08, '|F(0)| = 1', 'tblue');
  rows(new Sch('expF'), 40, 215, ['F(ω) = 1/(1 + jω)，|F(ω)| = 1/√(1 + ω^{2})'], 'tval');
})();

/* two-sided exponential (hands-on 8-2) */
(function(){
  var p = new Plot('eaF', {x:40, y:25, w:240, h:140}, [-4, 4], [-0.2, 1.2]);
  p.axes({xt:[-1, 1], yt:[1], xl:'t', yl:'f(t)', grid:false, xf:function(v){ return v < 0 ? '−1' : '1'; }});
  p.fn(function(t){ return exp(-Math.abs(t)); }, 'cv'); p.dot(0, 1);
  p.text(1.3, 0.42, 'e^{−|t|}', 'tval');
  var q = new Plot('eaF', {x:360, y:25, w:240, h:140}, [-6, 6], [0, 2.3]);
  q.axes({xt:[-1, 1], yt:[1, 2], xl:'ω', yl:'F(ω)', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−1' : '1'; }});
  q.fn(function(w){ return 2 / (1 + w * w); }, 'cv2'); q.dot(0, 2); q.dot(1, 1);
  q.text(0.35, 2.1, 'F(0) = 2', 'tblue'); q.text(1.3, 1.05, 'F(1) = 1', 'tblue');
  rows(new Sch('eaF'), 40, 215, ['a = 1：F(ω) = 2a/(a^{2} + ω^{2}) = 2/(1 + ω^{2})，是实的偶函数'], 'tval');
})();

/* delta as a limit */
(function(){
  var p = new Plot('deltaF', {x:40, y:20, w:250, h:160}, [-1.2, 1.2], [0, 4.6]);
  p.axes({xt:[-0.5, 0.5], yt:[1, 2, 4], xl:'t', yl:'δ_ε(t)', grid:false, xf:function(v){ return v < 0 ? '−0.5' : '0.5'; }});
  [[1, 'cvthin'], [0.5, 'cv2'], [0.25, 'cv']].forEach(function(e){ var w = e[0] / 2; p.poly([[-1.2, 0], [-w, 0], [-w, 1 / e[0]], [w, 1 / e[0]], [w, 0], [1.2, 0]], e[1]); });
  p.text(0.55, 1.15, 'ε = 1', 'ts'); p.text(0.3, 2.15, 'ε = 0.5', 'tblue'); p.text(0.17, 4.2, 'ε = 0.25', 'tval');
  var q = new Plot('deltaF', {x:380, y:20, w:220, h:160}, [-1.2, 1.2], [0, 1.4]);
  q.axes({xt:[], yt:[1], xl:'t', yl:'δ(t)', grid:false});
  mk('line', {x1:q.X(0), y1:q.Y(0), x2:q.X(0), y2:q.Y(1), class:'arr-red', 'marker-end':q.mk.red}, q.g); q.text(0.08, 1.05, '(1)', 'tred');
  rows(new Sch('deltaF'), 40, 222, ['每个矩形的面积都是 1'], 'ts');
})();

/* spectrum of cos */
(function(){
  var p = new Plot('cosF', {x:50, y:30, w:260, h:130}, [-5, 5], [0, 1.3]);
  p.axes({xt:[-3, 3], yt:[], xl:'ω', yl:'F(ω)', grid:false, xf:function(v){ return v < 0 ? '−ω_0' : 'ω_0'; }});
  [-3, 3].forEach(function(w){ mk('line', {x1:p.X(w), y1:p.Y(0), x2:p.X(w), y2:p.Y(1), class:'arr-red', 'marker-end':p.mk.red}, p.g); p.text(w + 0.25, 1.05, '(π)', 'tred'); });
  rows(new Sch('cosF'), 360, 60, ['cos ω_0t = (e^{jω₀t} + e^{−jω₀t})/2', 'F = π[δ(ω − ω_0) + δ(ω + ω_0)]', '只含 ±ω_0 两个频率', '箭头旁的 (π) 是冲激强度'], ['t', 'tval', 'ts', 'ts'], 'start', 30);
})();

/* sgn t as a limit (example 8-4) */
(function(){
  var p = new Plot('sgnF', {x:40, y:20, w:300, h:160}, [-4, 4], [-1.3, 1.3]);
  p.hline(0, 'grid'); p.axes({xt:[-2, 2], yt:[1, -1], xl:'t', grid:false, xAtBottom:true});
  [[1, 'cv4'], [0.3, 'cv2']].forEach(function(e){ var b = e[0];
    p.fn(function(t){ return -exp(b * t); }, e[1], -4, -0.001); p.fn(function(t){ return exp(-b * t); }, e[1], 0.001, 4); });
  p.poly([[-4, -1], [0, -1]], 'cv'); p.poly([[0, 1], [4, 1]], 'cv');
  p.text(0.4, 1.12, 'sgn t', 'tval');
  rows(new Sch('sgnF'), 390, 30, ['琥珀色 β = 1，蓝色 β = 0.3', 'F[e^{−β|t|}sgn t] = −2jω/(β^{2} + ω^{2})', 'β → 0：2/(jω)', 'u(t) = 1/2 + (sgn t)/2', 'F[u] = πδ(ω) + 1/(jω)'], ['ts', 't', 'ts', 'ts', 'tval'], 'start', 30);
})();

/* Gaussian */
(function(){
  var p = new Plot('gaussF', {x:40, y:25, w:240, h:130}, [-3, 3], [0, 1.2]);
  p.axes({xt:[-1, 1], yt:[1], xl:'t', yl:'f(t)', grid:false, xf:function(v){ return v < 0 ? '−1' : '1'; }});
  p.fn(function(t){ return exp(-t * t); }, 'cv'); p.dot(1, exp(-1));
  p.text(1.2, 0.5, 'f(1) = 0.368', 'tval');
  var q = new Plot('gaussF', {x:360, y:25, w:240, h:130}, [-6, 6], [0, 2.1]);
  q.axes({xt:[-2, 2], yt:[1], xl:'ω', yl:'F(ω)', grid:false, xf:function(v){ return v < 0 ? '−2' : '2'; }});
  q.fn(function(w){ return Math.sqrt(PI) * exp(-w * w / 4); }, 'cv2'); q.dot(0, Math.sqrt(PI)); q.dot(2, Math.sqrt(PI) * exp(-1));
  q.text(1.0, 1.75, 'F(0) = √π ≈ 1.77', 'tblue'); q.text(2.3, 0.75, 'F(2) ≈ 0.652', 'tblue');
  rows(new Sch('gaussF'), 40, 205, ['e^{−t²} ↔ √π e^{−ω²/4}'], 'tval');
})();

/* example 8-5 (2): damped cosine */
(function(){
  var b = 0.5, w0 = 3;
  var p = new Plot('ex84F', {x:50, y:25, w:300, h:150}, [-7, 7], [0, 1.15]);
  p.axes({xt:[-3, 3], yt:[1], xl:'ω', yl:'|F(ω)|', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−3' : '3'; }});
  p.fn(function(w){ var nr = b, ni = w, dr = b * b - w * w + w0 * w0, di = 2 * b * w; return Math.hypot(nr, ni) / Math.hypot(dr, di); }, 'cv', -7, 7, 600);
  p.text(3.3, 1.02, '|F(3)| ≈ 1.01', 'tval');
  rows(new Sch('ex84F'), 400, 50, ['β = 0.5，ω_0 = 3', 'F = (β + jω)/((β + jω)^{2} + ω_0^{2})', '|F(0)| = 0.5/9.25 ≈ 0.054', '能量集中在 ±ω_0 附近'], ['t', 't', 'ts', 'ts'], 'start', 30);
})();

/* hands-on 8-3: f(t) and f(2t − 3) */
(function(){
  var p = new Plot('shiftF', {x:40, y:25, w:330, h:140}, [-2, 3.5], [-0.2, 1.35]);
  p.axes({xt:[-1, 1, 1.5, 2], yt:[1], xl:'t', grid:false, xf:function(v){ return v === -1 ? '−1' : String(v); }});
  p.poly([[-2, 0], [-1, 0], [-1, 1], [1, 1], [1, 0], [3.5, 0]], 'cvthin');
  p.poly([[0.9, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3.5, 0]], 'cv');
  p.text(-0.95, 1.12, 'f(t)', 'ts'); p.text(2.1, 1.12, 'f(2t − 3)', 'tval');
  rows(new Sch('shiftF'), 410, 50, ['宽度 2 → 1，中心 0 → 1.5', '|F(0)|：2 → 1', '第一个零点：π → 2π', '相位因子 e^{−1.5jω}'], ['ts', 'tval', 'tval', 'tval'], 'start', 30);
})();

/* convolution: flip, shift, multiply, integrate */
(function(){
  var preset = 0, btns = document.querySelectorAll('#convBtns button');
  var P = [
    {f1:function(t){ return t >= 0 ? exp(-t) : 0; }, f2:function(t){ return t >= 0 ? exp(-2 * t) : 0; }, res:function(t){ return t > 0 ? exp(-t) - exp(-2 * t) : 0; }, yr:[0, 0.3], yt:[0.1, 0.2], n1:'e^{−τ}', n2:'e^{−2(t − τ)}'},
    {f1:function(t){ return t >= 0 && t <= 1 ? 1 : 0; }, f2:function(t){ return t >= 0 && t <= 1 ? 1 : 0; }, res:function(t){ return t <= 0 || t >= 2 ? 0 : (t <= 1 ? t : 2 - t); }, yr:[0, 1.2], yt:[0.5, 1], n1:'f_1(τ)', n2:'f_2(t − τ)'}
  ];
  function curve(p, f, a, b, cls){ var pts = []; for (var i = 0; i <= 300; i++){ var x = a + (b - a) * i / 300; pts.push([x, f(x)]); } p.poly(pts, cls); }
  var run = bindSliders(['cvT'], {cvT:function(v){ return 't=' + v.toFixed(1); }}, function(v){
    var t = v.cvT, c = P[preset], svg = clr('convF');
    var p = new Plot(svg, {x:40, y:30, w:270, h:160}, [-2, 4], [0, 1.2]);
    var prod = [[-2, 0]]; for (var i = 0; i <= 300; i++){ var x = -2 + 6 * i / 300; prod.push([x, c.f1(x) * c.f2(t - x)]); } prod.push([4, 0]);
    p.region(prod, 'zone');
    p.axes({xt:[1, 2, 3], yt:[1], xl:'τ', grid:false});
    curve(p, c.f1, -2, 4, 'cv'); curve(p, function(x){ return c.f2(t - x); }, -2, 4, 'cv3');
    p.text(2.3, 1.05, c.n1, 'tval'); p.text(-1.9, 1.05, c.n2, 'tred');
    var q = new Plot(svg, {x:380, y:30, w:220, h:160}, [-1, 4], c.yr);
    q.axes({xt:[1, 2, 3], yt:c.yt, xl:'t', grid:false});
    q.fn(c.res, 'cv2', -1, 4, 300);
    var val = c.res(t); mk('circle', {cx:q.X(t), cy:q.Y(val), r:5, class:'dot'}, q.d);
    q.text(2.2, c.yr[1] * 0.9, 'f_1 * f_2', 'tblue');
    var lo = Math.max(0, preset ? t - 1 : -Infinity), hi = Math.min(preset ? 1 : Infinity, t);
    var iv = t < 0 || (preset && t > 2) ? '空集' : '[' + nf(Math.max(lo, 0), 1) + ',\\ ' + nf(hi, 1) + ']';
    setTex(document.getElementById('convOut'), '重叠区间 \\(\\tau\\in' + (iv === '空集' ? '\\varnothing' : iv) + '\\)　面积 \\((f_1*f_2)(' + t.toFixed(1) + ')=' + val.toFixed(3) + '\\)');
  });
  btns.forEach(function(b, i){ b.onclick = function(){ preset = i; btns.forEach(function(x, j){ x.classList.toggle('on', i === j); }); run(); }; });
})();

/* hands-on 8-4: triangle */
(function(){
  var p = new Plot('triF', {x:40, y:20, w:330, h:140}, [-0.5, 2.6], [0, 1.25]);
  p.axes({xt:[1, 2], yt:[1], xl:'t', grid:false});
  p.poly([[-0.5, 0], [0, 0], [1, 1], [2, 0], [2.6, 0]], 'cv2'); p.dot(1, 1);
  p.text(0.2, 0.68, 't', 'tblue'); p.text(1.65, 0.68, '2 − t', 'tblue');
  rows(new Sch('triF'), 410, 50, ['0 ≤ t ≤ 1：f*g = t', '1 < t ≤ 2：f*g = 2 − t', '其他：0', '面积 = 1 = 1 × 1'], ['tval', 'tval', 'ts', 'ts'], 'start', 28);
})();

initPage(8);
})();
