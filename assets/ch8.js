/* 第 8 章 傅里叶变换：全部配图与演示 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin, exp = Math.exp;
function clr(id){ var s = document.getElementById(id); s.innerHTML = ''; s.__mk = null; return s; }
function sinc2(a){ return function(w){ return Math.abs(w) < 1e-9 ? 2 * a : 2 * sin(a * w) / w; }; }

/* rectangular pulse and its spectrum */
function rectFig(svg, a){
  var p = new Plot(svg, {x:40, y:30, w:220, h:140}, [-2.5, 2.5], [-0.3, 1.4]);
  p.axes({xt:[-a, a], yt:[1], xl:'t', yl:'f(t)', grid:false, xf:function(v){ return (v < 0 ? '−' : '') + Math.abs(v); }});
  p.poly([[-2.5, 0], [-a, 0], [-a, 1], [a, 1], [a, 0], [2.5, 0]], 'cv');
  var q = new Plot(svg, {x:350, y:30, w:250, h:140}, [-10, 10], [-1.2, 4.3]);
  q.hline(0, 'cvthin'); q.axes({xt:[-PI / a, PI / a], yt:[2 * a], xl:'ω', yl:'F(ω)', grid:false, xAtBottom:true, xf:function(v){ return (v < 0 ? '−' : '') + (Math.abs(v)).toFixed(2); }, yf:function(v){ return String(+v.toFixed(2)); }});
  q.fn(sinc2(a), 'cv2', -10, 10, 500);
  return [p, q];
}
(function(){
  var r = rectFig('rectF', 1);
  r[1].text(0.4, 2.15, 'F(0) = 2a = 2', 'tval'); r[1].text(PI + 0.3, 0.5, 'π/a', 'ts');
  rows(new Sch('rectF'), 40, 225, ['F(ω) = 2 sin aω/ω，a = 1'], 'tval');
})();
(function(){
  bindSliders(['dA'], {dA:function(v){ return v.toFixed(2); }}, function(v){
    var svg = clr('rectDemo'); rectFig(svg, v.dA);
    setTex(document.getElementById('rectOut'), '脉冲宽 \\(2a=' + (2 * v.dA).toFixed(2) + '\\)，\\(F(0)=' + (2 * v.dA).toFixed(2) + '\\)，第一个零点 \\(\\omega=\\pi/a=' + (PI / v.dA).toFixed(2) + '\\)。脉冲越窄，主瓣越宽：时域与频域的宽度成反比。');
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

/* example 8-4 (2): damped cosine */
(function(){
  var b = 0.5, w0 = 3;
  var p = new Plot('ex84F', {x:50, y:25, w:300, h:150}, [-7, 7], [0, 1.15]);
  p.axes({xt:[-3, 3], yt:[1], xl:'ω', yl:'|F(ω)|', grid:false, yAtLeft:true, xf:function(v){ return v < 0 ? '−3' : '3'; }});
  p.fn(function(w){ var nr = b, ni = w, dr = b * b - w * w + w0 * w0, di = 2 * b * w; return Math.hypot(nr, ni) / Math.hypot(dr, di); }, 'cv', -7, 7, 600);
  p.text(3.3, 1.02, '|F(3)| ≈ 1.01', 'tval');
  rows(new Sch('ex84F'), 400, 50, ['β = 0.5，ω_0 = 3', 'F = (β + jω)/((β + jω)^{2} + ω_0^{2})', '|F(0)| = 0.5/9.25 ≈ 0.054', '能量集中在 ±ω_0 附近'], ['t', 't', 'ts', 'ts'], 'start', 30);
})();

/* convolution picture */
(function(){
  var a = 1, b = 2, T = 1;
  var p = new Plot('convF', {x:40, y:30, w:260, h:160}, [-1, 3], [0, 1.15]);
  p.axes({xt:[1, 2], yt:[1], xl:'τ', yl:'', grid:false, xf:function(v){ return v === 1 ? 't = 1' : '2'; }});
  var pts = [[0, 0]]; for (var i = 0; i <= 40; i++){ var tau = T * i / 40; pts.push([tau, exp(-a * tau) * exp(-b * (T - tau))]); } pts.push([T, 0]);
  mk('polygon', {points:pts.map(function(q){ return p.X(q[0]).toFixed(1) + ',' + p.Y(q[1]).toFixed(1); }).join(' '), class:'zone'}, p.g);
  p.fn(function(t){ return exp(-a * t); }, 'cv', 0, 3); p.poly([[-1, 0], [0, 0]], 'cv');
  p.fn(function(t){ return exp(-b * (T - t)); }, 'cv3', -1, T); p.poly([[T, 1], [T, 0]], 'cv3');
  p.text(1.6, 0.32, 'f(τ) = e^{−τ}', 'tval'); p.text(-0.95, 0.72, 'g(t − τ)', 'tred');
  var q = new Plot('convF', {x:370, y:30, w:230, h:160}, [0, 5], [0, 0.3]);
  q.axes({xt:[1, 2, 3, 4], yt:[0.1, 0.2], xl:'t', yl:'', grid:false});
  q.fn(function(t){ return exp(-a * t) - exp(-b * t); }, 'cv2'); q.dot(1, exp(-1) - exp(-2));
  q.text(1.2, 0.262, '(f*g)(1) = 0.233', 'tblue'); q.text(2.6, 0.13, 'e^{−t} − e^{−2t}', 'tblue');
})();

initPage(8);
})();
