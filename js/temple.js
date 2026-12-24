import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

export function initTemple(container, openButton) {
  if (!container) return;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c3028);
  scene.fog = new THREE.Fog(0x1c3028, 13, 32);

  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  camera.position.set(0, 4.3, 13.5);
  camera.lookAt(0, 3.2, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffe7c0, 0x26392e, 2));
  const key = new THREE.DirectionalLight(0xffd89a, 3.2);
  key.position.set(-5, 9, 7); key.castShadow = true; scene.add(key);
  const warm = new THREE.PointLight(0xffa64a, 35, 14);
  warm.position.set(0, 2, 3); scene.add(warm);

  const sandstone = new THREE.MeshStandardMaterial({color:0xb58a58,roughness:.82});
  const paleStone = new THREE.MeshStandardMaterial({color:0xd3b98b,roughness:.9});
  const darkWood = new THREE.MeshStandardMaterial({color:0x43251b,roughness:.62});
  const gold = new THREE.MeshStandardMaterial({color:0xc6a15d,metalness:.72,roughness:.28});
  const green = new THREE.MeshStandardMaterial({color:0x344b37,roughness:.9});

  function box(w,h,d,mat,x,y,z,parent=scene) {
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  // Raised temple platform and steps
  box(12,.35,5,sandstone,0,.15,0);
  for(let i=0;i<3;i++) box(8-i*1.1,.18,.55,paleStone,0,.38+i*.18,2.65+i*.35);
  // Temple back wall and pillars
  box(8,6,.65,sandstone,0,3.3,-1.25);
  [-3.65,3.65].forEach(x=>{
    box(.72,5.5,.95,paleStone,x,3.1,-.2);
    for(let y=.8;y<5.7;y+=.72) box(.9,.12,1.05,gold,x,y,-.2);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.55,.72,.45,8),paleStone);
    cap.position.set(x,5.95,-.2);scene.add(cap);
  });
  // Carved lintel and layered roof
  box(8.7,.55,1.2,paleStone,0,6.05,-.1);
  for(let i=0;i<4;i++){
    const roof=new THREE.Mesh(new THREE.CylinderGeometry(3.6-i*.55,4-i*.55,.42,8),i%2? sandstone:paleStone);
    roof.position.set(0,6.45+i*.35,-.25);scene.add(roof);
  }
  const finial=new THREE.Mesh(new THREE.ConeGeometry(.48,1.2,8),gold);finial.position.set(0,8.1,-.25);scene.add(finial);

  // Two independent doors, each pivoted at its outer hinge.
  const doorPivots=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.position.set(side*1.45,.55,.45);scene.add(pivot);
    const leaf=box(1.42,4.25,.24,darkWood,side*-.71,2.12,0,pivot);
    for(let x=-1;x<=1;x+=2) for(let y=.45;y<4;y+=.72) {
      const stud=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),gold);
      stud.position.set(side*-.71+x*.48,y, .15);pivot.add(stud);
    }
    const inset=box(.98,3.65,.05,gold,side*-.71,2.12,.15,pivot);
    const inner=box(.82,3.48,.055,darkWood,side*-.71,2.12,.19,pivot);
    const handle=new THREE.Mesh(new THREE.TorusGeometry(.13,.035,8,16),gold);
    handle.position.set(side*-.71+(side===-1?.42:-.42),2.1,.25);pivot.add(handle);
    doorPivots.push({pivot,side});
  }

  // Decorative elephant-like temple guardians: stylized stone forms.
  for(const x of [-4.8,4.8]){
    const body=new THREE.Mesh(new THREE.SphereGeometry(.72,18,14),paleStone);body.scale.set(1.25,.85,.75);body.position.set(x,.95,1.05);scene.add(body);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.48,16,12),paleStone);head.position.set(x,.95,1.65);scene.add(head);
    const trunk=new THREE.Mesh(new THREE.TorusGeometry(.25,.12,8,16,Math.PI*1.45),paleStone);trunk.rotation.z=1.1;trunk.position.set(x,.55,2);scene.add(trunk);
    const ear=new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),gold);ear.scale.set(1.2,.7,.18);ear.position.set(x-.42,1.15,1.55);scene.add(ear);
  }
  // Peacock-inspired ornamental fan sculptures on the lower pillars.
  for(const x of [-3.25,3.25]){
    const fan=new THREE.Mesh(new THREE.SphereGeometry(.8,20,16),green);fan.scale.set(.18,1.25,.65);fan.position.set(x,1.75,.65);scene.add(fan);
    for(let i=0;i<5;i++){
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),gold);
      eye.position.set(x,1.05+i*.34,1.19);scene.add(eye);
    }
  }
  // Hanging brass bells
  const bells=[];
  for(let x=-2.8;x<=2.8;x+=1.4){
    const cord=box(.035,.65,.035,gold,x,5.4,.7);
    const bell=new THREE.Mesh(new THREE.CylinderGeometry(.12,.28,.35,12),gold);
    bell.position.set(x,4.95,.7);scene.add(bell);bells.push(bell);
  }
  // Diyas
  const flames=[];
  for(let x=-2.5;x<=2.5;x+=1.25){
    const bowl=new THREE.Mesh(new THREE.ConeGeometry(.22,.14,16),gold);bowl.rotation.x=Math.PI; bowl.position.set(x,.78,1.65);scene.add(bowl);
    const flame=new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),new THREE.MeshBasicMaterial({color:0xffb342}));
    flame.scale.set(.65,1.8,.65);flame.position.set(x,.92,1.65);scene.add(flame);flames.push(flame);
    const light=new THREE.PointLight(0xffa43a,1.2,2);light.position.set(x,1.1,1.7);scene.add(light);
  }

  let opening=false, opened=false, start=0;
  openButton?.addEventListener("click",()=>{opening=true;start=performance.now();});
  const clock=new THREE.Clock();
  function resize(){
    const w=container.clientWidth||innerWidth,h=container.clientHeight||innerHeight;
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
  }
  const ro=new ResizeObserver(resize);ro.observe(container);resize();
  function animate(now){
    requestAnimationFrame(animate);
    const t=clock.getElapsedTime();
    bells.forEach((b,i)=>b.rotation.z=Math.sin(t*1.6+i)*.06);
    flames.forEach((f,i)=>f.scale.y=1.6+Math.sin(t*5+i)*.25);
    if(opening&&!opened){
      const p=Math.min((now-start)/2400,1);
      const ease=1-Math.pow(1-p,3);
      doorPivots.forEach(({pivot,side})=>pivot.rotation.y=side*ease*1.18);
      if(p>=1)opened=true;
    }
    renderer.render(scene,camera);
  }
  requestAnimationFrame(animate);
}
