"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RotateCcw, RotateCw, Scan } from "lucide-react";
import type * as Three from "three";

export type ModelKind = "about" | "services" | "portfolio" | "contact" | "wheel" | "aircon" | "coffee" | "burger" | "house" | "car" | "pizza" | "shirt";
type Props = { kind: ModelKind; label: string; className?: string; color?: string; fallback?: ReactNode };

const palettes: Record<ModelKind, string> = {
  about:"#c6a76a",services:"#c6a76a",portfolio:"#c6a76a",contact:"#c6a76a",wheel:"#ff5a1f",aircon:"#0a6e94",
  coffee:"#936344",burger:"#e9ac4e",house:"#b78e6a",car:"#b9a98a",pizza:"#c58d55",shirt:"#a3a7ab",
};

export function ModelScene({kind,label,className="",color,fallback}: Props) {
  const host=useRef<HTMLDivElement>(null), mount=useRef<HTMLDivElement>(null);
  const rotation=useRef(0), redraw=useRef<()=>void>(()=>{}), changeColor=useRef<(value:string)=>void>(()=>{});
  const currentColor=useRef(color);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{currentColor.current=color;if(color)changeColor.current(color);},[color]);

  useEffect(()=>{
    const element=host.current, target=mount.current;
    if(!element||!target)return;
    let disposed=false,cleanup:(()=>void)|undefined,started=false;
    const pref=window.matchMedia("(prefers-reduced-motion: reduce)");
    const queue=()=>redraw.current();
    pref.addEventListener("change",queue);
    async function init() {
      const T=await import("three");
      const {RoundedBoxGeometry}=await import("three/addons/geometries/RoundedBoxGeometry.js");
      const {RoomEnvironment}=await import("three/addons/environments/RoomEnvironment.js");
      if(disposed||!target||!element)return;
      let renderer:Three.WebGLRenderer;
      try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});}catch{setFailed(true);return;}
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor(0,0);
      renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
      target.appendChild(renderer.domElement);
      const scene=new T.Scene(), group=new T.Group();scene.add(group);
      const camera=new T.OrthographicCamera(-3,3,2.5,-2.5,.1,50);camera.position.set(5,3.7,8);camera.lookAt(0,0,0);
      const pmrem=new T.PMREMGenerator(renderer), room=new RoomEnvironment(), env=pmrem.fromScene(room,.06);
      scene.environment=env.texture;scene.environmentIntensity=.72;room.dispose();pmrem.dispose();
      scene.add(new T.HemisphereLight("#fff7e6","#8692aa",2.0));
      const key=new T.DirectionalLight("#fff2d7",3.4);key.position.set(-3,5,6);scene.add(key);
      const fill=new T.DirectionalLight("#d0e6ff",2.0);fill.position.set(5,3,-4);scene.add(fill);
      const mat=(c:string,metalness=0,roughness=.45)=>new T.MeshStandardMaterial({color:c,metalness,roughness});
      const accent=mat(currentColor.current||palettes[kind],kind==="shirt"?0:.42,.37), dark=mat("#152032",.45,.36), white=mat("#f0e9df",.08,.36), metal=mat("#adbac4",.8,.25);
      const glow=new T.MeshBasicMaterial({color:palettes[kind]});
      function mesh(g:Three.BufferGeometry,m:Three.Material,x=0,y=0,z=0,parent:Three.Object3D=group){const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj;}
      function box(w:number,h:number,d:number,m:Three.Material,x=0,y=0,z=0,parent:Three.Object3D=group,r=.04){return mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/3,h/3,d/3)),m,x,y,z,parent);}
      function cyl(rt:number,rb:number,h:number,m:Three.Material,x=0,y=0,z=0,parent:Three.Object3D=group){return mesh(new T.CylinderGeometry(rt,rb,h,48),m,x,y,z,parent);}
      function sphere(r:number,m:Three.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1){const o=mesh(new T.SphereGeometry(r,24,16),m,x,y,z);o.scale.set(sx,sy,sz);return o;}
      function ring(r:number,t:number,m:Three.Material,x=0,y=0,z=0,parent:Three.Object3D=group){return mesh(new T.TorusGeometry(r,t,9,72),m,x,y,z,parent);}
      function browser(w:number,h:number,x:number,y:number,z:number,angle:number){
        const p=new T.Group();p.position.set(x,y,z);p.rotation.y=angle;group.add(p);
        box(w+.10,h+.10,.16,metal,0,0,0,p);box(w,h,.08,dark,0,0,.11,p);
        box(w-.18,.12,.03,accent,0,h/2-.14,.17,p);
        box(w*.43,.12,.03,white,-w*.18,h*.12,.18,p);box(w*.34,.065,.03,metal,-w*.225,-h*.02,.18,p);
        box(w*.29,.065,.03,metal,-w*.25,-h*.12,.18,p);box(w*.25,h*.5,.035,accent,w*.28,-h*.05,.18,p);
        box(w*.19,.14,.035,accent,-w*.31,-h*.28,.18,p);return p;
      }
      if(kind==="about"){
        mesh(new T.IcosahedronGeometry(1.30,0),accent);
        for(let i=0;i<3;i++){const t=ring(1.75+i*.18,.026,i===1?metal:accent);t.rotation.set(.5+i*.56,.6*i,i*.6);}
        for(let i=0;i<5;i++){const a=i*Math.PI*2/5; sphere(.11,white,Math.cos(a)*2,Math.sin(a)*1.4,Math.sin(a)*.8);}
      }else if(kind==="services"){
        browser(3.5,2.15,0,.45,-.1,-.10);box(.22,.75,.25,metal,0,-.98,-.1);box(1.35,.12,.72,metal,0,-1.35,-.1);
        browser(1.05,1.48,-1.45,-.5,.75,.24);browser(.72,1.32,1.47,-.62,.85,-.18);
      }else if(kind==="portfolio"){
        browser(2.45,1.52,-.95,.30,0,.28);browser(2.45,1.52,.74,.8,-.45,-.23);browser(2.45,1.52,.45,-.67,.60,-.16);
      }else if(kind==="contact"){
        box(3.05,2.0,.45,accent,0,0,0,group,.16);
        const lower=box(.65,.65,.44,accent,-.91,-.82,0);lower.rotation.z=.78;
        for(let i=0;i<3;i++)sphere(.16,white,-.65+i*.65,.12,.29);
        const orbit=ring(2.0,.022,metal);orbit.rotation.set(.9,.4,0);
      }else if(kind==="wheel"){
        const rubber=mat("#161719",.08,.85), alloy=mat("#a7abb0",.9,.25);
        ring(1.46,.34,rubber);ring(1.17,.094,alloy,0,0,.18);ring(1.10,.075,alloy,0,0,-.18);
        const hub=cyl(.27,.27,.35,alloy);hub.rotation.x=Math.PI/2;
        for(let i=0;i<8;i++){const a=i*Math.PI/4;const spoke=box(.15,1.12,.13,alloy,Math.sin(a)*.68,Math.cos(a)*.68,.20);spoke.rotation.z=-a;}
        for(let i=0;i<44;i++){const a=i*Math.PI*2/44;const tread=box(.07,.14,.42,rubber,Math.cos(a)*1.72,Math.sin(a)*1.72,0);tread.rotation.z=a;}
        box(.34,.55,.18,accent,.70,.53,-.01);
      }else if(kind==="aircon"){
        box(3.8,1.24,.85,white,0,.65,0,group,.20);box(3.4,.13,.06,metal,0,.31,.45);box(3.35,.35,.06,dark,0,.03,.44);
        for(let i=0;i<12;i++)box(.018,.28,.045,white,-1.5+i*.27,.03,.49);
        box(.36,.10,.04,glow,1.31,.68,.46);box(3.2,.12,.10,white,0,-.17,.47);
        for(let i=0;i<4;i++){const pts=[];for(let j=0;j<24;j++){const t=j/23;pts.push(new T.Vector3(-1.20+i*.8,-.25-t*1.3,.44+Math.sin(t*Math.PI*.6)*.88));}const curve=new T.CatmullRomCurve3(pts);mesh(new T.TubeGeometry(curve,24,.022,6,false),accent);}
      }else if(kind==="coffee"){
        const ceramic=mat("#ece1d0",.03,.27), coffee=mat("#462818",.04,.48);
        cyl(1.52,1.41,.13,ceramic,0,-1.12,0);
        const profile=[[.01,-.93],[.65,-.93],[.78,-.70],[.91,.40],[.88,.52],[.78,.52],[.79,.38],[.69,-.64],[.52,-.78],[.01,-.78]].map(([x,y])=>new T.Vector2(x,y));
        mesh(new T.LatheGeometry(profile,64),ceramic);
        cyl(.78,.78,.025,coffee,0,.34,0);const handle=ring(.52,.12,ceramic,.97,-.19,0);handle.scale.y=.83;
        const latte=mat("#d8b08a",0,.75);for(let i=0;i<3;i++){const r=ring(.22+i*.13,.024,latte,0,.36,0);r.rotation.x=Math.PI/2;r.scale.x=1.12;}
      }else if(kind==="burger"){
        const bun=mat("#bf722b",.02,.58), patty=mat("#573021",0,.85), cheese=mat("#f7c84f",0,.55), lettuce=mat("#448a35",0,.72), tomato=mat("#c53a25",0,.55);
        sphere(1.44,bun,0,-1.05,0,1,.29,1);cyl(1.34,1.32,.14,lettuce,0,-.72,0);
        cyl(1.31,1.37,.30,patty,0,-.48,0);box(2.12,.09,2.12,cheese,0,-.28,0).rotation.y=.38;
        cyl(1.26,1.30,.2,tomato,0,-.13,0);cyl(1.32,1.37,.31,patty,0,.15,0);box(2.15,.09,2.15,cheese,0,.36,0).rotation.y=-.27;
        for(let i=0;i<16;i++){const a=i*Math.PI/8;sphere(.19,lettuce,1.20*Math.cos(a),.45,1.2*Math.sin(a),1.4,.37,1);}
        sphere(1.48,bun,0,.75,0,1,.49,1);
        const sesame=mat("#f4d49b",0,.8);for(let i=0;i<25;i++){const a=i*2.399963,r=.18+((i*13)%25)/28;const y=.75+.73*Math.sqrt(1-r*r);const seed=sphere(.06,sesame,Math.cos(a)*r*1.4,y,Math.sin(a)*r*1.4,1.5,.25,.48);seed.rotation.y=a;}
      }else if(kind==="house"){
        const wall=mat("#e5dac8",0,.75), timber=mat("#816149",0,.67), glass=mat("#304b58",.55,.18), green=mat("#687d58",0,.85);
        box(4.0,.18,3.15,timber,0,-1.1,0);
        box(2.6,1.45,1.7,wall,-.34,-.28,-.10);box(1.2,1.1,1.48,wall,1.05,-.45,.35);
        box(2.83,.19,1.96,timber,-.34,.55,-.1);box(1.45,.17,1.75,timber,1.06,.17,.35);
        box(1.15,1.02,.035,glass,-.70,-.38,.78);box(.035,1.02,.055,metal,-.70,-.38,.80);
        box(.63,.92,.035,glass,1.0,-.49,1.10);box(.98,.82,.035,glass,.60,-.42,.78);
        for(let i=0;i<7;i++)box(.055,1.4,.09,timber,-1.53+i*.18,-.28,.85);
        box(.13,.92,.13,timber,1.64,-.55,-.96);sphere(.58,green,1.64,.12,-.96,.78,1.14,.78);
        box(.65,.025,1.2,glass,0,-.99,1.02);
      }else if(kind==="car"){
        const paint=mat("#252a31",.88,.22), rubber=mat("#141519",.04,.82), windowMat=mat("#1f3545",.65,.19);
        box(3.55,.63,1.48,paint,0,-.26,0,group,.27);box(1.9,.65,1.36,paint,-.16,.26,0,group,.30);
        box(1.66,.35,1.39,windowMat,-.15,.32,0,group,.13);
        box(1.69,.14,1.20,paint,-.15,.55,0,group,.07);
        for(const x of [-1.09,1.09])for(const z of [-.77,.77]){const tire=cyl(.45,.45,.31,rubber,x,-.54,z);tire.rotation.x=Math.PI/2;const hub=cyl(.27,.27,.325,metal,x,-.54,z);hub.rotation.x=Math.PI/2;}
        for(const z of [-.49,.49]){box(.065,.16,.37,white,1.77,-.16,z);box(.065,.13,.35,accent,-1.77,-.16,z);}
      }else if(kind==="pizza"){
        const plate=mat("#e9e3d9",.03,.36), crust=mat("#c28343",0,.72), sauce=mat("#a83828",0,.65), cheese=mat("#f0ce83",0,.65), pepper=mat("#982e27",0,.7), basil=mat("#50803e",0,.8);
        cyl(1.86,1.74,.13,plate,0,-.34,0);cyl(1.58,1.54,.22,crust,0,-.16,0);cyl(1.38,1.38,.04,sauce,0,-.025,0);cyl(1.34,1.34,.04,cheese,0,.015,0);
        const crustR=ring(1.43,.15,crust,0,.05,0);crustR.rotation.x=Math.PI/2;
        for(let i=0;i<12;i++){const a=i*2.399963,r=.24+(i%4)*.28;cyl(.16,.16,.05,pepper,Math.cos(a)*r,.07,Math.sin(a)*r);if(i%2===0)sphere(.11,basil,Math.sin(a)*r,.10,Math.cos(a)*r,1.4,.15,.65);}
      }else if(kind==="shirt"){
        const shape=new T.Shape();const points=[[-.43,1.2],[-1.05,.99],[-1.58,.32],[-.95,-.12],[-.69,.24],[-.69,-1.2],[.69,-1.2],[.69,.24],[.95,-.12],[1.58,.32],[1.05,.99],[.43,1.2],[.25,.94],[0,.88],[-.25,.94]];
        points.forEach(([x,y],i)=>i===0?shape.moveTo(x,y):shape.lineTo(x,y));shape.closePath();
        const g=new T.ExtrudeGeometry(shape,{depth:.29,bevelEnabled:true,bevelSize:.075,bevelThickness:.06,bevelSegments:4,steps:1});g.translate(0,0,-.15);mesh(g,accent);
        box(.52,.46,.04,accent,.25,-.26,.23,group,.03);
      }
      const bbox=new T.Box3().setFromObject(group), center=bbox.getCenter(new T.Vector3()), dimensions=bbox.getSize(new T.Vector3());
      group.position.sub(center);
      const pivot=new T.Group();scene.add(pivot);pivot.add(group);
      const extent=Math.max(dimensions.x,dimensions.y,dimensions.z)*1.31;
      // Soft stage shadow: transparent procedural texture, no extra image download.
      const canvas=document.createElement("canvas");canvas.width=canvas.height=128;
      const ctx=canvas.getContext("2d");let shadow:Three.CanvasTexture|undefined;
      if(ctx){const gradient=ctx.createRadialGradient(64,64,4,64,64,64);gradient.addColorStop(0,"rgba(0,0,0,.25)");gradient.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);shadow=new T.CanvasTexture(canvas);const plane=new T.Mesh(new T.PlaneGeometry(extent*1.05,extent*.9),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));plane.rotation.x=-Math.PI/2;plane.position.y=-dimensions.y/2-.12;scene.add(plane);}
      let frame=0,visible=true,hoverX=0,hoverY=0,currentX=0,currentY=0,drag=false,startX=0,base=0;
      function request(){if(!frame&&!disposed)frame=requestAnimationFrame(draw);}
      function draw(){frame=0;if(!visible||disposed||document.hidden)return;const still=pref.matches;const desired=rotation.current+(still?0:hoverX*.19);const dy=still?0:hoverY*.13;
        currentX=still?desired:currentX+(desired-currentX)*.17;currentY=still?dy:currentY+(dy-currentY)*.17;
        pivot.rotation.y=currentX;pivot.rotation.x=currentY;
        renderer.render(scene,camera);
        if(Math.abs(desired-currentX)+Math.abs(dy-currentY)>.001)request();}
      function resize(){if(!target)return;const r=target.getBoundingClientRect();if(!r.width||!r.height)return;const aspect=r.width/r.height;const h=extent/Math.min(1,aspect);camera.left=-h*aspect/2;camera.right=h*aspect/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();renderer.setSize(r.width,r.height,false);request();}
      const move=(e:PointerEvent)=>{if(drag){rotation.current=base+(e.clientX-startX)*.012;request();return;}if(pref.matches||e.pointerType==="touch")return;const r=target!.getBoundingClientRect();hoverX=(e.clientX-r.left)/r.width*2-1;hoverY=(e.clientY-r.top)/r.height*2-1;request();};
      const down=(e:PointerEvent)=>{if(e.button!==0)return;drag=true;startX=e.clientX;base=rotation.current;target!.setPointerCapture(e.pointerId);};
      const up=()=>{drag=false;hoverX=0;hoverY=0;request();};
      const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;request();});
      const sizing=new ResizeObserver(resize);observer.observe(element);sizing.observe(target);
      target.addEventListener("pointermove",move);target.addEventListener("pointerdown",down);target.addEventListener("pointerup",up);target.addEventListener("pointercancel",up);target.addEventListener("pointerleave",up);
      document.addEventListener("visibilitychange",request);
      redraw.current=request;changeColor.current=(value)=>{accent.color.set(value);request();};resize();setReady(true);
      cleanup=()=>{cancelAnimationFrame(frame);observer.disconnect();sizing.disconnect();document.removeEventListener("visibilitychange",request);target.removeEventListener("pointermove",move);target.removeEventListener("pointerdown",down);target.removeEventListener("pointerup",up);target.removeEventListener("pointercancel",up);target.removeEventListener("pointerleave",up);const gs=new Set<Three.BufferGeometry>(),ms=new Set<Three.Material>();scene.traverse(o=>{if(o instanceof T.Mesh){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])ms.add(m);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());shadow?.dispose();env.dispose();renderer.dispose();renderer.domElement.remove();};
    }
    const lazy=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!started){started=true;lazy.disconnect();void init().catch(()=>{if(!disposed)setFailed(true);});}},{rootMargin:"180px"});
    lazy.observe(element);
    return()=>{disposed=true;lazy.disconnect();pref.removeEventListener("change",queue);cleanup?.();redraw.current=()=>{};changeColor.current=()=>{};};
  },[kind]);
  function turn(by:number){rotation.current+=by;redraw.current();}
  return <div ref={host} className={`model-scene ${className}`} data-model={kind} data-ready={ready} data-failed={failed} role="group" aria-label={label}>
    {fallback&&<div className="model-fallback">{fallback}</div>}
    <div ref={mount} className="model-canvas" aria-hidden />
    {ready&&<div className="model-controls"><span className="model-hint">Drag to rotate</span><button type="button" onClick={()=>turn(-Math.PI/4)} aria-label="Rotate model left"><RotateCcw size={16}/></button><button type="button" onClick={()=>{rotation.current=0;redraw.current();}} aria-label="Reset model view"><Scan size={16}/></button><button type="button" onClick={()=>turn(Math.PI/4)} aria-label="Rotate model right"><RotateCw size={16}/></button></div>}
  </div>;
}
