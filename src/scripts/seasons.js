// The hero and its next section share an edge. Keep the art on the hero
// side of that edge so it never changes Miu's landing or pointer targets.
const hero = document.querySelector("main .hero");
const miu = document.querySelector("#miu-trigger");
if (hero && miu) installSeason(hero, miu);

function installSeason(hero, miu) {
  const preview = new URLSearchParams(location.search).get("season");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const layer = document.createElement("canvas");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:absolute;bottom:0;right:0;pointer-events:none;height:154px;max-width:100%";
  const ctx = layer.getContext("2d");
  if (!ctx) return;
  const face = miu.querySelector("canvas");
  let scene, year, width, origin, visible = false, frame, last, elapsed = 0, act = 0;
  const height = 154;
  const particles = Array.from({length: 84}, () => ({
    x: Math.random(), y: Math.random(), size: Math.random(), phase: Math.random()*6.28
  }));

  function calendar() {
    const date = new Date();
    const month = date.getMonth()+1, day = date.getDate();
    const next = preview === "christmas" || preview === "new-year" || preview === "off"
      ? preview
      : month === 12 && day < 31 ? "christmas"
      : (month === 12 || (month === 1 && day <= 3)) ? "new-year" : "off";
    year = date.getFullYear() + Number(month === 12);
    if (scene !== next) {
      scene = next;
      act = elapsed = 0;
      face.style.rotate = "";
      if (scene === "off") {
        observer.disconnect();
        layer.remove();
        resize.disconnect();
      } else {
        layer.dataset.season = scene;
        hero.append(layer);
        observer.observe(layer);
        resize.observe(hero);
        resize.observe(miu);
        measure();
      }
    }
    sync();
  }
  function measure() {
    width = hero.clientWidth;
    origin = width - miu.offsetWidth/2;
    const scale = Math.min(devicePixelRatio || 1, 2);
    layer.width = Math.round(width*scale);
    layer.height = Math.round(height*scale);
    layer.style.width = width+"px";
    ctx.setTransform(scale,0,0,scale,0,0);
    sync();
  }
  const resize = new ResizeObserver(measure);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (document.hidden || !visible || scene === "off" || reduced.matches) {
      face.style.rotate = "";
      ctx.clearRect(0,0,width,height);
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (last && now-last < 30) return;
    const dt = last ? Math.min(.08,(now-last)/1000) : 0;
    last = now;
    elapsed += dt;
    const dark = document.documentElement.dataset.theme === "dark";
    const home = miu.hasAttribute("data-at-start");
    const playing = home && miu.getAttribute("aria-expanded") === "false";
    if (playing) act += dt;
    if (!home) act = 0;
    ctx.clearRect(0,0,width,height);
    ctx.save();
    ctx.translate(origin,height);
    if (scene === "christmas") {
      snow(dark);
      if (home && act>0) build(act%19, dt, playing);
      if (!playing) face.style.rotate = "";
    } else {
      fireworks(dark,playing,dt);
    }
    ctx.restore();
  }
  const {sin,cos,PI} = Math;
  function ease(t) {
    const u = Math.min(1,Math.max(0,t));
    return u*u*(3-2*u);
  }
  function dot(x,y,r,color,ry=r) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x,y,r,ry,0,0,PI*2);
    ctx.fill();
  }
  function snow(dark) {
    const t = elapsed;
    const count = Math.min(particles.length,Math.ceil(width/11));
    for (let i=0;i<count;i++) {
      const p=particles[i];
      const y = (p.y*height + t*(14+19*p.size))%height;
      const x = p.x*width-origin + sin(p.phase+t*.85)*9;
      ctx.globalAlpha = ease(y/58)*(.38+.48*p.size);
      if (width<680 && Math.abs(x+origin-width/2)<70 && y<height-61) continue;
      dot(x,y-height,.65+p.size*1.55,dark ? "#e0f4ff" : "#9abed9");
    }
    ctx.globalAlpha = 1;
    for (let i=0;i<15;i++)
      dot(-123+i*10,0,14,dark ? "#a9c4dc" : "#d8e8f5",2+1.5*cos(i*1.8));
  }
  function ball(x,y,r) {
    if (r <= 0) return;
    const shade = ctx.createRadialGradient(x-r*.35,y-r*.45,0,x,y,r);
    shade.addColorStop(0,"#fff");
    shade.addColorStop(.68,"#f4fbff");
    shade.addColorStop(1,"#bdd6ed");
    dot(x,y,r,shade);
    ctx.strokeStyle = "#93b2cf";
    ctx.lineWidth = .8;
    ctx.stroke();
  }
  function cheer() {
    miu.dispatchEvent(new Event("miu-celebrate"));
  }
  function build(t,dt,playing) {
    const roll = ease(t/2.2), toss = ease((t-2.55)/1.25);
    const dress = ease((t-3.8)/.5);
    const finish = ease((t-4.3)/.8);
    const lean = sin(PI*roll) + sin(PI*toss) + .6*sin(PI*finish);
    face.style.rotate = -14*lean+"deg";
    if (playing && t>=5.1 && t-dt<5.1) cheer();
    ctx.save();
    ctx.translate(-68,0);
    ctx.globalAlpha = 1-ease((t-17)/1.9);
    const r = 4+roll*12;
    ball(42*(1-roll),2-r,r);
    if (t>2.55) {
      const h = 12*ease((t-2.55)/.35);
      ball(42*(1-toss),-7-29*toss-25*sin(PI*toss),h);
    }
    if (dress>0) {
      ctx.save();
      ctx.globalAlpha *= dress;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#ad3749";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-10,-26);ctx.quadraticCurveTo(0,-22,10,-26);
      ctx.moveTo(-6,-24);ctx.lineTo(-9,-15);ctx.stroke();
      for(const side of [-1,1]){
        dot(side*5,-38,1.45,"#364058");
        dot(side*8,-34,2,"#ffadac",1.1);
      }
      dot(0,-17,1.4,"#364058");dot(0,-10,1.4,"#364058");
      ctx.fillStyle="#ed8a3d";
      ctx.beginPath();ctx.moveTo(0,-37);ctx.lineTo(7,-34);ctx.lineTo(0,-33);ctx.fill();
      ctx.restore();
    }
    if (finish>0) {
      ctx.save();
      ctx.translate(38*(1-finish),-14-30*finish-27*sin(PI*finish));
      ctx.rotate(.7*(1-finish)-.045);
      ctx.scale(finish,finish);
      dot(0,-4,10,"#db4957",9);
      dot(0,-13,3.2,"#ffda9b");
      dot(0,0,12,"#ac3046",3);
      ctx.restore();
    }
    ctx.restore();
  }
  function fireworks(dark,playing,dt) {
    const t=elapsed%9;
    const colors=dark ? ["#ffd58f","#95dfff","#ffa6c9"] : ["#ce812a","#557bc6","#d15480"];
    if (playing && t>=1 && t-dt<1) cheer();
    for(let i=0;i<3;i++){
      const u=t-i*2.5;
      if (u<0 || u>2.45) continue;
      const compact=width<680;
      const x=compact ? (i===1 ? 34-origin : -8-i*4) : -[80,Math.min(width*.58,255),Math.min(width*.39,164)][i];
      const y=compact ? -[93,79,84][i] : -[96,83,110][i];
      const color=colors[i];
      if (u<1) {
        for(let j=0;j<7;j++) dot(x,y*ease(u-j*.03),2-j*.28,color);
      } else {
        const p=(u-1)/1.45;
        ctx.globalAlpha=1-ease((p-.36)/.64);
        for(let j=0;j<26;j++){
          const angle=j*PI/13;
          const distance=(j%2?29:42)*(compact ? .67 : 1)*(1-(1-p)**3);
          const dx=cos(angle), dy=sin(angle);
          const px=x+distance*dx, py=y+distance*dy+26*p*p;
          ctx.beginPath();
          ctx.moveTo(px,py);
          ctx.lineTo(px-dx*6*(1-p),py-(dy+1.4*p)*6*(1-p));
          ctx.lineWidth=1.6;
          ctx.strokeStyle=color;
          ctx.stroke();
          dot(px,py,1.8-p,color);
        }
        ctx.globalAlpha=1;
      }
    }
    ctx.fillStyle=dark ? "#ffda95" : "#aa6929";
    ctx.font="700 21px system-ui,sans-serif";
    ctx.textAlign="center";
    ctx.globalAlpha=ease((t-1)*2)*(1-ease(t-8));
    ctx.fillText(String(year),-73,-6);
  }
  document.addEventListener("visibilitychange",calendar);
  reduced.addEventListener("change",sync);
  window.addEventListener("pageshow",calendar);
  calendar();
  // Re-evaluate through midnight, even when the page stays open.
  setInterval(calendar,60000);
}
