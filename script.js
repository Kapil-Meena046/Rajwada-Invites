(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const grid = $("#design-grid"), videoGrid = $("#video-grid"), websiteGrid = $("#website-grid"), modal = $("#preview-modal");
  const designs = [
    ["Rajasthani royal wedding invitation.png", "The Royal Garden", "MEHENDI GREEN · GOLD · HERITAGE", "Green and gold Rajasthani wedding invitation with a royal arch"],
    ["Royal Rajasthani wedding invitation.png", "Padharo Mhare Des", "JAIPUR · RAJASTHANI WEDDING", "Traditional Hindi wedding invitation with Rajasthani palace details"],
    ["राजस्थानी मायरा विवाह निमंत्रण.png", "Rajasthani Mayra", "MAYRA · FAMILY CELEBRATION", "Pink floral Hindi invitation for a Rajasthani Mayra wedding celebration"],
    ["Mangal Parinay Invitation.png", "Mangal Parinay", "AUSPICIOUS BEGINNINGS · WEDDING", "Mangal Parinay wedding invitation design"],
    ["Wedding Invitation.png", "A Celebration of Love", "TIMELESS · WEDDING INVITATION", "Wedding invitation design"],
    ["Punjabi Wedding Invitation.png", "Punjabi Wedding", "PUNJABI · WEDDING INVITATION", "Punjabi wedding invitation design"],
    ["Nikah Wedding Invitation.png", "Nikah Mubarak", "NIKAH · WEDDING INVITATION", "Nikah wedding invitation design"],
    ["Islamic Wedding Invitation.png", "A Blessed Beginning", "ISLAMIC · WEDDING INVITATION", "Islamic wedding invitation design"]
  ].map(([file,title,subtitle,alt]) => ({file,title,subtitle,alt,price:"₹99"}));
  let showAllDesigns = false;
  const videos = [
    ["Rajasthan Wedding Invitation Mobile Video.mp4", "Rajasthan Royal", "RAJASTHANI · VIDEO INVITATION"],
    ["Elegant Wedding Invitation Mobile Video.mp4", "Elegant Celebration", "ELEGANT · VIDEO INVITATION"],
    ["_ Wedding Invitation Instagram Story.mp4", "Wedding Story", "INSTAGRAM STORY · VIDEO INVITATION"],
    ["Pink Floral Wedding Invitation Mobile Video.mp4", "Pink Floral", "FLORAL · VIDEO INVITATION"],
    ["_Nikaah Invitation Mobile Video.mp4", "Nikaah Mubarak", "NIKAH · VIDEO INVITATION"],
    ["Blue Wedding Invitation Mobile Video.mp4", "Blue Royalty", "BLUE · VIDEO INVITATION"],
    ["Purple Mobile Video.mp4", "Purple Celebration", "PURPLE · VIDEO INVITATION"],
    ["Pink  Mobile Video.mp4", "Pink Celebration", "PINK · VIDEO INVITATION"],
    ["Green  Mobile Video.mp4", "Green Celebration", "GREEN · VIDEO INVITATION"],
    ["White Floral Wedding Mobile Video.mp4", "White Floral", "WHITE FLORAL · VIDEO INVITATION"]
  ].map(([file,title,subtitle])=>({file,title,subtitle,price:"₹199"}));
  const websites = [
    {file:"Website/Rose & Riwaaz/index.html", preview:"Website/Rose & Riwaaz/assets/intro.mp4", title:"Rose & Riwaaz", subtitle:"CINEMATIC · INTERACTIVE WEDDING WEBSITE", alt:"Rose and Riwaaz wedding invitation website", price:"₹399"}
  ];
  let showAllVideos = false;
  const pathFor = file => `Design/${file.split("/").map(encodeURIComponent).join("/")}`;
  let lastFocus = null;
  function renderDesigns() {
    $("#design-count").textContent = `${String(designs.length).padStart(2,"0")} designs`;
    grid.innerHTML = designs.slice(0,showAllDesigns?designs.length:6).map((d,i)=>`<article class="design-card" style="animation-delay:${i*50}ms"><button class="design-image-button" type="button" data-kind="design" data-index="${i}" aria-label="View ${d.title} details"><img src="${pathFor(d.file)}" alt="${d.alt}" loading="${i<3?"eager":"lazy"}"></button><div class="design-card-caption"><span class="design-number">${String(i+1).padStart(2,"0")}</span><div class="design-copy"><h3>${d.title}</h3><p>${d.subtitle}</p></div><span class="preview-arrow" aria-hidden="true">↗</span></div></article>`).join("");
    $("#show-more-designs").hidden = showAllDesigns || designs.length <= 6;
    $("#show-more-designs").setAttribute("aria-expanded",String(showAllDesigns));
  }
  function renderVideos() {
    videoGrid.innerHTML = videos.slice(0,showAllVideos?videos.length:6).map((v,i)=>`<article class="video-card"><button class="video-preview" type="button" data-kind="video" data-index="${i}" aria-label="Open ${v.title} video invitation details"><video src="${pathFor(`premium Clip/${v.file}`)}" muted playsinline preload="metadata" aria-label="${v.title} invitation video preview"></video><span class="video-hint">Hover to preview <i>▶</i></span></button><div class="design-card-caption"><span class="design-number">${String(i+1).padStart(2,"0")}</span><div class="design-copy"><h3>${v.title}</h3><p>${v.subtitle}</p></div><span class="preview-arrow" aria-hidden="true">↗</span></div></article>`).join("");
    $("#show-more-videos").hidden = showAllVideos || videos.length <= 6;
    $("#show-more-videos").setAttribute("aria-expanded",String(showAllVideos));
    videoGrid.querySelectorAll(".video-preview").forEach(button=>{
      const video=button.querySelector("video");
      button.addEventListener("mouseenter",()=>{video.currentTime=0;video.play().catch(()=>{});});
      button.addEventListener("mouseleave",()=>{video.pause();video.currentTime=0;});
      button.addEventListener("focus",()=>{video.currentTime=0;video.play().catch(()=>{});});
      button.addEventListener("blur",()=>{video.pause();video.currentTime=0;});
    });
  }
  function renderWebsites() {
    websiteGrid.innerHTML = websites.map((w,i)=>`<article class="website-card design-card" style="animation-delay:${i*50}ms"><button class="website-preview" type="button" data-kind="website" data-index="${i}" aria-label="View ${w.title} website details"><video src="${pathFor(w.preview)}" muted playsinline preload="metadata" aria-label="${w.title} website preview"></video><span class="website-preview-label"><i>✦</i> INTERACTIVE INVITATION</span><span class="website-open-mark" aria-hidden="true">↗</span></button><div class="design-card-caption"><span class="design-number">${String(i+1).padStart(2,"0")}</span><div class="design-copy"><h3>${w.title}</h3><p>${w.subtitle}</p><p class="card-price">${w.price}</p></div><button class="website-details-button" type="button" data-kind="website" data-index="${i}">View details <span aria-hidden="true">↗</span></button></div></article>`).join("");
    websiteGrid.querySelectorAll(".website-preview video").forEach(video=>{
      const button=video.closest("button");
      button.addEventListener("mouseenter",()=>video.play().catch(()=>{}));
      button.addEventListener("mouseleave",()=>{video.pause();video.currentTime=0;});
      button.addEventListener("focus",()=>video.play().catch(()=>{}));
      button.addEventListener("blur",()=>{video.pause();video.currentTime=0;});
    });
  }
  function openPreview(kind,index,trigger){
    const item=(kind==="video"?videos:kind==="website"?websites:designs)[index]; if(!item)return;
    lastFocus=trigger;
    const image=$("#preview-image"), video=$("#preview-video"), website=$("#preview-website");
    video.pause(); video.removeAttribute("src"); video.load(); image.removeAttribute("src");
    website.hidden=true;website.removeAttribute("src");
    if(kind==="video"){image.hidden=true;video.hidden=false;video.src=pathFor(`premium Clip/${item.file}`);video.poster="";}
    else if(kind==="website"){image.hidden=true;video.hidden=true;website.hidden=false;website.src=pathFor(item.file);}
    else{video.hidden=true;image.hidden=false;image.src=pathFor(item.file);image.alt=item.alt;}
    $("#preview-title").textContent=item.title;
    $(".preview-header .eyebrow").textContent=`Rajwada Invites · ${kind==="video"?"Video":kind==="website"?"Website":"Wedding"} invitation`;
    $("#preview-caption").textContent=kind==="video"?"Video invitation · shareable mobile clip":kind==="website"?"Interactive wedding invitation website · personalised for your celebration":"Wedding invitation design · personalised for your celebration";
    $("#buy-invitation").innerHTML=`Buy it now <strong>${item.price}</strong>`;
    modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#close-preview").focus();
  }
  $("#buy-invitation").addEventListener("click",()=>{
    const title=$("#preview-title").textContent;
    const kind=$("#preview-website").hidden?($("#preview-video").hidden?"design":"video"):"website";
    const item=(kind==="video"?videos:kind==="website"?websites:designs).find(entry=>entry.title===title);
    if(!item)return;
    const params=new URLSearchParams({kind,file:kind==="video"?`premium Clip/${item.file}`:item.file,title:item.title});
    window.location.href=`invitation-details.html?${params.toString()}`;
  });
  function closePreview(){if(!modal.classList.contains("open"))return;modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";$("#preview-image").removeAttribute("src");const v=$("#preview-video");v.pause();v.removeAttribute("src");v.load();const website=$("#preview-website");website.removeAttribute("src");website.hidden=true;lastFocus?.focus();}
  const authModal=$("#auth-modal"), authMessage=$("#auth-message");
  let authTrigger=null;
  function openAuth(){authTrigger=document.activeElement;authModal.classList.add("open");authModal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#login-form [name=email]").focus();}
  function closeAuth(){if(!authModal.classList.contains("open"))return;authModal.classList.remove("open");authModal.setAttribute("aria-hidden","true");document.body.style.overflow="";authMessage.textContent="";authTrigger?.focus();}
  function selectAuth(mode){
    const signup=mode==="signup";
    $("#login-form").hidden=signup;$("#signup-form").hidden=!signup;
    $("#login-tab").classList.toggle("active",!signup);$("#signup-tab").classList.toggle("active",signup);
    $("#login-tab").setAttribute("aria-selected",String(!signup));$("#signup-tab").setAttribute("aria-selected",String(signup));
    $("#auth-title").textContent=signup?"Create your Rajwada account":"Welcome to the family";
    $(".auth-intro").textContent=signup?"Save favourite designs and keep your wedding plans together.":"Sign in to keep your favourite invitation designs close.";
    authMessage.textContent="";
  }
  $("#open-auth").addEventListener("click",openAuth);
  authModal.querySelectorAll("[data-close-auth]").forEach(button=>button.addEventListener("click",closeAuth));
  $("#login-tab").addEventListener("click",()=>selectAuth("login"));
  $("#signup-tab").addEventListener("click",()=>selectAuth("signup"));
  authModal.querySelectorAll(".show-password").forEach(button=>button.addEventListener("click",()=>{
    const input=button.parentElement.querySelector("input");const reveal=input.type==="password";input.type=reveal?"text":"password";button.textContent=reveal?"Hide":"Show";button.setAttribute("aria-label",`${reveal?"Hide":"Show"} password`);
  }));
  $("#google-auth").addEventListener("click",()=>{authMessage.textContent="Google sign-in is not connected yet. Add your Google OAuth client and authentication service to enable secure sign-in.";});
  $("#forgot-password").addEventListener("click",()=>{authMessage.textContent="Password reset becomes available after a secure authentication service is connected.";});
  $("#terms-link").addEventListener("click",event=>{event.preventDefault();authMessage.textContent="Terms and privacy details will appear here when the account service is configured.";});
  [$("#login-form"),$("#signup-form")].forEach(form=>form.addEventListener("submit",event=>{
    event.preventDefault();authMessage.textContent="";
    if(!form.reportValidity())return;
    if(form.id==="signup-form"&&form.elements.password.value!==form.elements["confirm-password"].value){authMessage.textContent="Those passwords don’t match. Please check and try again.";form.elements["confirm-password"].focus();return;}
    authMessage.textContent="Your details look complete, but account sign-in is not connected yet. Connect a secure authentication service to create accounts and log in.";
  }));
  document.addEventListener("click",event=>{const button=event.target.closest("[data-kind]");if(button)openPreview(button.dataset.kind,Number(button.dataset.index),button);});
  $("#show-more-designs").addEventListener("click",()=>{showAllDesigns=true;renderDesigns();});
  $("#show-more-videos").addEventListener("click",()=>{showAllVideos=true;renderVideos();});
  $("#close-preview").addEventListener("click",closePreview);
  modal.querySelectorAll("[data-close-preview]").forEach(button=>button.addEventListener("click",closePreview));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){closePreview();closeAuth();}});
  renderDesigns();renderVideos();renderWebsites();
})();
