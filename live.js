/* Live επισκέπτες + ιστορικό επισκέψεων με το σημείο που έφτασε ο καθένας.
   Το ιστορικό χρειάζεται τα LIVE_LOG_URL και LIVE_WRITE_KEY στο config.js.
   Το live.html διαβάζει τα «είμαι εδώ» που στέλνονται στο ntfy.sh και μετράει πόσοι είναι μέσα. */
(function(){
 try{if(localStorage.liveIgnore==="1")return}catch(e){}   /* συσκευή «διαχειριστή»: δεν καταγράφεται */
 var TOPIC="mk-045691adb7291209eeb9",URL="https://ntfy.sh/"+TOPIC,EVERY=30000;
 var id;try{id=localStorage.vid||(localStorage.vid=Math.random().toString(36).slice(2))}catch(e){id=Math.random().toString(36).slice(2)}
 var ua=navigator.userAgent,dev=/iPhone/.test(ua)?"iPhone":/iPad/.test(ua)?"iPad":/Android/.test(ua)?"Android":"Υπολογιστής";
 var LOG=window.LIVE_LOG_URL,WK=window.LIVE_WRITE_KEY,sid=id+"-"+Date.now().toString(36);
 /* Σε ποιο βήμα βρίσκεται: [σειρά, όνομα]. Η σειρά δείχνει πόσο μακριά έφτασε. */
 function step(){
  var q=function(s){return document.querySelector("#panel "+s)};
  if(document.getElementById("end"))return[8,"Άνοιξε το γράμμα (τελική σελίδα)"];
  if(document.getElementById("hello"))return[0,"Αρχική (ερώτηση της μαϊμούς)"];
  if(q("#op"))return[7,"Έστειλε το δώρο, δεν άνοιξε ακόμα το γράμμα"];
  if(q("#snd"))return[6,"Διαλέγει επιλογή δώρου"];
  if(q("[data-g]"))return[5,"Διαλέγει δώρο (Αθήνα)"];
  if(q("#sl"))return[4,"Ισθμός Κορίνθου"];
  if(q("#c1")||q("#nx"))return[3,"Ξυλόκαστρο"];
  if(q("[data-i]")||q("#again"))return[2,"Γρίφος (έλεγχος διαβατηρίων)"];
  return[1,"Χάρτης, σε κίνηση"];
 }
 function send(bye){
  var b=JSON.stringify({i:id,d:dev,s:step()[1],b:bye?1:0});
  try{if(bye&&navigator.sendBeacon)navigator.sendBeacon(URL,b);else fetch(URL,{method:"POST",body:b,keepalive:true}).catch(function(){})}catch(e){}
 }
 function post(o){
  if(!LOG)return;o.k=WK;o.sid=sid;
  try{fetch(LOG,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify(o)}).catch(function(){})}catch(e){}
 }
 var s0=step(),max=s0[0];
 if(LOG){try{
  var n=navigator,s=screen,c=n.connection||{},v=0;try{v=+localStorage.visits||0}catch(e){}
  post({i:id,v:v,dev:dev,ua:n.userAgent,lang:(n.languages||[n.language]).join(","),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,scr:s.width+"x"+s.height+"@"+devicePixelRatio+"x",vp:innerWidth+"x"+innerHeight,touch:n.maxTouchPoints,net:(c.effectiveType||"-")+(c.downlink?" "+c.downlink+"Mbps":""),cpu:n.hardwareConcurrency||"-",dark:matchMedia("(prefers-color-scheme: dark)").matches?"ναι":"όχι",ref:document.referrer||"-",page:location.href,idx:s0[0],st:s0[1]});
 }catch(e){}}
 /* Όταν προχωρά σε νέο βήμα, ενημερώνεται η ίδια γραμμή της επίσκεψης */
 function track(){var s=step();if(s[0]>max){max=s[0];post({up:1,idx:s[0],st:s[1]});send()}}
 var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(track,250)}).observe(document.body,{childList:true,subtree:true});
 send();
 setInterval(function(){if(!document.hidden)send()},EVERY);
 document.addEventListener("visibilitychange",function(){document.hidden?send(1):send()});
 addEventListener("pagehide",function(){send(1)});
})();
