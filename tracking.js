"use strict";
(()=>{
 const key="express-ad-measurement-v1";
 let loaded=false;const fr=document.documentElement.lang.startsWith("fr");
 const get=()=>{try{return localStorage.getItem(key)}catch(_){return null}};
 const put=v=>{try{localStorage.setItem(key,v)}catch(_){}};
 const init=()=>{
  if(loaded)return;loaded=true;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  window.gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('consent','update',{ad_storage:'granted',analytics_storage:'denied',ad_user_data:'granted',ad_personalization:'denied'});
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KCTBBX75');
 };
 if(get()==="yes")init();
 const show=()=>{
  if(document.getElementById("cookie-controls"))return;
  const box=document.createElement("aside");box.id="cookie-controls";box.className="cookie-controls";box.setAttribute("aria-label",fr?"Préférences de témoins":"Cookie preferences");
  const p=document.createElement("p");p.textContent=fr?"Avec votre accord, nous utilisons des témoins Google pour mesurer l’efficacité de nos annonces. Le site et les demandes fonctionnent aussi sans ces témoins.":"With your consent, Google cookies help us measure advertising performance. The website and quote forms also work without these cookies.";
  const links=document.createElement("div");links.className="cookie-actions";
  const reject=document.createElement("button"),accept=document.createElement("button"),policy=document.createElement("a");reject.type=accept.type="button";reject.textContent=fr?"Refuser":"Decline";accept.textContent=fr?"Accepter":"Accept";policy.textContent=fr?"Confidentialité":"Privacy";policy.href=fr?"privacy.html":"privacy.html#en";
  reject.addEventListener("click",()=>{put("no");if(loaded&&window.gtag){window.gtag('consent','update',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}box.remove();});
  accept.addEventListener("click",()=>{put("yes");if(loaded&&window.gtag){window.gtag('consent','update',{ad_storage:'granted',analytics_storage:'denied',ad_user_data:'granted',ad_personalization:'denied'});}else init();box.remove();});
  links.append(reject,accept,policy);box.append(p,links);document.body.append(box);
 };
 document.querySelectorAll(".cookie-settings").forEach(b=>b.addEventListener("click",show));
 if(get()===null)show();
})();
