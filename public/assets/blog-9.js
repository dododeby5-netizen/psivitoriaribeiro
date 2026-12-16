/* ---------- hero: tecido interativo (WebGL) ---------- */
function initCloth(){
var canvas = document.getElementById('cloth');
var hero = canvas.parentElement;
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function poster(){
canvas.style.display = 'none';
hero.style.background = 'radial-gradient(120% 90% at 75% 10%, #EDE6F7 0%, transparent 55%), radial-gradient(100% 80% at 10% 90%, #E4EAE0 0%, transparent 50%)';
}
if (!window.THREE) { poster(); window.addEventListener('load', function(){ if (window.THREE) { canvas.style.display=''; hero.style.background=''; initCloth(); } }); return; }
var renderer;
try {
renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
} catch (e) { poster(); return; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
var scene = new THREE.Scene();
var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
/* --- textura: linho creme estampado à mão --- */
function makeTexture(){
var c = document.createElement('canvas'); c.width = 1024; c.height = 640;
var g = c.getContext('2d');
g.fillStyle = '#F4EFF9'; g.fillRect(0, 0, 1024, 640);
var wash = g.createRadialGradient(760, 120, 40, 760, 120, 520);
wash.addColorStop(0, 'rgba(157,132,194,0.22)'); wash.addColorStop(1, 'rgba(157,132,194,0)');
g.fillStyle = wash; g.fillRect(0, 0, 1024, 640);
var wash2 = g.createRadialGradient(140, 560, 30, 140, 560, 480);
wash2.addColorStop(0, 'rgba(143,169,152,0.22)'); wash2.addColorStop(1, 'rgba(143,169,152,0)');
g.fillStyle = wash2; g.fillRect(0, 0, 1024, 640);
var words = ['ACOLHIMENTO','CALMA','PRESENÇA','CORAGEM','LEVEZA','AUTONOMIA','CUIDADO','ESCUTA','RECOMEÇO','PRIORIDADE'];
var inks = ['#4F4368','#9D84C2','#5F7D68','#4F4368','#9D84C2'];
g.font = '30px "Courier New", monospace';
g.textBaseline = 'middle';
var seed = 7;
function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
for (var r = 0; r < 9; r++){
var y = 46 + r * 68;
var x = -20 + rnd() * 60;
while (x < 1060){
var w = words[Math.floor(rnd() * words.length)];
g.save();
g.translate(x, y);
g.rotate((rnd() - 0.5) * 0.03);
g.globalAlpha = 0.13 + rnd() * 0.14;
g.fillStyle = inks[Math.floor(rnd() * inks.length)];
g.fillText(w, 0, 0);
g.restore();
x += g.measureText(w).width + 54 + rnd() * 70;
}
}
g.globalAlpha = 0.35; g.strokeStyle = '#8FA998'; g.lineWidth = 2;
for (var l = 0; l < 5; l++){
var lx = 90 + rnd() * 840, ly = 70 + rnd() * 500, s = 0.7 + rnd() * 0.7;
g.beginPath();
g.moveTo(lx, ly + 26 * s);
g.bezierCurveTo(lx - 20 * s, ly + 6 * s, lx - 12 * s, ly - 18 * s, lx, ly - 30 * s);
g.bezierCurveTo(lx + 12 * s, ly - 18 * s, lx + 20 * s, ly + 6 * s, lx, ly + 26 * s);
g.stroke();
}
g.globalAlpha = 1;
var tex = new THREE.CanvasTexture(c);
tex.anisotropy = 4;
return tex;
}
/* --- malha do tecido: Verlet 42 x 42 --- */
var N = 42, W = 8.4, H = 5.2;
var count = N * N;
var pos = new Float32Array(count * 3);
var prev = new Float32Array(count * 3);
var home = new Float32Array(count * 3);
var waves = [];
(function(){
var seed = 13;
function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
for (var k = 0; k < 11; k++){
waves.push({ fx: 0.6 + rnd() * 2.4, fy: 0.5 + rnd() * 2.0, ph: rnd() * Math.PI * 2, amp: 0.16 * Math.pow(0.78, k) + 0.012 });
}
})();
function drapeZ(x, y){
var z = 0;
for (var k = 0; k < waves.length; k++){
var w = waves[k];
z += w.amp * Math.sin(w.fx * x + w.fy * y + w.ph);
}
return z;
}
function idx(i, j){ return j * N + i; }
(function init(){
for (var j = 0; j < N; j++){
for (var i = 0; i < N; i++){
var x = (i / (N - 1) - 0.5) * W;
var y = (0.5 - j / (N - 1)) * H;
var id = idx(i, j) * 3;
home[id] = x; home[id + 1] = y; home[id + 2] = drapeZ(x, y);
pos[id] = home[id]; pos[id + 1] = home[id + 1]; pos[id + 2] = home[id + 2];
prev[id] = home[id]; prev[id + 1] = home[id + 1]; prev[id + 2] = home[id + 2];
}
}
})();
var constraints = [];
(function(){
function rest(a, b){
var dx = home[a*3] - home[b*3], dy = home[a*3+1] - home[b*3+1], dz = home[a*3+2] - home[b*3+2];
constraints.push([a, b, Math.sqrt(dx*dx + dy*dy + dz*dz)]);
}
for (var j = 0; j < N; j++){
for (var i = 0; i < N; i++){
if (i < N - 1) rest(idx(i, j), idx(i + 1, j));
if (j < N - 1) rest(idx(i, j), idx(i, j + 1));
}
}
})();
var geo = new THREE.PlaneGeometry(W, H, N - 1, N - 1);
var mat = new THREE.ShaderMaterial({
uniforms: { map: { value: makeTexture() } },
transparent: true,
side: THREE.DoubleSide,
vertexShader: [
'varying vec2 vUv; varying vec3 vN; varying vec3 vWp;',
'void main(){ vUv = uv; vN = normalize(normalMatrix * normal);',
' vec4 wp = modelMatrix * vec4(position, 1.0); vWp = wp.xyz;',
' gl_Position = projectionMatrix * viewMatrix * wp; }'
].join('\n'),
fragmentShader: [
'uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying vec3 vWp;',
'vec3 film(float x){',
' vec3 c1 = vec3(0.78,0.66,0.90); vec3 c2 = vec3(0.62,0.72,0.60);',
' vec3 c3 = vec3(0.85,0.78,0.95); vec3 c4 = vec3(0.55,0.44,0.72);',
' vec3 col = mix(c1, c2, smoothstep(0.0, 0.38, x));',
' col = mix(col, c3, smoothstep(0.38, 0.72, x));',
' col = mix(col, c4, smoothstep(0.72, 1.0, x));',
' return col; }',
'void main(){',
' vec3 tex = texture2D(map, vUv).rgb;',
' float lum = dot(tex, vec3(0.299, 0.587, 0.114));',
' float print = smoothstep(0.98, 0.72, lum);',
' vec3 V = normalize(cameraPosition - vWp);',
' vec3 Nn = normalize(vN);',
' float fres = pow(1.0 - abs(dot(Nn, V)), 2.0);',
' float filmX = fract(fres * 1.4 + Nn.x * 0.35 + Nn.y * 0.22);',
' vec3 holo = film(filmX);',
' vec3 L = normalize(vec3(0.4, 0.7, 0.8));',
' float diff = 0.72 + 0.38 * max(dot(Nn, L), 0.0);',
' vec3 base = tex * mix(0.80, 0.94, print) * diff;',
' base += holo * (0.06 + 0.10 * print);',
' base += holo * fres * 0.38;',
' float glint = pow(max(dot(reflect(-L, Nn), V), 0.0), 60.0);',
' base += (holo * 0.7 + 0.3) * glint * 0.55;',
' gl_FragColor = vec4(base, 0.96); }'
].join('\n')
});
var mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);
/* --- câmera: órbita suave, sem pan --- */
var camDist = 5.6, camDistT = 5.6;
var theta = 0.12, thetaT = 0.12, phi = 1.32, phiT = 1.32;
var parX = 0, parY = 0;
/* rolagem da página: o efeito acompanha o dedo/scroll, sem travar a página */
var scrollTarget = window.scrollY || 0, scrollYNow = scrollTarget;
window.addEventListener('scroll', function(){ scrollTarget = window.scrollY || 0; }, { passive: true });
/* --- interação: pegar, puxar, soltar com impulso --- */
var grabbing = false, grabI = -1, grabJ = -1;
var grabPoint = new THREE.Vector3(), grabVel = new THREE.Vector3();
var lastPtr = null, lastPtrTime = 0, lastTap = 0;
var raycaster = new THREE.Raycaster();
var ndc = new THREE.Vector2();
var dragPlane = new THREE.Plane();
function ptrNDC(e){
var r = canvas.getBoundingClientRect();
ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
}
function pointOnPlane(e){
ptrNDC(e);
raycaster.setFromCamera(ndc, camera);
var normal = new THREE.Vector3();
camera.getWorldDirection(normal);
dragPlane.setFromNormalAndCoplanarPoint(normal, new THREE.Vector3(0, 0, 0));
var out = new THREE.Vector3();
return raycaster.ray.intersectPlane(dragPlane, out) ? out : null;
}
function nearestParticle(p){
var best = -1, bd = Infinity, bi = 0, bj = 0;
for (var j = 0; j < N; j++){
for (var i = 0; i < N; i++){
var id = idx(i, j) * 3;
var dx = pos[id] - p.x, dy = pos[id + 1] - p.y, dz = pos[id + 2] - p.z;
var d = dx*dx + dy*dy + dz*dz;
if (d < bd){ bd = d; best = idx(i, j); bi = i; bj = j; }
}
}
return { id: best, i: bi, j: bj };
}
function resetCloth(){
for (var k = 0; k < count * 3; k++){ pos[k] = home[k]; prev[k] = home[k]; }
}
canvas.addEventListener('pointerdown', function(e){
var now = performance.now();
if (now - lastTap < 300){ resetCloth(); lastTap = 0; return; }
lastTap = now;
var p = pointOnPlane(e);
if (!p) return;
var near = nearestParticle(p);
grabbing = true; grabI = near.i; grabJ = near.j;
grabPoint.copy(p); grabVel.set(0, 0, 0);
lastPtr = { x: p.x, y: p.y, z: p.z }; lastPtrTime = now;
canvas.classList.add('grabbing');
try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
});
canvas.addEventListener('pointermove', function(e){
ptrNDC(e);
parX = ndc.x; parY = ndc.y;
if (!grabbing) return;
var p = pointOnPlane(e);
if (!p) return;
var now = performance.now();
var dt = Math.max((now - lastPtrTime) / 1000, 0.001);
grabVel.set((p.x - lastPtr.x) / dt, (p.y - lastPtr.y) / dt, (p.z - lastPtr.z) / dt);
if (grabVel.length() > 14) grabVel.setLength(14);
lastPtr = { x: p.x, y: p.y, z: p.z }; lastPtrTime = now;
grabPoint.copy(p);
});
function release(){
if (!grabbing) return;
grabbing = false;
canvas.classList.remove('grabbing');
for (var dj = -2; dj <= 2; dj++){
for (var di = -2; di <= 2; di++){
var i = grabI + di, j = grabJ + dj;
if (i < 0 || j < 0 || i >= N || j >= N) continue;
var wgt = Math.exp(-(di*di + dj*dj) / 3.2);
var id = idx(i, j) * 3;
prev[id]     = pos[id]     - grabVel.x * 0.016 * wgt;
prev[id + 1] = pos[id + 1] - grabVel.y * 0.016 * wgt;
prev[id + 2] = pos[id + 2] - grabVel.z * 0.016 * wgt;
}
}
}
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);
/* A rolagem da página NÃO é interceptada: a roda do mouse e o deslize
vertical no celular rolam o site normalmente, e o tecido apenas
reage ao movimento (ver scrollYNow no loop de animação). */
/* --- simulação: passo fixo de 60 Hz --- */
var simT = 0;
function step(){
simT += 1 / 60;
var bobA = reduceMotion ? 0 : Math.sin(simT * (Math.PI * 2 / 70)) * 0.05;
var drift = reduceMotion ? 0 : simT * 0.00006 * 60;
var i, j, id;
for (j = 0; j < N; j++){
for (i = 0; i < N; i++){
id = idx(i, j) * 3;
var hx = home[id], hy = home[id + 1], hz = home[id + 2];
var sway = reduceMotion ? 0 : Math.min(Math.abs(scrollYNow), 700) * 0.00045;
var tx = hx, ty = hy + bobA * Math.sin(hx * 0.7 + drift) + sway * 0.5 * Math.cos(hy * 0.7 + scrollYNow * 0.004), tz = hz + bobA * 0.6 * Math.cos(hx * 0.5 + hy * 0.4) + sway * Math.sin(hx * 0.9 + 1.3 + scrollYNow * 0.004);
var px = pos[id], py = pos[id + 1], pz = pos[id + 2];
var nx = px + (px - prev[id]) * 0.972 + (tx - px) * 0.012;
var ny = py + (py - prev[id + 1]) * 0.972 + (ty - py) * 0.012;
var nz = pz + (pz - prev[id + 2]) * 0.972 + (tz - pz) * 0.012;
prev[id] = px; prev[id + 1] = py; prev[id + 2] = pz;
pos[id] = nx; pos[id + 1] = ny; pos[id + 2] = nz;
}
}
if (grabbing){
var cid = idx(grabI, grabJ) * 3;
var offX = grabPoint.x - home[cid], offY = grabPoint.y - home[cid + 1], offZ = grabPoint.z - home[cid + 2];
for (var dj = -2; dj <= 2; dj++){
for (var di = -2; di <= 2; di++){
var ii = grabI + di, jj = grabJ + dj;
if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue;
var wgt = Math.exp(-(di*di + dj*dj) / 3.2);
var pid = idx(ii, jj) * 3;
var gx = home[pid] + offX, gy = home[pid + 1] + offY, gz = home[pid + 2] + offZ;
var f = 0.31 * wgt;
pos[pid]     += (gx - pos[pid]) * f;
pos[pid + 1] += (gy - pos[pid + 1]) * f;
pos[pid + 2] += (gz - pos[pid + 2]) * f;
}
}
}
for (var pass = 0; pass < 6; pass++){
for (var c = 0; c < constraints.length; c++){
var a = constraints[c][0] * 3, b = constraints[c][1] * 3, restLen = constraints[c][2];
var dx = pos[b] - pos[a], dy = pos[b + 1] - pos[a + 1], dz = pos[b + 2] - pos[a + 2];
var d = Math.sqrt(dx*dx + dy*dy + dz*dz) || 0.0001;
var diff = (d - restLen) / d * 0.5 * 0.22;
pos[a] += dx * diff; pos[a + 1] += dy * diff; pos[a + 2] += dz * diff;
pos[b] -= dx * diff; pos[b + 1] -= dy * diff; pos[b + 2] -= dz * diff;
}
for (i = 0; i < N; i++){
var tid = idx(i, 0) * 3;
pos[tid] = home[tid]; pos[tid + 1] = home[tid + 1]; pos[tid + 2] = home[tid + 2];
}
}
}
function syncGeometry(){
var attr = geo.attributes.position;
for (var k = 0; k < count * 3; k++) attr.array[k] = pos[k];
attr.needsUpdate = true;
geo.computeVertexNormals();
}
function resize(){
var w = hero.clientWidth, h = hero.clientHeight;
if (!w || !h) return;
renderer.setSize(w, h, false);
camera.aspect = w / h;
camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();
var running = true, last = performance.now(), acc = 0;
document.addEventListener('visibilitychange', function(){
running = !document.hidden;
last = performance.now();
});
function frame(now){
requestAnimationFrame(frame);
if (!running) return;
var dtMs = now - last; last = now;
acc += Math.min(dtMs, 100) / 1000;
var steps = 0;
while (acc >= 1 / 60 && steps < 3){ step(); acc -= 1 / 60; steps++; }
if (steps === 3) acc = 0;
syncGeometry();
scrollYNow += (scrollTarget - scrollYNow) * 0.085;
var scrollPar = reduceMotion ? 0 : Math.min(Math.abs(scrollYNow), 700) * 0.00035;
thetaT = 0.12 + parX * 0.30 + scrollPar + (reduceMotion ? 0 : Math.sin(now * 0.0001 * 0.30 * Math.PI * 2 * 10) * 0.02);
phiT = 1.32 - parY * 0.14 - scrollPar * 0.4;
theta += (thetaT - theta) * 0.084;
phi += (phiT - phi) * 0.084;
camDist += (camDistT - camDist) * 0.084;
camera.position.set(
camDist * Math.sin(phi) * Math.sin(theta),
camDist * Math.cos(phi),
camDist * Math.sin(phi) * Math.cos(theta)
);
camera.lookAt(0, 0, 0);
renderer.render(scene, camera);
}
requestAnimationFrame(frame);
} initCloth();