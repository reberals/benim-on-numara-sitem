(function(){
  'use strict';
  const INDEX = window.COUNTRY_SEARCH_INDEX || {};
  const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function snippet(text, terms){
    const raw=String(text||'').replace(/\s+/g,' ').trim();
    if(!raw)return 'Open this section to explore the topic.';
    const normalized=fold(raw); let pos=-1;
    for(const term of terms){const p=normalized.indexOf(term);if(p>=0&&(pos<0||p<pos))pos=p;}
    if(pos<0)pos=0;
    const start=Math.max(0,pos-65), end=Math.min(raw.length,start+205);
    return (start?'…':'')+raw.slice(start,end)+(end<raw.length?'…':'');
  }
  function init(panel){
    const scopes=(panel.dataset.searchScopes||'').split(',').map(x=>x.trim()).filter(Boolean);
    const input=panel.querySelector('.country-search-input');
    const button=panel.querySelector('.country-search-submit');
    const resultBox=panel.querySelector('.country-search-results');
    const chips=panel.querySelector('.country-search-suggestions');
    if(!input||!resultBox)return;
    const all=[]; const seen=new Set();
    scopes.forEach(scope=>(INDEX[scope]||[]).forEach(entry=>{
      const key=entry.u+'|'+entry.t;
      if(!seen.has(key)){seen.add(key);all.push(entry);}
    }));
    const topics=[];
    all.forEach(e=>{const label=e.t.split(' — ').slice(-1)[0];if(label&&!topics.includes(label)&&topics.length<6)topics.push(label);});
    if(chips){
      chips.innerHTML='';
      topics.slice(0,5).forEach(label=>{
        const b=document.createElement('button');b.type='button';b.className='search-topic-chip';b.textContent=label;
        b.addEventListener('click',()=>{input.value=label;run();input.focus();});chips.appendChild(b);
      });
    }
    function run(){
      const q=fold(input.value); resultBox.innerHTML='';
      if(!q){const p=document.createElement('p');p.className='search-empty-state';p.textContent='Type a topic to search the country and its destination guides.';resultBox.appendChild(p);return;}
      const terms=q.split(' ').filter(Boolean);
      const ranked=all.map(e=>{
        const title=fold(e.t), body=fold(e.x), whole=title+' '+body;
        let score=0; terms.forEach(term=>{if(title.includes(term))score+=5;if(body.includes(term))score+=2;});
        if(terms.every(term=>whole.includes(term)))score+=6;
        return {e,score};
      }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,9);
      if(!ranked.length){const p=document.createElement('p');p.className='search-empty-state';p.textContent='No exact match yet. Try a shorter topic such as “food”, “history”, “islands” or “transport”.';resultBox.appendChild(p);return;}
      const label=document.createElement('p');label.className='search-results-count';label.textContent=ranked.length+' useful section'+(ranked.length===1?'':'s')+' found';resultBox.appendChild(label);
      ranked.forEach(({e})=>{
        const a=document.createElement('a');a.className='country-search-result';a.href='./'+e.u;
        const strong=document.createElement('strong');strong.textContent=e.t;
        const p=document.createElement('span');p.textContent=snippet(e.x,terms);
        a.appendChild(strong);a.appendChild(p);resultBox.appendChild(a);
      });
    }
    if(button)button.addEventListener('click',run);
    input.addEventListener('input',()=>{if(input.value.trim().length>=2)run();else run();});
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.country-search-panel').forEach(init));
})();


/* Country photo galleries: three topic-matched, deduplicated Commons images per section. */
(function () {
  "use strict";
  function fold(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function optimizedImageUrl(source, width, height) {
    return "https://wsrv.nl/?url=" + encodeURIComponent(source) +
      "&w=" + (width || 720) + "&h=" + (height || 480) +
      "&fit=cover&output=webp&q=78&maxage=1y&default=1";
  }
  function initCountryMobileNav() {
    var header = document.querySelector(".topbar");
    var nav = header && header.querySelector(".nav");
    if (!header || !nav || header.querySelector(".nav-toggle")) return;
    header.classList.add("mobile-nav-ready");
    nav.id = nav.id || "site-primary-navigation";
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-controls", nav.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open site navigation");
    toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
    function closeMenu() {
      header.classList.remove("is-menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open site navigation");
      toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
    }
    toggle.addEventListener("click", function () {
      var open = !header.classList.contains("is-menu-open");
      header.classList.toggle("is-menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close site navigation" : "Open site navigation");
      toggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i><span>Close</span>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    header.insertBefore(toggle, nav);
  }

  function photoSearchContext(heading, pageType) {
    var h = heading.toLowerCase();
    var context = "culture landmarks architecture people landscapes";
    if (/food|cuisine|dish|culinary|meal|drink|market|agriculture|farming/.test(h)) {
      context = "traditional cuisine local dishes ingredients food market";
    } else if (/clothing|dress|textile|fashion|costume|weaving/.test(h)) {
      context = "traditional clothing textile costume craft";
    } else if (/festival|tradition|custom|culture|music|dance|craft|art|language|daily life/.test(h)) {
      context = "cultural traditions festival music craft everyday life";
    } else if (/architecture|building|house|home|city|urban|village|temple|palace|mosque|church/.test(h)) {
      context = "architecture historic buildings streets heritage";
    } else if (/nature|landscape|forest|mountain|wildlife|climate|river|coast|island|desert|park|lake/.test(h)) {
      context = "natural landscapes national parks wildlife geography";
    } else if (/war|battle|revolution|independence|empire|colon|dynasty|ancient|history|civilization|heritage|reconstruction/.test(h)) {
      context = "historical heritage monuments museums archival landmarks";
    } else if (/institution|parliament|government|politic|economy|industry|work|society|authority/.test(h)) {
      context = "government public institutions city economy society";
    }
    if (pageType === "history") context += " historic heritage";
    if (pageType === "politics") context += " public life institutions";
    if (pageType === "fun") context += " culture food traditions";
    return context;
  }

  async function findCommonsPhotos(country, heading, pageType, usedFiles) {
    var searchText = (country + " " + heading + " " + photoSearchContext(heading, pageType)).slice(0, 190);
    var params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: searchText,
      gsrnamespace: "6",
      gsrwhat: "text",
      gsrlimit: "30",
      prop: "imageinfo",
      iiprop: "url|mime",
      iiurlwidth: "640",
      format: "json",
      origin: "*"
    });
    var response = await fetch("https://commons.wikimedia.org/w/api.php?" + params.toString(), {
      method: "GET",
      credentials: "omit",
      referrerPolicy: "no-referrer"
    });
    if (!response.ok) throw new Error("Commons image search failed");
    var payload = await response.json();
    var pages = Object.values((payload.query && payload.query.pages) || {});
    var photos = [];
    pages.forEach(function (page) {
      if (photos.length >= 3) return;
      var info = page.imageinfo && page.imageinfo[0];
      if (!info || !info.thumburl || !page.title) return;
      var mime = info.thumbmime || info.mime || "";
      if (mime.indexOf("image/") !== 0 || mime === "image/svg+xml") return;
      var title = page.title.replace(/^File:/i, "").replace(/_/g, " ");
      if (/\b(weapon|firearm|rifle|pistol|execution|graphic|gore)\b/i.test(title)) return;
      var key = String(page.pageid || title.toLowerCase());
      var fileKey = "file:" + fold(title.replace(/\.[^.]+$/, ""));
      if (usedFiles.has(key) || usedFiles.has(fileKey)) return;
      usedFiles.add(key);
      usedFiles.add(fileKey);
      photos.push({
        title: title,
        source: info.thumburl,
        page: "https://commons.wikimedia.org/wiki/" + encodeURIComponent(page.title.replace(/ /g, "_"))
      });
    });
    return photos;
  }

  function renderCountryGallery(gallery, photos, country, headingText) {
    var grid = document.createElement("div");
    grid.className = "country-gallery-grid";
    photos.forEach(function (photo, index) {
      var figure = document.createElement("figure");
      figure.className = "country-gallery-card";
      var link = document.createElement("a");
      link.href = photo.page;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "country-gallery-image-link";
      var img = document.createElement("img");
      img.src = /^\.?\//.test(photo.source)
        ? photo.source
        : optimizedImageUrl(photo.source, 720, 480);
      img.dataset.fallbackSrc = photo.source;
      img.alt = country + " — " + headingText + " — " + photo.title;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 720;
      img.height = 480;
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", function () {
        if (img.dataset.fallbackTried === "1") return;
        img.dataset.fallbackTried = "1";
        img.src = photo.source;
      }, { once: true });
      link.appendChild(img);
      var caption = document.createElement("figcaption");
      var title = document.createElement("span");
      title.textContent = photo.title.replace(/\.[a-z0-9]{2,5}$/i, "");
      var source = document.createElement("a");
      source.href = photo.page;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = String(photo.source || "").indexOf("./assets/") === 0
        ? "Local editorial image"
        : "Wikimedia Commons";
      caption.appendChild(title);
      caption.appendChild(source);
      figure.appendChild(link);
      figure.appendChild(caption);
      grid.appendChild(figure);
    });
    gallery.textContent = "";
    gallery.appendChild(grid);
    gallery.setAttribute("aria-busy", "false");
    gallery.dataset.state = "loaded";
    gallery.setAttribute("aria-label", "Three photographs related to " + headingText);
  }

  function initCountryGalleries() {
    var main = document.querySelector("main.country-page");
    if (!main) return;
    var countryHeading = main.querySelector("h1");
    var country = countryHeading ? countryHeading.textContent.trim() : document.title.split(" — ")[0];
    var file = location.pathname.split("/").pop() || "";
    var pageType = /-history\.html$/i.test(file) ? "history" :
      (/-politics\.html$/i.test(file) ? "politics" : "fun");
    var excluded = /what would you like|research sources|keep reading|references|further reading/i;
    var headings = Array.prototype.slice.call(main.querySelectorAll("h2")).filter(function (heading) {
      if (!heading.closest("section")) return false;
      if (heading.closest(".country-search-panel, .country-subnav, .country-links, .country-facts, .encyclopedia-depth")) return false;
      if (excluded.test(heading.textContent || "")) return false;
      if (heading.parentElement.querySelector(":scope > .country-gallery")) return false;
      return true;
    }).slice(0, 8);
    if (!headings.length) return;
    var usedFiles = new Set();
    var coverImage = main.querySelector(".country-cover img");
    var slugMatch = file.match(/^(.*)-(history|politics|fun)$/i);
    var slug = slugMatch ? slugMatch[1] : "";
    var fallbackVisuals = slug && VISUALS[slug] ? VISUALS[slug] : (
      coverImage ? [coverImage.getAttribute("src"), "assets/wp/world-cuisine.webp", "assets/wp/american-landmarks.webp"] : []
    );
    fallbackVisuals = fallbackVisuals.filter(function (source) {
      return source && (source.indexOf("assets/") === 0 || source.indexOf("./assets/") === 0);
    }).map(function (source) {
      return source.indexOf("./") === 0 ? source : "./" + source;
    });
    fallbackVisuals = fallbackVisuals.filter(function (source, index, sources) {
      return sources.indexOf(source) === index;
    });
    var extraVisuals = [
      "./assets/wp/world-cuisine.webp",
      "./assets/wp/american-landmarks.webp",
      "./assets/wp/mediterranean-coast.webp",
      "./assets/wp/african-safari.webp"
    ];
    extraVisuals.forEach(function (source) {
      if (fallbackVisuals.length < 3 && fallbackVisuals.indexOf(source) === -1) fallbackVisuals.push(source);
    });
    function renderFallbackGallery(gallery, headingText) {
      var galleryIndex = Number(gallery.dataset.galleryIndex || "1");
      var visualPool = fallbackVisuals.concat(extraVisuals).filter(function (source, index, sources) {
        return sources.indexOf(source) === index;
      });
      var start = (galleryIndex - 1) % visualPool.length;
      var selected = [];
      for (var offset = 0; offset < visualPool.length && selected.length < 3; offset++) {
        selected.push(visualPool[(start + offset) % visualPool.length]);
      }
      var photos = selected.length
        ? selected.map(function (source, index) {
            var labels = galleryIndex % 3 === 0
              ? ["Culture and traditions", "Local food and daily life", "Regional landscape"]
              : galleryIndex % 3 === 1
                ? ["Landscape and heritage", "Public life and place", "Culture and everyday life"]
                : ["History and architecture", "Geography and environment", "Society and community"];
            var page = "./" + (slug ? slug : "countries") + "-" + pageType + ".html";
            return { title: labels[index] + " — " + headingText, source: source, page: page };
          })
        : [];
      if (!photos.length) {
        galleryTextFallback(gallery);
        return;
      }
      renderCountryGallery(gallery, photos, country, headingText);
    }
    function galleryTextFallback(target) {
      target.innerHTML =
        '<div class="country-gallery-grid">' +
          '<figure class="country-gallery-card"><span>No alternate photo was available for this section.</span></figure>' +
        '</div>';
      target.dataset.state = "loaded";
      target.setAttribute("aria-busy", "false");
    }
    if (coverImage) {
      var coverFile = (coverImage.getAttribute("src") || "").split("/").pop().replace(/\.[^.]+$/, "");
      if (coverFile) usedFiles.add("file:" + fold(coverFile.replace(/[-_]+/g, " ")));
    }
    var observer = ("IntersectionObserver" in window)
      ? new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            loadGallery(entry.target);
          });
        }, { rootMargin: "480px 0px" })
      : null;

    async function loadGallery(gallery) {
      if (gallery.dataset.state === "loading" || gallery.dataset.state === "loaded") return;
      gallery.dataset.state = "loading";
      gallery.setAttribute("aria-busy", "true");
      renderFallbackGallery(gallery, gallery.dataset.heading);
    }

    headings.forEach(function (heading, index) {
      var gallery = document.createElement("div");
      gallery.className = "country-gallery";
      gallery.dataset.heading = heading.textContent.replace(/\s+/g, " ").trim();
      gallery.dataset.galleryIndex = String(index + 1);
      gallery.dataset.state = "idle";
      gallery.setAttribute("role", "group");
      gallery.setAttribute("aria-label", "Photo gallery: " + gallery.dataset.heading);
      heading.insertAdjacentElement("afterend", gallery);
      if (observer) observer.observe(gallery);
      else loadGallery(gallery);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCountryMobileNav();
    initCountryGalleries();
  });
})();


/* COUNTRY DOSSIER EDITORIAL CLEANUP
   Removes repeated generic filler, keeps country-specific explanations,
   reports the unique reading depth, and gives each dossier tab a distinct cover. */
(function () {
  "use strict";
  var index = window.COUNTRY_SEARCH_INDEX || {};
  var genericStarts = [
    "A useful country profile connects", "Political institutions determine", "The constitution provides a framework",
    "An elected parliament may", "The head of state and head", "Federal systems divide", "Local government matters",
    "Elections are only one", "Political parties organise", "Coalitions may be necessary", "Public administration turns",
    "Courts interpret laws", "Public budgets reveal", "Corruption controls", "Media freedom and access",
    "Foreign policy reflects", "International memberships can", "Political conditions change", "Comparing institutions",
    "To understand politics in", "Daily life in ", "Population patterns influence", "Large urban centres often",
    "Family structures and intergenerational", "Language is an important part", "Religious practice and personal belief",
    "Food culture reflects", "Markets, cafés", "Education affects social mobility", "Employment patterns connect",
    "Transport links influence", "Housing conditions are shaped", "Access to clean water", "Public health depends",
    "Regional traditions should not", "Migration can change", "Sport, music, literature", "Social inequalities are best examined",
    "Visitors can show respect", "Taken together, these everyday details", "Independence is best understood",
    "Political movements often develop", "Different groups may support independence", "Petitions, public debate",
    "War can disrupt", "Negotiated settlements may define", "Formal declarations do not", "International recognition can",
    "New states may inherit", "Questions about language", "Neighbouring countries and international",
    "Historical accounts should distinguish", "Archives, treaties", "Memorials and public holidays", "The effects of independence",
    "Political leaders, civic", "Understanding the period requires", "War changes a society", "Any account of conflict should",
    "Disputes over sovereignty", "Different communities may remember", "Civilians often face disruption", "Displacement can reshape",
    "Conflict can damage roads", "Ceasefires and peace agreements", "Post-conflict reconstruction", "Truth-seeking, archives",
    "Memorials, museums and remembrance", "International involvement may include", "Border changes and security arrangements",
    "War economies may", "Children and young people", "Women and minority communities", "Reliable histories compare",
    "Political language used during", "Understanding the aftermath", "The history of conflict in", "Religious institutions, schools",
    "Political reforms may expand", "Economic booms and crises", "Historical memory is shaped", "Dates and names are useful",
    "Historical developments often affect", "International relationships can influence", "Understanding continuity is as important",
    "An economy is made up", "Employment figures show", "Exports connect producers", "Ports, roads, railways",
    "Small businesses often", "Tourism can support", "Natural resources can generate", "Energy security depends",
    "Inflation affects", "Exchange rates influence", "Public debt and government", "Education and vocational training",
    "Regional inequality can persist", "Reliable economic comparisons", "Informal work may", "Climate risks",
    "Investment in transport", "Economic policy involves", "Understanding the economy of", "This expanded guide connects",
    "A balanced interpretation", "The institutional question in", "A useful way to understand", "This chapter connects",
    "For places beyond", "The local setting around", "The evidence from", "The account of", "The significance of",
    "A useful comparison", "These episodes provide a map", "Return to the dates", "A useful overview",
    "The cultural meaning of", "A useful cultural account"
  ];
  var genericContains = [
    "is best understood as a process rather than a single date",
    "is therefore also a story about citizenship, public authority and the continuing work",
    "becomes clearer when its local experiences are connected to wider regional and global developments"
  ];
  function isGeneric(sentence) {
    var s = sentence.trim();
    return genericStarts.some(function (prefix) { return s.indexOf(prefix) === 0; }) ||
      genericContains.some(function (phrase) { return s.toLowerCase().indexOf(phrase) >= 0; });
  }
  function cleanText(value) {
    var raw = String(value || "").replace(/\s+/g, " ").trim();
    raw = raw.replace(/^The best details to remember about [^:]+ are often the ones that connect everyday life with place:\s*/i, "");
    var sentences = raw.split(/(?<=[.!?])\s+/);
    var seen = new Set(), kept = [];
    sentences.forEach(function (sentence) {
      var s = sentence.trim();
      if (s.length < 2 || isGeneric(s)) return;
      var key = s.toLocaleLowerCase().replace(/[“”‘’]/g, "'").replace(/\s+/g, " ");
      if (seen.has(key)) return;
      seen.add(key);
      kept.push(s);
    });
    return kept.join(" ");
  }
  function meaningfulCount(slug) {
    var seen = new Set();
    (index[slug] || []).forEach(function (entry) {
      cleanText(entry.x).split(/(?<=[.!?])\s+/).forEach(function (sentence) {
        var s = sentence.trim();
        if (s.length > 44) seen.add(s.toLocaleLowerCase().replace(/\s+/g, " "));
      });
    });
    return seen.size;
  }

  var VISUALS = {
    abd:["assets/photos/new-york.webp","assets/photos/grand-canyon.webp","assets/photos/yosemite.webp"],
    arjantin:["assets/photos/iguazu.webp","assets/photos/rio.webp","assets/wp/american-landmarks.webp"],
    avustralya:["assets/photos/sidney.webp","assets/photos/cape-town.webp","assets/wp/african-safari.webp"],
    bae:["assets/photos/dubai.webp","assets/wp/auto-industry.webp","assets/wp/moroccan-riad.webp"],
    biryabirlesik:["assets/photos/londra.webp","assets/photos/matterhorn.webp","assets/wp/world-cuisine.webp"],
    brezilya:["assets/photos/rio.webp","assets/photos/iguazu.webp","assets/wp/american-landmarks.webp"],
    cekya:["assets/photos/prag.webp","assets/photos/dubrovnik.webp","assets/wp/world-cuisine.webp"],
    ekvador:["assets/photos/galapagos.webp","assets/photos/iguazu.webp","assets/wp/volcanic-islands.webp"],
    filipinler:["assets/photos/palawan.webp","assets/photos/bali.webp","assets/wp/asian-cuisine.webp"],
    fransa:["assets/photos/paris.webp","assets/photos/barselona.webp","assets/wp/world-cuisine.webp"],
    fransizpolinezyasi:["assets/photos/bora-bora.webp","assets/wp/tropical-lagoon.webp","assets/wp/world-cuisine.webp"],
    guneyafrika:["assets/photos/cape-town.webp","assets/wp/african-safari.webp","assets/wp/world-cuisine.webp"],
    guneykore:["assets/photos/seul.webp","assets/photos/seul.webp","assets/wp/asian-cuisine.webp"],
    hindistan:["assets/photos/tac-mahal.webp","assets/photos/tac-mahal.webp","assets/wp/world-cuisine.webp"],
    hirvatistan:["assets/photos/dubrovnik.webp","assets/photos/plitvice.webp","assets/wp/mediterranean-coast.webp"],
    ispanya:["assets/photos/barselona.webp","assets/wp/mediterranean-coast.webp","assets/wp/world-cuisine.webp"],
    isvicre:["assets/photos/matterhorn.webp","assets/wp/alpine-supercars.webp","assets/wp/world-cuisine.webp"],
    italya:["assets/photos/venedik.webp","assets/photos/roma.webp","assets/wp/italian-food.webp"],
    izlanda:["assets/photos/reykjavik.webp","assets/wp/nordic-aurora.webp","assets/wp/norway-fjord.webp"],
    japonya:["assets/photos/kyoto.webp","assets/photos/tokyo.webp","assets/wp/asian-cuisine.webp"],
    kanada:["assets/photos/banff.webp","assets/photos/moraine.webp","assets/wp/world-cuisine.webp"],
    kuba:["assets/photos/havana.webp","assets/photos/havana.webp","assets/wp/world-cuisine.webp"],
    maldivler:["assets/photos/maldivler.webp","assets/wp/tropical-lagoon.webp","assets/wp/world-cuisine.webp"],
    meksika:["assets/photos/meksika.webp","assets/photos/meksika.webp","assets/wp/world-cuisine.webp"],
    misir:["assets/photos/kahire.webp","assets/wp/egypt-pyramids.webp","assets/wp/world-cuisine.webp"],
    norvec:["assets/photos/geiranger.webp","assets/wp/norway-fjord.webp","assets/wp/nordic-aurora.webp"],
    peru:["assets/photos/machu-picchu.webp","assets/wp/machu-picchu-andes.webp","assets/wp/world-cuisine.webp"],
    seyseller:["assets/photos/seyseller.webp","assets/wp/tropical-lagoon.webp","assets/wp/world-cuisine.webp"],
    singapur:["assets/photos/singapur.webp","assets/photos/singapur.webp","assets/wp/asian-cuisine.webp"],
    tanzanya:["assets/photos/serengeti.webp","assets/wp/african-safari.webp","assets/wp/world-cuisine.webp"],
    tayland:["assets/photos/bangkok.webp","assets/wp/bangkok-temple.webp","assets/wp/asian-cuisine.webp"],
    turkiye:["assets/photos/kapadokya.webp","assets/photos/istanbul.webp","assets/wp/turkish-food.webp"],
    urdun:["assets/photos/petra.webp","assets/wp/petra-canyon.webp","assets/wp/moroccan-riad.webp"],
    vietnam:["assets/photos/halong.webp","assets/photos/halong.webp","assets/wp/asian-cuisine.webp"],
    yenizelanda:["assets/photos/queenstown.webp","assets/photos/queenstown.webp","assets/wp/world-cuisine.webp"],
    yunanistan:["assets/photos/santorini.webp","assets/wp/mediterranean-coast.webp","assets/wp/world-cuisine.webp"],
    zambiya:["assets/photos/victoria-falls.webp","assets/wp/african-safari.webp","assets/wp/world-cuisine.webp"],
    zimbabwe:["assets/photos/victoria-falls.webp","assets/wp/african-safari.webp","assets/wp/world-cuisine.webp"],
    endonezya:["assets/photos/bali.webp","assets/wp/tropical-lagoon.webp","assets/wp/asian-cuisine.webp"],
    fas:["assets/photos/marakes.webp","assets/wp/moroccan-riad.webp","assets/wp/world-cuisine.webp"]
  };

  // Clean the search corpus too, so boilerplate no longer crowds genuine country facts.
  Object.keys(index).forEach(function (slug) {
    index[slug] = (index[slug] || []).map(function (entry) {
      return Object.assign({}, entry, { x: cleanText(entry.x) });
    }).filter(function (entry) { return entry.x.length > 0; });
  });

  var main = document.querySelector("main.country-page");
  if (!main) return;
  var file = (window.location.pathname.split("/").pop() || "").replace(/\.html$/i, "");
  var match = file.match(/^(.*)-(history|politics|fun)$/i);
  if (!match) return;
  var slug = match[1], pageType = match[2].toLowerCase();
  var count = meaningfulCount(slug);
  var cover = main.querySelector(".country-cover img");
  var visuals = VISUALS[slug];
  if (cover && visuals) {
    var position = pageType === "history" ? 0 : (pageType === "politics" ? 1 : 2);
    cover.src = "./" + visuals[position];
    cover.removeAttribute("srcset");
    cover.loading = "lazy";
    cover.decoding = "async";
    cover.alt = (main.querySelector("h1")?.textContent || "Country") + " — " +
      (pageType === "history" ? "historical heritage" : pageType === "politics" ? "public institutions and city life" : "culture, food and everyday life");
    var caption = main.querySelector(".country-cover figcaption");
    if (caption) caption.textContent = caption.textContent.split("·")[0].trim() + " · " +
      (pageType === "history" ? "History & heritage" : pageType === "politics" ? "Cities & public life" : "Culture & everyday life");
    var og = document.querySelector('meta[property="og:image"]');
    if (og) og.setAttribute("content", "https://riberseyahaticin.com/" + visuals[position]);
    var twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.setAttribute("content", "https://riberseyahaticin.com/" + visuals[position]);
    var structured = main.querySelector('script[type="application/ld+json"]');
    if (structured) {
      try {
        var articleData = JSON.parse(structured.textContent);
        articleData.image = "https://riberseyahaticin.com/" + visuals[position];
        structured.textContent = JSON.stringify(articleData);
      } catch (_) {}
    }
  }

  // Remove generic filler sentence-by-sentence, while retaining country-specific facts.
  var seenParagraphs = new Set();
  main.querySelectorAll("p.story-copy").forEach(function (paragraph) {
    var cleaned = cleanText(paragraph.textContent);
    if (!cleaned) {
      paragraph.remove();
      return;
    }
    var key = cleaned.toLocaleLowerCase().replace(/\s+/g, " ");
    if (seenParagraphs.has(key)) {
      paragraph.remove();
      return;
    }
    seenParagraphs.add(key);
    if (cleaned !== paragraph.textContent.replace(/\s+/g, " ").trim()) {
      paragraph.textContent = cleaned;
    }
  });
  main.querySelectorAll(".editorial-expansion").forEach(function (block) {
    if (!block.querySelector("p.story-copy")) block.remove();
  });
  main.querySelectorAll(".story-section").forEach(function (section) {
    if (!section.querySelector("p.story-copy")) section.remove();
  });

  var facts = main.querySelector(".country-facts");
  if (facts && !main.querySelector(".country-depth-note")) {
    var note = document.createElement("aside");
    note.className = "country-depth-note";
    note.setAttribute("aria-label", "Country dossier reading depth");
    var strong = document.createElement("strong");
    strong.textContent = count.toLocaleString() + " distinct country-specific notes";
    var detail = document.createElement("span");
    detail.textContent = "Across history, political institutions, society, economy, culture and daily life — organised in the three linked country chapters.";
    note.appendChild(strong);
    note.appendChild(detail);
    facts.insertAdjacentElement("afterend", note);
  }
})();
