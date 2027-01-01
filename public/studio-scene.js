(() => {
const section = document.querySelector('.influence');
const track = section.querySelector('.influence-track');
const stage = track.querySelector('.influence-stage');
const words = [...stage.querySelectorAll('.influence-word span')];
const chapters = [...section.querySelectorAll('.influence-chapters li')];
const names = chapters.map(chapter => chapter.querySelector('strong').textContent.toUpperCase());
const lines = chapters.map(chapter => chapter.querySelector('p').textContent);
const enabled = matchMedia('(min-width: 701px) and (prefers-reduced-motion: no-preference)');
if (!enabled.matches || !window.THREE || !window.gsap) return;
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
catch { return; }

renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,.1,100);
const col=h=>new THREE.Color(h).convertSRGBToLinear();

/* studio environment: softboxes baked into a reflection map */
const env=new THREE.Scene(); env.background=col('#77736c');
[[0,9,2,10,6,3],[-9,1,3,4,12,2],[9,0,1,2,12,2.5],[0,0,11,8,5,1],[0,-9,0,14,14,.5]].forEach(([x,y,z,w,h,k])=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(k*.7,k*.7,k*.7),side:THREE.DoubleSide}));
  m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);
});
const pm=new THREE.PMREMGenerator(renderer);
scene.environment=pm.fromScene(env,.04).texture; pm.dispose();
env.children.forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose(); });
const key=new THREE.DirectionalLight(0xffffff,.6); key.position.set(3,5,6); scene.add(key);
const rim=new THREE.DirectionalLight(0xffffff,.35); rim.position.set(-6,1,-2); scene.add(rim);

const mat=o=>new THREE.MeshStandardMaterial(o);
const side=mat({color:col('#C7C7C7'),metalness:1,roughness:.3});
const orange=mat({color:col('#D65D39'),roughness:.48,metalness:.05,envMapIntensity:.45});
const black=mat({color:col('#201D18'),roughness:.42,metalness:.15,envMapIntensity:.35});
const paths=[
 'M68 518 L68 372 L153 372 L153 437 Z',
 'M68 372 C68 300 120 250 190 250 L255 250 L255 336 L190 336 Q153 336 153 372 Z',
 'M255 250 Q290 250 290 215 L292 190 C295 115 345 65 420 65 L420 150 Q383 152 383 200 L380 230 C375 295 325 336 255 336 Z',
 'M420 65 L595 62 C590 115 555 150 500 150 L420 150 Z',
 'M68 300 L68 170 C68 110 115 66 180 64 L180 152 Q153 155 153 190 L153 238 C120 245 90 268 68 300 Z',
 'M180 64 L240 64 Q285 64 315 80 C295 105 283 130 278 160 Q260 152 235 152 L180 152 Z',
 'M392 250 L555 250 C550 300 512 338 455 338 L402 338 C385 340 345 352 298 352 C340 335 375 300 392 250 Z',
 'M298 352 C345 352 385 340 402 338 L402 390 C402 465 345 520 270 520 L250 520 L250 432 L270 432 C295 432 312 412 312 390 Q312 365 298 352 Z',
 'M68 518 L153 437 L250 432 L250 520 Z'];
function shape(d){
  const s=new THREE.Shape(), X=x=>(x-330)/115, Y=y=>(290-y)/115;
  d.match(/[MLCQ][^MLCQZ]*/g).forEach(seg=>{
    const n=seg.slice(1).trim().split(/\s+/).map((v,i)=>i%2?Y(+v):X(+v));
    s[{M:'moveTo',L:'lineTo',C:'bezierCurveTo',Q:'quadraticCurveTo'}[seg[0]]](...n);
  });
  return s;
}
const layoutGroup = new THREE.Group();
const logo = new THREE.Group();
layoutGroup.add(logo);
scene.add(layoutGroup);
const parts=paths.map((d,i)=>{
  const g=new THREE.ExtrudeGeometry(shape(d),{depth:.38,bevelThickness:.05,bevelSize:.018,bevelOffset:-.018,bevelSegments:4,curveSegments:innerWidth<1025?16:40});
  g.computeBoundingBox(); const c=g.boundingBox.getCenter(new THREE.Vector3()); g.center();
  const mesh=new THREE.Mesh(g,[i<4?orange:black,side]); mesh.userData.home=c;
  const edge=new THREE.LineSegments(new THREE.EdgesGeometry(g,30),new THREE.LineBasicMaterial({color:0xff6a35,transparent:true,opacity:0}));
  mesh.add(edge); mesh.userData.edge=edge; logo.add(mesh); return mesh;
});

/* poses for chapters 1-3; chapter 4 is the assembled monogram */
const pose=(k,i)=>{
  const h=parts[i].userData.home, a=i*2.4, q=i%2?1:-1;
  if(k===0) return {p:[h.x*1.55,h.y*1.4,Math.sin(a)*.8],r:[Math.sin(a)*.3,q*.45,Math.cos(a)*.12]};
  if(k===1) return {p:[h.x*1.28,h.y*1.22,q*.4],r:[0,q*.7,0]};
  if(k===2) return {p:[h.x*1.85,h.y*1.55,Math.cos(a)*1.1],r:[q*.22,.4,0]};
  return {p:[h.x,h.y,0],r:[0,0,0]};
};

let tl;
function build(){
  parts.forEach((m,i)=>{const a=pose(0,i);m.position.set(...a.p);m.rotation.set(...a.r);});
  logo.scale.setScalar(.95); logo.position.set(0,0,0); gsap.set(words,{yPercent:0});
  words.forEach((w,i)=>i&&gsap.set(w,{yPercent:130}));
  tl=gsap.timeline({paused:true,defaults:{duration:.6,ease:'power2.inOut'}});
  [1,2,3].forEach(k=>{
    const at=k-.3;
    parts.forEach((m,i)=>{const b=pose(k,i), t=at+i*.012;
      tl.to(m.position,{x:b.p[0],y:b.p[1],z:b.p[2]},t).to(m.rotation,{x:b.r[0],y:b.r[1],z:b.r[2]},t);});
    tl.to(words[k-1],{yPercent:-130},at).to(words[k],{yPercent:0},at+.05)
      .to(logo.scale,{x:[.95,.95,.8][k-1],y:[.95,.95,.8][k-1],z:[.95,.95,.8][k-1]},at);
  });
  tl.to(logo.position,{y:.55},2.7).set({}, {},4);
  return tl;
}

let px=0,py=0;
stage.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const bounds = stage.getBoundingClientRect();
  px = (e.clientX - bounds.left) / bounds.width - .5;
  py = (e.clientY - bounds.top) / bounds.height - .5;
  schedule();
});
stage.addEventListener('pointerleave', () => { px = py = 0; schedule(); });

const controls = [...stage.querySelectorAll('[data-chapter]')];
const caption = stage.querySelector('.influence-caption p');
const indicator = stage.querySelector('.influence-progress > span');
const bar = stage.querySelector('.influence-bar i');
const chapterStops = [0, .34, .59, 1];
let shown=-1;
let compactLayout;
function draw(){
  const t=tl.time();
  if (compactLayout) {
    const settle = gsap.utils.clamp(0, 1, (t - 2.7) / .9);
    const {scale, center, endScale, endCenter} = compactLayout;
    layoutGroup.scale.setScalar(gsap.utils.interpolate(scale, endScale, settle));
    layoutGroup.position.y = gsap.utils.interpolate(center, endCenter, settle) - logo.position.y * layoutGroup.scale.y;
  }
  parts.forEach((m,i)=>{ /* orange charge passes fragment to fragment during each transition */
    let o=0;[1,2,3].forEach(k=>o=Math.max(o,1-Math.abs(t-(k-.25+i*.05))*5));
    m.userData.edge.material.opacity=Math.max(0,o);
  });
  const n = Math.min(names.length - 1, Math.floor(t));
  if(n!==shown){
    shown=n;
    caption.textContent=lines[n];
    indicator.textContent=`${n+1} of 4: ${names[n][0]+names[n].slice(1).toLowerCase()}`;
    controls.forEach((button,i)=>{
      if(i===n) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    caption.animate([{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'});
  }
  bar.style.transform=`scaleX(${t/4})`;
  renderer.render(scene,cam);
}

function size(w,h){
  renderer.setSize(w,h,false); cam.aspect=w/h;
  cam.position.z=cam.aspect<.85 ? 10/cam.aspect : Math.max(12,15/cam.aspect);
  cam.updateProjectionMatrix();
}
function fit(){
  const w=stage.clientWidth,h=stage.clientHeight; if(!w)return;
  const compact = matchMedia('(max-width: 1024px)').matches;
  cam.position.y=0;
  size(w,h); renderer.domElement.style.cssText='width:100%;height:100%';
  compactLayout = null;
  layoutGroup.scale.setScalar(1);
  layoutGroup.position.y = 0;
  const captionTop = stage.querySelector('.influence-caption').offsetTop;
  const artBottom = captionTop - 16;
  words.forEach((s,i)=>{s.style.fontSize='100px';s.style.fontSize=Math.min(100*w*.93/s.offsetWidth,h*(i===3?.22:.58))+'px';
    s.parentElement.style.height=s.offsetHeight+'px';
    const stretch = compact && w / h < .85 ? gsap.utils.clamp(1,2.1,artBottom * .35 / s.offsetHeight) : 1;
    s.parentElement.style.setProperty('--influence-word-stretch',stretch);
  });
  if (!compact) return;

  // Reserve the bottom caption and place the assembled mark above GROW.
  const growHeight = words[3].parentElement.offsetHeight;
  const growTop = artBottom - growHeight;
  const finishFloor = growTop - 12;
  const pixelsPerUnit = h / (2 * cam.position.z * Math.tan(16 * Math.PI / 180));
  stage.style.setProperty('--influence-art-center', `${artBottom / 2}px`);
  stage.style.setProperty('--influence-grow-bottom', `${h - artBottom}px`);
  compactLayout = {
    scale: Math.min(1, w * .88 / (9.7 * pixelsPerUnit), artBottom * .88 / (7.8 * pixelsPerUnit)),
    center: (h - artBottom) / 2 / pixelsPerUnit,
    endScale: Math.min(1, w * .83 / (4.6 * pixelsPerUnit), finishFloor * .85 / (4.25 * pixelsPerUnit)),
    endCenter: (h - finishFloor) / 2 / pixelsPerUnit
  };
}


let frame = 0;
let visible = false;
let current = 0;
let lastTime = 0;
function schedule() {
  if (!frame && enabled.matches && visible) frame = requestAnimationFrame(update);
}
function update(now) {
  frame = 0;
  if (!visible || !enabled.matches) return;
  const bounds = track.getBoundingClientRect();
  const target = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - stage.clientHeight)));
  const ease = lastTime ? 1 - Math.exp(-(now - lastTime) / 100) : 1;
  lastTime = now;
  current += (target - current) * ease;
  if (Math.abs(target - current) < .001) current = target;
  tl.progress(current);
  const rotateX = py * .25;
  const rotateY = px * .5 * (current > .8 ? .25 : 1);
  logo.rotation.x += (rotateX - logo.rotation.x) * ease;
  logo.rotation.y += (rotateY - logo.rotation.y) * ease;
  draw();
  if (current !== target || Math.abs(rotateX - logo.rotation.x) > .002 || Math.abs(rotateY - logo.rotation.y) > .002) schedule();
  else lastTime = 0;
}

renderer.domElement.setAttribute('aria-hidden','true');
stage.prepend(renderer.domElement);
controls.forEach(button => button.addEventListener('click', () => {
  if (!enabled.matches) return;
  const top = track.getBoundingClientRect().top + window.scrollY;
  const distance = track.clientHeight - stage.clientHeight;
  window.scrollTo({top:top + chapterStops[Number(button.dataset.chapter)] * distance, behavior:'smooth'});
}));
build();
function sync() {
  section.classList.toggle('has-sculpture', enabled.matches);
  if (enabled.matches) { fit(); schedule(); }
}
new ResizeObserver(() => { if (enabled.matches) { fit(); schedule(); } }).observe(stage);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(track);
window.addEventListener('scroll', schedule, { passive: true });
enabled.addEventListener('change', sync);
renderer.domElement.addEventListener('webglcontextlost', () => {
  section.classList.remove('has-sculpture');
  visible = false;
});
sync();
document.fonts.ready.then(() => { if (enabled.matches) { fit(); schedule(); } });
})();
