const CFG={email:"imunwedadirisu@yahoo.com"};
const $=s=>document.querySelector(s);
$("#em").textContent=CFG.email;$("#em").href="mailto:"+CFG.email;
$("#em2").href="mailto:"+CFG.email;$("#ac").onload=()=>{$("#ld").style.display="none"};
$("#mn").onclick=()=>$("#nl").classList.toggle("op");
document.querySelectorAll("#nl a").forEach(a=>a.onclick=()=>$("#nl").classList.remove("op"));
$("#cf").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Studio enquiry — "+d.get("n"))+"&body="+encodeURIComponent(d.get("m")+"\n\n"+d.get("n")+" · "+d.get("e"))};
