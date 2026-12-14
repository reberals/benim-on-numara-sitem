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

  let guessMap = null;
  let guessMarker = null;
  let actualMarker = null;
  let resultLine = null;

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
    const frame = $("streetFrame");
    if (!frame) return;
    frame.innerHTML = "";
    $("sceneType").textContent = "STREET VIEW";
    $("sceneCaption").textContent = "Sokak işaretleri, dil, trafik yönü, arazi ve mimari ipuçlarını kullan.";

    const iframe = document.createElement("iframe");
    iframe.title = "Gizli konumun Street View görünümü";
    iframe.loading = "eager";
    iframe.allow = "fullscreen";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.src =
      "https://www.google.com/maps?" +
      "q=&layer=c&cbll=" + encodeURIComponent(place.lat + "," + place.lng) +
      "&cbp=12,20,0,0,0&output=svembed";
    frame.appendChild(iframe);

    const external =
      "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
      encodeURIComponent(place.lat + "," + place.lng);
    $("streetViewLink").href = external;
    $("streetViewLink").textContent = "Tam ekranda aç ↗";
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
    const markerOverlay = document.getElementById("guess-marker-overlay");
    if (markerOverlay) markerOverlay.hidden = true;
    const actualOverlay = document.getElementById("actual-marker-overlay");
    if (actualOverlay) actualOverlay.hidden = true;
    if (guessMarker && guessMap) guessMap.removeLayer(guessMarker);
    if (actualMarker && guessMap) guessMap.removeLayer(actualMarker);
    if (resultLine && guessMap) guessMap.removeLayer(resultLine);
    guessMarker = null;
    actualMarker = null;
    resultLine = null;
    if (guessMap) {
      guessMap.setView([20, 0], 2);
      if (guessMap.dragging) guessMap.dragging.enable();
      if (guessMap.scrollWheelZoom) guessMap.scrollWheelZoom.enable();
      guessMap.getContainer().classList.remove("is-locked");
    }
    $("guessCoords").textContent = "Henüz harita seçilmedi";
    $("submitGuess").disabled = true;
  }

  function showGuessMarkerDom(point) {
    let marker = document.getElementById("guess-marker-overlay");
    if (!marker) {
      marker = document.createElement("div");
      marker.id = "guess-marker-overlay";
      marker.className = "guess-marker-overlay";
      marker.setAttribute("aria-hidden", "true");
      const container = $("guessMap");
      container.appendChild(marker);
    }
    marker.hidden = false;
    marker.style.left = point.x + "px";
    marker.style.top = point.y + "px";
  }

  function initGuessMap() {
    const container = $("guessMap");
    if (!container || typeof window.L === "undefined") return;
    guessMap = window.L.map(container, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      zoomControl: true,
      worldCopyJump: true,
      preferCanvas: true,
      zoomAnimation: true
    });
    container.style.background =
      "linear-gradient(135deg,#b8d3cf 0%,#b8d3cf 18%,#d7cfad 18%,#d7cfad 100%)";

    const satellite = window.L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles © Esri",
        maxZoom: 18,
        crossOrigin: true,
        tileSize: 256,
        updateWhenIdle: false,
        keepBuffer: 4
      }
    );
    satellite.addTo(guessMap);

    let fallbackAdded = false;
    satellite.on("tileerror", function () {
      if (fallbackAdded) return;
      fallbackAdded = true;
      window.L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          subdomains: "abc",
          attribution: "© OpenStreetMap",
          maxZoom: 19,
          keepBuffer: 4
        }
      ).addTo(guessMap);
    });

    guessMap.on("click", (event) => {
      if (state.answered) return;
      state.guess = { lat: event.latlng.lat, lng: event.latlng.lng };
      showGuessMarkerDom(event.containerPoint);
      if (guessMarker) guessMap.removeLayer(guessMarker);
      guessMarker = window.L.marker(event.latlng, {
        icon: window.L.divIcon({
          className: "guess-marker-div",
          html: '<span class="guess-marker-dot"></span>',
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        }),
        keyboard: true,
        zIndexOffset: 1000
      }).addTo(guessMap);
      $("guessCoords").textContent =
        Math.abs(event.latlng.lat).toFixed(1) + "° " + (event.latlng.lat >= 0 ? "K" : "G") +
        " · " + Math.abs(event.latlng.lng).toFixed(1) + "° " + (event.latlng.lng >= 0 ? "D" : "B");
      $("submitGuess").disabled = false;
    });

    guessMap.on("moveend zoomend", function () {
      if (state.guess) {
        const guessOverlay = document.getElementById("guess-marker-overlay");
        if (guessOverlay) {
          const point = guessMap.latLngToContainerPoint([state.guess.lat, state.guess.lng]);
          guessOverlay.style.left = point.x + "px";
          guessOverlay.style.top = point.y + "px";
        }
      }
      if (state.answered && state.target) {
        const actualOverlay = document.getElementById("actual-marker-overlay");
        if (actualOverlay) {
          const point = guessMap.latLngToContainerPoint([state.target.lat, state.target.lng]);
          actualOverlay.style.left = point.x + "px";
          actualOverlay.style.top = point.y + "px";
        }
      }
    });

    container.addEventListener("pointerdown", function (event) {
      if (state.answered || !guessMap) return;
      const rect = container.getBoundingRect
        ? container.getBoundingRect()
        : container.getBoundingClientRect();
      const point = window.L.point(event.clientX - rect.left, event.clientY - rect.top);
      const latlng = guessMap.containerPointToLatLng(point);
      state.guess = { lat: latlng.lat, lng: latlng.lng };
      showGuessMarkerDom(point);
      $("guessCoords").textContent =
        Math.abs(latlng.lat).toFixed(1) + "° " + (latlng.lat >= 0 ? "K" : "G") +
        " · " + Math.abs(latlng.lng).toFixed(1) + "° " + (latlng.lng >= 0 ? "D" : "B");
      $("submitGuess").disabled = false;
    });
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

  function setActualMarker(lat, lng) {
    if (!guessMap || typeof window.L === "undefined") return;
    actualMarker = window.L.marker([lat, lng], {
      icon: window.L.divIcon({
        className: "actual-marker-div",
        html: '<span class="actual-marker-dot"></span>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      }),
      zIndexOffset: 1100
    }).addTo(guessMap);
    let overlay = document.getElementById("actual-marker-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "actual-marker-overlay";
      overlay.className = "actual-marker-overlay";
      overlay.setAttribute("aria-hidden", "true");
      $("guessMap").appendChild(overlay);
    }
    const point = guessMap.latLngToContainerPoint([lat, lng]);
    overlay.hidden = false;
    overlay.style.left = point.x + "px";
    overlay.style.top = point.y + "px";
  }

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

      setActualMarker(state.target.lat, state.target.lng);
      if (guessMap && typeof window.L !== "undefined") {
        resultLine = window.L.polyline(
          [[state.guess.lat, state.guess.lng], [state.target.lat, state.target.lng]],
          { color: "#1f2b2d", weight: 3, dashArray: "8 7", opacity: 0.9 }
        ).addTo(guessMap);
        guessMap.fitBounds(resultLine.getBounds(), { padding: [25, 25], maxZoom: 6 });
        if (guessMap.dragging) guessMap.dragging.disable();
        if (guessMap.scrollWheelZoom) guessMap.scrollWheelZoom.disable();
        guessMap.getContainer().classList.add("is-locked");
      }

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
    if (!guessMap) initGuessMap();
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
