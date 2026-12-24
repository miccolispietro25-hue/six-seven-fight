/* Six Seven Fight: modalità offline.
   Prima prova internet (così gli aggiornamenti arrivano subito), se non c'è usa la copia salvata sul telefono. */
const V='ssf-v60';
const ASSETS=['./','./index.html','./manifest.json','./peerjs.min.js','./arpan.png','./rico.png','./lion.png','./stage_zara.png','./stage_darj.png','./stage_milano.png','./stage_roma.png','./stage_bari.png','./stage_chieti.png','./stage_lecce.png','./icon-v2-180.png','./icon-v2-192.png','./icon-v2-512.png','./audio/arpan_atk1.mp3','./audio/arpan_atk2.mp3','./audio/arpan_atk3.mp3','./audio/arpan_hurt1.mp3','./audio/arpan_hurt2.mp3','./audio/arpan_lose.mp3','./audio/arpan_sel.mp3','./audio/arpan_super.mp3','./audio/arpan_win.mp3','./audio/rico_atk1.mp3','./audio/rico_atk2.mp3','./audio/rico_atk3.mp3','./audio/rico_hurt1.mp3','./audio/rico_hurt2.mp3','./audio/rico_lose.mp3','./audio/rico_sel.mp3','./audio/rico_super.mp3','./iacopo.png','./snake_head.png','./snake_skin.png','./audio/iacopo2_atk1.mp3','./audio/iacopo2_atk2.mp3','./audio/iacopo2_atk3.mp3','./audio/iacopo2_atk4.mp3','./audio/iacopo2_hurt1.mp3','./audio/iacopo2_hurt2.mp3','./audio/iacopo2_lose.mp3','./audio/iacopo2_sel.mp3','./audio/iacopo2_win.mp3','./audio/iacopo2_super.mp3','./pietro.png','./wc_back.png','./wc_front.png','./audio/pietro_atk1.mp3','./audio/pietro_atk2.mp3','./audio/pietro_atk3.mp3','./audio/pietro_hurt1.mp3','./audio/pietro_hurt2.mp3','./audio/pietro_hurt3.mp3','./audio/pietro_lose.mp3','./audio/pietro_sel.mp3','./audio/pietro_win.mp3','./audio/pietro_super.mp3','./st/meta.json','./st/names.json','./st/chars.png','./st/tr_ita.png','./st/tr_world.png','./st/map_taranto.png','./st/over_taranto.png','./st/col_taranto.png','./st/map_bari.png','./st/over_bari.png','./st/col_bari.png','./st/map_darj.png','./st/map_aero.png','./st/over_aero.png','./st/col_aero.png','./st/map_chiesa.png','./st/over_chiesa.png','./st/col_chiesa.png','./st/map_basilica.png','./st/over_basilica.png','./st/col_basilica.png','./st/over_darj.png','./st/col_darj.png','./st/map_pub.png','./st/over_pub.png','./st/col_pub.png'];
const FONT_CSS='https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(V);await c.addAll(ASSETS);
 try{const r=await fetch(FONT_CSS,{mode:'cors'});if(r.ok){await c.put(FONT_CSS,r.clone());const css=await r.text();
  for(const u of css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g)||[]){try{const f=await fetch(u,{mode:'cors'});if(f.ok)await c.put(u,f)}catch(_){}}}}catch(_){}
 self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),mine=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!mine&&!font)return; // il gioco online su 2 telefoni passa da internet, non lo tocchiamo
 e.respondWith((async()=>{
  const c=await caches.open(V);
  try{const net=await fetch(r,{cache:'no-cache'});if(net&&net.ok)c.put(r,net.clone());return net}
  catch(_){const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./index.html'):null);return hit||Response.error()}
 })());
});
