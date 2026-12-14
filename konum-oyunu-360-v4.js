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

  const STREET_VIEW_PLACES = [
    ["Istanbul","TR",41.0082,28.9784,1,"c"],
    ["London","GB",51.5072,-0.1276,1,"c"],
    ["Paris","FR",48.8566,2.3522,1,"c"],
    ["Rome","IT",41.9028,12.4964,1,"c"],
    ["Madrid","ES",40.4168,-3.7038,1,"c"],
    ["Barcelona","ES",41.3851,2.1734,1,"c"],
    ["Lisbon","PT",38.7223,-9.1393,1,"c"],
    ["Amsterdam","NL",52.3676,4.9041,1,"c"],
    ["Brussels","BE",50.8503,4.3517,1,"c"],
    ["Berlin","DE",52.52,13.405,1,"c"],
    ["Munich","DE",48.1351,11.582,1,"c"],
    ["Vienna","AT",48.2082,16.3738,1,"c"],
    ["Zurich","CH",47.3769,8.5417,1,"c"],
    ["Prague","CZ",50.0755,14.4378,1,"c"],
    ["Warsaw","PL",52.2297,21.0122,1,"c"],
    ["Budapest","HU",47.4979,19.0402,1,"c"],
    ["Athens","GR",37.9838,23.7275,1,"c"],
    ["Helsinki","FI",60.1699,24.9384,1,"c"],
    ["Stockholm","SE",59.3293,18.0686,1,"c"],
    ["Copenhagen","DK",55.6761,12.5683,1,"c"],
    ["Oslo","NO",59.9139,10.7522,1,"c"],
    ["Reykjavik","IS",64.1466,-21.9426,1,"c"],
    ["Dublin","IE",53.3498,-6.2603,1,"c"],
    ["Edinburgh","GB",55.9533,-3.1883,0,"c"],
    ["Venice","IT",45.4408,12.3155,0,"c"],
    ["Dubrovnik","HR",42.6507,18.0944,0,"c"],
    ["Santorini","GR",36.3932,25.4615,0,"c"],
    ["Milan","IT",45.4642,9.1900,1,"c"],
    ["Naples","IT",40.8518,14.2681,1,"c"],
    ["Florence","IT",43.7696,11.2558,0,"c"],
    ["Tokyo","JP",35.6762,139.6503,1,"c"],
    ["Kyoto","JP",35.0116,135.7681,0,"c"],
    ["Osaka","JP",34.6937,135.5023,1,"c"],
    ["Seoul","KR",37.5665,126.978,1,"c"],
    ["Busan","KR",35.1796,129.0756,1,"c"],
    ["Beijing","CN",39.9042,116.4074,1,"c"],
    ["Shanghai","CN",31.2304,121.4737,1,"c"],
    ["Hong Kong","HK",22.3193,114.1694,1,"c"],
    ["Taipei","TW",25.033,121.5654,1,"c"],
    ["Bangkok","TH",13.7563,100.5018,1,"c"],
    ["Singapore","SG",1.3521,103.8198,1,"c"],
    ["Kuala Lumpur","MY",3.139,101.6869,1,"c"],
    ["Jakarta","ID",-6.2088,106.8456,1,"c"],
    ["Manila","PH",14.5995,120.9842,1,"c"],
    ["Ho Chi Minh City","VN",10.8231,106.6297,1,"c"],
    ["Hanoi","VN",21.0278,105.8342,1,"c"],
    ["Mumbai","IN",19.076,72.8777,1,"c"],
    ["New Delhi","IN",28.6139,77.209,1,"c"],
    ["Bangalore","IN",12.9716,77.5946,1,"c"],
    ["Dubai","AE",25.2048,55.2708,1,"c"],
    ["Abu Dhabi","AE",24.4539,54.3773,1,"c"],
    ["Doha","QA",25.2854,51.531,1,"c"],
    ["Tel Aviv","IL",32.0853,34.7818,1,"c"],
    ["Jerusalem","IL",31.7683,35.2137,1,"c"],
    ["Amman","JO",31.9539,35.9106,1,"c"],
    ["Cairo","EG",30.0444,31.2357,1,"c"],
    ["Rabat","MA",34.0209,-6.8416,1,"c"],
    ["Casablanca","MA",33.5731,-7.5898,1,"c"],
    ["Marrakech","MA",31.6295,-7.9811,0,"c"],
    ["Cape Town","ZA",-33.9249,18.4241,1,"c"],
    ["Johannesburg","ZA",-26.2041,28.0473,1,"c"],
    ["Nairobi","KE",-1.2921,36.8219,1,"c"],
    ["Accra","GH",5.6037,-0.187,1,"c"],
    ["New York","US",40.7128,-74.006,1,"c"],
    ["Los Angeles","US",34.0522,-118.2437,1,"c"],
    ["San Francisco","US",37.7749,-122.4194,1,"c"],
    ["Chicago","US",41.8781,-87.6298,1,"c"],
    ["Miami","US",25.7617,-80.1918,1,"c"],
    ["Seattle","US",47.6062,-122.3321,1,"c"],
    ["Boston","US",42.3601,-71.0589,1,"c"],
    ["Washington DC","US",38.9072,-77.0369,1,"c"],
    ["Las Vegas","US",36.1699,-115.1398,1,"c"],
    ["Toronto","CA",43.6532,-79.3832,1,"c"],
    ["Vancouver","CA",49.2827,-123.1207,1,"c"],
    ["Montreal","CA",45.5019,-73.5674,1,"c"],
    ["Mexico City","MX",19.4326,-99.1332,1,"c"],
    ["Havana","CU",23.1136,-82.3666,1,"c"],
    ["Miami Beach","US",25.7907,-80.1300,0,"c"],
    ["Guatemala City","GT",14.6349,-90.5069,1,"c"],
    ["San Salvador","SV",13.6929,-89.2182,1,"c"],
    ["Panama City","PA",8.9824,-79.5199,1,"c"],
    ["Bogota","CO",4.711,-74.0721,1,"c"],
    ["Medellin","CO",6.2476,-75.5658,1,"c"],
    ["Quito","EC",-0.1807,-78.4678,1,"c"],
    ["Lima","PE",-12.0464,-77.0428,1,"c"],
    ["Cusco","PE",-13.5319,-71.9675,1,"c"],
    ["Santiago","CL",-33.4489,-70.6693,1,"c"],
    ["Buenos Aires","AR",-34.6037,-58.3816,1,"c"],
    ["Montevideo","UY",-34.9011,-56.1645,1,"c"],
    ["Sao Paulo","BR",-23.5505,-46.6333,1,"c"],
    ["Rio de Janeiro","BR",-22.9068,-43.1729,1,"c"],
    ["Brasilia","BR",-15.7975,-47.8919,1,"c"],
    ["Sydney","AU",-33.8688,151.2093,1,"c"],
    ["Melbourne","AU",-37.8136,144.9631,1,"c"],
    ["Brisbane","AU",-27.4698,153.0251,1,"c"],
    ["Auckland","NZ",-36.8485,174.7633,1,"c"],
    ["Honolulu","US",21.3099,-157.8581,1,"c"],
    ["Anchorage","US",61.2181,-149.9003,1,"c"]
  ].map(row => ({
    name: row[0], iso: row[1], lat: row[2], lng: row[3],
    capital: row[4] === 1, kind: row[5], img: ""
  }));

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
    const pool = STREET_VIEW_PLACES;
    if (roundNumber === 1) return pool.filter((p) => p.capital).slice(0, 35);
    if (roundNumber === 2) return pool.filter((p) => p.capital).slice(35, 70);
    if (roundNumber === 3) return pool.filter((p) => p.capital).slice(0, 75);
    if (roundNumber === 4) return pool.filter((p) => !p.capital);
    return pool;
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
    $("sceneCaption").textContent = "Use signs, road direction, language, architecture and landscape clues.";

    const iframe = document.createElement("iframe");
    iframe.title = "Hidden location Street View panorama";
    iframe.loading = "eager";
    iframe.allow = "fullscreen";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.src =
      "https://www.google.com/maps/embed?pb=" +
      "!1m14!1m12!1m3!1d5000!2d" + encodeURIComponent(place.lng) +
      "!3d" + encodeURIComponent(place.lat) +
      "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" +
      "!6m12!1e1!2m2!1e2!2e4!3m3!1e3!1e4!2e5";
    frame.appendChild(iframe);

    const external =
      "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
      encodeURIComponent(place.lat + "," + place.lng);
    $("streetViewLink").href = external;
    $("streetViewLink").textContent = "Open full screen ↗";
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
    $("guessCoords").textContent = "No location selected";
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
          Math.abs(event.latlng.lat).toFixed(1) + "° " + (event.latlng.lat >= 0 ? "N" : "S") +
          " · " + Math.abs(event.latlng.lng).toFixed(1) + "° " + (event.latlng.lng >= 0 ? "E" : "W");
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
        Math.abs(latlng.lat).toFixed(1) + "° " + (latlng.lat >= 0 ? "N" : "S") +
        " · " + Math.abs(latlng.lng).toFixed(1) + "° " + (latlng.lng >= 0 ? "E" : "W");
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
    $("sceneType").textContent = "ROUND " + state.round + " — " +
      ["Easy", "Medium", "World", "Hard", "Expert"][state.round - 1];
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
      ? "Continent: " + ((COUNTRIES[state.target.iso] || ["", "", "World"])[2])
      : current === 1
        ? (state.target.lat >= 0 ? "The location is in the Northern Hemisphere." : "The location is in the Southern Hemisphere.")
        : "Approximate latitude: " + Math.round(Math.abs(state.target.lat) / 10) * 10 + "°";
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
      $("resultTitle").textContent = "No guess submitted";
      $("resultText").innerHTML =
        "Correct location: <strong>" + state.target.name + "</strong> — " +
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
      $("resultTitle").textContent = distance < 50 ? "Incredibly close! 🎯" :
        distance < 500 ? "Excellent guess!" : distance < 2000 ? "Good guess" : "Far from the location";
      $("resultText").innerHTML =
        "<strong>" + state.target.name + "</strong> — " + country + "<br>" +
        distance.toLocaleString("en-US", { maximumFractionDigits: 0 }) + " km away · +" +
        points.toLocaleString("en-US") + " points";
      $("resultBox").className = "result-box";
    }

    drawStats();
    $("resultBox").hidden = false;
    $("guessForm").hidden = true;
    $("nextBtn").textContent =
      state.round >= state.limit ? "View final results →" : "Next round →";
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
      "Average across 5 rounds: <strong>" + average.toLocaleString("en-US") +
      "</strong> points · Best score: <strong>" + state.best.toLocaleString("en-US") + "</strong>";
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
