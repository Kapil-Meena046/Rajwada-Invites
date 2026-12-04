/* ===== EDIT THIS BLOCK FOR EACH COUPLE ===== */
const C={
 groom:"Vikram Singh Rathore",gF:"Shri Raghuveer Singh Rathore",gM:"Smt. Sushila Kanwar",
 bride:"Padmini Kanwar Shekhawat",bF:"Shri Bhawani Singh Shekhawat",bM:"Smt. Gayatri Devi",
 closing:"With love, the Rathore and Shekhawat families",
 dateText:"Friday, 12 February 2027",muhurat:"8:11 PM",iso:"2027-02-12T20:11:00+05:30",calStart:"20270212T201100",calEnd:"20270213T000000",
 venue:"Rajwada Palace Lawns",addr:"Civil Lines, Jaipur, Rajasthan 302006",
 maps:"",  /* paste Google Maps link here; if empty, a link is built from the address */
 music:"",song:"",  /* music: MP3 file/data URL.  song: YouTube link for the Our Song button */
 photos:[],  /* [{src:"photo.jpg",cap:"Our first trip"}] */
 caps:["Where our story began","The day we knew","Every day, a little more","Forever starts now"],
 fn:[
 {n:"Mata Pujan",ic:"🪔",d:"Wednesday, 10 February 2027",t:"10:00 AM",v:"Rathore Niwas, Civil Lines",dc:"Traditional ethnic wear",c:"#e8a33a",cn:"Saffron"},
 {n:"Haldi",ic:"🌼",d:"Thursday, 11 February 2027",t:"10:30 AM",v:"Rajwada Palace Lawns",dc:"Yellow or white",c:"#f2c230",cn:"Marigold yellow"},
 {n:"Mehendi",ic:"🤲",d:"Thursday, 11 February 2027",t:"3:00 PM",v:"Rajwada Palace Lawns",dc:"Green or pastel ethnic",c:"#5c9a4a",cn:"Mehendi green"},
 {n:"Sangeet",ic:"💃",d:"Thursday, 11 February 2027",t:"7:30 PM",v:"Rajwada Palace Lawns",dc:"Glitz and glam",c:"#a43a8c",cn:"Royal plum"},
 {n:"Wedding and Pheras",ic:"🔥",d:"Friday, 12 February 2027",t:"8:11 PM",v:"Rajwada Palace Lawns",dc:"Rajasthani formal",c:"#b3283c",cn:"Wine red"}],
 rec:{d:"Saturday, 13 February 2027",t:"8:00 PM onwards",v:"Rajwada Palace Lawns, Jaipur"}
};
/* ===== END ===== */
const $=i=>document.getElementById(i),e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const gn='<div class="gn" title="Shri Ganesh">ॐ</div>',sk=n=>[...Array(n)].map(()=>`<i class="st" style="left:${Math.random()*95}%;top:${Math.random()*95}%;animation-delay:${Math.random()*2}s;font-size:${8+Math.random()*10}px;font-style:normal">✦</i>`).join("");
const mp=C.maps||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(C.venue+" "+C.addr);
const dir="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(C.venue+" "+C.addr);
const cal="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Wedding of "+C.groom.split(" ")[0]+" and "+C.bride.split(" ")[0])+"&dates="+C.calStart+"/"+C.calEnd+"&ctz=Asia/Kolkata&location="+encodeURIComponent(C.venue+", "+C.addr);
const ph=C.photos.length?C.photos:C.caps.map(c=>({cap:c}));
const g1=C.groom.split(" ")[0],b1=C.bride.split(" ")[0];
$("sc").innerHTML=`
<section id="p1"><div class="mg">🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼</div>
<span class="rs" style="left:2%;top:10%">🌹</span><span class="rs" style="right:3%;top:16%;animation-delay:-1s">🌹</span><span class="rs" style="left:4%;bottom:12%;animation-delay:-2s">🌹</span><span class="rs" style="right:2%;bottom:9%;animation-delay:-3s">🌹</span>
<div class="bw" id="bk"><div class="pgn"><div><p class="so pf" style="font-style:italic;font-size:16px">Together with their families</p><p class="sm" style="margin-top:10px">${e(g1)} &amp; ${e(b1)}</p></div></div><div class="cv"><div>${gn}<h1 class="pf gt" style="font-size:30px">${e(g1)}<br>&amp;<br>${e(b1)}</h1><p class="sm gt">Wedding</p></div></div></div>
<p class="sm hint" id="hn">Tap the Book to Open</p></section>
<section id="p2"><div class="mg">🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼</div>${gn}<p class="sm">Together with their families</p>
<h2 class="pf" id="t1" data-t="${e(C.groom)}"></h2><p class="so">Son of ${e(C.gF)} &amp; ${e(C.gM)}</p><div class="amp">&amp;</div>
<h2 class="pf" id="t2" data-t="${e(C.bride)}"></h2><p class="so">Daughter of ${e(C.bF)} &amp; ${e(C.bM)}</p>
<p style="font-size:13px;line-height:1.6;max-width:300px;margin-top:6px">request the honour of your presence to bless the couple at the celebration of their wedding.</p></section>
<section id="p3"><span class="rs" style="left:2%;top:8%;font-size:44px">🌹</span><span class="rs" style="right:2%;top:8%;font-size:44px;animation-delay:-2s">🌹</span>
<p class="sm">Save the date</p><div class="rod"></div><div class="pap"><div class="pin">${gn}<p class="pf" style="font-size:22px">${e(C.dateText)}</p><p class="sm">Muhurat ${e(C.muhurat)}</p><div class="cd" id="cd"></div><a class="bt" href="${cal}" target="_blank" rel="noopener" style="margin-top:4px">Add to Calendar</a></div></div><div class="rod"></div>
<div class="tas" id="tas"><i></i><u></u></div><div class="fg">👆</div><p class="sm tp">Pull the tassel</p></section>
<section id="p4"><p class="sm">Wedding functions</p><h2 class="pf" style="font-size:28px">Join us in every celebration</h2>
<div class="car" id="c4">${C.fn.map(f=>`<div class="cd4"><div class="fc" style="--c:${f.c}"><div class="ic">${f.ic}</div><h3>${e(f.n)}</h3><p class="r"><b>${e(f.d)}</b><br>${e(f.t)}<br>${e(f.v)}</p><p class="sm" style="font-size:10px">Dress code</p><p class="r">${e(f.dc)}</p><p class="r"><i class="sw"></i>${e(f.cn)}</p></div></div>`).join("")}</div><div class="dots" id="d4"></div></section>
<section id="p5"><p class="sm">Our story</p><div class="car" id="c5">${ph.map(p=>`<div class="cd4"><div>${p.src?`<img class="ph" src="${e(p.src)}" alt="${e(p.cap)}" loading="lazy">`:'<div class="ph">🌹</div>'}<p class="cp">${e(p.cap)}</p></div></div>`).join("")}</div><div class="dots" id="d5"></div></section>
<section id="p6"><div class="mg">🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸</div>${sk(18)}<span class="rs" style="left:3%;bottom:8%">🌹</span><span class="rs" style="right:3%;bottom:8%;animation-delay:-2s">🌹</span>
<p class="sm">Grand reception</p><h2 class="pf gt">Reception</h2><p class="pf" style="font-size:20px">${e(C.rec.d)}</p><p class="sm">${e(C.rec.t)}</p><p class="so" style="font-size:16px">${e(C.rec.v)}</p></section>
<section id="p7"><p class="sm">Wedding location</p><div class="lc bd"><h3 class="pf" style="font-size:24px">${e(C.venue)}</h3><p style="font-size:13px">${e(C.addr)}</p>
<a class="mp" href="${mp}" target="_blank" rel="noopener" aria-label="Open in Google Maps"><svg viewBox="0 0 300 170"><rect width="300" height="170" fill="#f3e8d6"/><path d="M0 120L120 90 300 130M80 0L130 170M200 0L180 170M0 40L300 60" stroke="#fff" stroke-width="9" fill="none"/><rect x="215" y="95" width="60" height="45" rx="6" fill="#cfe3c2"/><path d="M150 40a20 20 0 0140 0c0 20-20 40-20 40S150 60 150 40z" fill="#b3283c"/><circle cx="170" cy="40" r="8" fill="#fff"/></svg></a>
<div class="br"><a class="bt" href="${dir}" target="_blank" rel="noopener">Get Directions</a><button class="bt l" id="cp">Copy Address</button></div></div></section>
<section id="p8"><div class="mg">🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼🌼</div><span class="rs" style="left:2%;bottom:10%">🌹</span><span class="rs" style="right:2%;bottom:10%;animation-delay:-2s">🌹</span>${gn}<h2 class="pf">WE CAN’T WAIT TO CELEBRATE WITH YOU!</h2><p class="so" style="font-size:16px;max-width:280px">${e(C.closing)}</p><p class="sm gt" style="margin-top:8px">${e(g1)} &amp; ${e(b1)}</p></section>`;
/* petals + confetti */
const fx=$("fx");
const petals=n=>{for(let i=0;i<n;i++){const s=document.createElement("i");s.className="pt";s.style.cssText=`left:${Math.random()*100}%;animation-duration:${7+Math.random()*6}s;animation-delay:${-Math.random()*8}s;transform:scale(${.6+Math.random()*.7})`;fx.appendChild(s)}};
const conf=()=>{for(let i=0;i<30;i++){const s=document.createElement("i");s.className="cf";s.style.cssText=`background:${["#c9a24b","#e4708a","#6e1f2f","#f1dc9c"][i%4]};--x:${(Math.random()-.5)*340}px;--y:${(Math.random()-.3)*420}px`;fx.appendChild(s);setTimeout(()=>s.remove(),1900)}};
/* music */
let au;const mu=$("mu");
if(C.song&&!C.music){mu.href=C.song;mu.textContent="♪ Our Song";mu.style.display="block"}
const music=()=>{if(!C.music)return;au=new Audio(C.music);au.loop=true;au.volume=0;au.play().then(()=>{let v=0;const f=setInterval(()=>{v=Math.min(.6,v+.04);au.volume=v;if(v>=.6)clearInterval(f)},200)}).catch(()=>{});mu.removeAttribute("href");mu.textContent="❚❚ Music";mu.style.display="block";mu.onclick=()=>{au.paused?(au.play(),mu.textContent="❚❚ Music"):(au.pause(),mu.textContent="▶ Music")}};
/* open book */
let op=0;const sc=$("sc");
$("bk").onclick=()=>{if(op)return;op=1;$("bk").classList.add("open");$("hn").style.visibility="hidden";document.body.classList.add("o");petals(14);music();setTimeout(()=>sc.scrollTo({top:sc.clientHeight}),1900)};
/* names typing */
const ty=(el,s,i=0)=>{el.textContent=s.slice(0,i);if(i<s.length)setTimeout(()=>ty(el,s,i+1),65)};
let typed=0;new IntersectionObserver(a=>{if(a[0].isIntersecting&&!typed){typed=1;ty($("t1"),$("t1").dataset.t);setTimeout(()=>ty($("t2"),$("t2").dataset.t),C.groom.length*65+300)}},{threshold:.6}).observe($("p2"));
/* tassel */
let oc=0;const p3=$("p3"),tas=$("tas");
const open3=()=>{if(oc)return;oc=1;p3.classList.add("opn");conf();petals(8)};
let y0=null;tas.onpointerdown=ev=>{y0=ev.clientY;tas.setPointerCapture(ev.pointerId)};
tas.onpointermove=ev=>{if(y0!=null){const d=Math.min(60,Math.max(0,ev.clientY-y0));tas.style.transform=`translateY(${d}px)`;if(d>35){y0=null;tas.style.transform="";open3()}}};
tas.onpointerup=()=>{if(y0!=null){y0=null;tas.style.transform="";open3()}};
/* countdown */
const cd=()=>{let s=Math.max(0,Math.floor((new Date(C.iso)-Date.now())/1e3));const v=[[86400,"Days"],[3600,"Hours"],[60,"Mins"],[1,"Secs"]];$("cd").innerHTML=v.map(x=>{const n=Math.floor(s/x[0]);s-=n*x[0];return`<div><b>${String(n).padStart(2,"0")}</b><small>${x[1]}</small></div>`}).join("")};cd();setInterval(cd,1000);
/* carousels */
const car=(id,did)=>{const c=$(id),k=[...c.children],d=$(did);d.innerHTML=k.map(()=>"<i></i>").join("");
 const up=()=>{const r=c.getBoundingClientRect(),m=r.left+r.width/2;let b=0,bd=1e9;k.forEach((x,i)=>{const q=x.getBoundingClientRect(),o=(q.left+q.width/2-m)/q.width,a=Math.abs(o);x.style.transform=`rotateY(${-o*38}deg) scale(${1-Math.min(a,1)*.12})`;x.style.opacity=1-Math.min(a,1)*.5;if(a<bd){bd=a;b=i}});[...d.children].forEach((x,i)=>x.classList.toggle("on",i==b))};
 c.addEventListener("scroll",()=>requestAnimationFrame(up));up();addEventListener("resize",up)};
car("c4","d4");car("c5","d5");
/* copy address */
$("cp").onclick=()=>{const t=C.venue+", "+C.addr,b=$("cp"),ok=()=>{b.textContent="Copied ✓";setTimeout(()=>b.textContent="Copy Address",1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>fb());else fb();
 function fb(){const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(x){}a.remove()}};
