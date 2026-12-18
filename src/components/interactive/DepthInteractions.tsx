"use client";
import { useEffect } from "react";

/** Scoped, opt-in depth effects; never transform forms or inputs, or override Motion transforms. */
export function DepthInteractions() {
  useEffect(()=>{
    const media=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let active:HTMLElement|null=null;
    const reset=()=>{if(active){active.style.removeProperty("--depth-x");active.style.removeProperty("--depth-y");active.removeAttribute("data-depth-active");active=null;}};
    const move=(event:PointerEvent)=>{
      if(!media.matches||!(event.target instanceof Element)){reset();return;}
      const card=event.target.closest<HTMLElement>("main article,main figure,main [data-depth-card]");
      if(!card||card.querySelector("form,input,textarea,select,[role=slider]")||card.closest(".studio-journey,.model-scene")){reset();return;}
      if(active!==card){reset();active=card;card.setAttribute("data-depth-active","true");}
      const r=card.getBoundingClientRect();
      active.style.setProperty("--depth-x",`${((event.clientY-r.top)/r.height-.5)*-4}deg`);
      active.style.setProperty("--depth-y",`${((event.clientX-r.left)/r.width-.5)*5}deg`);
    };
    document.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("pointerout",reset);
    media.addEventListener("change",reset);
    return()=>{document.removeEventListener("pointermove",move);document.removeEventListener("pointerout",reset);media.removeEventListener("change",reset);reset();};
  },[]);
  return null;
}
