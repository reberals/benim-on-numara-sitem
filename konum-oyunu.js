
(function () {
  "use strict";

  function loadScript(src, test) {
    if (test()) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Harici kütüphane yüklenemedi: " + src));
      document.head.appendChild(script);
    });
  }

  function showBootError(error) {
    const loading = document.getElementById("stage-loading");
    const message = document.getElementById("loading-text");
    if (loading) loading.hidden = false;
    if (message) message.textContent = "Oyun başlatılamadı. Harita kütüphanesi yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.";
    const map = document.getElementById("guess-map");
    if (map) map.textContent = "Harita yüklenemedi. Lütfen bağlantını kontrol edip sayfayı yenile.";
    console.error(error);
  }

  async function boot() {
    try {
      await loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", () => !!window.L);
      try {
        await loadScript("https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js", () => !!window.pannellum);
      } catch (error) {
        console.warn("Pannellum yüklenemedi; Street View yedeği kullanılacak.", error);
      }
      initGame();
    } catch (error) {
      showBootError(error);
    }
  }

  function initGame() {
        const TOTAL_ROUNDS = 5;
        const ROUND_SECONDS = 60;
        const BEST_KEY = "riber_live_street_best_v3";

        function readBestScore() {
          try {
            const value = Number(window.localStorage.getItem(BEST_KEY) || 0);
            return Number.isFinite(value) && value >= 0 ? value : 0;
          } catch (_) {
            return 0;
          }
        }

        function saveBestScore(value) {
          try { window.localStorage.setItem(BEST_KEY, String(value)); } catch (_) {}
        }

        // API anahtarsız çalışan açık sokak küresel panorama ağı (Panoramax / Mapillary açık uç noktaları + doğrulanmış 360° düğümler)
        const STREET_SEEDS = [
          {
            name: "İstanbul — Tarihî Yarımada, Türkiye",
            region: "Doğu Akdeniz — Türkçe tabelalar, tramvay hatları ve tarihî cepheler",
            lat: 41.0082,
            lng: 28.9784,
            panoramaxBbox: "28.9740,41.0050,28.9830,41.0120",
            fallbackNodes: []
          },
          {
            name: "Londra — Westminster, Birleşik Krallık",
            region: "Batı Avrupa — İngilizce tabelalar, kırmızı otobüsler ve sol trafik",
            lat: 51.5074,
            lng: -0.1278,
            panoramaxBbox: "-0.1320,51.5040,-0.1230,51.5110",
            fallbackNodes: []
          },
          {
            name: "Paris — Saint-Germain, Fransa",
            region: "Batı Avrupa — Fransızca tabelalar, taş binalar ve geniş bulvarlar",
            lat: 48.853,
            lng: 2.333,
            panoramaxBbox: "2.3290,48.8510,2.3370,48.8550",
            fallbackNodes: []
          },
          {
            name: "Lyon — Presqu'île, Fransa",
            region: "Batı Avrupa — Fransızca dükkân tabelaları, taş apartmanlar ve nehir kıyısı",
            lat: 45.764,
            lng: 4.8357,
            panoramaxBbox: "4.8320,45.7610,4.8390,45.7660",
            fallbackNodes: []
          },
          {
            name: "Barselona — Eixample, İspanya",
            region: "Güney Avrupa — Katalanca ve İspanyolca tabelalar, geniş caddeler",
            lat: 41.3851,
            lng: 2.1734,
            panoramaxBbox: "2.1690,41.3820,2.1780,41.3890",
            fallbackNodes: []
          },
          {
            name: "Roma — Tarihî Merkez, İtalya",
            region: "Güney Avrupa — İtalyanca tabelalar, meydanlar ve tarihî taş yapılar",
            lat: 41.9028,
            lng: 12.4964,
            panoramaxBbox: "12.4920,41.9000,12.5010,41.9060",
            fallbackNodes: []
          },
          {
            name: "Amsterdam — Kanal Bölgesi, Hollanda",
            region: "Kuzeybatı Avrupa — Kanallar, bisiklet yolları ve dar cepheli evler",
            lat: 52.3676,
            lng: 4.9041,
            panoramaxBbox: "4.9000,52.3650,4.9090,52.3710",
            fallbackNodes: []
          },
          {
            name: "Lizbon — Baixa, Portekiz",
            region: "Güneybatı Avrupa — Portekizce tabelalar, yokuşlar ve sarı tramvaylar",
            lat: 38.7223,
            lng: -9.1393,
            panoramaxBbox: "-9.1430,38.7200,-9.1350,38.7250",
            fallbackNodes: []
          },
          {
            name: "New York — Manhattan, ABD",
            region: "Kuzey Amerika — İngilizce tabelalar, gökdelenler ve sarı taksiler",
            lat: 40.7128,
            lng: -74.006,
            panoramaxBbox: "-74.0100,40.7100,-74.0020,40.7160",
            fallbackNodes: []
          },
          {
            name: "Tokyo — Shibuya, Japonya",
            region: "Doğu Asya — Japonca tabelalar, yoğun kavşaklar ve sol trafik",
            lat: 35.6762,
            lng: 139.6503,
            panoramaxBbox: "139.6460,35.6730,139.6550,35.6800",
            fallbackNodes: []
          },
          {
            name: "Seul — Jongno, Güney Kore",
            region: "Doğu Asya — Hangıl tabelaları, modern cepheler ve dağ silueti",
            lat: 37.5665,
            lng: 126.978,
            panoramaxBbox: "126.9740,37.5630,126.9830,37.5700",
            fallbackNodes: []
          },
          {
            name: "Bangkok — Rattanakosin, Tayland",
            region: "Güneydoğu Asya — Tay alfabesi, tapınak detayları ve tropik bitki örtüsü",
            lat: 13.7563,
            lng: 100.5018,
            panoramaxBbox: "100.4980,13.7530,100.5060,13.7600",
            fallbackNodes: []
          },
          {
            name: "Cape Town — City Bowl, Güney Afrika",
            region: "Güney Afrika — İngilizce ve Afrikaanca tabelalar, Masa Dağı manzarası",
            lat: -33.9249,
            lng: 18.4241,
            panoramaxBbox: "18.4200,-33.9280,18.4290,-33.9220",
            fallbackNodes: []
          },
          {
            name: "Sydney — Circular Quay, Avustralya",
            region: "Okyanusya — İngilizce tabelalar, liman yapıları ve sol trafik",
            lat: -33.8688,
            lng: 151.2093,
            panoramaxBbox: "151.2050,-33.8720,151.2140,-33.8660",
            fallbackNodes: []
          },
          {
            name: "Dubai — Downtown, Birleşik Arap Emirlikleri",
            region: "Orta Doğu — Arapça ve İngilizce tabelalar, modern yüksek yapılar",
            lat: 25.2048,
            lng: 55.2708,
            panoramaxBbox: "55.2670,25.2020,55.2750,25.2080",
            fallbackNodes: []
          },
          {
            name: "Buenos Aires — Microcentro, Arjantin",
            region: "Güney Amerika — İspanyolca tabelalar, Avrupa etkili mimari",
            lat: -34.6037,
            lng: -58.3816,
            panoramaxBbox: "-58.3860,-34.6070,-58.3770,-34.6000",
            fallbackNodes: []
          }
        ];

        let deck = [];
        let roundIndex = 0;
        let streetGraph = []; // O turdaki gerçek sokak koordinatları ve 360° bağlantılı noktalar
        let currentNodeIdx = 0;
        let spawnNodeIdx = 0;
        let totalWalkedMeters = 0;

        let totalScore = 0;
        let streak = 0;
        let hitsCount = 0;
        let bestScore = readBestScore();
        let timeLeft = ROUND_SECONDS;
        let timerHandle = null;
        let hintUsed = false;
        let submitted = false;
        let picked = null;
        let roundHistory = [];

        let viewer = null;
        let panoramaRenderToken = 0;
        let compassInterval = null;
        let map = null;
        let guessPin = null;
        let targetPin = null;
        let distanceLine = null;

        const dom = {
          round: document.getElementById("hud-round"),
          score: document.getElementById("hud-score"),
          streak: document.getElementById("hud-streak"),
          best: document.getElementById("hud-best"),
          timer: document.getElementById("hud-timer"),
          timerFill: document.getElementById("timer-fill"),
          streamStatus: document.getElementById("stream-status"),
          loading: document.getElementById("stage-loading"),
          loadingText: document.getElementById("loading-text"),
          compassHud: document.getElementById("compass-hud"),
          stepBackBtn: document.getElementById("step-back-btn"),
          stepForwardBtn: document.getElementById("step-forward-btn"),
          walkHelp: document.getElementById("walk-help"),
          imageAttribution: document.getElementById("image-attribution"),
          stepBadge: document.getElementById("step-badge"),
          distanceWalked: document.getElementById("distance-walked"),
          resetSpawnBtn: document.getElementById("reset-spawn-btn"),
          hintBtn: document.getElementById("hint-btn"),
          hintBanner: document.getElementById("hint-banner"),
          pickedCoords: document.getElementById("picked-coords"),
          clearBtn: document.getElementById("clear-btn"),
          submitBtn: document.getElementById("submit-btn"),
          nextBtn: document.getElementById("next-btn"),
          resultBox: document.getElementById("round-result"),
          modal: document.getElementById("summary-modal"),
          finalScore: document.getElementById("final-score"),
          finalHits: document.getElementById("final-hits"),
          finalBest: document.getElementById("final-best"),
          historyList: document.getElementById("history-list"),
          restartBtn: document.getElementById("restart-btn")
        };

        function haversineKm(lat1, lng1, lat2, lng2) {
          const R = 6371;
          const rad = (deg) => (deg * Math.PI) / 180;
          const dLat = rad(lat2 - lat1);
          const dLng = rad(lng2 - lng1);
          const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
          return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        }

        function bearingDeg(lat1, lng1, lat2, lng2) {
          const rad = (d) => (d * Math.PI) / 180;
          const deg = (r) => (r * 180) / Math.PI;
          const y = Math.sin(rad(lng2 - lng1)) * Math.cos(rad(lat2));
          const x =
            Math.cos(rad(lat1)) * Math.sin(rad(lat2)) -
            Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(rad(lng2 - lng1));
          return (deg(Math.atan2(y, x)) + 360) % 360;
        }

        function cardinalLabel(deg) {
          const dirs = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
          const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
          return dirs[idx];
        }

        // Açık Panoramax (OpenStreetMap 360° Sokak Görünümü) API'sinden gerçek sıralı 360° sokak karelerini çeker
        function featureCoordinates(feature) {
          const properties = feature.properties || {};
          const geometry = feature.geometry || {};
          const coordinates = geometry.coordinates;

          if (geometry.type === "Point" && Array.isArray(coordinates)) {
            return { lng: Number(coordinates[0]), lat: Number(coordinates[1]) };
          }

          const lon = Number(properties["geovisio:longitude"] ?? properties.longitude);
          const lat = Number(properties["geovisio:latitude"] ?? properties.latitude);
          if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lng: lon };

          if (Array.isArray(feature.bbox) && feature.bbox.length >= 4) {
            return {
              lng: (Number(feature.bbox[0]) + Number(feature.bbox[2])) / 2,
              lat: (Number(feature.bbox[1]) + Number(feature.bbox[3])) / 2
            };
          }

          // Some Panoramax items expose a polygon footprint rather than a point.
          let ring = null;
          if (geometry.type === "Polygon") ring = coordinates && coordinates[0];
          if (geometry.type === "MultiPolygon") ring = coordinates && coordinates[0] && coordinates[0][0];
          if (Array.isArray(ring) && ring.length) {
            const valid = ring.filter((pair) => Array.isArray(pair) && Number.isFinite(Number(pair[0])) && Number.isFinite(Number(pair[1])));
            if (valid.length) {
              return {
                lng: valid.reduce((sum, pair) => sum + Number(pair[0]), 0) / valid.length,
                lat: valid.reduce((sum, pair) => sum + Number(pair[1]), 0) / valid.length
              };
            }
          }
          return null;
        }

        function isPanoramaFeature(feature) {
          const p = feature.properties || {};
          const fov = Number(
            p["view:field_of_view"] ??
            p.field_of_view ??
            p["pers:interior_orientation"]?.field_of_view ??
            p["geovisio:field_of_view"]
          );
          const projection = String(
            p["exif:ProjectionType"] ??
            p["geovisio:projection"] ??
            p.projection ??
            p.type ??
            ""
          ).toLowerCase();

          return fov >= 350 ||
            projection.includes("equirectangular") ||
            projection.includes("spherical") ||
            (!Number.isFinite(fov) && !!assetUrl(feature));
        }

        function safeHttpUrl(value, base = "https://api.panoramax.xyz") {
          if (!value || typeof value !== "string") return "";
          try {
            const parsed = new URL(value, base);
            return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
          } catch (_) {
            return "";
          }
        }

        function assetUrl(feature) {
          const assets = feature.assets || {};
          const hd = assets.hd;
          const sd = assets.sd;
          const href = (asset) => typeof asset === "string" ? asset : asset && asset.href;
          const candidate = href(hd) || href(sd);
          return safeHttpUrl(candidate) ||
            (feature.id ? `https://api.panoramax.xyz/api/pictures/${encodeURIComponent(feature.id)}/hd.jpg` : "");
        }

        async function fetchLiveStreetSequence(seed) {
          const params = new URLSearchParams({
            bbox: seed.panoramaxBbox,
            limit: "100",
            filter: "field_of_view=360"
          });
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 12000);

          let geojson;
          try {
            const response = await fetch(`https://api.panoramax.xyz/api/search?${params.toString()}`, {
              method: "GET",
              mode: "cors",
              credentials: "omit",
              headers: { Accept: "application/geo+json, application/json" },
              signal: controller.signal
            });
            if (!response.ok) throw new Error(`Panoramax yanıtı: ${response.status}`);
            geojson = await response.json();
          } finally {
            clearTimeout(timeoutId);
          }
          const features = Array.isArray(geojson.features) ? geojson.features : [];

          const usable = features.filter((feature) => {
            const point = featureCoordinates(feature);
            return point &&
              Number.isFinite(point.lat) &&
              Number.isFinite(point.lng) &&
              Math.abs(point.lat) <= 90 &&
              Math.abs(point.lng) <= 180 &&
              !!assetUrl(feature) &&
              isPanoramaFeature(feature);
          });

          if (!usable.length) throw new Error("Bu bölgede doğrulanmış 360° panorama bulunamadı");

          const groups = new Map();
          for (const feature of usable) {
            const collectionLink = (feature.links || []).find((link) => link.rel === "collection");
            const key = feature.collection || feature.properties?.["geovisio:sequence_id"] ||
              collectionLink?.href || "unsequenced";
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(feature);
          }

          const sequences = [...groups.values()];
          for (const sequence of sequences) {
            sequence.sort((a, b) => {
              const rankA = Number(a.properties?.["geovisio:rank_in_collection"]);
              const rankB = Number(b.properties?.["geovisio:rank_in_collection"]);
              if (Number.isFinite(rankA) && Number.isFinite(rankB) && rankA !== rankB) return rankA - rankB;
              const dateA = Date.parse(a.properties?.datetime || a.properties?.datetimetz || "") || 0;
              const dateB = Date.parse(b.properties?.datetime || b.properties?.datetimetz || "") || 0;
              return dateA - dateB;
            });
          }

          // Prefer a sequence with several connected panoramas and close to the requested area.
          sequences.sort((a, b) => {
            const nearest = (sequence) => Math.min(...sequence.map((feature) => {
              const point = featureCoordinates(feature);
              return haversineKm(seed.lat, seed.lng, point.lat, point.lng);
            }));
            const distanceA = nearest(a);
            const distanceB = nearest(b);
            return (distanceA - distanceB) || (b.length - a.length);
          });

          const bestSequence = sequences[0] || [];
          const nodes = bestSequence.slice(0, 24).map((feature, index) => {
            const point = featureCoordinates(feature);
            const properties = feature.properties || {};
            const heading = Number(
              properties["view:azimuth"] ??
              properties["geovisio:heading"] ??
              properties.heading ??
              0
            );
            return {
              id: feature.id || `node-${index}`,
              lat: point.lat,
              lng: point.lng,
              heading: Number.isFinite(heading) ? heading : 0,
              url: assetUrl(feature),
              producer: typeof properties["geovisio:producer"] === "string" ? properties["geovisio:producer"] : "",
              sourceUrl: feature.id ? `https://explore.panoramax.fr/?pic=${encodeURIComponent(feature.id)}` : "https://explore.panoramax.fr/",
              licenseUrl: safeHttpUrl((feature.links || []).find((link) => link.rel === "license")?.href)
            };
          }).filter((node) => node.url);

          if (!nodes.length) throw new Error("Gösterilebilir panorama bulunamadı");
          return nodes;
        }

        function createArrowHotspot(hotSpotDiv, args) {
          hotSpotDiv.classList.add("street-arrow-hotspot");
          hotSpotDiv.title = args.label;
          hotSpotDiv.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>`;
        }

        function updateImageAttribution(node, fallback = false) {
          if (!dom.imageAttribution) return;
          dom.imageAttribution.replaceChildren();

          const link = document.createElement("a");
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.href = node?.sourceUrl || "https://explore.panoramax.fr/";
          link.textContent = fallback
            ? "Google Maps / Street View görüntüsü"
            : node?.producer
              ? `© Panoramax / ${node.producer} · kaynak ve lisans`
              : "Panoramax · görüntü kaynağı ve lisans";
          dom.imageAttribution.append(link);

          if (!fallback && node?.licenseUrl) {
            dom.imageAttribution.append(document.createTextNode(" · "));
            const license = document.createElement("a");
            license.href = node.licenseUrl;
            license.target = "_blank";
            license.rel = "noopener noreferrer";
            license.textContent = "lisans";
            dom.imageAttribution.append(license);
          }
        }

        function walkToNode(targetIdx, preserveYaw = true) {
          if (targetIdx < 0 || targetIdx >= streetGraph.length) return;
          if (!streetGraph[targetIdx]?.url) {
            showStreetViewFallback(deck[roundIndex]);
            return;
          }

          const prevNode = streetGraph[currentNodeIdx];
          const nextNode = streetGraph[targetIdx];

          if (prevNode && nextNode && targetIdx !== currentNodeIdx) {
            const stepMeters = Math.round(haversineKm(prevNode.lat, prevNode.lng, nextNode.lat, nextNode.lng) * 1000);
            if (stepMeters > 0 && stepMeters < 500) {
              totalWalkedMeters += stepMeters;
            } else {
              totalWalkedMeters += 12;
            }
          }

          const currentYaw = preserveYaw && viewer ? viewer.getYaw() : 0;
          currentNodeIdx = targetIdx;

          dom.stepBadge.textContent = `Sokak Noktası ${currentNodeIdx + 1} / ${streetGraph.length}`;
          updateImageAttribution(nextNode, false);
          dom.distanceWalked.textContent = `Yürünen mesafe: ${totalWalkedMeters} m`;
          dom.stepBackBtn.disabled = currentNodeIdx <= 0;
          dom.stepForwardBtn.disabled = currentNodeIdx >= streetGraph.length - 1;

          dom.loading.hidden = false;
          dom.loadingText.textContent = "Adım atılıyor, sokak görünümü güncelleniyor...";

          // Gerçek koordinat yönüne göre ileri ve geri sokak okları yerleştir
          const hotSpots = [];
          if (currentNodeIdx < streetGraph.length - 1) {
            const ahead = streetGraph[currentNodeIdx + 1];
            const worldBearing = bearingDeg(nextNode.lat, nextNode.lng, ahead.lat, ahead.lng);
            const relYaw = ((worldBearing - nextNode.heading + 540) % 360) - 180;
            hotSpots.push({
              pitch: -12,
              yaw: relYaw,
              createTooltipFunc: createArrowHotspot,
              createTooltipArgs: { label: "İleri Yürü" },
              clickHandlerFunc: () => walkToNode(currentNodeIdx + 1, true)
            });
          }

          if (currentNodeIdx > 0) {
            const behind = streetGraph[currentNodeIdx - 1];
            const worldBearing = bearingDeg(nextNode.lat, nextNode.lng, behind.lat, behind.lng);
            const relYaw = ((worldBearing - nextNode.heading + 540) % 360) - 180;
            hotSpots.push({
              pitch: -12,
              yaw: relYaw,
              createTooltipFunc: createArrowHotspot,
              createTooltipArgs: { label: "Geri Adım" },
              clickHandlerFunc: () => walkToNode(currentNodeIdx - 1, true)
            });
          }

          destroyPanoramaViewer();
          const renderToken = panoramaRenderToken;
          const requestRoundToken = roundLoadToken;

          if (!window.pannellum || typeof window.pannellum.viewer !== "function") {
            showStreetViewFallback(deck[roundIndex]);
            return;
          }

          try {
            viewer = window.pannellum.viewer("pano-viewer", {
              type: "equirectangular",
              panorama: nextNode.url,
              autoLoad: true,
              showControls: true,
              compass: false,
              yaw: currentYaw,
              pitch: 0,
              hfov: 105,
              minHfov: 45,
              maxHfov: 120,
              hotSpots
            });

            viewer.on("load", () => {
              if (renderToken !== panoramaRenderToken || requestRoundToken !== roundLoadToken) return;
              dom.loading.hidden = true;
            });

            viewer.on("error", () => {
              if (renderToken !== panoramaRenderToken || requestRoundToken !== roundLoadToken) return;
              showStreetViewFallback(deck[roundIndex], requestRoundToken);
            });
          } catch (error) {
            console.warn("Panorama açılamadı; Street View yedeği açılıyor.", error);
            showStreetViewFallback(deck[roundIndex]);
          }
        }

        let roundLoadToken = 0;

        function destroyPanoramaViewer() {
          panoramaRenderToken += 1;
          if (viewer && typeof viewer.destroy === "function") {
            try { viewer.destroy(); } catch (_) {}
          }
          viewer = null;
          const host = document.getElementById("pano-viewer");
          if (host) host.replaceChildren();
        }

        function showStreetViewFallback(seed, token = roundLoadToken) {
          if (token !== roundLoadToken) return;
          destroyPanoramaViewer();

          streetGraph = [{ id: "street-view-fallback", lat: seed.lat, lng: seed.lng, heading: 0, url: "" }];
          currentNodeIdx = 0;
          spawnNodeIdx = 0;
          dom.stepBadge.textContent = "Google Street View";
          updateImageAttribution({
            sourceUrl: "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
              encodeURIComponent(`${seed.lat},${seed.lng}`)
          }, true);
          dom.distanceWalked.textContent = "Yürünen mesafe: —";
          dom.stepBackBtn.disabled = true;
          dom.stepForwardBtn.disabled = true;
          dom.resetSpawnBtn.disabled = true;
          if (dom.walkHelp) dom.walkHelp.textContent = "Yedek görünümde Google Street View içindeki okları kullan; konumu sağdaki haritadan tahmin et.";

          const frame = document.createElement("iframe");
          frame.title = `${seed.name} — Google Street View`;
          frame.loading = "eager";
          frame.allow = "fullscreen; geolocation";
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          frame.src = "https://www.google.com/maps?layer=c&cbll=" +
            encodeURIComponent(`${seed.lat},${seed.lng}`) +
            "&cbp=12,20,0,0,0&output=svembed";

          document.getElementById("pano-viewer").replaceChildren(frame);
          dom.streamStatus.textContent = "YEDEK MOD • GOOGLE STREET VIEW";
          dom.loading.hidden = true;
        }

        async function loadRoundStreet(seed) {
          const token = ++roundLoadToken;
          dom.loading.hidden = false;
          dom.loadingText.textContent = "Bu bölgedeki gerçek 360° sokak kareleri aranıyor...";
          dom.distanceWalked.textContent = "Yürünen mesafe: 0 m";
          dom.resetSpawnBtn.disabled = false;

          try {
            const nodes = await fetchLiveStreetSequence(seed);
            if (token !== roundLoadToken) return;
            streetGraph = nodes;
            spawnNodeIdx = Math.floor(nodes.length / 3);
            currentNodeIdx = spawnNodeIdx;
            dom.streamStatus.textContent = `CANLI 360° SOKAK AĞI • ${nodes.length} NOKTA`;
            if (dom.walkHelp) dom.walkHelp.textContent = "Ekrandaki yön oklarına tıkla veya W / ↑ tuşlarıyla ilerle; fareyle 360° çevir.";
            walkToNode(spawnNodeIdx, false);
          } catch (error) {
            if (token !== roundLoadToken) return;
            console.warn("Canlı panorama bulunamadı; Street View yedeği açılıyor.", error);
            dom.loadingText.textContent = "Açık 360° panorama bulunamadı. Yedek sokak görünümü açılıyor...";
            showStreetViewFallback(seed, token);
          }
        }

        function computeScore(km, usedHint, currentStreak) {
          const raw = Math.round(5000 * Math.exp(-km / 1750));
          const streakBonus = Math.round(raw * Math.min(currentStreak, 5) * 0.1);
          const penalty = usedHint ? 400 : 0;
          return Math.max(0, raw + streakBonus - penalty);
        }

        function initGuessMap() {
          map = L.map("guess-map", {
            center: [30, 10],
            zoom: 2,
            minZoom: 1,
            maxZoom: 17,
            worldCopyJump: true
          });

          const satelliteLayer = L.tileLayer(
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            { attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics" }
          );

          const osmFallbackLayer = L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            { attribution: "&copy; OpenStreetMap contributors" }
          );

          let tileErrors = 0;
          satelliteLayer.on("tileerror", () => {
            tileErrors += 1;
            if (tileErrors >= 4 && !map.hasLayer(osmFallbackLayer)) {
              map.removeLayer(satelliteLayer);
              osmFallbackLayer.addTo(map);
            }
          });

          satelliteLayer.addTo(map);

          map.on("click", (ev) => {
            if (submitted) return;
            const wrapped = ev.latlng.wrap();
            picked = wrapped;

            if (guessPin) {
              guessPin.setLatLng(wrapped);
            } else {
              guessPin = L.circleMarker(wrapped, {
                radius: 8,
                color: "#b45309",
                fillColor: "#f59e0b",
                fillOpacity: 0.9,
                weight: 2
              }).addTo(map);
            }

            dom.pickedCoords.textContent = `Seçilen konum: ${wrapped.lat.toFixed(2)}°, ${wrapped.lng.toFixed(2)}°`;
            dom.clearBtn.disabled = false;
            dom.submitBtn.disabled = false;
          });

          requestAnimationFrame(() => map.invalidateSize());
          window.addEventListener("resize", () => {
            if (map) map.invalidateSize({ pan: false });
          }, { passive: true });
        }

        function shuffleLocations() {
          const arr = [...STREET_SEEDS];
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
          }
          return arr.slice(0, TOTAL_ROUNDS);
        }

        function refreshHud() {
          dom.round.textContent = `${Math.min(roundIndex + 1, TOTAL_ROUNDS)} / ${TOTAL_ROUNDS}`;
          dom.score.textContent = totalScore.toLocaleString("tr-TR");
          dom.streak.textContent = `${streak} / ${TOTAL_ROUNDS}`;

          if (totalScore > bestScore) {
            bestScore = totalScore;
            saveBestScore(bestScore);
          }
          dom.best.textContent = bestScore.toLocaleString("tr-TR");

          dom.timer.textContent = `${timeLeft} sn`;
          const pct = Math.max(0, (timeLeft / ROUND_SECONDS) * 100);
          dom.timerFill.style.width = `${pct}%`;
          dom.timerFill.style.backgroundColor =
            timeLeft <= 10 ? "#b91c1c" : timeLeft <= 25 ? "#d97706" : "#15803d";
        }

        function startRoundTimer() {
          clearInterval(timerHandle);
          timeLeft = ROUND_SECONDS;
          refreshHud();

          timerHandle = setInterval(() => {
            timeLeft -= 1;
            refreshHud();
            if (timeLeft <= 0) {
              clearInterval(timerHandle);
              finalizeRound(true);
            }
          }, 1000);
        }

        function clearMapOverlays() {
          if (!map) return;
          if (guessPin) { map.removeLayer(guessPin); guessPin = null; }
          if (targetPin) { map.removeLayer(targetPin); targetPin = null; }
          if (distanceLine) { map.removeLayer(distanceLine); distanceLine = null; }
        }

        function setupRound() {
          roundLoadToken += 1;
          destroyPanoramaViewer();
          const seed = deck[roundIndex];
          submitted = false;
          hintUsed = false;
          picked = null;

          clearMapOverlays();
          if (map) {
            map.setView([30, 10], 2);
            setTimeout(() => map.invalidateSize(), 100);
          }

          dom.hintBtn.disabled = false;
          dom.hintBanner.hidden = true;
          dom.hintBanner.textContent = "";

          dom.pickedCoords.textContent = "Henüz harita seçilmedi";
          dom.clearBtn.disabled = true;
          dom.submitBtn.disabled = true;
          dom.submitBtn.hidden = false;
          dom.nextBtn.hidden = true;
          dom.resultBox.hidden = true;

          loadRoundStreet(seed);
          startRoundTimer();
        }

        function finalizeRound(byTimeout) {
          if (submitted) return;
          submitted = true;
          clearInterval(timerHandle);

          const seed = deck[roundIndex];
          const activeNode = streetGraph[currentNodeIdx] || { lat: seed.lat, lng: seed.lng };

          dom.submitBtn.disabled = true;
          dom.submitBtn.hidden = true;
          dom.clearBtn.disabled = true;
          dom.hintBtn.disabled = true;

          let km = null;
          let earned = 0;

          if (picked) {
            km = haversineKm(picked.lat, picked.lng, activeNode.lat, activeNode.lng);
            const isAccurate = km <= 250;
            if (isAccurate) {
              streak += 1;
              hitsCount += 1;
            } else {
              streak = 0;
            }
            earned = computeScore(km, hintUsed, streak);

            if (map) {
              targetPin = L.circleMarker([activeNode.lat, activeNode.lng], {
                radius: 8,
                color: "#15803d",
                fillColor: "#22c55e",
                fillOpacity: 0.95,
                weight: 2
              }).addTo(map);

              distanceLine = L.polyline(
                [[picked.lat, picked.lng], [activeNode.lat, activeNode.lng]],
                { color: "#b45309", weight: 2.5, dashArray: "6 6" }
              ).addTo(map);

              map.fitBounds(distanceLine.getBounds().pad(0.28));
            }
          } else {
            streak = 0;
            if (map) {
              targetPin = L.circleMarker([activeNode.lat, activeNode.lng], {
                radius: 8,
                color: "#15803d",
                fillColor: "#22c55e",
                fillOpacity: 0.95,
                weight: 2
              }).addTo(map);
              map.setView([activeNode.lat, activeNode.lng], 6);
            }
          }

          totalScore += earned;
          refreshHud();

          roundHistory.push({
            name: seed.name,
            km: km !== null ? `${Math.round(km).toLocaleString("tr-TR")} km` : "Tahmin yok",
            earned
          });

          dom.resultBox.hidden = false;
          const resultName = document.createElement("strong");
          resultName.textContent = seed.name;
          dom.resultBox.replaceChildren(resultName, document.createElement("br"));
          if (picked) {
            dom.resultBox.append(
              document.createTextNode("Mesafe: "),
              Object.assign(document.createElement("strong"), { textContent: `${Math.round(km).toLocaleString("tr-TR")} km` }),
              document.createTextNode(` • Kazanılan: +${earned.toLocaleString("tr-TR")} puan`)
            );
          } else {
            dom.resultBox.append(document.createTextNode(`${byTimeout ? "Süre doldu!" : "İşaret konmadı."} • +0 puan`));
          }

          dom.nextBtn.textContent = roundIndex + 1 >= TOTAL_ROUNDS ? "Sonuçları Gör →" : "Sonraki Tur →";
          dom.nextBtn.hidden = false;
        }

        function showSummary() {
          dom.finalScore.textContent = totalScore.toLocaleString("tr-TR");
          dom.finalHits.textContent = `${hitsCount} / ${TOTAL_ROUNDS}`;
          dom.finalBest.textContent = bestScore.toLocaleString("tr-TR");

          dom.historyList.innerHTML = roundHistory
            .map(
              (item, idx) =>
                `<li><span><strong>${idx + 1}.</strong> ${item.name} (${item.km})</span><strong>+${item.earned}</strong></li>`
            )
            .join("");

          dom.modal.hidden = false;
          if (dom.restartBtn) dom.restartBtn.focus({ preventScroll: true });
        }

        function startNewGame() {
          deck = shuffleLocations();
          roundIndex = 0;
          totalScore = 0;
          streak = 0;
          hitsCount = 0;
          roundHistory = [];
          dom.modal.hidden = true;
          setupRound();
        }

        // Canlı pusula açısı güncellemesi
        compassInterval = setInterval(() => {
          if (!viewer || !streetGraph[currentNodeIdx]) return;
          const node = streetGraph[currentNodeIdx];
          const trueHeading = Math.round(((node.heading + viewer.getYaw()) % 360 + 360) % 360);
          dom.compassHud.textContent = `${cardinalLabel(trueHeading)} • ${trueHeading}°`;
        }, 250);

        // Sokak içi yürüme butonları + Klavye W/S desteği
        dom.stepForwardBtn.addEventListener("click", () => {
          walkToNode(currentNodeIdx + 1, true);
        });

        dom.stepBackBtn.addEventListener("click", () => {
          walkToNode(currentNodeIdx - 1, true);
        });

        document.addEventListener("keydown", (e) => {
          const target = e.target;
          if (target && (target.isContentEditable ||
              /INPUT|TEXTAREA|SELECT|BUTTON|A/.test(target.tagName))) return;
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (["w", "W", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            walkToNode(currentNodeIdx + 1, true);
          } else if (["s", "S", "ArrowDown"].includes(e.key)) {
            e.preventDefault();
            walkToNode(currentNodeIdx - 1, true);
          }
        });

        dom.resetSpawnBtn.addEventListener("click", () => {
          walkToNode(spawnNodeIdx, false);
        });

        dom.hintBtn.addEventListener("click", () => {
          if (hintUsed || submitted) return;
          hintUsed = true;
          dom.hintBtn.disabled = true;
          dom.hintBanner.textContent = `Bölge İpucu: ${deck[roundIndex].region}`;
          dom.hintBanner.hidden = false;
        });

        dom.clearBtn.addEventListener("click", () => {
          if (submitted) return;
          picked = null;
          if (guessPin && map) {
            map.removeLayer(guessPin);
            guessPin = null;
          }
          dom.pickedCoords.textContent = "Henüz harita seçilmedi";
          dom.clearBtn.disabled = true;
          dom.submitBtn.disabled = true;
        });

        dom.submitBtn.addEventListener("click", () => finalizeRound(false));

        dom.nextBtn.addEventListener("click", () => {
          roundIndex += 1;
          if (roundIndex >= TOTAL_ROUNDS) {
            showSummary();
          } else {
            setupRound();
          }
        });

        dom.restartBtn.addEventListener("click", startNewGame);

        initGuessMap();
        startNewGame();

        window.addEventListener("pagehide", () => {
          clearInterval(timerHandle);
          clearInterval(compassInterval);
          roundLoadToken += 1;
          destroyPanoramaViewer();
        }, { once: true });
      }

      boot();
    })();
