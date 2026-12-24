for (const root of document.querySelectorAll(".workflow")) {
  const box=root.querySelector(".viewport");
  const media=matchMedia("(max-width:760px)");
  const tools=root.querySelector(".tools");
  tools.hidden=false;
  let zoom, drag, lastWidth;
  function size(action) {
    const svg=box.querySelector(media.matches?".wf-vertical":".wf-horizontal");
    const {width,height}=svg.viewBox.baseVal;
    const fit=Math.min(box.clientWidth/width,parseFloat(getComputedStyle(box).maxHeight)/height,1.25);
    const x=(box.scrollLeft+box.clientWidth/2)/box.scrollWidth;
    const y=(box.scrollTop+box.clientHeight/2)/box.scrollHeight;
    const low=Math.min(.4,fit);
    if(action==="reset") zoom=Math.max(.81,Math.min(1,fit));
    else if(action==="fit") zoom=fit;
    else zoom=Math.max(low,Math.min(3,zoom*(action==="in"?1.25:.8)));
    svg.style.width=Math.floor(width*zoom)+"px";
    svg.style.height=Math.floor(height*zoom)+"px";
    tools.querySelector("output").textContent=Math.round(100*zoom)+"%";
    tools.querySelector('[data-zoom="out"]').disabled=zoom<=low;
    tools.querySelector('[data-zoom="in"]').disabled=zoom>=3;
    const pan=box.scrollWidth>box.clientWidth+1 || box.scrollHeight>box.clientHeight+1;
    root.querySelector(".pan-hint").hidden=!pan;
    box.classList.toggle("pan",pan);
    box.scrollLeft=action==="reset"?0:x*box.scrollWidth-box.clientWidth/2;
    box.scrollTop=action==="reset"?0:y*box.scrollHeight-box.clientHeight/2;
    lastWidth=box.offsetWidth;
  }
  tools.querySelectorAll("button").forEach(b=>b.onclick=()=>size(b.dataset.zoom));
  new ResizeObserver(()=>{if(lastWidth!==box.offsetWidth)size("reset")}).observe(box);
  media.addEventListener("change",()=>size("reset"));
  size("reset");
  // Keep native touch scrolling and keyboard navigation.
  box.addEventListener("pointerdown",e=>{
    if(e.pointerType!=="mouse" || e.button || !box.classList.contains("pan")) return;
    box.setPointerCapture(e.pointerId);
    drag={x:e.clientX+box.scrollLeft,y:e.clientY+box.scrollTop};
  });
  box.addEventListener("pointermove",e=>{
    if(!drag || !box.hasPointerCapture(e.pointerId)) return;
    box.scrollLeft=drag.x-e.clientX;
    box.scrollTop=drag.y-e.clientY;
  });
  box.addEventListener("lostpointercapture",()=>drag=null);
}
