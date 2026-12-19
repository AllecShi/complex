/* 复变函数与积分变换讲义 — shared runtime: nav, KaTeX, slide lightbox, widgets, SVG drawing + plot helpers.
   Plain script (no modules, no fetch) so pages work when opened from file://  */

/* ===== Chapter registry: add new chapters here ===== */
var CHAPTERS = [
  {n:1, file:'ch1.html', title:'复数与复变函数', slides:83, desc:'复数的代数、三角、指数表示，辐角主值，乘幂与开方，用复数表示曲线和区域，复变函数与映射、极限'},
  {n:2, file:'ch2.html', title:'解析函数', slides:58, desc:'可导与解析，柯西-黎曼方程，调和函数与由实部求解析函数，指数、对数、幂函数与三角函数'},
  {n:3, file:'ch3.html', title:'复变函数的积分', slides:68, desc:'参数化计算复积分，长大不等式，柯西积分定理与复合闭路定理，柯西积分公式，高阶导数公式'},
  {n:4, file:'ch4.html', title:'解析函数的级数表示', slides:93, desc:'复数项级数与幂级数，收敛半径，泰勒展开，洛朗展开（按圆环选写法）'},
  {n:5, file:'ch5.html', title:'留数及其应用', slides:101, desc:'孤立奇点分类，留数计算公式，留数定理，三类实积分，对数留数与儒歇定理'},
  {n:6, file:'ch6.html', title:'共形映射', slides:96, desc:'导数的几何意义，分式线性映射的三大性质，两个典型区域间的映射，幂函数与指数函数映射'},
  {n:7, file:'ch7.html', title:'解析函数在平面场的应用', slides:0, desc:'复势，等势线与流线，由复势求速度场、静电场'},
  {n:8, file:'ch8.html', title:'傅里叶变换', slides:42, desc:'从傅里叶级数推出傅里叶变换，δ 函数，常用变换对，位移、微分、卷积等性质'},
  {n:9, file:'ch9.html', title:'拉普拉斯变换', slides:74, desc:'拉氏变换的定义与常用变换对，微分、位移、延迟、卷积性质，逆变换，解微分方程'},
  {n:10, label:'复习', file:'review.html', title:'题型速查与易错点', slides:81, desc:'按题型查方法，考前过一遍的易错点清单，课件中的复习课与两套模拟试题'}
];

var SVGNS = 'http://www.w3.org/2000/svg';
/* numeric versions of main figures, drawn while the matching derivation is open: NUMFIG[id] = function(svgId){...} */
var NUMFIG = {};
function mk(tag, attrs, parent){
  var e = document.createElementNS(SVGNS, tag);
  for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
/* text with simple sub/superscripts: "V_{CC}", "R_b", "x^{2}" */
function rtext(parent, x, y, str, cls, anchor){
  var t = mk('text', {x:x, y:y, class:cls||'t', 'text-anchor':anchor||'start'}, parent);
  str = String(str).replace(/′/g, '^{′}');   /* prime drawn as a raised small glyph, as TeX does */
  var re = /_\{([^}]*)\}|_([A-Za-z0-9'+−])|\^\{([^}]*)\}|\^([A-Za-z0-9])|([^_^]+)/g, m, off = 0, st = {num:false, unit:false};
  while ((m = re.exec(String(str))) !== null){
    var sub = m[1] !== undefined ? m[1] : m[2];
    var sup = m[3] !== undefined ? m[3] : m[4];
    if (sub !== undefined){ var s = mk('tspan', {dy: 4 - off, 'font-size':'0.74em'}, t); mathRun(s, sub, st, true); off = 4; }
    else if (sup !== undefined){ var s2 = mk('tspan', {dy: -6 - off, 'font-size':'0.74em'}, t); mathRun(s2, sup, st, false); off = -6; }
    else { var n = mk('tspan', {dy: -off}, t); mathRun(n, m[5], st, false); off = 0; }
  }
  return t;
}
/* typeset a label the way TeX would, with KaTeX's own fonts: variables in math italic (KaTeX_Math),
   numbers, operators, units and sin/cos/ln upright (KaTeX_Main); Chinese stays in the body font.
   st carries context across sub/superscripts: a word after "number + space" is a unit ("2.5×10^{−5} T") */
var MFN = /^(arccot|arctan|arcsin|arccos|Arcsin|Arccos|Arsinh|sinh|cosh|tanh|sin|cos|tan|cot|ln|Ln|lg|exp|max|min|lim|Res|Re|Im|Arg|arg|sgn)/;
/* a word right after "number + space" is a unit only if it is one of these (i, j, s, t stay variables) */
var UNITW = /^(cm|mm|km|ms|mV|mA|Hz|kHz|rad|kg|Ω)$/;
/* after "/" only unambiguous units count as units; a single letter (x/m, q/T, k/m) stays a variable unless written `m` */
var MUNIT = /^(cm|mm|km|nm|μm|ms|mA|mT|mV|Hz|kHz|MHz|rad|kg|Wb|Gs)$/;
function mathRun(parent, str, st, isSub){
  var re = /`([^`]*)`|([⺀-鿿＀-￯　-〿]+)|([A-Za-zα-ωΑ-Ωϕϑ][A-Za-zα-ωΑ-Ωϕϑ̄]*)|([0-9]+(?:\.[0-9]+)?)|(\s+)|([\s\S])/g, m, segs = [];
  function push(txt, c){ var l = segs[segs.length - 1]; if (l && l.c === c) l.t += txt; else segs.push({t:txt, c:c}); }
  while ((m = re.exec(str)) !== null){
    if (m[1] !== undefined){ push(m[1], 'mn'); st.unit = true; st.num = st.slash = st.cjk = false; continue; }   // `A/m`: written upright on purpose
    m = [m[0], m[2], m[3], m[4], m[5], m[6]];
    var cjk = st.cjk; st.cjk = false;
    if (m[1]){ push(m[1], ''); st.num = st.unit = st.slash = false; st.cjk = true; }
    else if (m[3]){ push(m[3], 'mn'); st.num = true; st.unit = st.sp = st.slash = false; }
    else if (m[4]){ push(m[4], ''); if (st.num) st.sp = true; st.unit = st.slash = false; }
    else if (m[5]){ var ch = m[5];
      push(ch, 'mn');
      st.slash = ch === '/';
      if (ch === '/' && cjk) st.unit = true;   // 匝/m
      if (!(ch === '/' && st.unit)){ st.unit = false; if (!/[×.·−\-°′']/.test(ch)) st.num = false; }   // "×10^{…}" keeps the number going; "A/m" keeps the unit going
      st.sp = false; continue; }
    else { var w = m[2], sl = st.slash; st.slash = false;
      if (/^Id[lS]$/.test(w)){ push('I', 'mi'); push('d', 'mn'); push(w[2], 'mi'); st.num = false; continue; }      // current element I dl
      if ((((st.num && st.sp) || st.unit) && UNITW.test(w)) || (sl && MUNIT.test(w))){ push(w, 'mn'); st.unit = true; st.num = false; st.sp = false; continue; }   // unit after "number " or in "x/cm"
      if (st.num && w === 'π'){ push(w, 'mi'); continue; }                                                           // "100π rad/s"
      st.num = false;
      var f = w.match(MFN);
      if (f){ push(f[1], 'mn'); w = w.slice(f[1].length); }
      else if (isSub && w.length > 1 && /^[A-Za-z]+$/.test(w) && !/^[xyzt]+$/.test(w)){ push(w, 'mn'); continue; }                             // R_{max}, V_{CC}: word subscripts upright
      else if (w.length > 1 && w[0] === 'd' && /^d[A-Za-zΑ-Ωα-ω]$/.test(w)){ push('d', 'mn'); w = w.slice(1); }        // dl, dB, dΦ: upright d
      for (var i = 0; i < w.length; i++){ var c = w[i]; push(c, /[Α-Ω]/.test(c) ? 'mn' : 'mi'); }
    }
  }
  segs.forEach(function(sg){ if (!sg.c){ parent.appendChild(document.createTextNode(sg.t)); return; } var e = mk('tspan', {class:sg.c}, parent); e.textContent = sg.t; });
}
function addMarkers(svg){
  if (svg.__mk) return svg.__mk;
  var id = svg.id || ('s' + Math.random().toString(36).slice(2, 8));
  svg.id = id;
  var defs = mk('defs', {}, svg), names = {};
  ['ink', 'red', 'blue', 'acc', 'amber', 'green', 'violet'].forEach(function(c){
    /* slim notched head; the line ends inside the head so its square end never shows at the tip */
    var m = mk('marker', {id: id + '-' + c, viewBox:'0 0 12 8', refX:8, refY:4, markerWidth:7, markerHeight:4.67, orient:'auto-start-reverse'}, defs);
    mk('path', {d:'M0,0.4 L12,4 L0,7.6 L3,4 z', class:'mk-' + c}, m);
    names[c] = 'url(#' + id + '-' + c + ')';
  });
  svg.__mk = names;
  return names;
}

/* ===== Schematic drawing ===== */
function Sch(svgOrId){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.g = mk('g', {}, this.svg);
}
Sch.prototype = {
  line: function(x1, y1, x2, y2, cls){ return mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:cls||'w'}, this.g); },
  wire: function(){ var a = arguments, pts = []; for (var i = 0; i < a.length; i += 2) pts.push(a[i] + ',' + a[i+1]);
    return mk('polyline', {points:pts.join(' '), class:'w'}, this.g); },
  hl: function(pts, cls){ return mk('polyline', {points:pts.map(function(p){return p.join(',');}).join(' '), class:cls||'path-hl'}, this.g); },
  text: function(x, y, s, cls, anchor){ return rtext(this.g, x, y, s, cls, anchor); },
  node: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.2, class:'node'}, this.g); },
  term: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.8, class:'term'}, this.g); },
  pm: function(x, y, s){ var t = mk('text', {x:x, y:y + 5, class:'pm', 'text-anchor':'middle'}, this.g); t.textContent = s === '-' ? '−' : s; return t; },
  gnd: function(x, y){ this.line(x, y, x, y + 8); this.line(x - 11, y + 8, x + 11, y + 8); this.line(x - 7, y + 12, x + 7, y + 12); this.line(x - 3, y + 16, x + 3, y + 16); },
  arrow: function(x1, y1, x2, y2, lab, color, lx, ly){
    color = color || 'red';
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'arr-' + color, 'marker-end':this.mk[color === 'acc' ? 'acc' : color]}, this.g);
    if (lab) rtext(this.g, lx !== undefined ? lx : (x1 + x2) / 2 + 6, ly !== undefined ? ly : (y1 + y2) / 2 - 6, lab, 't' + (color === 'acc' ? 'val' : color));
  },
  box: function(x, y, w, h){ return mk('rect', {x:x, y:y, width:w, height:h, class:'box-dash', rx:4}, this.g); },
  /* arc with arrow head: centre, radius, start/end angle in degrees (math convention, counter-clockwise positive) */
  arc: function(cx, cy, r, a0, a1, color, head){
    var p = function(a){ return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; };
    var s = p(a0), e = p(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return mk('path', {d:'M' + s[0].toFixed(1) + ',' + s[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ' ' + sweep + ' ' + e[0].toFixed(1) + ',' + e[1].toFixed(1),
      class:color ? 'arr-' + color : 'w', 'marker-end':head === false ? null : this.mk[color || 'ink']}, this.g);
  },
  /* angle mark between two directions (degrees), label at the bisector */
  angle: function(cx, cy, r, a0, a1, lab, cls){
    var p = function(a){ return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; };
    var s = p(a0), e = p(a1);
    mk('path', {d:'M' + s[0].toFixed(1) + ',' + s[1].toFixed(1) + ' A' + r + ',' + r + ' 0 0 ' + (a1 > a0 ? 0 : 1) + ' ' + e[0].toFixed(1) + ',' + e[1].toFixed(1), class:'ang'}, this.g);
    if (lab){ var m = (a0 + a1) / 2 * Math.PI / 180, R = r + 11; rtext(this.g, cx + R * Math.cos(m), cy - R * Math.sin(m) + 5, lab, cls || 'ts', 'middle'); }
  },
  /* dimension line with end ticks; label offset (dx,dy) from the middle */
  dim: function(x1, y1, x2, y2, lab, dx, dy, anchor){
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'dim', 'marker-start':this.mk.ink, 'marker-end':this.mk.ink}, this.g);
    if (lab) rtext(this.g, (x1 + x2) / 2 + (dx || 0), (y1 + y2) / 2 + (dy === undefined ? -6 : dy), lab, 'ts', anchor || 'middle');
  },
  /* filled polygon / circle helpers */
  poly: function(pts, cls){ return mk('polygon', {points:pts.map(function(p){ return p.join(','); }).join(' '), class:cls || 'body'}, this.g); },
  circ: function(x, y, r, cls){ return mk('circle', {cx:x, cy:y, r:r, class:cls || 'body'}, this.g); },
  path: function(d, cls, mkEnd){ return mk('path', {d:d, class:cls || 'w', 'marker-end':mkEnd ? this.mk[mkEnd] : null}, this.g); },
  /* small dot (particle / point) */
  pt: function(x, y, lab, dx, dy, cls){ mk('circle', {cx:x, cy:y, r:3.4, class:'node'}, this.g); if (lab) rtext(this.g, x + (dx === undefined ? 7 : dx), y + (dy === undefined ? -6 : dy), lab, cls || 't', (dx || 7) < 0 ? 'end' : 'start'); }
};

/* ===== small utilities ===== */
/* fixed decimals with a real minus sign */
function nf(v, d){ d = d === undefined ? 2 : d; var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
/* scientific notation for figure labels: 1.21e-5 -> "1.21×10^{−5}" (rtext turns ^{} into a superscript) */
function sci(v, d){
  if (!v) return '0'; d = d === undefined ? 2 : d;
  var neg = v < 0; v = Math.abs(v);
  var e = Math.floor(Math.log10(v) + 1e-12), m = v / Math.pow(10, e), ms = m.toFixed(d);
  if (+ms >= 10){ e++; ms = (m / 10).toFixed(d); }
  return (neg ? '−' : '') + (e === 0 ? ms : ms + '×10^{' + (e < 0 ? '−' + (-e) : e) + '}');
}
/* several lines of text */
function rows(s, x, y, arr, cls, an, dy){ arr.forEach(function(t, i){ if (t) s.text(x, y + i * (dy || 21), t, (typeof cls === 'object' ? cls[i] : cls) || 'ts', an); }); }
/* vector with its own label: colours ink / red / blue / amber / violet / green / acc */
Sch.prototype.vec = function(x1, y1, x2, y2, c, lab, lx, ly, an){
  this.arrow(x1, y1, x2, y2, '', c);
  if (lab) this.text(lx === undefined ? x2 + 6 : lx, ly === undefined ? y2 + 5 : ly, lab, c === 'acc' ? 'tval' : 't' + c, an);
};
/* ===== Plot helper ===== */
function Plot(svgOrId, box, xr, yr){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.b = box; this.xr = xr; this.yr = yr;
  this.bg = mk('g', {}, this.svg);
  this.g = mk('g', {}, this.svg);
  this.d = mk('g', {}, this.svg);
}
Plot.prototype = {
  X: function(v){ var b = this.b; return b.x + (v - this.xr[0]) / (this.xr[1] - this.xr[0]) * b.w; },
  Y: function(v){ var b = this.b; return b.y + b.h - (v - this.yr[0]) / (this.yr[1] - this.yr[0]) * b.h; },
  axes: function(o){
    o = o || {}; var b = this.b, self = this, g = this.g;
    var ax = (this.yr[0] <= 0 && this.yr[1] >= 0 && !o.xAtBottom) ? this.Y(0) : b.y + b.h;
    var ay = (this.xr[0] <= 0 && this.xr[1] >= 0 && !o.yAtLeft) ? this.X(0) : b.x;
    (o.xt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:self.X(v), y1:b.y, x2:self.X(v), y2:b.y + b.h, class:'grid'}, g);
      /* o.xtShift: label just right of its tick, for plots whose vertical segments sit exactly on the ticks */
      var sh = o.xtShift; rtext(g, self.X(v) + (sh ? 4 : 0), ax + 16, o.xf ? o.xf(v) : String(v).replace('-', '−'), 'ts', sh ? 'start' : 'middle'); });
    (o.yt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:b.x, y1:self.Y(v), x2:b.x + b.w, y2:self.Y(v), class:'grid'}, g);
      /* y axis through the middle: labels go to the left edge of the plot, clear of the curves */
      rtext(g, (ay > b.x + 1 ? b.x : ay) - 6, self.Y(v) + 4, o.yf ? o.yf(v) : String(v).replace('-', '−'), 'ts', 'end'); });
    mk('line', {x1:b.x - 4, y1:ax, x2:b.x + b.w + 10, y2:ax, class:'axis', 'marker-end':this.mk.ink}, g);
    mk('line', {x1:ay, y1:b.y + b.h + 4, x2:ay, y2:b.y - 10, class:'axis', 'marker-end':this.mk.ink}, g);
    if (o.xl) rtext(g, b.x + b.w + 16, ax - 4, o.xl, 't');
    if (o.yl) rtext(g, ay + 8, b.y - 2, o.yl, 't');
    return this;
  },
  /* sample f over [a,b]; values outside y-range break the path */
  fn: function(f, cls, a, bnd, n, layer){
    a = a === undefined ? this.xr[0] : a; bnd = bnd === undefined ? this.xr[1] : bnd; n = n || 400;
    var d = '', pen = false, lo = this.yr[0] - (this.yr[1] - this.yr[0]) * 0.02, hi = this.yr[1] + (this.yr[1] - this.yr[0]) * 0.02;
    for (var i = 0; i <= n; i++){ var x = a + (bnd - a) * i / n, y = f(x);
      if (!isFinite(y) || y < lo || y > hi){ pen = false; continue; }
      d += (pen ? 'L' : 'M') + this.X(x).toFixed(1) + ',' + this.Y(y).toFixed(1); pen = true; }
    return mk('path', {d:d, class:cls || 'cv'}, layer || this.g);
  },
  poly: function(pts, cls, layer){ var self = this;
    return mk('polyline', {points:pts.map(function(p){ return self.X(p[0]).toFixed(1) + ',' + self.Y(p[1]).toFixed(1); }).join(' '), class:cls || 'cv'}, layer || this.g); },
  text: function(x, y, s, cls, anchor, layer){ return rtext(layer || this.g, this.X(x), this.Y(y), s, cls || 'ts', anchor); },
  dot: function(x, y, layer){ return mk('circle', {cx:this.X(x), cy:this.Y(y), r:6, class:'dot'}, layer || this.d); },
  rect: function(x1, y1, x2, y2, cls, layer){ return mk('rect', {x:this.X(Math.min(x1, x2)), y:this.Y(Math.max(y1, y2)), width:Math.abs(this.X(x2) - this.X(x1)), height:Math.abs(this.Y(y2) - this.Y(y1)), class:cls || 'zone'}, layer || this.g); },
  vline: function(x, cls, layer){ return mk('line', {x1:this.X(x), y1:this.b.y, x2:this.X(x), y2:this.b.y + this.b.h, class:cls || 'cvdash'}, layer || this.g); },
  hline: function(y, cls, layer){ return mk('line', {x1:this.b.x, y1:this.Y(y), x2:this.b.x + this.b.w, y2:this.Y(y), class:cls || 'cvdash'}, layer || this.g); },
  clear: function(){ this.d.innerHTML = ''; return this.d; }
};

/* ===== complex plane: a Plot with equal scales on both axes ===== */
/* CP('svgId', left, top, unit(px per 1), [xmin,xmax], [ymin,ymax]) */
function CP(id, x, y, u, xr, yr){ return new Plot(id, {x:x, y:y, w:(xr[1] - xr[0]) * u, h:(yr[1] - yr[0]) * u}, xr, yr); }
/* marker colour that goes with a stroke class */
var CLSMK = {cv:'acc', cv2:'blue', cv3:'red', cv4:'amber', 'arr-acc':'acc', 'arr-red':'red', 'arr-blue':'blue', 'arr-amber':'amber', 'arr-violet':'violet', 'arr-green':'green', axis:'ink', w:'ink', cvthin:'ink'};
/* plane axes: labels Re/Im by default, ticks given as numbers, origin O */
Plot.prototype.plane = function(o){
  o = o || {};
  this.axes({xt:o.xt || [], yt:o.yt || [], xl:o.xl === undefined ? 'x' : o.xl, yl:o.yl === undefined ? 'y' : o.yl, grid:false, xf:o.xf, yf:o.yf});
  if (o.O !== false && this.xr[0] < 0 && this.yr[0] < 0){ var tl = o.O === 'tl', br = o.O === 'br', tr = o.O === 'tr';
    rtext(this.g, this.X(0) + (br || tr ? 5 : -5), this.Y(0) + (tl || tr ? -6 : 16), 'O', 'ts', br || tr ? 'start' : 'end'); }
  return this;
};
/* arrow head in the middle of a path: short tangent segment ending at (x,y) in direction (dx,dy) (data units) */
Plot.prototype.head = function(x, y, dx, dy, cls, layer){
  var X = this.X(x), Y = this.Y(y), L = Math.hypot(dx, -dy) || 1, ux = dx / L, uy = -dy / L;
  mk('line', {x1:(X - ux * 9).toFixed(1), y1:(Y - uy * 9).toFixed(1), x2:(X + ux * 3).toFixed(1), y2:(Y + uy * 3).toFixed(1), class:(cls || 'cv') + ' hd', 'marker-end':this.mk[CLSMK[cls || 'cv'] || 'ink']}, layer || this.g);
};
/* parametric curve z(t) = (fx(t), fy(t)); heads: list of t values where an arrow head is drawn */
Plot.prototype.curve = function(fx, fy, t0, t1, cls, heads, n, layer){
  n = n || 240; var d = '';
  for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n; d += (i ? 'L' : 'M') + this.X(fx(t)).toFixed(1) + ',' + this.Y(fy(t)).toFixed(1); }
  var p = mk('path', {d:d, class:cls || 'cv'}, layer || this.g), self = this, h = (t1 - t0) * 1e-3;
  (heads || []).forEach(function(t){ self.head(fx(t), fy(t), fx(t + h) - fx(t - h), fy(t + h) - fy(t - h), cls, layer); });
  return p;
};
/* circle |z - c| = r; heads: angles in degrees where a counter-clockwise (or o.cw) arrow head goes */
Plot.prototype.circle = function(cx, cy, r, cls, heads, cw, layer){
  var s = cw ? -1 : 1;
  var c = mk('circle', {cx:this.X(cx).toFixed(1), cy:this.Y(cy).toFixed(1), r:(r * this.b.w / (this.xr[1] - this.xr[0])).toFixed(1), class:cls || 'cv'}, layer || this.g), self = this;
  (heads || []).forEach(function(a){ var t = a * Math.PI / 180; self.head(cx + r * Math.cos(t), cy + r * Math.sin(t), -s * Math.sin(t), s * Math.cos(t), cls, layer); });
  return c;
};
/* straight segment, optional head at fraction f (default: none) */
Plot.prototype.seg = function(x1, y1, x2, y2, cls, f, layer){
  var l = mk('line', {x1:this.X(x1).toFixed(1), y1:this.Y(y1).toFixed(1), x2:this.X(x2).toFixed(1), y2:this.Y(y2).toFixed(1), class:cls || 'cv'}, layer || this.g);
  if (f !== undefined && f !== null) this.head(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, x2 - x1, y2 - y1, cls, layer);
  return l;
};
/* filled region (background layer): list of [x,y] points, or a function list via curve sampling */
Plot.prototype.region = function(pts, cls){ var self = this;
  return mk('polygon', {points:pts.map(function(p){ return self.X(p[0]).toFixed(1) + ',' + self.Y(p[1]).toFixed(1); }).join(' '), class:cls || 'zone'}, this.bg); };
Plot.prototype.disc = function(cx, cy, r, cls){
  return mk('circle', {cx:this.X(cx).toFixed(1), cy:this.Y(cy).toFixed(1), r:(r * this.b.w / (this.xr[1] - this.xr[0])).toFixed(1), class:cls || 'zone'}, this.bg); };
/* sample a closed boundary for region(): f(t) -> [x,y] */
function samp(f, t0, t1, n){ var a = []; n = n || 120; for (var i = 0; i <= n; i++) a.push(f(t0 + (t1 - t0) * i / n)); return a; }
/* singular point: red cross; label offset (dx,dy) in px */
Plot.prototype.pole = function(x, y, lab, dx, dy, cls, an){
  var X = this.X(x), Y = this.Y(y), k = 5;
  mk('line', {x1:X - k, y1:Y - k, x2:X + k, y2:Y + k, class:'pole'}, this.d); mk('line', {x1:X - k, y1:Y + k, x2:X + k, y2:Y - k, class:'pole'}, this.d);
  if (lab) rtext(this.d, X + (dx === undefined ? 8 : dx), Y + (dy === undefined ? -8 : dy), lab, cls || 'tred', an || ((dx || 8) < 0 ? 'end' : 'start'));
};
/* ordinary point: small dot */
Plot.prototype.pt = function(x, y, lab, dx, dy, cls, an){
  mk('circle', {cx:this.X(x), cy:this.Y(y), r:3.4, class:'node'}, this.d);
  if (lab) rtext(this.d, this.X(x) + (dx === undefined ? 7 : dx), this.Y(y) + (dy === undefined ? -7 : dy), lab, cls || 'ts', an || ((dx || 7) < 0 ? 'end' : 'start'));
};
/* label at data point with px offset */
Plot.prototype.lab = function(x, y, s, dx, dy, cls, an){ return rtext(this.d, this.X(x) + (dx || 0), this.Y(y) + (dy || 0), s, cls || 'ts', an || 'start'); };
/* arrow between two data points */
Plot.prototype.arrow = function(x1, y1, x2, y2, color){ return mk('line', {x1:this.X(x1), y1:this.Y(y1), x2:this.X(x2), y2:this.Y(y2), class:'arr-' + (color || 'ink'), 'marker-end':this.mk[color || 'ink']}, this.g); };
/* arc of angle in the plane, from angle a0 to a1 (deg) at radius r px around data point */
Plot.prototype.ang = function(x, y, rpx, a0, a1, lab, cls, rl){
  var X = this.X(x), Y = this.Y(y), p = function(a, r){ return [X + r * Math.cos(a * Math.PI / 180), Y - r * Math.sin(a * Math.PI / 180)]; }, s = p(a0, rpx), e = p(a1, rpx);
  mk('path', {d:'M' + s[0].toFixed(1) + ',' + s[1].toFixed(1) + ' A' + rpx + ',' + rpx + ' 0 ' + (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' ' + (a1 > a0 ? 0 : 1) + ' ' + e[0].toFixed(1) + ',' + e[1].toFixed(1), class:'ang'}, this.g);
  if (lab){ var m = p((a0 + a1) / 2, rpx + (rl || 12)); rtext(this.g, m[0], m[1] + 5, lab, cls || 'ts', 'middle'); }
};
/* a text block in px coordinates */
Plot.prototype.rows = function(x, y, arr, cls, an, dy){ var g = this.d; arr.forEach(function(t, i){ if (t) rtext(g, x, y + i * (dy || 21), t, (typeof cls === 'object' ? cls[i] : cls) || 'ts', an); }); };

/* ===== Slider binding: <input type=range id=..> + <output for=..> ===== */
/* text written by scripts that contains \( … \): typeset it like the rest of the page */
var TEXOPT = {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false};
function setTex(el, str){ el.textContent = str; if (window.renderMathInElement) renderMathInElement(el, TEXOPT); }
/* slider readouts: fmt[id](value) returns TeX (without delimiters) */
function bindSliders(ids, fmt, cb){
  function run(){ var v = {}; ids.forEach(function(id){ var el = document.getElementById(id); v[id] = parseFloat(el.value);
      var out = document.querySelector('output[for="' + id + '"]'); if (out) setTex(out, '\\(' + (fmt && fmt[id] ? fmt[id](v[id]) : el.value) + '\\)'); });
    cb(v); }
  ids.forEach(function(id){ document.getElementById(id).addEventListener('input', run); });
  run();
  return run;
}

/* ===== Page init: nav, toc, widgets, KaTeX ===== */
function chLab(c){ return c.label || ('第 ' + c.n + ' 章'); }
function initPage(chNum){
  // loose text / inline tags directly inside a figure panel -> one block, so the wide two-column grid keeps them together
  document.querySelectorAll('article .panel').forEach(function(p){
    var INL = /^(B|I|EM|STRONG|SPAN|A|SUB|SUP|CODE|BR)$/, run = [];
    function flush(){ if (!run.length) return; if (run.some(function(n){ return n.nodeType === 1 || n.textContent.trim(); })){
      var w = document.createElement('div'); w.className = 'ptext'; run[0].before(w); run.forEach(function(n){ w.appendChild(n); }); } run = []; }
    Array.prototype.slice.call(p.childNodes).forEach(function(n){ if (n.nodeType === 3 || (n.nodeType === 1 && INL.test(n.tagName))) run.push(n); else flush(); });
    flush();
  });
  var here = CHAPTERS.filter(function(c){ return c.n === chNum; })[0];
  var idx = CHAPTERS.indexOf(here), prev = idx > 0 ? CHAPTERS[idx - 1] : null, next = here && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
  // sidebar (desktop: fixed on the left, no top bar; phones: slides in from a slim top bar)
  try { var th = localStorage.getItem('complex-theme'); if (th) document.documentElement.setAttribute('data-theme', th); } catch(e){}
  var layout = document.querySelector('.layout');
  var side = document.querySelector('nav.toc');
  if (!side){ side = document.createElement('nav'); layout.insertBefore(side, layout.firstChild); }
  side.className = 'sidebar'; side.setAttribute('aria-label', '目录');
  var hs = document.querySelectorAll('article h2[id]');
  var html = '<div class="sb-book">复变函数与积分变换 · 图解自学讲义</div><a class="sb-title" href="index.html">复变函数讲义</a>' +
    '<a class="sb-home' + (chNum === 0 ? ' on' : '') + '" href="index.html">首页 · 学习路线</a><div class="sb-group-t">章节</div><ol>';
  CHAPTERS.forEach(function(c){
    var cur = c.n === chNum;
    html += '<li' + (cur ? ' class="cur"' : '') + '><a class="sb-ch" href="' + c.file + '"><span>' + chLab(c) + '　' + c.title + '</span></a>';
    if (cur){ html += '<div class="sb-secs">' + Array.prototype.map.call(hs, function(h){
        var n = h.querySelector('.n'), t = h.innerHTML.replace(/<span class="n">[^<]*<\/span>/, '').replace(/<a [^>]*class="src"[^>]*>[^<]*<\/a>/g, '').trim();
        return '<a href="#' + h.id + '">' + (n ? '<span class="sn">' + n.textContent + '</span>' : '') + '<span>' + t + '</span></a>'; }).join('') + '</div>'; }
    html += '</li>';
  });
  html += '</ol>';
  html += '<div class="sb-tools"><div>外观：<button type="button" id="themeBtn"></button></div>' +
    '<div class="sb-cols" id="sbCols" hidden>栏数：<button type="button" data-c="1">1</button><button type="button" data-c="2">2</button><button type="button" data-c="3">3</button>' +
    '<button type="button" class="lock" title="锁定栏数（缩放时也保持）" aria-pressed="false"></button></div></div>';
  side.innerHTML = html;
  var themeBtn = document.getElementById('themeBtn');
  function thGet(){ try { return localStorage.getItem('complex-theme'); } catch(e){ return null; } }
  function thLabel(){ var t = thGet(); themeBtn.textContent = t === 'dark' ? '深色' : t === 'light' ? '浅色' : '跟随系统'; }
  themeBtn.addEventListener('click', function(){
    var t = thGet(), nt = t === null ? 'light' : t === 'light' ? 'dark' : null;
    if (nt) document.documentElement.setAttribute('data-theme', nt); else document.documentElement.removeAttribute('data-theme');
    try { nt ? localStorage.setItem('complex-theme', nt) : localStorage.removeItem('complex-theme'); } catch(e){}
    thLabel(); });
  thLabel();
  var links = side.querySelectorAll('.sb-secs a');
  if (links.length){
    var io = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if (en.isIntersecting){
      links.forEach(function(a){ var on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('on', on);
        if (on && side.scrollHeight > side.clientHeight){ var r = a.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) a.scrollIntoView({block:'nearest'}); } }); } }); }, {rootMargin:'-10% 0px -80% 0px'});
    hs.forEach(function(h){ io.observe(h); });
  }
  // phone top bar
  var bar = document.createElement('div'); bar.className = 'topbar';
  bar.innerHTML = '<button type="button" class="menu" aria-expanded="false">目录</button><span>' + (here ? chLab(here) + '　' + here.title : '复变函数讲义') + '</span>';
  document.body.insertBefore(bar, document.body.firstChild);
  var mask = document.createElement('div'); mask.className = 'sb-mask'; document.body.appendChild(mask);
  var menu = bar.querySelector('.menu');
  function setOpen(v){ document.body.classList.toggle('sb-open', v); menu.setAttribute('aria-expanded', v ? 'true' : 'false'); }
  menu.addEventListener('click', function(){ setOpen(!document.body.classList.contains('sb-open')); });
  mask.addEventListener('click', function(){ setOpen(false); });
  side.addEventListener('click', function(e){ if (e.target.closest('a')) setOpen(false); });

  // prev / next at the bottom of the article
  var art = document.querySelector('article');
  if (art && here){
    var pn = document.createElement('nav'); pn.className = 'page-nav'; pn.setAttribute('aria-label', '上一章 / 下一章');
    pn.innerHTML = (prev ? '<a class="pv" href="' + prev.file + '"><small>上一章</small>第 ' + prev.n + ' 章　' + prev.title + '</a>' : '<a class="pv" href="index.html"><small>返回</small>首页 · 学习路线</a>') +
      (next ? '<a class="nx" href="' + next.file + '"><small>下一章</small>第 ' + next.n + ' 章　' + next.title + '</a>' : '<span></span>');
    art.appendChild(pn);
  }
  // very wide screens (or a page zoomed far out): each numbered section (h2) becomes a card and the
  // cards are laid out in 2-3 columns, every next card going into the currently shortest column.
  // Done before KaTeX so moving the sections touches a light DOM and forces no extra layout.
  document.body.dataset.cols = '1';
  if (art && chNum > 0) masonry(art);

  // slide refs: <a class="src" data-s="48">S48</a> (chapter = this page) or data-s="2:48"
  function slideUrl(spec){ var p = String(spec).split(':'); var ch = p.length > 1 ? p[0] : chNum, s = p.length > 1 ? p[1] : p[0]; return {ch:+ch, s:+s, url:'img/ch' + ch + '/s' + s + '.jpg'}; }
  var lb = null, cur = null;
  /* only the slides this page cites are published: prev/next step through them (a range S31–S33 counts every page in it) */
  var REFS = [], seen = {};
  function addRef(ch, s){ var k = ch + ':' + s; if (!seen[k]){ seen[k] = 1; REFS.push({ch:ch, s:s}); } }
  document.querySelectorAll('.src[data-s], figure.sl[data-s]').forEach(function(a){ var u = slideUrl(a.dataset.s); addRef(u.ch, u.s);
    var t = a.nextSibling, b = t && t.nextSibling;
    if (t && t.nodeType === 3 && t.nodeValue === '–' && b && b.nodeType === 1 && b.classList.contains('src')){ var v = slideUrl(b.dataset.s); if (v.ch === u.ch) for (var i = u.s + 1; i < v.s; i++) addRef(u.ch, i); } });
  REFS.sort(function(a, b){ return a.ch - b.ch || a.s - b.s; });
  function refIdx(){ for (var i = 0; i < REFS.length; i++) if (REFS[i].ch === cur.ch && REFS[i].s === cur.s) return i; return -1; }
  function openLB(spec){
    cur = slideUrl(spec);
    if (!lb){ lb = document.createElement('div'); lb.className = 'lightbox'; lb.hidden = true;
      lb.innerHTML = '<img alt="课件页"><div class="bar"><button type="button" data-d="-1">上一页</button><span class="lbn"></span><button type="button" data-d="1">下一页</button><button type="button" data-x="1">关闭 (Esc)</button></div>';
      document.body.appendChild(lb);
      lb.addEventListener('click', function(e){ var t = e.target;
        if (t.dataset.d){ var i = Math.min(REFS.length - 1, Math.max(0, refIdx() + (+t.dataset.d))); if (REFS[i]) openLB(REFS[i].ch + ':' + REFS[i].s); }
        else if (t.dataset.x || t === lb) lb.hidden = true; });
      document.addEventListener('keydown', function(e){ if (lb.hidden) return; if (e.key === 'Escape') lb.hidden = true;
        if (e.key === 'ArrowRight') lb.querySelector('[data-d="1"]').click(); if (e.key === 'ArrowLeft') lb.querySelector('[data-d="-1"]').click(); });
    }
    var ri = refIdx(); lb.querySelector('img').src = cur.url; lb.querySelector('.lbn').textContent = '课件第' + cur.s + '页（本页引用 ' + (ri + 1) + ' / ' + REFS.length + '）'; lb.hidden = false;
    lb.querySelector('[data-d="-1"]').disabled = ri <= 0; lb.querySelector('[data-d="1"]').disabled = ri >= REFS.length - 1;
  }
  document.querySelectorAll('.src[data-s]').forEach(function(a){ if (!a.textContent.trim()) a.textContent = '课件 S' + String(a.dataset.s).split(':').pop();
    a.setAttribute('role', 'button'); a.tabIndex = 0;
    a.addEventListener('click', function(e){ e.preventDefault(); openLB(a.dataset.s); });
    a.addEventListener('keydown', function(e){ if (e.key === 'Enter') openLB(a.dataset.s); }); });
  // inline slide figures: <figure class="sl" data-s="48">caption</figure>
  document.querySelectorAll('figure.sl[data-s]').forEach(function(f){ var u = slideUrl(f.dataset.s), cap = f.innerHTML;
    f.innerHTML = '<img loading="lazy" src="' + u.url + '" alt="课件第' + u.s + '页"><figcaption>课件 S' + u.s + (cap ? '：' + cap : '') + '</figcaption>';
    f.querySelector('img').addEventListener('click', function(){ openLB(f.dataset.s); }); });
  // full gallery
  document.querySelectorAll('details.gallery').forEach(function(d){
    d.addEventListener('toggle', function(){ if (!d.open || d.__done) return; d.__done = true; var c = here, h = '';
      for (var i = 1; i <= c.slides; i++) h += '<div><img loading="lazy" src="img/ch' + c.n + '/s' + i + '.jpg" data-s="' + i + '" alt="S' + i + '"><span>S' + i + '</span></div>';
      var box = document.createElement('div'); box.className = 'gal'; box.innerHTML = h; d.appendChild(box);
      box.addEventListener('click', function(e){ if (e.target.dataset.s) openLB(e.target.dataset.s); }); }); });

  // reveal steps
  document.querySelectorAll('.reveal').forEach(function(r){
    var steps = r.querySelectorAll('.rs'), k = 0;
    steps.forEach(function(s, i){ s.hidden = true; var sn = document.createElement('span'); sn.className = 'sn'; sn.textContent = '第' + (i + 1) + '步'; s.insertBefore(sn, s.firstChild); });
    var c = document.createElement('div'); c.className = 'rctl';
    c.innerHTML = '<button type="button" class="nx">先自己想，再看第 1 步</button><button type="button" class="al">显示全部</button><button type="button" class="rz">收起</button>';
    r.appendChild(c);
    function upd(){ steps.forEach(function(s, i){ s.hidden = i >= k; });
      var nx = c.querySelector('.nx'); nx.disabled = k >= steps.length; nx.textContent = k >= steps.length ? '已全部显示' : (k === 0 ? '先自己想，再看第 1 步' : '下一步（第 ' + (k + 1) + ' / ' + steps.length + ' 步）');
      setTimeout(function(){ fitSvgs(r); wideMath(r); }, 0); }
    c.querySelector('.nx').onclick = function(){ k = Math.min(steps.length, k + 1); upd(); };
    c.querySelector('.al').onclick = function(){ k = steps.length; upd(); };
    c.querySelector('.rz').onclick = function(){ k = 0; upd(); };
    upd();
  });
  // tabs
  document.querySelectorAll('.tabs').forEach(function(t){
    var btns = t.querySelectorAll(':scope > .tabbar > button'), pans = t.querySelectorAll(':scope > .tab');
    function show(i){ btns.forEach(function(b, j){ b.classList.toggle('on', i === j); }); pans.forEach(function(p, j){ p.hidden = i !== j; }); if (t.__on) t.__on(i); }
    btns.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ show(i); }; });
    show(0);
  });
  // quiz
  document.querySelectorAll('.q[data-a]').forEach(function(q){
    var a = +q.dataset.a, ex = q.querySelector('.qex'), bs = q.querySelectorAll('.opts button');
    var hint = document.createElement('div'); hint.className = 'qhint'; hint.hidden = true; q.appendChild(hint);
    if (ex) ex.hidden = true;
    bs.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ bs.forEach(function(x){ x.classList.remove('right', 'wrong'); });
      if (i === a){ b.classList.add('right'); if (ex){ ex.hidden = false; setTimeout(function(){ wideMath(ex); }, 0); } hint.hidden = true; }
      else { b.classList.add('wrong'); hint.hidden = false; hint.textContent = '✗ 不对，再想想。' + (q.dataset.hint || '回到上面对应的图看看。'); if (ex) ex.hidden = true; } }; });
  });
  // KaTeX
  if (window.renderMathInElement){
    renderMathInElement(document.body, {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false,
      ignoredTags:['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg']});
  }
  // subscripts in text written by scripts (readouts, buttons): U_BE -> U<sub>BE</sub>
  fixSubs(document.body);
  // phones: figures always fit the screen width; tap one to see it large (scrollable)
  document.querySelectorAll('.fig').forEach(function(f){
    var svgs = f.querySelectorAll(':scope > svg'); if (!svgs.length) return;
    var h = document.createElement('div'); h.className = 'zoomhint'; h.textContent = '点图放大查看'; svgs[svgs.length - 1].after(h);
    svgs.forEach(function(sv){ sv.addEventListener('click', function(e){
      if (!matchMedia('(max-width:700px)').matches) return;
      var z = document.createElement('div'); z.className = 'figzoom';
      z.innerHTML = '<div class="fzbar"><span>左右滑动查看全图</span><button type="button">关闭</button></div>';
      var c = sv.cloneNode(true); c.removeAttribute('id'); c.style.cursor = 'zoom-out'; z.appendChild(c);
      document.body.appendChild(z); document.body.style.overflow = 'hidden';
      function close(){ z.remove(); document.body.style.overflow = ''; }
      z.querySelector('button').onclick = close; c.onclick = close; }); });
  });
  // grow each figure's viewBox so no label is cut off at the edge (lazily: only figures near the screen)
  fitLazy();
  if (art && art.__relay) art.__relay();
  // a derivation tagged data-fig/data-draw relabels the main figure with numbers while it is open
  document.querySelectorAll('details[data-fig][data-draw]').forEach(function(d){
    var svg = document.getElementById(d.dataset.fig), f = NUMFIG[d.dataset.draw], saved = null;
    if (!svg || !f) return;
    d.addEventListener('toggle', function(){
      if (d.open){
        if (!saved) saved = {html:svg.innerHTML, vb:svg.getAttribute('viewBox'), mk:svg.__mk};
        svg.innerHTML = ''; svg.__mk = null; svg.setAttribute('viewBox', d.dataset.vb); f(svg.id); svg.classList.add('numon');
      } else if (saved){
        svg.innerHTML = saved.html; svg.__mk = saved.mk; svg.setAttribute('viewBox', saved.vb); svg.classList.remove('numon');
      }
      setTimeout(function(){ fitSvgs(svg.parentNode); }, 0);
    });
  });
  /* opening a fold / switching a tab: re-fit only the figures inside it */
  document.querySelectorAll('.tabs > .tabbar > button, details').forEach(function(b){ var scope = b.tagName === 'DETAILS' ? b : b.closest('.tabs');
    b.addEventListener(b.tagName === 'DETAILS' ? 'toggle' : 'click', function(){ setTimeout(function(){ fitSvgs(scope); wideMath(scope); }, 0); }); });
  /* text written later by scripts (readouts, buttons): fix subscripts in what was added / changed only.
     Attached after masonry so moving the sections around is not re-scanned. */
  new MutationObserver(function(ms){
    var set = new Set();
    ms.forEach(function(m){
      if (m.type === 'characterData'){ if (m.target.parentNode) set.add(m.target.parentNode); return; }
      m.addedNodes.forEach(function(n){
        if (n.nodeType === 3){ if (n.parentNode) set.add(n.parentNode); }
        else if (n.nodeType === 1 && !(n.classList && (n.classList.contains('sec') || n.classList.contains('mcol') || n.classList.contains('mason')))) set.add(n);
      });
    });
    set.forEach(function(el){ fixSubs(el); });
  }).observe(document.body, {childList:true, subtree:true, characterData:true});
  /* formulas too wide for their line (phones): checked once the page has been laid out, and again when the width changes */
  var wmW = 0; function wmAll(){ if (window.innerWidth === wmW) return; wmW = window.innerWidth; wideMath(document); }
  if (document.readyState === 'complete') setTimeout(wmAll, 0); else addEventListener('load', function(){ setTimeout(wmAll, 0); });
  var wmT; addEventListener('resize', function(){ clearTimeout(wmT); wmT = setTimeout(wmAll, 200); });
  if (location.hash){ var t0 = document.getElementById(location.hash.slice(1)); if (t0) setTimeout(function(){ t0.scrollIntoView(); }, 50); }
}

function masonry(art){
  var h2s = Array.prototype.slice.call(art.querySelectorAll(':scope > h2'));
  if (h2s.length < 3) return;
  var box = document.createElement('div'); box.className = 'mason'; h2s[0].before(box);
  var secs = h2s.map(function(h){
    var sec = document.createElement('section'); sec.className = 'sec'; box.appendChild(sec);
    var n = h;
    while (n){ var nx = n.nextSibling; sec.appendChild(n); n = nx;
      if (n && n.nodeType === 1 && (n.tagName === 'H2' || n.classList.contains('page-nav'))) break; }
    return sec;
  });
  var cur = 0, KEY = 'complex-cols', locked = null, manual = 0;
  try { locked = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  /* recommended: one column until the page is really wide; phones always one */
  /* matchMedia instead of innerWidth: reading innerWidth on a phone forces a full layout of the page mid-script */
  function mq(w){ return matchMedia('(min-width:' + w + 'px)').matches; }
  function rec(){ return mq(3600) ? 3 : (mq(2400) ? 2 : 1); }
  function want(){ if (!mq(900)) return 1; return locked ? locked : (manual || rec()); }
  var ui = document.getElementById('sbCols'), LOCK = '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0' + '%' + '" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  function sync(){
    if (!ui) return; ui.hidden = false;
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.classList.toggle('on', +b.dataset.c === cur); });
    var lk = ui.querySelector('.lock'); lk.classList.toggle('on', !!locked); lk.setAttribute('aria-pressed', locked ? 'true' : 'false');
    lk.innerHTML = LOCK.replace('%', locked ? 'v2' : 'v0'); lk.title = locked ? '已锁定为 ' + locked + ' 栏，点击解锁' : '锁定栏数（缩放时也保持）';
  }
  function save(){ try { if (locked) localStorage.setItem(KEY, JSON.stringify(locked)); else localStorage.removeItem(KEY); } catch(e){} }
  if (ui){
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.addEventListener('click', function(){
      var n = +b.dataset.c; if (locked){ locked = n; save(); } else manual = n; lay(); }); });
    ui.querySelector('.lock').addEventListener('click', function(){
      if (locked){ manual = locked; locked = null; } else { locked = cur; manual = 0; } save(); sync(); });
  }
  function lay(){
    var n = want(); document.body.dataset.cols = String(n); if (n === cur){ sync(); return; } cur = n;
    box.innerHTML = ''; box.className = 'mason' + (n > 1 ? ' on' : '');
    if (n === 1){ secs.forEach(function(sec){ box.appendChild(sec); }); }
    else {
      var cols = []; for (var i = 0; i < n; i++){ var c = document.createElement('div'); c.className = 'mcol'; box.appendChild(c); cols.push(c); }
      secs.forEach(function(sec){ var c = cols.reduce(function(a, b){ return b.offsetHeight < a.offsetHeight ? b : a; }); c.appendChild(sec); });
    }
    if (n > 1 || secs.__laid) fitLazy(); secs.__laid = true; sync();
  }
  lay();
  /* multi-column: balance the columns again once formulas are typeset (heights change) */
  art.__relay = function(){ if (cur > 1){ cur = 0; lay(); } };
  /* zooming / resizing drops a choice that was not locked and goes back to the recommended count */
  var tm, lastW = null; addEventListener('load', function(){ lastW = window.innerWidth; });
  window.addEventListener('resize', function(){ clearTimeout(tm); tm = setTimeout(function(){
    if (window.innerWidth === lastW) return; lastW = window.innerWidth; manual = 0; lay(); }, 150); });
}


/* ===== text subscripts written at runtime ===== */
var SUB_RE = /([A-Za-z0-9)α-ωΑ-Ω'])(?:_\{([^}]*)\}|_([A-Za-z0-9']+)|\^\{([^}]*)\})/;
var SUB_SKIP = 'svg,script,style,.katex,textarea,option,sub,sup';
function fixSubs(root){
  if (!root || root.nodeType !== 1 || !root.isConnected || root.closest(SUB_SKIP)) return;
  /* skip whole KaTeX / SVG subtrees at once instead of testing every text node with closest() */
  var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode: function(n){
    if (n.nodeType === 1) return n.matches(SUB_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    return SUB_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }}), n, todo = [];
  while ((n = w.nextNode())) todo.push(n);
  todo.forEach(function(n){
    var f = document.createDocumentFragment(), s = n.nodeValue, m;
    while ((m = SUB_RE.exec(s))){
      f.appendChild(document.createTextNode(s.slice(0, m.index + 1)));
      var sub = m[2] !== undefined ? m[2] : m[3], e = document.createElement(sub !== undefined ? 'sub' : 'sup');
      e.textContent = sub !== undefined ? sub : m[4]; f.appendChild(e);
      s = s.slice(m.index + m[0].length);
    }
    f.appendChild(document.createTextNode(s));
    n.parentNode.replaceChild(f, n);
  });
}
/* ===== make the viewBox big enough for everything drawn ===== */
/* batched: all style writes, then all measurements, then all viewBox writes, so the page is laid out once, not once per figure */
function fitList(svgs){
  svgs = svgs.filter(function(svg){ return !svg.closest('.katex'); });
  /* --vw = drawing width: CSS caps the on-screen scale so small and wide figures read at a similar size */
  svgs.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  var todo = [];
  svgs.forEach(function(svg){
    if (!svg.getBoundingClientRect().width) return;
    var vb = svg.viewBox.baseVal, b; try { b = svg.getBBox(); } catch(e){ return; }
    if (!b.width) return;
    var x0 = Math.min(vb.x, b.x - 4), y0 = Math.min(vb.y, b.y - 4), x1 = Math.max(vb.x + vb.width, b.x + b.width + 4), y1 = Math.max(vb.y + vb.height, b.y + b.height + 4);
    if (x0 < vb.x || y0 < vb.y || x1 > vb.x + vb.width || y1 > vb.y + vb.height) todo.push([svg, [x0, y0, x1 - x0, y1 - y0]]);
  });
  todo.forEach(function(t){ var svg = t[0];
    svg.setAttribute('viewBox', t[1].map(function(v){ return +v.toFixed(1); }).join(' '));
    svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
}
function fitSvgs(root){
  if (!root) return;
  var list = Array.prototype.slice.call(root.querySelectorAll('article svg[viewBox]'));
  if (root.matches && root.matches('article svg[viewBox]')) list.push(root);
  fitList(list);
}
/* load time: set the size variables on every figure (cheap), measure each one only when it comes near the screen */
var FIT_IO = null;
function fitLazy(){
  var all = Array.prototype.slice.call(document.querySelectorAll('article svg[viewBox]')).filter(function(s){ return !s.closest('.katex'); });
  all.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  if (!window.IntersectionObserver){ fitList(all); return; }
  /* measure only after the math fonts used in labels have loaded, otherwise widths are those of the fallback font */
  if (!fitLazy.fonts) fitLazy.fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('italic 14px KaTeX_Math'), document.fonts.load('14px KaTeX_Main')]).catch(function(){}) : Promise.resolve();
  fitLazy.fonts.then(function(){ observeFit(all); });
}
function observeFit(all){
  if (FIT_IO) FIT_IO.disconnect();
  FIT_IO = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.forEach(function(s){ FIT_IO.unobserve(s); });
    if (vis.length) fitList(vis);
  }, {rootMargin:'800px 0px'});
  all.forEach(function(s){ FIT_IO.observe(s); });
}

/* ===== an inline formula wider than its line: give it a line of its own that scrolls sideways (formulas never wrap) ===== */
function wideMath(root){
  var ks = Array.prototype.filter.call(root.querySelectorAll('.katex'), function(k){ return !k.parentNode.closest('.katex-display, svg, .tbl, .sidebar'); });
  ks.forEach(function(k){ k.classList.remove('kwide'); });
  var hit = ks.filter(function(k){
    var w = k.offsetWidth; if (!w) return false;
    var box = k.parentNode.closest('p, li, dd, summary, button, .cap, .ptext, .qt, .qex, .rs, .step, h1, h2, h3, h4, div');
    return box && w > box.clientWidth - 4;
  });
  hit.forEach(function(k){ k.classList.add('kwide'); });
}
