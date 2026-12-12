const BUILD="4faf18cf5fb6";
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "v/578fc8bd7ea7845b8fb2.bin", "v/2a7b2cbf85347f35fb54.bin", "v/2a7b5396970088b6385a.bin", "v/22e098545561d48d5b0a.bin", "v/6ee733aee9ca5cc36108.bin", "v/15236dffce8bcccc687c.bin", "v/9bdf047df859e4436b25.bin", "v/7e21748cc431a1ccfbbe.bin", "v/020b208d10f4480a9d53.bin", "v/25e55b943a2bc63260b8.bin", "v/11774c4f23ada5f27174.bin", "v/8e3285602ef89f58d0a8.bin", "v/7b2999315316134cb1f7.bin", "v/93fcd739ca868784cce4.bin", "v/1f44f5530f7c476eeaf8.bin", "v/23d0413be0599b0fd613.bin", "v/a3b6956208944e846e1a.bin", "v/9f73c4200bb2dd75e88f.bin", "v/4202be5f883dc378ff83.bin", "v/1b703e7eb33157571ccb.bin", "v/2dcca29b9baed095488c.bin", "v/012ef34053233b5271f4.bin", "v/dab11e4595c226b8477e.bin", "v/8c6d56b2c0a450c5ecbf.bin", "v/60e6e0f11460efdd8f70.bin", "v/1c81dfc0f3997b6d3ddc.bin", "v/3a42bfaf56027e3f87c1.bin", "v/9005bac36305ec8e0d45.bin", "v/124f74cb782cb90dfc95.bin", "v/308656fede29e40d93e7.bin", "v/15e1eb4e261ccde69cd2.bin", "v/6653186f524a76653cd7.bin", "v/05247b7fe2c5a49b3baf.bin", "v/771af1f6ea2cee865840.bin", "v/2a6872505d6ca2569763.bin", "v/aca5a4b419d9b194aa0f.bin", "v/6b2afc5705faec5a089f.bin", "v/d333e3f85b78c1b2940b.bin", "v/05e0e7afe6896e4db210.bin", "v/b060775da34203865453.bin", "v/ae61acf4ef6b7fd79872.bin", "v/acfaabb19dc53cfa7c1e.bin", "v/0d58f7623a39151b06e0.bin", "v/d83f3d40840441330fa3.bin", "v/f56e04be0da7eb5ee154.bin", "v/7d351845bed000bfd9bb.bin", "v/59fa72832abbcfd4dcf0.bin", "v/7bade6dcb33ce1301122.bin", "v/690cedc613532a9ca648.bin", "v/494292f605107f8223a0.bin", "v/cf91227cec39aff05897.bin", "v/b53635efee979be0ff67.bin", "d.bin"];
const CACHE="nz-"+BUILD, PHOTOS="nz-photos-v1";
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==PHOTOS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(u.hostname==="images.unsplash.com"){
    e.respondWith(caches.open(PHOTOS).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r}).catch(()=>new Response("",{status:504})))));
    return;
  }
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).catch(()=>c.match("index.html")))));
});
