/* Full-screen Earth. WebGL2 draws the planet, a 2D canvas on top draws pins, routes and labels.
   Images: NASA Black Marble (night) and Blue Marble (day), public domain. */
(() => {
const PLACES = [
  {"en":"China","de":"China","zh":"中国","at":[104,35]},
  {"en":"South Korea","de":"Südkorea","zh":"韩国","at":[127.8,36.4]},
  {"en":"Japan","de":"Japan","zh":"日本","at":[138,37]},
  {"en":"Malaysia","de":"Malaysia","zh":"马来西亚","at":[102,4]},
  {"en":"Maldives","de":"Malediven","zh":"马尔代夫","at":[73.5,4.2]},
  {"en":"Singapore","de":"Singapur","zh":"新加坡","at":[103.8,1.35]},
  {"en":"Kenya","de":"Kenia","zh":"肯尼亚","at":[37.9,0]},
  {"en":"Morocco","de":"Marokko","zh":"摩洛哥","at":[-7,31.8]},
  {"en":"Qatar","de":"Katar","zh":"卡塔尔","at":[51.2,25.3]},
  {"en":"Seychelles","de":"Seychellen","zh":"塞舌尔","at":[55.45,-4.65]},
  {"en":"Norway","de":"Norwegen","zh":"挪威","at":[9,61]},
  {"en":"Sweden","de":"Schweden","zh":"瑞典","at":[15.5,62]},
  {"en":"Denmark","de":"Dänemark","zh":"丹麦","at":[9.5,56]},
  {"en":"Finland","de":"Finnland","zh":"芬兰","at":[26,63]},
  {"en":"Poland","de":"Polen","zh":"波兰","at":[19.4,52]},
  {"en":"Germany","de":"Deutschland","zh":"德国","at":[10.4,51]},
  {"en":"Spain","de":"Spanien","zh":"西班牙","at":[-3.7,40.2]},
  {"en":"Italy","de":"Italien","zh":"意大利","at":[12.6,42.8]},
  {"en":"France","de":"Frankreich","zh":"法国","at":[2.4,46.6]},
  {"en":"Portugal","de":"Portugal","zh":"葡萄牙","at":[-8,39.6]},
  {"en":"Czech Republic","de":"Tschechien","zh":"捷克","at":[15.3,49.8]},
  {"en":"Hungary","de":"Ungarn","zh":"匈牙利","at":[19.4,47.1]},
  {"en":"Slovakia","de":"Slowakei","zh":"斯洛伐克","at":[19.5,48.7]},
  {"en":"Croatia","de":"Kroatien","zh":"克罗地亚","at":[16,45.4]},
  {"en":"Romania","de":"Rumänien","zh":"罗马尼亚","at":[25,45.9]},
  {"en":"Switzerland","de":"Schweiz","zh":"瑞士","at":[8.2,46.8]},
  {"en":"Indonesia","de":"Indonesien","zh":"印度尼西亚","at":[113,-2]},
  {"en":"Vatican City","de":"Vatikanstadt","zh":"梵蒂冈","at":[12.45,41.9]},
  {"en":"San Marino","de":"San Marino","zh":"圣马力诺","at":[12.46,43.94]},
  {"en":"United Arab Emirates","de":"Vereinigte Arabische Emirate","zh":"阿联酋","at":[54,24]},
  {"en":"Sri Lanka","de":"Sri Lanka","zh":"斯里兰卡","at":[80.7,7.8]},
  {"en":"Thailand","de":"Thailand","zh":"泰国","at":[101,15.5]},
  {"en":"Luxembourg","de":"Luxemburg","zh":"卢森堡","at":[6.1,49.8]},
  {"en":"Monaco","de":"Monaco","zh":"摩纳哥","at":[7.42,43.73]},
  {"en":"Austria","de":"Österreich","zh":"奥地利","at":[14.3,47.6]}
];
const HOME = { beijing:[116.4,39.9], vienna:[16.37,48.21], bangkok:[100.5,13.75] };
// r = planet radius relative to the stage size, one entry per caption
const STAGES = [
  { lon:62, lat:24, r:.3 },
  { lon:112, lat:34, r:.82 },
  { lon:15, lat:42, r:.86 },
  { lon:98, lat:13, r:.82 },
  { lon:40, lat:24, r:.44 }
];

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uCenter; uniform float uFocal, uDist, uFade; uniform vec2 uLook; uniform sampler2D uNight, uDay;
out vec4 color;
float hash(vec2 v){ return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 q = (gl_FragCoord.xy - uCenter) / uFocal;
  vec3 ray = normalize(vec3(q, -1.)), eye = vec3(0., 0., uDist);
  float b = dot(eye, ray), disc = b*b - uDist*uDist + 1.;
  vec3 closest = eye - b*ray;
  float miss = length(closest);
  vec3 sun = normalize(vec3(-.86, .5, -.2));
  float side = .35 + .65 * smoothstep(-.6, .9, dot(normalize(closest), sun));
  // sample always, so texture gradients stay defined at the limb
  vec3 n = eye + (-b - sqrt(max(disc, 0.))) * ray;
  float cl = cos(uLook.y), sl = sin(uLook.y);
  vec3 g = vec3(n.x, n.y*cl + n.z*sl, -n.y*sl + n.z*cl);
  float u = (uLook.x + atan(g.x, g.z)) / 6.2831853 + .5, v = .5 - asin(clamp(g.y, -1., 1.)) / 3.14159265;
  float w = fract(u + .5) - .5, z = fract(u);
  vec2 dx = vec2(abs(dFdx(z)) < abs(dFdx(w)) ? dFdx(z) : dFdx(w), dFdx(v));
  vec2 dy = vec2(abs(dFdy(z)) < abs(dFdy(w)) ? dFdy(z) : dFdy(w), dFdy(v));
  vec3 night = textureGrad(uNight, vec2(z, v), dx, dy).rgb, day = textureGrad(uDay, vec2(z, v), dx, dy).rgb;
  vec3 col = vec3(0.);
  vec2 cell = floor(gl_FragCoord.xy / 3.);
  float s = hash(cell);
  if (s > .9975) col += vec3(.75, .85, 1.) * (s - .9975) * 400. * (1. - smoothstep(0., 1.5, length(mod(gl_FragCoord.xy, 3.) - 1.5)));
  float halo = max(miss - 1., 0.);
  col += vec3(.22, .5, 1.) * side * (.75 * exp(-halo * 26.) + .2 * exp(-halo * 7.));
  if (disc > 0.) {
    float lit = smoothstep(-.12, .45, dot(n, sun)), rim = 1. - max(dot(n, -ray), 0.);
    float glow = max(night.r - night.b * .55, 0.);
    vec3 dark = day * vec3(.1, .15, .27) + night * .35 + vec3(1., .72, .4) * pow(glow, 1.15) * 2.4;
    vec3 surf = mix(dark, day * (1. - .3 * day.r) + vec3(.01, .03, .07), lit) * uFade;
    surf += vec3(.25, .55, 1.) * side * (pow(rim, 3.) * .85 + pow(rim, 9.) * .6);
    col = mix(col, surf, smoothstep(0., fwidth(miss) * 1.5, 1. - miss));
  }
  color = vec4(col, 1.);
}`;

const root = document.getElementById('journey'), stage = root.querySelector('.journey-stage');
const planet = document.getElementById('planet'), over = document.getElementById('planetOver'), ctx = over.getContext('2d');
const caps = document.getElementById('journeyCaps').children, live = document.getElementById('globeName');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const gl = planet.getContext('webgl2', { antialias:false, powerPreference:'high-performance' });
if (!gl) { root.classList.add('no-gl'); return; }

const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
const prog = gl.createProgram();
gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); root.classList.add('no-gl'); return; }
gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
const U = Object.fromEntries(['uCenter','uFocal','uDist','uFade','uLook','uNight','uDay'].map(k => [k, gl.getUniformLocation(prog, k)]));
gl.uniform1i(U.uNight, 0); gl.uniform1i(U.uDay, 1);

let loaded = 0, fade = 0;
function loadTexture(unit, src){
  const img = new Image();
  img.src = src;
  img.decode().then(() => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    loaded++;
  }).catch(() => console.error('Globe image failed to load: ' + src));
}

const rad = Math.PI / 180, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * t * (t * (6 * t - 15) + 10);
const wrap = d => ((d + 540) % 360 + 360) % 360 - 180;
const unit = ([lon, lat]) => { const c = Math.cos(lat*rad); return [c*Math.sin(lon*rad), Math.sin(lat*rad), c*Math.cos(lon*rad)]; };
function arcPoint(a, b, t){
  const w = Math.acos(clamp(a[0]*b[0] + a[1]*b[1] + a[2]*b[2], -1, 1)), s = Math.sin(w) || 1;
  const k = Math.sin((1-t)*w)/s, m = Math.sin(t*w)/s, lift = 1 + .16 * w * Math.sin(Math.PI*t);
  return a.map((v, i) => (v*k + b[i]*m) * lift);
}

let W = 0, H = 0, size = 0, cx = 0, cy = 0;
const cam = { ...STAGES[0] };
let flow = null, follow = 5, spin = { lon:0, lat:0 };
let focal = 1, dist = 4, raf = 0, near = false;
let free = null, focus = null, hover = null, drag = null, last = 0, active = -1;

function resize(){
  W = stage.clientWidth; H = stage.clientHeight; size = Math.min(H, W * 1.25);
  const ratio = Math.min(devicePixelRatio || 1, 2);
  // the planet is soft enough to draw below full retina resolution
  const soft = Math.min(ratio, Math.max(1, Math.sqrt(2.4e6 / (W * H))));
  planet.width = W * soft; planet.height = H * soft; over.width = W * ratio; over.height = H * ratio;
  gl.viewport(0, 0, planet.width, planet.height); ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

// world point -> screen, with the part behind the planet hidden
function project(p){
  const a = cam.lon*rad, b = cam.lat*rad;
  const x = p[0]*Math.cos(a) - p[2]*Math.sin(a), z0 = p[0]*Math.sin(a) + p[2]*Math.cos(a);
  const y = p[1]*Math.cos(b) - z0*Math.sin(b), z = p[1]*Math.sin(b) + z0*Math.cos(b), vz = z - dist;
  const t = -dist*vz / (x*x + y*y + vz*vz);
  const hidden = t < .999 && Math.hypot(x*t, y*t, dist + vz*t) < .998;
  return { x: cx + focal*x/-vz, y: cy - focal*y/-vz, hidden };
}

function progress(){
  const box = root.getBoundingClientRect(), top = parseFloat(getComputedStyle(stage).top) || 0;
  return clamp((top - box.top) / (box.height - H), 0, 1) * (STAGES.length - 1);
}

function target(p){
  const i = Math.min(Math.floor(p), STAGES.length - 2), t = still.matches ? Math.round(p - i) : ease(clamp((p - i - .12) / .76, 0, 1));
  const a = STAGES[i], b = STAGES[i+1], dip = i === 0 || i === STAGES.length - 2 ? 0 : .55;
  return { lon: a.lon + wrap(b.lon - a.lon)*t, lat: mix(a.lat, b.lat, t),
    r: Math.exp(mix(Math.log(a.r), Math.log(b.r), t) - dip*Math.sin(Math.PI*t)), i, t };
}

function route(a, b, upTo, alpha, width, runner){
  const A = unit(a), B = unit(b), n = 72;
  ctx.lineWidth = width; ctx.lineCap = 'round';
  let prev = project(arcPoint(A, B, 0));
  for (let k = 1; k <= n * upTo; k++) {
    const next = project(arcPoint(A, B, k/n));
    if (!prev.hidden && !next.hidden) {
      ctx.strokeStyle = `rgba(160,210,255,${alpha * (.35 + .65*k/n)})`;
      ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(next.x, next.y); ctx.stroke();
    }
    prev = next;
  }
  if (runner && upTo > 0 && upTo < 1 && !prev.hidden) dot(prev, 4, '#fff', 14);
}
const FAN = PLACES.map(place => { const a = unit(HOME.vienna), b = unit(place.at); return Array.from({ length:37 }, (_, k) => arcPoint(a, b, k/36)); });
function thinRoutes(upTo){
  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(160,210,255,.24)'; ctx.beginPath();
  for (const line of FAN) {
    let pen = false;
    for (let k = 0; k <= 36 * upTo; k++) { const q = project(line[k]); if (q.hidden) pen = false; else { pen ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); pen = true; } }
  }
  ctx.stroke();
}
const halo = document.createElement('canvas'); halo.width = halo.height = 96;
{ const c = halo.getContext('2d'), g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  g.addColorStop(0, 'rgba(255,214,150,.55)'); g.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = g; c.fillRect(0, 0, 96, 96); }
function dot(q, r, fill, glow){
  ctx.drawImage(halo, q.x - glow, q.y - glow, glow * 2, glow * 2);
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 7); ctx.fill();
}
function label(q, text){
  ctx.font = '600 14px Inter, "Noto Sans SC", sans-serif';
  const w = ctx.measureText(text).width + 24, x = clamp(q.x - w/2, 8, W - w - 8), y = q.y > 60 ? q.y - 46 : q.y + 16;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x, y, w, 30, 15); ctx.fill();
  ctx.fillStyle = '#0b1f3f'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + 12, y + 16);
}
const lang = () => document.documentElement.lang || 'en';

function frame(now){
  raf = 0; if (!near) return;
  const dt = Math.min((now - last) / 1000 || 0, .1); last = now;
  const real = progress(); flow = flow === null || still.matches ? real : flow + (real - flow) * (1 - Math.exp(-dt * 7));
  const p = flow, goal = target(p), exploring = p > STAGES.length - 1.25;
  const cap = Math.round(p);
  if (cap !== active) { active = cap; [...caps].forEach((c, i) => c.classList.toggle('on', i === cap)); root.classList.toggle('exploring', cap === STAGES.length - 1); }
  if (exploring) {
    free ??= { lon: 0, lat: 0 };
    if (!drag && !focus && !still.matches) {
      free.lon += (spin.lon + (hover ? 0 : 3)) * dt; free.lat = clamp(free.lat + spin.lat * dt, -90, 60);
      const slow = Math.exp(-dt * 2.6); spin.lon *= slow; spin.lat *= slow;
    }
    if (focus) Object.assign(goal, { lon: focus.at[0], lat: clamp(focus.at[1] - 3, -70, 70), r: .9 });
    else { goal.lon += free.lon; goal.lat = clamp(goal.lat + free.lat, -80, 80); }
  } else { free = focus = hover = drag = null; }
  follow += ((drag ? 22 : focus ? 3 : 7) - follow) * (1 - Math.exp(-dt * 6));
  const k = still.matches ? 1 : 1 - Math.exp(-dt * follow);
  cam.lon += wrap(goal.lon - cam.lon) * k; cam.lat = mix(cam.lat, goal.lat, k); cam.r = Math.exp(mix(Math.log(cam.r), Math.log(goal.r), k));
  if (loaded === 2) fade = Math.min(1, still.matches ? 1 : fade + dt * 1.4);

  focal = size * 1.25; const rp = cam.r * size; dist = Math.sqrt((focal/rp)**2 + 1);
  const wide = W > 900; cx = W * (wide ? .64 : .5); cy = H * (wide ? .5 : .4);
  const ratio = planet.width / W;
  gl.uniform2f(U.uCenter, cx*ratio, (H - cy)*ratio); gl.uniform1f(U.uFocal, focal*ratio); gl.uniform1f(U.uDist, dist);
  gl.uniform1f(U.uFade, ease(fade)); gl.uniform2f(U.uLook, cam.lon*rad, cam.lat*rad);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  ctx.clearRect(0, 0, W, H);
  const legs = [[HOME.beijing, HOME.vienna, 1], [HOME.vienna, HOME.bangkok, 2]];
  for (const [a, b, i] of legs) route(a, b, goal.i > i ? 1 : goal.i === i ? goal.t : 0, .95, 2.2, true);
  const show = goal.i === STAGES.length - 2 ? goal.t : 0;
  if (show) {
    ctx.globalAlpha = show;
    thinRoutes(show);
    for (const place of PLACES) { const q = project(unit(place.at)); if (!q.hidden) dot(q, place === hover || place === focus ? 5 : 3, '#ffe2ad', place === hover || place === focus ? 18 : 10); }
    ctx.globalAlpha = 1;
  }
  const names = root.dataset, near2 = [HOME.beijing, HOME.vienna, HOME.bangkok];
  if (cap >= 1 && cap <= 3) { const q = project(unit(near2[cap-1])); if (!q.hidden) { dot(q, 5, '#fff', 24); label(q, names['city' + cap]); } }
  const named = hover || focus;
  if (named) { const q = project(unit(named.at)); if (!q.hidden) label(q, named[lang()] || named.en); }
  raf = requestAnimationFrame(frame);
}

function pick(e){
  const box = over.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
  let best = null, reach = e.pointerType === 'touch' ? 26 : 16;
  for (const place of PLACES) { const q = project(unit(place.at)), d = Math.hypot(q.x - x, q.y - y); if (!q.hidden && d < reach) { reach = d; best = place; } }
  return best;
}
function fly(place){
  if (!place && focus && free) { free.lon = wrap(cam.lon - STAGES.at(-1).lon); free.lat = 0; }
  focus = place; live.textContent = place ? place[lang()] || place.en : '';
}
over.addEventListener('pointerdown', e => { if (free) { drag = { x:e.clientX, y:e.clientY, moved:0, at:e.timeStamp }; spin = { lon:0, lat:0 }; over.setPointerCapture(e.pointerId); } });
over.addEventListener('pointermove', e => {
  if (!free) return;
  if (!drag) { hover = pick(e); over.style.cursor = hover ? 'pointer' : ''; return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y, step = 57 / (cam.r * size);
  drag.moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY;
  if (drag.moved < 6) return;
  if (focus) fly(null);
  const secs = Math.max(e.timeStamp - drag.at, 4) / 1000; drag.at = e.timeStamp;
  spin.lon = clamp(mix(spin.lon, -dx * step / secs, .35), -160, 160); spin.lat = clamp(mix(spin.lat, dy * step / secs, .35), -90, 90);
  free.lon -= dx * step; free.lat = clamp(free.lat + dy * step, -90, 60);
});
over.addEventListener('pointerup', e => {
  if (drag && e.timeStamp - drag.at > 80) spin = { lon:0, lat:0 };
  if (drag && drag.moved < 6) { const place = pick(e); fly(place === focus ? null : place); } drag = null; if (e.pointerType === 'touch') hover = null; });
over.addEventListener('pointercancel', () => drag = null);
over.addEventListener('pointerleave', () => hover = null);
over.addEventListener('keydown', e => {
  if (!free) return;
  const turn = { ArrowLeft:[-12,0], ArrowRight:[12,0], ArrowUp:[0,8], ArrowDown:[0,-8] }[e.key];
  if (turn) { e.preventDefault(); if (focus) fly(null); free.lon += turn[0]; free.lat += turn[1]; }
  if (e.key === 'Escape') fly(null);
});

new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); loadTexture(0, 'img/earth-night.webp'); loadTexture(1, 'img/earth-day.webp'); } }, { rootMargin:'1200px' }).observe(root);
new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near && !raf) raf = requestAnimationFrame(frame); }).observe(root);
})();
