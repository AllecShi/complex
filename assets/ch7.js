/* 第 7 章 平面场：全部配图 */
(function(){
var PI = Math.PI, cos = Math.cos, sin = Math.sin;
function clip(p, id){ var cp = mk('clipPath', {id:id}, p.svg); mk('rect', {x:p.b.x, y:p.b.y, width:p.b.w, height:p.b.h}, cp); var g = mk('g', {'clip-path':'url(#' + id + ')'}, p.svg); p.svg.insertBefore(g, p.g); return g; }

/* ---------- corner flow z^2 ---------- */
(function(){
  var p = CP('cornerF', 40, 15, 75, [-0.2, 3], [-0.2, 3]).plane();
  var g = clip(p, 'cornerClip');
  [0.5, 1, 2].forEach(function(c){ p.curve(function(t){ return t; }, function(t){ return c / t; }, c / 3, 3, 'cv', [], 200, g); });
  [-4, -1, 1, 4].forEach(function(c){
    if (c > 0) p.curve(function(t){ return Math.sqrt(c + t * t); }, function(t){ return t; }, 0, 3, 'cvdash', [], 120, g);
    else p.curve(function(t){ return t; }, function(t){ return Math.sqrt(t * t - c); }, 0, 3, 'cvdash', [], 120, g); });
  /* direction heads on the streamline xy = 1 */
  p.head(0.6, 1 / 0.6, 1.2, -2 / 0.6); p.head(2.2, 1 / 2.2, 4.4, -2 / 2.2);
  p.arrow(1, 1, 1 + 0.35, 1 - 0.35, 'red'); mk('circle', {cx:p.X(1), cy:p.Y(1), r:3.5, class:'node'}, p.d);
  p.seg(1, 1, 1.45, 2.1, 'cvthin'); p.lab(1.45, 2.1, 'z = 1 + i', 4, -4, 't'); p.lab(2.6, 1 / 2.6, 'xy = 1', 0, -8, 'tval', 'middle');
  p.rows(330, 50, ['f = z^{2}，f′ = 2z', '速度 v = 2x − 2iy', 'z = 1 + i：v = 2 − 2i（红）', '速率 |f′| = 2√2 ≈ 2.83', '驻点 z = 0'], ['t', 't', 'tred', 'tval', 'ts'], 'start', 32);
})();

/* ---------- flow past a cylinder ---------- */
(function(){
  var p = CP('cylF', 30, 15, 46, [-3.2, 3.2], [-2.5, 2.5]).plane({O:false});
  var g = clip(p, 'cylClip');
  [0.3, 0.7, 1.2, 1.8].forEach(function(c){ [1, -1].forEach(function(sg){
    /* ψ = y(1 − 1/r^2) = c: for each y with |y| > c, r^2 = y/(y − c), x = ±√(r^2 − y^2) */
    var pts = [], y, k;
    for (k = 0; k <= 160; k++){ y = sg * (c + 0.0005 + (2.6 - c) * Math.pow(k / 160, 2)); var r2 = y / (y - sg * c), x2 = r2 - y * y; if (x2 >= 0 && x2 < 12) pts.push([Math.sqrt(x2), y]); }
    var right = pts.slice().reverse(), left = pts.map(function(q){ return [-q[0], q[1]]; });
    var all = left.concat(right.reverse().map(function(q){ return q; }));
    all.sort(function(a, b){ return a[0] - b[0]; });
    mk('polyline', {points:all.map(function(q){ return p.X(q[0]).toFixed(1) + ',' + p.Y(q[1]).toFixed(1); }).join(' '), class:'cv'}, g);
  }); });
  p.seg(-3.2, 0, -1, 0, 'cv'); p.seg(1, 0, 3.2, 0, 'cv');
  p.disc(0, 0, 1, 'zone-blue'); p.circle(0, 0, 1, 'cv2');
  p.head(-2.5, 0, 1, 0); p.head(2.5, 0, 1, 0);
  [[-1, 0, '−1', 7, -6, 'start'], [1, 0, '1', -7, -6, 'end']].forEach(function(t){ mk('circle', {cx:p.X(t[0]), cy:p.Y(t[1]), r:4.5, class:'dot'}, p.d); p.lab(t[0], t[1], t[2], t[3], t[4], 'tred', t[5]); });
  p.arrow(0, 1, 0.6, 1, 'red');
  p.rows(362, 50, ['ψ = y − y/(x^{2} + y^{2})', 'ψ = 0：实轴与单位圆', 'f′ = 1 − 1/z^{2}，驻点 ±1（红点）', 'z = i：f′ = 2，速度 2（红箭头）', '远处速度 → 1'], ['t', 'tblue', 't', 'tred', 'ts'], 'start', 32);
})();

/* ---------- source and vortex ---------- */
(function(){
  var p = CP('srcF', 30, 15, 50, [-2.4, 2.4], [-2.2, 2.2]).plane({xl:'', yl:'', O:false});
  for (var k = 0; k < 8; k++){ var a = k * PI / 4; p.seg(0.15 * cos(a), 0.15 * sin(a), 2.1 * cos(a), 2.1 * sin(a), 'cv', 0.65); }
  [1, 2].forEach(function(r){ p.circle(0, 0, r, 'cvdash'); });
  p.lab(2 * cos(PI / 8), 2 * sin(PI / 8), 'r = 2：|v| = 0.5', 6, -2, 'tval');
})();
(function(){
  var p = CP('vortF', 30, 15, 50, [-2.4, 2.4], [-2.2, 2.2]).plane({xl:'', yl:'', O:false});
  [0.7, 1.4, 2].forEach(function(r){ p.circle(0, 0, r, 'cv', [90, 270], true); });
  for (var k = 0; k < 8; k++){ var a = k * PI / 4 + PI / 8; p.seg(0, 0, 2.2 * cos(a), 2.2 * sin(a), 'cvdash'); }
  p.lab(1.3, 1.95, '|v| = 1/r', 0, 0, 'tval');
})();

initPage(7);
})();
