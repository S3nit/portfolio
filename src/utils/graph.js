import ELK from "elkjs/lib/elk.bundled.js";

// All layout work happens at build time. Only the finished geometry reaches the browser.
const elk = new ELK();
function connections({steps, connections, feedback}) {
  const ids = steps.map((s,i) => s.id ?? "step-"+(i+1));
  if (new Set(ids).size !== ids.length) throw Error("Duplicate workflow step ID");
  const routes = [];
  function add(from,to,back) {
    if (!ids.includes(from) || !ids.includes(to)) throw Error("Unknown workflow endpoint: "+from+" → "+to);
    if (routes.some(r=>r.from===from && r.to===to)) throw Error("Duplicate workflow edge: "+from+" → "+to);
    routes.push({from,to,back});
  }
  if (connections) {
    for (const raw of connections.split("\n")) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const match = line.match(/^([a-z][a-z0-9_-]*)\s*(->|~>)\s*(.+)$/);
      if (!match) throw Error("Invalid workflow connection: "+line);
      for (const to of match[3].split(",")) add(match[1],to.trim(),match[2]==="~>");
    }
    if (!routes.length) throw Error("Workflow connections need at least one edge");
  } else {
    for (let i=1;i<ids.length;i++) add(ids[i-1],ids[i],false);
    if (feedback) add(ids.at(-1),ids[0],true);
  }
  return {ids,routes};
}

// Approximate text widths in em, breaking long identifiers as well as prose.
function wrap(text,limit) {
  const lines=[];
  let line="",width=0;
  for (const word of text.trim().split(/\s+/)) {
    const chars=Array.from(word);
    const size=c=>/[ilI.,'!|]/.test(c) ? .3:/[mwMW@]/.test(c) ? .95:/[a-z0-9]/.test(c) ? .59:/[A-Z]/.test(c) ? .76:1;
    if (line && width+.3+chars.reduce((n,c)=>n+size(c),0)>limit) {
      lines.push(line);line="";width=0;
    }
    if (line) {line+=" ";width+=.3;}
    for(const c of chars) {
      if(width+size(c)>limit){lines.push(line);line="";width=0;}
      line+=c;width+=size(c);
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function diagram(flow,vertical) {
  const {ids,routes}=connections(flow);
  const cards=flow.steps.map(({title,detail=""},i)=>{
    const width=vertical?(flow.connections?138:Math.min(245,Math.max(165,104+detail.length*2))):Math.min(204,Math.max(136,104+detail.length*1.12,title.length*8+28));
    const heads=wrap(title,(width-28)/15), lines=wrap(detail,(width-28)/13);
    return {id:ids[i],width,height:60+heads.length*20+lines.length*18,heads,lines};
  });
  const gap=Math.min(78,38+Math.max(0,routes.length-cards.length)*4);
  const graph=await elk.layout({
    id:"root",layoutOptions:{
      "elk.algorithm":"layered", "elk.direction":vertical?"DOWN":"RIGHT",
      "elk.edgeRouting":"ORTHOGONAL", "elk.padding":"[top=16,left=16,bottom=16,right=16]",
      "elk.spacing.nodeNode":"28", "elk.layered.spacing.nodeNodeBetweenLayers":String(gap),
      "elk.spacing.edgeNode":"16","elk.spacing.edgeEdge":"12",
      "elk.layered.mergeEdges":"false", "elk.layered.considerModelOrder.strategy":"NODES_AND_EDGES"
    },
    children:cards.map(({id,width,height})=>({id:"node-"+id,width,height})),
    edges:routes.map(({from,to,back},i)=>({
      id:"e"+i,sources:["node-"+from],targets:["node-"+to],
      layoutOptions:{"elk.layered.priority.direction":back?"0":"10"}
    }))
  });
  return {width:Math.ceil(graph.width),height:Math.ceil(graph.height),
    nodes:cards.map((card,i)=>({...card,...graph.children[i]})),
    paths:graph.edges.map((edge,i)=>{
      const s=edge.sections[0];
      const points=[s.startPoint,...(s.bendPoints||[]),s.endPoint];
      return {...routes[i],d:"M"+points.map(p=>p.x+" "+p.y).join(" L")};
    })};
}
