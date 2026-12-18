/* global THREE */
(() => {
  'use strict';
  const canvas = document.querySelector('#view');
  const notice = document.querySelector('#notice');
  const controls = document.querySelector('.views');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    notice.hidden = false;
    notice.textContent = '無法啟動 WebGL。請確認瀏覽器的硬體加速設定，或換用支援 WebGL 的瀏覽器。';
    controls.hidden = true;
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 90);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  else renderer.outputEncoding = THREE.sRGBEncoding;

  scene.add(new THREE.HemisphereLight(0xfff2d9, 0x8379a4, 1.8));
  const sun = new THREE.DirectionalLight(0xffd58c, 2.05);
  sun.position.set(-6, 10, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 28 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  // The already-rendered shadow map stays fixed; all animated details are tiny.
  const materials = new Map();
  function material(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    return materials.get(color);
  }
  function group(x = 0, y = 0, z = 0, parent = scene) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function mesh(geo, finish, x, y, z, parent = scene, shadow = true) {
    const obj = new THREE.Mesh(geo, typeof finish === 'number' ? material(finish) : finish);
    obj.position.set(x, y, z);
    obj.castShadow = shadow;
    obj.receiveShadow = shadow;
    parent.add(obj);
    return obj;
  }
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const sphere = new THREE.IcosahedronGeometry(1, 1);
  const box = (w, h, d, c, x, y, z, p, shadow) => {
    const o = mesh(unit, c, x, y, z, p, shadow);
    o.scale.set(w,h,d);
    return o;
  };
  const ellipsoid = (w, h, d, c, x, y, z, p, shadow) => {
    const o = mesh(sphere, c, x, y, z, p, shadow);
    o.scale.set(w,h,d);
    return o;
  };
  const cylinder = (r, rb, h, c, x, y, z, p, sides = 16, shadow) =>
    mesh(new THREE.CylinderGeometry(r, rb, h, sides), c, x, y, z, p, shadow);
  const ring = (r, tube, c, x, y, z, p, shadow) =>
    mesh(new THREE.TorusGeometry(r, tube, 8, 32), c, x, y, z, p, shadow);
  const v = (x,y,z) => new THREE.Vector3(x,y,z);
  const TAU = Math.PI * 2;
  let randomState = 263;
  const random = () => (randomState = (Math.imul(1664525,randomState) + 1013904223) >>> 0) / 4294967296;
  const bark = 0x664231, timber = 0x9a6d47, dark = 0x483b35, moss = 0x91a269;
  const ivory = 0xf6ddad, roof = 0x4f515d, toriiRed = 0xb84b39;
  const stone = 0xa5a391, gold = 0xd3ac50;

  // The layered plinth leaves all four sides visible as a miniature object.
  box(12, .18, 10.9, 0x523f34, 0,-.58,0);
  box(11.96, .44, 10.86, 0x92704f, 0,-.27,0);
  box(11.97, .10, 10.87, 0xc49b68, 0,.00,0);
  box(11.97, .13, 10.87, moss, 0,.105,0);
  for (let i=0;i<19;i++) {
    const x=-5.65+i*.61;
    box(.12+random()*.34,.04+random()*.06,.026, i%2 ? 0xb28c68 : 0x735748,x,-.29+random()*.27,5.435,scene,false);
  }
  // Brass specimen label and mounting studs.
  box(1.61,.31,.025,0x6d4d35,0,-.27,5.453);
  box(1.50,.25,.029,0xb99054,0,-.27,5.467);
  for (const x of [-.66,.66]) ellipsoid(.036,.038,.023,0x604337,x,-.27,5.496);

  const studio = group(-2.61,.16,-1.43);
  box(4.56,.27,3.59,0x86614a,0,.14,0,studio);
  box(4.72,.11,3.75,0xbc9160,0,.33,0,studio);
  for (let i=0;i<15;i++) {
    box(.262,.031,3.65,i%3===0?0xad7b52:0xc19364, -1.85+i*.264,.398,0,studio);
  }
  // The walls and roof are deliberately cut away toward the default viewpoint.
  box(4.22,1.98,.12,ivory,0,1.39,-1.69,studio);
  box(.12,1.98,2.5,ivory,2.05,1.39,-.52,studio);
  for (const [x,z] of [[-2.08,-1.65],[2.05,-1.65],[2.05,1.55],[-2.08,1.55],[-1.43,-1.65],[.53,-1.65]]) {
    box(.14,2.14,.14,bark,x,1.43,z,studio);
  }
  for (const y of [.78,2.35]) {
    box(4.32,.11,.14,bark,0,y,-1.61,studio);
    box(.14,.11,2.7,bark,2.05,y,-.35,studio);
  }
  box(4.6,.13,.15,dark,0,2.40,-.05,studio);
  for (let i=0;i<9;i++) box(.12,.12,2,bark,-2.08+i*.52,2.45,-1,studio);
  box(4.66,.15,1.50,roof,0,2.62,-1.40,studio).rotation.x = -.29;
  box(4.66,.14,.75,roof,0,2.70,-.35,studio).rotation.x = .29;
  box(4.82,.15,.16,0x343847,0,2.84,-.72,studio);
  for (let i=0;i<22;i++) {
    const x=-2.26+i*.215;
    box(.06,.045,1.49,0x696675,x,2.701,-1.40,studio).rotation.x = -.29;
    box(.06,.039,.74,0x696675,x,2.776,-.35,studio).rotation.x = .29;
  }
  for (let i=0;i<3;i++) {
    box(1.36,.075,1.11,i%2?0xb3b487:0xc1bb8d,-.65+i*.69,.443,.57,studio);
    box(.045,.084,1.13,0x557566,-1.31+i*.69,.45,.57,studio);
  }
  box(1.05,.10,.45,timber,-.32,.22,2.00,studio);
  box(1.11,.11,.39,timber,-.32,.12,2.28,studio);
  box(1.05,.052,.31,stone,-.32,.04,2.59,studio);
  // Shoji panels, a shallow bookshelf and illustrated easel.
  for (let i=0;i<4;i++) {
    const sx= -.53+i*.42;
    box(.39,.89,.033,0xffecc1,sx,1.62,-1.615,studio);
    for (const dz of [-.196,0,.196]) box(.035,.90,.048,bark,sx+dz,1.62,-1.588,studio);
    for (let j=0;j<4;j++) box(.43,.025,.044,bark,sx,1.24+j*.25,-1.586,studio);
  }
  box(.72,1.08,.41,dark,1.62,.96,-.89,studio);
  for (let j=0;j<3;j++) {
    box(.68,.045,.42,timber,1.62,.57+j*.32,-.866,studio);
    for (let i=0;i<5;i++) box(.084,.12+random()*.12,.21,[0xbb624e,0x67877c,0xd5ac65][(i+j)%3],1.37+i*.11,.69+j*.32,-.77,studio);
  }
  const easel = group(-1.45,.42,.46,studio);
  easel.rotation.y = .18;
  box(.065,.88,.07,bark,-.27,.44,.04,easel).rotation.z=-.16;
  box(.065,.88,.07,bark,.27,.44,.04,easel).rotation.z=.16;
  box(.67,.04,.18,timber,0,.39,.16,easel);
  box(.63,.59,.07,ivory,0,.71,.14,easel).rotation.x=-.14;
  box(.46,.12,.019,0x97b196,0,.56,.202,easel);
  box(.20,.049,.024,toriiRed,0,.71,.191,easel);
  for (const x of [-.068,.068]) box(.025,.17,.021,toriiRed,x,.63,.197,easel);
  box(.81,.08,.58,timber,.87,.67,.79,studio);
  for (const [x,z] of [[.55,.58],[1.17,.58],[.55,.99],[1.17,.99]]) box(.072,.24,.072,bark,x,.54,z,studio);
  ellipsoid(.14,.12,.13,0x607d70,.73,.84,.73,studio);
  cylinder(.065,.049,.074,ivory,1.05,.75,.91,studio,9);
  cylinder(.058,.044,.065,ivory,1.06,.75,.65,studio,9);
  for (const [x,z] of [[.88,1.24],[1.42,.80]]) box(.38,.067,.30,0xbd7861,x,.46,z,studio);
  // Armillary sphere, star core, and small orbiting planets.
  const globe = group(-.15,.42,-.40,studio);
  cylinder(.26,.34,.12,bark,0,.075,0,globe);
  cylinder(.12,.13,.57,gold,0,.37,0,globe);
  const axis = group(0,.93,0,globe);
  ring(.44,.025,gold,0,0,0,axis).rotation.x=Math.PI/2;
  ring(.48,.021,gold,0,0,0,axis).rotation.y=.55;
  ring(.46,.019,gold,0,0,0,axis).rotation.set(.55,-.7,0);
  const orb = new THREE.MeshBasicMaterial({color:0x8ee8fb});
  ellipsoid(.205,.205,.205,orb,0,0,0,axis,false);
  ellipsoid(.255,.255,.255,new THREE.MeshBasicMaterial({color:0x78dbef,transparent:true,opacity:.18,depthWrite:false}),0,0,0,axis,false);
  const planets = [0xe9ab66,0xe2f7ff,0x82b7db].map((color,i) => ellipsoid(.043,.043,.043,color,.36,0,i*.12,axis,false));
  cylinder(.06,.065,.32,0x77714b,1.59,1.1,1.7,studio).rotation.z=.45;

  // Shrine terraces, connected stairway and an open-front torii.
  const shrine = group(3.0,.16,-2.67);
  box(3.23,.55,3.67,0x7e7a66,0,.27,0,shrine);
  box(3.30,.12,3.73,0xb7ad8b,0,.60,0,shrine);
  for (let j=0;j<3;j++) for(let i=0;i<7;i++){
    const x=-1.41+.46*i+(j%2?.095:0);
    box(.40,.113,.06,[0x9d9882,0x9e9c85,0xbbb39a][(i+j)%3],x,.13+.156*j,1.851,shrine);
  }
  for(let i=0;i<6;i++) box(1.21,.10,.32,i%2?0xaba893:0xb6b29c,0,.607-i*.10,2.0+i*.302,shrine);
  box(2.14,.17,2.05,0x9d7a58,0,.73,-.21,shrine);
  box(1.70,1.06,1.53,bark,0,1.32,-.47,shrine);
  box(1.67,.86,.06,ivory,0,1.35,.316,shrine);
  box(.71,.89,.064,0x3c4240,0,1.30,.363,shrine);
  box(.35,.041,.34,0xc7965c,0,1.18,.42,shrine);
  cylinder(.13,.13,.037,gold,0,1.45,.431,shrine).rotation.x=Math.PI/2;
  for(const x of [-.86,.86,-.38,.38]) box(.10,1.17,.12,toriiRed,x,1.35,.43,shrine);
  for(let i=0;i<3;i++) box(.99,.06,.32,timber,0,.80-i*.06,.69+i*.258,shrine);
  box(2.30,.14,1.22,roof,0,2.02,.02,shrine).rotation.x=.38;
  box(2.30,.14,1.22,roof,0,2.02,-1.09,shrine).rotation.x=-.38;
  box(2.39,.18,.15,dark,0,2.25,-.54,shrine);
  for (const x of [-.1,.1]) box(.055,.22,.097,timber,x,2.37,-.54,shrine).rotation.z=x*4;
  const gate = group(3.0,.16,1.05);
  for(const x of [-.89,.89]) {
    cylinder(.106,.126,.20,dark,x,.10,0,gate);
    cylinder(.105,.126,1.44,toriiRed,x,.89,0,gate);
  }
  box(2.23,.11,.19,toriiRed,0,1.43,0,gate);
  box(2.42,.15,.29,0xbd513e,0,1.72,0,gate);
  box(2.55,.086,.34,0x443a36,0,1.83,0,gate);
  box(.22,.29,.083,gold,0,1.61,.14,gate);
  for(const x of [-.60,-.30,.30,.60]) box(.055,.15,.024,0xf2e6d1,x,1.35,.127,gate).rotation.z=.18;

  function lantern(x,y,z) {
    const g=group(x,y,z);
    box(.29,.105,.27,0x827e6c,0,.053,0,g);
    cylinder(.08,.104,.33,stone,0,.264,0,g,8);
    box(.24,.18,.23,0x726e60,0,.50,0,g);
    box(.115,.105,.024,0xf9c37c,0,.506,.121,g);
    cylinder(.075,.223,.16,stone,0,.66,0,g,4).rotation.y=Math.PI/4;
    ellipsoid(.07,.054,.07,0x837f6f,0,.759,0,g);
  }
  lantern(4.31,.16,.85); lantern(2.03,.16,.71); lantern(-.40,.16,3.88);
  lantern(2.34,.74,-1.22);
  for(let i=0;i<11;i++) {
    const x=-2.88+i*.52;
    const z=2.02+.37*Math.sin(i*.33)-i*.075;
    ellipsoid(.224,.037,.18,[stone,0xb6b29a,0xa2a390][i%3],x,.201,z);
  }

  // Fruit-tart pond: crust rim, glossy water, lime rafts and suspended koi.
  const pond = group(.88,.16,3.44);
  cylinder(1.73,1.66,.30,0xc09252,0,.154,0,pond,40);
  cylinder(1.59,1.59,.28,0x5bb9b1,0,.196,0,pond,40);
  cylinder(1.55,1.55,.035, new THREE.MeshPhongMaterial({color:0x5bbfb4,shininess:64,specular:0xfff4bc}),0,.352,0,pond,48);
  ring(1.632,.087,0xddad61,0,.347,0,pond).rotation.x=Math.PI/2;
  for (let i=0;i<29;i++){
    const a=i*TAU/29;
    ellipsoid(.107,.095,.106, i%3===0?0xdb9b52:0xe8bd77, 1.653*Math.cos(a),.29,1.653*Math.sin(a),pond);
  }
  const slices=[[-.43,.37,.32],[.78,-.47,.22],[.90,.44,.21],[-.74,-.57,.24]].map(([x,z,r],i) => {
    const lime=group(x,.392,z,pond);
    cylinder(r,r,.043,0x9ab65b,0,0,0,lime,24);
    cylinder(r*.82,r*.82,.046,0xcad884,0,.006,0,lime,24);
    for(let j=0;j<6;j++) {
      const a=j*TAU/6+i;
      box(r*.65,.009,.013,0xe9eab2,Math.cos(a)*r*.32,.034,Math.sin(a)*r*.32,lime,false).rotation.y=-a;
    }
    return lime;
  });
  for (const [x,z] of [[.46,.59],[-.17,-.49],[-.91,.15]]) {
    ellipsoid(.052,.031,.049,0x496482,x,.384,z,pond,false);
  }
  const fish = [0xe5b26b,0xf4dec1,0xcc7853].map((c,i) => {
    const g=group(0,.388,0,pond);
    ellipsoid(.20,.044,.061,c,0,0,0,g,false);
    ellipsoid(.093,.027,.071,c,-.19,-.003,0,g,false).rotation.y=i*.2;
    ellipsoid(.074,.024,.051,0xcb704f,.055,.023,0,g,false);
    return g;
  });
  // Stream reads as a ribbon between the torii and pond.
  const stream = new THREE.CatmullRomCurve3([v(1.11,.198,-1.77),v(.72,.202,-.88),v(1.15,.203,.25),v(.61,.205,1.17),v(.73,.23,2.02)]);
  mesh(new THREE.TubeGeometry(stream,18,.134,6,false),0x6cb9ae,0,-.095,0,scene,false);
  for(let i=0;i<10;i++){
    const p=stream.getPoint(i/10);
    ellipsoid(.11,.086,.12,stone,p.x-.16+.035*(i%2),.205,p.z);
  }
  for(let i=0;i<7;i++){
    const x=.72+(i-3)*.094, h=.244+.095*Math.sin(i*Math.PI/6);
    box(.103,.042,.49,0xbf5844,x,h,1.19);
    if(i%2===0)for (const z of [.971,1.410])box(.038,.105,.042,toriiRed,x,h+.048,z);
  }
  for (const z of [.971,1.410])box(.72,.052,.053,toriiRed,.72,.38,z);
  // A red garden bench and clusters of flowers at the studio's edge.
  box(.87,.11,.33,0xba5849,1.57,.46,-1.25);
  for(const x of [1.25,1.89])box(.08,.28,.22,bark,x,.29,-1.25);
  for(let i=0;i<5;i++){
    const x=-4.67+.21*i,z=.23+.10*(i%2);
    cylinder(.065,.052,.13,0x8c8d77,x,.27,z,scene,10);
    for(let j=0;j<3;j++){
      const dz=(j-1)*.055;
      cylinder(.013,.013,.16,0x597a48,x+dz,.404,z,scene,5,false);
      ellipsoid(.047,.042,.047,[0xcd584e,0xf1ba62,0xa77db5][(i+j)%3],x+dz,.492,z,scene,false);
    }
  }

  function tree(x,z,h,spread,palette) {
    const t=group(x,.16,z);
    cylinder(.11,.24,h*.72,bark,0,h*.36,0,t,8);
    for(let i=0;i<5;i++) {
      const a=i*TAU/5;
      const limb=cylinder(.042,.069,h*.43,bark,Math.cos(a)*.27,h*.66,Math.sin(a)*.27,t,6);
      limb.rotation.set(Math.sin(a)*.52,0,-Math.cos(a)*.52);
      ellipsoid(.22,.075,.095,bark,Math.cos(a)*.16,.055,Math.sin(a)*.16,t).rotation.y=-a;
    }
    for(let i=0;i<24;i++){
      const a=i*2.39996,r=spread*(.23+.47*random()), y=h*(.74+.32*random());
      const c=palette[(i+Math.floor(random()*5))%palette.length];
      const leaf=ellipsoid(.39+random()*.34,.30+random()*.26,.42+random()*.30,c,
        Math.cos(a)*r,y,Math.sin(a)*r,t);
      leaf.rotation.y=a;
    }
  }
  tree(-.25,-3.83,3.60,1.37,[0xc7993b,0xd9a744,0xe7b953,0xebc66c]);
  tree(-4.37,-3.65,2.20,1.27,[0xbc6544,0xcd7545,0xd38a51,0xdca562]);
  tree(4.64,-4.16,2.38,1.1,[0xa94f3c,0xbe553d,0xd77545,0xdc8c58]);
  tree(-4.57,3.37,1.83,.96,[0xbc6148,0xd57749,0xd88852,0xe4a669]);
  for(let i=0;i<9;i++){
    const x=-5.30+i*1.24, z=-5.17;
    cylinder(.075,.077,1.4,0x6e6252,x,.87,z,scene,6);
    cylinder(.025,.40,1.53,[0x6c8563,0x7c9069][i%2],x,1.16,z,scene,7);
    cylinder(.01,.31,1.17,0x75906b,x,1.66,z,scene,7);
  }
  for(let i=0;i<70;i++){
    const x=(random()-.5)*11.45, z=(random()-.5)*10.30;
    if ((x < -.36 && x > -4.93 && z > -3.34 && z < .72) || (x>1.3&&x<4.7&&z>-4.6&&z<-.78) || Math.hypot(x-.88,z-3.44)<1.84) continue;
    const o=box(.077+random()*.063,.012,.046,[0xd79d53,0xd8b757,0xc9784b][i%3],x,.186,z,scene,false);
    o.rotation.y=random()*TAU;
  }

  const views = {
    whole: { center: v(0,.72,0), radius: 25.8, theta: .40, phi: .96 },
    studio: { center: v(-2.52,1.25,-1.29), radius: 7.95, theta: -.42, phi: 1.10 },
    shrine: { center: v(3.15,1.26,-1.43), radius: 8.40, theta: .32, phi: 1.06 },
    pond: { center: v(.78,.43,3.37), radius: 6.17, theta: .16, phi: .77 }
  };
  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
  const pose = { ...views.whole, center: views.whole.center.clone() };
  const target = { ...views.whole, center: views.whole.center.clone() };
  let selected = 'whole';
  function size(){
    camera.aspect = canvas.clientWidth / Math.max(1,canvas.clientHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  }
  function arcedFit(radius) {
    // Widen the initial orbit on a vertical phone; leave close-up positions interactive.
    return radius * Math.max(1, .95/camera.aspect);
  }
  function setView(name, instant = false) {
    const mode = views[name];
    selected = name;
    target.center.copy(mode.center);
    target.theta = mode.theta;
    target.phi = mode.phi;
    target.radius = arcedFit(mode.radius);
    if(instant) Object.assign(pose,target,{center:target.center.clone()});
    for(const button of controls.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String(button.dataset.view===name));
  }
  function zoom(factor){target.radius = clamp(target.radius*factor,2.7,80);}
  const pointers=new Map();
  let pinch;
  const interval=() => {const [a,b]=pointers.values();return b ? Math.hypot(a.x-b.x,a.y-b.y) : 0;};
  canvas.addEventListener('pointerdown', event=>{
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===2)pinch=interval();
  });
  canvas.addEventListener('pointermove', event=>{
    const prev=pointers.get(event.pointerId);
    if(!prev)return;
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===1){
      target.theta-=(event.clientX-prev.x)*.007;
      target.phi=clamp(target.phi-(event.clientY-prev.y)*.007,.25,1.49);
    }else if(pointers.size===2){
      const gap=interval();
      if(pinch>0&&gap>0)zoom(pinch/gap);
      pinch=gap;
    }
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,event=>{pointers.delete(event.pointerId);pinch=undefined;});
  canvas.addEventListener('wheel',event=>{event.preventDefault();zoom(Math.exp(clamp(event.deltaY,-120,120)*.0025));},{passive:false});
  canvas.addEventListener('keydown',event=>{
    const keys={ArrowLeft:()=>target.theta+=.14,ArrowRight:()=>target.theta-=.14,
      ArrowUp:()=>target.phi=clamp(target.phi-.12,.25,1.49),ArrowDown:()=>target.phi=clamp(target.phi+.12,.25,1.49),
      '+':()=>zoom(.84),'=':()=>zoom(.84),'-':()=>zoom(1.19),Home:()=>setView('whole')};
    if(Object.prototype.hasOwnProperty.call(keys,event.key)){event.preventDefault();keys[event.key]();}
  });
  controls.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button?.dataset.view)setView(button.dataset.view);
    if(button?.dataset.zoom)zoom(button.dataset.zoom === 'in' ? .81 : 1.235);
  });
  size();setView('whole',true);
  new ResizeObserver(()=>{const old=camera.aspect;size();if(Math.abs(camera.aspect-old)>.15)setView(selected);}).observe(canvas);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let started;
  function draw(t) {
    started ??= t;
    const time=reduced.matches ? 0 : (t-started)/1000;
    const ease=reduced.matches ? 1 : .135;
    pose.center.lerp(target.center,ease);
    for(const key of ['radius','theta','phi'])pose[key]+=(target[key]-pose[key])*ease;
    camera.position.set(
      pose.center.x+pose.radius*Math.sin(pose.phi)*Math.sin(pose.theta),
      pose.center.y+pose.radius*Math.cos(pose.phi),
      pose.center.z+pose.radius*Math.sin(pose.phi)*Math.cos(pose.theta));
    camera.lookAt(pose.center);
    planets.forEach((p,i)=>{ const a=time*(.28+i*.13)+i*TAU/3;p.position.set(Math.cos(a)*.331,Math.sin(a)*.078+.044,Math.sin(a)*.328);});
    slices.forEach((lime,i)=>{lime.position.y=.392+.010*Math.sin(time*.95+i);lime.rotation.y=time*.04+i;});
    fish.forEach((f,i)=>{const a=i*TAU/3+time*(.21+i*.017);f.position.set(Math.cos(a)*1.03,.39+.009*Math.sin(a*3),Math.sin(a)*.86);f.rotation.y=-a-Math.PI/2;});
    renderer.render(scene,camera);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
