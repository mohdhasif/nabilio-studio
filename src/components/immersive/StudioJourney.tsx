"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type * as Three from "three";

const chapters = [
  ["entrance", "Entrance"], ["studio", "Studio"], ["services", "Services"],
  ["work", "Portfolio"], ["process", "Process"], ["contact", "Contact"],
];
const logoPaths = [
  [[18,29],[40,12],[82,45],[82,68],[40,35],[40,91],[18,74]],
  [[48,49],[67,64],[82,76],[82,91],[48,65]],
  [[68,12],[82,23],[82,42],[68,31]],
];
const spacing = 15;

export function StudioJourney({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [motionOff, setMotionOff] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const host = root.current, target = mount.current;
    if (!host || !target) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setReduced(media.matches); wake.current(); };
    sync();
    media.addEventListener("change", sync);

    async function setup() {
      const T = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      if (disposed || !host || !target) return;
      let renderer: Three.WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ alpha: false, antialias: true, powerPreference: "low-power" });
      } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      target.appendChild(renderer.domElement);
      const scene = new T.Scene();
      scene.background = new T.Color("#0a1324");
      scene.fog = new T.FogExp2("#0a1324", 0.038);
      const camera = new T.PerspectiveCamera(54, 1, .1, 140);
      const pmrem = new T.PMREMGenerator(renderer);
      const env = new RoomEnvironment();
      const reflection = pmrem.fromScene(env, .065);
      scene.environment = reflection.texture;
      scene.environmentIntensity = .65;
      env.dispose(); pmrem.dispose();

      const navy = new T.MeshStandardMaterial({ color: "#132641", roughness: .42, metalness: .62 });
      const slate = new T.MeshStandardMaterial({ color: "#263c55", roughness: .32, metalness: .65 });
      const dark = new T.MeshStandardMaterial({ color: "#0c172a", roughness: .55, metalness: .35 });
      const gold = new T.MeshStandardMaterial({ color: "#c6a76a", roughness: .22, metalness: .78 });
      const luminous = new T.MeshBasicMaterial({ color: "#e4c48c" });
      const cool = new T.MeshBasicMaterial({ color: "#7c9abd" });
      const screen = new T.MeshStandardMaterial({ color: "#1a304b", roughness: .3, metalness: .15 });
      const smallGeometry = new T.BoxGeometry(1,1,1);
      function box(parent: Three.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, material: Three.Material) {
        const m = new T.Mesh(smallGeometry, material);
        m.scale.set(w,h,d); m.position.set(x,y,z); parent.add(m); return m;
      }
      function torus(parent: Three.Object3D, radius: number, tube: number, material: Three.Material) {
        const m = new T.Mesh(new T.TorusGeometry(radius,tube,8,80), material); parent.add(m); return m;
      }
      function pedestal(parent: Three.Object3D, radius=2.3) {
        const base = new T.Mesh(new T.CylinderGeometry(radius,radius+.2,.34,64), navy);
        base.position.y=.22; parent.add(base);
        const trim=torus(parent,radius,.023,luminous); trim.rotation.x=Math.PI/2; trim.position.y=.39;
        const top=new T.Mesh(new T.CylinderGeometry(radius-.21,radius-.13,.12,64),slate);
        top.position.y=.46; parent.add(top);
      }
      function makeLogo(parent: Three.Object3D, scale=1) {
        const group=new T.Group(); parent.add(group); group.scale.setScalar(scale);
        for(const polygon of logoPaths) {
          const shape=new T.Shape();
          polygon.forEach(([x,y],i)=>{const a=(x-50)*.044,b=(50-y)*.044; if(i===0)shape.moveTo(a,b);else shape.lineTo(a,b);});
          shape.closePath();
          const geo=new T.ExtrudeGeometry(shape,{depth:.42,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:3,steps:1});
          geo.translate(0,0,-.21);group.add(new T.Mesh(geo,gold));
        }
        return group;
      }
      function monitor(parent: Three.Object3D, width: number, height: number, accent: Three.Material, variant=0) {
        const g=new T.Group(); parent.add(g);
        box(g,width+.12,height+.12,.18,0,0,0,gold);
        box(g,width,height,.12,0,0,.08,screen);
        box(g,width-.18,.13,.025,0,height/2-.16,.16,dark);
        for(let i=0;i<3;i++)box(g,.055,.055,.025,-width/2+.2+i*.11,height/2-.16,.18,luminous);
        box(g,width*.42,.13,.04,-width*.21,height*.16,.17,accent);
        box(g,width*.34,.066,.035,-width*.25,height*.04,.17,cool);
        box(g,width*.30,.066,.035,-width*.27,-height*.037,.17,cool);
        box(g,width*.19,.15,.035,-width*.31,-height*.22,.17,accent);
        if(variant%2) {
          const circle=new T.Mesh(new T.CircleGeometry(height*.22,32),accent);circle.position.set(width*.24,-height*.04,.18);g.add(circle);
        } else {
          box(g,width*.32,height*.46,.035,width*.24,-height*.04,.17,slate);
          box(g,width*.19,height*.23,.04,width*.24,-height*.04,.2,accent);
        }
        return g;
      }
      scene.add(new T.HemisphereLight("#aac5ef","#152039",2.15));
      const sun=new T.DirectionalLight("#ffdb9e",3.2);sun.position.set(-3,8,5);scene.add(sun);
      const fill=new T.DirectionalLight("#91b7f5",2.1);fill.position.set(6,5,-8);scene.add(fill);
      // A continuous, open architectural gallery: the camera travels through six installations.
      box(scene,25,.24,spacing*chapters.length+26,0,-.15,-spacing*2.5,navy);
      const grid=new T.GridHelper(108,54,"#52637c","#22364e"); grid.position.set(0,-.018,-spacing*2.5);scene.add(grid);
      const animations: Three.Object3D[]=[];
      for(let i=0;i<chapters.length;i++) {
        const z=-i*spacing;
        const room=new T.Group(); room.position.z=z; scene.add(room);
        // Architecture is kept low on the left so HTML copy never has to compete with a bright object.
        box(room,.15,6,spacing,10,3,0,dark);
        box(room,.09,5.7,spacing-.3,9.88,2.85,0,slate);
        for(const x of [-9.2,9.4]) {
          box(room,.32,5.8,.48,x,2.9,-6,navy);
          box(room,.035,5.4,.025,x+(x>0?-.19:.19),2.9,-5.73,luminous);
        }
        box(room,19,.22,.5,0,5.8,-6,slate);
        box(room,18,.035,.028,0,5.64,-5.74,luminous);
        box(room,.045,.025,spacing,8.4,.02,0,luminous);
        box(room,.03,.025,spacing,-8.4,.02,0,cool);
        for(let j=0;j<4;j++) box(room,.12,.035,1.1,0,.025,4.8-j*3.1,cool);
        // Platform and object group stay on the right of the live copy on desktop.
        const exhibit=new T.Group(); exhibit.position.set(3.0,0,0); exhibit.scale.setScalar(.9); room.add(exhibit);
        pedestal(exhibit, i===3?2.8:2.2);
        if(i===0) {
          const obj=makeLogo(exhibit,1.15);obj.position.y=2.6;animations.push(obj);
          const orbit=torus(exhibit,2.7,.016,luminous);orbit.position.y=2.3;orbit.rotation.set(1.08,0,-.28);
          const orbit2=torus(exhibit,2.95,.012,cool);orbit2.position.y=2.3;orbit2.rotation.set(.7,0,.5);
        } else if(i===1) {
          const core=new T.Group();core.position.y=2.65;exhibit.add(core);animations.push(core);
          core.add(new T.Mesh(new T.IcosahedronGeometry(1.18,0),gold));
          for(let j=0;j<3;j++){const ring=torus(core,1.7+j*.17,.022,j===1?cool:luminous);ring.rotation.set(j*.7,.55*j,.6*j);}
          for(let j=0;j<6;j++){const a=j*Math.PI/3;const node=new T.Mesh(new T.BoxGeometry(.4,.4,.4),slate);node.position.set(Math.cos(a)*2.05,Math.sin(a)*1.3,Math.sin(a)*1.3);node.rotation.set(a,a,0);core.add(node);}
        } else if(i===2) {
          const devices=new T.Group();exhibit.add(devices);devices.position.y=2.55;animations.push(devices);
          const desktop=monitor(devices,3.8,2.25,luminous);desktop.rotation.y=-.15;
          box(devices,.22,.65,.25,0,-1.5,0,gold); box(devices,1.4,.14,.7,0,-1.88,0,navy);
          const tablet=monitor(devices,1.15,1.62,cool,1);tablet.position.set(-1.75,-.58,.75);tablet.rotation.y=.28;
          const phone=monitor(devices,.72,1.45,luminous,1);phone.position.set(1.74,-.65,.95);phone.rotation.y=-.23;
        } else if(i===3) {
          const displays=new T.Group();displays.position.y=2.6;exhibit.add(displays);animations.push(displays);
          for(let j=0;j<3;j++){
            const card=monitor(displays,2.3,1.45,j===1?cool:luminous,j);
            card.position.set((j-1)*1.55,j===1?.65:-.42,j===1?.65:-.35);
            card.rotation.y=(1-j)*.3;
            box(displays,.095,.8,.1,(j-1)*1.55,-1.35,j===1?.65:-.35,gold);
          }
        } else if(i===4) {
          const steps=new T.Group();steps.position.y=.65;exhibit.add(steps);animations.push(steps);
          for(let j=0;j<5;j++){
            const h=.45+j*.54, x=(j-2)*.78;
            box(steps,.6,h,.88,x,h/2,0,navy);box(steps,.64,.06,.92,x,h+.03,0,j===4?gold:slate);
            box(steps,.48,.025,.04,x,h+.06,.48,luminous);
            const cube=new T.Mesh(new T.BoxGeometry(.35,.35,.35),j===4?gold:slate);cube.position.set(x,h+.35,0);cube.rotation.y=.45;steps.add(cube);
          }
          const line=new T.BufferGeometry().setFromPoints(Array.from({length:5},(_,j)=>new T.Vector3((j-2)*.78,.45+j*.54+.35,0)));
          steps.add(new T.Line(line,new T.LineBasicMaterial({color:"#e4c48c"})));
        } else {
          const portal=new T.Group();portal.position.y=2.68;exhibit.add(portal);animations.push(portal);
          const ring=torus(portal,1.85,.085,gold);ring.rotation.y=-.1;
          torus(portal,1.57,.016,luminous);
          const mark=makeLogo(portal,.72);mark.rotation.y=-.15;
        }
      }
      const positions=new Float32Array(150*3);
      for(let i=0;i<150;i++){positions[i*3]=((i*17)%101)/7-7;positions[i*3+1]=.5+((i*29)%67)/15;positions[i*3+2]=8-((i*43)%100);}
      const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(positions,3));
      scene.add(new T.Points(pg,new T.PointsMaterial({color:"#d5b77b",size:.031,opacity:.56,transparent:true})));

      let frame=0, last=0, time=0, progress=0, desired=0, cursorX=0,cursorY=0, mx=0,my=0, visible=true, mobile=false, index=-1;
      const sections=Array.from(host.querySelectorAll<HTMLElement>("[data-journey-chapter]"));
      function scroll() {
        const center=window.innerWidth<760?72:80;
        const centers=sections.map(s=>{const r=s.getBoundingClientRect();return r.top;});
        let next=0;
        if(center>=centers[centers.length-1]) next=centers.length-1;
        else for(let i=0;i<centers.length-1;i++)if(center>=centers[i]&&center<centers[i+1]){next=i+(center-centers[i])/(centers[i+1]-centers[i]);break;}
        desired=next;
        const nearest=Math.max(0,Math.min(chapters.length-1,Math.round(desired)));
        if(nearest!==index){index=nearest;setActive(index);}
        request();
      }
      function resize() {
        if(!target)return;
        const {width,height}=target.getBoundingClientRect();
        if(!width||!height)return;
        mobile=width<760;
        camera.aspect=width/height;camera.fov=mobile?72:54;
        if(mobile)camera.setViewOffset(width,height,0,height*.20,width,height);else camera.clearViewOffset();
        camera.updateProjectionMatrix();
        renderer.setSize(width,height,false);request();scroll();
      }
      function request(){if(!frame&&!disposed)frame=requestAnimationFrame(draw);}
      function draw(now:number){
        frame=0;
        if(disposed||!visible||document.hidden){last=0;return;}
        const still=media.matches||paused.current;
        if(still){progress=Math.round(desired);mx=0;my=0;last=0;}
        else {
          const dt=last?Math.min((now-last)/1000,.4):.016;time+=Math.min(dt,.05);last=now;
          const blend=1-Math.exp(-dt/.20);
          progress+=(desired-progress)*blend;mx+=(cursorX-mx)*blend;my+=(cursorY-my)*blend;
        }
        // A camera travels from room to room, not a sequence of separately embedded canvases.
        const z=-progress*spacing;
        camera.position.set(mobile?3.0:0.2+mx*.35,mobile?3.55:2.55+my*.18,z+(mobile?12.5:9.7));
        camera.lookAt(mobile?3.0:.1+mx*.15,mobile?.05:2.15,z-.2);
        animations.forEach((object,i)=>{
          const phase=time*.65+i*.75;
          object.rotation.y=(i===4?0:-.12)+Math.sin(phase)*.17;
          if(i===0)object.position.y=2.6+Math.sin(phase)*.12;
        });
        renderer.render(scene,camera);
        if(!still)request();
      }
      const pointer=(e:PointerEvent)=>{if(e.pointerType==="touch")return;cursorX=e.clientX/window.innerWidth*2-1;cursorY=1-e.clientY/window.innerHeight*2;};
      const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;request();});
      const sizes=new ResizeObserver(resize);
      observer.observe(host);sizes.observe(target);
      window.addEventListener("scroll",scroll,{passive:true});
      window.addEventListener("pointermove",pointer,{passive:true});
      document.addEventListener("visibilitychange",request);
      wake.current=request;
      resize();setReady(true);
      cleanup=()=>{
        cancelAnimationFrame(frame);observer.disconnect();sizes.disconnect();
        window.removeEventListener("scroll",scroll);window.removeEventListener("pointermove",pointer);document.removeEventListener("visibilitychange",request);
        const geos=new Set<Three.BufferGeometry>(),mats=new Set<Three.Material>();
        scene.traverse(obj=>{if(obj instanceof T.Mesh||obj instanceof T.Line||obj instanceof T.Points){geos.add(obj.geometry);for(const m of Array.isArray(obj.material)?obj.material:[obj.material])mats.add(m);}});
        geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());reflection.dispose();renderer.dispose();renderer.domElement.remove();
      };
    }
    void setup().catch(()=>{ /* All content remains accessible over the static fallback. */ });
    return()=>{disposed=true;media.removeEventListener("change",sync);cleanup?.();wake.current=()=>{};};
  },[]);

  return (
    <div className="studio-journey" ref={root} data-ready={ready}>
      <div className="journey-viewport" aria-hidden>
        <div className="journey-fallback" />
        <div ref={mount} className="journey-canvas" />
        <div className="journey-vignette" />
      </div>
      <div className="journey-controls">
        <nav aria-label="Studio rooms" className="journey-room-navigation">
          {chapters.map(([id,label],i)=>(
            <a key={id} href={`#${id}`} aria-current={active===i?"location":undefined} title={label}>
              <span className="journey-room-dot" /><span className="journey-room-name">{label}</span>
            </a>
          ))}
        </nav>
        {ready&&!reduced&&<button type="button" className="journey-motion" aria-pressed={motionOff} onClick={()=>{paused.current=!paused.current;setMotionOff(paused.current);wake.current();}}>{motionOff?"Resume motion":"Pause motion"}</button>}
      </div>
      <div className="journey-content">{children}</div>
    </div>
  );
}
