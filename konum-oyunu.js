(function () {
  "use strict";

  const RAW = window.GEO_GAME_LOCATIONS || [];
  const COUNTRIES = window.GEO_GAME_COUNTRIES || {};
  const $ = (id) => document.getElementById(id);

  const places = RAW.map((row) => ({
    name: row[0],
    iso: row[1],
    lat: Number(row[2]),
    lng: Number(row[3]),
    capital: row[4] === 1,
    kind: row[5],
    img: row[6] || ""
  })).filter((p) => p.name && Number.isFinite(p.lat) && Number.isFinite(p.lng));

  const state = {
    round: 0,
    limit: 5,
    score: 0,
    roundScores: [],
    target: null,
    guess: null,
    answered: false,
    time: 45,
    timer: null,
    best: 0
  };

  try { state.best = Number(localStorage.getItem("wmbp-geo-guess-best") || 0); } catch (_) {}
  $("bestScore").textContent = state.best.toLocaleString("tr-TR");

  function haversine(lat1, lng1, lat2, lng2) {
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLng = (lng2 - lng1) * rad;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function toMapPoint(lat, lng) {
    return {
      x: (lng + 180) / 360 * 1000,
      y: (90 - lat) / 180 * 500
    };
  }

  function roundPool(roundNumber) {
    if (roundNumber === 1) return places.filter((p) => p.capital);
    if (roundNumber === 2) return places.filter((p) => p.capital || p.kind === "l");
    if (roundNumber === 3) return places;
    if (roundNumber === 4) return places.filter((p) => p.kind === "c" && !p.capital);
    return places.filter((p) => !p.capital);
  }

  function choosePlace() {
    let pool = roundPool(state.round);
    if (!pool.length) pool = places;
    if (pool.length > 1) pool = pool.filter((p) => p !== state.target);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function startClock() {
    clearInterval(state.timer);
    state.time = 45;
    drawStats();
    state.timer = setInterval(() => {
      if (state.answered) return;
      state.time = Math.max(0, state.time - 1);
      drawStats();
      if (state.time === 0) finishRound();
    }, 1000);
  }

  function showPlace(place) {
    const frame = $("sceneFrame");
    frame.innerHTML = "";
    $("sceneType").textContent = place.img ? "DESTİNASYON FOTOĞRAFI" : "UYDU GÖRÜNÜMÜ";
    $("sceneCaption").textContent = place.img
      ? "Fotoğrafı incele ve dünyada tahmin ettiğin noktayı haritaya işaretle."
      : "Haritadaki arazi, kıyı ve yol şekillerinden konumu tahmin etmeye çalış.";

    if (place.img) {
      const img = document.createElement("img");
      img.src = place.img;
      img.alt = "Gizli konum fotoğrafı";
      img.loading = "lazy";
      img.onerror = () => addSatellite(place, frame);
      frame.appendChild(img);
    } else {
      addSatellite(place, frame);
    }
  }

  function addSatellite(place, frame) {
    const iframe = document.createElement("iframe");
    iframe.title = "Gizli konumun uydu görünümü";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    iframe.src =
      "https://maps.google.com/maps?q=" + encodeURIComponent(place.lat + "," + place.lng) +
      "&ll=" + encodeURIComponent(place.lat + "," + place.lng) +
      "&z=11&t=k&output=embed";
    frame.innerHTML = "";
    frame.appendChild(iframe);
  }

  function resetMap() {
    state.guess = null;
    $("guessMarker").setAttribute("hidden", "");
    $("actualMarker").setAttribute("hidden", "");
    $("resultLine").setAttribute("hidden", "");
    $("guessMap").classList.remove("is-locked");
    $("guessCoords").textContent = "Henüz harita seçilmedi";
    $("submitGuess").disabled = true;
  }

  function nextRound() {
    clearInterval(state.timer);
    state.round++;
    if (state.round > state.limit) {
      endGame();
      return;
    }
    state.target = choosePlace();
    state.answered = false;
    $("resultBox").hidden = true;
    $("guessForm").hidden = false;
    $("submitGuess").disabled = true;
    $("roundValue").textContent = state.round + " / " + state.limit;
    $("hintCount").textContent = "0/3";
    $("hintBox").hidden = true;
    $("hintBox").textContent = "";
    $("sceneType").textContent = "TUR " + state.round + " — " +
      ["Kolay", "Orta", "Dünya", "Zor", "Uzman"][state.round - 1];
    resetMap();
    showPlace(state.target);
    startClock();
  }

  function drawStats() {
    $("scoreValue").textContent = state.score.toLocaleString("tr-TR");
    $("streakValue").textContent = state.roundScores.length + " / " + state.limit;
    $("timerValue").textContent = state.time + " sn";
    $("timerBar").style.width = (state.time / 45 * 100) + "%";
    document.querySelector(".timer-stat").classList.toggle("low", state.time <= 10);
  }

  function setMarker(id, lat, lng) {
    const point = toMapPoint(lat, lng);
    const marker = $(id);
    marker.removeAttribute("hidden");
    marker.setAttribute("transform", "translate(" + point.x + " " + point.y + ")");
  }

  $("guessMapSvg").addEventListener("pointerdown", (event) => {
    if (state.answered) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    const lng = px / rect.width * 360 - 180;
    const lat = 90 - py / rect.height * 180;
    state.guess = { lat, lng };
    setMarker("guessMarker", lat, lng);
    $("guessCoords").textContent =
      Math.abs(lat).toFixed(1) + "° " + (lat >= 0 ? "K" : "G") + " · " +
      Math.abs(lng).toFixed(1) + "° " + (lng >= 0 ? "D" : "B");
    $("submitGuess").disabled = false;
  });

  $("clearGuess").addEventListener("click", () => {
    if (!state.answered) resetMap();
  });
  $("skipBtn").addEventListener("click", () => {
    if (!state.answered) finishRound();
  });
  $("hintBtn").addEventListener("click", () => {
    if (state.answered || !state.target) return;
    const hintCount = $("hintCount");
    const current = Number(hintCount.textContent.split("/")[0] || 0);
    if (current >= 3) return;
    const hint = current === 0
      ? "Kıta: " + ((COUNTRIES[state.target.iso] || ["", "", "Dünya"])[2])
      : current === 1
        ? (state.target.lat >= 0 ? "Konum Kuzey Yarımküre'de." : "Konum Güney Yarımküre'de.")
        : "Yaklaşık enlem: " + Math.round(Math.abs(state.target.lat) / 10) * 10 + "°";
    $("hintBox").hidden = false;
    $("hintBox").textContent = hint;
    hintCount.textContent = (current + 1) + "/3";
    state.time = Math.max(0, state.time - 5);
    drawStats();
  });

  function finishRound() {
    if (state.answered) return;
    state.answered = true;
    clearInterval(state.timer);

    if (!state.guess) {
      state.roundScores.push(0);
      state.score += 0;
      $("resultTitle").textContent = "Tahmin yapılmadı";
      $("resultText").innerHTML =
        "Doğru konum: <strong>" + state.target.name + "</strong> — " +
        ((COUNTRIES[state.target.iso] || ["", state.target.iso])[0]);
      $("resultBox").className = "result-box wrong";
    } else {
      const distance = haversine(
        state.guess.lat, state.guess.lng,
        state.target.lat, state.target.lng
      );
      let points = Math.max(0, Math.round(5000 * Math.exp(-distance / 2200)));
      points = Math.round(points + Math.min(500, state.time * 8));
      points = Math.min(5500, points);
      state.score += points;
      state.roundScores.push(points);

      setMarker("actualMarker", state.target.lat, state.target.lng);
      const guessPoint = toMapPoint(state.guess.lat, state.guess.lng);
      const actualPoint = toMapPoint(state.target.lat, state.target.lng);
      const line = $("resultLine");
      line.removeAttribute("hidden");
      line.setAttribute("x1", guessPoint.x);
      line.setAttribute("y1", guessPoint.y);
      line.setAttribute("x2", actualPoint.x);
      line.setAttribute("y2", actualPoint.y);
      $("guessMap").classList.add("is-locked");

      const country = (COUNTRIES[state.target.iso] || ["", state.target.iso, ""])[0];
      $("resultTitle").textContent = distance < 50 ? "Çok yakın! 🎯" :
        distance < 500 ? "Harika tahmin!" : distance < 2000 ? "İyi tahmin" : "Uzak bir tahmin";
      $("resultText").innerHTML =
        "<strong>" + state.target.name + "</strong> — " + country + "<br>" +
        distance.toLocaleString("tr-TR", { maximumFractionDigits: 0 }) + " km uzaklık · +" +
        points.toLocaleString("tr-TR") + " puan";
      $("resultBox").className = "result-box";
    }

    drawStats();
    $("resultBox").hidden = false;
    $("guessForm").hidden = true;
    $("nextBtn").textContent =
      state.round >= state.limit ? "Sonuçları gör →" : "Sonraki tur →";
  }

  function endGame() {
    clearInterval(state.timer);
    const best = Math.max(state.best, state.score);
    if (best > state.best) {
      state.best = best;
      try { localStorage.setItem("wmbp-geo-guess-best", String(best)); } catch (_) {}
    }
    $("bestScore").textContent = state.best.toLocaleString("tr-TR");
    $("gamePanel").hidden = true;
    $("endPanel").hidden = false;
    $("finalScore").innerHTML = state.score.toLocaleString("tr-TR") + " <small>puan</small>";
    const average = Math.round(state.score / state.limit);
    $("finalCopy").innerHTML =
      "5 turda ortalama <strong>" + average.toLocaleString("tr-TR") +
      "</strong> puan · En iyi skorun: <strong>" + state.best.toLocaleString("tr-TR") + "</strong>";
  }

  function startGame() {
    clearInterval(state.timer);
    state.round = 0;
    state.score = 0;
    state.roundScores = [];
    $("endPanel").hidden = true;
    $("setupPanel").hidden = true;
    $("gamePanel").hidden = false;
    nextRound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("guessForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!state.answered && state.guess) finishRound();
  });
  $("nextBtn").addEventListener("click", nextRound);
  $("startGame").addEventListener("click", startGame);
  $("playAgain").addEventListener("click", startGame);
  $("exitGame").addEventListener("click", () => {
    clearInterval(state.timer);
    $("gamePanel").hidden = true;
    $("setupPanel").hidden = false;
    resetMap();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" &&
        state.answered &&
        !$("gamePanel").hidden &&
        !$("resultBox").hidden &&
        event.target.tagName !== "BUTTON") {
      nextRound();
    }
  });

  if (places.length < 100) {
    $("startGame").disabled = true;
    $("startGame").textContent = "Konum verileri yüklenemedi";
  }
})();
