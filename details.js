(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const params = new URLSearchParams(location.search);
  const dictionary = {
    back:["Back to invitations","विवाह निमंत्रणों पर वापस जाएँ"], selected:["Your selected design","आपका चुना हुआ डिज़ाइन"], rajwada:["THE RAJWADA EDITION","राजवाड़ा संस्करण"], previewnote:["Your selected invitation and price are shown here. Take a screenshot to send with your order.","आपका चुना हुआ निमंत्रण और कीमत यहाँ है। ऑर्डर के साथ भेजने के लिए स्क्रीनशॉट लें।"], personalise:["Order your invitation","अपना निमंत्रण ऑर्डर करें"], title:["Order your invitation on WhatsApp","WhatsApp पर अपना निमंत्रण ऑर्डर करें"], intro:["WhatsApp ordering is available now. Follow the steps below to get started.","WhatsApp पर ऑर्डर अभी उपलब्ध है। शुरू करने के लिए नीचे दिए चरण अपनाएँ।"], couple:["Couple Information","दूल्हा-दुल्हन की जानकारी"], coupleSub:["The names at the heart of your celebration","आपके उत्सव के मुख्य नाम"], bride:["Bride's name","दुल्हन का नाम"], groom:["Groom's name","दूल्हे का नाम"], bridePh:["e.g. Aanya Sharma","जैसे: आन्या शर्मा"], groomPh:["e.g. Arjun Singh","जैसे: अर्जुन सिंह"], parents:["Parents' Information","माता-पिता की जानकारी"], parentsSub:["Honour the families joining together","दोनों परिवारों का परिचय दें"], brideParents:["Bride's parents","दुल्हन के माता-पिता"], groomParents:["Groom's parents","दूल्हे के माता-पिता"], brideParentsPh:["e.g. Meera & Rajesh Sharma","जैसे: मीरा और राजेश शर्मा"], groomParentsPh:["e.g. Kavita & Mahendra Singh","जैसे: कविता और महेंद्र सिंह"], photos:["Couple Photos","जोड़े की तस्वीरें"], photosSub:["Add photographs for your invitation","निमंत्रण के लिए तस्वीरें जोड़ें"], uploadPhotos:["Choose couple photos","जोड़े की तस्वीरें चुनें"], photoHint:["JPG, PNG or WebP · up to 10 MB each","JPG, PNG या WebP · प्रत्येक अधिकतम 10 MB"], browse:["Browse","चुनें"], events:["Wedding Events","विवाह के कार्यक्रम"], eventsSub:["Add the ceremonies and celebration details","समारोह और उत्सव का विवरण जोड़ें"], eventName:["Event name","कार्यक्रम का नाम"], eventNamePh:["e.g. Mehendi","जैसे: मेहंदी"], eventDate:["Date","तारीख"], eventTime:["Time","समय"], eventDetails:["Venue or other details","स्थान या अन्य जानकारी"], eventDetailsPh:["Add venue, address or a note","स्थान, पता या कोई संदेश लिखें"], eventOne:["Event","कार्यक्रम"], addEvent:["Add another event","एक और कार्यक्रम जोड़ें"], music:["Background Music","पृष्ठभूमि संगीत"], musicSub:["Set a musical mood for your invitation","अपने निमंत्रण के लिए संगीत चुनें"], songName:["Music or song name","संगीत या गीत का नाम"], songPh:["e.g. a favourite wedding song","जैसे: आपका पसंदीदा विवाह गीत"], or:["OR","या"], uploadAudio:["Upload an audio file","ऑडियो फ़ाइल अपलोड करें"], audioHint:["MP3, M4A or WAV · up to 15 MB","MP3, M4A या WAV · अधिकतम 15 MB"], continue:["Online personalisation coming soon","ऑनलाइन विवरण सुविधा जल्द आ रही है"], privacy:["This form is under development and does not submit your order yet.","यह फ़ॉर्म अभी विकासाधीन है और आपका ऑर्डर जमा नहीं करता।"], remove:["Remove event","कार्यक्रम हटाएँ"], required:["Please add the bride and groom names before continuing.","आगे बढ़ने से पहले दूल्हा-दुल्हन के नाम भरें।"], pass:["Online personalisation is under development. Please place your order on WhatsApp.","ऑनलाइन विवरण सुविधा विकासाधीन है। कृपया WhatsApp पर ऑर्डर करें।"], bigPhoto:["Each photo must be 10 MB or smaller.","हर तस्वीर 10 MB या उससे कम होनी चाहिए।"], bigAudio:["The audio file must be 15 MB or smaller.","ऑडियो फ़ाइल 15 MB या उससे छोटी होनी चाहिए।"]
  };
  const copy = (key,lang) => dictionary[key]?.[lang === "hi" ? 1 : 0] || key;
  const validFiles = new Set([
    "Rajasthani royal wedding invitation.png","Royal Rajasthani wedding invitation.png","राजस्थानी मायरा विवाह निमंत्रण.png","Mangal Parinay Invitation.png","Wedding Invitation.png","Punjabi Wedding Invitation.png","Nikah Wedding Invitation.png","Islamic Wedding Invitation.png",
    "premium Clip/Rajasthan Wedding Invitation Mobile Video.mp4","premium Clip/Elegant Wedding Invitation Mobile Video.mp4","premium Clip/_ Wedding Invitation Instagram Story.mp4","premium Clip/Pink Floral Wedding Invitation Mobile Video.mp4","premium Clip/_Nikaah Invitation Mobile Video.mp4","premium Clip/Blue Wedding Invitation Mobile Video.mp4","premium Clip/Purple Mobile Video.mp4","premium Clip/Pink  Mobile Video.mp4","premium Clip/Green  Mobile Video.mp4","premium Clip/White Floral Wedding Mobile Video.mp4",
    "Website/Rose & Riwaaz/index.html"
  ]);
  const file = params.get("file") || "";
  const kind = params.get("kind");
  if (!['design','video','website'].includes(kind)) { location.replace("index.html"); return; }
  if (!validFiles.has(file)) { location.replace("index.html"); return; }
  const title = params.get("title") || "Wedding invitation";
  const price = kind === "video" ? "₹199" : kind === "website" ? "₹399" : "₹99";
  $("#selected-title").textContent = title;
  $("#selected-price").textContent = price;
  const orderMessage = `Namaste Rajwada Invites! I would like to order this invitation.\n\nSelected design: ${title}\nPrice: ${price}\n\nI have attached a screenshot of the selected invitation.\n\nCouple's names:\nParents' names:\nWedding events, dates and timings:\nVenue details:\nPhoto requests:\nMusic requests:`;
  $("#whatsapp-order").href = `https://wa.me/919521382238?text=${encodeURIComponent(orderMessage)}`;
  const mediaUrl = `Design/${file.split("/").map(encodeURIComponent).join("/")}`;
  if (kind === "video") {
    const video = $("#selected-video"); $("#selected-frame").classList.add("is-video"); video.src = mediaUrl; video.hidden = false; video.play().catch(() => {}); $("#selected-image").hidden = true;
  } else if (kind === "website") {
    const frame = document.createElement("iframe");
    frame.title = `${title} invitation website preview`;
    frame.src = mediaUrl;
    frame.loading = "lazy";
    frame.style.cssText = "width:100%;height:100%;border:0;background:#fff";
    const selectedFrame = $("#selected-frame");
    selectedFrame.classList.add("is-website");
    selectedFrame.querySelector("img").hidden = true;
    $("#selected-video").hidden = true;
    selectedFrame.append(frame);
  } else {
    const image = $("#selected-image"); $("#selected-frame").classList.remove("is-video"); image.src = mediaUrl; image.alt = title; image.hidden = false; $("#selected-video").hidden = true;
  }

  let language = "en";
  function translate(lang) {
    language = lang; document.documentElement.lang = lang; document.body.classList.toggle("hindi",lang === "hi");
    document.querySelectorAll("[data-copy]").forEach(node => { const key = node.dataset.copy; node.textContent = copy(key,lang); });
    document.querySelectorAll("[data-placeholder]").forEach(node => { node.placeholder = copy(node.dataset.placeholder,lang); });
    document.querySelectorAll(".language-button").forEach(button => { const active = button.dataset.lang === lang; button.classList.toggle("active",active); button.setAttribute("aria-pressed",String(active)); });
    document.querySelectorAll(".remove-event").forEach(button => button.setAttribute("aria-label",copy("remove",lang)));
    document.querySelectorAll(".event-card").forEach((card,index)=>{ card.querySelector(".event-card-top strong").textContent = `${copy("eventOne",lang)} ${index+1}`; });
  }
  document.querySelectorAll(".language-button").forEach(button=>button.addEventListener("click",()=>translate(button.dataset.lang)));

  const eventList = $("#event-list");
  function updateEventControls() {
    [...eventList.querySelectorAll(".event-card")].forEach((card,index)=>{
      card.querySelector(".event-card-top strong").textContent = `${copy("eventOne",language)} ${index+1}`;
      card.querySelector(".remove-event").hidden = index === 0;
    });
  }
  $("#add-event").addEventListener("click",()=>{
    const first = eventList.querySelector(".event-card"), clone = first.cloneNode(true);
    clone.querySelectorAll("input,textarea").forEach(input=>{input.value="";});
    clone.querySelector(".remove-event").hidden=false; eventList.append(clone); updateEventControls(); clone.querySelector("input").focus();
  });
  eventList.addEventListener("click",event=>{
    if(event.target.closest(".remove-event")){event.target.closest(".event-card").remove();updateEventControls();}
  });

  function showFiles(input,list,limit,previewImages=false,type="photo") {
    const files=[...input.files]; list.replaceChildren();
    const tooBig=files.find(f=>f.size>limit);
    if(tooBig){input.value="";$("#form-message").textContent=copy(type==="audio"?"bigAudio":"bigPhoto",language);return;}
    $("#form-message").textContent="";
    files.forEach(f=>{
      const row=document.createElement("div");row.className="file-item";
      if(previewImages){const img=document.createElement("img");img.src=URL.createObjectURL(f);img.alt="";row.append(img);}
      const name=document.createElement("span");name.textContent=f.name;row.append(name);list.append(row);
    });
  }
  const photoInput=$("input[name=photos]");
  photoInput.addEventListener("change",()=>showFiles(photoInput,$("#photo-list"),10*1024*1024,true));
  const musicInput=$("#music-file");
  musicInput.addEventListener("change",()=>showFiles(musicInput,$("#audio-list"),15*1024*1024,false,"audio"));
  $("#personalisation-form").addEventListener("submit",event=>{
    event.preventDefault();
    const form=event.currentTarget;
    $("#form-message").textContent=copy("pass",language);
  });
  translate("en");
})();
