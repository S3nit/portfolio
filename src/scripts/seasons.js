// The hero and its next section share an edge. Keep the art on the hero
// side of that edge so it never changes Miu's landing or pointer targets.
const hero = document.querySelector("main .hero");
const miu = document.querySelector("#miu-trigger");
if (hero && miu) installSeason(hero, miu);

function installSeason(hero, miu) {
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
    const next = miu.dataset.holiday || "off";
    year = miu.dataset.celebrationYear;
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
  let lean = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = last ? Math.min(.05,(now-last)/1000) : 0;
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
      const target = home && act>0 ? build(act%19,dt,playing) : 0;
      lean = home ? lean + ((playing ? target : 0)-lean)*(1-Math.exp(-dt*16)) : 0;
      face.style.rotate = Math.abs(lean) > .01 ? lean+"deg" : "";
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
    const flakes = dark ? ["#d3e9ff","#f5e6ff","#bdeee7"] : ["#85afd9","#b299d6","#76b8b5"];
    const count = Math.min(particles.length,Math.ceil(width/11));
    for (let i=0;i<count;i++) {
      const p=particles[i];
      const y = (p.y*height + t*(12+17*p.size))%height;
      const x = p.x*width-origin + sin(p.phase+t*.75)*9+sin(t*.37)*6;
      const clear = width<680 ? Math.max(ease((Math.abs(x+origin-width/2)-66)/18),ease((y-height+62)/18)) : 1;
      ctx.globalAlpha = clear*ease(y/58)*ease((height-y)/10)*(.3+.44*p.size);
      const radius=.6+p.size*1.35;
      dot(x,y-height,radius,flakes[i%3]);
      if (i%9===0) {
        const ray=radius*(1.6+.6*sin(p.phase+t*2));
        dot(x,y-height,.55,flakes[i%3],ray);
        dot(x,y-height,ray,flakes[i%3],.55);
      }
    }
    ctx.globalAlpha=1;
    const bank=ctx.createLinearGradient(-150,0,width-origin,0);
    const frost=dark ? "#c1d7ef" : "#d1e3f2";
    bank.addColorStop(0,frost+"00");
    bank.addColorStop(.4,frost);
    bank.addColorStop(1,frost+"00");
    ctx.fillStyle=bank;
    ctx.beginPath();ctx.moveTo(-150,0);
    ctx.bezierCurveTo(-105,-9,-79,0,-53,-4);
    ctx.quadraticCurveTo(-12,-6,38,0);ctx.fill();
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

    if (playing && t>=5.1 && t-dt<5.1) cheer();
    ctx.save();
    ctx.translate(-68,0);
    ctx.globalAlpha = ease(t/.32)*(1-ease((t-17)/1.9));
    const settle = Math.max(0,t-3.8);
    const bounce = Math.exp(-settle*8)*sin(settle*19);
    ctx.scale(1+.05*bounce,1-.075*bounce);
    const r = 4+roll*12;
    dot(42*(1-roll),-2,r+3,"#7d86b333",2.8);
    ball(42*(1-roll),2-r,r);
    if (t>2.55) {
      const h = 12*ease((t-2.55)/.35);
      ball(42*(1-toss),-7-29*toss-25*sin(PI*toss),h);
    }
    if (dress>0) {
      ctx.save();
      ctx.globalAlpha *= dress;
      ctx.translate(0,-25);
      ctx.scale(.5+.5*dress,.5+.5*dress);
      ctx.translate(0,25);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#ca6577";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-10,-26);ctx.quadraticCurveTo(0,-22,10,-26);
      ctx.moveTo(-6,-24);ctx.lineTo(-9,-15);ctx.stroke();
      for(const side of [-1,1]){
        dot(side*5,-38,1.35,"#604550",1.6-1.4*Math.exp(-Math.pow(((t-8)%5)/.095,2)));
        dot(side*8,-34,2,"#ffadac",1.1);
      }
      dot(0,-17,1.4,"#604550");dot(0,-10,1.4,"#604550");
      ctx.fillStyle="#ed8a3d";
      ctx.beginPath();ctx.moveTo(0,-37);ctx.lineTo(7,-34);ctx.lineTo(0,-33);ctx.fill();
      ctx.restore();
    }
    if (finish>0) {
      ctx.save();
      ctx.translate(38*(1-finish),-14-30*finish-27*sin(PI*finish));
      const hatTime=Math.max(0,t-5.1);
      ctx.rotate(.7*(1-finish)-.045+.17*sin(hatTime*17)*Math.exp(-hatTime*6));
      ctx.scale(finish,finish);
      dot(0,-4,10,"#f28d78",9);
      dot(0,-13,3.6,"#fff2d7");
      dot(0,0,12,"#c85c74",3);
      ctx.restore();
    }
    ctx.restore();
    return -14*lean;
  }
  function fireworks(dark,playing,dt) {
    const t=elapsed%9;
    const colors=dark ? ["#ffc3a1","#a1e5d8","#c5b2ff"] : ["#e08966","#509ab4","#9274c7"];
    if (playing && t>=1 && t-dt<1) cheer();
    for(let i=0;i<3;i++){
      const u=t-i*2.5;
      if (u<0 || u>2.45) continue;
      const compact=width<680;
      const x=compact ? (i===1 ? 34-origin : -8-i*4) : -[80,Math.min(width*.58,255),Math.min(width*.39,164)][i];
      const y=compact ? -[93,79,84][i] : -[96,83,110][i];
      const color=colors[i];
      const halo=ctx.createRadialGradient(x,y,0,x,y,34);
      halo.addColorStop(0,color+"45");
      halo.addColorStop(1,color+"00");
      ctx.globalAlpha=ease((u-.85)/.16)*(1-ease((u-1)/.55));
      dot(x,y,34,halo);
      ctx.globalAlpha=1;
      if (u<1) {
        for(let j=0;j<9;j++) {
          const phase=Math.max(0,u-j*.022);
          ctx.globalAlpha=ease(phase*6)*(1-j/10);
          dot(x+sin(PI*phase)*5,y*(1-(1-phase)**2),2-j*.18,color);
        }
        ctx.globalAlpha=1;
      } else {
        const p=(u-1)/1.45;
        ctx.globalAlpha=1-ease((p-.36)/.64);
        for(let j=0;j<26;j++){
          const angle=j*PI/13+i*.45;
          const distance=(j%2?29:42)*(compact ? .67 : 1)*(1-(1-p)**3);
          const dx=cos(angle), dy=sin(angle);
          const px=x+distance*dx, py=y+distance*dy+26*p*p;
          ctx.beginPath();
          ctx.moveTo(px,py);
          ctx.lineTo(px-dx*6*(1-p),py-(dy+1.4*p)*6*(1-p));
          ctx.lineWidth=1.7-p;
          ctx.strokeStyle=color;
          ctx.stroke();
          dot(px,py,(1.8-p)*(.9+.18*sin(15*p+j)),color);
        }
        ctx.globalAlpha=1;
      }
    }
    const gold=ctx.createLinearGradient(-103,0,-43,0);
    gold.addColorStop(0,dark ? "#ffcbac" : "#b85d46");
    gold.addColorStop(1,dark ? "#dcc0ff" : "#8054ab");
    ctx.fillStyle=gold;
    ctx.font="700 21px system-ui,sans-serif";
    ctx.textAlign="center";
    ctx.globalAlpha=ease((t-1)*2)*(1-ease(t-8));
    ctx.fillText(String(year),-73,-6+7*(1-ease((t-1)*2)));
  }
  document.addEventListener("visibilitychange",calendar);
  reduced.addEventListener("change",sync);
  window.addEventListener("pageshow",calendar);
  calendar();
  miu.addEventListener("miu-season",calendar);
}

