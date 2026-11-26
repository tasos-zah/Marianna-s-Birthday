/* Live επισκέπτες: κάθε 30 δευτερόλεπτα στέλνει ένα μικρό «είμαι εδώ» στη δωρεάν υπηρεσία ntfy.sh.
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
 send();
 setInterval(function(){if(!document.hidden)send()},EVERY);
 document.addEventListener("visibilitychange",function(){document.hidden?send(1):send()});
 addEventListener("pagehide",function(){send(1)});
})();
