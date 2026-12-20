/* Tempo : garde l'app en mémoire pour qu'elle s'ouvre vite, même sans réseau */
const V='tempo-5.15.2.1';
/* 5.8 : les photos ont leur propre copie, gardée d'une version à l'autre, et rangée dès l'installation : elles sont là même sans réseau à la salle */
const PH='tempo-photos-8',PHOTOS=["./p/c-epaules.webp", "./p/c-jambes-l2.webp", "./p/c-crossfit-l2.webp", "./p/c-foot-l2.webp", "./p/c-abdos-l2.webp", "./p/c-bras-l2.webp", "./p/c-epaules-l2.webp", "./p/c-dos-l2.webp", "./p/c-rando-l2.webp", "./p/c-fessiers-l2.webp", "./p/c-fessiers.webp", "./p/c-jambes.webp", "./p/c-dos.webp", "./p/c-pecs.webp", "./p/c-bras.webp", "./p/c-abdos.webp", "./p/c-foot.webp", "./p/c-crossfit.webp", "./p/c-rando.webp", "./p/acc1.webp", "./p/acc2.webp", "./p/acc3.webp", "./p/acc4.webp", "./p/bulgare.webp", "./p/calme.webp", "./p/calme2.webp", "./p/cf.webp", "./p/corps.webp", "./p/curlcon.webp", "./p/curlinc.webp", "./p/cyB.webp", "./p/cyD.webp", "./p/cyF.webp", "./p/dc.webp", "./p/dc2.webp", "./p/dcs.webp", "./p/deload.webp", "./p/dips.webp", "./p/dipsb.webp", "./p/ecarte.webp", "./p/ecarteh.webp", "./p/elev.webp", "./p/end.webp", "./p/end2.webp", "./p/etire.webp", "./p/facep.webp", "./p/fente.webp", "./p/fente2.webp", "./p/fin1.webp", "./p/fin2.webp", "./p/fin3.webp", "./p/fin4.webp", "./p/foot.webp", "./p/force1.webp", "./p/force2.webp", "./p/force3.webp", "./p/force4.webp", "./p/gain.webp", "./p/gain2.webp", "./p/goblet.webp", "./p/hip.webp", "./p/incl.webp", "./p/legcurl.webp", "./p/legext.webp", "./p/marche.webp", "./p/mil1.webp", "./p/mil2.webp", "./p/mil3.webp", "./p/mollet.webp", "./p/oiseau.webp", "./p/pompe.webp", "./p/pr.webp", "./p/presse.webp", "./p/rouleau.webp", "./p/row.webp", "./p/row2.webp", "./p/row3.webp", "./p/run.webp", "./p/sdt.webp", "./p/sdt2.webp", "./p/sdt3.webp", "./p/shrug.webp", "./p/skull.webp", "./p/squat.webp", "./p/squat2.webp", "./p/squat3.webp", "./p/tirv.webp", "./p/trac.webp", "./p/trac2.webp", "./p/trac3.webp", "./p/w1.webp", "./p/w2.webp", "./p/w3.webp", "./p/w4.webp", "./p/w5.webp"];
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==PH).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
  caches.open(PH).then(c=>Promise.all(PHOTOS.map(u=>c.match(u).then(h=>h||c.add(u).catch(()=>{}))))).catch(()=>{})});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  /* la page : le réseau d'abord (pour avoir la dernière version), la copie si le réseau traîne ou manque */
  if(r.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(V);
      /* toutes les adresses de l'app (/Tempo/seances, /Tempo/calories…) ouvrent la même page */
      /* 5.5.2.2 : l'adresse change à chaque fois, pour que GitHub ne renvoie pas une vieille copie de la page pendant 10 minutes */
      const net=fetch(new Request('./index.html?t='+Date.now(),{cache:'no-store',credentials:'same-origin'})).then(res=>{if(res.ok)c.put('./index.html',res.clone());return res});
      const slow=new Promise(ok=>setTimeout(ok,2500)).then(()=>c.match('./index.html'));
      try{return await Promise.race([net,slow.then(x=>x||net)])}catch(err){return (await c.match('./index.html'))||Response.error()}
    })());
    return;
  }
  if(u.origin===location.origin&&/\/p\/[\w-]+\.webp$/.test(u.pathname)){
    e.respondWith(caches.open(PH).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}));
    return;
  }
  /* 5.15.2.1 : les bilans du dimanche (durdos.github.io/bilans) : le réseau d'abord, avec une adresse qui change pour que GitHub ne renvoie pas une vieille copie pendant 10 minutes. La copie ne sert que sans réseau. Avant, la première version lue restait pour toujours : un bilan corrigé n'arrivait jamais dans l'app. */
  if(u.origin===location.origin&&u.pathname.startsWith('/bilans/')){
    e.respondWith((async()=>{
      const c=await caches.open(V);
      const f=new URL(r.url);f.searchParams.set('t',Date.now());
      try{const res=await fetch(f.href,{cache:'no-store'});if(res.ok)c.put(r,res.clone());return res}
      catch(err){return (await c.match(r))||Response.error()}
    })());
    return;
  }
  /* icônes, manifeste, polices : la copie d'abord */
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}));
  }
});
/* 5.19.1 : la notification de fin de repos. Le relais l'envoie à l'heure ; on l'affiche, et la toucher rouvre Tempo */
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.t||'Tempo',{body:d.b||'',tag:d.tag||'tempo',renotify:true,icon:'./icon-192.png',badge:'./icon-192.png',data:{u:'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}));
});
