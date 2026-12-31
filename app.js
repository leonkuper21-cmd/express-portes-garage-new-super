"use strict";
document.addEventListener("DOMContentLoaded", () => {
 document.querySelectorAll("[data-service]").forEach(a=>a.addEventListener("click",()=>{
  const control=document.querySelector('select[name="service"]');
  if(control)control.value=a.dataset.service;
 }));
 document.querySelectorAll(".quote-form").forEach(form=>{
  let sending=false;
  form.addEventListener("submit",async event=>{
   event.preventDefault();
   if(sending)return;
   if(!form.checkValidity()){form.reportValidity();return;}
   const fr=form.dataset.lang==="fr", result=form.querySelector(".success"), error=form.querySelector(".form-error"), btn=form.querySelector('button[type="submit"]');
   result.hidden=true;error.hidden=true;sending=true;btn.disabled=true;
   const old=btn.innerHTML;btn.textContent=fr?"Envoi…":"Sending…";
   try{
    const fd=new FormData(form);
    fd.append("access_key", "07d8b155-6e6b-4955-b51d-8202d7c27ada");
    fd.append("from_name","Express Garage Doors Website");
    fd.append("subject",fr?"Demande de service — Portes de garage":"Garage Door Service Request");
    fd.append("language",fr?"fr":"en");
    const clientEmail=String(fd.get("email")||"").trim();
    if(clientEmail)fd.append("replyto",clientEmail);
    const r=await fetch("https://api.web3forms.com/submit",{method:"POST",body:fd,headers:{Accept:"application/json"}});
    const data=await r.json();
    if(!r.ok||data.success!==true)throw new Error("Request not confirmed");
    result.textContent=fr?"✓ Demande envoyée ! Nous vous contacterons sous peu.":"✓ Request sent! We will contact you shortly.";
    result.hidden=false;result.focus();form.reset();
   }catch(_){
    error.textContent=fr?"La demande n’a pas pu être confirmée. Veuillez réessayer ou nous appeler au 514 991-6682.":"We could not confirm your request. Please try again or call us at 514 991-6682.";
    error.hidden=false;
   }finally{sending=false;btn.disabled=false;btn.innerHTML=old;}
  });
 });
});

/* Interactive colour visualizer. Original catalogue assets are never rewritten. */
document.addEventListener("DOMContentLoaded",()=>{
 const shape={
  "garex-premium-select-xl":{"base":29,"strength":1.2,"panels":[[[13.6,45.6],[41.4,45],[41.3,77.5],[13.5,77.7]]],"holes":[]},
  "garex-premium":{"base":47,"strength":1.2,"panels":[[[64,50.5],[86.7,46.3],[87.3,84],[64.2,84.3]]],"holes":[]},
  "garex-woodgrain":{"base":52,"strength":1.2,"panels":[[[49.9,56.4],[85.1,54.2],[85.1,83.6],[49.9,83.1]]],"holes":[[[52.7,57.4],[59.5,57.2],[59.5,60.5],[52.7,60.5]],[[62,56.8],[69.1,56.4],[69.1,60],[62,60.4]],[[71.1,56.2],[78.5,55.9],[78.5,59.5],[71.1,59.9]],[[79.7,55.9],[84.3,55.4],[84.3,59.3],[79.7,59.7]]]},
  "garex-urban":{"base":31,"strength":1.2,"panels":[[[48.8,54.8],[80.7,51.5],[81.2,88.6],[47.9,87.8]]],"holes":[]},
  "garex-urban-mr":{"base":33,"strength":1.2,"panels":[[[56,34.4],[75.4,33.8],[75.4,77.2],[56,76.3]]],"holes":[]},
  "garex-garage-doors-shaker-r-16":{"base":239,"strength":0.85,"panels":[[[22,11.4],[81.6,15.2],[81.6,83.5],[22,91.6]]],"holes":[]},
  "garex-vermont":{"base":46,"strength":1.2,"panels":[[[24.9,49.8],[44.9,49.8],[44.9,82.1],[24.9,82.1]]],"holes":[[[25.7,51.2],[32.3,51.2],[32.3,55.7],[25.7,55.7]],[[33.4,51.2],[43.8,51.2],[43.8,55.7],[33.4,55.7]]]},
  "garex-new-hampshire":{"base":71,"strength":1.2,"panels":[[[61.4,53.9],[83.4,51.5],[84.1,84.4],[61.4,84.4]]],"holes":[[[62.9,54.7],[70,54],[70,58],[62.9,58.6]],[[71.7,53.9],[77.3,53.3],[77.3,57.1],[71.7,57.8]],[[78.5,53.2],[82.7,52.6],[82.7,56.8],[78.5,57.2]]]},
  "long-ranch":{base:188,strength:.55,panels:[[[22.6,53.1],[77.3,53.5],[77.3,82.5],[22.7,82.5]]]},
  "carriage-house":{base:210,panels:[[[4.3,30.8],[95.7,30.8],[95.8,70.7],[4.3,70.5]]],holes:[[[6.6,32.1],[26.0,32.1],[26.0,37.6],[6.6,37.6]],[[29.3,32.1],[48.0,32.1],[48.0,37.6],[29.3,37.6]],[[52.0,32.1],[70.8,32.1],[70.8,37.6],[52.0,37.6]],[[74.3,32.1],[93.8,32.1],[93.8,37.6],[74.3,37.6]]]},
  "flush":{base:40,panels:[[[22.8,36.4],[79.9,36.0],[80.0,68.0],[22.8,67.9]]],holes:[[[58.8,37.4],[78.0,37.4],[78.0,40.2],[58.8,40.2]],[[58.7,45.4],[78.0,45.4],[78.0,48.8],[58.7,48.8]],[[58.7,53.7],[78.0,53.7],[78.0,56.9],[58.7,56.9]],[[58.7,61.8],[78.0,61.8],[78.0,65.0],[58.7,65.0]]]},
  "short-panels":{base:52,panels:[[[25.6,48.0],[73.8,48.0],[73.8,81.3],[25.6,81.3]]]}
 };
 const polygon=(ctx,pts,w,h)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x*w/100,y*h/100):ctx.moveTo(x*w/100,y*h/100));ctx.closePath();ctx.fill()};
 const clamp=n=>Math.min(255,Math.max(0,n));
 document.querySelectorAll(".stylecard[data-door]").forEach(card=>{
  const cfg=shape[card.dataset.door],img=card.querySelector(".colour-preview img"),canvas=card.querySelector("canvas"),status=card.querySelector(".colour-status"),buttons=[...card.querySelectorAll(".colour-swatch")],fr=document.documentElement.lang.startsWith("fr");
  if(!cfg||!img||!canvas)return;
  let revision=0;
  buttons.forEach(button=>button.addEventListener("click",async()=>{
   const id=++revision;
   buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
   if(button.dataset.original){canvas.hidden=true;img.hidden=false;status.textContent=fr?"Photo originale.":"Original photo.";return;}
   try{
    if(!img.complete||!img.naturalWidth)await img.decode();if(id!==revision)return;
    const w=Math.min(img.naturalWidth,1100),h=Math.round(w*img.naturalHeight/img.naturalWidth);
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(img,0,0,w,h);
    const mask=document.createElement("canvas");mask.width=w;mask.height=h;const mc=mask.getContext("2d",{willReadFrequently:true});
    mc.fillStyle="#fff";cfg.panels.forEach(p=>polygon(mc,p,w,h));mc.globalCompositeOperation="destination-out";(cfg.holes||[]).forEach(p=>polygon(mc,p,w,h));
    const rgba=ctx.getImageData(0,0,w,h),a=rgba.data,m=mc.getImageData(0,0,w,h).data;
    const hex=button.dataset.colour.slice(1),rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
    for(let i=0;i<a.length;i+=4){const alpha=m[i+3]/255;if(!alpha)continue;const lum=.2126*a[i]+.7152*a[i+1]+.0722*a[i+2],delta=(lum-cfg.base)*(cfg.strength||.82);for(let c=0;c<3;c++)a[i+c]=a[i+c]*(1-alpha)+clamp(rgb[c]+delta)*alpha;}
    ctx.putImageData(rgba,0,0);img.hidden=true;canvas.hidden=false;
    const label=button.textContent.trim();canvas.setAttribute("aria-label",(fr?"Aperçu de la couleur : ":"Colour preview: ")+label);status.textContent=(fr?"Aperçu : ":"Preview: ")+label;
   }catch(e){canvas.hidden=true;img.hidden=false;status.textContent=fr?"Aperçu indisponible.":"Preview unavailable.";}
  }));
 });
});

/* Openers catalogue: preselect enquiry and model; form preselection. */
document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("[data-opener-model]").forEach(a=>a.addEventListener("click",()=>{const field=document.querySelector('textarea[name="details"]');const model=a.dataset.openerModel;if(field&&!field.value.trim()) field.value=model; }));});
