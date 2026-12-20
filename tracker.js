(function(){var K="asrv_b401eea9732e4ae289a39ce0",B="https://abacus.jasoncameron.dev/hit/"+K+"/";
function hit(c){try{fetch(B+c,{mode:"cors",keepalive:true}).catch(function(){})}catch(e){}}
var d=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Mexico_City"}));
var day="d"+d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
var ua=navigator.userAgent,dev=/iPad|Tablet/i.test(ua)?"dev_tablet":/Mobi|Android|iPhone/i.test(ua)?"dev_mobile":"dev_desktop";
var r=document.referrer,src=!r?"src_direct":/google\./i.test(r)?"src_google":/instagram|facebook|tiktok|twitter|x\.com|whatsapp/i.test(r)?"src_social":"src_referral";
var p=location.pathname.replace(/^\/+|\/+$/g,"").replace(/[^a-zA-Z0-9]+/g,"_").toLowerCase();
hit("total");hit(day);hit(dev);hit(src);hit(p?"pg_"+p.slice(0,40):"pg_root");
try{if(!localStorage.getItem("asrv_seen_"+K)){localStorage.setItem("asrv_seen_"+K,"1");hit("uniq")}}catch(e){}
var t0=Date.now(),sent=false;
function dur(){if(sent)return;sent=true;var s=(Date.now()-t0)/1000;hit(s<10?"dur_lt10":s<30?"dur_10_30":s<60?"dur_30_60":"dur_60plus")}
addEventListener("pagehide",dur);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")dur()});
})();
