const C="v19",F=[
  "./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","privacy.html",
  "ads-config.js","ads.js","supabase-config.js","admin.html","admin.js","supabase-schema.sql","SUPABASE_SETUP.txt",
  "website-project/index.html","website-project/style.css","website-project/script.js","website-project/README.txt",
  "base-project/README.txt","base-project/expenses.js",
  "python-project/README.txt","python-project/main.py",
  "mobile-project/README.txt","mobile-project/main.dart",
  "software-project/README.txt","software-project/main.py","software-project/task_service.py","software-project/test_task_service.py",
  "hardware-project/README.txt",
  "arduino-project/README.txt","arduino-project/plant_monitor.ino",
  "ai-project/README.txt","ai-project/requirements.txt","ai-project/train_model.py","ai-project/predict.py"
];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));
});

self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request).catch(()=>caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
