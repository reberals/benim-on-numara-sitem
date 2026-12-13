(function () {
  "use strict";
  const RAW = window.GEO_GAME_LOCATIONS || [];
  const COUNTRIES = window.GEO_GAME_COUNTRIES || {};
  const $ = (id) => document.getElementById(id);
  const norm = (value) => String(value || "").toLowerCase().trim()
    .replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  const ALIASES = {
    US:["abd","amerika","amerika birlesik devletleri","usa","united states of america"],
    GB:["uk","birlesik krallik","ingiltere","britanya","great britain"],
    KR:["guney kore","south korea","korea republic of"],
    KP:["kuzey kore","north korea"],
    CZ:["cekya","czech republic"],
    RU:["rusya","russian federation"],
    NL:["hollanda","netherlands"],
    MK:["kuzey makedonya","north macedonia"],
    CI:["fildisi sahili","ivory coast","cote d ivoire"],
    BO:["bolivya","bolivia"],
    IR:["iran"],
    SY:["suriye","syria"],
    TW:["tayvan","taiwan"],
    VA:["vatikan","vatican city"],
    PS:["filistin","palestine"]
  };
  const PLACES = RAW.map(function (r) {
    const c = COUNTRIES[r[1]] || [r[1],r[1],"Dünya"];
    return {name:r[0],iso:r[1],lat:Number(r[2]),lng:Number(r[3]),capital:r[4]===1,kind:r[5],img:r[6]||"",aliases:(r[7]||"").split("|").filter(Boolean),country:c[0],english:c[1],region:c[2]};
  }).filter(p => p.name && Number.isFinite(p.lat) && Number.isFinite(p.lng));
  const state = {mode:"both",difficulty:"normal",limit:10,round:0,score:0,streak:0,time:45,hints:0,target:null,answered:false,timer:null,pool:[],best:0};
  try { state.best = Number(localStorage.getItem("wmbp-geo-best") || 0); } catch (_) {}
  $("bestScore").textContent = state.best.toLocaleString("tr-TR");
  function countryMatches(value,p) {
    const v=norm(value);
    if (!v) return false;
    const names=[p.country,p.english].concat(ALIASES[p.iso]||[]);
    return names.some(n=>norm(n)===v);
  }
  function cityMatches(value,p) {
    const v=norm(value);
    return !!v && [p.name].concat(p.aliases).some(n=>norm(n)===v);
  }
  function renderCountryOptions() {
    const seen = new Set();
    const list = [];
    Object.values(COUNTRIES).forEach(c => [c[0],c[1]].forEach(n => {
      const k=norm(n); if(n && !seen.has(k)){seen.add(k);list.push(n);}
    }));
    list.sort((a,b)=>a.localeCompare(b,"tr"));
    $("countryOptions").innerHTML = list.map(n=>"<option value=\""+escapeHtml(n)+"\"></option>").join("");
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  renderCountryOptions();

  function setChoice(container,attr,value) {
    container.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset[attr]===String(value)));
  }
  $("modeChoices").addEventListener("click",e=>{
    const b=e.target.closest("button[data-mode]"); if(!b)return;
    state.mode=b.dataset.mode; setChoice($("modeChoices"),"mode",state.mode);
  });
  $("difficultyChoices").addEventListener("click",e=>{
    const b=e.target.closest("button[data-difficulty]"); if(!b)return;
    state.difficulty=b.dataset.difficulty; setChoice($("difficultyChoices"),"difficulty",state.difficulty);
  });
  $("roundChoices").addEventListener("click",e=>{
    const b=e.target.closest("button[data-rounds]"); if(!b)return;
    state.limit=Number(b.dataset.rounds); setChoice($("roundChoices"),"rounds",state.limit);
  });

  function getPool() {
    let pool=PLACES;
    if(state.difficulty==="easy") pool=PLACES.filter(p=>p.capital||p.kind==="l");
    if(state.difficulty==="expert") pool=PLACES.filter(p=>p.kind==="c"&&!p.capital);
    return pool.length?pool:PLACES;
  }
  function choosePlace() {
    const pool=state.pool.length?state.pool:getPool();
    let candidates=pool;
    if(pool.length>1 && state.target) candidates=pool.filter(p=>p!==state.target);
    return candidates[Math.floor(Math.random()*candidates.length)] || pool[0];
  }
  function updateModeFields() {
    $("cityField").hidden=state.mode==="country";
    $("countryField").hidden=state.mode==="city";
    $("cityGuess").required=state.mode!=="country";
    $("countryGuess").required=state.mode!=="city";
    $("cityGuess").value=""; $("countryGuess").value="";
  }
  function startGame() {
    clearInterval(state.timer);
    state.pool=getPool(); state.round=0; state.score=0; state.streak=0;
    $("setupPanel").hidden=true; $("gamePanel").hidden=false;
    updateModeFields(); nextRound();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function startClock() {
    clearInterval(state.timer); state.time=45; drawStats();
    state.timer=setInterval(()=>{
      if(state.answered)return;
      state.time=Math.max(0,state.time-1); drawStats();
      if(state.time<=0) finishRound("timeout");
    },1000);
  }
  function showPlace(p) {
    const frame=$("sceneFrame");
    frame.innerHTML="";
    $("sceneType").textContent=p.img?"DESTİNASYON FOTOĞRAFI":"UYDU GÖRÜNÜMÜ";
    $("sceneCaption").textContent=p.img
      ?"Fotoğrafı incele. Mimari, bitki örtüsü ve arazi yapısı konumu ele verebilir."
      :"Haritayı incele. Kıyı çizgileri, yollar ve arazi şekilleri sana ipucu verebilir.";
    if(p.img){
      const img=document.createElement("img");
      img.src=p.img; img.alt="Gizli konum fotoğrafı"; img.loading="eager";
      img.onerror=function(){ frame.innerHTML='<div class="scene-loading"><span class="loading-mark">⌖</span><span>Fotoğraf yüklenemedi. Uydu görünümü kullan.</span></div>'; addSatelliteFallback(p,frame); };
      frame.appendChild(img);
    } else {
      addSatelliteFallback(p,frame);
    }
    const street="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint="+encodeURIComponent(p.lat+","+p.lng);
    $("streetViewLink").href=street;
    $("streetViewLink").textContent="Street View'i aç ↗";
  }
  function addSatelliteFallback(p,frame) {
    const iframe=document.createElement("iframe");
    iframe.title="Gizli konumun uydu görünümü";
    iframe.loading="eager";
    iframe.referrerPolicy="strict-origin-when-cross-origin";
    iframe.allowFullscreen=true;
    iframe.src="https://maps.google.com/maps?q="+encodeURIComponent(p.lat+","+p.lng)+"&ll="+encodeURIComponent(p.lat+","+p.lng)+"&z=11&t=k&output=embed";
    frame.appendChild(iframe);
  }
  function nextRound() {
    clearInterval(state.timer);
    state.round++;
    if(state.limit!==0 && state.round>state.limit){ endGame(); return; }
    state.target=choosePlace(); state.answered=false; state.hints=0;
    $("hintCount").textContent="0/3";
    $("hintBox").hidden=true; $("hintBox").textContent="";
    $("resultBox").hidden=true; $("resultBox").className="result-box";
    $("guessForm").hidden=false; $("submitGuess").disabled=false;
    $("cityGuess").value=""; $("countryGuess").value="";
    $("roundValue").textContent=state.limit===0?state.round+" / ∞":state.round+" / "+state.limit;
    showPlace(state.target); startClock(); drawStats();
    $("cityGuess").focus({preventScroll:true});
  }
  function drawStats() {
    $("scoreValue").textContent=state.score.toLocaleString("tr-TR");
    $("streakValue").textContent=state.streak+" 🔥";
    $("timerValue").textContent=state.time+" sn";
    $("timerBar").style.width=(state.time/45*100)+"%";
    $("timerStat")?.classList.toggle("low",state.time<=10);
    document.querySelector(".timer-stat").classList.toggle("low",state.time<=10);
  }
  function calcPoints() {
    const base=state.mode==="both"?900:700;
    const timeBonus=Math.round(state.time*4);
    const streakBonus=Math.min(state.streak,10)*25;
    return base+timeBonus+streakBonus;
  }
  function revealDetails() {
    const p=state.target;
    return "<strong>"+escapeHtml(p.name)+"</strong> · "+escapeHtml(p.country)+" ("+escapeHtml(p.english)+")";
  }
  function finishRound(reason) {
    if(state.answered)return;
    state.answered=true; clearInterval(state.timer);
    $("submitGuess").disabled=true;
    $("guessForm").hidden=true;
    const p=state.target;
    const cityVal=$("cityGuess").value;
    const countryVal=$("countryGuess").value;
    const cityOK=state.mode==="country"?false:cityMatches(cityVal,p);
    const countryOK=state.mode==="city"?false:countryMatches(countryVal,p);
    let points=0, title="", message="", success=false;
    if(reason==="timeout"){
      state.streak=0; title="Süre doldu!";
      message="Bu turun konumu: "+revealDetails();
    } else if(reason==="skip"){
      state.streak=0; title="Tur pas geçildi";
      message="Doğru cevap: "+revealDetails();
    } else if((state.mode==="both"&&cityOK&&countryOK)||(state.mode==="country"&&countryOK)||(state.mode==="city"&&cityOK)){
      success=true; state.streak++; points=calcPoints(); state.score+=points;
      title="Harika! Doğru konum 🎯";
      message="+"+points.toLocaleString("tr-TR")+" puan. "+revealDetails();
    } else {
      state.streak=0;
      title="Tam isabet değil";
      if(state.mode==="both"&&(cityOK||countryOK)){
        points=cityOK?220:180; state.score+=points;
        message=(cityOK?"Şehir doğru!":"Ülke doğru!")+" +"+points+" puan. Doğru cevap: "+revealDetails();
      } else {
        message="Doğru cevap: "+revealDetails();
      }
    }
    drawStats();
    const box=$("resultBox");
    box.hidden=false; box.classList.toggle("wrong",!success);
    $("resultTitle").textContent=title;
    $("resultText").innerHTML=message;
    $("nextBtn").textContent=(state.limit!==0&&state.round>=state.limit)?"Sonuçları gör →":"Sonraki konum →";
    if(success) {
      box.style.background="#edf3ef";
      box.style.borderColor="rgba(42,90,84,.2)";
    } else {
      box.style.background="#f8ece8";
      box.style.borderColor="rgba(181,83,47,.2)";
    }
  }
  function endGame() {
    clearInterval(state.timer);
    const best=Math.max(state.best,state.score);
    if(best>state.best){state.best=best;try{localStorage.setItem("wmbp-geo-best",String(best));}catch(_){}}
    $("bestScore").textContent=state.best.toLocaleString("tr-TR");
    $("gamePanel").innerHTML=
      '<div class="setup-card end-card"><p class="section-kicker">OYUN TAMAMLANDI</p><h2>Harika bir dünya turuydu!</h2><p class="end-score">'+state.score.toLocaleString("tr-TR")+' <small>puan</small></p><p class="end-copy">En iyi skorun: <strong>'+state.best.toLocaleString("tr-TR")+'</strong> · '+(state.round-1)+' tur tamamlandı.</p><button type="button" class="primary-btn" id="playAgain">Yeniden oyna →</button></div>';
    $("playAgain").addEventListener("click",()=>{ $("gamePanel").innerHTML=gameMarkup; $("gamePanel").hidden=true; $("setupPanel").hidden=false; bindDynamicButtons(); });
  }
  const gameMarkup=$("gamePanel").innerHTML;
  function bindDynamicButtons(){
    const btn=$("playAgain"); if(btn)btn.addEventListener("click",startGame);
  }
  $("guessForm").addEventListener("submit",e=>{
    e.preventDefault();
    if(state.answered)return;
    if(state.mode==="both"&&(!$("cityGuess").value.trim()||!$("countryGuess").value.trim())){
      $("resultBox").hidden=false;$("resultBox").classList.add("wrong");
      $("resultTitle").textContent="İki cevabı da gir";
      $("resultText").textContent="Bu modda hem şehir/yer hem ülke tahmini gerekiyor.";
      return;
    }
    finishRound("guess");
  });
  $("hintBtn").addEventListener("click",()=>{
    if(state.answered||!state.target||state.hints>=3)return;
    state.hints++;
    const p=state.target;
    const hints=[
      "Kıta: "+p.region,
      p.lat>=0?"Konum Kuzey Yarımküre'de.":"Konum Güney Yarımküre'de.",
      "Yaklaşık koordinat: "+Math.round(Math.abs(p.lat)/10)*10+"° "+(p.lat>=0?"K":"G")+" enlemi."
    ];
    $("hintBox").hidden=false;
    $("hintBox").textContent=hints[state.hints-1];
    $("hintCount").textContent=state.hints+"/3";
    state.time=Math.max(0,state.time-3); drawStats();
  });
  $("skipBtn").addEventListener("click",()=>finishRound("skip"));
  $("nextBtn").addEventListener("click",nextRound);
  $("exitGame").addEventListener("click",()=>{
    clearInterval(state.timer);$("gamePanel").hidden=true;$("setupPanel").hidden=false;
    $("cityGuess").value="";$("countryGuess").value="";
  });
  $("startGame").addEventListener("click",startGame);
  document.addEventListener("keydown",e=>{
    if(e.key==="Enter"&&state.answered&&$("gamePanel").hidden===false&&$("resultBox").hidden===false&&e.target.tagName!=="BUTTON")nextRound();
  });
  if(PLACES.length<1001) {
    $("startGame").disabled=true;
    $("startGame").textContent="Konum verisi yüklenemedi";
  }
  $("startGame").title=PLACES.length.toLocaleString("tr-TR")+" farklı konum hazır";
})();