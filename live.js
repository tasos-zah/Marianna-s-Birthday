/* Live επισκέπτες + ιστορικό επισκέψεων (το ιστορικό χρειάζεται τα LIVE_LOG_URL και LIVE_WRITE_KEY στο config.js).
   Live επισκέπτες: κάθε 30 δευτερόλεπτα στέλνει ένα μικρό «είμαι εδώ» στη δωρεάν υπηρεσία ntfy.sh.
   Το live.html διαβάζει αυτά τα μηνύματα και μετράει πόσοι είναι μέσα. */
(function(){
 var TOPIC="mk-045691adb7291209eeb9",URL="https://ntfy.sh/"+TOPIC,EVERY=30000;
 var id;try{id=localStorage.vid||(localStorage.vid=Math.random().toString(36).slice(2))}catch(e){id=Math.random().toString(36).slice(2)}
 var ua=navigator.userAgent,dev=/iPhone/.test(ua)?"iPhone":/iPad/.test(ua)?"iPad":/Android/.test(ua)?"Android":"Υπολογιστής";
 function stage(){
  if(document.getElementById("hello"))return"Αρχική";
  if(document.getElementById("end"))return"Τελική σελίδα";
  var h=document.querySelector("#panel h2");return h?h.textContent.trim().slice(0,60):"Χάρτης";
 }
 function send(bye){
  var b=JSON.stringify({i:id,d:dev,s:stage(),b:bye?1:0});
  try{if(bye&&navigator.sendBeacon)navigator.sendBeacon(URL,b);else fetch(URL,{method:"POST",body:b,keepalive:true}).catch(function(){})}catch(e){}
 }
 var LOG=window.LIVE_LOG_URL,WK=window.LIVE_WRITE_KEY;
 if(LOG){try{
  var n=navigator,s=screen,c=n.connection||{},v=0;try{v=+localStorage.visits||0}catch(e){}
  var d={k:WK,i:id,v:v,dev:dev,ua:n.userAgent,lang:(n.languages||[n.language]).join(","),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,scr:s.width+"x"+s.height+"@"+devicePixelRatio+"x",vp:innerWidth+"x"+innerHeight,touch:n.maxTouchPoints,net:(c.effectiveType||"-")+(c.downlink?" "+c.downlink+"Mbps":""),cpu:n.hardwareConcurrency||"-",dark:matchMedia("(prefers-color-scheme: dark)").matches?"ναι":"όχι",ref:document.referrer||"-",page:location.href};
  fetch(LOG,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify(d)}).catch(function(){});
 }catch(e){}}
 send();
 setInterval(function(){if(!document.hidden)send()},EVERY);
 document.addEventListener("visibilitychange",function(){document.hidden?send(1):send()});
 addEventListener("pagehide",function(){send(1)});
})();
