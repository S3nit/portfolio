// The hero and its next section share an edge. Keep the art on the hero
// side of that edge so it never changes Miu's landing or pointer targets.
const hero = document.querySelector("main .hero");
const miu = document.querySelector("#miu-trigger");
if (hero && miu) installSeason(hero, miu);

function installSeason(hero, miu) {
  const mobile = matchMedia("(max-width: 760px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const layer = document.createElement("canvas");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:absolute;bottom:0;right:0;pointer-events:none;height:154px;max-width:100%";
  const ctx = layer.getContext("2d");
  if (!ctx) return;
  const nav = document.getElementById("navigation");
  const face = miu.querySelector("canvas");
  let scene, year, width, origin, visible = false, frame, last, elapsed = 0, act = 0;
  let height = 154, lighting = 0;
  const swings = [];
  let pointer = null;
  function release() { pointer = null; }
  window.addEventListener("pointermove", e => {
    if (scene !== "vesak" || !visible || reduced.matches) return;
    const rect = layer.getBoundingClientRect();
    pointer = {x:e.clientX-rect.left, y:e.clientY-rect.bottom};
  }, {passive:true});
  window.addEventListener("pointerup", e => { if(e.pointerType!=="mouse") release(); });
  window.addEventListener("pointercancel", release);
  document.addEventListener("pointerleave", release);
  window.addEventListener("scroll",release,{passive:true});
  window.addEventListener("blur",release);
  const particles = Array.from({length: 84}, () => ({
    x: Math.random(), y: Math.random(), size: Math.random(), phase: Math.random()*6.28
  }));

  function calendar() {
    const next = miu.dataset.holiday || "off";
    year = miu.dataset.celebrationYear;
    if (scene !== next) {
      scene = next;
      pose();
      act = elapsed = lighting = 0;
      release();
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
  let yearHeight, miuWidth;
  function measure() {
    width = hero.clientWidth;
    const links = hero.querySelector(".hero-links");
    const room = links ? hero.getBoundingClientRect().bottom - links.getBoundingClientRect().bottom : 128;
    yearHeight = Math.min(104, (width-124)/3.3, Math.max(32,room-13));
    miuWidth = miu.offsetWidth;
    origin = width - miuWidth/2;
    const scale = Math.min(devicePixelRatio || 1, 2);
    // Span the gap above the hero, up to the header in its unscrolled position.
    height = scene==="vesak" && !mobile.matches
      ? Math.ceil(hero.getBoundingClientRect().bottom + scrollY - document.querySelector("header").offsetHeight)
      : 154;
    layer.style.height = height+"px";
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
    if (reduced.matches) pose();
    if (document.hidden || !visible || scene === "off" || reduced.matches) {
      face.style.rotate = "";
      ctx.clearRect(0,0,width,height);
      if (scene==="vesak" && visible && reduced.matches && !document.hidden) {
        ctx.save();ctx.translate(origin,height);vesak(document.documentElement.dataset.theme==="dark",0,true);ctx.restore();
      }
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  const capTime = 21, collapseTime = capTime + 40, cycle = collapseTime + 4;
  let lean = 0;
  function pose(offset=0,turn=0,active=false,nap=false) {
    miu.dispatchEvent(new CustomEvent("miu-stage",{detail:{offset,turn,active,nap}}));
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const seconds = last ? (now-last)/1000 : 0;
    const dt = Math.min(.05, seconds);
    last = now;
    elapsed += dt;
    const dark = document.documentElement.dataset.theme === "dark";
    const home = miu.hasAttribute("data-at-start");
    const menuOpen = nav?.classList.contains("open");
    const playing = home && !menuOpen && miu.getAttribute("aria-expanded") === "false";
    // Leave the completed sculpture on the bar if Miu is carried away.
    // Only an uninterrupted show goes on to collapse and rebuild it.
    const holding = act>=capTime && act<collapseTime;
    if (!home) {
      if (!holding) act = 0;
    } else if (!menuOpen && (playing || act>=capTime)) {
      act = (act+(holding ? seconds : dt))%cycle;
    }
    ctx.clearRect(0,0,width,height);
    ctx.save();
    ctx.translate(origin,height);
    if (scene === "christmas") {
      snow(dark);
      const target = home || act>=capTime ? build(act,dt,playing,home) : 0;
      lean = home ? lean + ((playing ? target : 0)-lean)*(1-Math.exp(-dt*16)) : 0;
      face.style.rotate = Math.abs(lean) > .01 ? lean+"deg" : "";
    } else if(scene==="vesak") {
      if (playing) lighting += dt;
      vesak(dark,elapsed,false,dt,home);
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
    if (scene === "christmas") tree(dark,t);
    // A continuous drift, with a bright rim and a cool shadow at the bar.
    const bank=ctx.createLinearGradient(0,-9,0,0);
    bank.addColorStop(0,dark ? "#f0f7ff" : "#edf8ff");
    bank.addColorStop(.68,dark ? "#bcd2ed" : "#d7e8f9");
    bank.addColorStop(1,dark ? "#88a7d0" : "#b6cee7");
    ctx.fillStyle=bank;
    ctx.beginPath();
    ctx.moveTo(-origin,0);
    for (let i=0;i<=width+4;i+=4)
      ctx.lineTo(i-origin,-5.5-1.5*cos(i*.069)-1.1*sin(i*.136)-.7*sin(i*.018));
    ctx.lineTo(width-origin,0);
    ctx.fill();
  }
  function tree(dark,t) {
    ctx.save();
    ctx.translate(37-origin,-3);
    const scale=width<390 ? .81 : width<680 ? .93 : 1.1;
    ctx.scale(scale,scale);
    ctx.fillStyle="#936956";
    ctx.fillRect(-5,-19,10,19);
    // Three scalloped boughs with snow resting along the tips.
    for(let i=0;i<3;i++) {
      const y=-10-i*18, r=30-i*6;
      const green=ctx.createLinearGradient(-r,y-22,r,y);
      green.addColorStop(0,dark ? "#8bd2c1" : "#77bcb0");
      green.addColorStop(1,dark ? "#317b79" : "#367b77");
      ctx.fillStyle=green;
      ctx.beginPath();
      ctx.moveTo(-r,y-4);
      ctx.quadraticCurveTo(-r*.4,y-20,-3,y-34);
      ctx.quadraticCurveTo(0,y-39,3,y-34);
      ctx.quadraticCurveTo(r*.4,y-20,r,y-4);
      ctx.quadraticCurveTo(r+3,y+1,r*.6,y);
      ctx.quadraticCurveTo(0,y+6,-r*.6,y);
      ctx.quadraticCurveTo(-r-3,y+1,-r,y-4);
      ctx.fill();
      ctx.lineWidth=3.3;
      ctx.lineCap="round";
      ctx.strokeStyle="#eff9ff";
      ctx.beginPath();
      ctx.moveTo(-r+1,y-4);
      ctx.quadraticCurveTo(-r*.8,y+2,-r*.4,y-2);
      ctx.quadraticCurveTo(0,y+4,r*.4,y-2);
      ctx.quadraticCurveTo(r*.8,y+2,r-1,y-4);
      ctx.stroke();
      for(let j=-1;j<=1;j++){
        const x=j*r*.52, yy=y-9-(i+j+1)%2*4;
        const color=["#ffd995","#ff9a94","#d9cbff"][(j+i+1)%3];
        dot(x,yy,2.7,color);
        ctx.globalAlpha=.25+.22*sin(2*t+i+j*3);
        dot(x,yy,5,color);
        ctx.globalAlpha=1;
        dot(x-.7,yy-.8,.8,"#fff8ed");
      }
    }
    ctx.translate(0,-83);
    ctx.globalAlpha=.18+.09*sin(2*t);
    dot(0,0,12,"#ffcb66");
    ctx.globalAlpha=1;
    ctx.beginPath();
    for(let i=0;i<10;i++){
      const r=i%2?3.9:8.5;
      ctx.lineTo(sin(i*PI/5)*r,-cos(i*PI/5)*r);
    }
    ctx.closePath();
    ctx.fillStyle="#ffda86";
    ctx.fill();
    ctx.strokeStyle="#eeb467";
    ctx.lineWidth=1;
    ctx.stroke();
    ctx.restore();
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
  function rollingBall(x,y,r,angle,amount) {
    ball(x,y,r);
    if (r<=0 || amount<=0) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.globalAlpha*=amount;
    dot(-.55*r,0,.12*r,"#9bb8dc");
    dot(.38*r,-.5*r,.09*r,"#bbd2ee");
    ctx.restore();
  }
  function cap() {
    ctx.fillStyle="#ef8f80";
    ctx.beginPath();
    ctx.moveTo(-11,0);
    ctx.quadraticCurveTo(-10,-14,2,-14);
    ctx.quadraticCurveTo(11,-14,12,-6);
    ctx.quadraticCurveTo(8,-9,10,0);
    ctx.fill();
    dot(12,-6,3.7,"#fff2d7");
    dot(0,0,12,"#ce6278",3.1);
    dot(-3,-1,7,"#f7a096",.7);
  }
  function build(t,dt,playing,home) {
    const phase=(start,duration)=>ease((t-start)/duration);
    const roll=phase(.5,3.7), retreat=phase(4.4,1.8);
    const push=phase(6.4,2.5), stack=phase(9,1.6);
    const approach=phase(11.2,1.7), reveal=phase(16.6,2.1);
    const cover=phase(11.5,1.25)-phase(16.65,1.1);
    const trim=phase(13.2,.5)-phase(16,.5);
    const toss=phase(19,capTime-19);
    const fall=phase(collapseTime,.92), melt=phase(collapseTime+1,1.9);
    const scale=width<430 ? .86 : 1;
    const center=-9;
    // Keep the reveal, hat toss and nap at the same wider spacing.
    const beside = (mobile.matches ? 1.5 : 3)*Math.max(46*scale, miuWidth*.38+17*scale+1.5);
    const release = phase(collapseTime-.75,1.35);
    const shift=-53*roll*(1-retreat)-27*push*(1-approach)-92*(approach-reveal);
    const step=sin(PI*roll)+sin(PI*push)+sin(PI*retreat)+sin(PI*reveal);
    const wiggle=sin(t*8)*trim;
    if (home) {
      const nap = t>=capTime+4 && t<collapseTime-.8;
      const distance = (92+shift+wiggle*2)*scale;
      pose(center-distance+(92*scale-beside)*(reveal-release),cover,!nap,nap);
    }
    if (playing && t>=capTime && t-dt<capTime) cheer();
    ctx.save();
    ctx.translate(center,-4);
    ctx.scale(-scale,scale);
    ctx.globalAlpha=phase(0,.5)*(1-melt);
    const r=17*phase(.5,3.3), bx=64*(1-roll);
    const settle=Math.max(0,t-10.6);
    const bounce=Math.exp(-settle*6)*sin(settle*17);
    const squash=1-.065*bounce-.76*fall;
    if (r>0) dot(bx,0,r*1.24,"#7d86b333",Math.min(r,2.5));
    ctx.save();
    ctx.translate(bx,0);
    ctx.scale(1+.05*bounce+.7*fall,squash);
    rollingBall(0,-r,r,-roll*5.7,1-phase(4,.7));
    ctx.restore();

    if(t>6) {
      // Roll the smaller ball up to the base, then lift it in an arc.
      const headR=12*phase(6,2.55);
      const hx=(65-33*push)*(1-stack)-24*fall;
      const hy=-headR-29*stack-16*4*stack*(1-stack)+2*bounce
        +29*fall-5*sin(PI*phase(collapseTime+.92,.35));
      ctx.save();
      ctx.translate(hx,hy);
      ctx.rotate(-1.35*fall);
      rollingBall(0,0,headR,-push*4-stack*2,1-phase(10.4,.7));
      if (t>13.25) {
        const blink=home ? 1-.9*Math.exp(-Math.pow(sin((t-19)*.75)*14,2)) : 1;
        for (const side of [-1,1]) {
          dot(side*5,-1,1.35,"#604550",1.65*blink);
          dot(side*8,3,2,"#ffadac",1.1);
        }
        ctx.fillStyle="#ee9152";
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(7,2.7);ctx.lineTo(0,3);ctx.fill();
      }
      ctx.restore();
    }
    if(t>14) {
      ctx.save();
      ctx.scale(1,squash);
      for (const y of [-20,-12]) dot(0,y,1.5,"#604550");
      ctx.lineCap="round";
      ctx.strokeStyle="#cd647a";
      ctx.lineWidth=5;
      ctx.beginPath();
      ctx.moveTo(-11,-30);ctx.quadraticCurveTo(0,-26,11,-30);
      ctx.moveTo(-7,-28);ctx.lineTo(-10,-18);ctx.stroke();
      ctx.restore();
    }
    if (toss>0) {
      ctx.save();
      const hatTime=Math.max(0,t-capTime);
      const slip=phase(collapseTime+.24,1.03);
      const launch = (beside-miuWidth*.18)/scale;
      ctx.translate(launch*(1-toss)+35*slip,-21-28*toss-27*sin(PI*toss)+45*slip);
      ctx.rotate(.7*(1-toss)-.045+.17*sin(hatTime*17)*Math.exp(-hatTime*6)+1.14*slip);
      const grow=phase(19,.45);
      ctx.scale(grow,grow);
      cap();
      ctx.restore();
    }
    // Powder kicked up by the head as it hits the bank.
    const puff=phase(collapseTime+.77,1.2);
    if (puff>0 && puff<1) {
      ctx.globalAlpha=1-puff;
      for(let i=0;i<22;i++)
        dot(-8+sin(i*3.4)*55*puff,-3-(12+(i%5)*6)*4*puff*(1-puff),1+i%3,"#c3d9f2");
    }
    ctx.restore();
    return 11*(sin(PI*roll)+sin(PI*push)+sin(PI*stack)+sin(PI*toss))+wiggle*5+step*sin(11*t)*3;
  }
  function vesak(dark,t,still=false,dt=0,home=true) {
    const small=mobile.matches;
    ctx.save();ctx.translate(-origin,0);
    ctx.lineJoin="round";ctx.lineCap="round";
    function halo(x,y,r,color) {
      const glow=ctx.createRadialGradient(x,y,0,x,y,r);
      glow.addColorStop(0,color);glow.addColorStop(1,color.slice(0,7)+"00");
      dot(x,y,r,glow);
    }
    function stroke(points,color,weight=1) {
      ctx.beginPath();ctx.moveTo(...points[0]);
      for(const pt of points.slice(1)) ctx.lineTo(...pt);
      ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
    }
    function facet(points,fill) {
      ctx.beginPath();ctx.moveTo(...points[0]);
      for(const pt of points.slice(1))ctx.lineTo(...pt);
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();
      ctx.strokeStyle="#fff4d5";ctx.lineWidth=.85;ctx.stroke();
    }
    function lantern(x,y,k,phase,palette,breeze,near) {
      const [light,mid,edge]=palette;

      ctx.save();ctx.translate(x,y);ctx.rotate(breeze);ctx.scale(k,k);
      const gleam=.72+near*.11+.12*sin(t*2+phase)+.09*sin(t*3.5);
      ctx.globalAlpha=gleam;
      halo(0,0,54+near*15,dark?"#ffbc5fd9":"#ffc14a99");ctx.globalAlpha=1;
      // Individual paper tails follow the sway with progressively greater lag.
      for(let i=-5;i<=5;i++){
        const length=24+(i%2===0?9:2)+4*cos(i);
        const path=[];
        for(let j=0;j<=10;j++){
          const u=j/10;
          path.push([i*2.35+u*(4*sin(t*1.8-3*u+phase+i*.12)-breeze*38),23+length*u]);
        }
        stroke(path,i%2===0?mid:edge,1.75);
      }
      const a=[-11,-26],b=[11,-26],c=[26,-11],d=[26,11],e=[11,26],f=[-11,26],g=[-26,11],h=[-26,-11];
      const tl=[-13,-13],tr=[13,-13],br=[13,13],bl=[-13,13];
      facet([a,b,tr,tl],light);facet([b,c,tr],mid);facet([c,d,br,tr],edge);
      facet([d,e,br],mid);facet([e,f,bl,br],mid);facet([f,g,bl],edge);
      facet([g,h,tl,bl],mid);facet([h,a,tl],light);
      const core=ctx.createRadialGradient(-1,0,1,0,0,19);
      core.addColorStop(0,"#fffde2");core.addColorStop(.55,light);core.addColorStop(1,mid);
      facet([tl,tr,br,bl],core);
      ctx.globalAlpha=gleam*.65;halo(0,0,22,"#fff9c7ec");ctx.globalAlpha=1;
      for(const dir of [-1,1]){
        stroke([[dir*25,10],[dir*27,19],[dir*26+sin(t*2+phase)*3,29]],mid,2);
        dot(dir*25,11,2.2,"#fff3cc");
      }
      ctx.restore();
    }
    const colors=[["#ffedac","#ffb968","#e77b4b"],["#ffe4d3","#fd9f94","#d96368"],["#d1f2ed","#77c6c2","#478ba2"]];
    const left=Math.min(width*.24,90);
    // Cord anchors stay fixed while each lantern responds to a passing pointer.
    const spots=small ? [[left*.30,51,.67],[left*.86,73,.45]]
      : [[width*.065,84,.94],[width*.166,53,.62],[width*.834,58,.65],[width*.935,93,.88]];
    const top=small?-118:-height;
    spots.forEach(([x,length,k],i)=>{
      const pendulum=swings[i] ??= {angle:0,speed:0};
      const dx=pointer ? pointer.x-x : Infinity;
      const distance=pointer ? Math.hypot(dx,pointer.y-top-length) : Infinity;
      const near=still ? 0 : ease(1-distance/(small?82:155));
      const target=near*Math.tanh(dx/36)*(small?.18:.35);
      pendulum.speed+=((target-pendulum.angle)*52-6.7*pendulum.speed)*dt;
      pendulum.angle+=pendulum.speed*dt;
      const swing=pendulum.angle+.048*sin(t*1.34+i*1.37)+.029*sin(t*.72);
      const margin=27*k;
      const angle=still?0:Math.max((margin-x)/length,Math.min((width-margin-x)/length,swing));
      const y=top+length*cos(angle), center=x+length*sin(angle);
      const cord=ctx.createLinearGradient(0,top,0,y);
      cord.addColorStop(0,small?"#b8814e00":"#bb8446");cord.addColorStop(1,dark?"#eec589":"#b7814a");
      stroke([[x,top],[center,y]],cord,1);
      lantern(center,y,k,i*1.37,colors[i%3],-angle,near);
    });

    // Each stop puts Miu's left hand just beside the next wick.
    const n=small?3:5;
    const start=small?left+12:width*.1;
    const end=small?width-miuWidth-9:Math.min(width*.90,width-miuWidth-3);
    const spacing=(end-start)/(n-1);
    const reach=miuWidth*.54;
    const travel=small?.76:1.25, step=travel+.82;
    const finish=n*step, cycle=lighting%(finish+16);
    const stop=Math.min(n-1,Math.floor(cycle/step));
    const local=cycle-stop*step;
    const wick=end-spacing*stop;
    const from=stop?wick+spacing+reach:origin;
    const position=from+(wick+reach-from)*ease(local/travel);
    const center=position+(origin-position)*ease((cycle-finish)/3);
    if (!still && home) {
      pose(center-origin,0,true);
      const dip=ease((local-travel+.1)/.37)*(1-ease((local-travel-.36)/.35));
      face.style.rotate=(-10*dip)+"deg";
      if (dip>0) {
        const tip=center-reach+10-10*dip;
        const y=-13+6*dip;
        stroke([[center-reach*.53,-15],[tip,y]],"#bb7541",2);
        halo(tip,y,12*dip,"#ffbc38ee");
        dot(tip,y,2*dip,"#ff9925",4*dip);
        dot(tip,y,1*dip,"#fff6be",2*dip);
      }
    } else face.style.rotate="";
    for(let i=0;i<n;i++){
      const x=end-spacing*i,phase=i*2.6;
      const lit=still||!home?1:ease((cycle-i*step-travel-.22)/.37)*(1-ease((cycle-finish-14)/2));
      const flame=lit*(.91+.055*sin(t*5+phase)+.035*sin(t*9+i));
      halo(x,-10,26*flame,"#ffb53d99");
      ctx.fillStyle=dark?"#cd8456":"#a95b38";ctx.beginPath();ctx.moveTo(x-10,-6);
      ctx.quadraticCurveTo(x,-1+6,x+10,-6);ctx.fill();
      dot(x,-6,10,"#d7894e",2);dot(x,-6,7.8,"#7f432a",1.15);
      if (!lit) continue;
      ctx.save();ctx.translate(x,-6);ctx.scale(flame,flame);
      ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-7,-3,-1,-10,1+1.8*sin(t*3+i),-15);
      ctx.bezierCurveTo(1,-10,8,-3,0,0);ctx.fillStyle="#ff9a28";ctx.fill();
      dot(0,-4,1.9,"#fff8b8",3.9);ctx.restore();
    }
    for(let i=0;i<Math.min(30,width/23);i++){
      const p=particles[i],u=(p.y+t*.089)%1,x=p.x*width+7*sin(t*.85+p.phase);
      const y=-7-67*u;
      ctx.globalAlpha=sin(PI*u)**2*.76;
      dot(x,y,.6+p.size,dark?"#ffe1a1":"#df913b");
    }
    ctx.restore();
  }
  function fireworks(dark,playing,dt) {
    const t=elapsed%9;
    const colors=dark ? ["#ffc3a1","#a1e5d8","#c5b2ff"] : ["#e08966","#509ab4","#9274c7"];
    pose(0,0,playing);
    snow(dark);
    for(let i=0;i<3;i++){
      const u=t-i*2.5;
      // Start the hop just early enough to reach its apex at the burst.
      if (playing && u>=.47 && u-dt<.47) cheer();
      if (u<0 || u>2.45) continue;
      const compact=width<680;
      const x=width/2-origin + (i===1 ? -1 : 1)*width*[.38,.39,.31][i];
      const y=compact ? -[91,85,71][i] : -[96,83,110][i];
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
    ctx.globalAlpha=1;
    frozenYear(dark);
  }
  function frozenYear(dark) {
    // Draw in a common coordinate space so the ice rim scales with the digits.
    ctx.save();
    ctx.translate(width/2-origin,-6);
    ctx.scale(yearHeight/100,yearHeight/100);
    ctx.font="900 136px Arial, sans-serif";
    ctx.textAlign="center";
    ctx.lineJoin="round";
    const ice=ctx.createLinearGradient(-105,-100,80,25);
    ice.addColorStop(0,"#b0e9e5");
    ice.addColorStop(.46,"#8cb8e8");
    ice.addColorStop(.83,"#b4a8eb");
    ice.addColorStop(1,"#ffc9bd");
    ctx.lineWidth=6;
    ctx.strokeStyle=dark ? "#6893c8" : "#7798bd";
    ctx.strokeText(year,0,2);
    ctx.lineWidth=4;
    ctx.strokeStyle="#effbff";
    ctx.strokeText(year,0,0);
    ctx.fillStyle=ice;
    ctx.fillText(year,0,0);
    // Snow follows each digit's silhouette, dipping into little icicles.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-180,-116);
    for (let i=-180;i<=180;i+=2)
      ctx.lineTo(i,-82+3*sin(i*.16)+2*cos(i*.31)+10*Math.max(0,cos(i*.22))**12);
    ctx.lineTo(180,-116);
    ctx.clip();
    ctx.lineWidth=8;
    ctx.strokeStyle="#acd0e9";
    ctx.strokeText(year,0,1);
    ctx.fillStyle=ctx.strokeStyle="#fff";
    ctx.strokeText(year,0,-1);
    ctx.fillText(year,0,-1);
    ctx.restore();
    for (let i=0;i<4;i++) {
      const x=[-113,-63,57,129][i], y=[-98,-53,-73,-96][i];
      const shine=(.5+.5*sin(2.7*elapsed+4*i))**3;
      ctx.globalAlpha=shine;
      dot(x,y,1.9,"#fff",10);
      dot(x,y,8,"#fff",1.9);
    }
    ctx.restore();
  }
  document.addEventListener("visibilitychange",calendar);
  reduced.addEventListener("change",sync);
  window.addEventListener("pageshow",calendar);
  calendar();
  miu.addEventListener("miu-season",calendar);
}



