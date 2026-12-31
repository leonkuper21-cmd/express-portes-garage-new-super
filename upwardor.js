"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const clamp=x=>Math.max(0,Math.min(255,x));
 const loaded=new Map();
 const load=src=>{
  if(!loaded.has(src)){loaded.set(src,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;}))}
  return loaded.get(src);
 };
 document.querySelectorAll(".up-card").forEach(card=>{
  const img=card.querySelector(".up-pattern"),can=card.querySelector(".up-canvas"),sample=card.querySelector(".up-sample"),label=card.querySelector(".up-finish"),select=card.querySelector(".up-design"),buttons=[...card.querySelectorAll(".up-swatch")],family=card.dataset.family,fr=document.documentElement.lang.startsWith("fr");
  let active=buttons[0],revision=0;
  const update=async()=>{
   const token=++revision, src=select?select.value:card.dataset.initialDiagram;
   buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===active)));
   label.textContent=active.dataset.finish;sample.src=active.dataset.sample;
   img.src=src;
   try{
    const [pattern,tex]=await Promise.all([load(src),load(active.dataset.sample)]);
    if(token!==revision)return;
    const w=Math.max(320,pattern.naturalWidth),h=Math.round(w*pattern.naturalHeight/pattern.naturalWidth);
    can.width=w;can.height=h;
    const ctx=can.getContext("2d",{willReadFrequently:true});
    ctx.drawImage(pattern,0,0,w,h);
    const raw=ctx.getImageData(0,0,w,h),a=raw.data;
    const sw=document.createElement("canvas");sw.width=w;sw.height=h;const sc=sw.getContext("2d",{willReadFrequently:true});
    sc.drawImage(tex,0,0,w,h);const t=sc.getImageData(0,0,w,h).data;
    const rgb=[0,2,4].map(i=>parseInt(active.dataset.hex.slice(i+1,i+3),16)),avg=(rgb[0]+rgb[1]+rgb[2])/3;
    for(let p=0;p<a.length;p+=4){
     const rr=a[p],gg=a[p+1],bb=a[p+2],lum=(rr+gg+bb)/3;
     // Keep the full-view illustration's glass and small outlines unchanged.
     if(family==="al"&&(bb-rr>12||gg-rr>8))continue;
     // Preserve the Craft diagram's illustrated top row glazing.
     if(family==="craft"&&card.querySelector("h3").textContent!=="Flush"&&p/4/w<h*.32)continue;
     const center=family==="executive"?220:family==="craft"?219:family==="al"?170:226;
     // Retain manufacturer panel detail even for very dark finishes.
     let delta=(lum-center)*(.52+avg/510);
     if(avg<65&&lum<center-20)delta=(center-lum)*.22;
     for(let c=0;c<3;c++)a[p+c]=clamp(t[p+c]+delta);
     a[p+3]=255;
    }
    ctx.putImageData(raw,0,0);can.hidden=false;img.hidden=true;
    can.setAttribute("aria-label",(fr?"Aperçu du panneau : ":"Panel preview: ")+active.dataset.finish+(select?" – "+select.selectedOptions[0].textContent:""));
   }catch(e){if(token!==revision)return;can.hidden=true;img.hidden=false;}
  };
  buttons.forEach(b=>b.addEventListener("click",()=>{active=b;update()}));
  if(select)select.addEventListener("change",update);
  update();
 });
});
