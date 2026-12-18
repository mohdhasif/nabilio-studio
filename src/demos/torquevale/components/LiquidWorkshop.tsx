"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Droplets, ScanLine, RotateCcw, RotateCw, Play, Pause, Layers3 } from "lucide-react";
import type * as THREE from "three";

type Part = "engine" | "brake";
type Props = { initialPart?: Part; compact?: boolean };
const stops = [
  { title: "Liquid alloy", icon: Droplets, value: 0, caption: "A living pool of metallic material." },
  { title: "Formation", icon: Layers3, value: 48, caption: "Alloy particles flow into engineered components." },
  { title: "Assembled", icon: Box, value: 82, caption: "Inspect the finished mechanical assembly from any angle." },
  { title: "Diagnostics", icon: ScanLine, value: 100, caption: "See a simplified inspection scan across the assembly." },
];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const t = clamp(v); return t*t*(3-2*t); };

export function LiquidWorkshop({ initialPart = "engine", compact = false }: Props) {
  const host = useRef<HTMLDivElement>(null), canvasHost = useRef<HTMLDivElement>(null);
  const progress = useRef(compact ? 82 : 0), target = useRef(compact ? 82 : 0), yaw = useRef(0);
  const auto = useRef(false), render = useRef<() => void>(() => {});
  const [part, setPart] = useState<Part>(initialPart);
  const [value, setValue] = useState(compact ? 82 : 0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false);
  const [stage, setStage] = useState(compact ? 2 : 0);
  const lastStage = useRef(compact ? 2 : 0);
  const slider = useRef<HTMLInputElement>(null);
  const percentage = useRef<HTMLSpanElement>(null);
  const didAutoplay = useRef(false);
  function seek(v: number) {
    auto.current = false; setPlaying(false); target.current = v; setValue(v);
    render.current();
  }
  function togglePlay() {
    if (auto.current) { auto.current = false; target.current = progress.current; setValue(Math.round(progress.current)); setPlaying(false); }
    else { if (progress.current > 80) { progress.current = 0; target.current = 0; } auto.current = true; setPlaying(true); }
    render.current();
  }
  function selectPart(p: Part) { if (p !== part) { auto.current = false; setPlaying(false); setReady(false); setFailed(false); target.current = 82; progress.current = 82; setValue(82); setPart(p); } }
  useEffect(() => {
    const mount = canvasHost.current, root = host.current;
    if (!mount || !root) return;
    let disposed = false, initialized = false, cleanup: (() => void) | undefined;
    let active = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    async function init() {
      const T = await import("three");
      const { RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      const { MarchingCubes } = await import("three/addons/objects/MarchingCubes.js");
      const { MeshSurfaceSampler } = await import("three/addons/math/MeshSurfaceSampler.js");
      if (disposed || !mount || !root) return;
      let renderer: THREE.WebGLRenderer;
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" }); }
      catch { setFailed(true); return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
      renderer.setClearColor(0x000000, 0); mount.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(35, 1, .1, 80);
      camera.position.set(6.5, 4.1, 8.7); camera.lookAt(0, 0, 0);
      const envGen = new T.PMREMGenerator(renderer), room = new RoomEnvironment();
      const env = envGen.fromScene(room, .04);
      scene.environment = env.texture; scene.environmentIntensity = 1.08; room.dispose(); envGen.dispose();
      scene.add(new T.HemisphereLight(0xd9e9ff, 0x35343a, 2.1));
      const light = new T.DirectionalLight(0xffffff, 3.5); light.position.set(-3, 6, 5); scene.add(light);
      const rim = new T.DirectionalLight(0xff6a2b, 4.7); rim.position.set(5, 2, -4); scene.add(rim);
      const pivot = new T.Group(); scene.add(pivot);
      const assembly = new T.Group(); pivot.add(assembly);
      const mat = (color: number, metalness = .88, roughness = .29) => new T.MeshStandardMaterial({ color, metalness, roughness });
      const alloy = mat(0xc3ced6), dark = mat(0x454b53, .83, .35), steel = mat(0x7f909d, .9, .22);
      const rubber = mat(0x17191d, .1, .8), orange = mat(0xff591f, .58, .32), chrome = mat(0xd9e8f2, 1, .13);
      const components: { node: THREE.Group; start: THREE.Vector3; direction: THREE.Vector3; order: number }[] = [];
      const surfaces: THREE.Mesh[] = [];
      function group(x: number, y: number, z: number, dx: number, dy: number, dz: number, order: number) {
        const node = new T.Group(); node.position.set(x,y,z); assembly.add(node);
        components.push({node,start:node.position.clone(),direction:new T.Vector3(dx,dy,dz),order}); return node;
      }
      function mesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, material: THREE.Material, x=0,y=0,z=0) {
        const m = new T.Mesh(geo, material); m.position.set(x,y,z); parent.add(m); surfaces.push(m); return m;
      }
      function box(parent: THREE.Object3D,w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0,r=.07) {
        return mesh(parent,new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/3,h/3,d/3)),m,x,y,z);
      }
      function cyl(parent:THREE.Object3D,r:number,h:number,m:THREE.Material,x=0,y=0,z=0,axis:"y"|"z"|"x"="y",s=48) {
        const o=mesh(parent,new T.CylinderGeometry(r,r,h,s),m,x,y,z); if(axis==="z")o.rotation.x=Math.PI/2;if(axis==="x")o.rotation.z=Math.PI/2;return o;
      }
      function ring(parent: THREE.Object3D,r:number,t:number,m:THREE.Material,x=0,y=0,z=0,axis:"y"|"z"|"x"="z"){
        const o=mesh(parent,new T.TorusGeometry(r,t,10,64),m,x,y,z);if(axis==="y")o.rotation.x=Math.PI/2;if(axis==="x")o.rotation.y=Math.PI/2;return o;
      }
      function pipe(parent:THREE.Object3D,points:number[][],r:number,m:THREE.Material){
        return mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),28,r,9,false),m);
      }
      if (part === "engine") {
        const block=group(0,-.15,0,0,-.5,0,0);
        box(block,2.6,.95,1.55,dark,0,-.32,0,.13);
        box(block,2.76,.15,1.7,alloy,0,.21,0);
        box(block,2.45,.42,1.48,dark,0,-.94,0,.12);
        for(let i=0;i<7;i++)box(block,.075,.69,.06,steel,-1.18+i*.39,-.35,.81);
        for(const x of [-1.1,1.1]) for(const z of [-.69,.69])cyl(block,.085,.06,chrome,x,.32,z,"y",6);
        const head=group(0,.52,0,0,1.2,0,.15);
        box(head,2.55,.43,1.58,alloy,0,0,0,.12);
        for(let i=0;i<4;i++){const x=-.87+i*.58;cyl(head,.21,.18,dark,x,.29,0);ring(head,.215,.045,steel,x,.39,0,"y");}
        const cap=group(0,1.04,0,0,1.6,0,.30);
        box(cap,2.68,.55,1.36,dark,0,0,0,.19);
        box(cap,2.5,.28,.9,orange,0,.06,.11,.13);
        for(let i=0;i<7;i++)box(cap,.1,.035,.71,steel,-.98+i*.32,.22,.11);
        cyl(cap,.18,.11,rubber,.91,.25,-.35);cyl(cap,.133,.02,chrome,.91,.315,-.35);
        const manifold=group(0,.20,.76,0,.7,1.38,.23);
        for(let i=0;i<4;i++){const x=-.85+i*.57;pipe(manifold,[[x,.4,0],[x,.55,.3],[x,.28,.54],[x,-.22,.61],[x,-.36,.35]],.105,chrome);}
        box(manifold,2.4,.26,.38,steel,0,-.4,.3,.09);
        const accessory=group(1.42,-.24,0,1.5,.1,0,.35);
        cyl(accessory,.69,.22,dark,0,-.27,0,"x");cyl(accessory,.54,.25,steel,.13,-.27,0,"x");
        ring(accessory,.64,.085,rubber,.21,-.27,0,"x");cyl(accessory,.27,.18,chrome,.28,-.27,0,"x",8);
        cyl(accessory,.31,.26,alloy,0,.55,.40,"x");ring(accessory,.30,.06,rubber,.16,.55,.40,"x");
        cyl(accessory,.28,.24,alloy,0,.51,-.44,"x");ring(accessory,.28,.055,rubber,.16,.51,-.44,"x");
        pipe(accessory,[[.25,.64,.66],[.25,.80,.39],[.25,.74,-.58],[.25,.3,-.71],[.25,-.8,-.38],[.25,-.91,.24],[.25,-.44,.63],[.25,.64,.66]],.065,rubber);
        const rear=group(-1.44,-.22,0,-1.5,.1,0,.42);
        cyl(rear,.65,.20,alloy,0,0,0,"x");ring(rear,.64,.07,steel,-.08,0,0,"x");
        for(let i=0;i<24;i++){const a=i*Math.PI/12;const tooth=box(rear,.15,.11,.12,steel,-.08,Math.cos(a)*.67,Math.sin(a)*.67,.01);tooth.rotation.x=a;}
        const oil=group(-.65,-.42,-.90,-.6,-.1,-1.2,.45);
        cyl(oil,.23,.57,orange,0,0,0);cyl(oil,.24,.08,steel,0,.31,0);
      } else {
        const rotor=group(0,0,0,0,0,-1.1,0);
        cyl(rotor,1.37,.23,steel,0,0,0,"z");cyl(rotor,.72,.38,dark,0,0,.11,"z");
        ring(rotor,1.32,.04,chrome,0,0,.15);ring(rotor,1.18,.018,dark,0,0,.154);ring(rotor,.83,.02,dark,0,0,.154);
        for(let i=0;i<36;i++){const a=i*Math.PI/18;for(const r of [.94,1.15])cyl(rotor,.045,.012,rubber,Math.cos(a+r)*r,Math.sin(a+r)*r,.126,"z",12);}
        const hub=group(0,0,.35,0,0,1.4,.25);cyl(hub,.44,.28,alloy,0,0,0,"z");cyl(hub,.20,.1,dark,0,0,.18,"z");
        for(let i=0;i<5;i++){const a=i*Math.PI*2/5;cyl(hub,.072,.13,chrome,Math.cos(a)*.33,Math.sin(a)*.33,.18,"z",6);}
        const caliper=group(1.12,.42,.18,1.3,.5,.6,.35);
        box(caliper,.77,1.16,.74,orange,0,0,0,.21);box(caliper,.53,.74,.22,dark,-.05,0,.42,.12);
        for(const y of [-.37,.37])cyl(caliper,.12,.10,chrome,.08,y,.38,"z",6);
        const pad=group(1.04,.42,-.32,.7,.15,-1.3,.45);
        box(pad,.45,.95,.15,rubber,0,0,0,.08);box(pad,.5,.98,.075,steel,0,0,-.10,.07);
      }
      assembly.updateMatrixWorld(true);
      const count=1250, samplerList=surfaces.map(m=>({sampler:new MeshSurfaceSampler(m).build(),mesh:m}));
      const ends: THREE.Vector3[]=[], starts: THREE.Vector3[]=[], sizes:number[]=[], rand=()=>Math.random();
      for(let i=0;i<count;i++){
        const item=samplerList[i%samplerList.length], end=new T.Vector3();item.sampler.sample(end);item.mesh.localToWorld(end);ends.push(end);
        const a=i*2.39996,r=.25+Math.sqrt(rand())*1.13;starts.push(new T.Vector3(Math.cos(a)*r,-.55+rand()*.8,Math.sin(a)*r));
        sizes.push(.035+rand()*.04);
      }
      const particleMat=mat(0xbecbd4,1,.15);const particles=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),particleMat,count);particles.frustumCulled=false;pivot.add(particles);
      const fluid=new MarchingCubes(30,chrome,false,false,15000);fluid.scale.set(2.5,2.5,2.5);fluid.position.y=-.36;pivot.add(fluid);
      fluid.isolation=75;
      const floor=new T.Group();scene.add(floor);floor.position.y=-1.65;
      const grid=new T.GridHelper(11,22,0x444d57,0x283038);(grid.material as THREE.Material).transparent=true;(grid.material as THREE.Material).opacity=.32;floor.add(grid);
      for(const r of [1.9,2.15,2.48]){const g=new T.Mesh(new T.TorusGeometry(r,.012,6,128),new T.MeshBasicMaterial({color:r===2.15?0xff5a1f:0x414c58,transparent:true,opacity:r===2.15?.85:.52}));g.rotation.x=Math.PI/2;g.position.y=.02;floor.add(g);}
      const scan=new T.Mesh(new T.TorusGeometry(1.94,.025,8,100),new T.MeshBasicMaterial({color:0xff8b46,transparent:true,opacity:.95}));scan.rotation.x=Math.PI/2;scene.add(scan);scan.visible=false;
      const scanPlane=new T.Mesh(new T.CircleGeometry(1.94,64),new T.MeshBasicMaterial({color:0xff5a1f,transparent:true,opacity:.075,side:T.DoubleSide,depthWrite:false}));scanPlane.rotation.x=-Math.PI/2;scene.add(scanPlane);scanPlane.visible=false;
      let frame=0,last=0,elapsed=0,angle=0,hover=0,dragging=false,dragX=0,dragYaw=0;
      const dummy=new T.Object3D();
      function request(){if(!frame&&!disposed&&active)frame=requestAnimationFrame(draw);}
      function draw(now:number){
        frame=0;if(disposed||!active||document.hidden)return;
        const dt=last?Math.min((now-last)/1000,.05):.016;last=now;elapsed+=dt;
        if(auto.current){progress.current=Math.min(100,progress.current+dt*15.7);target.current=progress.current;if(progress.current>=100){auto.current=false;setPlaying(false);setValue(100);}}
        else{const delta=target.current-progress.current;progress.current=reduced.matches?target.current:progress.current+delta*Math.min(1,dt*9);if(Math.abs(delta)<.15)progress.current=target.current;}
        const p=progress.current/100, still=reduced.matches, movement=still?0:elapsed;
        if(percentage.current)percentage.current.textContent=Math.round(p*100)+"%";
        if(slider.current&&!slider.current.matches(":active"))slider.current.value=String(Math.round(p*100));
        const s=p<.31?0:p<.73?1:p<.91?2:3;
        if(s!==lastStage.current){lastStage.current=s;setStage(s);}
        angle+=(yaw.current+hover-angle)*(still?1:Math.min(1,dt*9));pivot.rotation.y=angle+(still?0:Math.sin(p*Math.PI)*.7);
        fluid.visible=p<.46;
        if(fluid.visible){
          fluid.reset();const disperse=ease((p-.23)/.23), strength=(.46-.30*disperse);
          for(let i=0;i<12;i++){const a=i*2.39996+movement*.54;const radius=.13+.055*Math.sin(i*2.3+movement*1.3)+disperse*.13;
            fluid.addBall(.5+Math.cos(a)*radius,.45+Math.sin(a*1.8+movement)*.075+disperse*.11,.5+Math.sin(a)*radius,strength,12);}
          fluid.update();
        }
        particles.visible=p>.10&&p<.78;
        if(particles.visible){
          const gather=ease((p-.19)/.52), appear=ease((p-.1)/.18), fade=1-ease((p-.64)/.14);
          for(let i=0;i<count;i++){
            const start=starts[i],end=ends[i], swirl=(1-gather)*Math.sin(gather*Math.PI)*.69;
            dummy.position.copy(start).lerp(end,gather);dummy.position.x+=Math.sin(i*.31+gather*7)*swirl;dummy.position.y+=Math.sin(i*.57+gather*5)*swirl;dummy.position.z+=Math.cos(i*.37+gather*6)*swirl;
            const size=sizes[i]*appear*fade;dummy.scale.setScalar(Math.max(.0001,size));dummy.updateMatrix();particles.setMatrixAt(i,dummy.matrix);
          }particles.instanceMatrix.needsUpdate=true;
        }
        assembly.visible=p>.43;
        for(const c of components){const t=ease((p-.43-c.order*.22)/.27);c.node.scale.setScalar(Math.max(.001,t));c.node.position.copy(c.start).addScaledVector(c.direction,1-t);}
        scan.visible=scanPlane.visible=p>.90;
        if(scan.visible){const scanPos=still?.42:((movement*.53)%1)*3.3-1.65;scan.position.y=scanPlane.position.y=scanPos;}
        renderer.render(scene,camera);
        if(auto.current||Math.abs(target.current-progress.current)>.1||Math.abs(yaw.current+hover-angle)>.002||(!still&&(p<.46||p>.90)))request();
      }
      function resize(){if(!mount)return;const {width,height}=mount.getBoundingClientRect();if(!width||!height)return;camera.aspect=width/height;camera.position.set(6.5,4.1,8.7).multiplyScalar(Math.max(1,1.12/camera.aspect));camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.setSize(width,height,false);request();}
      function pointerDown(e:PointerEvent){if(e.button!==0)return;dragging=true;dragX=e.clientX;dragYaw=yaw.current;mount!.setPointerCapture(e.pointerId);}
      function pointerMove(e:PointerEvent){if(dragging){yaw.current=dragYaw+(e.clientX-dragX)*.012;hover=0;request();}else if(!reduced.matches&&e.pointerType!=="touch"){const r=mount!.getBoundingClientRect();hover=((e.clientX-r.left)/r.width-.5)*.24;request();}}
      function pointerUp(){dragging=false;hover=0;request();}
      function key(e:KeyboardEvent){if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();yaw.current+=(e.key==="ArrowLeft"?-1:1)*.3;request();}}
      const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(mount);
      mount.addEventListener("pointerdown",pointerDown);mount.addEventListener("pointermove",pointerMove);mount.addEventListener("pointerup",pointerUp);mount.addEventListener("pointercancel",pointerUp);mount.addEventListener("pointerleave",pointerUp);mount.addEventListener("keydown",key);
      document.addEventListener("visibilitychange",request);reduced.addEventListener("change",request);
      render.current=request;resize();setReady(true);
      if(!compact&&!didAutoplay.current){didAutoplay.current=true;if(reduced.matches){progress.current=target.current=82;setValue(82);}else{auto.current=true;setPlaying(true);}}
      request();
      cleanup=()=>{cancelAnimationFrame(frame);resizeObserver.disconnect();document.removeEventListener("visibilitychange",request);reduced.removeEventListener("change",request);mount.removeEventListener("pointerdown",pointerDown);mount.removeEventListener("pointermove",pointerMove);mount.removeEventListener("pointerup",pointerUp);mount.removeEventListener("pointercancel",pointerUp);mount.removeEventListener("pointerleave",pointerUp);mount.removeEventListener("keydown",key);
        const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments){geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m);}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());env.dispose();renderer.dispose();renderer.domElement.remove();};
    }
    const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active&&!initialized){initialized=true;void init().catch(()=>{if(!disposed)setFailed(true);});}else if(active)render.current();},{rootMargin:"30px"});io.observe(root);
    return()=>{disposed=true;io.disconnect();cleanup?.();render.current=()=>{};};
  },[part,compact]);
  return <div ref={host} className={`tv-lab ${compact?"tv-lab-compact":""}`} data-lab-ready={ready} data-stage={stage}>
    <div className="tv-lab-header"><div><span className="tv-lab-led"/> <span>TORQUEVALE / MATERIAL LAB</span></div><span className="tv-lab-live">REAL-TIME 3D</span></div>
    <div className="tv-lab-viewport">
      <div className="tv-lab-crosshair" aria-hidden/>
      <div className="tv-lab-part-title"><span>ASSEMBLY MODEL</span><strong>{part==="engine"?"INLINE-4 ENGINE":"DISC BRAKE"}</strong></div>
      <div ref={canvasHost} className="tv-lab-canvas" tabIndex={ready?0:-1} aria-label="Interactive 3D mechanical model. Drag or use left and right arrow keys to rotate."/>
      {!ready&&<div className="tv-lab-loading">{failed?"3D unavailable on this device":"Loading interactive 3D…"}</div>}
      <div className="tv-lab-viewport-footer"><span>{stops[stage].title.toUpperCase()}</span><span ref={percentage}>{value}%</span></div>
      <div className="tv-lab-axis" aria-hidden>Y<br/>└─ X</div>
    </div>
    <div className="tv-lab-toolbar">
      <div className="tv-lab-models" aria-label="Choose mechanical assembly"><button type="button" aria-pressed={part==="engine"} onClick={()=>selectPart("engine")}>Engine</button><button type="button" aria-pressed={part==="brake"} onClick={()=>selectPart("brake")}>Brake</button></div>
      <div className="tv-lab-rotation"><button type="button" aria-label="Rotate left" disabled={!ready} onClick={()=>{yaw.current-=.5;render.current();}}><RotateCcw size={16}/></button><button type="button" aria-label="Rotate right" disabled={!ready} onClick={()=>{yaw.current+=.5;render.current();}}><RotateCw size={16}/></button><button type="button" aria-label="Replay transformation" disabled={!ready} onClick={togglePlay}>{playing?<Pause size={16}/>:<Play size={16}/>}</button></div>
    </div>
    <div className="tv-lab-scrub"><input ref={slider} type="range" min="0" max="100" defaultValue={value} aria-label="Transformation progress" disabled={!ready} onChange={e=>seek(Number(e.currentTarget.value))}/></div>
    <div className="tv-lab-stages">{stops.map((s,i)=><button key={s.title} type="button" aria-pressed={stage===i} disabled={!ready} onClick={()=>seek(s.value)}><s.icon size={17}/><span>{s.title}</span></button>)}</div>
    <p className="tv-lab-caption">{stops[stage].caption} <span>Drag to rotate · scrub to transform</span></p>
  </div>;
}
