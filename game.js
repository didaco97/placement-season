(function(){
'use strict';

/* ================= textures ================= */
function tex(kind){
  var S = 32;
  var c = document.createElement('canvas'); c.width = c.height = S;
  var g = c.getContext('2d');
  function fill(col){ g.fillStyle = col; g.fillRect(0,0,S,S); }
  function px(col,x,y,w,h){ g.fillStyle = col; g.fillRect(x,y,w||1,h||1); }
  function noise(cols,n,maxW){
    for(var i=0;i<n;i++){ g.fillStyle = cols[(Math.random()*cols.length)|0];
      g.fillRect((Math.random()*S)|0, (Math.random()*S)|0, 1+((Math.random()*(maxW||2))|0), 1+((Math.random()*2)|0)); }
  }
  if(kind==='grass'){
    fill('#3f6b39');
    for(var i=0;i<22;i++) px(['#446f3c','#375e33','#4b7844','#32552e'][(Math.random()*4)|0], (Math.random()*S)|0, (Math.random()*S)|0, 3+((Math.random()*4)|0), 2);
    noise(['#4d7f47','#2e5129','#55824c','#3a6135'], 240, 2);
  } else if(kind==='path'){
    fill('#666b70');
    for(var j=0;j<4;j++){ px('#5f6469', 0, j*8, S, 1); }
    noise(['#6e7378','#61666b','#74797e','#5c6166'], 240, 3);
    px('#565b60', 12, 0, 1, S); px('#565b60', 24, 0, 1, S);
  } else if(kind==='concrete'){
    fill('#b9b5ac');
    noise(['#c4c0b7','#ada99f','#cbc7be'], 200, 3);
    for(var k=0;k<6;k++) px('#a5a199', (Math.random()*S)|0, (Math.random()*S)|0, 4, 1);
  } else if(kind==='brick'){
    fill('#8d4a3a');
    for(var by=0;by<S;by+=8){
      px('#6b3428', 0, by, S, 1);
      var off = (by/8)%2 ? 8 : 0;
      for(var bx=off; bx<S; bx+=16) px('#6b3428', bx, by, 1, 8);
      for(var bi=0;bi<8;bi++) px(['#9a5443','#7f4234','#a05a48','#874739'][(Math.random()*4)|0], (Math.random()*S)|0, by+1+((Math.random()*6)|0), 3, 2);
    }
    noise(['#9a5443','#7a3e31'], 60, 2);
  } else if(kind==='plaster'){
    fill('#cfc7b6');
    noise(['#d8d0bf','#c3baa9','#ded7c7','#bbb2a1'], 190, 3);
    for(var s=0;s<4;s++) px('#b8af9e', (Math.random()*S)|0, (Math.random()*S)|0, 6, 1);
  } else if(kind==='wood'){
    fill('#8a5f37');
    for(var wy=0;wy<S;wy+=7){ px('#6f4a29', 0, wy, S, 1); }
    for(var wg=0;wg<14;wg++) px(['#96693d','#7d5530','#a0713f'][(Math.random()*3)|0], (Math.random()*S)|0, (Math.random()*S)|0, 5, 1);
    noise(['#956a3e','#77512d'], 40, 2);
  } else if(kind==='metal'){
    fill('#9aa2ad');
    for(var my=0;my<S;my+=3) px('#8c949f', 0, my, S, 1);
    noise(['#a7afb9','#868e99'], 90, 2);
  } else if(kind==='screen'){
    fill('#0d1620');
    px('#123449', 2, 2, 28, 20);
    for(var sk=0;sk<9;sk++) px(['#2f7fa3','#57d68f','#3f9ec4'][(Math.random()*3)|0], 4+sk*3, 5+((Math.random()*13)|0), 2, 4+((Math.random()*6)|0));
    px('#57d68f', 4, 26, 20, 1);
  } else if(kind==='bed'){
    fill('#3d5a80');
    noise(['#46679b','#34506f','#4f74a8'], 120, 3);
    px('#2e4462', 0, 0, S, 2);
  } else if(kind==='cloth'){
    fill('#4b5563');
    noise(['#566173','#3f4854','#606c7e'], 120, 3);
  } else if(kind==='skin'){
    fill('#c9976f');
    noise(['#d3a077','#bd8a63'], 60, 2);
  } else if(kind==='board'){
    fill('#16241f');
    px('#1d3129', 1, 1, 30, 30);
    noise(['#233b31','#142019'], 50, 2);
    for(var ch=0;ch<10;ch++) px('#9fd7c0', 3+((Math.random()*24)|0), 5+((Math.random()*20)|0), 3, 1);
  } else if(kind==='glass'){
    fill('#7fa8c4');
    px('#93bcd6', 0, 0, S, 16);
    for(var gl=0;gl<6;gl++) px('#c3dced', (Math.random()*S)|0, (Math.random()*S)|0, 9, 1);
    px('#4d7288', 0, 0, S, 2); px('#4d7288', 0, 30, S, 2); px('#4d7288', 15, 0, 1, S);
  } else if(kind==='roof'){
    fill('#5b6068');
    for(var ry=0;ry<S;ry+=6){ px('#4a4f57', 0, ry, S, 1); }
    for(var rx=0;rx<S;rx+=8){ px('#4a4f57', rx, 0, 1, S); }
    noise(['#666b73','#4f545b'], 70, 2);
  } else if(kind==='door'){
    fill('#6b4a2e');
    px('#54381f', 0, 0, 3, S); px('#54381f', 29, 0, 3, S); px('#54381f', 0, 0, S, 3);
    px('#54381f', 6, 8, 20, 1); px('#54381f', 6, 18, 20, 1);
    noise(['#77522f','#5f4026'], 30, 2);
  } else if(kind==='leaf'){
    fill('#2f5c2b');
    for(var lf=0;lf<46;lf++){
      var lx=(Math.random()*S)|0, ly=(Math.random()*S)|0;
      px(['#3a7134','#27502a','#457f3a','#1f4523','#4c8a41'][(Math.random()*5)|0], lx, ly, 3+((Math.random()*4)|0), 3);
    }
    noise(['#386b32','#22491f','#4a8340'], 90, 2);
  } else if(kind==='hedge'){
    fill('#2f5329');
    for(var hi=0;hi<40;hi++) px(['#3a6233','#26461f','#456f3a'][(Math.random()*3)|0], (Math.random()*S)|0, (Math.random()*S)|0, 3, 3);
  } else if(kind==='stone'){
    fill('#a8a49b');
    noise(['#b2aea5','#9c988f','#b8b4ab'], 150, 3);
    px('#8d897f', 0, 16, S, 1);
  } else if(kind==='water'){
    fill('#3f7f96');
    noise(['#4b8ea6','#356f85','#57a0b8'], 160, 3);
  } else {
    fill('#888888');
  }
  var t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function textTex(text, bg, fg){
  var c = document.createElement('canvas'); c.width = 512; c.height = 128;
  var g = c.getContext('2d');
  g.fillStyle = bg || '#14232a'; g.fillRect(0,0,512,128);
  g.strokeStyle = '#9fb4bb'; g.lineWidth = 6; g.strokeRect(6,6,500,116);
  g.fillStyle = fg || '#eef4f2';
  g.font = 'bold 62px ui-monospace, Menlo, Consolas, monospace';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 256, 68);
  var t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  return t;
}

var MATS = {};
['grass','path','concrete','brick','plaster','wood','metal','screen','bed','cloth','skin','board','glass','roof','door','hedge','stone','water','leaf'].forEach(function(k){
  MATS[k] = new THREE.MeshLambertMaterial({ map: tex(k) });
});

/* ================= scene ================= */
var scene = new THREE.Scene();
scene.background = new THREE.Color(0xbcd6e8);
scene.fog = new THREE.Fog(0xc2d8e6, 46, 132);

var camera = new THREE.PerspectiveCamera(72, window.innerWidth/window.innerHeight, 0.08, 400);
var renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('app').insertBefore(renderer.domElement, document.getElementById('hud'));

(function(){
  var c = document.createElement('canvas'); c.width = 8; c.height = 256;
  var g = c.getContext('2d');
  var grad = g.createLinearGradient(0,0,0,256);
  grad.addColorStop(0.00, '#4d86bd');
  grad.addColorStop(0.42, '#7fb0d4');
  grad.addColorStop(0.70, '#b9d3e4');
  grad.addColorStop(1.00, '#dfe9ee');
  g.fillStyle = grad; g.fillRect(0,0,8,256);
  var t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  var sky = new THREE.Mesh(new THREE.SphereGeometry(300, 16, 12),
    new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite:false, fog:false }));
  scene.add(sky);
})();

var hemi = new THREE.HemisphereLight(0xcfe6ff, 0x4c5738, 0.55);
scene.add(hemi);
var sun = new THREE.DirectionalLight(0xfff1d6, 0.92);
sun.position.set(34, 52, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left = -46; sun.shadow.camera.right = 46;
sun.shadow.camera.top = 46; sun.shadow.camera.bottom = -46;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 140;
sun.shadow.bias = -0.0009;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);
sun.target.position.set(0, 0, 22);
var fill = new THREE.DirectionalLight(0xbcd4ee, 0.22);
fill.position.set(-30, 18, -20);
scene.add(fill);
scene.add(new THREE.AmbientLight(0xffffff, 0.13));

/* ================= world builder ================= */
var blockSets = {};
var colliders = [];
var interactables = [];
var npcs = [];

function block(mat, x, y, z){
  if(!blockSets[mat]) blockSets[mat] = [];
  blockSets[mat].push([x, y, z]);
}
function solid(mat, x, y, z){
  block(mat, x, y, z);
  colliders.push({ x1:x-0.5, z1:z-0.5, x2:x+0.5, z2:z+0.5 });
}
function slab(mat, cx, cz, w, d, y, h){
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS[mat]);
  m.position.set(cx, y + h/2, cz);
  m.receiveShadow = true;
  m.material.transparent = true;
  scene.add(m);
  LABELS.push(m);
  return m;
}
function prop(mat, x, y, z, w, h, d, action, label){
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS[mat]);
  m.position.set(x, y + h/2, z);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  if(action){ m.userData.action = action; m.userData.label = label; interactables.push(m); }
  return m;
}
function flatProp(col, x, y, z, w, h, d){
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: col }));
  m.position.set(x, y + h/2, z);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  return m;
}

function wallRun(mat, ax, az, bx, bz, h, gapAt, windows){
  var dx = Math.sign(bx-ax), dz = Math.sign(bz-az);
  var len = Math.abs(bx-ax) + Math.abs(bz-az);
  var gapIdx = -1, i;
  if(gapAt !== null && gapAt !== undefined){
    var best = 1e9;
    for(i=0;i<=len;i++){
      var c = dx ? (ax + dx*i) : (az + dz*i);
      if(Math.abs(c - gapAt) < best){ best = Math.abs(c - gapAt); gapIdx = i; }
    }
  }
  var runSeg = null, runStartGap = false;
  function flush(seg, padStart, padEnd){
    var horiz = seg[0] !== seg[2];
    var a1, a2;
    if(horiz){
      a1 = Math.min(seg[0], seg[2]) - padStart; a2 = Math.max(seg[0], seg[2]) + padEnd;
      colliders.push({ x1:a1, z1:Math.min(seg[1], seg[3]) - 0.55, x2:a2, z2:Math.max(seg[1], seg[3]) + 0.55 });
    } else {
      a1 = Math.min(seg[1], seg[3]) - padStart; a2 = Math.max(seg[1], seg[3]) + padEnd;
      colliders.push({ x1:Math.min(seg[0], seg[2]) - 0.55, z1:a1, x2:Math.max(seg[0], seg[2]) + 0.55, z2:a2 });
    }
  }
  for(i=0;i<=len;i++){
    var x = ax + dx*i, z = az + dz*i;
    var inGap = gapIdx >= 0 && (i === gapIdx || i === gapIdx + 1);
    if(!inGap){
      for(var y=0;y<h;y++){
        var win = windows && (y === 1 || y === 2) && (i % 5 === 2 || i % 5 === 3);
        block(win ? 'glass' : mat, x, y, z);
      }
      if(runSeg === null){ runSeg = [x, z, x, z]; runStartGap = (gapIdx >= 0 && i === gapIdx + 2); }
      else { runSeg[2] = x; runSeg[3] = z; }
    } else {
      if(runSeg !== null){
        flush(runSeg, runStartGap ? 0.1 : 0.55, 0.1);
        runSeg = null;
      }
      block(mat, x, h-1, z);
    }
  }
  if(runSeg !== null) flush(runSeg, runStartGap ? 0.1 : 0.55, 0.55);
}

function room(mat, x1, z1, x2, z2, door, h, floorMat){
  h = h || 4;
  var dSide = door ? door.side : null;
  var dAt = door ? door.at : null;
  wallRun(mat, x1, z1, x2, z1, h, dSide === '-z' ? dAt : null, dSide !== '-z');
  wallRun(mat, x1, z2, x2, z2, h, dSide === '+z' ? dAt : null, dSide !== '+z');
  wallRun(mat, x1, z1, x1, z2, h, dSide === '-x' ? dAt : null, dSide !== '-x');
  wallRun(mat, x2, z1, x2, z2, h, dSide === '+x' ? dAt : null, dSide !== '+x');
  for(var rx=x1; rx<=x2; rx++) for(var rz=z1; rz<=z2; rz++) block('roof', rx, h, rz);
  for(var tx=x1; tx<=x2; tx++){ block('roof', tx, h+1, z1); block('roof', tx, h+1, z2); }
  for(var tz=z1; tz<=z2; tz++){ block('roof', x1, h+1, tz); block('roof', x2, h+1, tz); }
  slab(floorMat || 'path', (x1+x2)/2, (z1+z2)/2, (x2-x1)+1, (z2-z1)+1, 0.08, 0.08).receiveShadow = true;
  var pl = new THREE.PointLight(0xffe9c8, 1.0, 26, 2);
  pl.position.set((x1+x2)/2, h - 0.6, (z1+z2)/2);
  scene.add(pl);
  var fix = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.5), new THREE.MeshBasicMaterial({ color: 0xfff4dc }));
  fix.position.set((x1+x2)/2, h - 0.12, (z1+z2)/2);
  scene.add(fix);
  return { x1:x1, z1:z1, x2:x2, z2:z2, h:h, door:door };
}

var LABELS = [];
function signOn(b, text, w){
  var side = b.door.side, at = b.door.at;
  var m = new THREE.Mesh(new THREE.PlaneGeometry(w || 4.4, 1.1),
    new THREE.MeshBasicMaterial({ map: textTex(text) }));
  var y = b.h - 0.35;
  if(side === '+x'){ m.position.set(b.x2 + 0.56, y, at + 0.5); m.rotation.y = Math.PI/2; }
  else if(side === '-x'){ m.position.set(b.x1 - 0.56, y, at + 0.5); m.rotation.y = -Math.PI/2; }
  else if(side === '+z'){ m.position.set(at + 0.5, y, b.z2 + 0.56); m.rotation.y = 0; }
  else { m.position.set(at + 0.5, y, b.z1 - 0.56); m.rotation.y = Math.PI; }
  scene.add(m);
  return m;
}

function boxR(mat, x, y, z, w, h, d, ry, rx){
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if(ry) m.rotation.y = ry;
  if(rx) m.rotation.x = rx;
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  return m;
}
var BARK = new THREE.MeshLambertMaterial({ color: 0x6b4a2c });
var BARK_D = new THREE.MeshLambertMaterial({ color: 0x543a22 });
function tree(x, z, s){
  s = s || 1;
  var t = Math.random();
  var kind = Math.floor(Math.random() * 3);
  var trunkH = (1.5 + t * 0.75) * s;
  /* trunk: flared base, tapered upper section */
  boxR(BARK_D, x, 0.12 * s, z, 0.56 * s, 0.24 * s, 0.56 * s, t * 0.4);
  boxR(BARK, x, 0.24 * s + trunkH * 0.3, z, 0.40 * s, trunkH * 0.6, 0.40 * s, 0);
  boxR(BARK, x, 0.24 * s + trunkH * 0.6 + trunkH * 0.2, z, 0.29 * s, trunkH * 0.4, 0.29 * s, 0);
  /* two branches reaching into the canopy */
  var by = trunkH * 0.74;
  boxR(BARK, x + 0.42 * s, by, z + 0.1 * s, 0.75 * s, 0.17 * s, 0.17 * s, 0.5, 0.42);
  boxR(BARK, x - 0.38 * s, by - 0.22 * s, z + 0.28 * s, 0.66 * s, 0.15 * s, 0.15 * s, -0.9, -0.38);
  if (kind === 1) {
    /* wide, spreading */
    leafBox(x, trunkH - 0.28 * s, z, 2.7 * s, 0.85 * s, 2.7 * s, 0.86 + t * 0.2);
    leafBox(x + 0.24 * s, trunkH + 0.52 * s, z - 0.18 * s, 2.1 * s, 0.8 * s, 2.1 * s, 0.96 + t * 0.2);
    leafBox(x - 0.16 * s, trunkH + 1.2 * s, z + 0.14 * s, 1.35 * s, 0.7 * s, 1.35 * s, 1.06 + t * 0.2);
  } else if (kind === 2) {
    /* tall, columnar */
    leafBox(x, trunkH - 0.3 * s, z, 1.7 * s, 1.0 * s, 1.7 * s, 0.86 + t * 0.2);
    leafBox(x + 0.1 * s, trunkH + 0.66 * s, z - 0.1 * s, 1.7 * s, 1.0 * s, 1.7 * s, 0.96 + t * 0.2);
    leafBox(x - 0.08 * s, trunkH + 1.62 * s, z + 0.06 * s, 1.2 * s, 0.9 * s, 1.2 * s, 1.06 + t * 0.2);
    leafBox(x + 0.05 * s, trunkH + 2.36 * s, z, 0.75 * s, 0.6 * s, 0.75 * s, 1.12 + t * 0.2);
  } else {
    /* rounded */
    leafBox(x, trunkH - 0.2, z, 2.0 * s, 0.95 * s, 2.0 * s, 0.86 + t * 0.2);
    leafBox(x + 0.2 * s, trunkH + 0.62 * s, z - 0.14 * s, 1.6 * s, 0.9 * s, 1.6 * s, 0.96 + t * 0.2);
    leafBox(x - 0.12 * s, trunkH + 1.34 * s, z + 0.1 * s, 1.05 * s, 0.8 * s, 1.05 * s, 1.06 + t * 0.2);
  }
  /* a couple of tufts so the silhouette is not a clean stack of cubes */
  var tufts = 2 + Math.floor(Math.random() * 2);
  for (var ti = 0; ti < tufts; ti++) {
    var ang = Math.random() * Math.PI * 2;
    var rad = (0.75 + Math.random() * 0.5) * s;
    var ts = (0.45 + Math.random() * 0.35) * s;
    leafBox(x + Math.cos(ang) * rad, trunkH + (0.1 + Math.random() * 0.7) * s, z + Math.sin(ang) * rad,
            ts, ts * 0.8, ts, 0.9 + Math.random() * 0.22);
  }
  if (Math.random() < 0.4) flatProp(0x39692f, x + 1.4 * s, 0, z + 0.9 * s, 0.7, 0.55, 0.7);
}
var LEAF_MATS = [];
(function(){
  for(var li=0; li<5; li++){
    var mm = new THREE.MeshLambertMaterial({ map: MATS.leaf.map });
    var v = 0.84 + li*0.07;
    mm.color = new THREE.Color(v, v*1.03, v*0.93);
    LEAF_MATS.push(mm);
  }
})();
function leafBox(x, y, z, w, h, d, tint){
  var idx = Math.min(4, Math.max(0, Math.round((tint - 0.86) / 0.055)));
  var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), LEAF_MATS[idx]);
  m.position.set(x, y + h/2, z);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  return m;
}
function bench(x, z, rot){
  var g = new THREE.Group();
  var seat = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.6), MATS.wood);
  seat.position.y = 0.45; seat.castShadow = true; g.add(seat);
  var back = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 0.1), MATS.wood);
  back.position.set(0, 0.72, -0.25); back.castShadow = true; g.add(back);
  [-0.8, 0.8].forEach(function(o){
    var leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.5), MATS.metal);
    leg.position.set(o, 0.22, 0); leg.castShadow = true; g.add(leg);
  });
  g.position.set(x, 0.08, z); g.rotation.y = rot || 0;
  scene.add(g);
}
function lamp(x, z){
  flatProp(0x545b64, x, 0, z, 0.18, 3.6, 0.18);
  flatProp(0x9aa2ad, x, 3.6, z, 0.5, 0.16, 0.5);
  var l = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.34), new THREE.MeshBasicMaterial({ color: 0xfff0c8 }));
  l.position.set(x, 3.52, z); scene.add(l);
}
function bin(x, z){
  flatProp(0x3f6b52, x, 0, z, 0.5, 0.85, 0.5);
  flatProp(0x2e5340, x, 0.85, z, 0.56, 0.08, 0.56);
}
function planter(x, z){
  flatProp(0x8a5f37, x, 0, z, 1.0, 0.5, 1.0);
  flatProp(0x39692f, x, 0.5, z, 0.8, 0.5, 0.8);
}
function hedgeRun(ax, az, bx, bz){
  var dx = Math.sign(bx-ax), dz = Math.sign(bz-az), i, len = Math.abs(bx-ax)+Math.abs(bz-az);
  for(i=0;i<=len;i++){ var x = ax+dx*i, z = az+dz*i; block('hedge', x, 0, z); block('hedge', x, 1, z); }
}


/* ================= cast ================= */
/* one table: change a name here and it changes everywhere */
var CAST = [
  { name:'Junior Michael Jackson', backwards:true },
  { name:'Johnny Sins', bald:true },
  { name:'Sharma Ji Ka Beta' },
  { name:'Roll Number One' },
  { name:'Chai Break Champ' },
  { name:'Attendance Bunk' },
  { name:'Placement Uncle' },
  { name:'HOD Sahab' },
  { name:'Panel Member No. 3' },
  { name:'Professor Full Marks' },
  { name:'The One Who Got Placed' },
  { name:'First Bench Frontbencher' }
];
var PLAYER_NAME = '';
try { PLAYER_NAME = (localStorage.getItem('ps3d.name') || '').trim().slice(0, 14); } catch(e){ PLAYER_NAME = ''; }
function resolveLine(t){
  if(PLAYER_NAME){
    return t.replace(/\{n\}/g, PLAYER_NAME);
  }
  var s = t.replace(/\s*\{n\}\s*/g, ' ');
  s = s.replace(/\s+([,.!?])/g, '$1').replace(/^\s*[,.]\s*/, '').replace(/\s{2,}/g, ' ').trim();
  if(!s) s = 'Hi.';
  return s.charAt(0).toUpperCase() + s.slice(1);
}
var GREETINGS = {
  'Junior Michael Jackson': ['Hee-hee, {n}.', '{n}, watch the feet.', 'Moonwalk, {n}?'],
  'Johnny Sins': ['Morning, {n}.', '{n}! Big fan.', 'Stay clean, {n}.'],
  'Sharma Ji Ka Beta': ['{n}, Sharma ji ka beta got placed.', 'You should study, {n}.', 'My son wakes at 4, {n}.'],
  'Roll Number One': ['Hi {n}, attendance?', '{n}, you are late.', 'Roll call, {n}.'],
  'Chai Break Champ': ['Chai, {n}?', '{n}, one cutting?', 'Five minutes, {n}.'],
  'Attendance Bunk': ['Shh, {n}.', '{n}, cover for me.', 'Not here, {n}.'],
  'Placement Uncle': ['Beta, {n}, any news?', '{n}, package kitna?', 'Apply everywhere, {n}.'],
  'HOD Sahab': ['{n}. Sign here.', 'Yes, {n}?', 'Make it quick, {n}.'],
  'Panel Member No. 3': ['Sit, {n}.', '{n}, tell me about yourself.', 'Any questions, {n}?'],
  'Professor Full Marks': ['{n}, marks are marks.', 'Good, {n}.', 'Next, {n}.'],
  'The One Who Got Placed': ['{n}, I got placed.', '{n}, 12 LPA.', '{n}, dream company.'],
  'First Bench Frontbencher': ['{n}, notes?', '{n}, page 42.', 'Shh, {n}.']
};
function makeTag(text, color){
  var W = 512, H = 96;
  var c = document.createElement('canvas'); c.width = W; c.height = H;
  var g = c.getContext('2d');
  g.fillStyle = color || 'rgba(12,17,22,0.82)';
  var r = 20;
  g.beginPath();
  g.moveTo(r,0); g.lineTo(W-r,0); g.quadraticCurveTo(W,0,W,r);
  g.lineTo(W,H-r); g.quadraticCurveTo(W,H,W-r,H);
  g.lineTo(r,H); g.quadraticCurveTo(0,H,0,H-r);
  g.lineTo(0,r); g.quadraticCurveTo(0,0,r,0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(150,180,190,0.55)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#eef4f6';
  var size = 40;
  do {
    g.font = 'bold ' + size + 'px ui-monospace, Menlo, Consolas, monospace';
    if(g.measureText(text).width <= W - 40) break;
    size -= 2;
  } while(size > 14);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, W/2, H/2 + 2);
  var t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  return t;
}
function makeSprite(tex, w, h){
  var m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  var sp = new THREE.Sprite(m);
  sp.scale.set(w, h, 1);
  return sp;
}

function person(x, z, yaw, kind, opts){
  var g = new THREE.Group();
  var isProf = kind === 'prof';
  var shirt = isProf ? 0xf7f8fa : 0xeaf0f7;
  var trouser = isProf ? 0x22262c : 0x243244;
  var skinC = 0xc9976f;
  var opts2 = opts || {};
  var hairC = isProf ? 0x3a3a3a : [0x241d16, 0x2f2118, 0x1d1a17][Math.floor(Math.random()*3)];
  function box(col, w, h, d, px, py, pz){
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: col }));
    m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
  }
  /* legs, shoes */
  var legs = [box(trouser, 0.18, 0.66, 0.21, -0.12, 0.36, 0), box(trouser, 0.18, 0.66, 0.21, 0.12, 0.36, 0)];
  box(0x14171c, 0.2, 0.09, 0.3, -0.12, 0.045, 0.04);
  box(0x14171c, 0.2, 0.09, 0.3, 0.12, 0.045, 0.04);
  /* torso: waist band, shirt, collar */
  box(trouser, 0.46, 0.12, 0.28, 0, 0.74, 0);
  box(shirt, 0.48, 0.54, 0.3, 0, 1.07, 0);
  box(isProf ? 0xdfe3e8 : 0xd7e2ef, 0.5, 0.08, 0.31, 0, 1.36, 0);
  /* arms with hands */
  var arms = [box(shirt, 0.14, 0.5, 0.16, -0.33, 1.1, 0), box(shirt, 0.14, 0.5, 0.16, 0.33, 1.1, 0)];
  box(skinC, 0.13, 0.14, 0.15, -0.33, 0.78, 0);
  box(skinC, 0.13, 0.14, 0.15, 0.33, 0.78, 0);
  /* tie */
  box(isProf ? 0x8a1f2a : 0x1f4e8a, 0.07, 0.26, 0.04, 0, 1.17, 0.155);
  box(isProf ? 0x8a1f2a : 0x1f4e8a, 0.15, 0.06, 0.05, 0, 1.31, 0.155);
  /* neck, head, hair */
  box(skinC, 0.14, 0.08, 0.14, 0, 1.42, 0);
  box(skinC, 0.32, 0.32, 0.3, 0, 1.56, 0);
  if(!opts2.bald){
    box(hairC, 0.34, 0.09, 0.32, 0, 1.75, 0);
    box(hairC, 0.34, 0.1, 0.06, 0, 1.66, -0.14);
  }
  /* face */
  var fc = document.createElement('canvas'); fc.width = 16; fc.height = 16;
  var fg = fc.getContext('2d');
  fg.fillStyle = '#c9976f'; fg.fillRect(0,0,16,16);
  fg.fillStyle = '#20262e'; fg.fillRect(3,5,3,2); fg.fillRect(10,5,3,2);
  fg.fillStyle = '#8d5b46'; fg.fillRect(6,11,4,1);
  if(isProf){ fg.fillStyle = '#2b2f36'; fg.fillRect(2,4,12,1); fg.fillRect(4,3,1,3); fg.fillRect(11,3,1,3); }
  var ft = new THREE.CanvasTexture(fc); ft.magFilter = THREE.NearestFilter; ft.minFilter = THREE.NearestFilter;
  var face = new THREE.Mesh(new THREE.PlaneGeometry(0.28,0.28), new THREE.MeshBasicMaterial({ map: ft }));
  face.position.set(0, 1.56, 0.152); g.add(face);
  /* student satchel */
  if(!isProf){
    box(0x2f3b4a, 0.26, 0.24, 0.1, 0.16, 1.02, -0.19);
    box(0x2f3b4a, 0.06, 0.4, 0.05, -0.1, 1.16, -0.16);
  }
  /* sleeve cuffs and shoe soles */
  box(isProf ? 0xdfe3e8 : 0xd7e2ef, 0.145, 0.06, 0.165, -0.33, 0.87, 0);
  box(isProf ? 0xdfe3e8 : 0xd7e2ef, 0.145, 0.06, 0.165, 0.33, 0.87, 0);
  box(0x0b0d11, 0.21, 0.03, 0.31, -0.12, 0.015, 0.04);
  box(0x0b0d11, 0.21, 0.03, 0.31, 0.12, 0.015, 0.04);
  /* lanyard with an ID card, the placement-drive uniform */
  box(0x2b3a4d, 0.05, 0.26, 0.02, -0.09, 1.26, 0.16);
  box(0x2b3a4d, 0.05, 0.26, 0.02, 0.09, 1.26, 0.16);
  box(0xf2f4f6, 0.15, 0.1, 0.02, 0, 1.06, 0.165);
  box(isProf ? 0x8a1f2a : 0x1f4e8a, 0.15, 0.02, 0.021, 0, 1.095, 0.166);
  g.position.set(x, 0.08, z); g.rotation.y = yaw || 0;
  scene.add(g);
  var nm = opts2.name || '';
  var bodyMeshes = g.children.slice();
  var tag = null, bubble = null;
  if(nm){
    tag = makeSprite(makeTag(nm), 1.15, 0.216);
    tag.position.set(0, 2.1, 0);
    g.add(tag);
    var lines = GREETINGS[nm] || ['Hi, {n}.'];
    var line = lines[Math.floor(Math.random()*lines.length)];
    bubble = makeSprite(makeTag(line, 'rgba(18,42,32,0.94)'), 1.55, 0.29);
    bubble.position.set(0, 2.46, 0);
    bubble.scale.set(0.01, 0.01, 1);
    bubble.visible = false;
    g.add(bubble);
  }
  npcs.push({ g:g, legs:legs, arms:arms, body:bodyMeshes, phase:Math.random()*6.28, path:null,
              name:nm, tag:tag, bubble:bubble, line:line, bubbleT:0, greet:0,
              backwards:!!opts2.backwards, baseYaw:(yaw||0), moon:0 });
  return g;
}
function walker(x, z, yaw, kind, ax, az, bx, bz, speed, opts){
  person(x, z, yaw, kind, opts);
  var n = npcs[npcs.length-1];
  n.path = { ax:ax, az:az, bx:bx, bz:bz, t:Math.random(), speed:speed || 0.06, dir:1 };
}
function updateNPCs(dt){
  dt = dt || 0.016;
  for(var i=0;i<npcs.length;i++){
    var n = npcs[i];
    var pdx = player.x - n.g.position.x, pdz = player.z - n.g.position.z;
    var pd = Math.sqrt(pdx*pdx + pdz*pdz);
    /* walk cycle */
    if(n.path && pd > 1.25){
      n.moon += dt * (n.backwards ? 4.2 : 5.2);
      var sw = Math.sin(n.moon) * 0.55;
      if(n.legs){ n.legs[0].rotation.x = sw; n.legs[1].rotation.x = -sw; }
      if(n.arms){ n.arms[0].rotation.x = -sw*0.8; n.arms[1].rotation.x = sw*0.8; }
      n.path.t += n.path.speed * n.path.dir * dt;
      if(n.path.t > 1){ n.path.t = 1; n.path.dir = -1; }
      if(n.path.t < 0){ n.path.t = 0; n.path.dir = 1; }
      n.g.position.x = n.path.ax + (n.path.bx - n.path.ax) * n.path.t;
      n.g.position.z = n.path.az + (n.path.bz - n.path.az) * n.path.t;
      var travel = Math.atan2((n.path.bx - n.path.ax) * n.path.dir, (n.path.bz - n.path.az) * n.path.dir) + Math.PI;
      n.g.rotation.y = n.backwards ? travel + Math.PI : travel;
    } else {
      n.moon += dt * 1.6;
      var idle = Math.sin(n.moon) * 0.06;
      if(n.legs){ n.legs[0].rotation.x = idle; n.legs[1].rotation.x = -idle; }
    }
    /* face the player when close, else return to base yaw */
    var dx = player.x - n.g.position.x, dz = player.z - n.g.position.z;
    var d = Math.sqrt(dx*dx + dz*dz);
    var want = d < 2.8 ? Math.atan2(dx, dz) : n.baseYaw;
    var cur = n.g.rotation.y;
    var diff = Math.atan2(Math.sin(want-cur), Math.cos(want-cur));
    n.g.rotation.y = cur + diff * Math.min(1, dt*4.5);
    if(n.backwards && d >= 2.8) n.g.rotation.y = want + Math.PI;
    /* greeting bubble */
    if(n.bubble){
      var show = d < 2.8;
      n.bubbleT += ((show ? 1 : 0) - n.bubbleT) * Math.min(1, dt*9);
      var sc = 0.2 + n.bubbleT * 0.8;
      if(n.bubbleT > 0.02){
        n.bubble.visible = true;
        n.bubble.scale.set(1.55*sc, 0.29*sc, 1);
        n.bubble.position.y = 2.46 + (1-sc) * 0.12;
      } else { n.bubble.visible = false; }
    }
    /* keep the camera out of a torso: nudge away, then fade the body at point blank */
    if(d < 0.8 && d > 0.0001){
      var need = 0.8 - d;
      var ux = dx / d, uz = dz / d;
      var okX = !collide(player.x + ux * need, player.z);
      var okZ = !collideZ(player.z + uz * need);
      if(okX && okZ){ player.x += ux * need; player.z += uz * need; }
      else if(okX){ player.x += ux * need; }
      else if(okZ){ player.z += uz * need; }
    }
    if(n.body){
      var bodyA = d < 0.95 ? 0 : (d < 1.75 ? (d - 0.95) / 0.8 : 1);
      for(var bi=0; bi<n.body.length; bi++){
        var bm = n.body[bi];
        if(!bm.material) continue;
        if(bodyA < 1 && !bm.material.transparent){ bm.material.transparent = true; }
        bm.material.opacity = bodyA;
        bm.visible = bodyA > 0.02;
      }
    }
    /* name tag: fades in with distance, hides point blank, and yields when two tags stack */
    if(n.tag){
      var a = d < 26 ? Math.max(0, Math.min(1, (26 - d) / 6)) : 0;
      if(d < 1.5) a = 0;
      var ts = 1 + (1 - Math.min(1, d/26)) * 0.16;
      n.tag.scale.set(1.15*ts, 0.216*ts, 1);
      n._tagA = a;
      n._tagD = d;
    }
  }
  /* second pass: drop the tag that sits behind another one */
  var shown = [];
  var order = npcs.slice().sort(function(p,q){ return (p._tagD||1e9) - (q._tagD||1e9); });
  for(var oi=0; oi<order.length; oi++){
    var on = order[oi];
    if(!on.tag) continue;
    var alpha = on._tagA || 0;
    if(alpha > 0.02){
      var tv = new THREE.Vector3(on.g.position.x, on.g.position.y + 2.1, on.g.position.z);
      tv.project(camera);
      var sx = (tv.x * 0.5 + 0.5) * window.innerWidth;
      var sy = (-tv.y * 0.5 + 0.5) * window.innerHeight;
      var pxu = window.innerHeight / (2 * (on._tagD || 1) * Math.tan(camera.fov * Math.PI / 360));
      var wpx = 1.15 * pxu, hpx = Math.max(14, 0.216 * pxu);
      var rect = { x1:sx - wpx/2, x2:sx + wpx/2, y1:sy - hpx/2, y2:sy + hpx/2 };
      for(var si=0; si<shown.length; si++){
        var q2 = shown[si];
        if(rect.x1 < q2.x2 && rect.x2 > q2.x1 && rect.y1 < q2.y2 && rect.y2 > q2.y1){
          alpha = Math.min(alpha, 0.12);
          break;
        }
      }
      if(alpha > 0.5) shown.push(rect);
    }
    on.tag.material.opacity = alpha;
    on.tag.visible = alpha > 0.02;
  }
}

/* world labels fade when they would land in the HUD band at the top of the screen */
function updateLabels(){
  if(!LABELS.length) return;
  var band = 104;
  for(var i=0;i<LABELS.length;i++){
    var m = LABELS[i];
    var v = new THREE.Vector3();
    m.getWorldPosition(v);
    v.y += 0.4;
    v.project(camera);
    var sx = (v.x * 0.5 + 0.5) * window.innerWidth;
    var sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
    var inBand = v.z < 1 && sy < band && sx > 0 && sx < window.innerWidth;
    var want = inBand ? 0.12 : 1;
    var cur = m.material.opacity === undefined ? 1 : m.material.opacity;
    m.material.opacity = cur + (want - cur) * 0.25;
    m.visible = m.material.opacity > 0.14;
  }
}

function applyPlayerName(name){
  PLAYER_NAME = (name || '').trim().slice(0, 14);
  for(var i=0;i<npcs.length;i++){
    var n = npcs[i];
    if(!n.bubble || !n.line) continue;
    if(n.bubble.material.map && n.bubble.material.map.dispose) n.bubble.material.map.dispose();
    n.bubble.material.map = makeTag(resolveLine(n.line), 'rgba(18,42,32,0.94)');
    n.bubble.material.needsUpdate = true;
  }
}

/* ================= campus ================= */
var ground = new THREE.Mesh(new THREE.PlaneGeometry(220,220), MATS.grass);
ground.rotation.x = -Math.PI/2;
ground.position.set(0, 0, 22);
ground.receiveShadow = true;
scene.add(ground);

slab('path', 0, 20, 6.4, 78, 0.02, 0.1);
slab('concrete', -3.5, 20, 0.5, 78, 0.04, 0.12);
slab('concrete', 3.5, 20, 0.5, 78, 0.04, 0.12);
slab('path', 0, 17.5, 26, 5.2, 0.03, 0.1);
slab('path', -9.5, 0, 14, 3.2, 0.03, 0.1);
slab('path', 7.6, 3, 10.4, 3.2, 0.03, 0.1);
slab('path', -17.5, 17, 5, 4.4, 0.03, 0.1);
slab('path', 17.5, 18, 5, 4.4, 0.03, 0.1);
slab('path', 0, 44, 12, 3.4, 0.03, 0.1);

slab('grass', -8.75, 31, 10.5, 14, 0.035, 0.08);
slab('grass', 8.75, 31, 10.5, 14, 0.035, 0.08);

var hostel    = room('plaster', -26, -6, -16, 4,  { side:'+x', at:0 }, 4, 'wood');
var placement = room('brick',    12, -2,  22, 8,  { side:'-x', at:3 }, 4, 'path');
var dept      = room('plaster', -26, 12, -16, 22, { side:'+x', at:17 }, 4, 'wood');
var classroom = room('brick',    12, 12,  24, 24, { side:'-x', at:18 }, 4, 'wood');
var interview = room('brick',    -6, 40,   4, 50, { side:'-z', at:0 }, 4, 'wood');

signOn(hostel, 'HOSTEL', 4.2);
signOn(placement, 'PLACEMENT CELL', 5.6);
signOn(dept, 'DEPARTMENT', 5.0);
signOn(classroom, 'CLASSROOM', 5.0);
signOn(interview, 'INTERVIEW', 4.6);

/* extra boards on the walls that face the main road */
(function(){
  function wallSign(text, x, y, z, rotY, w){
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w || 5.0, 1.15),
      new THREE.MeshBasicMaterial({ map: textTex(text) }));
    m.position.set(x, y, z); m.rotation.y = rotY; m.material.transparent = true;
    scene.add(m); LABELS.push(m);
  }
  wallSign('CLASSROOM', 18.0, 3.65, 11.44, Math.PI, 5.4);
  wallSign('DEPARTMENT', -21.0, 3.65, 11.44, Math.PI, 5.4);
  wallSign('HOSTEL', -21.0, 3.65, -6.56, Math.PI, 4.6);
  wallSign('PLACEMENT CELL', 17.0, 3.65, -2.56, Math.PI, 6.0);
})();

/* hostel interior */
slab('cloth', -21.0, -1.0, 4.2, 3.4, 0.09, 0.03);
prop('bed', -23.6, 0.08, -3.0, 2.2, 0.62, 1.2);
prop('bed', -20.6, 0.08, -3.0, 2.2, 0.62, 1.2);
prop('cloth', -20.6, 0.7, -3.5, 1.9, 0.24, 0.5);
prop('wood', -18.6, 0.08, -1.2, 0.6, 0.45, 0.6);
prop('wood', -18.6, 0.53, -1.2, 0.6, 0.6, 0.1);
prop('board', -25.7, 1.7, 1.0, 0.06, 1.0, 1.4);
prop('cloth', -22.4, 1.1, -5.6, 1.6, 0.9, 0.05);
flatProp(0x9aa2ad, -21.0, 3.35, -0.6, 1.6, 0.06, 1.6);
flatProp(0x6b7076, -21.0, 3.25, -0.6, 0.3, 0.12, 0.3);
prop('cloth', -23.6, 0.7, -3.5, 1.9, 0.24, 0.5);
prop('wood', -18.0, 0.08, -4.4, 1.9, 0.86, 0.8);
prop('cloth', -18.0, 0.08, -3.7, 0.6, 0.5, 0.5);
prop('wood', -21.0, 0.08, 2.0, 2.4, 0.9, 1.0);
var laptop = prop('metal', -21.0, 0.98, 1.9, 0.66, 0.05, 0.46, 'laptop', 'Open the laptop');
prop('screen', -21.0, 1.03, 2.12, 0.62, 0.38, 0.05);
prop('wood', -25.2, 0.08, 2.4, 0.9, 1.7, 0.6);
prop('board', -25.7, 1.6, -0.6, 0.06, 0.9, 1.8);
prop('cloth', -22.6, 0.08, 1.4, 0.7, 0.45, 0.7);
flatProp(0xfff0c8, -21.0, 3.1, 0.4, 0.5, 0.1, 0.5);

/* placement cell interior */
prop('wood', 17.4, 0.08, 1.0, 3.0, 0.95, 1.0);
var signin = prop('cloth', 16.2, 1.03, 0.7, 0.55, 0.4, 0.42, 'signin', 'Sign the register');
var terminal = prop('metal', 18.6, 1.03, 0.8, 0.72, 0.5, 0.42, 'apply', 'Apply at the terminal');
prop('screen', 18.6, 1.53, 1.0, 0.58, 0.36, 0.05);
prop('cloth', 15.0, 0.08, 4.6, 0.75, 0.5, 0.75);
prop('cloth', 19.4, 0.08, 4.8, 0.75, 0.5, 0.75);
prop('board', 21.7, 1.7, 5.0, 0.06, 1.2, 2.4);

/* classroom interior */
prop('board', 23.7, 1.5, 18.0, 0.08, 1.7, 4.0);
for(var r=0;r<2;r++){
  for(var cc=0;cc<3;cc++){
    var dz = r === 0 ? 14.9 : 20.7;
    prop('wood', 14.4+cc*2.5, 0.08, dz, 1.4, 0.75, 0.6);
    prop('cloth', 14.4+cc*2.5, 0.08, dz+0.85, 0.55, 0.5, 0.5);
  }
}
var testSeat = prop('cloth', 20.4, 0.08, 18.5, 0.75, 0.55, 0.75, 'test', 'Sit the assessment');

/* department interior */
prop('wood', -21.0, 0.08, 14.6, 2.8, 0.92, 1.1);
prop('cloth', -21.0, 1.0, 13.9, 0.65, 0.5, 0.65);
prop('cloth', -21.0, 0.08, 16.4, 0.8, 0.5, 0.8);
var profSign = prop('wood', -21.0, 1.0, 15.1, 0.7, 0.12, 0.4, 'prof', 'Ask the professor to sign');
prop('wood', -24.6, 0.08, 19.6, 1.4, 0.95, 0.7);
prop('board', -25.6, 1.7, 16.4, 0.06, 1.1, 2.2);

/* interview interior */
prop('wood', -1.0, 0.08, 48.2, 3.2, 0.9, 1.0);
prop('cloth', -1.0, 0.98, 48.6, 0.7, 0.5, 0.5);
prop('board', -5.7, 1.6, 45.5, 0.08, 1.6, 3.4);
var interviewSeat = prop('cloth', -1.0, 0.08, 45.6, 0.75, 0.55, 0.75, 'interview', 'Sit for the interview');
prop('wood', -4.6, 0.08, 43.0, 1.4, 0.9, 0.7);

/* people */
person(-21.0, 17.6, Math.PI, 'prof', { name:'HOD Sahab' });
person(17.2, 2.4, 0, 'student', { name:'Roll Number One' });
person(15.4, 6.2, Math.PI*0.5, 'student', { name:'Placement Uncle' });
person(19.6, 6.4, -Math.PI*0.5, 'student', { name:'Sharma Ji Ka Beta' });
person(22.4, 14.6, -Math.PI*0.5, 'student', { name:'First Bench Frontbencher' });
person(22.4, 18.0, -Math.PI*0.5, 'student', { name:'Attendance Bunk' });
person(22.4, 21.4, -Math.PI*0.5, 'student', { name:'Chai Break Champ' });
person(-1.0, 49.0, 0, 'prof', { name:'Panel Member No. 3' });
person(-4.0, 41.6, 0, 'student', { name:'The One Who Got Placed' });
walker(-2.2, 8, 0, 'student', -2.2, 4, -2.2, 14, 0.05, { name:'Junior Michael Jackson', backwards:true });
walker(2.2, 30, 0, 'student', 2.2, 24, 2.2, 38, 0.04, { name:'Johnny Sins', bald:true });
walker(-2.4, 36, 0, 'student', -2.4, 26, -2.4, 40, 0.035, { name:'Professor Full Marks' });

/* trees, benches, lamps, bins, planters */
var treeSpots = [
  [-5.4,-10],[-5.4,-2],[-5.4,6],[-5.4,13],[-5.4,26],[-5.4,34],[-5.4,42],[-5.4,50],
  [5.4,-10],[5.4,-2],[5.4,6],[5.4,13],[5.4,26],[5.4,34],[5.4,42],[5.4,50],
  [-15.0,7.5],[-15.0,-8.5],[11.0,10.5],[-28.5,8],[-28.5,24],[26.0,6],[26.0,26],
  [-13.5,29],[-13.5,36],[13.5,29],[13.5,36],[-8.0,24.5],[8.0,24.5],
  [-4.6,22],[4.6,22],[-9.0,41],[9.0,41],[-11.5,45],[11.5,45]
];
treeSpots.forEach(function(p, i){ tree(p[0], p[1], 0.85 + (i % 4) * 0.12); });

bench(-6.2, 29.6, Math.PI/2); bench(-6.2, 33.2, Math.PI/2);
bench(6.2, 29.6, -Math.PI/2); bench(6.2, 33.2, -Math.PI/2);
bench(-4.6, 12.4, Math.PI); bench(4.6, 24.2, 0);

[[-4.2,-8],[-4.2,4],[-4.2,14],[-4.2,26],[-4.2,38],[4.2,-8],[4.2,4],[4.2,14],[4.2,26],[4.2,38],[-4.2,50],[4.2,50]].forEach(function(p){ lamp(p[0], p[1]); });

bin(-15.2, 1.6); bin(11.2, 4.6); bin(-15.2, 18.6); bin(11.2, 19.6); bin(2.2, 39.2);
planter(-15.4, -1.4); planter(-15.4, 3.0); planter(11.4, 1.8); planter(11.4, 5.4);
planter(-15.4, 15.6); planter(11.4, 17.4); planter(-2.6, 39.4); planter(1.4, 39.4);

/* shrubs along the boundary */
for(var sh=0; sh<18; sh++){
  var sx = -28 + sh*3.2;
  flatProp(0x2f5c2b, sx, 0, -8.2, 1.1, 0.9, 1.1);
}
for(var sh2=0; sh2<14; sh2++){
  flatProp(0x35662f, -29.2, 0, -6 + sh2*4.2, 1.0, 0.8, 1.0);
  flatProp(0x2c5628, 29.2, 0, -6 + sh2*4.2, 1.0, 0.8, 1.0);
}

/* notice boards and cycle stand near the quad */
prop('wood', -4.4, 0, 22.4, 0.2, 2.0, 2.6);
prop('board', -4.4, 0.9, 22.4, 0.1, 1.2, 2.2);
prop('wood', 4.4, 0, 22.4, 0.2, 2.0, 2.6);
prop('board', 4.4, 0.9, 22.4, 0.1, 1.2, 2.2);
for(var bk=0;bk<5;bk++){
  flatProp(0x3a4552, 9.6 + bk*0.55, 0, 20.4, 0.14, 1.0, 0.5);
  flatProp(0x2b333d, 9.6 + bk*0.55, 0.0, 20.4, 0.5, 0.06, 0.14);
}

/* quad fountain */
flatProp(0x9aa2ad, -8.75, 0.03, 31, 3.4, 0.5, 3.4);
var water = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 3.0), MATS.water);
water.position.set(-8.75, 0.56, 31); scene.add(water);
flatProp(0x9aa2ad, -8.75, 0.5, 31, 0.5, 0.9, 0.5);

/* boundary hedge with a gate at the south */
hedgeRun(-30, -9, -3, -9); hedgeRun(3, -9, 30, -9);
hedgeRun(-30, 52, 30, 52);
hedgeRun(-30, -9, -30, 52); hedgeRun(30, -9, 30, 52);
colliders.push({ x1:-30.6, z1:-9.6, x2:-29.4, z2:52.6 });
colliders.push({ x1:29.4, z1:-9.6, x2:30.6, z2:52.6 });
colliders.push({ x1:-30.6, z1:-9.6, x2:-2.4, z2:-8.4 });
colliders.push({ x1:2.4, z1:-9.6, x2:30.6, z2:-8.4 });
colliders.push({ x1:-30.6, z1:51.4, x2:30.6, z2:52.6 });

/* clouds */
for(var c=0;c<14;c++){
  var cl = new THREE.Mesh(new THREE.BoxGeometry(7 + (c%3)*2, 1.1, 4.5),
    new THREE.MeshBasicMaterial({ color: 0xf7fbff }));
  cl.position.set(-90 + c*14, 34 + (c%4)*3, -20 + (c*17)%90);
  scene.add(cl);
}

/* build instanced meshes with per-block colour variation */
Object.keys(blockSets).forEach(function(mat){
  var list = blockSets[mat];
  var geo = new THREE.BoxGeometry(1,1,1);
  var im = new THREE.InstancedMesh(geo, MATS[mat], list.length);
  var m4 = new THREE.Matrix4();
  var col = new THREE.Color();
  for(var i=0;i<list.length;i++){
    m4.makeTranslation(list[i][0], list[i][1] + 0.5, list[i][2]);
    im.setMatrixAt(i, m4);
    var v = 0.88 + Math.random()*0.16;
    col.setRGB(v, v, v);
    if(im.setColorAt) im.setColorAt(i, col);
  }
  im.instanceMatrix.needsUpdate = true;
  if(im.instanceColor) im.instanceColor.needsUpdate = true;
  im.castShadow = true; im.receiveShadow = true;
  scene.add(im);
});


/* ================= minimap ================= */
(function(){
  var cv = document.getElementById('minimap');
  if(!cv) return;
  var g = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var MINX = -32, MAXX = 32, MINZ = -11, MAXZ = 55;
  var pad = 10;
  var sx = (W - pad*2) / (MAXX - MINX);
  var sz = (H - pad*2) / (MAXZ - MINZ);
  var s = Math.min(sx, sz);
  function mx(x){ return pad + (x - MINX) * s; }
  function my(z){ return H - pad - (z - MINZ) * s; }
  var rooms = [
    { x1:-26, z1:-6, x2:-16, z2:4,  label:'HOSTEL' },
    { x1:12,  z1:-2, x2:22,  z2:8,  label:'PLACE' },
    { x1:-26, z1:12, x2:-16, z2:22, label:'DEPT' },
    { x1:12,  z1:12, x2:24,  z2:24, label:'CLASS' },
    { x1:-6,  z1:40, x2:4,   z2:50, label:'INTERVIEW' }
  ];
  var roads = [
    { x1:-3.2, z1:-19, x2:3.2, z2:59 },
    { x1:-13, z1:14.9, x2:13, z2:20.1 },
    { x1:-16.5, z1:-1.6, x2:-2.5, z2:1.6 },
    { x1:2.5, z1:1.4, x2:12.5, z2:4.6 },
    { x1:-20, z1:14.8, x2:-13, z2:19.2 },
    { x1:13, z1:15.8, x2:20, z2:20.2 }
  ];
  var lawns = [
    { x1:-14, z1:24, x2:-3.5, z2:38 },
    { x1:3.5, z1:24, x2:14, z2:38 }
  ];
  function rect(r, fill, stroke){
    var x = mx(r.x1), y = my(r.z2), w = (r.x2-r.x1)*s, h = (r.z2-r.z1)*s;
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    if(stroke){ g.strokeStyle = stroke; g.lineWidth = 2; g.strokeRect(x, y, w, h); }
  }
  function draw(){
    g.clearRect(0,0,W,H);
    g.fillStyle = 'rgba(20,27,36,0.90)'; g.fillRect(0,0,W,H);
    lawns.forEach(function(r){ rect(r, '#24422a'); });
    roads.forEach(function(r){ rect(r, '#3d454e'); });
    rooms.forEach(function(r){
      rect(r, '#2f3f4b', '#71879a');
      g.fillStyle = '#e6f0f6';
      g.font = 'bold 12px ui-monospace, Menlo, monospace';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      var w = g.measureText(r.label).width;
      var cx = Math.max(w/2 + 5, Math.min(W - w/2 - 5, mx((r.x1+r.x2)/2)));
      var cy = my((r.z1+r.z2)/2);
      g.fillStyle = 'rgba(10,15,20,.72)';
      g.fillRect(cx - w/2 - 3, cy - 8, w + 6, 16);
      g.fillStyle = '#e6f0f6';
      g.fillText(r.label, cx, cy);
    });
    /* objective waypoint */
    if(WAYPOINT && state !== 'start'){
      var wx = mx(WAYPOINT.x), wy = my(WAYPOINT.z);
      var pulse = 0.55 + 0.45 * Math.sin(Date.now() / 320);
      g.beginPath(); g.arc(wx, wy, 7 + pulse * 4, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(245,184,67,' + (0.35 + pulse * 0.45).toFixed(2) + ')';
      g.lineWidth = 3; g.stroke();
      g.beginPath(); g.arc(wx, wy, 4, 0, Math.PI * 2);
      g.fillStyle = '#f5b843'; g.fill();
    }
    /* player */
    var px = mx(player.x), py = my(player.z);
    var fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    var ax = fx, ay = -fz;
    var len = Math.hypot(ax, ay) || 1; ax /= len; ay /= len;
    var nx = -ay, ny = ax;
    g.beginPath();
    g.moveTo(px + ax*15, py + ay*15);
    g.lineTo(px - ax*9 + nx*9, py - ay*9 + ny*9);
    g.lineTo(px - ax*9 - nx*9, py - ay*9 - ny*9);
    g.closePath();
    g.fillStyle = '#f5b843'; g.fill();
    g.strokeStyle = '#0d1014'; g.lineWidth = 2.5; g.stroke();
    /* north */
    g.fillStyle = '#8d97a6'; g.font = 'bold 14px ui-monospace, monospace';
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('N', 10, 20);
    g.beginPath(); g.moveTo(30, 13); g.lineTo(36, 24); g.lineTo(24, 24); g.closePath();
    g.fillStyle = '#8d97a6'; g.fill();
  }
  setTimeout(function(){
    setInterval(function(){
      try{ if(state !== 'start') draw(); }catch(e){}
    }, 160);
  }, 400);
})();

/* ================= player ================= */
var WAYPOINT = null;
var player = { x: -21.0, z: 0.4, y: 1.62, yaw: Math.PI, pitch: -0.05, r: 0.34 };
var keys = {};
var state = 'start';

function collide(nx, nz){
  var r = player.r;
  for(var i=0;i<colliders.length;i++){
    var c = colliders[i];
    if(nx + r > c.x1 && nx - r < c.x2 && player.z + r > c.z1 && player.z - r < c.z2) return true;
  }
  return false;
}
function collideZ(nz){
  var r = player.r;
  for(var i=0;i<colliders.length;i++){
    var c = colliders[i];
    if(player.x + r > c.x1 && player.x - r < c.x2 && nz + r > c.z1 && player.z - r < c.z2) return true;
  }
  return false;
}

/* ---------------- input ---------------- */
var isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
if(isTouch) document.body.classList.add('touch');

var canvas = renderer.domElement;
canvas.addEventListener('click', function(){
  if(state === 'play' && !isTouch && document.pointerLockElement !== canvas){ canvas.requestPointerLock(); }
});
document.addEventListener('pointerlockchange', function(){
  if(document.pointerLockElement !== canvas && state === 'play' && !isTouch){ showHint('Click to look around'); }
});
document.addEventListener('mousemove', function(e){
  if(document.pointerLockElement !== canvas) return;
  player.yaw -= e.movementX * 0.0022;
  player.pitch -= e.movementY * 0.0022;
  player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch));
});
window.addEventListener('keydown', function(e){
  keys[e.code] = true;
  if(e.code === 'KeyE' && state === 'play') useCurrent();
  if(e.code === 'Escape' && state === 'dialog') closeDialog();
});
window.addEventListener('keyup', function(e){ keys[e.code] = false; });

/* touch */
var stick = { active:false, id:null, dx:0, dy:0 };
var stickEl = document.getElementById('stick'), knob = document.getElementById('knob');
var lookEl = document.getElementById('look');
var lookId = null, lastLook = {x:0,y:0};
stickEl.addEventListener('touchstart', function(e){
  document.body.classList.add('stick-on');
  var t = e.changedTouches[0]; stick.active = true; stick.id = t.identifier;
  var r = stickEl.getBoundingClientRect(); stick.cx = r.left + r.width/2; stick.cy = r.top + r.height/2;
  e.preventDefault();
}, {passive:false});
stickEl.addEventListener('touchmove', function(e){
  for(var i=0;i<e.changedTouches.length;i++){
    var t = e.changedTouches[i];
    if(t.identifier !== stick.id) continue;
    var dx = t.clientX - stick.cx, dy = t.clientY - stick.cy;
    var mag = Math.min(1, Math.hypot(dx,dy)/44);
    var ang = Math.atan2(dy,dx);
    stick.dx = Math.cos(ang)*mag; stick.dy = Math.sin(ang)*mag;
    knob.style.transform = 'translate(' + (Math.cos(ang)*mag*32) + 'px,' + (Math.sin(ang)*mag*32) + 'px)';
  }
  e.preventDefault();
}, {passive:false});
function endStick(e){ stick.active = false; stick.dx = stick.dy = 0; knob.style.transform = ''; }
stickEl.addEventListener('touchend', endStick);
stickEl.addEventListener('touchcancel', endStick);
lookEl.addEventListener('touchstart', function(e){
  var t = e.changedTouches[0]; lookId = t.identifier; lastLook.x = t.clientX; lastLook.y = t.clientY;
}, {passive:true});
lookEl.addEventListener('touchmove', function(e){
  for(var i=0;i<e.changedTouches.length;i++){
    var t = e.changedTouches[i];
    if(t.identifier !== lookId) continue;
    player.yaw -= (t.clientX - lastLook.x) * 0.005;
    player.pitch -= (t.clientY - lastLook.y) * 0.005;
    player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch));
    lastLook.x = t.clientX; lastLook.y = t.clientY;
  }
  e.preventDefault();
}, {passive:false});
lookEl.addEventListener('touchend', function(){ lookId = null; });
document.getElementById('tapUse').addEventListener('click', function(){ if(state === 'play') useCurrent(); });
document.getElementById('prompt').addEventListener('click', function(){ if(state === 'play') useCurrent(); });

/* ---------------- ui ---------------- */
var el = function(id){ return document.getElementById(id); };
var G = { applied:false, signedIn:false, test:null, signed:false, interview:null, laptop:false, interviewed:false };

function setObjective(text, tx, tz){
  el('objText').textContent = text;
  WAYPOINT = (tx === undefined || tx === null) ? null : { x:tx, z:tz };
}
function counters(){
  el('cntApply').querySelector('b').textContent = G.applied ? '1' : '0';
  el('cntApply').classList.toggle('on', G.applied);
  var t = el('cntTest').querySelector('b');
  t.textContent = G.test === null ? '\u2013' : G.test + '/5';
  el('cntTest').classList.toggle('on', G.test !== null && G.test >= 3);
  var s = el('cntSign').querySelector('b');
  s.textContent = G.signed ? 'Yes' : '\u2013';
  el('cntSign').classList.toggle('on', G.signed);
}
var hintTimer = null;
var promptFor = null;
function placePrompt(mesh){
  var v = new THREE.Vector3();
  mesh.getWorldPosition(v);
  var bb = new THREE.Box3().setFromObject(mesh);
  v.y = bb.max.y + 0.18;
  v.project(camera);
  var x = (v.x * 0.5 + 0.5) * window.innerWidth;
  var y = (-v.y * 0.5 + 0.5) * window.innerHeight;
  var p = el('prompt');
  var halfW = (p.offsetWidth || 170) / 2 + 12;
  x = Math.max(halfW, Math.min(window.innerWidth - halfW, x));
  y = Math.max(74, Math.min(window.innerHeight - 120, y));
  p.style.left = Math.round(x) + 'px';
  p.style.top = Math.round(y) + 'px';
}
function showStartHint(text, ms){
  var h = el('hint');
  if(!h) return;
  h.textContent = text; h.classList.add('show');
  setTimeout(function(){ h.classList.remove('show'); }, ms || 6000);
}
function showHint(text, ms){
  var p = el('prompt'); el('promptText').textContent = text;
  p.style.left = '50%'; p.style.top = '76%';
  p.style.display = 'block';
  clearTimeout(hintTimer); hintTimer = setTimeout(function(){ if(!currentTarget) p.style.display = 'none'; }, ms || 1800);
}
function notify(title, body){
  el('notifTitle').textContent = title; el('notifBody').textContent = body;
  el('notif').classList.add('show');
  setTimeout(function(){ el('notif').classList.remove('show'); }, 7000);
}

function showDialog(title, text, opts){
  state = 'dialog';
  if(document.pointerLockElement) document.exitPointerLock();
  el('dlgTitle').textContent = title;
  el('dlgText').textContent = text;
  var box = el('dlgOpts'); box.innerHTML = '';
  (opts || [{label:'Continue', fn: closeDialog}]).forEach(function(o){
    var b = document.createElement('button');
    b.textContent = o.label;
    if(o.cls) b.className = o.cls;
    b.addEventListener('click', function(){ o.fn(); });
    box.appendChild(b);
  });
  el('dialog').classList.remove('hidden');
}
function closeDialog(){
  el('dialog').classList.add('hidden');
  if(state === 'dialog') state = 'play';
}

/* ---------------- interaction ---------------- */
var raycaster = new THREE.Raycaster();
raycaster.far = 3.4;
var currentTarget = null;

function updateTarget(){
  if(state !== 'play'){ currentTarget = null; el('prompt').style.display = 'none'; return; }
  var fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  var best = null, bestScore = -9;
  for(var i=0;i<interactables.length;i++){
    var m = interactables[i];
    var dx = m.position.x - player.x, dz = m.position.z - player.z;
    var d = Math.hypot(dx, dz);
    if(d > 3.0 || d < 0.001) continue;
    var dot = (dx/d)*fx + (dz/d)*fz;
    if(dot < 0.45) continue;
    var score = dot - d * 0.06;
    if(score > bestScore){ bestScore = score; best = m; }
  }
  currentTarget = best;
  if(best){
    el('promptText').textContent = best.userData.label;
    var p = el('prompt');
    p.style.display = 'block';
    placePrompt(best);
    if(promptFor !== best){
      promptFor = best;
      p.classList.remove('pop');
      void p.offsetWidth;
      p.classList.add('pop');
    }
  } else {
    promptFor = null;
    el('prompt').style.display = 'none';
  }
}
function useCurrent(){
  if(!currentTarget) return;
  var a = currentTarget.userData.action;
  if(a === 'laptop') useLaptop();
  else if(a === 'signin') useSignin();
  else if(a === 'apply') useApply();
  else if(a === 'test') useTest();
  else if(a === 'prof') useProf();
  else if(a === 'interview') useInterview();
}

/* ---------------- beats ---------------- */
function useLaptop(){
  if(G.laptop){
    showDialog('Your laptop', 'The drive notification is still open. The placement cell is across the path.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  G.laptop = true;
  showDialog('9:04 AM', 'You open the laptop. One tab, one form, one deadline.', [
    {label:'Check messages', cls:'good', fn:function(){
      closeDialog();
      setTimeout(function(){
        notify('Campus drive is live', 'TCS NQT at 11:00 in the classroom. Apply at the placement cell before 1 PM.');
        setObjective('Walk to the placement cell and sign the register.', 16.2, 2.5);
      }, 300);
    }}
  ]);
}
function useSignin(){
  if(!G.laptop){
    showDialog('Placement cell', 'The register is open, but you have not read the notification yet. Your hostel laptop has it.', [{label:'Back', fn:closeDialog}]);
    return;
  }
  if(G.signedIn){
    showDialog('Placement cell', 'Your name is already on the register. The terminal is next to it.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  G.signedIn = true; counters();
  showDialog('Signed in', 'Name, roll number, branch. The coordinator ticks you off without looking up.', [
    {label:'Go to the terminal', cls:'good', fn:function(){
      closeDialog(); setObjective('Apply at the terminal before 1 PM.', 18.6, 2.6);
    }}
  ]);
}
function useApply(){
  if(!G.signedIn){
    showDialog('Terminal', 'The terminal asks for a registered candidate. Sign the register first.', [{label:'Back', fn:closeDialog}]);
    return;
  }
  if(G.applied){
    showDialog('Terminal', 'Application submitted. The assessment link is live in the classroom.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  G.applied = true; counters();
  showDialog('Application submitted', 'TCS NQT. One form, four fields, and a wait you cannot shorten. The assessment opens in the classroom at 11:00.', [
    {label:'Walk to the classroom', cls:'good', fn:function(){
      closeDialog(); setObjective('Sit the assessment in the classroom.', 18.6, 18.5);
    }}
  ]);
}
function useTest(){
  if(!G.applied){
    showDialog('Classroom', 'The assessment is only for candidates who have applied. The terminal is in the placement cell.', [{label:'Back', fn:closeDialog}]);
    return;
  }
  if(G.test !== null){
    showDialog('Classroom', 'You scored ' + G.test + ' of 5. The department office needs the attendance form signed.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  startAssessment();
}
function useProf(){
  if(G.test === null){
    showDialog('Department office', 'The professor will sign once the assessment is done. That happens in the classroom.', [{label:'Back', fn:closeDialog}]);
    return;
  }
  if(G.signed){
    showDialog('Department office', 'Signed already. The interview room is at the end of the path.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  showDialog('Professor', '"Placement form? Which company, and what did you score?"', [
    {label:'"TCS NQT, ' + (G.test) + ' out of 5. Attendance attached."', cls:'good', fn:function(){
      G.signed = true; counters(); closeDialog();
      setObjective('Walk to the interview room.', -1.0, 43.8);
      setTimeout(function(){ notify('Form signed', 'The professor signs without looking up. Interview room, end of the path.'); }, 400);
    }},
    {label:'"I do not remember the score."', cls:'bad', fn:function(){
      closeDialog();
      showDialog('Professor', '"Find the score, then come back." He puts the pen down.', [{label:'Back', fn:closeDialog}]);
    }}
  ]);
}
function useInterview(){
  if(!G.signed){
    showDialog('Interview room', 'The panel is waiting for candidates whose forms are signed.', [{label:'Back', fn:closeDialog}]);
    return;
  }
  if(G.interviewed){
    showDialog('Interview room', 'The panel is done with you. Your score was ' + G.interview + ' of 3.', [{label:'Close', fn:closeDialog}]);
    return;
  }
  startInterview();
}

/* ---------------- assessment ---------------- */
var QS = [
  {q:'A train covers 240 km in 3 hours. What is its average speed?', o:['60 km/h','70 km/h','80 km/h','90 km/h'], a:2},
  {q:'If 5 machines make 5 parts in 5 minutes, how long do 100 machines take to make 100 parts?', o:['5 minutes','20 minutes','100 minutes','1 minute'], a:0},
  {q:'Which structure gives O(1) average lookup by key?', o:['Sorted array','Hash map','Linked list','Stack'], a:1},
  {q:'2, 6, 12, 20, 30, ?', o:['36','40','42','44'], a:2},
  {q:'A price is raised by 25% and then discounted by 20%. The final price is:', o:['5% higher','Exactly the same','2% lower','20% lower'], a:1}
];
var A = { i:0, score:0, left:90, timer:null };

function startAssessment(){
  state = 'assess';
  if(document.pointerLockElement) document.exitPointerLock();
  A.i = 0; A.score = 0; A.left = 90;
  el('assess').classList.remove('hidden');
  renderQuestion();
  clearInterval(A.timer);
  A.timer = setInterval(function(){
    A.left--;
    var m = Math.floor(A.left/60), s = A.left % 60;
    el('aTimer').textContent = m + ':' + (s<10?'0':'') + s;
    el('aTimer').style.color = A.left <= 20 ? '#ef5f52' : '#f5b843';
    if(A.left <= 0) finishAssessment();
  }, 1000);
  el('aTimer').textContent = '1:30';
}
function renderQuestion(){
  var q = QS[A.i];
  el('aProg').textContent = 'Question ' + (A.i+1) + ' of ' + QS.length;
  el('aQ').textContent = q.q;
  var box = el('aOpts'); box.innerHTML = '';
  q.o.forEach(function(text, idx){
    var b = document.createElement('button');
    b.textContent = text;
    b.addEventListener('click', function(){
      if(idx === q.a) A.score++;
      A.i++;
      if(A.i >= QS.length) finishAssessment(); else renderQuestion();
    });
    box.appendChild(b);
  });
}
function finishAssessment(){
  clearInterval(A.timer);
  el('assess').classList.add('hidden');
  if(G.test === null){ G.test = A.score; }
  state = 'play';
  counters();
  setObjective('Take the attendance form to the department office.', -21.0, 13.2);
  showDialog('Assessment submitted', 'You scored ' + A.score + ' out of 5. The screen closes before you can read the breakdown. The department office needs the attendance form signed.', [
    {label:'Walk to the department office', cls:'good', fn: closeDialog}
  ]);
}

/* ---------------- interview ---------------- */
var IQ = [
  {q:'Tell me about yourself.', best:0, o:[
    'Start with the project you are proudest of, then why this role.',
    'List every technology you have ever touched.',
    'Say you are nervous and ask to skip.']},
  {q:'Why should we hire you?', best:1, o:[
    'Say you are hard-working and quick to learn.',
    'Point to something you built, and what it did.',
    'Say you will do whatever is asked.']},
  {q:'Do you have any questions for us?', best:2, o:[
    'Ask whether the role converts to full time.',
    'Say no, and thank them for their time.',
    'Ask what the team needs done in its first six months.']}
];
var I = { i:0, score:0 };

function speak(n, text){
  try{
    var a = new Audio('audio/q' + n + '.mp3');
    var fell = false;
    function fallback(){ if(fell) return; fell = true; if(window.speechSynthesis){ var u = new SpeechSynthesisUtterance(text); u.rate = 0.95; speechSynthesis.speak(u); } }
    a.onerror = fallback;
    var p = a.play(); if(p && p.catch) p.catch(fallback);
  }catch(e){ }
}
function startInterview(){
  I.i = 0; I.score = 0;
  askInterview();
}
function askInterview(){
  var q = IQ[I.i];
  speak(I.i+1, q.q);
  state = 'dialog';
  if(document.pointerLockElement) document.exitPointerLock();
  el('dlgTitle').textContent = 'Panel \u00b7 question ' + (I.i+1) + ' of ' + IQ.length;
  el('dlgText').textContent = '"' + q.q + '"';
  var box = el('dlgOpts'); box.innerHTML = '';
  q.o.forEach(function(text, idx){
    var b = document.createElement('button');
    b.textContent = text;
    b.addEventListener('click', function(){
      if(idx === q.best) I.score++;
      I.i++;
      if(I.i >= IQ.length){
        el('dialog').classList.add('hidden');
        G.interview = I.score; G.interviewed = true;
        state = 'play';
        finishDay();
      } else { askInterview(); }
    });
    box.appendChild(b);
  });
  el('dialog').classList.remove('hidden');
}

/* ---------------- end ---------------- */
function finishDay(){
  state = 'end';
  if(document.pointerLockElement) document.exitPointerLock();
  var passed = G.applied && (G.test !== null && G.test >= 3) && G.signed && G.interview >= 2;
  var lines = [];
  if(!G.applied) lines.push('you never got the application in');
  if(G.test === null) lines.push('you never sat the assessment');
  else if(G.test < 3) lines.push('the assessment score was under the cut');
  if(!G.signed) lines.push('the form went unsigned');
  if(G.interview < 2) lines.push('the panel did not bite');

  el('endKick').textContent = passed ? 'The day held' : 'The day got away';
  el('endTitle').textContent = passed ? 'You made it through the drive' : 'Not this one';
  el('endLine').textContent = passed
    ? 'Application in, assessment cleared, form signed, panel faced. Nothing dramatic, nothing broken. Tomorrow the queue refills.'
    : 'One day, one drive, and ' + (lines.length ? lines.join(', ') : 'no clean ending') + '. The next drive opens in a week.';

  var stats = [
    ['Application', G.applied ? 'Sent' : 'None', G.applied ? 'ok' : 'bad'],
    ['Assessment', G.test === null ? '\u2013' : G.test + '/5', (G.test !== null && G.test >= 3) ? 'ok' : 'bad'],
    ['Form signed', G.signed ? 'Yes' : 'No', G.signed ? 'ok' : 'bad'],
    ['Interview', G.interview === null ? '\u2013' : G.interview + '/3', (G.interview >= 2) ? 'ok' : 'bad']
  ];
  var box = el('endStats'); box.innerHTML = '';
  stats.forEach(function(s){
    var d = document.createElement('div');
    d.className = 'st' + (s[2] ? ' ' + s[2] : '');
    var a = document.createElement('span'); a.textContent = s[0];
    var b = document.createElement('b'); b.textContent = s[1];
    d.appendChild(a); d.appendChild(b); box.appendChild(d);
  });
  el('end').classList.remove('hidden');
}

/* ---------------- loop ---------------- */
var clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  var dt = Math.min(0.05, clock.getDelta());
  if(state === 'play'){
    var fwd = 0, side = 0;
    if(keys['KeyW'] || keys['ArrowUp']) fwd += 1;
    if(keys['KeyS'] || keys['ArrowDown']) fwd -= 1;
    if(keys['KeyA'] || keys['ArrowLeft']) side -= 1;
    if(keys['KeyD'] || keys['ArrowRight']) side += 1;
    if(stick.active){ fwd -= stick.dy; side += stick.dx; }
    var len = Math.hypot(fwd, side);
    if(len > 0.08){
      var sp = 4.4 * dt / Math.max(1, len);
      var sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
      var nx = player.x + (-sin*fwd + cos*side) * sp;
      var nz = player.z + (-cos*fwd - sin*side) * sp;
      if(!collide(nx, player.z)) player.x = nx;
      if(!collideZ(nz)) player.z = nz;
      player.x = Math.max(-29, Math.min(29, player.x));
      player.z = Math.max(-8, Math.min(51, player.z));
    }
  }
  camera.position.set(player.x, player.y, player.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  updateTarget();
  updateNPCs(dt);
  updateLabels();
  renderer.render(scene, camera);
}

window.addEventListener('resize', function(){
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

var nameField = el('playerName');
try { nameField.value = localStorage.getItem('ps3d.name') || ''; } catch(e){}
nameField.addEventListener('keydown', function(ev){ if(ev.key === 'Enter'){ ev.preventDefault(); el('startBtn').click(); } });
el('startBtn').addEventListener('click', function(){
  var raw = (nameField.value || '').replace(/[<>&]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  try { localStorage.setItem('ps3d.name', raw); } catch(e){}
  applyPlayerName(raw);
  el('start').classList.add('hidden');
  state = 'play';
  counters();
  setObjective('Check your laptop in the hostel room.', -21.0, 0.4);
  showStartHint(isTouch ? 'Left thumb to walk, drag to look, tap USE' : 'WASD to walk, mouse to look, E to use', 6500);
  if(!isTouch) canvas.requestPointerLock();
});
el('againBtn').addEventListener('click', function(){ location.reload(); });

window.PS3D = { applyPlayerName:applyPlayerName, npcs:npcs, scene:scene, player:player, G:G, state:function(){ return state; }, go:function(x,z,yaw){ player.x=x; player.z=z; if(yaw!==undefined) player.yaw=yaw; }, target:function(){ return currentTarget ? currentTarget.userData.action : null; }, use:useCurrent, set:function(k,v){ G[k]=v; } };
counters();
frame();
})();
