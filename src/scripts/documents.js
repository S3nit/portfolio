import workerURL from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

async function openReader(root) {
  const tools=root.querySelector(".pdf-tools");
  const paper=root.querySelector(".paper");
  const status=root.querySelector("[role=status]");
  const canvas=paper.querySelector("canvas");
  const button=name=>tools.querySelector('[data-act="'+name+'"]');
  status.textContent="Loading PDF…";
  try {
    const pdf=await import("pdfjs-dist/legacy/build/pdf.mjs");
    pdf.GlobalWorkerOptions.workerSrc=workerURL;
    const doc=await pdf.getDocument({url:root.querySelector("a").href}).promise;
    let page=1,zoom=1,task,sequence=0,lastWidth;
    tools.hidden=paper.hidden=false;
    status.textContent="";
    async function render() {
      const ticket=++sequence;
      task?.cancel();
      lastWidth=paper.clientWidth;
      button("prev").disabled=page===1;
      button("next").disabled=page===doc.numPages;
      button("minus").disabled=zoom<=.5;
      button("plus").disabled=zoom>=3;
      tools.querySelector("output").textContent=page+" / "+doc.numPages;
      try {
        const sheet=await doc.getPage(page);
        if(ticket!==sequence) return;
        const size=sheet.getViewport({scale:1});
        const scale=Math.max(1,lastWidth-16)/size.width*zoom;
        const view=sheet.getViewport({scale});
        const ratio=Math.min(devicePixelRatio||1,2,4096/Math.max(view.width,view.height));
        canvas.width=Math.ceil(view.width*ratio);
        canvas.height=Math.ceil(view.height*ratio);
        canvas.style.width=view.width+"px";
        canvas.style.height=view.height+"px";
        canvas.setAttribute("aria-label","Page "+page+" of "+doc.numPages);
        task=sheet.render({canvas,viewport:view,transform:[ratio,0,0,ratio,0,0]});
        await task.promise;
        if(ticket===sequence) status.textContent="";
      } catch {
        if(ticket===sequence) status.textContent="This page couldn’t be displayed. Use Open PDF to read it.";
      }
    }
    function move(delta) {
      page=Math.max(1,Math.min(doc.numPages,page+delta));
      paper.scrollTo(0,0);
      render();
    }
    button("prev").onclick=()=>move(-1);
    button("next").onclick=()=>move(1);
    button("plus").onclick=()=>{zoom=Math.min(3,zoom+.25);render()};
    button("minus").onclick=()=>{zoom=Math.max(.5,zoom-.25);render()};
    const expand=button("expand");
    expand.onclick=()=>{
      const active=root.classList.toggle("expanded");
      expand.setAttribute("aria-label",active?"Close expanded viewer":"Expand viewer");
      // Keep focus and pointer interactions inside the expanded reader.
      for(let node=root;node!==document.body;node=node.parentElement) {
        for(const other of node.parentElement.children) {
          if(other===node) continue;
          if(active && !other.inert) {other.inert=true;other.dataset.pdfInert="";}
          else if(!active && other.hasAttribute("data-pdf-inert")) {other.inert=false;delete other.dataset.pdfInert;}
        }
      }
      expand.focus({preventScroll:true});
    };
    root.addEventListener("keydown",e=>{
      if(e.key==="Escape" && root.classList.contains("expanded")) expand.click();
    });
    new ResizeObserver(()=>{if(paper.clientWidth!==lastWidth) render()}).observe(paper);
    render();
  } catch {
    status.textContent="Preview unavailable. Use Open PDF to view the file directly.";
  }
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting) {
    observer.unobserve(entry.target);
    openReader(entry.target);
  }
},{rootMargin:"400px"});
document.querySelectorAll("#documents .reader").forEach(root=>observer.observe(root));
