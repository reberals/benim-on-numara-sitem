// Destination & Country Encyclopedia Data (50 global destinations, 33 countries)
const IMG = (path, w = 1280) => {
  const file = path.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${w}px-${file}`;
};
const COMMONS = (path) => `https://commons.wikimedia.org/wiki/File:${path.split("/").pop()}`;
const PLACEHOLDER = "./assets/wp/mediterranean-coast.webp";

window.DESTINATIONS = [
  {
    "id": "kapadokya",
    "name": "Cappadocia",
    "place": "Göreme, Nevşehir — Türkiye",
    "region": "turkiye",
    "types": [
      "doga",
      "tarih"
    ],
    "img": "Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg",
    "lat": 38.6431,
    "lng": 34.8289,
    "zoom": 12,
    "mapQuery": "Göreme, Nevşehir, Türkiye",
    "tz": "Europe/Istanbul",
    "summary": "Fairy chimneys, rock-cut churches, and hundreds of hot air balloons filling the sky at sunrise.",
    "story": "Millions of years ago, volcanic ash from Mount Erciyes, Hasan, and Göllüdağ formed a soft tuff layer sculpted by wind and rain into today's fairy chimneys. During the Byzantine era, monks carved churches and underground cities into the rock. Göreme National Park and the Rock Sites of Cappadocia became a UNESCO World Heritage Site in 1985.\n\nCappadocia’s valleys were shaped when volcanic ash from nearby volcanoes hardened into tuff and was later eroded by water and wind. People carved homes, churches, storage rooms and underground spaces into softer rock, adapting architecture to geology and climate. The region’s Byzantine heritage, cave settlements and farming villages are connected parts of a wider cultural landscape, not merely a backdrop for balloon photographs.\n\nThe people and community life of Cappadocia reflect village relationships, Anatolian hospitality and Turkish as the main public language. Local cultural practices include: Avanos pottery, grape harvests, village foodways and conservation of rock-cut religious heritage. Regional food traditions include Testi Kebab (clay-pot stew), Mantı (Turkish dumplings), Nevşehir Tava, Dried apricots & local wines.\n\nWork and livelihoods in the wider area include tourism, pottery, agriculture, vineyards, small crafts and food production.",
    "highlights": [
      "Sunrise hot air balloon flight",
      "Frescoed rock churches at Göreme Open Air Museum",
      "Derinkuyu and Kaymaklı underground cities",
      "Valley panorama from Uçhisar Castle",
      "Sunset walk through Red Valley (Kızılçukur)"
    ],
    "tip": "Balloon flights are frequently canceled due to wind; leave at least one backup morning in your itinerary.",
    "best": [
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "bestText": "April–June, September–November",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 15 min (from Istanbul)",
    "image": "./assets/photos/kapadokya.webp",
    "thumb": "./assets/photos/kapadokya.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg",
    "fallbackImg": "./assets/photos/kapadokya.webp",
    "photoFact": "Cappadocia's fairy chimneys were sculpted from volcanic ash erupted 3–9 million years ago."
  },
  {
    "id": "maldivler",
    "name": "Maldives",
    "place": "Malé & Atolls — Indian Ocean",
    "region": "asya",
    "types": [
      "sahil",
      "ada"
    ],
    "img": "Malosmadulu_Atolls%2C_Maldives.jpg",
    "lat": 4.1755,
    "lng": 73.5093,
    "zoom": 8,
    "mapQuery": "Malé, Maldivler",
    "tz": "Indian/Maldives",
    "summary": "An island nation of 1,192 coral islands with powdery white beaches, turquoise lagoons, and overwater villas.",
    "story": "Spread across 26 atolls just north of the equator, the Maldives sits at an average elevation of just 1.5 meters above sea level. Many islands host a single resort, and surrounding reefs teem with manta rays, sea turtles, and whale sharks.\n\nThe Maldives is a dispersed archipelago of coral atolls rather than a single beach resort. Reef systems form the islands and protect lagoons, while inhabited islands, capital Malé and resort islands operate under different social and administrative conditions. Dhivehi language, fishing traditions and Indian Ocean trade are central to local identity, and the low elevation makes climate change an everyday planning issue.\n\nThe people and community life of Maldives reflect Dhivehi-speaking island communities shaped by seafaring, fishing, Islam and family networks. Local cultural practices include: Boduberu drumming, dhoni boatbuilding, fishing knowledge, Ramadan and Eid observances. Regional food traditions include Mas Huni (tuna & coconut breakfast), Garudhiya (fish broth), Grilled reef fish, Tropical fruits.\n\nWork and livelihoods in the wider area include tourism, tuna fisheries, boat services, construction and island transport.",
    "highlights": [
      "Staying in an overwater villa",
      "Snorkeling with manta rays and whale sharks",
      "Bioluminescent 'sea of stars' beach on Vaadhoo Island",
      "Scenic seaplane transfer over the atolls",
      "Sunset cruise on a traditional dhoni boat"
    ],
    "tip": "Seaplane transfers do not operate after dark; if your flight lands in Malé late, plan a night on the airport island.",
    "best": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "November–April (dry season)",
    "currency": "Maldivian Rufiyaa (MVR), USD widely accepted",
    "language": "Dhivehi, English",
    "flight": "~8 hr (direct from Istanbul)",
    "image": "./assets/photos/maldivler.webp",
    "thumb": "./assets/photos/maldivler.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Malosmadulu_Atolls%2C_Maldives.jpg",
    "fallbackImg": "./assets/photos/maldivler.webp",
    "photoFact": "80% of the Maldives' 1,192 islands sit less than 1 meter above sea level."
  },
  {
    "id": "paris",
    "name": "Paris – Eiffel Tower",
    "place": "Paris — France",
    "region": "avrupa",
    "types": [
      "sehir",
      "tarih"
    ],
    "img": "La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
    "lat": 48.8584,
    "lng": 2.2945,
    "zoom": 14,
    "mapQuery": "Eiffel Tower, Paris",
    "tz": "Europe/Paris",
    "summary": "One of the world's most iconic cities, celebrated for its art museums, café culture, and the Eiffel Tower along the Seine.",
    "story": "Built by Gustave Eiffel's company for the 1889 World's Fair, the Eiffel Tower was originally intended as a temporary structure. Today, standing around 330 meters tall, it defines the skyline alongside the Louvre, Musée d'Orsay, and the cobblestone lanes of Montmartre.\n\nParis is best understood through the Seine, which links its historic islands, monumental centre and later urban expansions. The riverbanks, bridges and civic buildings form a UNESCO-listed urban landscape, while Haussmann’s nineteenth-century boulevards reshaped circulation, housing and public space. The Eiffel Tower began as an engineering project for the 1889 Exposition Universelle and became a symbol through later public use.\n\nThe people and community life of Paris – Eiffel Tower reflect neighbourhood identities, migration, student communities and a multilingual metropolitan population. Local cultural practices include: Bastille Day, Fête de la Musique, book culture, neighbourhood markets and public cultural events. Regional food traditions include Croissant & Pain au Chocolat, Boeuf Bourguignon, French onion soup, Crème brûlée & Macarons.\n\nWork and livelihoods in the wider area include government, finance, education, fashion, luxury goods, museums, publishing and creative work.",
    "highlights": [
      "Summit views from the Eiffel Tower",
      "Mona Lisa and Winged Victory at the Louvre",
      "Montmartre and Sacré-Cœur Basilica",
      "Evening boat cruise on the Seine",
      "Impressionist collection at Musée d'Orsay"
    ],
    "tip": "Book Eiffel Tower tickets days in advance on the official website; a Paris Museum Pass helps skip lines at major museums.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Euro (EUR)",
    "language": "French",
    "flight": "~3 hr 45 min (from Istanbul)",
    "image": "./assets/photos/paris.webp",
    "thumb": "./assets/photos/paris.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
    "fallbackImg": "./assets/photos/paris.webp",
    "photoFact": "The Eiffel Tower grows up to 15 cm taller in summer due to thermal expansion of iron."
  },
  {
    "id": "bora-bora",
    "name": "Bora Bora",
    "place": "Leeward Islands — French Polynesia",
    "region": "okyanusya",
    "types": [
      "sahil",
      "doga",
      "ada"
    ],
    "img": "Bora_Bora_ISS006.jpg",
    "lat": -16.5004,
    "lng": -151.7415,
    "zoom": 12,
    "mapQuery": "Bora Bora, Fransız Polinezyası",
    "tz": "Pacific/Tahiti",
    "summary": "Crystal-clear turquoise lagoons, overwater bungalows, and the dramatic silhouette of Mount Otemanu.",
    "story": "The remnant of an extinct volcano, Bora Bora consists of a central 727-meter peak surrounded by a sheltered lagoon and coral islets (motus). Located about 260 km northwest of Tahiti, its calm waters are ideal for snorkeling and paddling.\n\nBora Bora is a volcanic island whose central peaks are the eroded remains of an older volcano, surrounded by a lagoon and coral motus. The reef shelters calm water but also supports a complex marine ecosystem. The island belongs to French Polynesia, an overseas collectivity of France; it is not an independent country. Local life extends beyond resort beaches into villages, fishing and family networks.\n\nThe people and community life of Bora Bora reflect French Polynesian identity, Tahitian language and family, church and fishing networks beyond resorts. Local cultural practices include: Heiva dance and sport, va'a outrigger canoeing, carving, floral adornment and oral traditions. Regional food traditions include Poisson Cru (raw fish in coconut milk), Fresh mahi-mahi, Tropical fruit platters.\n\nWork and livelihoods in the wider area include hospitality, lagoon excursions, inter-island aviation, pearl cultivation, fishing and local services.",
    "highlights": [
      "Overwater bungalow facing Mount Otemanu",
      "Lagoon tour swimming with rays and reef sharks",
      "Sunset at Matira Beach",
      "Snorkeling at Coral Garden",
      "4x4 island safari"
    ],
    "tip": "International flights arrive in Tahiti (Papeete); from there, take a ~50-minute domestic flight to Bora Bora.",
    "best": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "bestText": "May–October (dry season)",
    "currency": "CFP Franc (XPF)",
    "language": "French, Tahitian",
    "flight": "~22 hr+ (with layovers)",
    "image": "./assets/photos/bora-bora.webp",
    "thumb": "./assets/photos/bora-bora.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Bora_Bora_ISS006.jpg",
    "fallbackImg": "./assets/photos/bora-bora.webp",
    "photoFact": "Mount Otemanu at Bora Bora's center is the eroded core of a 7-million-year-old volcano."
  },
  {
    "id": "santorini",
    "name": "Santorini – Oia",
    "place": "Cyclades — Greece",
    "region": "avrupa",
    "types": [
      "sahil",
      "sehir",
      "ada"
    ],
    "img": "3/37/Oia_sunset_-_panoramio_%282%29.jpg",
    "lat": 36.4618,
    "lng": 25.3753,
    "zoom": 13,
    "mapQuery": "Oia, Santorini",
    "tz": "Europe/Athens",
    "summary": "Whitewashed cliffside villages, blue-domed churches, and famous Aegean sunsets overlooking a volcanic caldera.",
    "story": "Santorini's crescent shape was formed by one of the largest volcanic eruptions in recorded history around 1600 BCE. Today, perched villages like Oia and Fira look out over the deep blue caldera.\n\nSantorini is the exposed rim of a volcanic caldera created through repeated eruptions and collapse. The island’s cliffs, black and red beaches, pumice deposits and vine-growing landscapes tell a geological story that continues beneath the Aegean. Oia and Fira are famous viewpoints, but smaller villages, archaeological Akrotiri and farming communities add a broader picture of island life.\n\nThe people and community life of Santorini – Oia reflect Cycladic island communities, permanent residents and seasonal workers sharing limited services. Local cultural practices include: Orthodox Easter, village religious feasts, grape harvest customs and local food traditions. Regional food traditions include Fava (yellow split-pea purée), Tomatokeftedes (tomato fritters), Grilled octopus, Assyrtiko white wine.\n\nWork and livelihoods in the wider area include tourism, hospitality, wine growing, maritime transport, local food and small agriculture.",
    "highlights": [
      "Sunset from Oia Castle ruins",
      "Scenic cliffside walk from Fira to Oia",
      "Catamaran cruise around the caldera and hot springs",
      "Ancient Akrotiri archaeological site",
      "Volcanic Red and Black Sand beaches"
    ],
    "tip": "Arrive in Oia at least an hour before sunset to claim a viewing spot, or book a caldera-view terrace.",
    "best": [
      5,
      6,
      9,
      10
    ],
    "bestText": "May–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Greek",
    "flight": "~1 hr 30 min (direct seasonal) / ~3 hr 30 min (via Athens)",
    "image": "./assets/photos/santorini.webp",
    "thumb": "./assets/photos/santorini.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Oia_sunset_-_panoramio_%282%29.jpg",
    "fallbackImg": "./assets/photos/santorini.webp",
    "photoFact": "Oia's whitewash reflects intense Aegean sun while cave walls insulate interiors naturally."
  },
  {
    "id": "pamukkale",
    "name": "Pamukkale",
    "place": "Denizli — Türkiye",
    "region": "turkiye",
    "types": [
      "doga",
      "tarih"
    ],
    "img": "Pamukkale%2C_Denizli_2026_68.jpg",
    "lat": 37.9204,
    "lng": 29.1205,
    "zoom": 14,
    "mapQuery": "Pamukkale Travertenleri, Denizli",
    "tz": "Europe/Istanbul",
    "summary": "Dazzling white calcium travertine terraces paired with the ancient Greco-Roman spa city of Hierapolis.",
    "story": "Warm, mineral-rich spring waters flowing down the hillside for millennia deposited gleaming white travertine pools. Above the terraces stand the ruins of Hierapolis, including its remarkably preserved Roman theater and thermal pools.\n\nPamukkale’s white terraces are made by calcite deposited from mineral-rich thermal water flowing over the slope. The nearby ancient city of Hierapolis grew as a spa and religious centre, so the natural formations and archaeology form one connected World Heritage landscape. The terraces are not snow or ordinary limestone pavement; they are active deposits that can be damaged by careless access.\n\nThe people and community life of Pamukkale reflect Denizli urban life, farming communities, education and Turkish-speaking local networks. Local cultural practices include: Thermal bathing heritage, Hierapolis archaeology, local markets and regional food culture. Regional food traditions include Denizli Kebab, Zafer Gazozu (local soda), Keşkek, Fresh figs.\n\nWork and livelihoods in the wider area include textiles, home furnishings, agriculture, tourism, food services and provincial trade.",
    "highlights": [
      "Walking barefoot on the white travertine terraces",
      "Swimming among ancient columns in Cleopatra's Pool",
      "Hierapolis Ancient Theater",
      "Sunset light over the travertines",
      "Laodicea archaeological site nearby"
    ],
    "tip": "Shoes are prohibited on the travertines; bring a small tote bag to carry your footwear as you walk.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 10 min (to Denizli Çardak)",
    "image": "./assets/photos/pamukkale.webp",
    "thumb": "./assets/photos/pamukkale.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Pamukkale%2C_Denizli_2026_68.jpg",
    "fallbackImg": "./assets/photos/pamukkale.webp",
    "photoFact": "Warm 35°C mineral springs deposit pure white calcium carbonate travertine terraces."
  },
  {
    "id": "machu-picchu",
    "name": "Machu Picchu",
    "place": "Cusco Region — Peru",
    "region": "amerika",
    "types": [
      "tarih",
      "doga"
    ],
    "img": "Machu_Picchu%2C_2023_%28012%29.jpg",
    "lat": -13.1631,
    "lng": -72.545,
    "zoom": 14,
    "mapQuery": "Machu Picchu, Peru",
    "tz": "America/Lima",
    "summary": "The 15th-century Inca citadel perched high on a misty Andean ridge above the Urubamba River.",
    "story": "Constructed around 1450 under Inca Emperor Pachacuti and brought to global attention in 1911, Machu Picchu showcases dry-stone walls fitted without mortar that have withstood centuries of earthquakes.\n\nMachu Picchu was built in the fifteenth century on a ridge above the Urubamba valley, where stone terraces, drainage, water channels and carefully fitted masonry respond to steep terrain and heavy rainfall. UNESCO recognises the wider sanctuary for both cultural and natural values. It is part of an extensive Inca road and settlement landscape, not an isolated mountaintop monument.\n\nThe people and community life of Machu Picchu reflect Quechua-speaking Andean communities, textile knowledge and Indigenous–colonial regional histories. Local cultural practices include: Inti Raymi in Cusco, weaving, Andean music, agricultural observances and Catholic–Andean celebrations. Regional food traditions include Ceviche, Lomo Saltado, Quinoa soup, Coca tea (for altitude).\n\nWork and livelihoods in the wider area include guiding, transport, accommodation, food services, crafts and agriculture in Cusco and the Sacred Valley.",
    "highlights": [
      "Classic panoramic view from the Guardhouse terrace",
      "Exploring the Temple of the Sun and Intihuatana",
      "Hiking Huayna Picchu or Machu Picchu Mountain",
      "Train ride through the Sacred Valley",
      "Exploring Cusco's Inca stonework"
    ],
    "tip": "Tickets are strictly timed by circuit; book months ahead and allow a day in Cusco or the Sacred Valley to acclimatize.",
    "best": [
      5,
      6,
      7,
      8,
      9
    ],
    "bestText": "May–September (dry season)",
    "currency": "Peruvian Sol (PEN)",
    "language": "Spanish, Quechua",
    "flight": "~18 hr+ (via Madrid/Lima)",
    "image": "./assets/photos/machu-picchu.webp",
    "thumb": "./assets/photos/machu-picchu.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Machu_Picchu%2C_2023_%28012%29.jpg",
    "fallbackImg": "./assets/photos/machu-picchu.webp",
    "photoFact": "Inca masons cut granite blocks so precisely that not even a knife blade fits between them."
  },
  {
    "id": "kyoto",
    "name": "Kyoto",
    "place": "Kansai — Japan",
    "region": "asya",
    "types": [
      "sehir",
      "tarih"
    ],
    "img": "a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg",
    "lat": 34.9949,
    "lng": 135.785,
    "zoom": 13,
    "mapQuery": "Kiyomizu-dera, Kyoto",
    "tz": "Asia/Tokyo",
    "summary": "Japan's imperial capital for over a millennium, home to thousands of temples, zen gardens, and historic geisha districts.",
    "story": "From 794 to 1868, Kyoto served as Japan's capital. Seventeen of its temples, shrines, and castles form a UNESCO World Heritage cluster, framed by cherry blossoms in spring and fiery maples in autumn.\n\nKyoto served as Japan’s imperial capital for more than a millennium, and its temples, shrines, gardens, craft districts and traditional townhouses preserve many periods of Japanese urban history. The city is not a frozen museum: it remains a university centre and residential city, where seasonal tourism can place pressure on narrow neighbourhood streets and public transport.\n\nThe people and community life of Kyoto reflect Former imperial-capital identity, artisan guilds, university communities and neighbourhood associations. Local cultural practices include: Gion Matsuri, Aoi Matsuri, Jidai Matsuri, tea practice, crafts and New Year shrine visits. Regional food traditions include Kaiseki multi-course dining, Yudofu (simmered tofu), Matcha desserts, Yatsuhashi.\n\nWork and livelihoods in the wider area include tourism, universities, traditional crafts, precision manufacturing, food and cultural institutions.",
    "highlights": [
      "Walking through thousands of vermilion gates at Fushimi Inari",
      "Wooden stage of Kiyomizu-dera Temple",
      "Arashiyama Bamboo Grove",
      "Evening stroll through Gion",
      "Kinkaku-ji (Golden Pavilion)"
    ],
    "tip": "Visit Fushimi Inari and Arashiyama before 7:30 AM to experience them peacefully before tour buses arrive.",
    "best": [
      3,
      4,
      10,
      11
    ],
    "bestText": "March–May (sakura), October–November (autumn)",
    "currency": "Japanese Yen (JPY)",
    "language": "Japanese",
    "flight": "~12 hr (to Osaka + 1 hr train)",
    "image": "./assets/photos/kyoto.webp",
    "thumb": "./assets/photos/kyoto.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg",
    "fallbackImg": "./assets/photos/kyoto.webp",
    "photoFact": "Kyoto preserves over 1,600 Buddhist temples and 400 Shinto shrines across the valley."
  },
  {
    "id": "moraine",
    "name": "Moraine Lake",
    "place": "Banff National Park — Canada",
    "region": "amerika",
    "types": [
      "doga"
    ],
    "img": "Moraine_Lake_17092005.jpg",
    "lat": 51.3217,
    "lng": -116.186,
    "zoom": 13,
    "mapQuery": "Moraine Lake, Alberta",
    "tz": "America/Edmonton",
    "summary": "Glacial turquoise waters framed by the jagged Valley of the Ten Peaks in the Canadian Rockies.",
    "story": "Fed by melting glaciers, Moraine Lake owes its intense blue-green color to fine rock flour suspended in the water that refracts sunlight. The lake is typically thawed and accessible only from June to mid-October.\n\nMoraine Lake sits in the Valley of the Ten Peaks in Banff National Park. Glacial rock flour gives the water its striking colour, while seasonal melt and weather change its appearance. The surrounding peaks and forests are part of an ecological corridor used by large mammals. The famous viewpoint is only a small part of the landscape; the lake is not a theme-park setting.\n\nThe people and community life of Moraine Lake reflect Indigenous histories of the Bow Valley, Treaty 7 First Nations and a large seasonal workforce. Local cultural practices include: Mountain exploration, Indigenous interpretation, outdoor education and park conservation. Regional food traditions include Alberta beef, Cedar-plank salmon, Maple pastries, Poutine.\n\nWork and livelihoods in the wider area include seasonal tourism, park services, guiding, accommodation, shuttles and outdoor recreation.",
    "highlights": [
      "Panoramic view from the Rockpile Trail",
      "Canoeing across the turquoise water",
      "Hiking to Larch Valley in autumn",
      "Visiting nearby Lake Louise",
      "Wildlife spotting in Banff National Park"
    ],
    "tip": "Private vehicles are banned from Moraine Lake Road; reserve Parks Canada shuttle tickets in advance.",
    "best": [
      6,
      7,
      8,
      9
    ],
    "bestText": "June–early October",
    "currency": "Canadian Dollar (CAD)",
    "language": "English, French",
    "flight": "~12 hr+ (to Calgary + 2 hr drive)",
    "image": "./assets/photos/moraine.webp",
    "thumb": "./assets/photos/moraine.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg",
    "fallbackImg": "./assets/photos/moraine.webp",
    "photoFact": "Moraine Lake's electric turquoise hue comes from sunlight refracting off suspended glacial rock flour."
  },
  {
    "id": "venedik",
    "name": "Venice",
    "place": "Veneto — Italy",
    "region": "avrupa",
    "types": [
      "sehir",
      "tarih",
      "ada"
    ],
    "img": "Venezia_aerial_view.jpg",
    "lat": 45.4341,
    "lng": 12.3388,
    "zoom": 14,
    "mapQuery": "Piazza San Marco, Venezia",
    "tz": "Europe/Rome",
    "summary": "A lagoon city built on more than 100 islands, linked by 400+ bridges and winding canals.",
    "story": "Founded in the 5th century as a refuge on marshy lagoon islands, Venice grew into a maritime powerhouse. Without cars or roads, life moves by vaporetto waterbuses, gondolas, and on foot across stone bridges.\n\nVenice developed across a lagoon as a maritime republic whose power came from shipbuilding, commerce and diplomacy. Its canals, islands, bridges and foundations are an adaptation to a tidal wetland rather than a conventional city street plan. The lagoon ecosystem and the historic built environment are interconnected, and high water, subsidence and visitor pressure make conservation a continuing challenge.\n\nThe people and community life of Venice reflect Resident lagoon neighbourhoods, rowing clubs, local associations and maritime livelihoods. Local cultural practices include: Venice Carnival, Festa del Redentore, Regata Storica, glassmaking and lace-making traditions. Regional food traditions include Cicchetti (Venetian tapas), Risotto al nero di seppia, Sarde in saor, Tiramisu.\n\nWork and livelihoods in the wider area include tourism, shipping, port logistics, glassmaking, higher education and cultural industries.",
    "highlights": [
      "St. Mark's Square and Basilica",
      "Gondola or vaporetto ride down the Grand Canal",
      "Rialto Bridge and morning market",
      "Colorful fishermen's houses on Burano Island",
      "Doge's Palace and Bridge of Sighs"
    ],
    "tip": "Check whether a day-tripper access fee applies on your dates and wander into Cannaregio or Dorsoduro to escape crowds.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Italian",
    "flight": "~2 hr 40 min (from Istanbul)",
    "image": "./assets/photos/venedik.webp",
    "thumb": "./assets/photos/venedik.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Venezia_aerial_view.jpg",
    "fallbackImg": "./assets/photos/venedik.webp",
    "photoFact": "Venice stands on millions of rot-resistant alder wood pilings driven into lagoon clay."
  },
  {
    "id": "petra",
    "name": "Petra",
    "place": "Ma'an — Jordan",
    "region": "ortadogu",
    "types": [
      "tarih"
    ],
    "img": "Al_Deir_Petra.JPG",
    "lat": 30.3285,
    "lng": 35.4444,
    "zoom": 14,
    "mapQuery": "Al-Khazneh, Petra, Jordan",
    "tz": "Asia/Amman",
    "summary": "The rose-red Nabataean city carved directly into sandstone cliffs more than 2,000 years ago.",
    "story": "Once the thriving caravan capital of the Nabataean Kingdom, Petra controlled frankincense and spice routes. Visitors enter through the narrow Siq canyon before emerging in front of the towering Treasury (Al-Khazneh).\n\nPetra was the capital of the Nabataean kingdom and a major caravan hub linking Arabia, Egypt and the Mediterranean. Its rock-cut façades are only the visible part of a wider city with water channels, cisterns, roads, tombs and agricultural spaces. The Nabataeans adapted to an arid environment through sophisticated water management, and later Roman and Byzantine periods added further layers to the site.\n\nThe people and community life of Petra reflect Southern Jordanian communities, Bedouin heritage, Arabic language and tourism livelihoods. Local cultural practices include: Nabataean heritage, Bedouin oral traditions, crafts, hospitality and local foodways. Regional food traditions include Mansaf, Maqluba, Falafel & Hummus, Bedouin sage tea.\n\nWork and livelihoods in the wider area include heritage tourism, guiding, transport, hospitality, crafts, public services and local trade.",
    "highlights": [
      "Emerging from the Siq to see Al-Khazneh (The Treasury)",
      "Climbing 800 steps to Ad-Deir (The Monastery)",
      "Royal Tombs and High Place of Sacrifice",
      "Petra by Night candlelight experience",
      "Combining with a Wadi Rum desert stay"
    ],
    "tip": "Purchase a Jordan Pass before arrival if staying 3+ nights—it waives the visa fee and includes Petra entry.",
    "best": [
      3,
      4,
      5,
      9,
      10,
      11
    ],
    "bestText": "March–May, September–November",
    "currency": "Jordanian Dinar (JOD)",
    "language": "Arabic",
    "flight": "~2 hr 30 min (to Amman + 3 hr drive)",
    "image": "./assets/photos/petra.webp",
    "thumb": "./assets/photos/petra.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Al_Deir_Petra.JPG",
    "fallbackImg": "./assets/photos/petra.webp",
    "photoFact": "The Nabataeans engineered ceramic pipes and cisterns to sustain a desert city of 20,000+."
  },
  {
    "id": "iguazu",
    "name": "Iguazu Falls",
    "place": "Argentina – Brazil Border",
    "region": "amerika",
    "types": [
      "doga"
    ],
    "img": "Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg",
    "lat": -25.6953,
    "lng": -54.4367,
    "zoom": 13,
    "mapQuery": "Garganta del Diablo, Iguazú",
    "tz": "America/Argentina/Buenos_Aires",
    "summary": "A colossal horseshoe of 275 waterfalls thundering through subtropical rainforest.",
    "story": "Spanning nearly 2.7 kilometers along the Iguazu River, this UNESCO-listed natural wonder splits between Argentina (80% of the falls and close-up trails) and Brazil (sweeping panoramic viewpoints).\n\nIguazú Falls is a huge system of cascades where the Iguazú River drops into a forested gorge on the Argentina–Brazil border. Basalt geology and the river’s changing channels produced a broad arc of waterfalls, while spray supports a humid microclimate on the surrounding cliffs. The two national parks offer different perspectives: Argentina has extensive close-up trails, while Brazil is known for wide panoramas.\n\nThe people and community life of Iguazu Falls reflect Guaraní heritage, Spanish and Portuguese on opposite sides, and cross-border communities. Local cultural practices include: Guaraní heritage, regional music and food, and the history of border exchange. Regional food traditions include Argentine Asado, Empanadas, Chipá cheese bread, Yerba mate.\n\nWork and livelihoods in the wider area include park tourism, guiding, hospitality, transport, hydroelectricity, agriculture and border trade.",
    "highlights": [
      "Standing above the roaring Devil's Throat (Garganta del Diablo)",
      "Panoramic walkways on the Brazilian side",
      "Upper and Lower trails in Argentina",
      "Boat ride beneath the mist of the falls",
      "Spotting toucans and coatis in the rainforest"
    ],
    "tip": "Dedicate one day to the Argentine side and half a day to the Brazilian side; bring a waterproof phone pouch.",
    "best": [
      3,
      4,
      5,
      8,
      9,
      10,
      11
    ],
    "bestText": "March–May, August–October",
    "currency": "Argentine Peso (ARS) / Brazilian Real (BRL)",
    "language": "Spanish, Portuguese",
    "flight": "~16 hr+ (via Buenos Aires or São Paulo)",
    "image": "./assets/photos/iguazu.webp",
    "thumb": "./assets/photos/iguazu.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg",
    "fallbackImg": "./assets/photos/iguazu.webp",
    "photoFact": "Iguazu's 275 cascades span 2.7 km—nearly three times the width of Niagara Falls."
  },
  {
    "id": "halong",
    "name": "Ha Long Bay",
    "place": "Quảng Ninh — Vietnam",
    "region": "asya",
    "types": [
      "doga",
      "sahil"
    ],
    "img": "Ha_Long_Bay_in_2019.jpg",
    "lat": 20.9101,
    "lng": 107.1839,
    "zoom": 11,
    "mapQuery": "Ha Long Bay, Vietnam",
    "tz": "Asia/Ho_Chi_Minh",
    "summary": "Emerald waters dotted with over 1,600 dramatic limestone karsts and hidden sea caves.",
    "story": "Shaped over millions of years of karst erosion, Ha Long Bay means 'Descending Dragon' in Vietnamese. Traditional wooden junk boats cruise past floating fishing villages and towering jungle-clad islets.\n\nHa Long Bay’s limestone pillars and islands were shaped by karst processes, where slightly acidic water slowly dissolves soluble rock. The towers rise from a marine landscape of caves, sheltered coves and tidal channels, while fishing communities have long navigated these waters. The bay is part of a wider region that includes Lan Ha Bay and the Cat Ba archipelago, so the scenery belongs to a connected ecological system.\n\nThe people and community life of Ha Long Bay reflect Vietnamese-speaking coastal communities shaped by fishing, migration and maritime work. Local cultural practices include: Fishing knowledge, coastal foodways and the cultural memory of floating communities. Regional food traditions include Chả mực (squid cake), Fresh seafood, Phở, Fresh spring rolls.\n\nWork and livelihoods in the wider area include tourism, ports, fishing, mining-related activity in Quảng Ninh and coastal services.",
    "highlights": [
      "Overnight cruise on a traditional wooden boat",
      "Kayaking through hidden lagoons and caves",
      "Sung Sot (Surprise) Cave",
      "Viewpoint hike on Ti Top Island",
      "Sunrise tai chi on the upper deck"
    ],
    "tip": "Choose an overnight cruise (1–2 nights) rather than a rushed day trip from Hanoi for quieter mornings on the water.",
    "best": [
      3,
      4,
      5,
      9,
      10,
      11
    ],
    "bestText": "October–December, March–April",
    "currency": "Vietnamese Dong (VND)",
    "language": "Vietnamese",
    "flight": "~10 hr (to Hanoi + 2.5 hr drive)",
    "image": "./assets/photos/halong.webp",
    "thumb": "./assets/photos/halong.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg",
    "fallbackImg": "./assets/photos/halong.webp",
    "photoFact": "Over 1,600 limestone karst towers rise from the Gulf of Tonkin, formed over 500 million years."
  },
  {
    "id": "matterhorn",
    "name": "Matterhorn",
    "place": "Zermatt, Valais — Switzerland",
    "region": "avrupa",
    "types": [
      "doga"
    ],
    "img": "Matterhorn_from_Domh%C3%BCtte_-_2.jpg",
    "lat": 45.9763,
    "lng": 7.6586,
    "zoom": 12,
    "mapQuery": "Matterhorn, Zermatt",
    "tz": "Europe/Zurich",
    "summary": "The iconic 4,478-meter pyramidal peak rising above the car-free Alpine village of Zermatt.",
    "story": "First summited in 1865 by Edward Whymper's expedition, the Matterhorn straddles the Swiss-Italian border. Zermatt bans combustion-engine cars, keeping the mountain air crisp and quiet.\n\nThe Matterhorn is a sharply pyramidal Alpine peak shaped by uplift, glacial erosion and the collision of tectonic plates that built the Alps. Its iconic outline is visible from several valleys, but the mountain is also a serious high-altitude environment with rapidly changing weather, glaciers and objective hazards. Zermatt’s transport system and mountaineering history are part of the destination’s identity.\n\nThe people and community life of Matterhorn reflect German-speaking Valais community with a heritage of alpine farming and mountaineering. Local cultural practices include: Mountain guiding, alpine farming, church feasts and the history of the Matterhorn’s ascent. Regional food traditions include Raclette, Cheese Fondue, Rösti, Valais dried beef.\n\nWork and livelihoods in the wider area include mountain tourism, railways, guiding, hotels, restaurants, farming and regional products.",
    "highlights": [
      "Gornergrat cogwheel railway to 3,089 meters",
      "Matterhorn reflection in Riffelsee lake",
      "Strolling Zermatt's car-free timber streets",
      "Glacier Paradise cable car",
      "Hiking the Five Lakes Walk"
    ],
    "tip": "Mountain weather shifts fast—check live webcams before buying expensive summit cable car tickets.",
    "best": [
      1,
      2,
      3,
      6,
      7,
      8,
      9,
      12
    ],
    "bestText": "June–September (hiking), December–March (skiing)",
    "currency": "Swiss Franc (CHF)",
    "language": "German, French",
    "flight": "~3 hr (to Zurich/Geneva + scenic train)",
    "image": "./assets/photos/matterhorn.webp",
    "thumb": "./assets/photos/matterhorn.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Matterhorn_from_Domh%C3%BCtte_-_2.jpg",
    "fallbackImg": "./assets/photos/matterhorn.webp",
    "photoFact": "The Matterhorn's pyramid shape was carved by four glaciers eroding the peak simultaneously."
  },
  {
    "id": "istanbul",
    "name": "Istanbul",
    "place": "Marmara — Türkiye",
    "region": "turkiye",
    "types": [
      "sehir",
      "tarih"
    ],
    "lat": 41.0086,
    "lng": 28.9802,
    "zoom": 13,
    "mapQuery": "İstanbul, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Hagia Sophia",
    "best": [
      4,
      5,
      9,
      10
    ],
    "bestText": "April–May, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "Domestic hub (IST / SAW)",
    "summary": "The transcontinental metropolis straddling Europe and Asia across the Bosphorus Strait.",
    "story": "Founded as Byzantion in the 7th century BCE, Istanbul served as capital to the Roman, Byzantine, and Ottoman empires. Minarets, grand bazaars, ferries, and vibrant neighborhoods blend millennia of history with modern life.\n\nIstanbul’s location on the Bosphorus linked the Black Sea to the Mediterranean and made the city a strategic capital for Byzantine and Ottoman empires. Its neighbourhoods preserve different layers of Greek, Roman, Byzantine, Ottoman and republican life. The city’s identity is not only its monuments: ferries, markets, apartment streets and waterfront villages show how a major metropolis functions across two continents.\n\nThe people and community life of Istanbul reflect neighbourhood identities across the historic peninsula, Asian shore, Bosporus and outer districts. Local cultural practices include: Ramadan evenings, religious festivals, ferry culture, markets, coffeehouses and music venues. Regional food traditions include Balık ekmek (fish sandwich), Simit, Sultanahmet meatballs, Stuffed mussels.\n\nWork and livelihoods in the wider area include trade, logistics, finance, tourism, manufacturing, technology, education and creative industries.",
    "highlights": [
      "Hagia Sophia and Sultanahmet Square",
      "Topkapı Palace and Basilica Cistern",
      "Bosphorus ferry cruise between continents",
      "Grand Bazaar and Spice Bazaar",
      "Galata Tower, Karaköy, and Kadıköy"
    ],
    "tip": "Pick up an Istanbulkart at the airport or tram station—it works on metros, trams, ferries, and Marmaray.",
    "image": "./assets/photos/istanbul.webp",
    "thumb": "./assets/photos/istanbul.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Historical_peninsula_and_modern_skyline_of_Istanbul.jpg",
    "fallbackImg": "./assets/photos/istanbul.webp",
    "photoFact": "Istanbul is the world's only major metropolis spanning two continents: Europe and Asia."
  },
  {
    "id": "gaziantep",
    "name": "Gaziantep",
    "place": "Southeastern Anatolia — Türkiye",
    "region": "turkiye",
    "types": [
      "sehir",
      "tarih"
    ],
    "lat": 37.0662,
    "lng": 37.3833,
    "zoom": 13,
    "mapQuery": "Gaziantep, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Gaziantep Castle",
    "best": [
      4,
      5,
      9,
      10
    ],
    "bestText": "April–May, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 35 min (from Istanbul)",
    "summary": "A UNESCO Creative City of Gastronomy famed for pistachio baklava, Roman mosaics, and historic bazaars.",
    "story": "One of the oldest continuously inhabited cities in the world, Gaziantep sits along ancient Silk Road routes. Its Zeugma Mosaic Museum houses some of the finest Roman mosaics ever uncovered.\n\nGaziantep’s position between Anatolia and northern Mesopotamia made it a meeting point for caravan trade, agriculture and craft production. The region’s history includes ancient Zeugma on the Euphrates, Roman mosaics, medieval trade networks and Ottoman-era urban life. The historic bazaar, coppersmith workshops and food markets are still working places, while the Zeugma Mosaic Museum helps explain the region’s Roman-era connections.\n\nThe people and community life of Gaziantep reflect A border-region city shaped by trade, migration, local families, students and newer communities. Local cultural practices include: Baklava and culinary craft, copperwork, weaving, bazaars and hospitality traditions. Regional food traditions include Pistachio Baklava, Beyran soup, Küşleme kebab, Yuvalama.\n\nWork and livelihoods in the wider area include pistachio agriculture, food processing, textiles, machinery, plastics, metalwork and trade.",
    "highlights": [
      "Zeugma Mosaic Museum and the 'Gypsy Girl' mosaic",
      "Historic Coppersmiths' Bazaar (Bakırcılar Çarşısı)",
      "Gaziantep Castle and Naib Hammam",
      "Morning beyran soup and wood-fired baklava",
      "Boat trip on the Euphrates at Rumkale"
    ],
    "tip": "Arrive at traditional pastry shops early in the morning for warm katmer and freshly baked baklava.",
    "image": "./assets/photos/gaziantep.webp",
    "thumb": "./assets/photos/gaziantep.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:AntepKale2_%28cropped%29.jpg",
    "fallbackImg": "./assets/photos/gaziantep.webp",
    "photoFact": "Gaziantep's Zeugma Museum holds Roman mosaics preserved for 2,000 years beneath silt."
  },
  {
    "id": "mardin",
    "name": "Mardin",
    "place": "Southeastern Anatolia — Türkiye",
    "region": "turkiye",
    "types": [
      "sehir",
      "tarih"
    ],
    "lat": 37.3129,
    "lng": 40.734,
    "zoom": 14,
    "mapQuery": "Mardin, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Mardin",
    "best": [
      4,
      5,
      9,
      10
    ],
    "bestText": "April–May, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 50 min (from Istanbul)",
    "summary": "Golden limestone houses cascading down a hillside overlooking the vast Mesopotamian plain.",
    "story": "A crossroads of Arab, Turkish, Kurdish, and Syriac heritage, Mardin's old town is a labyrinth of vaulted stone passages (abbaras), medieval madrasas, and ancient monasteries.\n\nMardin rises above the Mesopotamian plain, and its stone architecture reflects the region’s position between Anatolia and northern Mesopotamia. Syriac Christian, Kurdish, Arab, Turkish and other communities have contributed to its history. Churches, monasteries, mosques, madrasas and courtyard houses show how religious and civic life developed alongside trade and craft traditions.\n\nThe people and community life of Mardin reflect Kurdish, Arab, Turkish, Syriac and other communities with varied language and family histories. Local cultural practices include: Syriac Christian heritage, Muslim festivals, religious calendars, local music and hospitality. Regional food traditions include Kaburga dolması (stuffed ribs), Sembusek, Syriac pastries, Almond candy.\n\nWork and livelihoods in the wider area include trade, agriculture, stonework, tourism, education and public services.",
    "highlights": [
      "Zinciriye and Kasımiye Madrasas",
      "Deyrulzafaran Syriac Monastery",
      "Dara Ancient City rock tombs",
      "Walking the stone abbaras of Old Mardin",
      "Sunset tea overlooking Mesopotamia"
    ],
    "tip": "Wear sturdy, non-slip shoes—Old Mardin is built on steep stone staircases and cobbled lanes.",
    "image": "./assets/photos/mardin.webp",
    "thumb": "./assets/photos/mardin.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Mardin%2C_Mardin_Merkez-Mardin%2C_Turkey_-_panoramio_%281%29.jpg",
    "fallbackImg": "./assets/photos/mardin.webp",
    "photoFact": "Mardin's golden limestone darkens gracefully in sunlight and stays cool inside vaulted rooms."
  },
  {
    "id": "sanliurfa",
    "name": "Şanlıurfa",
    "place": "Southeastern Anatolia — Türkiye",
    "region": "turkiye",
    "types": [
      "tarih",
      "sehir"
    ],
    "lat": 37.1477,
    "lng": 38.7845,
    "zoom": 13,
    "mapQuery": "Şanlıurfa, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Göbekli Tepe",
    "best": [
      3,
      4,
      5,
      10,
      11
    ],
    "bestText": "March–May, October–November",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 45 min (from Istanbul)",
    "summary": "Home to Göbeklitepe—the world's oldest known megalithic sanctuary—and the sacred pools of Balıklıgöl.",
    "story": "Dating back nearly 12,000 years, Göbeklitepe reshaped our understanding of early human civilization. In the city center, Balıklıgöl's carp-filled pools and historic bazaars preserve deep spiritual traditions.\n\nŞanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Göbekli Tepe, near the city, contains monumental stone structures dating to the Pre-Pottery Neolithic and has changed how archaeologists discuss the relationship between ritual, gathering and food production. The city itself also reflects Islamic scholarship, Ottoman urban life and contemporary southeastern Anatolian culture.\n\nThe people and community life of Şanlıurfa reflect Turkish, Kurdish and Arab communities, religious networks, markets and migration histories. Şanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Local cultural practices include: Sıra gecesi gatherings, regional storytelling, religious observances and food traditions. Regional food traditions include Urfa Kebab, Çiğ köfte, Şıllık dessert, Mırra bitter coffee.\n\nWork and livelihoods in the wider area include cotton and cereal farming, livestock, food processing, textiles, tourism and trade.",
    "highlights": [
      "Göbeklitepe UNESCO archaeological site",
      "Balıklıgöl (Pool of Abraham)",
      "Şanlıurfa Archaeology and Mosaic Museum",
      "Conical beehive mudbrick houses of Harran",
      "Sunken village boat tour in Halfeti"
    ],
    "tip": "Summer temperatures regularly exceed 40°C; visit Göbeklitepe early in the morning and carry water.",
    "image": "./assets/photos/sanliurfa.webp",
    "thumb": "./assets/photos/sanliurfa.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Mevlid-i_Halil_Mosque_19.jpg",
    "fallbackImg": "./assets/photos/sanliurfa.webp",
    "photoFact": "Göbeklitepe's T-shaped stone pillars predate Stonehenge by roughly 6,000 years."
  },
  {
    "id": "trabzon",
    "name": "Trabzon",
    "place": "Black Sea — Türkiye",
    "region": "turkiye",
    "types": [
      "doga",
      "tarih"
    ],
    "lat": 41.0027,
    "lng": 39.7168,
    "zoom": 12,
    "mapQuery": "Trabzon, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Sumela Monastery",
    "best": [
      5,
      6,
      7,
      8,
      9
    ],
    "bestText": "May–September",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 45 min (from Istanbul)",
    "summary": "Emerald mountain valleys, misty alpine plateaus, and the cliff-hugging Sümela Monastery.",
    "story": "Set along the lush Black Sea coast, Trabzon blends Pontic, Byzantine, and Ottoman history. Inland, pine-covered valleys lead to Sümela Monastery and high-altitude yaylas (plateaus).\n\nTrabzon sits on the southern Black Sea coast, where steep mountains descend towards a narrow coastal plain. The city was an important port on routes linking the Caucasus, Anatolia and the Black Sea, and its history includes Byzantine Trebizond, Ottoman administration and regional trade. The surrounding highlands, tea and hazelnut agriculture, monasteries and yayla settlements show the province’s wider cultural landscape.\n\nThe people and community life of Trabzon reflect Black Sea regional identity, local speech, music, food and highland community networks. Local cultural practices include: Horon dance, kemençe music, yayla gatherings and seasonal food traditions. Regional food traditions include Kuymak (melted cheese & cornmeal), Akçaabat meatballs, Hamsi (anchovy) dishes, Karadeniz pide.\n\nWork and livelihoods in the wider area include tea and hazelnut farming, fishing, port activity, construction, trade and highland tourism.",
    "highlights": [
      "Sümela Monastery carved into Altındere cliff",
      "Uzungöl lake and mountain viewpoints",
      "Trabzon Hagia Sophia Museum",
      "Atatürk Pavilion gardens",
      "Boztepe tea overlooking the Black Sea"
    ],
    "tip": "Even in summer, pack a waterproof jacket and fleece for the mountain plateaus—fog and rain roll in quickly.",
    "image": "./assets/photos/trabzon.webp",
    "thumb": "./assets/photos/trabzon.webp",
    "credit": "https://en.wikipedia.org/wiki/Sumela%20Monastery",
    "fallbackImg": "./assets/photos/trabzon.webp",
    "photoFact": "Sümela Monastery clings to a sheer cliff 1,200 meters above the Altındere Valley."
  },
  {
    "id": "izmir",
    "name": "İzmir",
    "place": "Aegean Coast — Türkiye",
    "region": "turkiye",
    "types": [
      "sehir",
      "sahil",
      "tarih"
    ],
    "lat": 38.4192,
    "lng": 27.1287,
    "zoom": 13,
    "mapQuery": "İzmir, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "İzmir Clock Tower",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 10 min (from Istanbul)",
    "summary": "A laid-back Aegean port city gateway to ancient Ephesus, historic bazaars, and seaside towns.",
    "story": "Known since antiquity as Smyrna, İzmir pairs a breezy waterfront promenade (Kordon) with nearby UNESCO-listed Ephesus, where the Library of Celsus still stands.\n\nİzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Ancient Smyrna, the Roman-era city of Ephesus nearby and later Ottoman port life reveal different chapters of the region. The modern city is also shaped by industry, universities, coastal recreation and its role as a gateway to the Aegean hinterland.\n\nThe people and community life of İzmir reflect University life, port history, migration and neighbourhood communities across the gulf. İzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Local cultural practices include: İzmir Fair, harvest events, Aegean music, olive-oil cuisine and neighbourhood markets. Regional food traditions include Boyoz & Kumru, İzmir köfte, Aegean olive-oil dishes, Sakızlı muhallebi.\n\nWork and livelihoods in the wider area include port logistics, manufacturing, food processing, textiles, petrochemicals, agriculture and tourism.",
    "highlights": [
      "Ephesus Ancient City and Library of Celsus",
      "Konak Clock Tower and Kemeraltı Bazaar",
      "Sunset along Kordon and Historic Elevator (Asansör)",
      "Stone streets of Alaçatı and Çeşme",
      "Hillside wine village of Şirince"
    ],
    "tip": "Use the İZBAN suburban rail to reach Selçuk (Ephesus) easily and affordably from central İzmir.",
    "image": "./assets/photos/izmir.webp",
    "thumb": "./assets/photos/izmir.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Cumhuriyet_Square.jpg",
    "fallbackImg": "./assets/photos/izmir.webp",
    "photoFact": "Ephesus's Library of Celsus once held 12,000 scrolls in double-walled humidity-proof chambers."
  },
  {
    "id": "antalya",
    "name": "Antalya",
    "place": "Mediterranean Coast — Türkiye",
    "region": "turkiye",
    "types": [
      "sahil",
      "tarih"
    ],
    "lat": 36.8841,
    "lng": 30.7056,
    "zoom": 13,
    "mapQuery": "Antalya, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Antalya",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 15 min (from Istanbul)",
    "summary": "Turquoise bays, dramatic coastal cliffs, Roman ruins, and the historic harbor of Kaleiçi.",
    "story": "Founded by King Attalos II in the 2nd century BCE, Antalya's walled old town (Kaleiçi) preserves Roman gates, Ottoman houses, and a picturesque yacht marina framed by the Taurus Mountains.\n\nAntalya sits where the Taurus Mountains meet the Mediterranean, and its history reflects the wider Pamphylian, Greek, Roman, Byzantine, Seljuk and Ottoman worlds. The old harbour and Kaleiçi preserve a compact historic core, while the surrounding province contains ancient cities, mountain routes, beaches and agricultural districts. The region’s tourism image can obscure its working port, farms and year-round urban life.\n\nThe people and community life of Antalya reflect Urban Antalya, coastal towns, mountain villages, seasonal workers and international residents. Local cultural practices include: Yörük heritage, folk music, oil-wrestling events and regional food traditions. Regional food traditions include Antalya Piyaz (with tahini), Şiş köfte, Burnt goat-milk ice cream, Fresh citrus.\n\nWork and livelihoods in the wider area include tourism, greenhouse farming, citrus, vegetables, port services, construction and trade.",
    "highlights": [
      "Kaleiçi Old Town and Hadrian's Gate",
      "Düden Waterfalls plunging into the Mediterranean",
      "Aspendos Roman Theater and Perge",
      "Konyaaltı and Lara beaches",
      "Antalya Archaeological Museum"
    ],
    "tip": "Tap a contactless bank card or Antalyakart on trams and buses; visit ancient ruins early in summer to beat the heat.",
    "image": "./assets/photos/antalya.webp",
    "thumb": "./assets/photos/antalya.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
    "fallbackImg": "./assets/photos/antalya.webp",
    "photoFact": "Lower Düden Waterfall plunges 40 meters directly off limestone cliffs into the Mediterranean."
  },
  {
    "id": "konya",
    "name": "Konya",
    "place": "Central Anatolia — Türkiye",
    "region": "turkiye",
    "types": [
      "sehir",
      "tarih"
    ],
    "lat": 37.8715,
    "lng": 32.5049,
    "zoom": 13,
    "mapQuery": "Konya, Türkiye",
    "tz": "Europe/Istanbul",
    "wiki": "Mevlana Museum",
    "best": [
      4,
      5,
      9,
      10,
      12
    ],
    "bestText": "April–June, September–November",
    "currency": "Turkish Lira (TRY)",
    "language": "Turkish",
    "flight": "~1 hr 15 min (from Istanbul)",
    "summary": "The spiritual home of Rumi (Mevlana), Seljuk architecture, and the Neolithic site of Çatalhöyük.",
    "story": "Capital of the Anatolian Seljuk Sultanate in the 12th–13th centuries, Konya is renowned for the turquoise-domed Mevlana Museum, whirling dervish heritage, and one of humanity's oldest towns at Çatalhöyük.\n\nKonya lies on the Central Anatolian plateau and was an important Seljuk capital in the thirteenth century. Its architecture and urban memory connect caravan trade, Islamic scholarship, Sufi traditions and the wider history of Anatolian settlement. The Mevlana Museum is associated with Jalal al-Din Rumi and the Mevlevi tradition, but the city is also a modern provincial centre with universities, industry and farming around it.\n\nThe people and community life of Konya reflect Seljuk heritage, Mevlevi history, universities, manufacturing and farming communities. Local cultural practices include: Şeb-i Arus commemoration, Mevlevi music, Sema and regional agricultural traditions. Regional food traditions include Etli ekmek, Fırın kebabı, Bamya soup, Mevlana candy.\n\nWork and livelihoods in the wider area include agriculture, food processing, machinery, automotive supply, furniture and logistics.",
    "highlights": [
      "Mevlana Museum and Green Dome",
      "Alaeddin Hill and Seljuk Mosque",
      "Karatay Madrasa Tile Museum",
      "Historic stone village of Sille",
      "Çatalhöyük Neolithic archaeological site"
    ],
    "tip": "High-speed trains (YHT) connect Konya smoothly with Ankara and Istanbul; the flat city center is easy to explore by tram.",
    "image": "./assets/photos/konya.webp",
    "thumb": "./assets/photos/konya.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Konyaaltincarsi.jpg",
    "fallbackImg": "./assets/photos/konya.webp",
    "photoFact": "Nearby Çatalhöyük (7400 BCE) had rooftop entrances instead of street doors."
  },
  {
    "id": "singapur",
    "name": "Singapore",
    "place": "Southeast Asia",
    "region": "asya",
    "types": [
      "sehir",
      "ada"
    ],
    "lat": 1.2834,
    "lng": 103.8607,
    "zoom": 12,
    "mapQuery": "Singapur",
    "tz": "Asia/Singapore",
    "wiki": "Marina Bay Sands",
    "best": [
      2,
      3,
      6,
      7
    ],
    "bestText": "February–April, July–September",
    "currency": "Singapore Dollar (SGD)",
    "language": "English, Malay, Mandarin, Tamil",
    "flight": "~10 hr 45 min (direct from Istanbul)",
    "summary": "A futuristic garden city-state where rainforests, supertrees, and multicultural hawker centers meet.",
    "story": "A tiny island nation transformed into a global hub, Singapore blends Chinese, Malay, Indian, and Peranakan heritage in vibrant neighborhoods alongside cutting-edge green architecture.\n\nSingapore’s compact geography hides several layers of history: a maritime settlement, British trading port, wartime occupation, merger with Malaysia and independent city-state. Historic districts such as Chinatown, Little India and Kampong Glam reflect different migrant histories and religious institutions. The contemporary skyline is closely linked to port logistics, public housing, transport planning and the careful use of limited land.\n\nThe people and community life of Singapore reflect English, Mandarin, Malay and Tamil in a multilingual society shaped by Chinese, Malay, Indian and migrant communities. Local cultural practices include: Chinese New Year, Hari Raya, Deepavali, Vesak and hawker-centre food traditions. Regional food traditions include Hainanese Chicken Rice, Laksa, Chili Crab, Kaya Toast.\n\nWork and livelihoods in the wider area include finance, port logistics, aviation, advanced manufacturing, biotechnology, technology and education.",
    "highlights": [
      "Gardens by the Bay & Supertree Grove light show",
      "Marina Bay Sands & Merlion Park",
      "Jewel Changi Airport Rain Vortex",
      "Hawker center street food (Maxwell, Lau Pa Sat)",
      "Kampong Glam, Little India, and Chinatown"
    ],
    "tip": "Tap your contactless Visa/Mastercard directly at MRT metro gates—no separate transit card needed.",
    "image": "./assets/photos/singapur.webp",
    "thumb": "./assets/photos/singapur.webp",
    "credit": "https://en.wikipedia.org/wiki/Marina%20Bay%20Sands",
    "fallbackImg": "./assets/photos/singapur.webp",
    "photoFact": "Supertrees at Gardens by the Bay harvest solar energy and collect rainwater for conservatories."
  },
  {
    "id": "marakes",
    "name": "Marrakech",
    "place": "Marrakech-Safi — Morocco",
    "region": "afrika",
    "types": [
      "sehir",
      "tarih"
    ],
    "lat": 31.6258,
    "lng": -7.9892,
    "zoom": 14,
    "mapQuery": "Marakeş",
    "tz": "Africa/Casablanca",
    "wiki": "Jemaa el-Fnaa",
    "best": [
      3,
      4,
      5,
      10,
      11
    ],
    "bestText": "March–May, October–November",
    "currency": "Moroccan Dirham (MAD)",
    "language": "Arabic, Berber, French",
    "flight": "~5 hr (from Istanbul to Casablanca + train)",
    "summary": "Ochre-walled medina, vibrant spice souks, tranquil courtyard riads, and the electric Jemaa el-Fnaa square.",
    "story": "Founded in 1070, Marrakech earned the nickname 'Red City' from its sun-baked earthen walls. Inside the medina, narrow alleys open into serene tiled palaces and bustling artisan markets.\n\nMarrakech developed around a strategic position between the Atlas Mountains, the Sahara routes and the Atlantic-facing plains. Its medina, gardens, palaces and markets reflect successive dynasties and centuries of trans-Saharan trade. The city’s red-earth walls and riads are part of a carefully adapted urban environment where courtyards, shaded passages and water features moderate heat.\n\nThe people and community life of Marrakech reflect Arabic- and Amazigh-speaking communities, medina neighbourhoods, market networks and rural links. Local cultural practices include: Moussems, Gnawa music, Ramadan, Eid, craft traditions and Jemaa el-Fna public culture. Regional food traditions include Tagine, Couscous, Harira soup, Moroccan mint tea.\n\nWork and livelihoods in the wider area include tourism, crafts, textiles, souks, agriculture, construction and food services.",
    "highlights": [
      "Jemaa el-Fnaa square at sunset",
      "Cobalt-blue Jardin Majorelle",
      "Ben Youssef Madrasa courtyard",
      "Bahia Palace & Koutoubia Mosque",
      "Staying in a traditional courtyard riad"
    ],
    "tip": "Cars cannot enter most medina alleys; ask your riad to arrange a meet-and-greet transfer on arrival.",
    "image": "./assets/photos/marakes.webp",
    "thumb": "./assets/photos/marakes.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Marrakech%2C_Morocco_%285421595453%29_%285%29.jpg",
    "fallbackImg": "./assets/photos/marakes.webp",
    "photoFact": "Marrakech's red walls come from iron-rich local clay mixed with lime ('tabia')."
  },
  {
    "id": "reykjavik",
    "name": "Reykjavík",
    "place": "Capital Region — Iceland",
    "region": "avrupa",
    "types": [
      "sehir",
      "doga"
    ],
    "lat": 64.1417,
    "lng": -21.9266,
    "zoom": 12,
    "mapQuery": "Reykjavik",
    "tz": "Atlantic/Reykjavik",
    "wiki": "Hallgrímskirkja",
    "best": [
      1,
      2,
      6,
      7,
      8
    ],
    "bestText": "June–August (midnight sun), September–March (Northern Lights)",
    "currency": "Icelandic Króna (ISK)",
    "language": "Icelandic, English",
    "flight": "~6 hr+ (with layover)",
    "summary": "The world's northernmost capital, gateway to geothermal lagoons, waterfalls, glaciers, and Northern Lights.",
    "story": "Powered almost entirely by geothermal energy, Reykjavík is a colorful, creative harbor city. Within a short drive lie the Golden Circle's geysers, tectonic rifts, and black-sand volcanic coasts.\n\nReykjavík grew from a small settlement in a volcanic North Atlantic landscape into Iceland’s political and cultural centre. Its harbour, geothermal heating system, modern architecture and creative industries reflect a city shaped by fishing, renewable energy and literature. The capital is a useful base, but it is not a substitute for Iceland’s diverse rural regions and highland environments.\n\nThe people and community life of Reykjavík reflect Icelandic language, literary tradition, students, migrants and creative communities. Local cultural practices include: Þorrablót, National Day, Culture Night, music events and everyday geothermal-pool culture. Regional food traditions include Icelandic lamb soup (Kjötsúpa), Skyr, Fresh Atlantic cod, Rye bread (Rúgbrauð).\n\nWork and livelihoods in the wider area include public administration, education, fisheries, tourism, creative industries and geothermal energy.",
    "highlights": [
      "Hallgrímskirkja tower panorama",
      "Golden Circle: Þingvellir, Geysir, and Gullfoss",
      "Geothermal soak at Blue Lagoon or Sky Lagoon",
      "Aurora Borealis (Northern Lights) in winter",
      "South Coast waterfalls & Reynisfjara black beach"
    ],
    "tip": "Tap water is pure glacial spring water—bring a reusable bottle instead of buying bottled water.",
    "image": "./assets/photos/reykjavik.webp",
    "thumb": "./assets/photos/reykjavik.webp",
    "credit": "https://en.wikipedia.org/wiki/Hallgr%C3%ADmskirkja",
    "fallbackImg": "./assets/photos/reykjavik.webp",
    "photoFact": "Over 99% of Reykjavík's buildings are heated by natural volcanic geothermal water."
  },
  {
    "id": "havana",
    "name": "Havana",
    "place": "La Habana — Cuba",
    "region": "amerika",
    "types": [
      "sehir",
      "tarih",
      "ada"
    ],
    "lat": 23.1367,
    "lng": -82.3589,
    "zoom": 14,
    "mapQuery": "Havana",
    "tz": "America/Havana",
    "wiki": "Old Havana",
    "best": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "November–April (dry season)",
    "currency": "Cuban Peso (CUP)",
    "language": "Spanish",
    "flight": "~13 hr (from Istanbul)",
    "summary": "Pastel colonial plazas, 1950s classic cars, live salsa rhythms, and the breezy Malecón seawall.",
    "story": "Founded in 1519, Havana's UNESCO-listed Old Town (Habana Vieja) preserves baroque churches, fortresses, and grand boulevards frozen in time alongside vibrant street music.\n\nHavana grew around a protected harbour and became a key Spanish imperial port linking the Caribbean to Atlantic shipping routes. Its urban fabric includes colonial plazas, nineteenth-century boulevards, twentieth-century apartment blocks and modern neighbourhoods. The city’s music, architecture and street life are inseparable from the histories of slavery, migration, revolution and changing economic conditions.\n\nThe people and community life of Havana reflect Afro-Cuban, Spanish, Caribbean and migrant histories with neighbourhood-based social life. Local cultural practices include: Rumba, son, salsa, Santería traditions, Carnival and neighbourhood festivals. Regional food traditions include Ropa Vieja, Moros y Cristianos, Tostones, Cuban coffee.\n\nWork and livelihoods in the wider area include tourism, port activity, public services, education, food production, culture and small business.",
    "highlights": [
      "Strolling the plazas of Old Havana",
      "Sunset walk along the Malecón seawall",
      "Classic 1950s convertible city tour",
      "El Capitolio and Paseo del Prado",
      "Live Buena Vista-style music in neighborhood clubs"
    ],
    "tip": "Download offline maps (like Maps.me) before departure and carry cash (EUR/USD), as internet and card acceptance can be limited.",
    "image": "./assets/photos/havana.webp",
    "thumb": "./assets/photos/havana.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:DJI_0197_crp_wiki.jpg",
    "fallbackImg": "./assets/photos/havana.webp",
    "photoFact": "Old Havana's plazas preserve 16th–19th century Spanish baroque arches and fortresses."
  },
  {
    "id": "roma",
    "name": "Rome",
    "place": "Lazio — Italy",
    "region": "avrupa",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Rome",
    "lat": 41.9028,
    "lng": 12.4964,
    "zoom": 13,
    "mapQuery": "Colosseum, Rome, Italy",
    "tz": "Europe/Rome",
    "summary": "The Eternal City where ancient Roman arenas, Renaissance piazzas, and lively trattorias share every block.",
    "story": "Founded according to legend in 753 BCE on seven hills beside the Tiber River, Rome grew into the capital of a vast Mediterranean empire and later the center of the Renaissance and Vatican City. Nearly 3,000 years of layered architecture remain visible in the Colosseum, Pantheon, and Roman Forum.\n\nRome’s history can be read as a series of reused urban layers: ancient republican and imperial structures, early Christian basilicas, medieval neighbourhoods, Renaissance patronage and modern Italian institutions. The Pantheon, Forum and Colosseum are not isolated monuments; streets, aqueducts, churches and later buildings show how the city adapted earlier infrastructure over centuries. Vatican City is a separate sovereign state within the urban area.\n\nThe people and community life of Rome reflect Roman dialect, neighbourhood identities, Catholic institutions, migration and national government. Local cultural practices include: Festa de’ Noantri, religious processions, patronal observances and Roman food traditions. Regional food traditions include Carbonara & Cacio e Pepe, Supplì (fried risotto balls), Roman-style pizza al taglio, Artisanal Gelato.\n\nWork and livelihoods in the wider area include government, tourism, media, education, film, fashion, food and cultural institutions.",
    "highlights": [
      "Colosseum & Roman Forum",
      "The Pantheon's unreinforced concrete dome",
      "Vatican Museums & St. Peter's Basilica",
      "Trevi Fountain & Spanish Steps",
      "Evening dinner in Trastevere"
    ],
    "tip": "Book Colosseum and Vatican Museums tickets weeks ahead on official sites; carry a refillable bottle for Rome's free 'nasone' drinking fountains.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Italian",
    "flight": "~2 hr 40 min (from Istanbul)",
    "thumb": "./assets/photos/roma.webp",
    "image": "./assets/photos/roma.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg",
    "fallbackImg": "./assets/photos/roma.webp",
    "photoFact": "The Pantheon's 43.3-meter dome remains the world's largest unreinforced concrete dome."
  },
  {
    "id": "barselona",
    "name": "Barcelona",
    "place": "Catalonia — Spain",
    "region": "avrupa",
    "types": [
      "sehir",
      "sahil",
      "tarih"
    ],
    "wiki": "Barcelona",
    "lat": 41.3874,
    "lng": 2.1686,
    "zoom": 13,
    "mapQuery": "Sagrada Familia, Barcelona, Spain",
    "tz": "Europe/Madrid",
    "summary": "Antoni Gaudí's surrealist architecture, Gothic Quarter alleys, and golden Mediterranean beaches.",
    "story": "Originated as the Roman colony of Barcino in the 1st century BCE, Barcelona flourished as a medieval Mediterranean port before experiencing the Catalan Modernisme boom of the late 19th century, led by Antoni Gaudí.\n\nBarcelona’s urban form combines a medieval port city, the nineteenth-century Eixample expansion and modernist architecture associated with Antoni Gaudí. The grid plan of the Eixample was designed to improve light, ventilation and movement beyond the old walls. Catalan language and civic identity are part of everyday life, so the city is best understood as both a major Spanish metropolis and the capital of Catalonia.\n\nThe people and community life of Barcelona reflect Catalan and Spanish public life, migration, universities and strong neighbourhood associations. Local cultural practices include: La Mercè, Sant Jordi, Castells and neighbourhood festa majors. Regional food traditions include Pa amb tomàquet (tomato bread), Tapas & Patatas Bravas, Seafood Paella, Crema Catalana.\n\nWork and livelihoods in the wider area include tourism, design, logistics, education, trade, technology, publishing and manufacturing.",
    "highlights": [
      "La Sagrada Família basilica",
      "Park Güell mosaic terraces",
      "Gothic Quarter (Barri Gòtic)",
      "Casa Batlló & La Pedrera",
      "Barceloneta Beach & La Boqueria Market"
    ],
    "tip": "Reserve timed-entry tickets for Sagrada Família and Park Güell days in advance; guard valuables carefully on Las Ramblas and the metro.",
    "best": [
      5,
      6,
      9,
      10
    ],
    "bestText": "May–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Spanish, Catalan",
    "flight": "~3 hr 30 min (from Istanbul)",
    "thumb": "./assets/photos/barselona.webp",
    "image": "./assets/photos/barselona.webp",
    "credit": "https://en.wikipedia.org/wiki/Barcelona",
    "fallbackImg": "./assets/photos/barselona.webp",
    "photoFact": "La Sagrada Família has been under construction since 1882 using Gaudí's geometric models."
  },
  {
    "id": "londra",
    "name": "London",
    "place": "England — United Kingdom",
    "region": "avrupa",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "London",
    "lat": 51.5074,
    "lng": -0.1278,
    "zoom": 12,
    "mapQuery": "Tower Bridge, London, UK",
    "tz": "Europe/London",
    "summary": "Royal palaces, world-class free museums, West End theaters, and historic pubs along the River Thames.",
    "story": "Founded by the Romans as Londinium around 47 CE, London evolved into a global cultural and financial capital. From the medieval Tower of London to Victorian bridges and modern skyscrapers, every era lines the Thames.\n\nLondon grew from a Roman settlement beside the Thames into a medieval trading centre, imperial capital and global metropolis. Its urban form combines royal and parliamentary institutions, docklands, industrial districts, immigrant neighbourhoods and modern financial centres. The river remains a transport and landscape corridor, while boroughs have distinct local identities and histories.\n\nThe people and community life of London reflect Highly multilingual communities shaped by migration, neighbourhood histories and varied social needs. Local cultural practices include: Notting Hill Carnival, Lord Mayor’s Show, theatre, museum nights and local street festivals. Regional food traditions include Fish and Chips, Sunday Roast & Yorkshire Pudding, Full English Breakfast, Borough Market street eats.\n\nWork and livelihoods in the wider area include finance, government, media, education, culture, technology, tourism and professional services.",
    "highlights": [
      "Tower of London & Tower Bridge",
      "British Museum & National Gallery (free entry)",
      "Westminster Abbey & Big Ben",
      "Borough Market street food",
      "Hyde Park & Notting Hill"
    ],
    "tip": "Tap a contactless card or phone directly at Tube and bus readers; major national museums have free permanent collections.",
    "best": [
      5,
      6,
      7,
      8,
      9
    ],
    "bestText": "May–September",
    "currency": "Pound Sterling (GBP)",
    "language": "English",
    "flight": "~4 hr (from Istanbul)",
    "thumb": "./assets/photos/londra.webp",
    "image": "./assets/photos/londra.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:London_Skyline_%28125508655%29.jpeg",
    "fallbackImg": "./assets/photos/londra.webp",
    "photoFact": "Tower Bridge's bascules still lift ~800 times a year for tall river vessels."
  },
  {
    "id": "tokyo",
    "name": "Tokyo",
    "place": "Kanto — Japan",
    "region": "asya",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Tokyo",
    "lat": 35.6762,
    "lng": 139.6503,
    "zoom": 12,
    "mapQuery": "Shibuya Crossing, Tokyo, Japan",
    "tz": "Asia/Tokyo",
    "summary": "Neon-lit skyscrapers, serene centuries-old shrines, Michelin-starred ramen alleys, and unmatched rail precision.",
    "story": "Originally a quiet fishing village named Edo, it became Japan's political heart under the Tokugawa Shogunate in 1603 and was renamed Tokyo ('Eastern Capital') in 1868. Rebuilt after earthquakes and wartime devastation, it is now the world's most populous metropolis.\n\nTokyo grew from the Edo shogunate’s castle town into one of the world’s largest metropolitan regions. The city’s form was repeatedly reshaped by the 1923 Great Kantō earthquake, wartime destruction, post-war reconstruction and rapid economic growth. Neighbourhoods such as Asakusa, Ueno, Shibuya and the eastern waterfront each reflect different eras and local functions.\n\nThe people and community life of Tokyo reflect Residents from across Japan and international communities; ward and neighbourhood identities. Local cultural practices include: Sanja Matsuri, Kanda Matsuri, Sumida fireworks and New Year shrine visits. Regional food traditions include Edomae Sushi, Tonkotsu & Shoyu Ramen, Tempura & Yakitori, Matcha & Wagashi sweets.\n\nWork and livelihoods in the wider area include finance, electronics, automotive design, media, research, transport, retail and services.",
    "highlights": [
      "Shibuya Crossing & Meiji Jingu Shrine",
      "Senso-ji Temple in historic Asakusa",
      "Shinjuku alleys & observation decks",
      "Tsukiji Outer Market & Toyosu",
      "Akihabara & teamLab digital art"
    ],
    "tip": "Add a digital Suica or PASMO card to your phone wallet for effortless subway, train, and convenience-store payments.",
    "best": [
      3,
      4,
      5,
      10,
      11
    ],
    "bestText": "March–May, October–November",
    "currency": "Japanese Yen (JPY)",
    "language": "Japanese",
    "flight": "~11 hr 30 min (direct from Istanbul)",
    "thumb": "./assets/photos/tokyo.webp",
    "image": "./assets/photos/tokyo.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Skyscrapers_of_Shinjuku_2009_January.jpg",
    "fallbackImg": "./assets/photos/tokyo.webp",
    "photoFact": "Shibuya Crossing sees up to 3,000 pedestrians cross during a single green light cycle."
  },
  {
    "id": "bangkok",
    "name": "Bangkok",
    "place": "Central Thailand — Thailand",
    "region": "asya",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Bangkok",
    "lat": 13.7563,
    "lng": 100.5018,
    "zoom": 12,
    "mapQuery": "Grand Palace, Bangkok, Thailand",
    "tz": "Asia/Bangkok",
    "summary": "Gilded Buddhist temples, bustling floating markets, river ferries, and world-famous street food.",
    "story": "Established as Siam's capital in 1782 by King Rama I along the Chao Phraya River, Bangkok blends ornate royal complexes like the Grand Palace and Wat Arun with skytrains, night markets, and spicy street-side kitchens.\n\nBangkok grew along the Chao Phraya River and a network of canals that linked royal compounds, temples, markets and neighbourhoods. Its role as the capital of Siam from the late eighteenth century shaped monumental architecture and trade. Modern expressways, rail lines and towers now sit beside older waterways, showing how the city has continually adapted to floods, commerce and population growth.\n\nThe people and community life of Bangkok reflect Regional migration, Thai and Chinese-Thai communities, migrant workers and urban networks. Local cultural practices include: Songkran, Loy Krathong, temple fairs, spirit-house practices and street-food culture. Regional food traditions include Pad Thai, Tom Yum Goong, Som Tum (papaya salad), Mango Sticky Rice.\n\nWork and livelihoods in the wider area include commerce, tourism, government, logistics, food services, manufacturing and finance.",
    "highlights": [
      "The Grand Palace & Wat Phra Kaew",
      "Wat Arun (Temple of Dawn) at sunset",
      "Chao Phraya express river boat",
      "Chatuchak Weekend Market & Yaowarat Chinatown",
      "Wat Pho reclining Buddha"
    ],
    "tip": "Use the BTS Skytrain, MRT, and river boats to bypass heavy road traffic; cover shoulders and knees when entering royal temples.",
    "best": [
      11,
      12,
      1,
      2
    ],
    "bestText": "November–February (cool dry season)",
    "currency": "Thai Baht (THB)",
    "language": "Thai",
    "flight": "~9 hr 30 min (direct from Istanbul)",
    "thumb": "./assets/photos/bangkok.webp",
    "image": "./assets/photos/bangkok.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:4Y1A1159_Bangkok_%2833536795515%29.jpg",
    "fallbackImg": "./assets/photos/bangkok.webp",
    "photoFact": "Wat Arun's spires are inlaid with millions of colorful glazed porcelain shards."
  },
  {
    "id": "bali",
    "name": "Bali",
    "place": "Lesser Sunda Islands — Indonesia",
    "region": "asya",
    "types": [
      "sahil",
      "doga",
      "tarih",
      "ada"
    ],
    "wiki": "Bali",
    "lat": -8.4095,
    "lng": 115.1889,
    "zoom": 10,
    "mapQuery": "Ubud, Bali, Indonesia",
    "tz": "Asia/Makassar",
    "summary": "Emerald rice terraces, volcanic peaks, clifftop Hindu sea temples, and surf-friendly Indian Ocean beaches.",
    "story": "Known as the Island of the Gods, Bali preserves a distinct Hindu-Balinese culture shaped by centuries of maritime trade and volcanic fertility. From Ubud's misty jungles to Uluwatu's dramatic sea cliffs, every village centers around community temples.\n\nBali is an island in Indonesia with a distinctive Hindu cultural landscape, volcanic interior and coastal settlements. Its temples, irrigation networks and rice terraces are connected through the subak system, which organises water sharing among farming communities. The island is more than a resort strip: upland villages, market towns, ceremonial spaces and fishing communities all shape its identity.\n\nThe people and community life of Bali reflect Balinese Hindu communities, subak irrigation associations, migrants and international residents. Local cultural practices include: Galungan, Kuningan, Nyepi, temple odalan ceremonies and offerings. Regional food traditions include Nasi Goreng, Babi Guling / Ayam Betutu, Sate Lilit, Fresh tropical smoothie bowls.\n\nWork and livelihoods in the wider area include tourism, rice and coffee farming, crafts, food services, construction and small businesses.",
    "highlights": [
      "Tegallalang Rice Terraces & Ubud",
      "Uluwatu Temple & Kecak fire dance at sunset",
      "Nusa Penida's Kelingking Cliff",
      "Mount Batur sunrise volcano trek",
      "Tanah Lot sea temple"
    ],
    "tip": "Drink only bottled or filtered water and stay on paved paths around rice terraces; traffic between south beaches and Ubud takes longer than distances suggest.",
    "best": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "bestText": "April–October (dry season)",
    "currency": "Indonesian Rupiah (IDR)",
    "language": "Indonesian, Balinese",
    "flight": "~13 hr (direct/1-stop from Istanbul)",
    "thumb": "./assets/photos/bali.webp",
    "image": "./assets/photos/bali.webp",
    "credit": "https://en.wikipedia.org/wiki/Bali",
    "fallbackImg": "./assets/photos/bali.webp",
    "photoFact": "Bali's 1,000-year-old Subak rice-terrace irrigation system is a UNESCO World Heritage network."
  },
  {
    "id": "kahire",
    "name": "Cairo & Giza",
    "place": "Lower Egypt — Egypt",
    "region": "afrika",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Cairo",
    "lat": 30.0444,
    "lng": 31.2357,
    "zoom": 11,
    "mapQuery": "Pyramids of Giza, Egypt",
    "tz": "Africa/Cairo",
    "summary": "The Great Pyramids and Sphinx standing at the edge of the Sahara beside the historic Nile metropolis of Cairo.",
    "story": "Anchored by the Nile River just south of the ancient capital Memphis, modern Cairo was founded by the Fatimid dynasty in 969 CE. Just outside the city rise the 4,500-year-old Giza Pyramids—the last surviving Wonder of the Ancient World.\n\nCairo is a layered metropolis beside the Nile, with Pharaonic, Coptic Christian, Islamic and modern districts. Historic Cairo grew as a centre of trade, learning and religious life; mosques, madrasas, hammams, churches and markets remain integrated into active neighbourhoods. Giza’s pyramids lie on the desert edge beyond the dense city, so the archaeological plateau and urban Cairo are connected but distinct experiences.\n\nThe people and community life of Cairo & Giza reflect Arabic-speaking metropolitan communities, religious institutions, education and family networks. Local cultural practices include: Ramadan lanterns, Eid, Coptic Christian festivals, Sufi celebrations and traditional music. Regional food traditions include Koshari (lentil, rice & pasta dish), Ful Medames, Ta'ameya (Egyptian falafel), Kunafa.\n\nWork and livelihoods in the wider area include government, trade, manufacturing, transport, education, media, construction and tourism.",
    "highlights": [
      "Great Pyramids of Giza & the Sphinx",
      "Grand Egyptian Museum & Tahrir Museum",
      "Khan el-Khalili historic bazaar",
      "Citadel of Saladin & Mosque of Muhammad Ali",
      "Sunset felucca sail on the Nile"
    ],
    "tip": "Visit Giza right at opening (8:00 AM) to beat midday desert heat and crowds; agree on taxi or ride-app fares beforehand.",
    "best": [
      10,
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "October–April",
    "currency": "Egyptian Pound (EGP)",
    "language": "Arabic",
    "flight": "~2 hr 15 min (direct from Istanbul)",
    "thumb": "./assets/photos/kahire.webp",
    "image": "./assets/photos/kahire.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Cairo_From_Tower_%28cropped%29.jpg",
    "fallbackImg": "./assets/photos/kahire.webp",
    "photoFact": "The Great Pyramid of Giza was the tallest human-made structure on Earth for 3,800 years."
  },
  {
    "id": "new-york",
    "name": "New York City",
    "place": "New York — United States",
    "region": "amerika",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "New York City",
    "lat": 40.7128,
    "lng": -74.006,
    "zoom": 12,
    "mapQuery": "Manhattan, New York City, USA",
    "tz": "America/New_York",
    "summary": "Iconic skyline, Central Park, Broadway theaters, and five boroughs packed with global neighborhoods.",
    "story": "Settled by the Dutch as New Amsterdam in 1624 on Lenape homeland and renamed New York in 1664, the city became America's primary gateway for millions of immigrants arriving past the Statue of Liberty.\n\nNew York City grew from a Dutch colonial port into a major immigration gateway and financial, cultural and media centre. Its five boroughs have distinct histories, from Manhattan’s dense commercial core to Brooklyn’s neighbourhoods, Queens’ linguistic diversity, the Bronx’s music history and Staten Island’s suburban and maritime landscapes. The city’s skyline is visible, but its identity is built at street level.\n\nThe people and community life of New York City reflect Multilingual boroughs shaped by migration, long-standing communities and different local histories. Local cultural practices include: West Indian American Day Carnival, Lunar New Year, Pride and neighbourhood street fairs. Regional food traditions include New York-style pizza slice, Bagels with lox & cream cheese, Pastrami on rye, Cheesecake.\n\nWork and livelihoods in the wider area include finance, media, technology, health, education, fashion, culture, logistics and tourism.",
    "highlights": [
      "Central Park & Metropolitan Museum of Art",
      "Brooklyn Bridge walk at sunrise",
      "Statue of Liberty & Ellis Island",
      "Top of the Rock / Summit One Vanderbilt",
      "Greenwich Village, SoHo & Broadway"
    ],
    "tip": "Tap contactless credit/debit cards or Apple/Google Pay directly at subway turnstiles (OMNY); no MetroCard needed.",
    "best": [
      4,
      5,
      6,
      9,
      10,
      12
    ],
    "bestText": "April–June, September–October, December",
    "currency": "US Dollar (USD)",
    "language": "English",
    "flight": "~10 hr 45 min (direct from Istanbul)",
    "thumb": "./assets/photos/new-york.webp",
    "image": "./assets/photos/new-york.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg",
    "fallbackImg": "./assets/photos/new-york.webp",
    "photoFact": "Central Park covers 843 acres—larger than the entire principality of Monaco."
  },
  {
    "id": "rio",
    "name": "Rio de Janeiro",
    "place": "Rio de Janeiro — Brazil",
    "region": "amerika",
    "types": [
      "sahil",
      "doga",
      "sehir"
    ],
    "wiki": "Rio de Janeiro",
    "lat": -22.9068,
    "lng": -43.1729,
    "zoom": 12,
    "mapQuery": "Christ the Redeemer, Rio de Janeiro, Brazil",
    "tz": "America/Sao_Paulo",
    "summary": "Granite peaks, rainforests inside city limits, samba rhythms, and the sweeping curves of Copacabana and Ipanema.",
    "story": "Portuguese explorers named Guanabara Bay 'River of January' in 1502. Framed by dramatic granite monoliths like Sugarloaf Mountain and Corcovado, Rio served as Brazil's capital for nearly two centuries.\n\nRio de Janeiro occupies a dramatic setting between granite mountains, Atlantic beaches, forests and Guanabara Bay. Its history includes Portuguese colonial rule, slavery, imperial government and the growth of a modern Brazilian metropolis. Samba, Carnival and football are important symbols, but the city’s culture also comes from neighbourhood communities, Afro-Brazilian traditions and everyday life in its many districts.\n\nThe people and community life of Rio de Janeiro reflect Afro-Brazilian, Indigenous, Portuguese and migrant histories, samba schools and neighbourhood life. Local cultural practices include: Carnival, samba-school rehearsals, Festa de Iemanjá and June festivals. Regional food traditions include Feijoada (black bean stew), Pão de Queijo (cheese bread), Churrasco BBQ, Açaí bowls & Caipirinha.\n\nWork and livelihoods in the wider area include tourism, oil and gas services, port activity, media, culture, education and retail.",
    "highlights": [
      "Christ the Redeemer atop Corcovado",
      "Sugarloaf Mountain cable car at sunset",
      "Copacabana & Ipanema beaches",
      "Escadaria Selarón & Santa Teresa",
      "Tijuca Urban Rainforest"
    ],
    "tip": "Leave expensive jewelry and extra cards at your hotel when visiting beaches, and check cloud cover before riding up to Christ the Redeemer.",
    "best": [
      4,
      5,
      6,
      8,
      9,
      10
    ],
    "bestText": "April–October (cooler & drier)",
    "currency": "Brazilian Real (BRL)",
    "language": "Portuguese",
    "flight": "~14 hr 30 min+ (via São Paulo)",
    "thumb": "./assets/photos/rio.webp",
    "image": "./assets/photos/rio.webp",
    "credit": "https://en.wikipedia.org/wiki/Rio%20de%20Janeiro",
    "fallbackImg": "./assets/photos/rio.webp",
    "photoFact": "Christ the Redeemer's soapstone mosaic surface resists rain, heat, and lightning strikes."
  },
  {
    "id": "sidney",
    "name": "Sydney",
    "place": "New South Wales — Australia",
    "region": "okyanusya",
    "types": [
      "sahil",
      "sehir",
      "doga"
    ],
    "wiki": "Sydney",
    "lat": -33.8688,
    "lng": 151.2093,
    "zoom": 12,
    "mapQuery": "Sydney Opera House, Australia",
    "tz": "Australia/Sydney",
    "summary": "Sail-shaped Opera House, golden surf beaches like Bondi, and scenic harbor ferries.",
    "story": "Established on the ancestral lands of the Gadigal people in 1788 around one of the world's largest natural harbors, Sydney grew into a sunlit Pacific metropolis famous for its coastal walks and harbor architecture.\n\nSydney’s harbour is a natural drowned river valley with deep inlets and headlands, and it has been central to the city’s development as a port. The city stands on Gadigal and other Aboriginal lands, with deep Indigenous histories predating British colonisation in 1788. The Opera House and Harbour Bridge are modern landmarks, but coastal walks, suburbs and cultural centres reveal a much larger urban region.\n\nThe people and community life of Sydney reflect Aboriginal and Torres Strait Islander histories alongside a highly multicultural urban population. Local cultural practices include: Vivid Sydney, Lunar New Year, Aboriginal cultural events and surf-club traditions. Regional food traditions include Flat White coffee, Sydney Rock Oysters, Meat Pies, Pavlova.\n\nWork and livelihoods in the wider area include finance, education, technology, media, health, port logistics, tourism and professional services.",
    "highlights": [
      "Sydney Opera House & Circular Quay",
      "Bondi to Coogee coastal cliff walk",
      "Ferry ride to Manly Beach",
      "Sydney Harbour Bridge & The Rocks",
      "Blue Mountains day trip"
    ],
    "tip": "Use a contactless bank card on ferries, trains, and light rail—the public ferry to Manly doubles as a budget harbor cruise.",
    "best": [
      9,
      10,
      11,
      3,
      4
    ],
    "bestText": "September–November, March–April",
    "currency": "Australian Dollar (AUD)",
    "language": "English",
    "flight": "~19 hr+ (1-stop from Istanbul)",
    "thumb": "./assets/photos/sidney.webp",
    "image": "./assets/photos/sidney.webp",
    "credit": "https://en.wikipedia.org/wiki/Sydney",
    "fallbackImg": "./assets/photos/sidney.webp",
    "photoFact": "Sydney Opera House's sail roofs are covered with over 1 million self-cleaning Swedish tiles."
  },
  {
    "id": "seul",
    "name": "Seoul",
    "place": "Capital Area — South Korea",
    "region": "asya",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Seoul",
    "lat": 37.5665,
    "lng": 126.978,
    "zoom": 12,
    "mapQuery": "Gyeongbokgung Palace, Seoul, South Korea",
    "tz": "Asia/Seoul",
    "summary": "Joseon-era royal palaces, traditional hanok villages, 24-hour street food markets, and futuristic design.",
    "story": "Chosen as the capital of the Joseon Dynasty in 1394, Seoul wraps around mountain peaks and the Han River. Historic wooden palaces sit minutes away from high-tech districts like Gangnam and Dongdaemun.\n\nSeoul developed along the Han River and became the capital of Joseon in the fourteenth century. Palace compounds, city walls and Confucian institutions sit alongside Japanese-colonial-era buildings, post-war reconstruction and contemporary high-rise districts. The city’s rapid transformation after the Korean War is visible in its transport, housing and commercial architecture, but historic neighbourhoods remain active communities.\n\nThe people and community life of Seoul reflect Korean-speaking capital region with internal migration, international residents and varied districts. Local cultural practices include: Chuseok, Seollal, lantern festivals, palace ceremonies and neighbourhood market traditions. Regional food traditions include Korean BBQ (Samgyeopsal), Bibimbap, Tteokbokki & Kimchi Jjigae, Bingsu shaved ice.\n\nWork and livelihoods in the wider area include technology, electronics, finance, education, media, retail, government and cultural exports.",
    "highlights": [
      "Gyeongbokgung Palace & changing of the guard",
      "Bukchon Hanok Village",
      "Gwangjang Market street food",
      "N Seoul Tower on Namsan Mountain",
      "Cheonggyecheon Stream & Myeongdong"
    ],
    "tip": "Pick up a T-money or Climate Card at the airport for subways and buses, and use Naver Map or KakaoMap instead of Google Maps for walking directions.",
    "best": [
      4,
      5,
      9,
      10,
      11
    ],
    "bestText": "April–May, September–November",
    "currency": "South Korean Won (KRW)",
    "language": "Korean",
    "flight": "~10 hr (direct from Istanbul)",
    "thumb": "./assets/photos/seul.webp",
    "image": "./assets/photos/seul.webp",
    "credit": "https://en.wikipedia.org/wiki/Seoul",
    "fallbackImg": "./assets/photos/seul.webp",
    "photoFact": "Traditional Korean hanok roofs curve upward ('cheoma') to admit low winter sun and block summer glare."
  },
  {
    "id": "prag",
    "name": "Prague",
    "place": "Bohemia — Czechia",
    "region": "avrupa",
    "types": [
      "sehir",
      "tarih"
    ],
    "wiki": "Prague",
    "lat": 50.0755,
    "lng": 14.4378,
    "zoom": 13,
    "mapQuery": "Charles Bridge, Prague, Czechia",
    "tz": "Europe/Prague",
    "summary": "The 'City of a Hundred Spires' with Gothic bridges, hilltop castles, and medieval astronomical clocks.",
    "story": "Founded in the 9th century along the Vltava River and flourishing under Emperor Charles IV in the 14th century, Prague escaped major World War II destruction, leaving its Baroque and Gothic core remarkably intact.\n\nPrague developed around the Vltava River and became a political and cultural centre of the Bohemian kingdom and later the Habsburg lands. Gothic, Renaissance, Baroque and modern architecture coexist in the historic centre, while twentieth-century events—from the founding of Czechoslovakia to Nazi occupation, communist rule and the Velvet Revolution—shaped its civic identity.\n\nThe people and community life of Prague reflect Czech language, literature, university life, Jewish and German-speaking histories and Bohemian heritage. Local cultural practices include: Christmas and Easter markets, Prague Spring, neighbourhood events and café culture. Regional food traditions include Svíčková (beef in cream sauce), Goulash with bread dumplings, Trdelník chimney cake, Czech pilsner.\n\nWork and livelihoods in the wider area include tourism, public administration, education, technology, engineering, manufacturing and creative work.",
    "highlights": [
      "Charles Bridge at sunrise",
      "Prague Castle & St. Vitus Cathedral",
      "Old Town Square & Astronomical Clock",
      "Malá Strana & Petřín Hill",
      "Historic Jewish Quarter (Josefov)"
    ],
    "tip": "Cross Charles Bridge at dawn to have the statues to yourself, and validate tram/metro tickets immediately upon boarding.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Czech Koruna (CZK)",
    "language": "Czech",
    "flight": "~2 hr 45 min (direct from Istanbul)",
    "thumb": "./assets/photos/prag.webp",
    "image": "./assets/photos/prag.webp",
    "credit": "https://en.wikipedia.org/wiki/Prague",
    "fallbackImg": "./assets/photos/prag.webp",
    "photoFact": "Prague's Astronomical Clock has kept ticking since 1410—the oldest working clock of its kind."
  },
  {
    "id": "dubrovnik",
    "name": "Dubrovnik",
    "place": "Dalmatia — Croatia",
    "region": "avrupa",
    "types": [
      "sahil",
      "sehir",
      "tarih"
    ],
    "wiki": "Dubrovnik",
    "lat": 42.6507,
    "lng": 18.0944,
    "zoom": 14,
    "mapQuery": "Old Town, Dubrovnik, Croatia",
    "tz": "Europe/Zagreb",
    "summary": "Terracotta rooftops encircled by massive 16th-century stone walls jutting into the clear Adriatic Sea.",
    "story": "Founded in the 7th century and famed as the independent maritime Republic of Ragusa, Dubrovnik prospered through diplomacy and sea trade. Its limestone Stradun promenade and fortresses form a UNESCO World Heritage site.\n\nDubrovnik, historically Ragusa, was a maritime republic whose prosperity relied on diplomacy, shipping and trade across the Adriatic and Mediterranean. Its walls and stone streets are not merely a film set: they enclose a living historic city with churches, homes, shops and municipal services. The 1990s war left damage that has since been repaired, but memory of the siege remains part of local history.\n\nThe people and community life of Dubrovnik reflect Dalmatian regional identity, Croatian language, maritime history and seasonal workers. Local cultural practices include: Feast of Saint Blaise, klapa singing, seafood cuisine and maritime events. Regional food traditions include Black Cuttlefish Risotto, Peka slow-cooked meat/octopus, Ston Oysters, Rožata custard.\n\nWork and livelihoods in the wider area include tourism, maritime services, hospitality, food businesses and heritage management.",
    "highlights": [
      "Walking the complete 2 km City Walls",
      "Cable car up Mount Srđ at sunset",
      "Kayaking around Lokrum Island & sea caves",
      "Stradun & Rector's Palace",
      "Banje Beach & Fort Lovrijenac"
    ],
    "tip": "Walk the City Walls right at 8:00 AM opening to avoid midday sun and cruise-ship crowds; the Dubrovnik Pass often pays for itself.",
    "best": [
      5,
      6,
      9,
      10
    ],
    "bestText": "May–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Croatian",
    "flight": "~2 hr (direct from Istanbul)",
    "thumb": "./assets/photos/dubrovnik.webp",
    "image": "./assets/photos/dubrovnik.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg",
    "fallbackImg": "./assets/photos/dubrovnik.webp",
    "photoFact": "Dubrovnik's 2-km stone walls never fell to a siege during the Republic of Ragusa."
  },
  {
    "id": "amalfi",
    "name": "Amalfi Coast",
    "place": "Campania — Italy",
    "region": "avrupa",
    "types": [
      "sahil",
      "doga"
    ],
    "wiki": "Amalfi Coast",
    "lat": 40.6333,
    "lng": 14.6029,
    "zoom": 11,
    "mapQuery": "Positano, Amalfi Coast, Italy",
    "tz": "Europe/Rome",
    "summary": "Pastel cliffside villages, terraced lemon groves, and dramatic turquoise coves along southern Italy's coast.",
    "story": "Once the seat of the medieval Maritime Republic of Amalfi, this 50-kilometer UNESCO-listed coastline clings to steep Lattari Mountains plunging straight into the Tyrrhenian Sea.\n\nThe Amalfi Coast is a cultural landscape, not a string of unrelated viewpoints. Towns such as Amalfi, Ravello and Positano developed around steep slopes, small harbours, terraced cultivation and maritime trade. The dramatic road follows a narrow coastal shelf, while historic stairways connect buildings to orchards and churches above the shore. The scenery is the result of both geology and long human adaptation: terraces, retaining walls and settlements make the difficult terrain usable.\n\nThe people and community life of Amalfi Coast reflect Campania village identities, family businesses, fishing, farming and seasonal tourism. Local cultural practices include: Feast of Saint Andrew, religious processions, lemon cultivation and local food traditions. Regional food traditions include Scialatielli ai frutti di mare, Sfogliatella pastries, Caprese salad, Limoncello.\n\nWork and livelihoods in the wider area include tourism, hospitality, restaurants, ferries, lemon growing, olive oil and small crafts.",
    "highlights": [
      "Positano's vertical pastel streets",
      "Ravello's clifftop Villa Cimbrone gardens",
      "Hiking the Path of the Gods (Sentiero degli Dei)",
      "Amalfi Cathedral & lemon groves",
      "Boat trip to Capri & the Emerald Grotto"
    ],
    "tip": "Skip driving the narrow coastal road in summer—use SITA buses and coastal ferries between Salerno, Amalfi, and Positano.",
    "best": [
      5,
      6,
      9,
      10
    ],
    "bestText": "May–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Italian",
    "flight": "~2 hr 20 min (to Naples + 1.5 hr transfer)",
    "thumb": "./assets/photos/amalfi.webp",
    "image": "./assets/photos/amalfi.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg",
    "fallbackImg": "./assets/photos/amalfi.webp",
    "photoFact": "Steep Amalfi cliffside terraces were built by hand to cultivate fragrant 'Sfusato' lemons."
  },
  {
    "id": "galapagos",
    "name": "Galápagos Islands",
    "place": "Galápagos Province — Ecuador",
    "region": "amerika",
    "types": [
      "ada",
      "doga",
      "sahil"
    ],
    "wiki": "Galápagos_Islands",
    "lat": -0.9538,
    "lng": -90.9656,
    "zoom": 8,
    "mapQuery": "Galapagos Islands, Ecuador",
    "tz": "Pacific/Galapagos",
    "summary": "Volcanic Pacific archipelago famed for fearless giant tortoises, marine iguanas, and evolutionary history.",
    "story": "Formed by a mantle plume beneath the Nazca Plate, the Galápagos Islands inspired Charles Darwin's theory of natural selection in 1835. Strict conservation limits protect 97% of the land as a national park.\n\nThe Galápagos Islands are oceanic volcanic islands whose isolation helped produce a remarkable number of endemic species. Their ecosystems are not interchangeable with mainland Ecuador: marine currents, island age and habitat differences influence which animals and plants live where. The islands are also inhabited communities, and conservation rules shape travel, fishing, settlement and research.\n\nThe people and community life of Galápagos Islands reflect Spanish-speaking Ecuadorian communities, long-established island families and conservation workers. Local cultural practices include: Conservation education, maritime traditions, island anniversaries and biosecurity practices. Regional food traditions include Fresh Ceviche, Encebollado fish stew, Bolón de verde (plantain dumplings).\n\nWork and livelihoods in the wider area include tourism, fisheries, conservation research, park services and local island businesses.",
    "highlights": [
      "Giant tortoises in Santa Cruz highlands",
      "Snorkeling with sea lions & penguins at Kicker Rock",
      "Marine iguanas on Fernandina & Isabela",
      "Blue-footed boobies on North Seymour",
      "Tortuga Bay white-sand beach"
    ],
    "tip": "Carry USD cash for the national park entry fee and inter-island ferries; never touch or feed wildlife and keep a 2-meter distance.",
    "best": [
      12,
      1,
      2,
      3,
      4,
      5
    ],
    "bestText": "December–May (warm & calm seas)",
    "currency": "US Dollar (USD)",
    "language": "Spanish",
    "flight": "~18 hr+ (via Quito or Guayaquil)",
    "thumb": "./assets/photos/galapagos.webp",
    "image": "./assets/photos/galapagos.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Lobo_marino_%28Zalophus_californianus_wollebaeki%29%2C_Punta_Pitt%2C_isla_de_San_Crist%C3%B3bal%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-24%2C_DD_11.JPG",
    "fallbackImg": "./assets/photos/galapagos.webp",
    "photoFact": "Galápagos marine iguanas are the world's only sea-foraging lizards."
  },
  {
    "id": "jokulsarlon",
    "name": "Jökulsárlón & Diamond Beach",
    "place": "Vatnajökull — Iceland",
    "region": "avrupa",
    "types": [
      "doga",
      "sahil"
    ],
    "wiki": "Jökulsárlón",
    "lat": 64.0784,
    "lng": -16.2306,
    "zoom": 11,
    "mapQuery": "Jokulsarlon Glacier Lagoon, Iceland",
    "tz": "Atlantic/Reykjavik",
    "summary": "Luminous blue icebergs drifting from Europe's largest glacier onto a volcanic black-sand beach.",
    "story": "As the Breiðamerkurjökull outlet glacier of Vatnajökull retreats, massive icebergs calve into Jökulsárlón lagoon and wash ashore on adjacent Diamond Beach, glistening like cut glass.\n\nJökulsárlón is a glacial lagoon at the edge of Vatnajökull, where icebergs break from a retreating glacier tongue and drift towards the sea. The lagoon’s shape and ice conditions change over time, making it a visible example of a dynamic glacial environment. Diamond Beach is nearby, but the ice fragments there are natural and temporary rather than fixed sculptures.\n\nThe people and community life of Jökulsárlón & Diamond Beach reflect Southeast Iceland’s dispersed communities, farming families and coastal workers. Local cultural practices include: Icelandic maritime and literary heritage, seasonal gatherings and local community events. Regional food traditions include Langoustine lobster soup (Höfn), Icelandic lamb, Rye bread & smoked trout.\n\nWork and livelihoods in the wider area include glacier tourism, guiding, transport, farming, fishing and small rural accommodation.",
    "highlights": [
      "Zodiac boat tour among drifting icebergs",
      "Diamond Beach black volcanic sand & ice",
      "Vatnajökull crystal ice caves (winter)",
      "Spotting harbor seals in the lagoon",
      "Nearby Skaftafell waterfalls"
    ],
    "tip": "Never climb onto floating or beached icebergs—they roll unexpectedly and Atlantic waves can pull you out.",
    "best": [
      6,
      7,
      8,
      9,
      11,
      12
    ],
    "bestText": "June–September (boats), November–March (ice caves)",
    "currency": "Icelandic Króna (ISK)",
    "language": "Icelandic, English",
    "flight": "~6 hr+ (to Reykjavík + 5 hr drive)",
    "thumb": "./assets/photos/jokulsarlon.webp",
    "image": "./assets/photos/jokulsarlon.webp",
    "credit": "https://en.wikipedia.org/wiki/J%C3%B6kuls%C3%A1rl%C3%B3n",
    "fallbackImg": "./assets/photos/jokulsarlon.webp",
    "photoFact": "Some icebergs floating in Jökulsárlón contain 1,000-year-old compressed glacier ice."
  },
  {
    "id": "zanzibar",
    "name": "Zanzibar",
    "place": "Zanzibar Archipelago — Tanzania",
    "region": "afrika",
    "types": [
      "ada",
      "sahil",
      "tarih"
    ],
    "wiki": "Zanzibar",
    "lat": -6.1659,
    "lng": 39.2026,
    "zoom": 10,
    "mapQuery": "Stone Town, Zanzibar, Tanzania",
    "tz": "Africa/Dar_es_Salaam",
    "summary": "Spice-scented Stone Town alleys, Swahili carved doors, and powdery Indian Ocean sandbars.",
    "story": "A historic crossroads of Swahili, Arab, Persian, and Indian maritime trade, Zanzibar's UNESCO-listed Stone Town pairs coral-stone mansions with some of East Africa's clearest turquoise lagoons.\n\nZanzibar’s Stone Town reflects centuries of Swahili coastal life and Indian Ocean exchange among African, Arab, Persian, Indian and European communities. The island’s history includes sultanate rule, plantation economies, the slave trade and the 1964 revolution. Clove cultivation and maritime trade shaped settlement patterns, while fishing villages and inland farms remain important beyond the historic waterfront.\n\nThe people and community life of Zanzibar reflect Swahili language and coastal culture, Muslim communities and Indian Ocean trade histories. Local cultural practices include: Mwaka Kogwa, Eid, taarab music, dhow sailing and spice-growing traditions. Regional food traditions include Zanzibar Pizza (Forodhani), Urojo (Zanzibar Mix), Spiced octopus curry, Fresh sugarcane juice.\n\nWork and livelihoods in the wider area include tourism, spice farming, fishing, seaweed cultivation, trade and transport.",
    "highlights": [
      "Stone Town's carved wooden doors & Forodhani market",
      "Nungwi & Kendwa white-sand beaches",
      "Jozani Forest red colobus monkeys",
      "Mnemba Atoll snorkeling & dhow sails",
      "Spice farm tour"
    ],
    "tip": "Tides on the east coast (Paje/Jambiani) recede dramatically—plan swimming at high tide or stay in Nungwi/Kendwa for all-day deep water.",
    "best": [
      6,
      7,
      8,
      9,
      10,
      1,
      2
    ],
    "bestText": "June–October, January–February",
    "currency": "Tanzanian Shilling (TZS), USD accepted",
    "language": "Swahili, English",
    "flight": "~7 hr 30 min (direct from Istanbul)",
    "thumb": "./assets/photos/zanzibar.webp",
    "image": "./assets/photos/zanzibar.webp",
    "credit": "https://en.wikipedia.org/wiki/Zanzibar",
    "fallbackImg": "./assets/photos/zanzibar.webp",
    "photoFact": "Stone Town's carved wooden doors display brass spikes—an Indian-inspired design tradition."
  },
  {
    "id": "serengeti",
    "name": "Serengeti National Park",
    "place": "Northern Tanzania — Tanzania",
    "region": "afrika",
    "types": [
      "doga"
    ],
    "wiki": "Serengeti",
    "lat": -2.3333,
    "lng": 34.8333,
    "zoom": 8,
    "mapQuery": "Serengeti National Park, Tanzania",
    "tz": "Africa/Dar_es_Salaam",
    "summary": "Endless savanna plains hosting the Great Migration of over a million wildebeest and Africa's Big Five.",
    "story": "Derived from the Maasai word 'Siringet' ('endless plains'), Serengeti's volcanic grasslands support the largest terrestrial mammal migration on Earth alongside granite kopjes where lions bask.\n\nThe Serengeti is a large savanna ecosystem whose wildlife movements follow rainfall, grass growth and access to water across Tanzania and Kenya. The famous wildebeest migration is a dynamic ecological process rather than a fixed annual parade with guaranteed dates. Grassland, riverine forest and woodland each support different species, and the ecosystem extends beyond the national park boundary.\n\nThe people and community life of Serengeti National Park reflect Maasai and other northern Tanzanian communities with varied pastoral and farming histories. Local cultural practices include: Pastoral knowledge, livestock traditions, oral storytelling and community ceremonies. Regional food traditions include Nyama Choma (grilled meat), Ugali & Sukuma Wiki, Tanzanian spiced chai.\n\nWork and livelihoods in the wider area include wildlife tourism, guiding, conservation, park services, livestock keeping and agriculture.",
    "highlights": [
      "Witnessing the Great Migration river crossings",
      "Sunrise hot air balloon safari over the plains",
      "Big Five game drives (lion, leopard, elephant, buffalo, rhino)",
      "Combining with Ngorongoro Crater",
      "Stargazing from tented safari camps"
    ],
    "tip": "Book Mara River crossing safaris (July–September) or calving season in Ndutu (January–March) up to a year in advance.",
    "best": [
      1,
      2,
      6,
      7,
      8,
      9,
      10
    ],
    "bestText": "June–October (dry), January–March (calving)",
    "currency": "Tanzanian Shilling (TZS), USD widely used",
    "language": "Swahili, English",
    "flight": "~7 hr 30 min (to Kilimanjaro + bush flight/drive)",
    "thumb": "./assets/photos/serengeti.webp",
    "image": "./assets/photos/serengeti.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG",
    "fallbackImg": "./assets/photos/serengeti.webp",
    "photoFact": "Over 1.5 million wildebeest and 250,000 zebras migrate annually across the Serengeti."
  },
  {
    "id": "yosemite",
    "name": "Yosemite National Park",
    "place": "Sierra Nevada, California — United States",
    "region": "amerika",
    "types": [
      "doga"
    ],
    "wiki": "Yosemite_National_Park",
    "lat": 37.8651,
    "lng": -119.5383,
    "zoom": 10,
    "mapQuery": "Yosemite Valley, California, USA",
    "tz": "America/Los_Angeles",
    "summary": "Glacier-carved granite monoliths, roaring spring waterfalls, and ancient giant sequoia groves.",
    "story": "Sculpted by Ice Age glaciers cutting through Sierra Nevada granite batholiths, Yosemite Valley inspired the modern national park movement in 1864 and earned UNESCO World Heritage status in 1984.\n\nYosemite Valley was sculpted by glaciers that widened and steepened a river valley within the Sierra Nevada. Granite cliffs such as El Capitan and Half Dome, waterfalls, meadows and giant sequoia groves form different ecological zones. The Ahwahneechee people have deep histories in the valley, and Indigenous stewardship remains important to understanding the park beyond its famous viewpoints.\n\nThe people and community life of Yosemite National Park reflect Ahwahneechee and Southern Sierra Miwok histories, park staff and gateway-town residents. Local cultural practices include: Indigenous cultural knowledge, outdoor education, park conservation and community events. Regional food traditions include California sourdough & trail chili, Sierra trout, Artisanal camp coffee.\n\nWork and livelihoods in the wider area include park services, guiding, hospitality, transport, conservation and gateway-community businesses.",
    "highlights": [
      "Tunnel View panorama of El Capitan & Half Dome",
      "Yosemite Falls & Mist Trail to Vernal Fall",
      "Mariposa Grove of Giant Sequoias",
      "Glacier Point sunset",
      "Mirror Lake reflection"
    ],
    "tip": "Waterfalls peak in May–June from snowmelt and can dry up by late summer; store all food in bear-proof lockers.",
    "best": [
      5,
      6,
      9,
      10
    ],
    "bestText": "May–June (waterfalls), September–October",
    "currency": "US Dollar (USD)",
    "language": "English",
    "flight": "~13 hr 30 min (to San Francisco + 4 hr drive)",
    "thumb": "./assets/photos/yosemite.webp",
    "image": "./assets/photos/yosemite.webp",
    "credit": "https://en.wikipedia.org/wiki/Yosemite_National_Park",
    "fallbackImg": "./assets/photos/yosemite.webp",
    "photoFact": "El Capitan is a single unbroken granite monolith rising 900 meters straight from the valley floor."
  },
  {
    "id": "plitvice",
    "name": "Plitvice Lakes National Park",
    "place": "Lika-Senj — Croatia",
    "region": "avrupa",
    "types": [
      "doga"
    ],
    "wiki": "Plitvice_Lakes_National_Park",
    "lat": 44.8654,
    "lng": 15.582,
    "zoom": 12,
    "mapQuery": "Plitvice Lakes National Park, Croatia",
    "tz": "Europe/Zagreb",
    "summary": "Sixteen terraced turquoise lakes linked by travertine waterfalls and wooden boardwalks through beech forest.",
    "story": "Dissolved karst limestone precipitates travertine barriers that continuously reshape Plitvice's 16 cascading lakes—a UNESCO World Heritage sanctuary home to brown bears, wolves, and lynx.\n\nPlitvice Lakes is a chain of lakes and waterfalls formed by travertine barriers created through the interaction of water, minerals, algae and microorganisms. These barriers are active and fragile, meaning the landscape continues to change. The park’s forests, streams and wildlife are as important as the famous turquoise water, and water colour varies with light, minerals and weather.\n\nThe people and community life of Plitvice Lakes National Park reflect Lika rural identity, Croatian language, mountain villages and agricultural communities. Local cultural practices include: Harvest customs, local fairs, regional food and conservation traditions. Regional food traditions include Lika lamb under the bell (Peka), Base cheese (Škripavac), Plum strudel.\n\nWork and livelihoods in the wider area include tourism, forestry, agriculture, food production and local hospitality.",
    "highlights": [
      "Veliki Slap (Great Waterfall, 78 m)",
      "Wooden boardwalks over crystal-clear Lower Lakes",
      "Electric boat across Kozjak Lake",
      "Upper Lakes forest cascades",
      "Panoramic trail viewpoints"
    ],
    "tip": "Book timed-entry tickets online ahead of time and enter at 7:00 AM via Entrance 1 to walk the boardwalks before tour buses arrive.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "Euro (EUR)",
    "language": "Croatian",
    "flight": "~2 hr 15 min (to Zagreb + 2 hr drive)",
    "thumb": "./assets/photos/plitvice.webp",
    "image": "./assets/photos/plitvice.webp",
    "credit": "https://en.wikipedia.org/wiki/Plitvice_Lakes_National_Park",
    "fallbackImg": "./assets/photos/plitvice.webp",
    "photoFact": "Plitvice's 16 lakes change color from azure to emerald depending on mineral content and sunlight."
  },
  {
    "id": "seyseller",
    "name": "Seychelles (Mahé, Praslin & La Digue)",
    "place": "Western Indian Ocean — Seychelles",
    "region": "afrika",
    "types": [
      "ada",
      "sahil",
      "doga"
    ],
    "wiki": "Seychelles",
    "lat": -4.6796,
    "lng": 55.492,
    "zoom": 9,
    "mapQuery": "Anse Source d'Argent, La Digue, Seychelles",
    "tz": "Indian/Mahe",
    "summary": "Sculpted pink granite boulders framing powdery beaches, giant Aldabra tortoises, and rare coco de mer palms.",
    "story": "Unlike coral atolls, Seychelles' inner islands are ancient granitic fragments of the Gondwana supercontinent. Over 40% of the nation's landmass is protected as national parks and reserves.\n\nThe Seychelles archipelago contains both ancient granitic islands and low coral islands, creating different habitats and settlement patterns. Mahé, Praslin and La Digue each have distinct coastlines and communities. The islands’ Creole identity grew through African, European, Malagasy and Asian connections, while endemic plants and animals make conservation central to the national story.\n\nThe people and community life of Seychelles (Mahé, Praslin & La Digue) reflect Seychellois Creole, English and French; distinct island communities and multicultural histories. Local cultural practices include: Creole Festival, moutya music and dance, religious celebrations and Creole cuisine. Regional food traditions include Octopus coconut curry, Grilled red snapper, Breadfruit chips, Ladob banana dessert.\n\nWork and livelihoods in the wider area include tourism, fisheries, tuna processing, transport, public services and small-scale farming.",
    "highlights": [
      "Anse Source d'Argent granite-boulder beach (La Digue)",
      "Vallée de Mai UNESCO palm forest (Praslin)",
      "Anse Lazio snorkeling",
      "Cycling car-light lanes on La Digue",
      "Morne Seychellois rainforest trails (Mahé)"
    ],
    "tip": "Book Cat Cocos high-speed ferries between Mahé, Praslin, and La Digue in advance, and rent a bicycle on La Digue.",
    "best": [
      4,
      5,
      10,
      11
    ],
    "bestText": "April–May, October–November (calm transition months)",
    "currency": "Seychellois Rupee (SCR)",
    "language": "Seychellois Creole, English, French",
    "flight": "~7 hr 30 min (direct seasonal / 1-stop)",
    "thumb": "./assets/photos/seyseller.webp",
    "image": "./assets/photos/seyseller.webp",
    "credit": "https://en.wikipedia.org/wiki/Seychelles",
    "fallbackImg": "./assets/photos/seyseller.webp",
    "photoFact": "Seychelles' granite boulders are 750 million years old—left behind when Gondwana split."
  },
  {
    "id": "jeju",
    "name": "Jeju Island",
    "place": "Jeju Province — South Korea",
    "region": "asya",
    "types": [
      "ada",
      "doga",
      "sahil"
    ],
    "wiki": "Jeju_Island",
    "lat": 33.4996,
    "lng": 126.5312,
    "zoom": 10,
    "mapQuery": "Seongsan Ilchulbong, Jeju Island, South Korea",
    "tz": "Asia/Seoul",
    "summary": "Volcanic shield island crowned by Hallasan, emerald lava tubes, coastal waterfalls, and female haenyeo divers.",
    "story": "Built by basaltic lava eruptions over 2 million years ago, Jeju hosts South Korea's highest peak (Hallasan, 1,947 m), UNESCO-listed Manjanggul lava tubes, and centuries-old haenyeo free-diving traditions.\n\nJeju is a volcanic island formed by successive eruptions, with basalt coastlines, lava tubes, oreum volcanic cones and Hallasan at its centre. Its natural systems differ from mainland Korea, and the island also has a distinctive history, including the 1948–49 Jeju uprising and its aftermath. The haenyeo women divers represent a remarkable living maritime tradition tied to the island’s coastal ecology.\n\nThe people and community life of Jeju Island reflect Jeju dialect, maritime identity, haenyeo women divers and distinct island historical memory. Local cultural practices include: Haenyeo diving culture, village guardian practices, shamanic rituals and seasonal festivals. Regional food traditions include Jeju Black Pork BBQ, Abalone porridge (Jeonbokjuk), Hallabong citrus sweets.\n\nWork and livelihoods in the wider area include tourism, citrus farming, fisheries, food processing, transport and local services.",
    "highlights": [
      "Sunrise hike up Seongsan Ilchulbong tuff cone",
      "Hallasan National Park crater trail",
      "Jusangjeolli hexagonal basalt cliffs",
      "Jeongbang Waterfall plunging into the sea",
      "Hyeopjae Beach & Udo Island"
    ],
    "tip": "Renting a car (with an International Driving Permit) is the easiest way to explore Jeju's coastal waterfalls and volcanic craters.",
    "best": [
      4,
      5,
      6,
      9,
      10
    ],
    "bestText": "April–June, September–October",
    "currency": "South Korean Won (KRW)",
    "language": "Korean",
    "flight": "~10 hr (to Seoul + 1 hr domestic flight)",
    "thumb": "./assets/photos/jeju.webp",
    "image": "./assets/photos/jeju.webp",
    "credit": "https://en.wikipedia.org/wiki/Jeju_Island",
    "fallbackImg": "./assets/photos/jeju.webp",
    "photoFact": "Jeju's Manjanggul lava tube stretches 7.4 km underground from ancient shield-volcano flows."
  },
  {
    "id": "palawan",
    "name": "Palawan (El Nido & Coron)",
    "place": "Mimaropa — Philippines",
    "region": "asya",
    "types": [
      "ada",
      "sahil",
      "doga"
    ],
    "wiki": "El_Nido,_Palawan",
    "lat": 11.1956,
    "lng": 119.4075,
    "zoom": 10,
    "mapQuery": "El Nido, Palawan, Philippines",
    "tz": "Asia/Manila",
    "summary": "Towering black marble karst cliffs rising from hidden turquoise lagoons and vibrant coral gardens.",
    "story": "Stretching between the South China Sea and Sulu Sea, Palawan's Bacuit Archipelago features dramatic limestone formations, subterranean rivers, and some of Southeast Asia's cleanest marine sanctuaries.\n\nPalawan’s limestone karsts, lagoons, reefs and mangrove forests create a diverse island ecosystem between the South China Sea and Sulu Sea. El Nido and Coron are famous for boat routes, but the province includes Indigenous communities, fishing villages and protected landscapes. The marine environment is connected: damage to reefs, mangroves or seagrass affects fisheries and shoreline stability.\n\nThe people and community life of Palawan (El Nido & Coron) reflect Tagbanua, Pala’wan and other Indigenous communities alongside wider Filipino migration. Local cultural practices include: Indigenous weaving, boatbuilding, fishing knowledge, music and community celebrations. Regional food traditions include Chicken Inasal, Kinilaw (Filipino ceviche), Fresh mango & halo-halo.\n\nWork and livelihoods in the wider area include tourism, fisheries, pearls, agriculture, transport and local trading.",
    "highlights": [
      "Kayaking Big Lagoon & Small Lagoon in El Nido",
      "Island-hopping Tour A & Tour C",
      "Nacpan Beach's 4-km golden crescent",
      "Coron's Kayangan Lake & WWII wreck snorkeling",
      "Puerto Princesa Underground River"
    ],
    "tip": "Pack reef-safe sunscreen, water shoes, and a dry bag for boat landings; bring enough cash as ATMs in El Nido can run out.",
    "best": [
      12,
      1,
      2,
      3,
      4,
      5
    ],
    "bestText": "December–May (dry season)",
    "currency": "Philippine Peso (PHP)",
    "language": "Filipino, English",
    "flight": "~13 hr+ (to Manila + 1.5 hr flight)",
    "thumb": "./assets/photos/palawan.webp",
    "image": "./assets/photos/palawan.webp",
    "credit": "https://en.wikipedia.org/wiki/El_Nido%2C_Palawan",
    "fallbackImg": "./assets/photos/palawan.webp",
    "photoFact": "El Nido's black marble cliffs tower 300 meters straight out of turquoise lagoons."
  },
  {
    "id": "geiranger",
    "name": "Geirangerfjord",
    "place": "Møre og Romsdal — Norway",
    "region": "avrupa",
    "types": [
      "doga"
    ],
    "wiki": "Geirangerfjord",
    "lat": 62.1008,
    "lng": 7.0941,
    "zoom": 11,
    "mapQuery": "Geirangerfjord, Norway",
    "tz": "Europe/Oslo",
    "summary": "Deep glacial fjord flanked by sheer 1,400-meter cliffs, abandoned cliffside farms, and the Seven Sisters waterfalls.",
    "story": "Carved by Ice Age glaciers along Norway's western coast, this 15-kilometer UNESCO-listed fjord showcases dramatic waterfalls cascading directly into emerald saltwater.\n\nGeirangerfjord is part of western Norway’s steep glacial fjord landscape. Ice carved deep valleys that were later flooded by the sea, leaving high rock walls, waterfalls and small farms on narrow shelves. The famous cascades are seasonal expressions of snowmelt and rainfall, while abandoned farmsteads show how people adapted to difficult terrain long before mass tourism.\n\nThe people and community life of Geirangerfjord reflect Western Norwegian coastal and mountain communities with dispersed rural settlements. Local cultural practices include: Traditional farm life, local food, boat culture and Norwegian national celebrations. Regional food traditions include Norwegian salmon & brown cheese (Brunost), Fårikål (lamb & cabbage), Waffles with berry jam.\n\nWork and livelihoods in the wider area include tourism, ferries, guiding, accommodation, farming and local food production.",
    "highlights": [
      "Ferry or kayak past the Seven Sisters & Suitor waterfalls",
      "Flydalsjuvet & Ørnesvingen (Eagle Road) viewpoints",
      "Mount Dalsnibba skywalk (1,500 m)",
      "Hike to historic Skageflå cliff farm",
      "Scenic drive along Trollstigen"
    ],
    "tip": "Visit early morning or stay overnight to enjoy the fjord after cruise ships depart; mountain passes like Dalsnibba close in winter snow.",
    "best": [
      5,
      6,
      7,
      8,
      9
    ],
    "bestText": "May–September",
    "currency": "Norwegian Krone (NOK)",
    "language": "Norwegian, English",
    "flight": "~4 hr (to Oslo + scenic drive/domestic flight)",
    "thumb": "./assets/photos/geiranger.webp",
    "image": "./assets/photos/geiranger.webp",
    "credit": "https://en.wikipedia.org/wiki/Geirangerfjord",
    "fallbackImg": "./assets/photos/geiranger.webp",
    "photoFact": "The Seven Sisters waterfall drops 250 meters directly into the saltwater fjord below."
  },
  {
    "id": "grand-canyon",
    "name": "Grand Canyon",
    "place": "Arizona — United States",
    "region": "amerika",
    "types": [
      "doga"
    ],
    "wiki": "Grand_Canyon",
    "lat": 36.1069,
    "lng": -112.1129,
    "zoom": 10,
    "mapQuery": "Grand Canyon South Rim, Arizona, USA",
    "tz": "America/Phoenix",
    "summary": "A 446-kilometer-long gorge carved by the Colorado River, exposing nearly two billion years of Earth's geology.",
    "story": "Carved over 5–6 million years as the Colorado Plateau uplifted and the Colorado River cut downward, the Grand Canyon reveals layered red sandstone, limestone, and ancient metamorphic schist. Designated a UNESCO World Heritage Site in 1979.\n\nThe Grand Canyon is a vast river-carved landscape exposing layers of rock that record hundreds of millions of years of geological history. The Colorado River continues to shape the canyon, while uplift of the Colorado Plateau created the elevation and relief visitors see today. Indigenous peoples have deep cultural and contemporary connections to the canyon; it is not simply an empty wilderness or a single viewpoint.\n\nThe people and community life of Grand Canyon reflect Hualapai, Havasupai, Hopi, Navajo and other Indigenous nations with distinct histories. Local cultural practices include: Indigenous cultural knowledge, outdoor education, park conservation and tribal heritage. Regional food traditions include Navajo frybread tacos, Sonoran hot dogs, Prickly pear prickly-lemonade.\n\nWork and livelihoods in the wider area include tourism, park services, guiding, transport, hospitality and Indigenous regional economies.",
    "highlights": [
      "Sunrise at Mather Point & Yavapai Point",
      "Rim Trail walk on the South Rim",
      "Hiking Bright Angel or South Kaibab Trail",
      "Desert View Watchtower panorama",
      "Colorado River rafting"
    ],
    "tip": "Carry plenty of water and salty snacks—temperatures inside the inner canyon can be 15°C hotter than at the South Rim.",
    "best": [
      3,
      4,
      5,
      9,
      10,
      11
    ],
    "bestText": "March–May, September–November",
    "currency": "US Dollar (USD)",
    "language": "English",
    "flight": "~14 hr+ (to Phoenix or Las Vegas + 4 hr drive)",
    "thumb": "./assets/photos/grand-canyon.webp",
    "image": "./assets/photos/grand-canyon.webp",
    "credit": "https://en.wikipedia.org/wiki/Grand_Canyon",
    "fallbackImg": "./assets/photos/grand-canyon.webp",
    "photoFact": "A 446-kilometer-long gorge carved by the Colorado River, exposing nearly two billion years of Earth's geology."
  },
  {
    "id": "san-francisco",
    "name": "San Francisco",
    "place": "California — United States",
    "region": "amerika",
    "types": [
      "sehir",
      "sahil",
      "tarih"
    ],
    "wiki": "San_Francisco",
    "lat": 37.7749,
    "lng": -122.4194,
    "zoom": 12,
    "mapQuery": "Golden Gate Bridge, San Francisco, USA",
    "tz": "America/Los_Angeles",
    "summary": "Steep Victorian-lined hills, historic cable cars, Alcatraz Island, and the crimson Golden Gate Bridge.",
    "story": "Transformed overnight by the 1849 California Gold Rush and rebuilt after the 1906 earthquake, San Francisco sits on a hilly peninsula between the Pacific Ocean and San Francisco Bay.\n\nSan Francisco grew around a deep natural harbour and hills at the entrance to San Francisco Bay. Its history includes Ohlone homelands, Spanish and Mexican periods, the Gold Rush, Chinese immigration, port labour, earthquake and fire, and twentieth-century technology industries. The city’s neighbourhoods are compact on a map but separated by steep slopes, microclimates and distinct social histories.\n\nThe people and community life of San Francisco reflect Ohlone histories, migration, immigration, neighbourhood identities and social movements. Local cultural practices include: Pride, Chinese New Year, Carnaval, Fleet Week and neighbourhood street festivals. Regional food traditions include Sourdough clam chowder bread bowl, Mission-style burritos, Dungeness crab, Ghirardelli chocolate.\n\nWork and livelihoods in the wider area include technology, finance, tourism, education, health, port services and creative industries.",
    "highlights": [
      "Golden Gate Bridge & Battery Spencer",
      "Alcatraz Island ferry & audio tour",
      "Painted Ladies Victorian houses at Alamo Square",
      "Historic cable car ride & Fisherman's Wharf",
      "Chinatown & Mission District murals"
    ],
    "tip": "Summer fog ('Karl the Fog') keeps evenings chilly—always pack a windbreaker or fleece even in July.",
    "best": [
      9,
      10,
      4,
      5
    ],
    "bestText": "September–October, April–May",
    "currency": "US Dollar (USD)",
    "language": "English",
    "flight": "~13 hr 30 min (direct from Istanbul)",
    "thumb": "./assets/photos/san-francisco.webp",
    "image": "./assets/photos/san-francisco.webp",
    "credit": "https://en.wikipedia.org/wiki/San_Francisco",
    "fallbackImg": "./assets/photos/san-francisco.webp",
    "photoFact": "Steep Victorian-lined hills, historic cable cars, Alcatraz Island, and the crimson Golden Gate Bridge."
  },
  {
    "id": "los-angeles",
    "name": "Los Angeles",
    "place": "California — United States",
    "region": "amerika",
    "types": [
      "sehir",
      "sahil"
    ],
    "wiki": "Los_Angeles",
    "lat": 34.0522,
    "lng": -118.2437,
    "zoom": 11,
    "mapQuery": "Griffith Observatory, Los Angeles, USA",
    "tz": "America/Los_Angeles",
    "summary": "Palm-lined boulevards, Hollywood hills, Griffith Observatory views, and Pacific surf beaches from Santa Monica to Malibu.",
    "story": "Founded in 1781 as El Pueblo de Nuestra Señora la Reina de los Ángeles, LA grew into the global capital of cinema, aerospace, and Pacific Coast culture.\n\nLos Angeles is a region of interconnected neighbourhoods spread across a broad basin between mountains and the Pacific. Its growth was shaped by Indigenous Tongva and other communities, Spanish and Mexican periods, railways, water infrastructure, film production, aerospace and car-oriented suburban development. The Hollywood sign is only one small element in a metropolitan area with many cultural centres.\n\nThe people and community life of Los Angeles reflect Mexican, Central American, Asian, Black and Indigenous histories with strong neighbourhood identities. Local cultural practices include: Mexican-American celebrations, Lunar New Year, Pride, film festivals and local parades. Regional food traditions include Street birria & al pastor tacos, In-N-Out burger, Korean BBQ in Koreatown, California avocado toast.\n\nWork and livelihoods in the wider area include entertainment, aerospace, technology, international trade, fashion, education and logistics.",
    "highlights": [
      "Griffith Observatory & Hollywood Sign views",
      "Santa Monica Pier & Venice Beach boardwalk",
      "The Getty Center art & gardens",
      "Malibu coastal drive along Pacific Coast Highway",
      "Grand Central Market & Downtown Arts District"
    ],
    "tip": "Traffic is heavy across LA's sprawling basins—group sightseeing by neighborhood (Westside, Hollywood, Downtown) each day.",
    "best": [
      3,
      4,
      5,
      9,
      10,
      11
    ],
    "bestText": "March–May, September–November",
    "currency": "US Dollar (USD)",
    "language": "English, Spanish",
    "flight": "~13 hr 45 min (direct from Istanbul)",
    "thumb": "./assets/photos/los-angeles.webp",
    "image": "./assets/photos/los-angeles.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Hollywood_sign_%288485145044%29.jpg",
    "fallbackImg": "./assets/photos/los-angeles.webp",
    "photoFact": "Palm-lined boulevards, Hollywood hills, Griffith Observatory views, and Pacific surf beaches from Santa Monica to Malibu."
  },
  {
    "id": "banff",
    "name": "Banff & Lake Louise",
    "place": "Alberta — Canada",
    "region": "amerika",
    "types": [
      "doga"
    ],
    "wiki": "Banff_National_Park",
    "lat": 51.4254,
    "lng": -116.1773,
    "zoom": 10,
    "mapQuery": "Lake Louise, Banff National Park, Canada",
    "tz": "America/Edmonton",
    "summary": "Canada's oldest national park, featuring emerald Lake Louise, Victoria Glacier, and wildlife-rich Rocky Mountain valleys.",
    "story": "Established in 1885 around natural thermal hot springs, Banff National Park spans 6,641 square kilometers of glaciated peaks, alpine meadows, and turquoise lakes.\n\nBanff and Lake Louise sit within the Canadian Rockies, where glacial erosion, uplift and changing climate produced steep valleys, hanging glaciers and clear alpine lakes. The turquoise colour of some lakes comes from fine rock flour suspended in glacial meltwater, not artificial colouring. The town, railway history and national park management are part of the story as much as the mountain scenery.\n\nThe people and community life of Banff & Lake Louise reflect Indigenous Bow Valley histories, Treaty 7 First Nations, Métis communities and seasonal workers. Local cultural practices include: Indigenous cultural interpretation, mountain recreation, railway heritage and outdoor education. Regional food traditions include Alberta bison burger, BeaverTails pastry, Maple cedar salmon.\n\nWork and livelihoods in the wider area include tourism, park management, guiding, accommodation, transport and outdoor retail.",
    "highlights": [
      "Lake Louise shoreline & Lake Agnes Tea House hike",
      "Banff Gondola up Sulphur Mountain",
      "Icefields Parkway scenic drive",
      "Johnston Canyon frozen/summer waterfalls",
      "Banff Upper Hot Springs"
    ],
    "tip": "Book Parks Canada shuttles or Roam Transit buses early—Lake Louise parking fills before 7:00 AM in summer.",
    "best": [
      6,
      7,
      8,
      9,
      12,
      1,
      2
    ],
    "bestText": "June–September (lakes), December–March (skiing)",
    "currency": "Canadian Dollar (CAD)",
    "language": "English, French",
    "flight": "~12 hr+ (to Calgary + 1.5 hr drive)",
    "thumb": "./assets/photos/banff.webp",
    "image": "./assets/photos/banff.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg",
    "fallbackImg": "./assets/photos/banff.webp",
    "photoFact": "Canada's oldest national park, featuring emerald Lake Louise, Victoria Glacier, and wildlife-rich Rocky Mountain valleys."
  },
  {
    "id": "meksika",
    "name": "Tulum & Chichén Itzá",
    "place": "Yucatán Peninsula — Mexico",
    "region": "amerika",
    "types": [
      "sahil",
      "tarih",
      "doga"
    ],
    "wiki": "Chichen_Itza",
    "lat": 20.6843,
    "lng": -88.5678,
    "zoom": 9,
    "mapQuery": "Chichen Itza, Yucatan, Mexico",
    "tz": "America/Cancun",
    "summary": "Ancient Mayan step-pyramids, cliffside Caribbean ruins at Tulum, and crystal-clear freshwater limestone cenotes.",
    "story": "The Yucatán Peninsula's porous limestone shelf created thousands of underground sinkholes (cenotes) sacred to the Maya civilization, whose monumental astronomical cities like Chichén Itzá flourished between 600 and 1200 CE.\n\nThe Tulum coast and Chichén Itzá belong to different but connected chapters of Maya history. Tulum was a coastal settlement and trading point in the Postclassic period, while Chichén Itzá was a major political and ceremonial centre whose architecture reflects long regional development and exchange. The Yucatán’s limestone bedrock stores freshwater in underground systems and cenotes, making water central to settlement and sacred life.\n\nThe people and community life of Tulum & Chichén Itzá reflect Yucatec Maya language and identity alongside Spanish-speaking towns and migrant communities. Local cultural practices include: Maya weaving, cuisine, language, religious syncretism and community festivities. Regional food traditions include Tacos al pastor, Cochinita pibil (Yucatán slow-roasted pork), Guacamole & fresh ceviche, Churros.\n\nWork and livelihoods in the wider area include tourism, agriculture, construction, fishing, crafts and regional transport.",
    "highlights": [
      "El Castillo pyramid at Chichén Itzá",
      "Tulum cliffside Mayan ruins above the Caribbean",
      "Swimming in Cenote Ik Kil & Gran Cenote",
      "Sian Ka'an Biosphere Reserve",
      "Street tacos in Valladolid"
    ],
    "tip": "Arrive at Chichén Itzá right at 8:00 AM opening before tour buses from Cancún arrive and midday humidity peaks.",
    "best": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "November–April (dry season)",
    "currency": "Mexican Peso (MXN)",
    "language": "Spanish",
    "flight": "~13 hr 30 min (direct/1-stop to Cancún)",
    "thumb": "./assets/photos/meksika.webp",
    "image": "./assets/photos/meksika.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg",
    "fallbackImg": "./assets/photos/meksika.webp",
    "photoFact": "Ancient Mayan step-pyramids, cliffside Caribbean ruins at Tulum, and crystal-clear freshwater limestone cenotes."
  },
  {
    "id": "victoria-falls",
    "name": "Victoria Falls",
    "place": "Zambezi River — Zambia & Zimbabwe",
    "region": "afrika",
    "types": [
      "doga"
    ],
    "wiki": "Victoria_Falls",
    "lat": -17.9243,
    "lng": 25.8572,
    "zoom": 13,
    "mapQuery": "Victoria Falls, Zimbabwe",
    "tz": "Africa/Harare",
    "summary": "Known locally as Mosi-oa-Tunya ('The Smoke That Thunders')—the world's largest sheet of falling water.",
    "story": "Spanning 1,708 meters wide and plunging 108 meters into Batoka Gorge, the Zambezi River's curtain of spray is visible from kilometers away and sustains a lush rainforest along the canyon rim.\n\nVictoria Falls lies on the Zambezi River between Zambia and Zimbabwe and is known locally as Mosi-oa-Tunya, “The Smoke That Thunders.” The river drops into a long basalt gorge, creating spray and a rainforest microclimate along the rim. Water volume changes with the seasonal cycle, so the visual experience is different at high and low flow; neither season tells the whole story.\n\nThe people and community life of Victoria Falls reflect Tonga, Lozi and other communities with distinct livelihoods on both sides of the border. Local cultural practices include: Mosi-oa-Tunya cultural memory, traditional music, crafts and Zambezi community life. Regional food traditions include Sadza (maize porridge) & bream fish, Biltong dried meat, Zambezi ginger beer.\n\nWork and livelihoods in the wider area include tourism, park services, hospitality, transport and cross-border trade in two countries.",
    "highlights": [
      "Walking the Zimbabwe rainforest viewpoints",
      "Knife-Edge Bridge on the Zambian side",
      "Sunset cruise on the upper Zambezi River",
      "Helicopter flight over Batoka Gorge",
      "Devil's Pool (low-water dry season)"
    ],
    "tip": "Get a KAZA Univisa at the airport if you plan to cross the bridge to view both the Zimbabwe and Zambia sides.",
    "best": [
      4,
      5,
      6,
      7,
      8,
      9
    ],
    "bestText": "April–June (peak flow), July–September (clear views)",
    "currency": "USD widely used / ZMW",
    "language": "English",
    "flight": "~12 hr+ (via Johannesburg or Nairobi)",
    "thumb": "./assets/photos/victoria-falls.webp",
    "image": "./assets/photos/victoria-falls.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg",
    "fallbackImg": "./assets/photos/victoria-falls.webp",
    "photoFact": "Known locally as Mosi-oa-Tunya ('The Smoke That Thunders')—the world's largest sheet of falling water."
  },
  {
    "id": "cape-town",
    "name": "Cape Town",
    "place": "Western Cape — South Africa",
    "region": "afrika",
    "types": [
      "sehir",
      "doga",
      "sahil"
    ],
    "wiki": "Cape_Town",
    "lat": -33.9249,
    "lng": 18.4241,
    "zoom": 11,
    "mapQuery": "Table Mountain, Cape Town, South Africa",
    "tz": "Africa/Johannesburg",
    "summary": "Flat-topped Table Mountain towering over Atlantic surf beaches, colorful Bo-Kaap lanes, and African penguin colonies.",
    "story": "Cradled between Table Mountain's 600-million-year-old sandstone cliffs and the meeting point of the Atlantic and Indian oceans, Cape Town is South Africa's legislative capital and oldest port city.\n\nCape Town’s geography is defined by Table Mountain, the Atlantic coastline, the Cape Peninsula and the meeting of several ecological zones. The city’s history includes Indigenous Khoi and San communities, Dutch and British colonial rule, slavery, forced removals and apartheid. Its scenic districts are connected to a much more complex urban history, including the Cape Flats and townships that are often absent from postcard images.\n\nThe people and community life of Cape Town reflect Khoi and San histories, Xhosa communities, Malay heritage, migration and multilingual life. Local cultural practices include: Cape Minstrel Carnival, jazz, Malay cooking, wine harvest and Indigenous heritage. Regional food traditions include Bobotie spiced bake, Cape Malay curry, Braai barbecue, Biltong & Malva pudding.\n\nWork and livelihoods in the wider area include tourism, port logistics, finance, film, education, agriculture, wine and fisheries.",
    "highlights": [
      "Table Mountain Aerial Cableway",
      "Boulders Beach African penguin colony",
      "Cape of Good Hope & Chapman's Peak Drive",
      "Colorful houses of Bo-Kaap",
      "Kirstenbosch National Botanical Garden"
    ],
    "tip": "Take the Table Mountain cableway on the very first clear morning of your trip—the summit 'tablecloth' cloud can close it for days.",
    "best": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "November–April (sunny summer)",
    "currency": "South African Rand (ZAR)",
    "language": "English, Afrikaans, Xhosa",
    "flight": "~11 hr (direct/1-stop from Istanbul)",
    "thumb": "./assets/photos/cape-town.webp",
    "image": "./assets/photos/cape-town.webp",
    "credit": "https://en.wikipedia.org/wiki/Cape_Town",
    "fallbackImg": "./assets/photos/cape-town.webp",
    "photoFact": "Flat-topped Table Mountain towering over Atlantic surf beaches, colorful Bo-Kaap lanes, and African penguin colonies."
  },
  {
    "id": "dubai",
    "name": "Dubai",
    "place": "Dubai — United Arab Emirates",
    "region": "ortadogu",
    "types": [
      "sehir",
      "sahil"
    ],
    "wiki": "Dubai",
    "lat": 25.2048,
    "lng": 55.2708,
    "zoom": 11,
    "mapQuery": "Burj Khalifa, Dubai, UAE",
    "tz": "Asia/Dubai",
    "summary": "Futuristic desert metropolis home to the 828-meter Burj Khalifa, Palm Jumeirah, and historic Al Fahidi wind-tower lanes.",
    "story": "Once a modest pearling and dhow-trading port along Dubai Creek, the city transformed rapidly after the late 20th century into a global aviation, architecture, and desert-tourism hub.\n\nDubai developed from a small Gulf trading and pearling settlement into a major port and aviation hub. Its creek connected merchant quarters, warehouses and souks before large-scale oil production and later diversification transformed the urban landscape. The city is part of the United Arab Emirates, a federation of seven emirates, and its legal and administrative arrangements should be distinguished from those of Abu Dhabi and other emirates.\n\nThe people and community life of Dubai reflect Emirati citizens and a large expatriate population; Arabic and English in public life. Local cultural practices include: Ramadan, Eid, National Day, dhow heritage, poetry and falconry traditions. Regional food traditions include Shawarma & Machboos spiced rice, Luqaimat honey dumplings, Arabic coffee & dates.\n\nWork and livelihoods in the wider area include trade, aviation, logistics, finance, property, tourism, retail and professional services.",
    "highlights": [
      "Burj Khalifa At The Top & Dubai Fountain",
      "Al Fahidi Historical Neighbourhood & Abra boat",
      "Dubai Desert Conservation Reserve safari",
      "Palm Jumeirah & Jumeirah Beach",
      "Museum of the Future"
    ],
    "tip": "Use the driverless Dubai Metro with a Nol card to bypass highway traffic between Downtown, Marina, and Old Dubai.",
    "best": [
      11,
      12,
      1,
      2,
      3
    ],
    "bestText": "November–March (mild desert winter)",
    "currency": "UAE Dirham (AED)",
    "language": "Arabic, English",
    "flight": "~4 hr 30 min (direct from Istanbul)",
    "thumb": "./assets/photos/dubai.webp",
    "image": "./assets/photos/dubai.webp",
    "credit": "https://en.wikipedia.org/wiki/Dubai",
    "fallbackImg": "./assets/photos/dubai.webp",
    "photoFact": "Futuristic desert metropolis home to the 828-meter Burj Khalifa, Palm Jumeirah, and historic Al Fahidi wind-tower lanes."
  },
  {
    "id": "tac-mahal",
    "name": "Taj Mahal & Agra",
    "place": "Uttar Pradesh — India",
    "region": "asya",
    "types": [
      "tarih"
    ],
    "wiki": "Taj_Mahal",
    "lat": 27.1751,
    "lng": 78.0421,
    "zoom": 14,
    "mapQuery": "Taj Mahal, Agra, India",
    "tz": "Asia/Kolkata",
    "summary": "The ivory-white marble mausoleum on the Yamuna River, inlaid with semi-precious stones and symmetrical Mughal gardens.",
    "story": "Commissioned in 1632 by Mughal Emperor Shah Jahan for Mumtaz Mahal, the Taj Mahal blends Persian, Islamic, and Indian architectural traditions and shifts color from soft pink at dawn to luminous white at noon.\n\nThe Taj Mahal in Agra was commissioned by Mughal emperor Shah Jahan as a mausoleum for Mumtaz Mahal and completed in the seventeenth century. Its symmetry, garden layout, calligraphy, pietra dura inlay and marble craftsmanship bring together Persian, Central Asian and Indian architectural traditions. Agra also contains the Red Fort and other Mughal-era structures, making the city more than a single-monument stop.\n\nThe people and community life of Taj Mahal & Agra reflect Agra’s Mughal court legacy, Hindi and Urdu use, artisan families and local markets. Local cultural practices include: Mughal craft, calligraphy, marble inlay, local cuisine and religious festivals. Regional food traditions include Agra Petha (candied ash gourd), Butter chicken & Garlic Naan, Biryani, Masala Chai.\n\nWork and livelihoods in the wider area include tourism, leather goods, footwear, stone carving, handicrafts, education and trade.",
    "highlights": [
      "Taj Mahal at sunrise (East or West Gate)",
      "Red sandstone Agra Fort",
      "Mehtab Bagh sunset view across the Yamuna River",
      "Itmad-ud-Daulah ('Baby Taj')",
      "Fatehpur Sikri"
    ],
    "tip": "The Taj Mahal is closed every Friday; buy tickets online in advance and travel light (no tripods, food, or large bags inside).",
    "best": [
      10,
      11,
      12,
      1,
      2,
      3
    ],
    "bestText": "October–March (cool dry season)",
    "currency": "Indian Rupee (INR)",
    "language": "Hindi, English",
    "flight": "~6 hr 30 min (to Delhi + 2 hr Gatimaan Express train)",
    "thumb": "./assets/photos/tac-mahal.webp",
    "image": "./assets/photos/tac-mahal.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_%28Edited%29.jpeg",
    "fallbackImg": "./assets/photos/tac-mahal.webp",
    "photoFact": "The ivory-white marble mausoleum on the Yamuna River, inlaid with semi-precious stones and symmetrical Mughal gardens."
  },
  {
    "id": "queenstown",
    "name": "Queenstown & Milford Sound",
    "place": "South Island — New Zealand",
    "region": "okyanusya",
    "types": [
      "doga"
    ],
    "wiki": "Milford_Sound",
    "lat": -45.0312,
    "lng": 168.6626,
    "zoom": 10,
    "mapQuery": "Queenstown, New Zealand",
    "tz": "Pacific/Auckland",
    "summary": "Alpine adventure capital beside glacial Lake Wakatipu, gateway to the towering fjords of Milford Sound.",
    "story": "Carved by massive Southern Alps glaciers during the Ice Age, Queenstown and Fiordland National Park showcase Mitre Peak rising 1,692 meters straight out of dark fjord waters.\n\nQueenstown and Milford Sound are in the South Island of New Zealand, within landscapes shaped by glaciation, uplift and high rainfall. Queenstown sits beside Lake Wakatipu and the Remarkables, while Milford Sound—more accurately a fjord—has steep rock walls, waterfalls and temperate rainforest. Māori histories and place names connect these landscapes to a much longer cultural geography.\n\nThe people and community life of Queenstown & Milford Sound reflect Ngāi Tahu ancestral landscapes, Māori place names, residents and seasonal workers. Local cultural practices include: Māori heritage, gold-mining history, winter sports and regional food and wine events. Regional food traditions include Fergburger, New Zealand lamb & Bluff oysters, Green-lipped mussels, Hokey Pokey ice cream.\n\nWork and livelihoods in the wider area include tourism, adventure recreation, hospitality, wine, agriculture and creative services.",
    "highlights": [
      "Milford Sound fjord cruise beneath Mitre Peak",
      "Skyline Gondola & Bob's Peak panorama",
      "TSS Earnslaw vintage steamship on Lake Wakatipu",
      "Glenorchy & Paradise scenic drive",
      "Arrowtown autumn gold-rush village"
    ],
    "tip": "Rain makes Milford Sound even more spectacular with hundreds of temporary waterfalls—pack a waterproof jacket and insect repellent for sandflies.",
    "best": [
      12,
      1,
      2,
      3,
      4
    ],
    "bestText": "December–April (summer & autumn)",
    "currency": "New Zealand Dollar (NZD)",
    "language": "English, Māori",
    "flight": "~22 hr+ (via Auckland/Singapore)",
    "thumb": "./assets/photos/queenstown.webp",
    "image": "./assets/photos/queenstown.webp",
    "credit": "https://commons.wikimedia.org/wiki/File:Queenstown_1_%288168013172%29.jpg",
    "fallbackImg": "./assets/photos/queenstown.webp",
    "photoFact": "Alpine adventure capital beside glacial Lake Wakatipu, gateway to the towering fjords of Milford Sound."
  }
];

// Photos ship with the site (./assets/photos/<id>.jpg); the Wikimedia file name is
// kept only for the licence credit link, so nothing depends on a remote image host.
window.DESTINATIONS.forEach((d) => {
  const local = `./assets/photos/${d.id}.webp`;
  if (!d.image || !d.image.startsWith("./")) d.image = local;
  if (!d.thumb || !d.thumb.startsWith("./")) d.thumb = d.image;
  if (d.img && !/^https?:/.test(d.credit || "")) d.credit = COMMONS(d.img);
  if (!d.credit) d.credit = "https://commons.wikimedia.org/";
  if (!d.fallbackImg || !d.fallbackImg.startsWith("./")) d.fallbackImg = d.image;
});

window.GUIDES = {
  "kapadokya": {
    "foods": [
      "Testi Kebab (clay-pot stew)",
      "Mantı (Turkish dumplings)",
      "Nevşehir Tava",
      "Dried apricots & local wines"
    ],
    "people": [
      "Saint Basil the Great (4th-century Cappadocian Church Father)"
    ],
    "rules": [
      "Do not touch ancient frescoes inside rock-cut churches.",
      "Follow marked trails in valleys to avoid fragile tuff erosion.",
      "Drone flights require official civil aviation permission."
    ]
  },
  "maldivler": {
    "foods": [
      "Mas Huni (tuna & coconut breakfast)",
      "Garudhiya (fish broth)",
      "Grilled reef fish",
      "Tropical fruits"
    ],
    "people": [
      "Ibn Battuta (14th-century traveler who documented the islands)"
    ],
    "rules": [
      "Do not step on or break live coral reefs.",
      "Wear modest attire on inhabited local islands (bikinis are for resort/bikini beaches).",
      "Importing alcohol or pork products is prohibited."
    ]
  },
  "paris": {
    "foods": [
      "Croissant & Pain au Chocolat",
      "Boeuf Bourguignon",
      "French onion soup",
      "Crème brûlée & Macarons"
    ],
    "people": [
      "Victor Hugo",
      "Marie Curie",
      "Claude Monet",
      "Gustave Eiffel"
    ],
    "rules": [
      "Greet shopkeepers with 'Bonjour' upon entering.",
      "Keep bags zipped and watch for pickpockets near major landmarks.",
      "Validate metro/train tickets before boarding."
    ]
  },
  "bora-bora": {
    "foods": [
      "Poisson Cru (raw fish in coconut milk)",
      "Fresh mahi-mahi",
      "Tropical fruit platters"
    ],
    "people": [
      "Herman Melville & Paul Gauguin (inspired by French Polynesia)"
    ],
    "rules": [
      "Never touch coral or chase sea turtles and rays.",
      "Use reef-safe sunscreen.",
      "Ask permission before photographing locals."
    ]
  },
  "santorini": {
    "foods": [
      "Fava (yellow split-pea purée)",
      "Tomatokeftedes (tomato fritters)",
      "Grilled octopus",
      "Assyrtiko white wine"
    ],
    "people": [
      "Spyridon Marinatos (archaeologist who excavated Akrotiri)"
    ],
    "rules": [
      "Do not climb onto private cave-house roofs for photos.",
      "Respect quiet hours in cliffside villages.",
      "Do not take volcanic stones or archaeological fragments."
    ]
  },
  "pamukkale": {
    "foods": [
      "Denizli Kebab",
      "Zafer Gazozu (local soda)",
      "Keşkek",
      "Fresh figs"
    ],
    "people": [
      "Eumenes II (founder of ancient Hierapolis)"
    ],
    "rules": [
      "Shoes must be removed on the white travertines.",
      "Only wade in designated open pools.",
      "Do not touch or damage ancient columns in Cleopatra's Pool."
    ]
  },
  "machu-picchu": {
    "foods": [
      "Ceviche",
      "Lomo Saltado",
      "Quinoa soup",
      "Coca tea (for altitude)"
    ],
    "people": [
      "Pachacuti (Inca Emperor)",
      "Hiram Bingham (1911 expedition)"
    ],
    "rules": [
      "Walking sticks require rubber tips.",
      "Large backpacks, tripods, and drones are prohibited inside.",
      "Follow your assigned circuit one-way without backtracking."
    ]
  },
  "kyoto": {
    "foods": [
      "Kaiseki multi-course dining",
      "Yudofu (simmered tofu)",
      "Matcha desserts",
      "Yatsuhashi"
    ],
    "people": [
      "Murasaki Shikibu (author of The Tale of Genji)",
      "Shigeru Miyamoto"
    ],
    "rules": [
      "Photography and entry are restricted in certain private alleys of Gion.",
      "Never stop or touch geiko/maiko in the street.",
      "Photography is prohibited inside most temple halls."
    ]
  },
  "moraine": {
    "foods": [
      "Alberta beef",
      "Cedar-plank salmon",
      "Maple pastries",
      "Poutine"
    ],
    "people": [
      "Walter Wilcox (first explorer to document the lake in 1899)"
    ],
    "rules": [
      "Keep at least 100 meters away from bears and wildlife.",
      "Never feed wild animals.",
      "Pack out all trash and stay on marked trails."
    ]
  },
  "venedik": {
    "foods": [
      "Cicchetti (Venetian tapas)",
      "Risotto al nero di seppia",
      "Sarde in saor",
      "Tiramisu"
    ],
    "people": [
      "Marco Polo",
      "Antonio Vivaldi",
      "Titian"
    ],
    "rules": [
      "Picnicking on bridges, church steps, or St. Mark's Square is fined.",
      "Swimming in the canals is strictly prohibited.",
      "Roll wheeled suitcases gently and avoid blocking narrow bridges."
    ]
  },
  "petra": {
    "foods": [
      "Mansaf",
      "Maqluba",
      "Falafel & Hummus",
      "Bedouin sage tea"
    ],
    "people": [
      "Aretas IV (Nabataean King)",
      "Johann Ludwig Burckhardt (1812)"
    ],
    "rules": [
      "Avoid riding overworked animals up steep steps; walk when possible.",
      "Never take ancient pottery or sandstone fragments.",
      "Dress respectfully at heritage sites."
    ]
  },
  "iguazu": {
    "foods": [
      "Argentine Asado",
      "Empanadas",
      "Chipá cheese bread",
      "Yerba mate"
    ],
    "people": [
      "Álvar Núñez Cabeza de Vaca",
      "Alberto Santos-Dumont"
    ],
    "rules": [
      "Do not feed coatis or monkeys.",
      "Stay on elevated catwalks.",
      "Keep food sealed—coatis will snatch open snacks."
    ]
  },
  "halong": {
    "foods": [
      "Chả mực (squid cake)",
      "Fresh seafood",
      "Phở",
      "Fresh spring rolls"
    ],
    "people": [
      "Nguyễn Trãi (poet who praised the bay)"
    ],
    "rules": [
      "Do not touch stalactites inside caves.",
      "Never throw plastic or waste into the bay.",
      "Drones require official permits."
    ]
  },
  "matterhorn": {
    "foods": [
      "Raclette",
      "Cheese Fondue",
      "Rösti",
      "Valais dried beef"
    ],
    "people": [
      "Edward Whymper (1865 summit leader)",
      "Ulrich Inderbinen (legendary Zermatt guide)"
    ],
    "rules": [
      "Combustion-engine private cars are banned in Zermatt.",
      "Check local drone flight restrictions.",
      "Do not pick protected Alpine wildflowers."
    ]
  },
  "istanbul": {
    "foods": [
      "Balık ekmek (fish sandwich)",
      "Simit",
      "Sultanahmet meatballs",
      "Stuffed mussels",
      "Kanlıca yogurt"
    ],
    "people": [
      "Mimar Sinan",
      "Orhan Pamuk",
      "Barış Manço",
      "Sezen Aksu"
    ],
    "rules": [
      "Remove shoes and cover shoulders/knees when entering mosques (headscarf for women).",
      "Tourist access may pause during prayer times.",
      "Exporting antiquities or old stones without a permit is illegal."
    ]
  },
  "gaziantep": {
    "foods": [
      "Pistachio Baklava",
      "Beyran soup",
      "Küşleme kebab",
      "Yuvalama",
      "Katmer"
    ],
    "people": [
      "Ahmet Ümit (novelist)",
      "Onat Kutlar (writer)"
    ],
    "rules": [
      "Do not touch mosaic surfaces in museums.",
      "Ask artisans before taking close-up portraits in the bazaar."
    ]
  },
  "mardin": {
    "foods": [
      "Kaburga dolması (stuffed ribs)",
      "Sembusek",
      "Syriac pastries",
      "Almond candy"
    ],
    "people": [
      "Aziz Sancar (Nobel Laureate, born in Savur/Mardin)"
    ],
    "rules": [
      "Dress modestly inside active monasteries and mosques.",
      "Respect residents' privacy along residential stone terraces."
    ]
  },
  "sanliurfa": {
    "foods": [
      "Urfa Kebab",
      "Çiğ köfte",
      "Şıllık dessert",
      "Mırra bitter coffee"
    ],
    "people": [
      "İbrahim Tatlıses",
      "Müslüm Gürses"
    ],
    "rules": [
      "Never feed unauthorized food to the sacred fish at Balıklıgöl.",
      "Stay behind protective barriers at Göbeklitepe."
    ]
  },
  "trabzon": {
    "foods": [
      "Kuymak (melted cheese & cornmeal)",
      "Akçaabat meatballs",
      "Hamsi (anchovy) dishes",
      "Karadeniz pide"
    ],
    "people": [
      "Suleiman the Magnificent (born in Trabzon)"
    ],
    "rules": [
      "Do not touch frescoes at Sümela Monastery.",
      "Never litter on alpine meadows and trails."
    ]
  },
  "izmir": {
    "foods": [
      "Boyoz & Kumru",
      "İzmir köfte",
      "Aegean olive-oil dishes",
      "Sakızlı muhallebi"
    ],
    "people": [
      "Homer (traditionally linked to Smyrna)",
      "Sezen Aksu"
    ],
    "rules": [
      "Do not climb onto ancient marble ruins in Ephesus.",
      "Use marked trails on archaeological sites."
    ]
  },
  "antalya": {
    "foods": [
      "Antalya Piyaz (with tahini)",
      "Şiş köfte",
      "Burnt goat-milk ice cream",
      "Fresh citrus"
    ],
    "people": [
      "Attalos II (founder of Attaleia)"
    ],
    "rules": [
      "Follow beach safety flags.",
      "Do not touch or sit on ancient theater stonework."
    ]
  },
  "konya": {
    "foods": [
      "Etli ekmek",
      "Fırın kebabı",
      "Bamya soup",
      "Mevlana candy"
    ],
    "people": [
      "Rumi (Mevlana Jalaluddin Rumi)",
      "Nasreddin Hodja (Akşehir)"
    ],
    "rules": [
      "Maintain quiet respect inside the Mevlana Shrine; follow dress guidelines.",
      "Stay on designated walkways at Çatalhöyük."
    ]
  },
  "singapur": {
    "foods": [
      "Hainanese Chicken Rice",
      "Laksa",
      "Chili Crab",
      "Kaya Toast"
    ],
    "people": [
      "Lee Kuan Yew (founding Prime Minister)"
    ],
    "rules": [
      "Littering, jaywalking, and eating/drinking on MRT trains carry heavy fines.",
      "Chewing gum import is restricted.",
      "Strict zero-tolerance drug laws apply."
    ]
  },
  "marakes": {
    "foods": [
      "Tagine",
      "Couscous",
      "Harira soup",
      "Moroccan mint tea"
    ],
    "people": [
      "Averroes / Ibn Rushd (scholar buried in Marrakech)",
      "Yves Saint Laurent"
    ],
    "rules": [
      "Bargaining is normal in souks—keep it friendly.",
      "Ask before photographing people or performers in Jemaa el-Fnaa.",
      "Non-Muslims generally cannot enter mosques (except Hassan II in Casablanca)."
    ]
  },
  "reykjavik": {
    "foods": [
      "Icelandic lamb soup (Kjötsúpa)",
      "Skyr",
      "Fresh Atlantic cod",
      "Rye bread (Rúgbrauð)"
    ],
    "people": [
      "Halldór Laxness (Nobel Prize author)",
      "Björk"
    ],
    "rules": [
      "Shower thoroughly before entering public pools or lagoons.",
      "Off-road driving is strictly illegal to protect fragile moss.",
      "Never turn your back on sneaker waves at Reynisfjara."
    ]
  },
  "havana": {
    "foods": [
      "Ropa Vieja",
      "Moros y Cristianos",
      "Tostones",
      "Cuban coffee"
    ],
    "people": [
      "José Martí",
      "Ernest Hemingway (lived near Havana)"
    ],
    "rules": [
      "Keep passport and tourist card copies with you.",
      "Confirm prices in advance for classic car rides and taxis."
    ]
  },
  "roma": {
    "foods": [
      "Carbonara & Cacio e Pepe",
      "Supplì (fried risotto balls)",
      "Roman-style pizza al taglio",
      "Artisanal Gelato"
    ],
    "people": [
      "Julius Caesar",
      "Michelangelo",
      "Federico Fellini"
    ],
    "rules": [
      "Do not sit or eat on the Spanish Steps or monumental fountains.",
      "Cover shoulders and knees inside St. Peter's Basilica and churches."
    ]
  },
  "barselona": {
    "foods": [
      "Pa amb tomàquet (tomato bread)",
      "Tapas & Patatas Bravas",
      "Seafood Paella",
      "Crema Catalana"
    ],
    "people": [
      "Antoni Gaudí",
      "Joan Miró",
      "Pablo Picasso (early years)"
    ],
    "rules": [
      "Dress appropriately when entering La Sagrada Família.",
      "Keep bags in front of you in crowded tourist corridors."
    ]
  },
  "londra": {
    "foods": [
      "Fish and Chips",
      "Sunday Roast & Yorkshire Pudding",
      "Full English Breakfast",
      "Borough Market street eats"
    ],
    "people": [
      "William Shakespeare",
      "Charles Dickens",
      "Ada Lovelace"
    ],
    "rules": [
      "Stand on the right side of Underground escalators so commuters can walk on the left.",
      "Queue patiently—cutting in line is a major faux pas."
    ]
  },
  "tokyo": {
    "foods": [
      "Edomae Sushi",
      "Tonkotsu & Shoyu Ramen",
      "Tempura & Yakitori",
      "Matcha & Wagashi sweets"
    ],
    "people": [
      "Hayao Miyazaki",
      "Haruki Murakami",
      "Hokusai"
    ],
    "rules": [
      "Keep voices quiet on trains and set phones to silent mode.",
      "Carry a small trash bag—public bins are scarce."
    ]
  },
  "bangkok": {
    "foods": [
      "Pad Thai",
      "Tom Yum Goong",
      "Som Tum (papaya salad)",
      "Mango Sticky Rice"
    ],
    "people": [
      "King Rama I (founder of the Chakri dynasty)"
    ],
    "rules": [
      "Never touch anyone's head or point feet at Buddha statues.",
      "Remove shoes before entering temple halls and some shops."
    ]
  },
  "bali": {
    "foods": [
      "Nasi Goreng",
      "Babi Guling / Ayam Betutu",
      "Sate Lilit",
      "Fresh tropical smoothie bowls"
    ],
    "people": [
      "I Gusti Ngurah Rai (Balinese national hero)"
    ],
    "rules": [
      "Wear a sarong and sash when entering Hindu temples.",
      "Never step over daily Canang Sari flower offerings on sidewalks."
    ]
  },
  "kahire": {
    "foods": [
      "Koshari (lentil, rice & pasta dish)",
      "Ful Medames",
      "Ta'ameya (Egyptian falafel)",
      "Kunafa"
    ],
    "people": [
      "Naguib Mahfouz (Nobel laureate)",
      "Hatshepsut & Ramesses II"
    ],
    "rules": [
      "Do not climb on the Pyramids or ancient monuments.",
      "Ask permission before photographing local residents."
    ]
  },
  "new-york": {
    "foods": [
      "New York-style pizza slice",
      "Bagels with lox & cream cheese",
      "Pastrami on rye",
      "Cheesecake"
    ],
    "people": [
      "Walt Whitman",
      "F. Scott Fitzgerald",
      "Lady Gaga"
    ],
    "rules": [
      "Tip 18–20% at sit-down restaurants.",
      "Keep walking with pedestrian flow—step aside before checking your phone."
    ]
  },
  "rio": {
    "foods": [
      "Feijoada (black bean stew)",
      "Pão de Queijo (cheese bread)",
      "Churrasco BBQ",
      "Açaí bowls & Caipirinha"
    ],
    "people": [
      "Oscar Niemeyer",
      "Tom Jobim",
      "Pelé"
    ],
    "rules": [
      "Avoid flashing phones or jewelry on quiet streets.",
      "Respect strong Atlantic rip currents—swim only near lifeguards."
    ]
  },
  "sidney": {
    "foods": [
      "Flat White coffee",
      "Sydney Rock Oysters",
      "Meat Pies",
      "Pavlova"
    ],
    "people": [
      "Jørn Utzon (Opera House architect)",
      "Banjo Paterson"
    ],
    "rules": [
      "Always swim between the red and yellow flags at surf beaches.",
      "Wear high-SPF sunscreen—Australian UV levels are extreme."
    ]
  },
  "seul": {
    "foods": [
      "Korean BBQ (Samgyeopsal)",
      "Bibimbap",
      "Tteokbokki & Kimchi Jjigae",
      "Bingsu shaved ice"
    ],
    "people": [
      "King Sejong the Great (creator of Hangul)",
      "Bong Joon-ho"
    ],
    "rules": [
      "Use both hands when giving or receiving items from elders.",
      "Do not stick chopsticks upright into a bowl of rice."
    ]
  },
  "prag": {
    "foods": [
      "Svíčková (beef in cream sauce)",
      "Goulash with bread dumplings",
      "Trdelník chimney cake",
      "Czech pilsner"
    ],
    "people": [
      "Franz Kafka",
      "Antonín Dvořák",
      "Alphonse Mucha"
    ],
    "rules": [
      "Validate paper transit tickets before entering metro platforms.",
      "Avoid unlicensed street currency exchange booths."
    ]
  },
  "dubrovnik": {
    "foods": [
      "Black Cuttlefish Risotto",
      "Peka slow-cooked meat/octopus",
      "Ston Oysters",
      "Rožata custard"
    ],
    "people": [
      "Marin Držić (Renaissance playwright)",
      "Ruđer Bošković"
    ],
    "rules": [
      "Do not walk around Old Town in swimwear—fines apply.",
      "Avoid sitting on historic church steps."
    ]
  },
  "amalfi": {
    "foods": [
      "Scialatielli ai frutti di mare",
      "Sfogliatella pastries",
      "Caprese salad",
      "Limoncello"
    ],
    "people": [
      "Flavio Gioia (linked to the mariner's compass)"
    ],
    "rules": [
      "Do not wear swimwear in town streets away from the beach.",
      "Reserve ferry or bus seats early in peak summer."
    ]
  },
  "galapagos": {
    "foods": [
      "Fresh Ceviche",
      "Encebollado fish stew",
      "Bolón de verde (plantain dumplings)"
    ],
    "people": [
      "Charles Darwin (1835 HMS Beagle voyage)"
    ],
    "rules": [
      "Stay at least 2 meters away from all wildlife.",
      "Never use flash photography near animals.",
      "Do not bring seeds, soil, or fresh fruit between islands."
    ]
  },
  "jokulsarlon": {
    "foods": [
      "Langoustine lobster soup (Höfn)",
      "Icelandic lamb",
      "Rye bread & smoked trout"
    ],
    "people": [
      "Einar Jónsson & local glacier guides"
    ],
    "rules": [
      "Never step onto floating icebergs.",
      "Watch sneaker waves at Diamond Beach.",
      "Follow guide instructions inside winter ice caves."
    ]
  },
  "zanzibar": {
    "foods": [
      "Zanzibar Pizza (Forodhani)",
      "Urojo (Zanzibar Mix)",
      "Spiced octopus curry",
      "Fresh sugarcane juice"
    ],
    "people": [
      "Freddie Mercury (born in Stone Town)"
    ],
    "rules": [
      "Dress modestly (shoulders & knees covered) when walking in Stone Town.",
      "Ask permission before photographing locals.",
      "Do not buy shells or coral souvenirs."
    ]
  },
  "serengeti": {
    "foods": [
      "Nyama Choma (grilled meat)",
      "Ugali & Sukuma Wiki",
      "Tanzanian spiced chai"
    ],
    "people": [
      "Bernhard & Michael Grzimek (Serengeti conservation pioneers)"
    ],
    "rules": [
      "Never exit safari vehicles outside designated picnic zones.",
      "Keep noise low around wildlife and never litter.",
      "Single-use plastic bags are banned in Tanzania."
    ]
  },
  "yosemite": {
    "foods": [
      "California sourdough & trail chili",
      "Sierra trout",
      "Artisanal camp coffee"
    ],
    "people": [
      "John Muir (conservationist)",
      "Ansel Adams (photographer)"
    ],
    "rules": [
      "Store all scented items and food in bear lockers.",
      "Stay on paved/marked paths above waterfalls.",
      "Never feed squirrels, deer, or bears."
    ]
  },
  "plitvice": {
    "foods": [
      "Lika lamb under the bell (Peka)",
      "Base cheese (Škripavac)",
      "Plum strudel"
    ],
    "people": [
      "Ivo Pevalek (botanist who protected the travertines)"
    ],
    "rules": [
      "Swimming in Plitvice Lakes is strictly prohibited.",
      "Stay on wooden boardwalks—never step off-trail.",
      "Drones are banned inside the national park."
    ]
  },
  "seyseller": {
    "foods": [
      "Octopus coconut curry",
      "Grilled red snapper",
      "Breadfruit chips",
      "Ladob banana dessert"
    ],
    "people": [
      "Sir James Mancham (founding president)"
    ],
    "rules": [
      "Protect endemic coco de mer palms—export requires official permits.",
      "Use reef-safe sunscreen.",
      "Do not disturb nesting sea turtles."
    ]
  },
  "jeju": {
    "foods": [
      "Jeju Black Pork BBQ",
      "Abalone porridge (Jeonbokjuk)",
      "Hallabong citrus sweets"
    ],
    "people": [
      "Jeju Haenyeo (UNESCO-listed women sea divers)"
    ],
    "rules": [
      "Reserve Hallasan summit hikes online in advance.",
      "Carry out your own trash from coastal trails.",
      "Respect haenyeo divers' work areas."
    ]
  },
  "palawan": {
    "foods": [
      "Chicken Inasal",
      "Kinilaw (Filipino ceviche)",
      "Fresh mango & halo-halo"
    ],
    "people": [
      "Local Calamianes & Tagbanua sea stewards"
    ],
    "rules": [
      "Single-use plastics are restricted on El Nido island tours.",
      "Never touch coral or stand on reefs.",
      "Pay the mandatory Eco-Tourism Development Fee."
    ]
  },
  "geiranger": {
    "foods": [
      "Norwegian salmon & brown cheese (Brunost)",
      "Fårikål (lamb & cabbage)",
      "Waffles with berry jam"
    ],
    "people": [
      "Local fjord cliff-farm families of Skageflå"
    ],
    "rules": [
      "Respect drone no-fly zones over the village and waterfalls.",
      "Drive carefully on steep hairpin roads and yield to buses.",
      "Leave no trace on mountain trails."
    ]
  },
  "grand-canyon": {
    "foods": [
      "Navajo frybread tacos",
      "Sonoran hot dogs",
      "Prickly pear prickly-lemonade"
    ],
    "people": [
      "John Wesley Powell (1869 Colorado River expedition)"
    ],
    "rules": [
      "Never throw rocks or coins into the canyon.",
      "Keep wildlife wild—do not feed squirrels or elk."
    ]
  },
  "san-francisco": {
    "foods": [
      "Sourdough clam chowder bread bowl",
      "Mission-style burritos",
      "Dungeness crab",
      "Ghirardelli chocolate"
    ],
    "people": [
      "Jack London",
      "Ansel Adams"
    ],
    "rules": [
      "Never leave bags visible inside parked rental cars.",
      "Dress in warm layers for sudden coastal fog."
    ]
  },
  "los-angeles": {
    "foods": [
      "Street birria & al pastor tacos",
      "In-N-Out burger",
      "Korean BBQ in Koreatown",
      "California avocado toast"
    ],
    "people": [
      "Charlie Chaplin",
      "Walt Disney"
    ],
    "rules": [
      "Obey beach rip-current flags.",
      "Check parking signs carefully to avoid towing."
    ]
  },
  "banff": {
    "foods": [
      "Alberta bison burger",
      "BeaverTails pastry",
      "Maple cedar salmon"
    ],
    "people": [
      "Mary Schäffer (early Rockies explorer)"
    ],
    "rules": [
      "Carry bear spray on trails and know how to use it.",
      "Never approach elk or bears."
    ]
  },
  "meksika": {
    "foods": [
      "Tacos al pastor",
      "Cochinita pibil (Yucatán slow-roasted pork)",
      "Guacamole & fresh ceviche",
      "Churros"
    ],
    "people": [
      "Frida Kahlo",
      "Octavio Paz"
    ],
    "rules": [
      "Shower before entering cenotes and avoid chemical sunscreen to keep groundwater pure.",
      "Do not climb Mayan pyramids."
    ]
  },
  "victoria-falls": {
    "foods": [
      "Sadza (maize porridge) & bream fish",
      "Biltong dried meat",
      "Zambezi ginger beer"
    ],
    "people": [
      "David Livingstone (1855 explorer)",
      "Local Tonga & Lozi custodians"
    ],
    "rules": [
      "Do not lean over unfenced gorge cliffs.",
      "Bring a waterproof poncho during high-water spray months."
    ]
  },
  "cape-town": {
    "foods": [
      "Bobotie spiced bake",
      "Cape Malay curry",
      "Braai barbecue",
      "Biltong & Malva pudding"
    ],
    "people": [
      "Nelson Mandela",
      "Archbishop Desmond Tutu"
    ],
    "rules": [
      "Do not feed baboons along Cape Peninsula roads.",
      "Use official taxis or Uber at night."
    ]
  },
  "dubai": {
    "foods": [
      "Shawarma & Machboos spiced rice",
      "Luqaimat honey dumplings",
      "Arabic coffee & dates"
    ],
    "people": [
      "Sheikh Rashid bin Saeed Al Maktoum"
    ],
    "rules": [
      "Dress modestly in historic quarters and mosques.",
      "Public displays of affection and photography of strangers without consent are restricted."
    ]
  },
  "tac-mahal": {
    "foods": [
      "Agra Petha (candied ash gourd)",
      "Butter chicken & Garlic Naan",
      "Biryani",
      "Masala Chai"
    ],
    "people": [
      "Shah Jahan",
      "Ustad Ahmad Lahori (chief architect)"
    ],
    "rules": [
      "Remove shoes or wear shoe covers on the white marble plinth.",
      "Closed on Fridays; photography inside the main tomb chamber is prohibited."
    ]
  },
  "queenstown": {
    "foods": [
      "Fergburger",
      "New Zealand lamb & Bluff oysters",
      "Green-lipped mussels",
      "Hokey Pokey ice cream"
    ],
    "people": [
      "Sir Edmund Hillary (NZ mountaineer)"
    ],
    "rules": [
      "Check 'Check, Clean, Dry' biosecurity rules for hiking boots.",
      "Follow alpine weather advisories before tramping."
    ]
  }
};

window.REGIONS = {
  turkiye: "Türkiye",
  avrupa: "Europe",
  asya: "Asia",
  ortadogu: "Middle East",
  amerika: "Americas",
  afrika: "Africa",
  okyanusya: "Oceania"
};

/* Sub-regions used by the region filter, so "North America" works on its own. */
window.SUBREGIONS = {
  turkiye: { label: "Türkiye", parent: "turkiye" },
  avrupa: { label: "Europe", parent: "avrupa" },
  asya: { label: "Asia", parent: "asya" },
  ortadogu: { label: "Middle East", parent: "ortadogu" },
  "kuzey-amerika": { label: "North America", parent: "amerika" },
  "guney-amerika": { label: "South &amp; Central America", parent: "amerika" },
  karayipler: { label: "Caribbean", parent: "amerika" },
  afrika: { label: "Africa", parent: "afrika" },
  okyanusya: { label: "Oceania", parent: "okyanusya" }
};

/* Destination -> sub-region. Anything not listed falls back to its parent region. */
window.DEST_SUBREGION = {
  "new-york": "kuzey-amerika", "yosemite": "kuzey-amerika", "grand-canyon": "kuzey-amerika",
  "san-francisco": "kuzey-amerika", "los-angeles": "kuzey-amerika",
  "moraine": "kuzey-amerika", "banff": "kuzey-amerika",
  "machu-picchu": "guney-amerika", "iguazu": "guney-amerika", "rio": "guney-amerika",
  "galapagos": "guney-amerika",
  "meksika": "kuzey-amerika",
  "havana": "karayipler"
};

window.TYPES = {
  ada: "Islands",
  doga: "Nature & Wildlife",
  sahil: "Beaches & Coasts",
  sehir: "Cities",
  tarih: "History & Culture"
};

window.MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

window.YOUTUBE_VIDEOS = {
  "kapadokya": [
    {
      "id": "PeXA0tmTWow",
      "title": "15 Tips I Wish I Knew Before Visiting Cappadocia, Turkey",
      "channel": "Camden David"
    },
    {
      "id": "4YSfhE1xZ_s",
      "title": "Perfect 7 Day Turkey Itinerary: Istanbul & Cappadocia",
      "channel": "NALBA TRAVELS"
    }
  ],
  "maldivler": [
    {
      "id": "RZkcGIDgxbs",
      "title": "Complete Maldives Travel Guide, Itinerary & Tips",
      "channel": "Distance between"
    },
    {
      "id": "Gfzg7k9WQ00",
      "title": "Maldives Local Island vs Resort: Which Should You Choose?",
      "channel": "Chithra Nair"
    }
  ],
  "paris": [
    {
      "id": "OJ6yd5mmuAU",
      "title": "20 Things I Wish I Knew Before Visiting Paris",
      "channel": "Destination Well Known"
    },
    {
      "id": "pSucxmTc7iM",
      "title": "Paris Travel Guide: Best Places to Visit & Tips",
      "channel": "Angelica & Aileen Wanders"
    }
  ],
  "bora-bora": [
    {
      "id": "gSudm8JWvlQ",
      "title": "Top Places & Things To Do in Bora Bora - Travel Guide",
      "channel": "Ryan Shirley"
    },
    {
      "id": "cjqxDIzbhR4",
      "title": "Bora Bora, French Polynesia | 10 Best Things To Do",
      "channel": "World Wild Hearts"
    }
  ],
  "santorini": [
    {
      "id": "QPpHQwNspgw",
      "title": "Santorini Beginner's Guide [All the Basics in 5 Min]",
      "channel": "Greece Explained"
    },
    {
      "id": "awitGiqEcXo",
      "title": "Santorini Greece Travel Guide: 14 Essential Tips",
      "channel": "Your Guides Abroad"
    }
  ],
  "pamukkale": [
    {
      "id": "PeXA0tmTWow",
      "title": "Turkey Travel Tips & Ancient Sites Guide",
      "channel": "Camden David"
    },
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: 25 Things to Know Before You Go",
      "channel": "Turkey Travel Planner"
    }
  ],
  "machu-picchu": [
    {
      "id": "_OAwXV25Fls",
      "title": "How to Get to Machu Picchu | The Ultimate Travel Guide",
      "channel": "Sharing the Road"
    },
    {
      "id": "wL8DVk6HcwY",
      "title": "Machu Picchu | How To Do It The Right Way! (Full Guide)",
      "channel": "True Wander Travel"
    }
  ],
  "kyoto": [
    {
      "id": "2s4DY-zxAK8",
      "title": "38 Tips I Wish I Knew Before Visiting Kyoto, Japan",
      "channel": "Camden David"
    },
    {
      "id": "3gX-umzVl9s",
      "title": "Kyoto Travel Guide - The Best Things to Do in Kyoto",
      "channel": "Allan Su"
    }
  ],
  "moraine": [
    {
      "id": "rikFjpAxF5U",
      "title": "Moraine Lake, Lake Louise & Banff Tour",
      "channel": "Banff Everyday Tours"
    },
    {
      "id": "mmzKok7GYLc",
      "title": "Lake Moraine | Banff National Park, Canada",
      "channel": "ClicksQue"
    }
  ],
  "venedik": [
    {
      "id": "n9izQWMNBcY",
      "title": "27 Tips I Wish I Knew Before Visiting Venice, Italy",
      "channel": "Camden David"
    },
    {
      "id": "_-jXghNI3go",
      "title": "Venice in a Day Guide | Perfect Itinerary & Tips",
      "channel": "the tour guy"
    }
  ],
  "petra": [
    {
      "id": "N4IBbMQSPlk",
      "title": "12 Essential Travel Tips when Visiting Petra & Jordan",
      "channel": "Suitcase Monkey"
    },
    {
      "id": "9-8-pNr06ok",
      "title": "Petra & Wadi Rum Jordan Travel Guide 4K",
      "channel": "Island Hopper TV"
    }
  ],
  "iguazu": [
    {
      "id": "kY5G8s99Fl8",
      "title": "Iguazu Falls Vacation Travel Guide",
      "channel": "Expedia"
    },
    {
      "id": "Zsq71FYMDAs",
      "title": "Top Five Things To Know Before You Visit Iguazu Falls",
      "channel": "Don't Wonder Explore"
    }
  ],
  "halong": [
    {
      "id": "XRUw6-GoS24",
      "title": "Ha Long Bay, Vietnam | 2-Day Cruise Full Guide",
      "channel": "World Wild Hearts"
    },
    {
      "id": "exu8lWPIWmY",
      "title": "Ha Long Bay Itinerary & Experience Travel Guide",
      "channel": "Vivu Halong"
    }
  ],
  "matterhorn": [
    {
      "id": "HF9r9yfOTLQ",
      "title": "3 Day Zermatt Itinerary: Ultimate Guide for the Matterhorn",
      "channel": "The Traveling Swiss"
    },
    {
      "id": "sz_f1Vf1PF8",
      "title": "Zermatt, Switzerland: The Matterhorn & Swiss Alps",
      "channel": "Rick Steves' Europe"
    }
  ],
  "istanbul": [
    {
      "id": "1k28YrkLC5k",
      "title": "19 Tips I Wish I Knew Before Visiting Istanbul",
      "channel": "Camden David"
    },
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: 25 Things to Know Before You Go",
      "channel": "Turkey Travel Planner"
    }
  ],
  "gaziantep": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel & Culinary Guide: 25 Things to Know",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "4YSfhE1xZ_s",
      "title": "Turkey Travel Vlog & Cultural Itinerary",
      "channel": "NALBA TRAVELS"
    }
  ],
  "mardin": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: Culture, Food & History",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "1k28YrkLC5k",
      "title": "Essential Turkey Travel Tips for First-Timers",
      "channel": "Camden David"
    }
  ],
  "sanliurfa": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: 25 Things to Know Before You Go",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "4YSfhE1xZ_s",
      "title": "Exploring Turkey: History & Heritage",
      "channel": "NALBA TRAVELS"
    }
  ],
  "trabzon": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: Regions, Culture & Tips",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "1k28YrkLC5k",
      "title": "Turkey Travel Tips & Practical Advice",
      "channel": "Camden David"
    }
  ],
  "izmir": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: Aegean Coast & Beyond",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "4YSfhE1xZ_s",
      "title": "Turkey Itinerary & Travel Vlog",
      "channel": "NALBA TRAVELS"
    }
  ],
  "antalya": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: 25 Things to Know Before You Go",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "1k28YrkLC5k",
      "title": "Turkey Travel Tips for First-Time Visitors",
      "channel": "Camden David"
    }
  ],
  "konya": [
    {
      "id": "sCVdZdqUz5E",
      "title": "Turkey Travel Guide: History, Food & Etiquette",
      "channel": "Turkey Travel Planner"
    },
    {
      "id": "4YSfhE1xZ_s",
      "title": "7 Day Turkey Cultural Itinerary",
      "channel": "NALBA TRAVELS"
    }
  ],
  "singapur": [
    {
      "id": "P_q3BdrFsLI",
      "title": "Singapore Vacation Travel Guide",
      "channel": "Expedia"
    },
    {
      "id": "HSTjtbScj3M",
      "title": "Singapore Travel Guide: Transport, Food & Rules",
      "channel": "The Destination"
    }
  ],
  "marakes": [
    {
      "id": "0NkAE4N8E1A",
      "title": "Marrakech, Morocco | 10 Best Things To Do",
      "channel": "World Wild Hearts"
    },
    {
      "id": "Ctxs0cH7DB4",
      "title": "Best Things To Do in Marrakesh Morocco Travel Guide 4K",
      "channel": "Island Hopper TV"
    }
  ],
  "reykjavik": [
    {
      "id": "2nsYB81_n70",
      "title": "Reykjavik Travel Tips for First-Timers",
      "channel": "Happy to Wander"
    },
    {
      "id": "xZM0Zw3RMYQ",
      "title": "19 Tips I Wish I Knew Before Visiting Iceland",
      "channel": "Camden David"
    }
  ],
  "havana": [
    {
      "id": "qH97HkX6GBE",
      "title": "7 Days in Cuba | What I Wish I Knew Before Going",
      "channel": "Naser"
    },
    {
      "id": "N4ZMYokojGw",
      "title": "Cuba & Havana Vacation Travel Guide",
      "channel": "Expedia"
    }
  ],
  "roma": [
    {
      "id": "XBbzOKhG1bQ",
      "title": "Best Things To Do in Rome Italy 4K",
      "channel": "Island Hopper TV"
    },
    {
      "id": "x4qv5vCQylo",
      "title": "Rome Italy Walking Tour in 4K — Ultimate Travel Guide",
      "channel": "PixelPulse Travels"
    }
  ],
  "barselona": [
    {
      "id": "80bt-qog5c4",
      "title": "Barcelona Travel Tips for First-Timers | 20+ Must-Knows",
      "channel": "Happy to Wander"
    },
    {
      "id": "Hst12ZP3oS8",
      "title": "10 Things You Should Know Before Visiting Barcelona",
      "channel": "Patrick Guide Barcelona"
    }
  ],
  "londra": [
    {
      "id": "koEAL2zx9AY",
      "title": "How To Spend 3 Days In London | Travel Guide & Itinerary",
      "channel": "The Lost Postcards"
    },
    {
      "id": "mWCavIiDLug",
      "title": "London Travel Tips: Complete Planning Guide",
      "channel": "the tour guy"
    }
  ],
  "tokyo": [
    {
      "id": "0MQKLUkAUf8",
      "title": "How to Spend 5 Days in Tokyo - Japan Travel Itinerary",
      "channel": "Inaka Adventure"
    },
    {
      "id": "BX7AhPb2aj8",
      "title": "51 Tips I Wish I Knew Before Visiting Tokyo, Japan",
      "channel": "Camden David"
    }
  ],
  "bangkok": [
    {
      "id": "edCiLwmmqZw",
      "title": "Bangkok For Beginners: Complete First-Visit Guide",
      "channel": "Cal"
    },
    {
      "id": "ub8_GxHvSy4",
      "title": "The Ultimate Bangkok Itinerary for First-Time Visitors",
      "channel": "Bangkok Jack"
    }
  ],
  "bali": [
    {
      "id": "k_SajaEVu4E",
      "title": "Everything You Need to Know Before Going to Bali",
      "channel": "Dian Huang"
    },
    {
      "id": "2q91J52NFGs",
      "title": "Bali Travel Guide: Ubud, Nusa Penida & Temples",
      "channel": "Saturday Shooters"
    }
  ],
  "kahire": [
    {
      "id": "oYDsp3J9uc0",
      "title": "5 Must-Know Tips When Visiting Cairo, Egypt",
      "channel": "Opentiera"
    },
    {
      "id": "PAHcY-1QnYs",
      "title": "Ultimate Guide to the Giza Pyramids, Sphinx & Museum",
      "channel": "The Awkward Tourists"
    }
  ],
  "new-york": [
    {
      "id": "TT2R5B9F3EQ",
      "title": "How To See NYC in 3 Days (Without The Stress!)",
      "channel": "Jon Barr"
    },
    {
      "id": "7j6QtROKHRQ",
      "title": "New York City 1-Day Highlights Itinerary",
      "channel": "Cheresa Loves Travel"
    }
  ],
  "rio": [
    {
      "id": "QaZjbKbBdIo",
      "title": "15 Best Things to Do in Rio de Janeiro, Brazil",
      "channel": "Go Places with Tati & Brennan"
    },
    {
      "id": "ZYA0Bz3Tsl8",
      "title": "How to Spend 4 Days in Rio de Janeiro - Travel Guide",
      "channel": "Top Travel"
    }
  ],
  "sidney": [
    {
      "id": "xltecjj3g6c",
      "title": "Sydney, Australia | 15 Best Things To Do (+ Travel Tips)",
      "channel": "World Wild Hearts"
    },
    {
      "id": "OrIDTJH2ZZM",
      "title": "Sydney Vacation Travel Guide",
      "channel": "Expedia"
    }
  ],
  "seul": [
    {
      "id": "aVOh6Vc2SgU",
      "title": "Top Things to Do in Seoul, Korea | Ultimate Travel Guide",
      "channel": "Martijn Around The World"
    },
    {
      "id": "0JCGDm9NqzI",
      "title": "Seoul Travel Guide: Where to Go & What to Eat",
      "channel": "Paddy Doyle"
    }
  ],
  "prag": [
    {
      "id": "i8lxNlCVvQ4",
      "title": "How to Spend 3 Days in Prague, Czech Republic",
      "channel": "Exotic Vacation"
    },
    {
      "id": "X5VZcuaJSKk",
      "title": "Prague Travel Itinerary & Tips",
      "channel": "Martijn Around The World"
    }
  ],
  "dubrovnik": [
    {
      "id": "WHxPL0bYa0k",
      "title": "Dubrovnik, Croatia | 10 Best Things To Do",
      "channel": "World Wild Hearts"
    },
    {
      "id": "Loq-IToiopw",
      "title": "24 Tips I Wish I Knew Before Visiting Dubrovnik",
      "channel": "Camden David"
    }
  ],
  "amalfi": [
    {
      "id": "G6uXu_3RK0I",
      "title": "Italy's Amalfi Coast Travel Guide: All Towns Explored",
      "channel": "World Travel Guide"
    },
    {
      "id": "K5qp5NzgANw",
      "title": "15 Things I Wish I Knew Before Visiting the Amalfi Coast",
      "channel": "Destination Well Known"
    }
  ],
  "galapagos": [
    {
      "id": "xS6Bn5RKCb8",
      "title": "15 Things You Should Know Before You Go to the Galapagos Islands",
      "channel": "Lucas World Travel"
    },
    {
      "id": "85yLncbNi8c",
      "title": "How to Spend 5 Days in Galapagos Islands, Ecuador",
      "channel": "Exotic Vacation"
    }
  ],
  "jokulsarlon": [
    {
      "id": "TFo1hS34VUo",
      "title": "South Coast & Jökulsárlón Glacier Lagoon Tour in Iceland",
      "channel": "Viator"
    },
    {
      "id": "jFOaBFz51cc",
      "title": "Diamond Beach and the Jökulsárlón Glacier Lagoon",
      "channel": "TheSlowTraveler"
    }
  ],
  "zanzibar": [
    {
      "id": "F7FDgT2182k",
      "title": "15 Things To See and Do in Zanzibar | Travel Guide",
      "channel": "Travel Max"
    },
    {
      "id": "Vm9iDoAVAV4",
      "title": "Paradise in Zanzibar: Top Things To Do",
      "channel": "Kemoy Martin"
    }
  ],
  "serengeti": [
    {
      "id": "DqmiZlhuAYg",
      "title": "How To Visit The Serengeti - African Safari Travel Guide",
      "channel": "Ryan Shirley"
    },
    {
      "id": "blaRjrB-llQ",
      "title": "Tanzania 1 Week Safari: Serengeti & Ngorongoro Crater",
      "channel": "Karl Watson"
    }
  ],
  "yosemite": [
    {
      "id": "Ws3hJ_Ruogc",
      "title": "Yosemite National Park – Travel Guide for First-Time Visitors",
      "channel": "Crosby Grace Travels"
    },
    {
      "id": "R1K1ZIUKGJw",
      "title": "The Ultimate Yosemite Travel Guide",
      "channel": "Travel Eaz"
    }
  ],
  "plitvice": [
    {
      "id": "4b1y5mTspGI",
      "title": "What to Do In Plitvice Lakes National Park",
      "channel": "Hobarts Abroad"
    },
    {
      "id": "YFY5d5JkcBQ",
      "title": "Plitvice Lakes National Park - Rick Steves' Europe",
      "channel": "Rick Steves' Europe"
    }
  ],
  "seyseller": [
    {
      "id": "Mso-mOyvAEI",
      "title": "Seychelles Ultimate 10-Day Itinerary: Mahé, Praslin, La Digue",
      "channel": "ROMY | TRAVELDICTED"
    },
    {
      "id": "GqfrwtyLmQI",
      "title": "Seychelles Travel Guide - 17 Things To Do",
      "channel": "Experience Luxury Travel"
    }
  ],
  "jeju": [
    {
      "id": "UUZGLWeja_s",
      "title": "Jeju Island, South Korea | 10 Best Things To Do",
      "channel": "World Wild Hearts"
    },
    {
      "id": "e4sk0qoY9VE",
      "title": "Jeju Island Travel Guide: Itinerary & Budget Tips",
      "channel": "Angelica & Aileen Wanders"
    }
  ],
  "palawan": [
    {
      "id": "CBpI5V1Wvbc",
      "title": "El Nido Palawan Ultimate Travel Guide & Island Hopping",
      "channel": "GALA NI CED"
    },
    {
      "id": "qJelQGqoMtQ",
      "title": "El Nido Palawan DIY Travel Guide",
      "channel": "GO with MEL"
    }
  ],
  "geiranger": [
    {
      "id": "tuK07nTBEek",
      "title": "What To Do In Geiranger, Norway | Fjord & Hike Guide",
      "channel": "Freestyle Travelers"
    },
    {
      "id": "4R5bNuWjBgg",
      "title": "Geiranger - Practical Guide to Norway's Most Famous Fjord",
      "channel": "Xplore Norway"
    }
  ],
  "grand-canyon": [
    {
      "id": "j9xO4dMuS0U",
      "title": "A Beginner's Guide to Grand Canyon National Park & South Rim",
      "channel": "Sojourn Expedition"
    },
    {
      "id": "B3HhrYdzkiQ",
      "title": "Grand Canyon Arizona Travel Guide 4K",
      "channel": "Living in Arizona Now"
    }
  ],
  "san-francisco": [
    {
      "id": "cjlza_Uj2iU",
      "title": "Top Things to See & Do in San Francisco (Full Guide)",
      "channel": "Aly Smalls"
    },
    {
      "id": "o9XUwcyER1Y",
      "title": "23 Best Things to Do and See in San Francisco",
      "channel": "Aly Smalls"
    }
  ],
  "los-angeles": [
    {
      "id": "qBK68vUdpMc",
      "title": "Best Things To Do in Los Angeles 4K",
      "channel": "Island Hopper TV"
    },
    {
      "id": "AxQS06i46ys",
      "title": "Los Angeles California Travel Guide 4K",
      "channel": "Island Hopper TV"
    }
  ],
  "banff": [
    {
      "id": "3WLn1SWHAQA",
      "title": "12 Essential Banff & Lake Louise Travel Tips",
      "channel": "Suitcase Monkey"
    },
    {
      "id": "M-pN991y0_o",
      "title": "Lake Louise & Banff National Park Guide",
      "channel": "Must Do Canada"
    }
  ],
  "meksika": [
    {
      "id": "T7_K7gYdpgg",
      "title": "How to Visit Chichén Itzá the Best Way",
      "channel": "EverythingPlayaDelCarmen"
    },
    {
      "id": "pUHVNkDVeqU",
      "title": "Tulum Ruins vs. Chichén Itzá Travel Guide",
      "channel": "Sunnomads"
    }
  ],
  "victoria-falls": [
    {
      "id": "gPQRObKvGe4",
      "title": "Visiting Victoria Falls (Everything You Need to Know!)",
      "channel": "Ella McKendrick"
    },
    {
      "id": "qRnrFwID60o",
      "title": "Victoria Falls: Guide to Africa's Breathtaking Wonder",
      "channel": "Globetrotter Diaries"
    }
  ],
  "cape-town": [
    {
      "id": "13u-JcPWbkQ",
      "title": "Cape Town, South Africa | 20 Best Things To Do",
      "channel": "World Wild Hearts"
    },
    {
      "id": "1Ppoi0uLuDo",
      "title": "Cape Town Travel Guide & Essential Tips",
      "channel": "World Wild Hearts"
    }
  ],
  "dubai": [
    {
      "id": "wDZiQH0noB4",
      "title": "Top 10 Places To Visit in The UAE & Dubai",
      "channel": "Ryan Shirley"
    },
    {
      "id": "U5BDqEsOnu8",
      "title": "20 Things To Know Before Visiting Dubai UAE",
      "channel": "Nomac Guides"
    }
  ],
  "tac-mahal": [
    {
      "id": "G1kWmA2yWEQ",
      "title": "Taj Mahal Travel Guide | Agra, India",
      "channel": "Retirement Travelers"
    },
    {
      "id": "inASoVvIZVU",
      "title": "What You Must Know Before Visiting the Taj Mahal",
      "channel": "Explorin with Laurin"
    }
  ],
  "queenstown": [
    {
      "id": "LeiJdqeI1sg",
      "title": "Queenstown to Milford Sound Trip Guide",
      "channel": "Virtual Journeys"
    },
    {
      "id": "juZi4ODQFFA",
      "title": "12 Top Things To Do in Queenstown, New Zealand",
      "channel": "Dane and Stacey"
    }
  ]
};

window.GALLERY_QUERIES = {
  "kapadokya": [
    "Cappadocia hot air balloons",
    "Goreme Open Air Museum",
    "Uchisar Castle Cappadocia",
    "Pasabag fairy chimneys"
  ],
  "maldivler": [
    "Maldives water villas",
    "Maldives coral reef",
    "Male Maldives",
    "Maldives sunset beach"
  ],
  "paris": [
    "Eiffel Tower Paris",
    "Louvre Museum Paris",
    "Montmartre Sacre Coeur",
    "Seine river Paris"
  ],
  "bora-bora": [
    "Bora Bora Mount Otemanu",
    "Bora Bora lagoon",
    "Matira Beach Bora Bora",
    "Bora Bora bungalows"
  ],
  "santorini": [
    "Oia Santorini",
    "Fira Santorini caldera",
    "Santorini blue dome",
    "Red Beach Santorini"
  ],
  "pamukkale": [
    "Pamukkale travertines",
    "Hierapolis theatre",
    "Cleopatra pool Pamukkale",
    "Pamukkale sunset"
  ],
  "machu-picchu": [
    "Machu Picchu Peru",
    "Huayna Picchu",
    "Cusco Sacred Valley",
    "Aguas Calientes Peru"
  ],
  "kyoto": [
    "Kiyomizu-dera Kyoto",
    "Fushimi Inari Taisha",
    "Arashiyama Bamboo Grove",
    "Kinkaku-ji Kyoto"
  ],
  "moraine": [
    "Moraine Lake Banff",
    "Valley of the Ten Peaks",
    "Banff National Park",
    "Lake Louise Alberta"
  ],
  "venedik": [
    "Grand Canal Venice",
    "St Mark Basilica Venice",
    "Rialto Bridge Venice",
    "Burano Venice"
  ],
  "petra": [
    "Al-Khazneh Petra",
    "Siq Petra Jordan",
    "Ad Deir Monastery Petra",
    "Petra Jordan"
  ],
  "iguazu": [
    "Iguazu Falls Devil Throat",
    "Iguazu Falls Argentina",
    "Iguazu Falls Brazil",
    "Iguazu National Park"
  ],
  "halong": [
    "Ha Long Bay Vietnam",
    "Ha Long Bay limestone",
    "Sung Sot Cave",
    "Ti Top Island Ha Long"
  ],
  "matterhorn": [
    "Matterhorn Zermatt",
    "Gornergrat railway",
    "Zermatt village",
    "Riffelsee Matterhorn"
  ],
  "istanbul": [
    "Hagia Sophia Istanbul",
    "Blue Mosque Istanbul",
    "Galata Tower Istanbul",
    "Bosphorus Istanbul"
  ],
  "gaziantep": [
    "Gaziantep Castle",
    "Zeugma Mosaic Museum",
    "Gaziantep baklava",
    "Gaziantep Copper Bazaar"
  ],
  "mardin": [
    "Mardin old city",
    "Deyrulzafaran Monastery",
    "Kasimiye Madrasa Mardin",
    "Midyat Mardin"
  ],
  "sanliurfa": [
    "Gobekli Tepe",
    "Balikligol Sanliurfa",
    "Harran beehive houses",
    "Halfeti Sanliurfa"
  ],
  "trabzon": [
    "Sumela Monastery Trabzon",
    "Uzungol Trabzon",
    "Hagia Sophia Trabzon",
    "Trabzon mountains"
  ],
  "izmir": [
    "Library of Celsus Ephesus",
    "Izmir Clock Tower",
    "Sirince Izmir",
    "Ephesus theatre"
  ],
  "antalya": [
    "Kaleici Antalya",
    "Duden Waterfalls Antalya",
    "Hadrian Gate Antalya",
    "Konyaalti Beach"
  ],
  "konya": [
    "Mevlana Museum Konya",
    "Alaeddin Mosque Konya",
    "Catalhoyuk",
    "Sille Konya"
  ],
  "singapur": [
    "Marina Bay Sands Singapore",
    "Gardens by the Bay",
    "Merlion Singapore",
    "Chinatown Singapore"
  ],
  "marakes": [
    "Jemaa el-Fnaa Marrakech",
    "Jardin Majorelle",
    "Koutoubia Mosque",
    "Ben Youssef Madrasa"
  ],
  "reykjavik": [
    "Hallgrimskirkja Reykjavik",
    "Blue Lagoon Iceland",
    "Gullfoss Iceland",
    "Aurora Borealis Iceland"
  ],
  "havana": [
    "Old Havana Cuba",
    "El Capitolio Havana",
    "Malecon Havana",
    "Classic cars Havana"
  ],
  "roma": [
    "Colosseum Rome",
    "Pantheon Rome",
    "Trevi Fountain Rome",
    "St Peter Basilica Vatican"
  ],
  "barselona": [
    "Sagrada Familia Barcelona",
    "Park Guell Barcelona",
    "Casa Batllo Barcelona",
    "Gothic Quarter Barcelona"
  ],
  "londra": [
    "Tower Bridge London",
    "Big Ben Westminster",
    "Buckingham Palace London",
    "British Museum London"
  ],
  "tokyo": [
    "Shibuya Crossing Tokyo",
    "Senso-ji Asakusa Tokyo",
    "Tokyo Skytree",
    "Meiji Shrine Tokyo"
  ],
  "bangkok": [
    "Grand Palace Bangkok",
    "Wat Arun Bangkok",
    "Wat Pho Bangkok",
    "Chao Phraya Bangkok"
  ],
  "bali": [
    "Tegallalang Rice Terrace Bali",
    "Uluwatu Temple Bali",
    "Nusa Penida Kelingking",
    "Tanah Lot Bali"
  ],
  "kahire": [
    "Pyramids of Giza Egypt",
    "Great Sphinx of Giza",
    "Khan el Khalili Cairo",
    "Citadel of Cairo"
  ],
  "new-york": [
    "Manhattan skyline New York",
    "Central Park New York",
    "Brooklyn Bridge New York",
    "Statue of Liberty"
  ],
  "rio": [
    "Christ the Redeemer Rio",
    "Sugarloaf Mountain Rio",
    "Copacabana Beach Rio",
    "Ipanema Beach Rio"
  ],
  "sidney": [
    "Sydney Opera House",
    "Sydney Harbour Bridge",
    "Bondi Beach Sydney",
    "Manly Beach Sydney"
  ],
  "seul": [
    "Gyeongbokgung Palace Seoul",
    "Bukchon Hanok Village Seoul",
    "N Seoul Tower",
    "Cheonggyecheon Seoul"
  ],
  "prag": [
    "Charles Bridge Prague",
    "Prague Castle",
    "Old Town Square Prague",
    "Astronomical Clock Prague"
  ],
  "dubrovnik": [
    "Dubrovnik Old Town",
    "Dubrovnik City Walls",
    "Lokrum Island Dubrovnik",
    "Banje Beach Dubrovnik"
  ],
  "amalfi": [
    "Positano Amalfi Coast",
    "Amalfi Cathedral",
    "Ravello Villa Cimbrone",
    "Fiordo di Furore"
  ],
  "galapagos": [
    "Galapagos giant tortoise",
    "Bartolome Island Galapagos",
    "Marine iguana Galapagos",
    "Blue-footed booby Galapagos"
  ],
  "jokulsarlon": [
    "Jokulsarlon glacier lagoon",
    "Diamond Beach Iceland",
    "Breidamerkurjokull Iceland",
    "Vatnajokull ice cave"
  ],
  "zanzibar": [
    "Stone Town Zanzibar",
    "Nungwi Beach Zanzibar",
    "Zanzibar dhow boat",
    "Jozani Forest Zanzibar"
  ],
  "serengeti": [
    "Serengeti National Park",
    "Wildebeest migration Serengeti",
    "Serengeti kopjes lion",
    "Ngorongoro Crater"
  ],
  "yosemite": [
    "Yosemite Valley Tunnel View",
    "Half Dome Yosemite",
    "El Capitan Yosemite",
    "Yosemite Falls"
  ],
  "plitvice": [
    "Plitvice Lakes National Park",
    "Veliki Slap Plitvice",
    "Plitvice boardwalks",
    "Plitvice waterfalls"
  ],
  "seyseller": [
    "Anse Source d Argent La Digue",
    "Anse Lazio Praslin",
    "Vallee de Mai Seychelles",
    "Mahe Seychelles beach"
  ],
  "jeju": [
    "Seongsan Ilchulbong Jeju",
    "Hallasan Jeju",
    "Jusangjeolli Jeju",
    "Jeongbang Waterfall Jeju"
  ],
  "palawan": [
    "El Nido Big Lagoon Palawan",
    "Kayangan Lake Coron",
    "Nacpan Beach Palawan",
    "Bacuit Bay El Nido"
  ],
  "geiranger": [
    "Geirangerfjord Norway",
    "Seven Sisters Waterfall Geiranger",
    "Flydalsjuvet Geiranger",
    "Trollstigen Norway"
  ],
  "grand-canyon": [
    "Grand Canyon South Rim",
    "Colorado River Grand Canyon",
    "Mather Point Grand Canyon",
    "Horseshoe Bend Arizona"
  ],
  "san-francisco": [
    "Golden Gate Bridge",
    "Painted Ladies San Francisco",
    "Alcatraz Island",
    "San Francisco cable car"
  ],
  "los-angeles": [
    "Griffith Observatory Los Angeles",
    "Santa Monica Pier",
    "Hollywood Sign",
    "Venice Beach California"
  ],
  "banff": [
    "Lake Louise Banff",
    "Banff National Park mountains",
    "Peyto Lake",
    "Icefields Parkway"
  ],
  "meksika": [
    "Chichen Itza El Castillo",
    "Tulum ruins beach",
    "Cenote Ik Kil",
    "Valladolid Yucatan"
  ],
  "victoria-falls": [
    "Victoria Falls Zimbabwe",
    "Victoria Falls Zambia",
    "Zambezi River sunset",
    "Batoka Gorge"
  ],
  "cape-town": [
    "Table Mountain Cape Town",
    "Boulders Beach penguins",
    "Bo-Kaap Cape Town",
    "Cape of Good Hope"
  ],
  "dubai": [
    "Burj Khalifa Dubai",
    "Palm Jumeirah Dubai",
    "Al Fahidi Dubai",
    "Museum of the Future Dubai"
  ],
  "tac-mahal": [
    "Taj Mahal Agra",
    "Agra Fort",
    "Mehtab Bagh Taj Mahal",
    "Fatehpur Sikri"
  ],
  "queenstown": [
    "Milford Sound New Zealand",
    "Queenstown Lake Wakatipu",
    "Mitre Peak",
    "Glenorchy New Zealand"
  ]
};

window.EXTRA_INFO = {
  "kapadokya": {
    "country": "Türkiye",
    "visa": "Domestic travel (or Turkish e-Visa/passport depending on nationality).",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Göreme Lovers Hill (sunrise)",
      "Uçhisar Castle terrace",
      "Red Valley (sunset)",
      "Paşabağ Fairy Chimneys"
    ],
    "practical": "Arrive at sunrise viewpoints 30 minutes early for balloon launches. Wear sturdy walking shoes for valley trails.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "maldivler": {
    "country": "Maldives",
    "visa": "Free 30-day visa on arrival for most nationalities.",
    "plug": "230V · Type G (UK 3-pin adapter needed)",
    "emergency": "119 (Police) · 102 (Ambulance)",
    "photoSpots": [
      "Overwater villa jetties",
      "Vaadhoo Island night shore",
      "Atoll views from seaplane"
    ],
    "practical": "Alcohol and pork products cannot be brought into the country. Use reef-safe sunscreen to protect coral.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "paris": {
    "country": "France",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type E",
    "emergency": "112 (EU Emergency)",
    "photoSpots": [
      "Trocadéro Esplanade",
      "Rue de l'Université",
      "Sacré-Cœur steps",
      "Pont Alexandre III"
    ],
    "practical": "Use Navigo Easy or mobile transit passes for the metro. Ask for 'une carafe d'eau' for free tap water at restaurants.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "bora-bora": {
    "country": "French Polynesia",
    "visa": "French Overseas Territories visa rules apply (separate from Schengen).",
    "plug": "220V · Type E / C",
    "emergency": "15 (Medical) · 17 (Police)",
    "photoSpots": [
      "Matira Beach at sunset",
      "Mount Otemanu from the lagoon",
      "Mount Pahia lookout"
    ],
    "practical": "Public transit is minimal; rent a bicycle or scooter. Tropical sun is intense—reapply high-SPF sunscreen often.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless ferries, domestic flights, or island shuttles.",
    "budgetPerDay": "~$160–320 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "santorini": {
    "country": "Greece",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112 (EU Emergency)",
    "photoSpots": [
      "Oia Castle ruins",
      "Skaros Rock in Imerovigli",
      "Fira–Oia cliff trail"
    ],
    "practical": "The ferry port is steep below Fira; plan bus, taxi, or cable car transfers ahead of time.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "pamukkale": {
    "country": "Türkiye",
    "visa": "Domestic / Türkiye entry rules.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Travertine pools at sunset",
      "Hierapolis Roman Theater",
      "Cleopatra's Antique Pool"
    ],
    "practical": "Footwear is not allowed on the travertines; carry a small bag for your shoes.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "machu-picchu": {
    "country": "Peru",
    "visa": "Visa-free for up to 90 days for many nationalities.",
    "plug": "220V · Type A / C",
    "emergency": "105 (Police) · 106 (Ambulance)",
    "photoSpots": [
      "Guardhouse upper terrace",
      "Sun Gate (Inti Punku)",
      "Huayna Picchu summit"
    ],
    "practical": "Cusco sits at 3,400 m—rest on day one and stay hydrated. Tickets follow strict timed circuits.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "kyoto": {
    "country": "Japan",
    "visa": "Visa-free short stay for many nationalities (check Japan eVisa/rules).",
    "plug": "100V · Type A (flat 2-pin adapter needed)",
    "emergency": "110 (Police) · 119 (Ambulance)",
    "photoSpots": [
      "Fushimi Inari at 6:30 AM",
      "Ninenzaka & Sannenzaka",
      "Arashiyama Bamboo Grove",
      "Kinkaku-ji reflection"
    ],
    "practical": "Load an ICOCA or digital Suica card for seamless bus and train rides. Avoid eating while walking.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "moraine": {
    "country": "Canada",
    "visa": "Canadian visa or eTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Rockpile Trail summit",
      "Lakeshore canoe dock",
      "Consolation Lakes trail"
    ],
    "practical": "Private cars are banned; book Parks Canada shuttle seats well ahead of your visit.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "venedik": {
    "country": "Italy",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type F / L",
    "emergency": "112 (EU Emergency)",
    "photoSpots": [
      "Rialto Bridge at 7:00 AM",
      "Ponte dell'Accademia",
      "Burano colorful canals",
      "St. Mark's Square"
    ],
    "practical": "Check peak-day entry fee requirements for day visitors on the official Venice portal before arriving.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "petra": {
    "country": "Jordan",
    "visa": "Visa on arrival or Jordan Pass.",
    "plug": "230V · Type C / D / F / G",
    "emergency": "911",
    "photoSpots": [
      "Al-Khazneh from the Siq exit",
      "Ad-Deir Monastery",
      "Royal Tombs ridge"
    ],
    "practical": "The Jordan Pass bundles your visa and Petra entry. Bring sun protection and at least 2 liters of water.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Private drivers, tourist shuttles, or ride-hailing apps.",
    "budgetPerDay": "~$75–150 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "iguazu": {
    "country": "Argentina & Brazil",
    "visa": "Check entry rules for both Argentina and Brazil.",
    "plug": "220V Argentina (Type I) / 127–220V Brazil (Type N)",
    "emergency": "911 (AR) · 190/192 (BR)",
    "photoSpots": [
      "Devil's Throat walkway",
      "Brazilian panoramic platform",
      "San Martín Island"
    ],
    "practical": "Heavy waterfall spray will drench electronics—pack a waterproof phone case and rain poncho.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "halong": {
    "country": "Vietnam",
    "visa": "Vietnam e-Visa required for most travelers.",
    "plug": "220V · Type A / C / G",
    "emergency": "113 (Police) · 115 (Ambulance)",
    "photoSpots": [
      "Ti Top Island summit",
      "Sung Sot Cave exit",
      "Boat deck at sunrise"
    ],
    "practical": "About 2.5 hours from Hanoi via expressway; an overnight cruise gives you peaceful dawn and dusk views.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "matterhorn": {
    "country": "Switzerland",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type J",
    "emergency": "112 / 144 (Ambulance)",
    "photoSpots": [
      "Riffelsee reflection",
      "Kirchbrücke in Zermatt",
      "Gornergrat 3,089 m terrace"
    ],
    "practical": "Use the SBB Mobile app for live train and cable car schedules. Dress in layers for sudden Alpine weather shifts.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "istanbul": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Galata Tower lanes",
      "Süleymaniye terrace",
      "Ortaköy Mosque & Bosphorus",
      "Moda waterfront"
    ],
    "practical": "Get an Istanbulkart for metro, tram, ferry, and Marmaray rides across both continents.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "gaziantep": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Gaziantep Castle",
      "Coppersmiths' Bazaar",
      "Zeugma Mosaic Museum",
      "Rumkale"
    ],
    "practical": "Locals start early with beyran soup around 7 AM. Use Gaziantepkart for trams and buses.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "mardin": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Zinciriye Madrasa courtyard",
      "Kasımiye Madrasa",
      "Mesopotamian plain terraces",
      "Dara ruins"
    ],
    "practical": "Expect steep stone stairs—wear grippy walking shoes and enjoy evening tea on rooftop terraces.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "sanliurfa": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Göbeklitepe T-pillars",
      "Balıklıgöl pools",
      "Halfeti sunken minaret",
      "Harran beehive houses"
    ],
    "practical": "Summer heat exceeds 40°C; visit Göbeklitepe early in the morning.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "trabzon": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Sümela Monastery viewpoint",
      "Uzungöl overlook",
      "Atatürk Pavilion",
      "Boztepe"
    ],
    "practical": "Mountain mist and rain appear suddenly even in July—always pack a light rain jacket.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "izmir": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Library of Celsus (Ephesus)",
      "Historic Elevator (Asansör)",
      "Konak Clock Tower",
      "Alaçatı"
    ],
    "practical": "Take the İZBAN train directly to Selçuk for easy access to Ephesus.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "antalya": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Kaleiçi Marina",
      "Hadrian's Gate",
      "Lower Düden Waterfall",
      "Konyaaltı cliffs"
    ],
    "practical": "Contactless cards work on public transit; explore ancient sites early in the day during summer.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "konya": {
    "country": "Türkiye",
    "visa": "Türkiye entry rules apply.",
    "plug": "220V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Mevlana Green Dome",
      "Sille stone bridge",
      "Tropical Butterfly Garden",
      "Alaeddin Hill"
    ],
    "practical": "YHT high-speed trains link Konya with Ankara and Istanbul; trams cover the flat city center.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "City transit cards, intercity buses, or domestic flights.",
    "budgetPerDay": "~$45–95 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "singapur": {
    "country": "Singapore",
    "visa": "Check visa rules; all visitors must complete the free SG Arrival Card online.",
    "plug": "230V · Type G (UK adapter needed)",
    "emergency": "999 (Police) · 995 (Ambulance)",
    "photoSpots": [
      "Supertree Grove at night",
      "Jewel Changi Rain Vortex",
      "Merlion Park",
      "Haji Lane"
    ],
    "practical": "Tap contactless credit/debit cards on MRT gates. Tap water is safe to drink across the island.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "marakes": {
    "country": "Morocco",
    "visa": "Visa-free for 90 days for many nationalities.",
    "plug": "220V · Type C / E",
    "emergency": "19 (Police) · 15 (Ambulance)",
    "photoSpots": [
      "Jardin Majorelle",
      "Ben Youssef Madrasa",
      "Jemaa el-Fnaa rooftop cafés"
    ],
    "practical": "Carry Moroccan Dirhams (MAD) in cash for souks and small cafés; arrange riad airport pickup for easy medina navigation.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "reykjavik": {
    "country": "Iceland",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Hallgrímskirkja tower",
      "Sun Voyager sculpture",
      "Skógafoss & Seljalandsfoss",
      "Reynisfjara black beach"
    ],
    "practical": "Monitor road.is and vedur.is for live weather and road conditions before driving outside the city.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "havana": {
    "country": "Cuba",
    "visa": "Cuban Tourist Card (visa) required.",
    "plug": "110V / 220V · Type A / B / C",
    "emergency": "106 (Police) · 104 (Ambulance)",
    "photoSpots": [
      "Classic cars by El Capitolio",
      "Malecón at sunset",
      "Plaza Vieja",
      "Fusterlandia"
    ],
    "practical": "Download offline maps before arrival and bring cash (EUR/USD); US-issued cards do not work in Cuba.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "roma": {
    "country": "Italy",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type F / L",
    "emergency": "112",
    "photoSpots": [
      "Piazza Venezia & Colosseum terrace",
      "Pincio Terrace at sunset",
      "Ponte Sant'Angelo",
      "Orange Garden (Giardino degli Aranci)"
    ],
    "practical": "Tap water from 'nasoni' street fountains is cold, fresh, and safe to drink.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "barselona": {
    "country": "Spain",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Bunkers del Carmel panorama",
      "Park Güell terrace",
      "Pont del Bisbe in Gothic Quarter"
    ],
    "practical": "Dinner typically starts late (8:30–10:00 PM); lunch 'menú del día' offers great value.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "londra": {
    "country": "United Kingdom",
    "visa": "UK visa or ETA required depending on nationality.",
    "plug": "230V · Type G (3-pin UK plug)",
    "emergency": "999 / 112",
    "photoSpots": [
      "Tower Bridge from Butler's Wharf",
      "Sky Garden",
      "Neal's Yard",
      "Westminster Bridge"
    ],
    "practical": "Always carry a compact umbrella; London weather shifts within minutes.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "tokyo": {
    "country": "Japan",
    "visa": "Visa-free short stay for many nationalities (check rules).",
    "plug": "100V · Type A",
    "emergency": "110 (Police) · 119 (Ambulance)",
    "photoSpots": [
      "Shibuya Sky",
      "Senso-ji Pagoda at night",
      "Tokyo Tower from Shiba Park"
    ],
    "practical": "Trains stop around midnight; plan late evenings near your hotel or take a taxi.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "bangkok": {
    "country": "Thailand",
    "visa": "Visa exemption or e-Visa depending on nationality.",
    "plug": "220V · Type A / B / C",
    "emergency": "191 (Police) · 1669 (Medical)",
    "photoSpots": [
      "Wat Arun from across the river",
      "Wat Paknam giant Buddha",
      "Mahanakhon SkyWalk"
    ],
    "practical": "Carry small baht bills for street stalls, river ferries, and tuk-tuks.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "bali": {
    "country": "Indonesia",
    "visa": "Visa on Arrival (e-VOA) + Bali Tourism Levy.",
    "plug": "230V · Type C / F",
    "emergency": "112 / 110",
    "photoSpots": [
      "Kelingking Cliff (Nusa Penida)",
      "Campuhan Ridge Walk",
      "Handara Gate"
    ],
    "practical": "Hire a local driver for full-day sightseeing rather than riding scooters in heavy traffic.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "kahire": {
    "country": "Egypt",
    "visa": "Egypt e-Visa or Visa on Arrival.",
    "plug": "220V · Type C / F",
    "emergency": "122 (Police) · 123 (Ambulance)",
    "photoSpots": [
      "Giza Plateau panorama point",
      "Al-Azhar Park sunset",
      "Saladin Citadel terrace"
    ],
    "practical": "Carry small EGP notes for tips (baksheesh) and water; use Uber/Careem for transparent fares.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "new-york": {
    "country": "United States",
    "visa": "US Visa or ESTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "DUMBO Washington St (Manhattan Bridge)",
      "Top of the Rock",
      "Gapstow Bridge in Central Park"
    ],
    "practical": "Manhattan blocks are numbered logically; avenues run north–south and streets run east–west.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "rio": {
    "country": "Brazil",
    "visa": "Check Brazil entry rules by nationality.",
    "plug": "127/220V · Type N",
    "emergency": "190 (Police) · 192 (Ambulance)",
    "photoSpots": [
      "Mirante Dona Marta",
      "Arpoador Rock sunset",
      "Escadaria Selarón"
    ],
    "practical": "Use official ride apps at night and keep a backup copy of your passport at your hotel.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "sidney": {
    "country": "Australia",
    "visa": "Australian eVisitor / ETA / Visa required.",
    "plug": "230V · Type I (angled 3-pin)",
    "emergency": "000",
    "photoSpots": [
      "Mrs Macquarie's Chair",
      "Bondi Icebergs Pool",
      "Wendy's Secret Garden"
    ],
    "practical": "Australia has strict biosecurity at airports—declare all food, wood, or plant items.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless ferries, domestic flights, or island shuttles.",
    "budgetPerDay": "~$160–320 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "seul": {
    "country": "South Korea",
    "visa": "K-ETA or visa depending on nationality.",
    "plug": "220V · Type C / F",
    "emergency": "112 (Police) · 119 (Ambulance)",
    "photoSpots": [
      "Bukchon Hanok rooftops",
      "Starfield Library",
      "Namsan Seoul Tower"
    ],
    "practical": "Most cafés and subways have fast free Wi-Fi; rent an eSIM or pocket Wi-Fi at Incheon Airport.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "prag": {
    "country": "Czechia",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type E",
    "emergency": "112",
    "photoSpots": [
      "Charles Bridge from Vltava riverbank",
      "Letná Park viewpoint",
      "Old Town Hall Tower"
    ],
    "practical": "Use ATMs from major banks (avoid Euronet) and always choose to be charged in CZK.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "dubrovnik": {
    "country": "Croatia",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Mount Srđ cable car station",
      "St. Lawrence Fortress",
      "Jesuit Stairs"
    ],
    "practical": "Bring water shoes—Adriatic beaches around Dubrovnik are mostly pebble and rock.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "amalfi": {
    "country": "Italy",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type F / L",
    "emergency": "112",
    "photoSpots": [
      "Villa Cimbrone Terrace of Infinity",
      "Positano Spiaggia Grande",
      "Fiordo di Furore"
    ],
    "practical": "Expect hundreds of stone steps in Positano and Ravello—pack light luggage.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "galapagos": {
    "country": "Ecuador",
    "visa": "Visa-free for most travelers; Transit Control Card & Park Fee required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Bartolomé Pinnacle Rock",
      "Tortuga Bay",
      "Kicker Rock"
    ],
    "practical": "Bring reef-safe sunscreen and seasickness tablets if taking inter-island speedboats.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "jokulsarlon": {
    "country": "Iceland",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Diamond Beach ice chunks",
      "Lagoon bridge",
      "Fjallsárlón"
    ],
    "practical": "Wind chill by the glacier is sharp—wear windproof outer layers year-round.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "zanzibar": {
    "country": "Tanzania",
    "visa": "Tanzania e-Visa or Visa on Arrival + mandatory Zanzibar travel insurance.",
    "plug": "230V · Type G",
    "emergency": "112 / 114",
    "photoSpots": [
      "The Rock Restaurant",
      "Nakupenda Sandbank",
      "Stone Town alleys"
    ],
    "practical": "Bring USD bills printed after 2013 for smooth exchange and park fees.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "serengeti": {
    "country": "Tanzania",
    "visa": "Tanzania e-Visa or Visa on Arrival.",
    "plug": "230V · Type G",
    "emergency": "112",
    "photoSpots": [
      "Kopjes granite outcrops",
      "Mara River crossings",
      "Balloon sunrise"
    ],
    "practical": "Pack neutral-colored clothing, binoculars, and dust protection for camera lenses.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "yosemite": {
    "country": "United States",
    "visa": "US Visa or ESTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Tunnel View",
      "Valley View",
      "Glacier Point"
    ],
    "practical": "Check NPS.gov for seasonal Tioga Road closures and shuttle schedules.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "plitvice": {
    "country": "Croatia",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112",
    "photoSpots": [
      "Veliki Slap overlook",
      "Sastavci boardwalk",
      "Lake Kozjak"
    ],
    "practical": "Allow 4–6 hours for Route C or H to see both Upper and Lower Lakes.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "seyseller": {
    "country": "Seychelles",
    "visa": "Visa-free entry; Travel Authorization required online before departure.",
    "plug": "230V · Type G",
    "emergency": "999",
    "photoSpots": [
      "Anse Source d'Argent",
      "Anse Lazio",
      "Morne Blanc"
    ],
    "practical": "Tap water is treated, though bottled water is widely preferred on smaller islands.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "jeju": {
    "country": "South Korea",
    "visa": "Visa-free entry directly to Jeju for many nationalities (check K-ETA).",
    "plug": "220V · Type C / F",
    "emergency": "112 / 119",
    "photoSpots": [
      "Seongsan Ilchulbong",
      "Jusangjeolli cliffs",
      "Camellia Hill"
    ],
    "practical": "Download KakaoMap or Naver Map for accurate bus and driving navigation.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "palawan": {
    "country": "Philippines",
    "visa": "Visa-free 30 days for many nationalities + eTravel QR code.",
    "plug": "220V · Type A / B / C",
    "emergency": "911",
    "photoSpots": [
      "Big Lagoon",
      "Kayangan Lake overlook",
      "Nacpan Beach"
    ],
    "practical": "Book flights into El Nido (Lio) or Puerto Princesa depending on your budget.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "geiranger": {
    "country": "Norway",
    "visa": "Schengen visa rules apply.",
    "plug": "230V · Type C / F",
    "emergency": "112 (Police) · 113 (Medical)",
    "photoSpots": [
      "Flydalsjuvet",
      "Ørnesvingen",
      "Mount Dalsnibba"
    ],
    "practical": "Norway is nearly cashless—credit/debit cards work even for small ferry tickets.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "High-speed rail, metro/trams, and walkable historic centers.",
    "budgetPerDay": "~$110–220 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "grand-canyon": {
    "country": "United States",
    "visa": "US Visa or ESTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Mather Point",
      "Hopi Point sunset",
      "Ooh Aah Point"
    ],
    "practical": "South Rim stays open year-round; North Rim is open mid-May to mid-October.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "san-francisco": {
    "country": "United States",
    "visa": "US Visa or ESTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Battery Spencer",
      "Alamo Square",
      "Lombard Street"
    ],
    "practical": "Use Clipper Card on your phone for BART, Muni buses, and cable cars.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "los-angeles": {
    "country": "United States",
    "visa": "US Visa or ESTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Griffith Observatory terrace",
      "Venice Canals",
      "Santa Monica Pier"
    ],
    "practical": "TAP card works on LA Metro rail and buses; ride-shares are common at night.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "banff": {
    "country": "Canada",
    "visa": "Canadian visa or eTA required.",
    "plug": "120V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "Fairview Lookout",
      "Vermilion Lakes",
      "Peyto Lake"
    ],
    "practical": "A Parks Canada Discovery Pass is required for all vehicles entering Banff.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "meksika": {
    "country": "Mexico",
    "visa": "Visa-free or electronic authorization depending on nationality.",
    "plug": "127V · Type A / B",
    "emergency": "911",
    "photoSpots": [
      "El Castillo pyramid",
      "Tulum cliffside El Castillo",
      "Cenote Suytun"
    ],
    "practical": "Use ADO buses or the Tren Maya for comfortable travel across Yucatán towns.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Metro/subway in cities; rental cars or shuttles for parks.",
    "budgetPerDay": "~$90–230 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "victoria-falls": {
    "country": "Zambia & Zimbabwe",
    "visa": "KAZA Univisa covers both Zambia & Zimbabwe.",
    "plug": "230V · Type G / D",
    "emergency": "999 / 991",
    "photoSpots": [
      "Danger Point",
      "Main Falls viewpoint",
      "Knife-Edge Bridge"
    ],
    "practical": "Carry USD cash in small clean bills for park fees and taxis.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "cape-town": {
    "country": "South Africa",
    "visa": "Check South Africa visa/eVisa rules.",
    "plug": "230V · Type M (large 3-pin — special adapter needed)",
    "emergency": "10111 (Police) · 10177 (Ambulance)",
    "photoSpots": [
      "Lion's Head summit",
      "Bo-Kaap pastel street",
      "Boulders Beach"
    ],
    "practical": "Tap water in Cape Town is safe to drink; check wind alerts for cableway closures.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Licensed taxis, ride-apps, or organized safari/island transfers.",
    "budgetPerDay": "~$70–180 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "dubai": {
    "country": "United Arab Emirates",
    "visa": "Visa on arrival for many nationalities.",
    "plug": "230V · Type G",
    "emergency": "999 (Police) · 998 (Ambulance)",
    "photoSpots": [
      "Burj Khalifa Lake bridge",
      "Al Seef creek",
      "Desert dunes at sunset"
    ],
    "practical": "Outdoor sightseeing is best before 10 AM or after 5 PM outside winter months.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Private drivers, tourist shuttles, or ride-hailing apps.",
    "budgetPerDay": "~$75–150 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "tac-mahal": {
    "country": "India",
    "visa": "India e-Visa required.",
    "plug": "230V · Type C / D / M",
    "emergency": "112",
    "photoSpots": [
      "Taj Mahal reflection pool",
      "Mehtab Bagh",
      "Agra Fort balcony"
    ],
    "practical": "Use official IRCTC/Gatimaan Express trains from New Delhi for the fastest trip.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless IC/metro rail, ride-hailing apps, and ferries.",
    "budgetPerDay": "~$55–140 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  },
  "queenstown": {
    "country": "New Zealand",
    "visa": "NZeTA or Visa required.",
    "plug": "230V · Type I",
    "emergency": "111",
    "photoSpots": [
      "Bob's Peak",
      "Glenorchy wharf",
      "Milford Sound Mitre Peak"
    ],
    "practical": "Book Milford Sound coach+cruise combos early; driving requires caution on alpine roads.",
    "bestPhotoTime": "Sunrise & golden hour (1 hr before sunset) for soft light and fewer crowds.",
    "localTransport": "Contactless ferries, domestic flights, or island shuttles.",
    "budgetPerDay": "~$160–320 / day (mid-range)",
    "safetyAndHealth": "Carry travel insurance, stay hydrated, and keep digital copies of your passport."
  }
};

window.COUNTRY_ENCYCLOPEDIA = {
  "kapadokya": {
    "countryName": "Türkiye",
    "formation": "Cappadocia’s valleys were shaped when volcanic ash from nearby volcanoes hardened into tuff and was later eroded by water and wind. People carved homes, churches, storage rooms and underground spaces into softer rock, adapting architecture to geology and climate. The region’s Byzantine heritage, cave settlements and farming villages are connected parts of a wider cultural landscape, not merely a backdrop for balloon photographs.\n\nRegional position: Göreme, Nevşehir — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Cappadocia, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Cappadocia; exposure changes with local ground conditions, slope, distance from water and building design.\n\nBalloon flights depend on aviation approval and weather, so a cancellation is a normal safety decision rather than a service failure. Keep a spare morning if flying is important, and confirm the operator’s licensing and refund policy. For ground visits, group valleys by area, check museum opening times and carry water on exposed trails. For Cappadocia, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Kızılırmak River, seasonal streams, springs and small reservoirs; no coastline. The waterscape belongs to Göreme, Nevşehir — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nBalloon flights depend on aviation approval and weather, so a cancellation is a normal safety decision rather than a service failure. Keep a spare morning if flying is important, and confirm the operator’s licensing and refund policy. For ground visits, group valleys by area, check museum opening times and carry water on exposed trails. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Cappadocia is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Rock-cut dwellings, cave churches, pigeon houses, underground settlements and Avanos pottery workshops. The built landscape around Cappadocia includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nCappadocia’s valleys were shaped when volcanic ash from nearby volcanoes hardened into tuff and was later eroded by water and wind. People carved homes, churches, storage rooms and underground spaces into softer rock, adapting architecture to geology and climate. The region’s Byzantine heritage, cave settlements and farming villages are connected parts of a wider cultural landscape, not merely a backdrop for balloon photographs. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Cappadocia is best understood through dishes and products actually associated with this destination or its surrounding region: Testi Kebab (clay-pot stew), Mantı (Turkish dumplings), Nevşehir Tava, Dried apricots & local wines. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Cappadocia’s valleys were shaped when volcanic ash from nearby volcanoes hardened into tuff and was later eroded by water and wind. People carved homes, churches, storage rooms and underground spaces into softer rock, adapting architecture to geology and climate. The region’s Byzantine heritage, cave settlements and farming villages are connected parts of a wider cultural landscape, not merely a backdrop for balloon photographs. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Volcanic valleys, steppe, vineyards, orchards, cliff-nesting birds and cave-roosting bats. The main ecological setting is specific to Cappadocia: Göreme, Nevşehir — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not enter closed caves, touch frescoes or carve names into rock. Use marked trails to prevent erosion and avoid disturbing nesting birds. Choose licensed balloon and off-road operators who follow designated routes and respect village access and noise restrictions.",
    "carsAndIndustry": "Regional industries and livelihoods around Cappadocia include Tourism, pottery, agriculture, vineyards, small crafts and food production. These activities are linked to the area's physical setting and transport connections: Göreme, Nevşehir — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Cappadocia.",
    "developmentAndEconomy": "The regional economy of Cappadocia is shaped by Tourism, pottery, agriculture, vineyards, small crafts and food production. Balloon flights depend on aviation approval and weather, so a cancellation is a normal safety decision rather than a service failure. Keep a spare morning if flying is important, and confirm the operator’s licensing and refund policy. For ground visits, group valleys by area, check museum opening times and carry water on exposed trails. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Cappadocia.",
    "peopleAndSociety": "The people and community life of Cappadocia reflect Village relationships, Anatolian hospitality and Turkish as the main public language. Cappadocia’s valleys were shaped when volcanic ash from nearby volcanoes hardened into tuff and was later eroded by water and wind. People carved homes, churches, storage rooms and underground spaces into softer rock, adapting architecture to geology and climate. The region’s Byzantine heritage, cave settlements and farming villages are connected parts of a wider cultural landscape, not merely a backdrop for balloon photographs.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Avanos pottery, grape harvests, village foodways and conservation of rock-cut religious heritage. These practices belong to the wider local cultural landscape of Cappadocia, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Do not enter closed caves, touch frescoes or carve names into rock. Use marked trails to prevent erosion and avoid disturbing nesting birds. Choose licensed balloon and off-road operators who follow designated routes and respect village access and noise restrictions. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Cappadocia Testi Kebab (clay-pot stew)",
      "Cappadocia regional cuisine market",
      "Göreme, Nevşehir — Türkiye local food"
    ],
    "houseQueries": [
      "Cappadocia local traditional architecture",
      "Göreme, Nevşehir — Türkiye historic buildings houses",
      "Cappadocia traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Göreme National Park and the Rock Sites of Cappadocia",
        "url": "https://whc.unesco.org/en/list/357/"
      }
    ]
  },
  "maldivler": {
    "countryName": "Maldives",
    "formation": "The Maldives is a dispersed archipelago of coral atolls rather than a single beach resort. Reef systems form the islands and protect lagoons, while inhabited islands, capital Malé and resort islands operate under different social and administrative conditions. Dhivehi language, fishing traditions and Indian Ocean trade are central to local identity, and the low elevation makes climate change an everyday planning issue.\n\nRegional position: Malé & Atolls — Indian Ocean. The Maldives is a low-lying chain of coral atolls and islands with lagoons, reef passes and seagrass habitats. Many islands sit only slightly above sea level, so erosion, saltwater intrusion and freshwater supply are practical concerns. Boat and seaplane transfers depend on distance, daylight and weather; itinerary planning should leave room for transfer logistics and reef-safe behaviour. In Maldives, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: The Maldives itself has very low local seismicity, though distant Indian Ocean megathrust earthquakes (such as the 2004 Sumatra M9.1 tsunami) can affect low-lying atolls. That background should not be mistaken for a precise forecast for Maldives; exposure changes with local ground conditions, slope, distance from water and building design.\n\nConfirm the full transfer chain before booking accommodation: domestic flights, seaplanes and speedboats have different schedules and luggage rules. Seaplanes generally operate in daylight, while weather can alter boat transfers. Check whether your island is inhabited or a resort island and understand local dress, alcohol and public-beach rules before arrival. For Maldives, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Atoll lagoons, reef passes, sandbanks and channels across the Indian Ocean. The waterscape belongs to Malé & Atolls — Indian Ocean, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nConfirm the full transfer chain before booking accommodation: domestic flights, seaplanes and speedboats have different schedules and luggage rules. Seaplanes generally operate in daylight, while weather can alter boat transfers. Check whether your island is inhabited or a resort island and understand local dress, alcohol and public-beach rules before arrival. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Maldives is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Coral-stone heritage buildings, shaded island homes and modern concrete housing; overwater villas are contemporary tourism architecture. The built landscape around Maldives includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Maldives is a dispersed archipelago of coral atolls rather than a single beach resort. Reef systems form the islands and protect lagoons, while inhabited islands, capital Malé and resort islands operate under different social and administrative conditions. Dhivehi language, fishing traditions and Indian Ocean trade are central to local identity, and the low elevation makes climate change an everyday planning issue. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Maldives is best understood through dishes and products actually associated with this destination or its surrounding region: Mas Huni (tuna & coconut breakfast), Garudhiya (fish broth), Grilled reef fish, Tropical fruits. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Maldives is a dispersed archipelago of coral atolls rather than a single beach resort. Reef systems form the islands and protect lagoons, while inhabited islands, capital Malé and resort islands operate under different social and administrative conditions. Dhivehi language, fishing traditions and Indian Ocean trade are central to local identity, and the low elevation makes climate change an everyday planning issue. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Coral reefs, seagrass meadows, mangroves, reef fish, rays, turtles and large marine visitors. The main ecological setting is specific to Maldives: Malé & Atolls — Indian Ocean. The Maldives is a low-lying chain of coral atolls and islands with lagoons, reef passes and seagrass habitats. Many islands sit only slightly above sea level, so erosion, saltwater intrusion and freshwater supply are practical concerns. Boat and seaplane transfers depend on distance, daylight and weather; itinerary planning should leave room for transfer logistics and reef-safe behaviour.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not touch coral, stand on reefs or feed marine life. Choose snorkelling and diving operators that follow wildlife-distance rules and use mooring buoys rather than anchors on reefs. Use water carefully, reduce waste and respect local customs on inhabited islands.",
    "carsAndIndustry": "Regional industries and livelihoods around Maldives include Tourism, tuna fisheries, boat services, construction and island transport. These activities are linked to the area's physical setting and transport connections: Malé & Atolls — Indian Ocean. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nTourism, fisheries, construction, transport and public services are central to the economy. Resort employment and inhabited-island livelihoods are not the same, and travel rules, dress expectations and alcohol restrictions differ between resort islands and local communities. Climate adaptation, coastal protection, waste management and the high cost of importing food and fuel affect the whole country. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Maldives.",
    "developmentAndEconomy": "The regional economy of Maldives is shaped by Tourism, tuna fisheries, boat services, construction and island transport. Confirm the full transfer chain before booking accommodation: domestic flights, seaplanes and speedboats have different schedules and luggage rules. Seaplanes generally operate in daylight, while weather can alter boat transfers. Check whether your island is inhabited or a resort island and understand local dress, alcohol and public-beach rules before arrival. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nTourism, fisheries, construction, transport and public services are central to the economy. Resort employment and inhabited-island livelihoods are not the same, and travel rules, dress expectations and alcohol restrictions differ between resort islands and local communities. Climate adaptation, coastal protection, waste management and the high cost of importing food and fuel affect the whole country. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Maldives.",
    "peopleAndSociety": "The people and community life of Maldives reflect Dhivehi-speaking island communities shaped by seafaring, fishing, Islam and family networks. The Maldives is a dispersed archipelago of coral atolls rather than a single beach resort. Reef systems form the islands and protect lagoons, while inhabited islands, capital Malé and resort islands operate under different social and administrative conditions. Dhivehi language, fishing traditions and Indian Ocean trade are central to local identity, and the low elevation makes climate change an everyday planning issue.\n\nDhivehi is the national language and has its own script and literary traditions. Maldivian culture reflects South Asian, Arab and East African maritime connections, visible in music, dance, boatbuilding and food. Tuna, coconut, rice and spices are common ingredients, but family and island traditions vary. Visitors should distinguish resort customs from the norms of inhabited islands and dress respectfully in public community spaces. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Boduberu drumming, dhoni boatbuilding, fishing knowledge, Ramadan and Eid observances. These practices belong to the wider local cultural landscape of Maldives, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nDhivehi is the national language and has its own script and literary traditions. Maldivian culture reflects South Asian, Arab and East African maritime connections, visible in music, dance, boatbuilding and food. Tuna, coconut, rice and spices are common ingredients, but family and island traditions vary. Visitors should distinguish resort customs from the norms of inhabited islands and dress respectfully in public community spaces. Do not touch coral, stand on reefs or feed marine life. Choose snorkelling and diving operators that follow wildlife-distance rules and use mooring buoys rather than anchors on reefs. Use water carefully, reduce waste and respect local customs on inhabited islands. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Maldives Mas Huni (tuna & coconut breakfast)",
      "Maldives regional cuisine market",
      "Malé & Atolls — Indian Ocean local food"
    ],
    "houseQueries": [
      "Maldives local traditional architecture",
      "Malé & Atolls — Indian Ocean historic buildings houses",
      "Maldives traditional streets architecture"
    ]
  },
  "paris": {
    "countryName": "France",
    "formation": "Paris is best understood through the Seine, which links its historic islands, monumental centre and later urban expansions. The riverbanks, bridges and civic buildings form a UNESCO-listed urban landscape, while Haussmann’s nineteenth-century boulevards reshaped circulation, housing and public space. The Eiffel Tower began as an engineering project for the 1889 Exposition Universelle and became a symbol through later public use.\n\nRegional position: Paris — France. France includes Atlantic and Mediterranean coasts, the Alps, Pyrenees, Massif Central, river valleys, plains and extensive agricultural landscapes. Seasonal weather ranges from Alpine snow to Mediterranean heat. National parks and regional nature parks protect different environments, while agricultural land remains central to rural identity. Rail connections are strong between major centres, but remote valleys and islands require more detailed planning. In Paris – Eiffel Tower, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Metropolitan France has low-to-moderate seismicity, concentrated mainly in the Pyrenees, Alps, and Alsace. Historic quakes include Lambesc (1909, M6.2) and Arette (1967, M5.5), while overseas territories like the Caribbean islands experience higher seismic activity. That background should not be mistaken for a precise forecast for Paris – Eiffel Tower; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPlan the Eiffel Tower, Louvre, Île de la Cité and Musée d’Orsay as separate time blocks rather than assuming they are one short walk. Use official ticket sites for timed entry and check security and bag policies. Metro stations have stairs and transfers, so allow more time with luggage or limited mobility. River cruises are weather- and schedule-dependent. For Paris – Eiffel Tower, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "The Seine, its islands, quays, canals and managed riverfront spaces; the city is inland. The waterscape belongs to Paris — France, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPlan the Eiffel Tower, Louvre, Île de la Cité and Musée d’Orsay as separate time blocks rather than assuming they are one short walk. Use official ticket sites for timed entry and check security and bag policies. Metro stations have stairs and transfers, so allow more time with luggage or limited mobility. River cruises are weather- and schedule-dependent. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Paris – Eiffel Tower is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Haussmann apartment blocks, limestone façades, wrought-iron balconies, courtyards and medieval street patterns. The built landscape around Paris – Eiffel Tower includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nParis is best understood through the Seine, which links its historic islands, monumental centre and later urban expansions. The riverbanks, bridges and civic buildings form a UNESCO-listed urban landscape, while Haussmann’s nineteenth-century boulevards reshaped circulation, housing and public space. The Eiffel Tower began as an engineering project for the 1889 Exposition Universelle and became a symbol through later public use. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Paris – Eiffel Tower is best understood through dishes and products actually associated with this destination or its surrounding region: Croissant & Pain au Chocolat, Boeuf Bourguignon, French onion soup, Crème brûlée & Macarons. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Paris is best understood through the Seine, which links its historic islands, monumental centre and later urban expansions. The riverbanks, bridges and civic buildings form a UNESCO-listed urban landscape, while Haussmann’s nineteenth-century boulevards reshaped circulation, housing and public space. The Eiffel Tower began as an engineering project for the 1889 Exposition Universelle and became a symbol through later public use. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Urban parks, river habitats, planted boulevards, bats, waterbirds and pollinating insects. The main ecological setting is specific to Paris – Eiffel Tower: Paris — France. France includes Atlantic and Mediterranean coasts, the Alps, Pyrenees, Massif Central, river valleys, plains and extensive agricultural landscapes. Seasonal weather ranges from Alpine snow to Mediterranean heat. National parks and regional nature parks protect different environments, while agricultural land remains central to rural identity. Rail connections are strong between major centres, but remote valleys and islands require more detailed planning.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Keep clear of cycle lanes and river paths, respect residential courtyards and watch belongings in crowded transport areas. Do not climb on monuments or enter restricted riverbank areas. Paris is a working city; visiting early and supporting neighbourhood businesses helps reduce pressure on a few iconic squares.",
    "carsAndIndustry": "Regional industries and livelihoods around Paris – Eiffel Tower include Government, finance, education, fashion, luxury goods, museums, publishing and creative work. These activities are linked to the area's physical setting and transport connections: Paris — France. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nFrance’s economy includes aerospace, luxury goods, agriculture, energy, transport, tourism, finance, pharmaceuticals and cultural industries. Public services and secularism have a prominent place in political debate. Urban and rural France face different challenges, including housing pressure, transport access, agricultural transition and regional employment. The country’s overseas regions have distinct histories and economic conditions that are often absent from tourism-focused accounts. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Paris – Eiffel Tower.",
    "developmentAndEconomy": "The regional economy of Paris – Eiffel Tower is shaped by Government, finance, education, fashion, luxury goods, museums, publishing and creative work. Plan the Eiffel Tower, Louvre, Île de la Cité and Musée d’Orsay as separate time blocks rather than assuming they are one short walk. Use official ticket sites for timed entry and check security and bag policies. Metro stations have stairs and transfers, so allow more time with luggage or limited mobility. River cruises are weather- and schedule-dependent. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nFrance’s economy includes aerospace, luxury goods, agriculture, energy, transport, tourism, finance, pharmaceuticals and cultural industries. Public services and secularism have a prominent place in political debate. Urban and rural France face different challenges, including housing pressure, transport access, agricultural transition and regional employment. The country’s overseas regions have distinct histories and economic conditions that are often absent from tourism-focused accounts. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Paris – Eiffel Tower.",
    "peopleAndSociety": "The people and community life of Paris – Eiffel Tower reflect Neighbourhood identities, migration, student communities and a multilingual metropolitan population. Paris is best understood through the Seine, which links its historic islands, monumental centre and later urban expansions. The riverbanks, bridges and civic buildings form a UNESCO-listed urban landscape, while Haussmann’s nineteenth-century boulevards reshaped circulation, housing and public space. The Eiffel Tower began as an engineering project for the 1889 Exposition Universelle and became a symbol through later public use.\n\nFrench is the principal national language, but regional languages such as Breton, Corsican, Basque, Occitan and Alsatian have long histories. French cuisine is not one fixed menu: local products, cheeses, breads, seafood, wine-growing traditions and overseas food cultures vary considerably. Art, cinema, philosophy, fashion and literature are important parts of cultural life, while everyday social customs differ between Paris, smaller towns and rural areas. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Bastille Day, Fête de la Musique, book culture, neighbourhood markets and public cultural events. These practices belong to the wider local cultural landscape of Paris – Eiffel Tower, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nFrench is the principal national language, but regional languages such as Breton, Corsican, Basque, Occitan and Alsatian have long histories. French cuisine is not one fixed menu: local products, cheeses, breads, seafood, wine-growing traditions and overseas food cultures vary considerably. Art, cinema, philosophy, fashion and literature are important parts of cultural life, while everyday social customs differ between Paris, smaller towns and rural areas. Keep clear of cycle lanes and river paths, respect residential courtyards and watch belongings in crowded transport areas. Do not climb on monuments or enter restricted riverbank areas. Paris is a working city; visiting early and supporting neighbourhood businesses helps reduce pressure on a few iconic squares. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Paris – Eiffel Tower Croissant & Pain au Chocolat",
      "Paris – Eiffel Tower regional cuisine market",
      "Paris — France local food"
    ],
    "houseQueries": [
      "Paris – Eiffel Tower local traditional architecture",
      "Paris — France historic buildings houses",
      "Paris – Eiffel Tower traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Paris, Banks of the Seine",
        "url": "https://whc.unesco.org/en/urban-heritage-atlas/Paris"
      }
    ]
  },
  "bora-bora": {
    "countryName": "French Polynesia (French overseas collectivity)",
    "formation": "Bora Bora is a volcanic island whose central peaks are the eroded remains of an older volcano, surrounded by a lagoon and coral motus. The reef shelters calm water but also supports a complex marine ecosystem. The island belongs to French Polynesia, an overseas collectivity of France; it is not an independent country. Local life extends beyond resort beaches into villages, fishing and family networks.\n\nRegional position: Leeward Islands — French Polynesia. French Polynesia covers a vast area of the South Pacific, with high volcanic islands, barrier reefs and low-lying coral atolls. Bora Bora’s lagoon is one well-known example, but atoll ecosystems are especially sensitive to sea-level rise, freshwater limits and reef stress. Distances between islands are large, and flights and boats are not interchangeable; itinerary design should account for transfer days and weather. In Bora Bora, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Tectonic earthquakes are rare in the Society Islands; minor tremors are occasionally linked to submarine volcanism near Mehetia. That background should not be mistaken for a precise forecast for Bora Bora; exposure changes with local ground conditions, slope, distance from water and building design.\n\nInternational journeys generally connect through Tahiti before the domestic flight to Bora Bora, and onward transfers may involve boats. Build transfer time into the itinerary and check baggage limits and weather policies with the carrier. Lagoon excursions vary by operator and season; confirm what is included, how wildlife encounters are managed and whether trips avoid feeding marine animals. For Bora Bora, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "A sheltered lagoon, reef passes, motus and Matira Beach within a volcanic island ring. The waterscape belongs to Leeward Islands — French Polynesia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nInternational journeys generally connect through Tahiti before the domestic flight to Bora Bora, and onward transfers may involve boats. Build transfer time into the itinerary and check baggage limits and weather policies with the carrier. Lagoon excursions vary by operator and season; confirm what is included, how wildlife encounters are managed and whether trips avoid feeding marine animals. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Bora Bora is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Polynesian fare dwellings, open timber pavilions and modern resort villas; these are distinct building traditions. The built landscape around Bora Bora includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nBora Bora is a volcanic island whose central peaks are the eroded remains of an older volcano, surrounded by a lagoon and coral motus. The reef shelters calm water but also supports a complex marine ecosystem. The island belongs to French Polynesia, an overseas collectivity of France; it is not an independent country. Local life extends beyond resort beaches into villages, fishing and family networks. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Bora Bora is best understood through dishes and products actually associated with this destination or its surrounding region: Poisson Cru (raw fish in coconut milk), Fresh mahi-mahi, Tropical fruit platters. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Bora Bora is a volcanic island whose central peaks are the eroded remains of an older volcano, surrounded by a lagoon and coral motus. The reef shelters calm water but also supports a complex marine ecosystem. The island belongs to French Polynesia, an overseas collectivity of France; it is not an independent country. Local life extends beyond resort beaches into villages, fishing and family networks. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Coral communities, reef fish, rays, sea turtles, blacktip reef sharks and tropical vegetation. The main ecological setting is specific to Bora Bora: Leeward Islands — French Polynesia. French Polynesia covers a vast area of the South Pacific, with high volcanic islands, barrier reefs and low-lying coral atolls. Bora Bora’s lagoon is one well-known example, but atoll ecosystems are especially sensitive to sea-level rise, freshwater limits and reef stress. Distances between islands are large, and flights and boats are not interchangeable; itinerary design should account for transfer days and weather.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Never stand on coral, chase rays or sharks, or collect shells from protected areas. Choose operators who keep respectful distances from wildlife and explain reef conservation. Ask before photographing local residents, follow village dress expectations and remember that freshwater, waste treatment and supplies are limited on small islands.",
    "carsAndIndustry": "Regional industries and livelihoods around Bora Bora include Hospitality, lagoon excursions, inter-island aviation, pearl cultivation, fishing and local services. These activities are linked to the area's physical setting and transport connections: Leeward Islands — French Polynesia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy depends on tourism, public-sector activity, fishing, pearl cultivation, small-scale agriculture and links with metropolitan France. Employment and services are concentrated around Tahiti more than in distant island groups. Transport, medical access, education and supply chains are affected by distance and the cost of moving goods across the Pacific. Local communities balance tourism opportunities with housing affordability, environmental protection and cultural continuity. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Bora Bora.",
    "developmentAndEconomy": "The regional economy of Bora Bora is shaped by Hospitality, lagoon excursions, inter-island aviation, pearl cultivation, fishing and local services. International journeys generally connect through Tahiti before the domestic flight to Bora Bora, and onward transfers may involve boats. Build transfer time into the itinerary and check baggage limits and weather policies with the carrier. Lagoon excursions vary by operator and season; confirm what is included, how wildlife encounters are managed and whether trips avoid feeding marine animals. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy depends on tourism, public-sector activity, fishing, pearl cultivation, small-scale agriculture and links with metropolitan France. Employment and services are concentrated around Tahiti more than in distant island groups. Transport, medical access, education and supply chains are affected by distance and the cost of moving goods across the Pacific. Local communities balance tourism opportunities with housing affordability, environmental protection and cultural continuity. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Bora Bora.",
    "peopleAndSociety": "The people and community life of Bora Bora reflect French Polynesian identity, Tahitian language and family, church and fishing networks beyond resorts. Bora Bora is a volcanic island whose central peaks are the eroded remains of an older volcano, surrounded by a lagoon and coral motus. The reef shelters calm water but also supports a complex marine ecosystem. The island belongs to French Polynesia, an overseas collectivity of France; it is not an independent country. Local life extends beyond resort beaches into villages, fishing and family networks.\n\nTahitian and other Polynesian languages, dance, tattooing, canoe traditions, weaving, oral histories and music are important parts of cultural life. French is also widely used in administration and education. The territory should not be treated as a single resort island: Marquesan carving, Tuamotu atoll life and Society Islands traditions each have their own histories. Visitors should seek permission before photographing ceremonies or private community spaces. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Heiva dance and sport, va'a outrigger canoeing, carving, floral adornment and oral traditions. These practices belong to the wider local cultural landscape of Bora Bora, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTahitian and other Polynesian languages, dance, tattooing, canoe traditions, weaving, oral histories and music are important parts of cultural life. French is also widely used in administration and education. The territory should not be treated as a single resort island: Marquesan carving, Tuamotu atoll life and Society Islands traditions each have their own histories. Visitors should seek permission before photographing ceremonies or private community spaces. Never stand on coral, chase rays or sharks, or collect shells from protected areas. Choose operators who keep respectful distances from wildlife and explain reef conservation. Ask before photographing local residents, follow village dress expectations and remember that freshwater, waste treatment and supplies are limited on small islands. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Bora Bora Poisson Cru (raw fish in coconut milk)",
      "Bora Bora regional cuisine market",
      "Leeward Islands — French Polynesia local food"
    ],
    "houseQueries": [
      "Bora Bora local traditional architecture",
      "Leeward Islands — French Polynesia historic buildings houses",
      "Bora Bora traditional streets architecture"
    ]
  },
  "santorini": {
    "countryName": "Greece",
    "formation": "Santorini is the exposed rim of a volcanic caldera created through repeated eruptions and collapse. The island’s cliffs, black and red beaches, pumice deposits and vine-growing landscapes tell a geological story that continues beneath the Aegean. Oia and Fira are famous viewpoints, but smaller villages, archaeological Akrotiri and farming communities add a broader picture of island life.\n\nRegional position: Cyclades — Greece. Greece combines mountainous mainland terrain, peninsulas and thousands of islands in the Aegean and Ionian seas. The Mediterranean climate brings hot, dry summers, but mountain weather and island wind conditions can differ. Ferries link many islands, yet schedules may be reduced outside the high season. Water conservation, fire safety and respect for archaeological sites are important in a warm, heavily visited landscape. In Santorini – Oia, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Greece is Europe's most seismically active nation. Major earthquakes include the 1953 Ionian Islands quake (M7.2), Athens (1999, M6.0), and Samos–Aegean Sea (2020, M7.0), alongside ancient Minoan-era eruptions on Santorini. That background should not be mistaken for a precise forecast for Santorini – Oia; exposure changes with local ground conditions, slope, distance from water and building design.\n\nSunset viewpoints become crowded, and narrow lanes can slow movement. Consider visiting popular villages early, using buses or licensed transfers and reserving restaurants or boat trips in peak season. Wind and sea conditions can affect ferries and excursions. Check current ferry times and avoid tight same-day connections between islands. For Santorini – Oia, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Aegean caldera, volcanic islets, small beaches and harbours such as Ammoudi and Athinios. The waterscape belongs to Cyclades — Greece, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nSunset viewpoints become crowded, and narrow lanes can slow movement. Consider visiting popular villages early, using buses or licensed transfers and reserving restaurants or boat trips in peak season. Wind and sea conditions can affect ferries and excursions. Check current ferry times and avoid tight same-day connections between islands. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Santorini – Oia is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Cycladic whitewashed homes, cave houses, domed churches, windmills and stepped settlements. The built landscape around Santorini – Oia includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nSantorini is the exposed rim of a volcanic caldera created through repeated eruptions and collapse. The island’s cliffs, black and red beaches, pumice deposits and vine-growing landscapes tell a geological story that continues beneath the Aegean. Oia and Fira are famous viewpoints, but smaller villages, archaeological Akrotiri and farming communities add a broader picture of island life. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Santorini – Oia is best understood through dishes and products actually associated with this destination or its surrounding region: Fava (yellow split-pea purée), Tomatokeftedes (tomato fritters), Grilled octopus, Assyrtiko white wine. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Santorini is the exposed rim of a volcanic caldera created through repeated eruptions and collapse. The island’s cliffs, black and red beaches, pumice deposits and vine-growing landscapes tell a geological story that continues beneath the Aegean. Oia and Fira are famous viewpoints, but smaller villages, archaeological Akrotiri and farming communities add a broader picture of island life. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Dry-climate scrub, vineyards, seabirds, marine habitats and plants adapted to wind and little freshwater. The main ecological setting is specific to Santorini – Oia: Cyclades — Greece. Greece combines mountainous mainland terrain, peninsulas and thousands of islands in the Aegean and Ionian seas. The Mediterranean climate brings hot, dry summers, but mountain weather and island wind conditions can differ. Ferries link many islands, yet schedules may be reduced outside the high season. Water conservation, fire safety and respect for archaeological sites are important in a warm, heavily visited landscape.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not climb on church roofs, walls or private terraces for photographs. Water scarcity and waste management are real island pressures, so use water thoughtfully and avoid single-use plastics. Respect residents’ homes, keep noise down at night and use marked paths on the caldera edge.",
    "carsAndIndustry": "Regional industries and livelihoods around Santorini – Oia include Tourism, hospitality, wine growing, maritime transport, local food and small agriculture. These activities are linked to the area's physical setting and transport connections: Cyclades — Greece. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes shipping, tourism, agriculture, food processing, energy, manufacturing and services. Tourism is important but seasonal, and some islands face water supply, housing and waste pressures during peak months. The shipping sector connects Greece to global commerce, while island transport and public services require substantial coordination. Youth employment, regional depopulation and resilience to heat and wildfire are important policy questions. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Santorini – Oia.",
    "developmentAndEconomy": "The regional economy of Santorini – Oia is shaped by Tourism, hospitality, wine growing, maritime transport, local food and small agriculture. Sunset viewpoints become crowded, and narrow lanes can slow movement. Consider visiting popular villages early, using buses or licensed transfers and reserving restaurants or boat trips in peak season. Wind and sea conditions can affect ferries and excursions. Check current ferry times and avoid tight same-day connections between islands. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes shipping, tourism, agriculture, food processing, energy, manufacturing and services. Tourism is important but seasonal, and some islands face water supply, housing and waste pressures during peak months. The shipping sector connects Greece to global commerce, while island transport and public services require substantial coordination. Youth employment, regional depopulation and resilience to heat and wildfire are important policy questions. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Santorini – Oia.",
    "peopleAndSociety": "The people and community life of Santorini – Oia reflect Cycladic island communities, permanent residents and seasonal workers sharing limited services. Santorini is the exposed rim of a volcanic caldera created through repeated eruptions and collapse. The island’s cliffs, black and red beaches, pumice deposits and vine-growing landscapes tell a geological story that continues beneath the Aegean. Oia and Fira are famous viewpoints, but smaller villages, archaeological Akrotiri and farming communities add a broader picture of island life.\n\nGreek is the national language and has a long written history. Orthodox Christian traditions are visible in festivals and community life, alongside secular, immigrant and minority cultures. Food varies between islands and mainland regions, with olive oil, grains, legumes, seafood, herbs and cheeses common ingredients. Rebetiko, regional dances, theatre and contemporary music reflect different periods and communities. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Orthodox Easter, village religious feasts, grape harvest customs and local food traditions. These practices belong to the wider local cultural landscape of Santorini – Oia, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nGreek is the national language and has a long written history. Orthodox Christian traditions are visible in festivals and community life, alongside secular, immigrant and minority cultures. Food varies between islands and mainland regions, with olive oil, grains, legumes, seafood, herbs and cheeses common ingredients. Rebetiko, regional dances, theatre and contemporary music reflect different periods and communities. Do not climb on church roofs, walls or private terraces for photographs. Water scarcity and waste management are real island pressures, so use water thoughtfully and avoid single-use plastics. Respect residents’ homes, keep noise down at night and use marked paths on the caldera edge. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Santorini – Oia Fava (yellow split-pea purée)",
      "Santorini – Oia regional cuisine market",
      "Cyclades — Greece local food"
    ],
    "houseQueries": [
      "Santorini – Oia local traditional architecture",
      "Cyclades — Greece historic buildings houses",
      "Santorini – Oia traditional streets architecture"
    ]
  },
  "pamukkale": {
    "countryName": "Türkiye",
    "formation": "Pamukkale’s white terraces are made by calcite deposited from mineral-rich thermal water flowing over the slope. The nearby ancient city of Hierapolis grew as a spa and religious centre, so the natural formations and archaeology form one connected World Heritage landscape. The terraces are not snow or ordinary limestone pavement; they are active deposits that can be damaged by careless access.\n\nRegional position: Denizli — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Pamukkale, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Pamukkale; exposure changes with local ground conditions, slope, distance from water and building design.\n\nEntry routes and permitted walking areas are controlled to protect the formations. Follow current site instructions about footwear, bathing and where visitors may step; do not assume every white surface is open. Combine the terraces with time for Hierapolis rather than rushing through both, and plan for strong summer sun on exposed ground. For Pamukkale, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Thermal springs, travertine pools and the nearby Büyük Menderes river basin; no sea coast. The waterscape belongs to Denizli — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nEntry routes and permitted walking areas are controlled to protect the formations. Follow current site instructions about footwear, bathing and where visitors may step; do not assume every white surface is open. Combine the terraces with time for Hierapolis rather than rushing through both, and plan for strong summer sun on exposed ground. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Pamukkale is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Hierapolis Roman baths, theatre and necropolis; local stone buildings and modern Denizli housing. The built landscape around Pamukkale includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nPamukkale’s white terraces are made by calcite deposited from mineral-rich thermal water flowing over the slope. The nearby ancient city of Hierapolis grew as a spa and religious centre, so the natural formations and archaeology form one connected World Heritage landscape. The terraces are not snow or ordinary limestone pavement; they are active deposits that can be damaged by careless access. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Pamukkale is best understood through dishes and products actually associated with this destination or its surrounding region: Denizli Kebab, Zafer Gazozu (local soda), Keşkek, Fresh figs. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Pamukkale’s white terraces are made by calcite deposited from mineral-rich thermal water flowing over the slope. The nearby ancient city of Hierapolis grew as a spa and religious centre, so the natural formations and archaeology form one connected World Heritage landscape. The terraces are not snow or ordinary limestone pavement; they are active deposits that can be damaged by careless access. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "River valleys, dry hills, wetlands, agricultural fields and habitats linked to mineral-rich waters. The main ecological setting is specific to Pamukkale: Denizli — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay only on authorised paths and do not scrape, carve or remove calcite. Use the designated water areas, follow conservation staff instructions and carry waste away. The site’s beauty depends on a delicate water and mineral balance, so responsible access is part of preserving it.",
    "carsAndIndustry": "Regional industries and livelihoods around Pamukkale include Textiles, home furnishings, agriculture, tourism, food services and provincial trade. These activities are linked to the area's physical setting and transport connections: Denizli — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Pamukkale.",
    "developmentAndEconomy": "The regional economy of Pamukkale is shaped by Textiles, home furnishings, agriculture, tourism, food services and provincial trade. Entry routes and permitted walking areas are controlled to protect the formations. Follow current site instructions about footwear, bathing and where visitors may step; do not assume every white surface is open. Combine the terraces with time for Hierapolis rather than rushing through both, and plan for strong summer sun on exposed ground. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Pamukkale.",
    "peopleAndSociety": "The people and community life of Pamukkale reflect Denizli urban life, farming communities, education and Turkish-speaking local networks. Pamukkale’s white terraces are made by calcite deposited from mineral-rich thermal water flowing over the slope. The nearby ancient city of Hierapolis grew as a spa and religious centre, so the natural formations and archaeology form one connected World Heritage landscape. The terraces are not snow or ordinary limestone pavement; they are active deposits that can be damaged by careless access.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Thermal bathing heritage, Hierapolis archaeology, local markets and regional food culture. These practices belong to the wider local cultural landscape of Pamukkale, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Stay only on authorised paths and do not scrape, carve or remove calcite. Use the designated water areas, follow conservation staff instructions and carry waste away. The site’s beauty depends on a delicate water and mineral balance, so responsible access is part of preserving it. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Pamukkale Denizli Kebab",
      "Pamukkale regional cuisine market",
      "Denizli — Türkiye local food"
    ],
    "houseQueries": [
      "Pamukkale local traditional architecture",
      "Denizli — Türkiye historic buildings houses",
      "Pamukkale traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Hierapolis-Pamukkale",
        "url": "https://whc.unesco.org/en/list/485/"
      }
    ]
  },
  "machu-picchu": {
    "countryName": "Peru",
    "formation": "Machu Picchu was built in the fifteenth century on a ridge above the Urubamba valley, where stone terraces, drainage, water channels and carefully fitted masonry respond to steep terrain and heavy rainfall. UNESCO recognises the wider sanctuary for both cultural and natural values. It is part of an extensive Inca road and settlement landscape, not an isolated mountaintop monument.\n\nRegional position: Cusco Region — Peru. The Andes divide Peru into steep valleys, high plateaus and glaciers, while the Pacific coast is largely arid and the eastern slopes descend into Amazon rainforest. Altitude can affect visitors around Cusco and highland routes; acclimatisation and hydration matter. Machu Picchu is part of a much larger cultural landscape and road system, not an isolated set of ruins. Seasonal rains can affect trails and transport. In Machu Picchu, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Situated on the Pacific Ring of Fire, Peru experiences frequent strong earthquakes. Major events include Ancash (1970, M7.9), Pisco (2007, M8.0), and Loreto (2019, M8.0). That background should not be mistaken for a precise forecast for Machu Picchu; exposure changes with local ground conditions, slope, distance from water and building design.\n\nEntry is controlled through timed circuits and ticket categories, and routes may change under conservation management. Reserve through official Peruvian channels, match your ticket to the correct circuit and build in acclimatisation time in Cusco or the Sacred Valley. Rain, landslides and rail disruptions can affect access; avoid non-refundable tight connections. For Machu Picchu, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Urubamba River, mountain springs, channels and fountains within a steep Andean watershed. The waterscape belongs to Cusco Region — Peru, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nEntry is controlled through timed circuits and ticket categories, and routes may change under conservation management. Reserve through official Peruvian channels, match your ticket to the correct circuit and build in acclimatisation time in Cusco or the Sacred Valley. Rain, landslides and rail disruptions can affect access; avoid non-refundable tight connections. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Machu Picchu is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Inca dry-stone walls, terraces, drainage works, ceremonial structures and precisely fitted masonry. The built landscape around Machu Picchu includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nMachu Picchu was built in the fifteenth century on a ridge above the Urubamba valley, where stone terraces, drainage, water channels and carefully fitted masonry respond to steep terrain and heavy rainfall. UNESCO recognises the wider sanctuary for both cultural and natural values. It is part of an extensive Inca road and settlement landscape, not an isolated mountaintop monument. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Machu Picchu is best understood through dishes and products actually associated with this destination or its surrounding region: Ceviche, Lomo Saltado, Quinoa soup, Coca tea (for altitude). Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Machu Picchu was built in the fifteenth century on a ridge above the Urubamba valley, where stone terraces, drainage, water channels and carefully fitted masonry respond to steep terrain and heavy rainfall. UNESCO recognises the wider sanctuary for both cultural and natural values. It is part of an extensive Inca road and settlement landscape, not an isolated mountaintop monument. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Andean cloud forest, orchids, ferns, bromeliads, diverse birds and spectacled-bear habitat. The main ecological setting is specific to Machu Picchu: Cusco Region — Peru. The Andes divide Peru into steep valleys, high plateaus and glaciers, while the Pacific coast is largely arid and the eastern slopes descend into Amazon rainforest. Altitude can affect visitors around Cusco and highland routes; acclimatisation and hydration matter. Machu Picchu is part of a much larger cultural landscape and road system, not an isolated set of ruins. Seasonal rains can affect trails and transport.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on the assigned route, do not touch or climb on masonry and follow guide instructions. The sanctuary protects fragile forest, archaeological remains and wildlife; drones, litter and off-trail shortcuts can cause harm. Choose operators who respect local communities and transparent ticket rules.",
    "carsAndIndustry": "Regional industries and livelihoods around Machu Picchu include Guiding, transport, accommodation, food services, crafts and agriculture in Cusco and the Sacred Valley. These activities are linked to the area's physical setting and transport connections: Cusco Region — Peru. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes mining, agriculture, fishing, manufacturing, tourism and services. Copper, gold and other minerals are important exports, but mining projects can create disputes over water, land and local consent. Spanish is dominant in public administration, while Quechua, Aymara and many Amazonian languages are used in communities. Geography and access to public services vary sharply between coast, highlands and rainforest. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Machu Picchu.",
    "developmentAndEconomy": "The regional economy of Machu Picchu is shaped by Guiding, transport, accommodation, food services, crafts and agriculture in Cusco and the Sacred Valley. Entry is controlled through timed circuits and ticket categories, and routes may change under conservation management. Reserve through official Peruvian channels, match your ticket to the correct circuit and build in acclimatisation time in Cusco or the Sacred Valley. Rain, landslides and rail disruptions can affect access; avoid non-refundable tight connections. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes mining, agriculture, fishing, manufacturing, tourism and services. Copper, gold and other minerals are important exports, but mining projects can create disputes over water, land and local consent. Spanish is dominant in public administration, while Quechua, Aymara and many Amazonian languages are used in communities. Geography and access to public services vary sharply between coast, highlands and rainforest. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Machu Picchu.",
    "peopleAndSociety": "The people and community life of Machu Picchu reflect Quechua-speaking Andean communities, textile knowledge and Indigenous–colonial regional histories. Machu Picchu was built in the fifteenth century on a ridge above the Urubamba valley, where stone terraces, drainage, water channels and carefully fitted masonry respond to steep terrain and heavy rainfall. UNESCO recognises the wider sanctuary for both cultural and natural values. It is part of an extensive Inca road and settlement landscape, not an isolated mountaintop monument.\n\nPeruvian culture draws on Indigenous Andean and Amazonian traditions, Spanish colonial history, African heritage and later Asian migration. Quechua textiles, Andean music, coastal Afro-Peruvian forms and Amazonian knowledge systems are distinct. Cuisine is internationally recognised, but ceviche, potatoes, maize, ají peppers and grains are used differently across ecological zones. Food is best understood through its regional ingredients and histories. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Inti Raymi in Cusco, weaving, Andean music, agricultural observances and Catholic–Andean celebrations. These practices belong to the wider local cultural landscape of Machu Picchu, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nPeruvian culture draws on Indigenous Andean and Amazonian traditions, Spanish colonial history, African heritage and later Asian migration. Quechua textiles, Andean music, coastal Afro-Peruvian forms and Amazonian knowledge systems are distinct. Cuisine is internationally recognised, but ceviche, potatoes, maize, ají peppers and grains are used differently across ecological zones. Food is best understood through its regional ingredients and histories. Stay on the assigned route, do not touch or climb on masonry and follow guide instructions. The sanctuary protects fragile forest, archaeological remains and wildlife; drones, litter and off-trail shortcuts can cause harm. Choose operators who respect local communities and transparent ticket rules. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Machu Picchu Ceviche",
      "Machu Picchu regional cuisine market",
      "Cusco Region — Peru local food"
    ],
    "houseQueries": [
      "Machu Picchu local traditional architecture",
      "Cusco Region — Peru historic buildings houses",
      "Machu Picchu traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Historic Sanctuary of Machu Picchu",
        "url": "https://whc.unesco.org/en/list/274/"
      }
    ]
  },
  "kyoto": {
    "countryName": "Japan",
    "formation": "Kyoto served as Japan’s imperial capital for more than a millennium, and its temples, shrines, gardens, craft districts and traditional townhouses preserve many periods of Japanese urban history. The city is not a frozen museum: it remains a university centre and residential city, where seasonal tourism can place pressure on narrow neighbourhood streets and public transport.\n\nRegional position: Kansai — Japan. The Japanese archipelago is mountainous, densely forested and volcanically active, with most people living in coastal plains. Climate ranges from snowy Hokkaido to subtropical Okinawa. Rail travel connects major cities efficiently, but rural services can be infrequent and seasonal weather affects mountain routes. Visitors should understand local transit etiquette and check typhoon or snowfall information for their region. In Kyoto, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Japan records roughly 1,500+ perceptible earthquakes each year and leads the world in seismic engineering. Major historic events include the 1923 Great Kantō Earthquake (M7.9), 1995 Kobe Earthquake (M6.9), and the 2011 Tōhoku Earthquake & Tsunami (M9.0). That background should not be mistaken for a precise forecast for Kyoto; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPlan by district—such as Higashiyama, Arashiyama or the northern temple zone—rather than crossing the city repeatedly. Popular sites are busiest at peak foliage, cherry-blossom and holiday periods. Use public transport and walk the final sections where possible; check temple opening schedules because many sites close earlier than restaurants or shops. For Kyoto, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Kamo, Katsura and Uji rivers, temple ponds and inland waterways; no sea coast. The waterscape belongs to Kansai — Japan, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPlan by district—such as Higashiyama, Arashiyama or the northern temple zone—rather than crossing the city repeatedly. Popular sites are busiest at peak foliage, cherry-blossom and holiday periods. Use public transport and walk the final sections where possible; check temple opening schedules because many sites close earlier than restaurants or shops. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Kyoto is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Machiya merchant townhouses, temple compounds, shrines, tea houses and designed gardens. The built landscape around Kyoto includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nKyoto served as Japan’s imperial capital for more than a millennium, and its temples, shrines, gardens, craft districts and traditional townhouses preserve many periods of Japanese urban history. The city is not a frozen museum: it remains a university centre and residential city, where seasonal tourism can place pressure on narrow neighbourhood streets and public transport. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Kyoto is best understood through dishes and products actually associated with this destination or its surrounding region: Kaiseki multi-course dining, Yudofu (simmered tofu), Matcha desserts, Yatsuhashi. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Kyoto served as Japan’s imperial capital for more than a millennium, and its temples, shrines, gardens, craft districts and traditional townhouses preserve many periods of Japanese urban history. The city is not a frozen museum: it remains a university centre and residential city, where seasonal tourism can place pressure on narrow neighbourhood streets and public transport. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Higashiyama and Kitayama forests, river habitats, temple gardens and nearby macaque habitat. The main ecological setting is specific to Kyoto: Kansai — Japan. The Japanese archipelago is mountainous, densely forested and volcanically active, with most people living in coastal plains. Climate ranges from snowy Hokkaido to subtropical Okinawa. Rail travel connects major cities efficiently, but rural services can be infrequent and seasonal weather affects mountain routes. Visitors should understand local transit etiquette and check typhoon or snowfall information for their region.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Keep quiet in residential lanes, never enter private gardens or geisha districts for close-up photos, and obey no-photography signs. Do not block narrow streets or follow performers. Respect temple rules about shoes, incense and sacred objects; support traditional workshops through purchases rather than intrusive filming.",
    "carsAndIndustry": "Regional industries and livelihoods around Kyoto include Tourism, universities, traditional crafts, precision manufacturing, food and cultural institutions. These activities are linked to the area's physical setting and transport connections: Kansai — Japan. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nJapan’s economy combines advanced manufacturing, robotics, vehicles, electronics, finance, retail, tourism and cultural exports. Population ageing and decline affect many rural districts, while major urban areas face housing and transport pressure. Disaster preparedness is an important part of public infrastructure because earthquakes, tsunamis, typhoons and volcanic activity are recurring risks. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Kyoto.",
    "developmentAndEconomy": "The regional economy of Kyoto is shaped by Tourism, universities, traditional crafts, precision manufacturing, food and cultural institutions. Plan by district—such as Higashiyama, Arashiyama or the northern temple zone—rather than crossing the city repeatedly. Popular sites are busiest at peak foliage, cherry-blossom and holiday periods. Use public transport and walk the final sections where possible; check temple opening schedules because many sites close earlier than restaurants or shops. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nJapan’s economy combines advanced manufacturing, robotics, vehicles, electronics, finance, retail, tourism and cultural exports. Population ageing and decline affect many rural districts, while major urban areas face housing and transport pressure. Disaster preparedness is an important part of public infrastructure because earthquakes, tsunamis, typhoons and volcanic activity are recurring risks. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Kyoto.",
    "peopleAndSociety": "The people and community life of Kyoto reflect Former imperial-capital identity, artisan guilds, university communities and neighbourhood associations. Kyoto served as Japan’s imperial capital for more than a millennium, and its temples, shrines, gardens, craft districts and traditional townhouses preserve many periods of Japanese urban history. The city is not a frozen museum: it remains a university centre and residential city, where seasonal tourism can place pressure on narrow neighbourhood streets and public transport.\n\nJapanese is the dominant language, with regional dialects and minority languages such as Ainu and Ryukyuan varieties carrying important histories. Tea practice, calligraphy, gardens, theatre, anime, manga, gaming and contemporary design coexist with everyday neighbourhood traditions. Food varies from Hokkaido seafood and Tohoku rice culture to Kansai noodles and Okinawan dishes; it should not be reduced to sushi alone. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Gion Matsuri, Aoi Matsuri, Jidai Matsuri, tea practice, crafts and New Year shrine visits. These practices belong to the wider local cultural landscape of Kyoto, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nJapanese is the dominant language, with regional dialects and minority languages such as Ainu and Ryukyuan varieties carrying important histories. Tea practice, calligraphy, gardens, theatre, anime, manga, gaming and contemporary design coexist with everyday neighbourhood traditions. Food varies from Hokkaido seafood and Tohoku rice culture to Kansai noodles and Okinawan dishes; it should not be reduced to sushi alone. Keep quiet in residential lanes, never enter private gardens or geisha districts for close-up photos, and obey no-photography signs. Do not block narrow streets or follow performers. Respect temple rules about shoes, incense and sacred objects; support traditional workshops through purchases rather than intrusive filming. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Kyoto Kaiseki multi-course dining",
      "Kyoto regional cuisine market",
      "Kansai — Japan local food"
    ],
    "houseQueries": [
      "Kyoto local traditional architecture",
      "Kansai — Japan historic buildings houses",
      "Kyoto traditional streets architecture"
    ]
  },
  "moraine": {
    "countryName": "Canada",
    "formation": "Moraine Lake sits in the Valley of the Ten Peaks in Banff National Park. Glacial rock flour gives the water its striking colour, while seasonal melt and weather change its appearance. The surrounding peaks and forests are part of an ecological corridor used by large mammals. The famous viewpoint is only a small part of the landscape; the lake is not a theme-park setting.\n\nRegional position: Banff National Park — Canada. Canada spans Arctic tundra, boreal forest, prairie, Great Lakes, Atlantic and Pacific coasts, the Rocky Mountains and extensive freshwater systems. Distances are enormous, and winter conditions can affect roads and flights. Wildlife viewing requires distance and food-storage rules; parks protect ecological corridors as well as scenery. In northern regions, daylight, weather and limited services shape the practicalities of travel. In Moraine Lake, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Central Canada and the Rockies (Banff) have very low seismic risk; major earthquakes occur mainly along the Pacific Cascadia subduction zone (e.g., 1700 Cascadia M9.0, 1949 Haida Gwaii M8.1). That background should not be mistaken for a precise forecast for Moraine Lake; exposure changes with local ground conditions, slope, distance from water and building design.\n\nAccess is highly managed because road capacity and parking are limited. Use current Parks Canada transport information, reserve shuttles when required and verify whether private vehicles are permitted in the season you travel. Trail conditions, bear activity and snow can affect hikes even in warmer months; check official alerts before leaving. For Moraine Lake, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Moraine Lake and glacial streams in the Bow River watershed; alpine freshwater, not a coast. The waterscape belongs to Banff National Park — Canada, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nAccess is highly managed because road capacity and parking are limited. Use current Parks Canada transport information, reserve shuttles when required and verify whether private vehicles are permitted in the season you travel. Trail conditions, bear activity and snow can affect hikes even in warmer months; check official alerts before leaving. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Moraine Lake is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Railway-era timber lodges and modest park facilities within a protected mountain landscape. The built landscape around Moraine Lake includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nMoraine Lake sits in the Valley of the Ten Peaks in Banff National Park. Glacial rock flour gives the water its striking colour, while seasonal melt and weather change its appearance. The surrounding peaks and forests are part of an ecological corridor used by large mammals. The famous viewpoint is only a small part of the landscape; the lake is not a theme-park setting. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Moraine Lake is best understood through dishes and products actually associated with this destination or its surrounding region: Alberta beef, Cedar-plank salmon, Maple pastries, Poutine. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Moraine Lake sits in the Valley of the Ten Peaks in Banff National Park. Glacial rock flour gives the water its striking colour, while seasonal melt and weather change its appearance. The surrounding peaks and forests are part of an ecological corridor used by large mammals. The famous viewpoint is only a small part of the landscape; the lake is not a theme-park setting. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Alpine meadows, conifer forests, elk, mountain goats, bears, wetlands and high-elevation birds. The main ecological setting is specific to Moraine Lake: Banff National Park — Canada. Canada spans Arctic tundra, boreal forest, prairie, Great Lakes, Atlantic and Pacific coasts, the Rocky Mountains and extensive freshwater systems. Distances are enormous, and winter conditions can affect roads and flights. Wildlife viewing requires distance and food-storage rules; parks protect ecological corridors as well as scenery. In northern regions, daylight, weather and limited services shape the practicalities of travel.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not enter closed shoreline areas or step on fragile vegetation for a better photograph. Keep food secure, make noise where wildlife guidance recommends it and never feed animals. Use designated toilets and carry waste out; alpine lakes are sensitive to contamination.",
    "carsAndIndustry": "Regional industries and livelihoods around Moraine Lake include Seasonal tourism, park services, guiding, accommodation, shuttles and outdoor recreation. These activities are linked to the area's physical setting and transport connections: Banff National Park — Canada. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes energy, mining, agriculture, forestry, manufacturing, finance, technology, education and services. Resource regions and large metropolitan areas have different labour markets and housing pressures. English and French are official at the federal level, while Indigenous languages and immigrant languages are important in communities. Reconciliation, immigration, housing affordability and climate adaptation remain major public questions. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Moraine Lake.",
    "developmentAndEconomy": "The regional economy of Moraine Lake is shaped by Seasonal tourism, park services, guiding, accommodation, shuttles and outdoor recreation. Access is highly managed because road capacity and parking are limited. Use current Parks Canada transport information, reserve shuttles when required and verify whether private vehicles are permitted in the season you travel. Trail conditions, bear activity and snow can affect hikes even in warmer months; check official alerts before leaving. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes energy, mining, agriculture, forestry, manufacturing, finance, technology, education and services. Resource regions and large metropolitan areas have different labour markets and housing pressures. English and French are official at the federal level, while Indigenous languages and immigrant languages are important in communities. Reconciliation, immigration, housing affordability and climate adaptation remain major public questions. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Moraine Lake.",
    "peopleAndSociety": "The people and community life of Moraine Lake reflect Indigenous histories of the Bow Valley, Treaty 7 First Nations and a large seasonal workforce. Moraine Lake sits in the Valley of the Ten Peaks in Banff National Park. Glacial rock flour gives the water its striking colour, while seasonal melt and weather change its appearance. The surrounding peaks and forests are part of an ecological corridor used by large mammals. The famous viewpoint is only a small part of the landscape; the lake is not a theme-park setting.\n\nCanadian cultural life is plural and regionally varied. Indigenous art, language revitalisation and land-based knowledge are central, while French-language arts in Quebec, Acadian culture, prairie music, Inuit throat singing and immigrant cultural organisations add further traditions. Food varies from Atlantic seafood and prairie grains to Pacific salmon and multicultural city cuisines. The familiar image of a single national wilderness overlooks vibrant urban life. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mountain exploration, Indigenous interpretation, outdoor education and park conservation. These practices belong to the wider local cultural landscape of Moraine Lake, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCanadian cultural life is plural and regionally varied. Indigenous art, language revitalisation and land-based knowledge are central, while French-language arts in Quebec, Acadian culture, prairie music, Inuit throat singing and immigrant cultural organisations add further traditions. Food varies from Atlantic seafood and prairie grains to Pacific salmon and multicultural city cuisines. The familiar image of a single national wilderness overlooks vibrant urban life. Do not enter closed shoreline areas or step on fragile vegetation for a better photograph. Keep food secure, make noise where wildlife guidance recommends it and never feed animals. Use designated toilets and carry waste out; alpine lakes are sensitive to contamination. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Moraine Lake Alberta beef",
      "Moraine Lake regional cuisine market",
      "Banff National Park — Canada local food"
    ],
    "houseQueries": [
      "Moraine Lake local traditional architecture",
      "Banff National Park — Canada historic buildings houses",
      "Moraine Lake traditional streets architecture"
    ],
    "sources": [
      {
        "title": "Parks Canada — Banff National Park",
        "url": "https://parks.canada.ca/pn-np/ab/banff"
      },
      {
        "title": "Parks Canada — Lake Louise area visitor access",
        "url": "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/louise?wbdisable=true"
      }
    ]
  },
  "venedik": {
    "countryName": "Italy",
    "formation": "Venice developed across a lagoon as a maritime republic whose power came from shipbuilding, commerce and diplomacy. Its canals, islands, bridges and foundations are an adaptation to a tidal wetland rather than a conventional city street plan. The lagoon ecosystem and the historic built environment are interconnected, and high water, subsidence and visitor pressure make conservation a continuing challenge.\n\nRegional position: Veneto — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan. In Venice, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Italy experiences frequent moderate-to-strong earthquakes along the Apennines and Sicily. Notable historical quakes include Messina (1908, M7.1), Irpinia (1980, M6.9), L'Aquila (2009, M6.3), and Central Italy/Amatrice (2016, M6.2). That background should not be mistaken for a precise forecast for Venice; exposure changes with local ground conditions, slope, distance from water and building design.\n\nExplore the city by neighbourhood and use vaporetto routes for longer lagoon crossings. Check current transport tickets, access arrangements and any visitor contribution rules before arrival, as local regulations can change. Bridges and narrow lanes are crowded in peak season; luggage wheels, mobility limits and high-water conditions should be considered. For Venice, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Venetian Lagoon, canals, tidal flats, salt marshes and Adriatic inlets. The waterscape belongs to Veneto — Italy, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nExplore the city by neighbourhood and use vaporetto routes for longer lagoon crossings. Check current transport tickets, access arrangements and any visitor contribution rules before arrival, as local regulations can change. Bridges and narrow lanes are crowded in peak season; luggage wheels, mobility limits and high-water conditions should be considered. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Venice is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Venetian Gothic, Byzantine-influenced, Renaissance and Baroque buildings; Murano glass and Burano lace workshops. The built landscape around Venice includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nVenice developed across a lagoon as a maritime republic whose power came from shipbuilding, commerce and diplomacy. Its canals, islands, bridges and foundations are an adaptation to a tidal wetland rather than a conventional city street plan. The lagoon ecosystem and the historic built environment are interconnected, and high water, subsidence and visitor pressure make conservation a continuing challenge. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Venice is best understood through dishes and products actually associated with this destination or its surrounding region: Cicchetti (Venetian tapas), Risotto al nero di seppia, Sarde in saor, Tiramisu. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Venice developed across a lagoon as a maritime republic whose power came from shipbuilding, commerce and diplomacy. Its canals, islands, bridges and foundations are an adaptation to a tidal wetland rather than a conventional city street plan. The lagoon ecosystem and the historic built environment are interconnected, and high water, subsidence and visitor pressure make conservation a continuing challenge. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Lagoon fish, shellfish, migratory birds, salt-marsh plants and shallow-water habitats. The main ecological setting is specific to Venice: Veneto — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not sit on steps or monuments where prohibited, feed pigeons or enter canals. Keep clear of residential doorways and follow rules on boats and public spaces. Reduce waste, use refill points where available and support artisans on the islands rather than buying mass-produced souvenirs.",
    "carsAndIndustry": "Regional industries and livelihoods around Venice include Tourism, shipping, port logistics, glassmaking, higher education and cultural industries. These activities are linked to the area's physical setting and transport connections: Veneto — Italy. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Venice.",
    "developmentAndEconomy": "The regional economy of Venice is shaped by Tourism, shipping, port logistics, glassmaking, higher education and cultural industries. Explore the city by neighbourhood and use vaporetto routes for longer lagoon crossings. Check current transport tickets, access arrangements and any visitor contribution rules before arrival, as local regulations can change. Bridges and narrow lanes are crowded in peak season; luggage wheels, mobility limits and high-water conditions should be considered. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Venice.",
    "peopleAndSociety": "The people and community life of Venice reflect Resident lagoon neighbourhoods, rowing clubs, local associations and maritime livelihoods. Venice developed across a lagoon as a maritime republic whose power came from shipbuilding, commerce and diplomacy. Its canals, islands, bridges and foundations are an adaptation to a tidal wetland rather than a conventional city street plan. The lagoon ecosystem and the historic built environment are interconnected, and high water, subsidence and visitor pressure make conservation a continuing challenge.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Venice Carnival, Festa del Redentore, Regata Storica, glassmaking and lace-making traditions. These practices belong to the wider local cultural landscape of Venice, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Do not sit on steps or monuments where prohibited, feed pigeons or enter canals. Keep clear of residential doorways and follow rules on boats and public spaces. Reduce waste, use refill points where available and support artisans on the islands rather than buying mass-produced souvenirs. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Venice Cicchetti (Venetian tapas)",
      "Venice regional cuisine market",
      "Veneto — Italy local food"
    ],
    "houseQueries": [
      "Venice local traditional architecture",
      "Veneto — Italy historic buildings houses",
      "Venice traditional streets architecture"
    ]
  },
  "petra": {
    "countryName": "Jordan",
    "formation": "Petra was the capital of the Nabataean kingdom and a major caravan hub linking Arabia, Egypt and the Mediterranean. Its rock-cut façades are only the visible part of a wider city with water channels, cisterns, roads, tombs and agricultural spaces. The Nabataeans adapted to an arid environment through sophisticated water management, and later Roman and Byzantine periods added further layers to the site.\n\nRegional position: Ma'an — Jordan. Jordan contains desert plateaus, basalt landscapes, the Jordan Rift Valley, the Dead Sea basin and a short Red Sea coastline. The Dead Sea lies at a very low elevation, while Dana and Wadi Rum offer different mountain and desert environments. Summer heat and limited water make shade and hydration important, and desert excursions should be arranged with experienced local guides. In Petra, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Jordan lies along the Dead Sea Transform fault zone and has experienced historic earthquakes such as Jericho/Jordan Valley (1927, M6.2) and Gulf of Aqaba (1995, M7.3). That background should not be mistaken for a precise forecast for Petra; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPetra is much larger than the Treasury viewpoint suggests. Allow time, water and stamina for the main trail and optional routes, and choose hikes based on heat and fitness. Check official ticket categories, opening arrangements and guide options; some paths are steep and exposed. Avoid scheduling a demanding route immediately after a long transfer. For Petra, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Wadis, springs, cisterns and desert channels; an inland sandstone landscape without beaches. The waterscape belongs to Ma'an — Jordan, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPetra is much larger than the Treasury viewpoint suggests. Allow time, water and stamina for the main trail and optional routes, and choose hikes based on heat and fitness. Check official ticket categories, opening arrangements and guide options; some paths are steep and exposed. Avoid scheduling a demanding route immediately after a long transfer. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Petra is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Nabataean rock-cut tombs and temples, colonnaded streets, water channels and later Byzantine remains. The built landscape around Petra includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nPetra was the capital of the Nabataean kingdom and a major caravan hub linking Arabia, Egypt and the Mediterranean. Its rock-cut façades are only the visible part of a wider city with water channels, cisterns, roads, tombs and agricultural spaces. The Nabataeans adapted to an arid environment through sophisticated water management, and later Roman and Byzantine periods added further layers to the site. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Petra is best understood through dishes and products actually associated with this destination or its surrounding region: Mansaf, Maqluba, Falafel & Hummus, Bedouin sage tea. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Petra was the capital of the Nabataean kingdom and a major caravan hub linking Arabia, Egypt and the Mediterranean. Its rock-cut façades are only the visible part of a wider city with water channels, cisterns, roads, tombs and agricultural spaces. The Nabataeans adapted to an arid environment through sophisticated water management, and later Roman and Byzantine periods added further layers to the site. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Arid shrubs, acacia, reptiles, birds and ibex in the wider southern Jordan landscape. The main ecological setting is specific to Petra: Ma'an — Jordan. Jordan contains desert plateaus, basalt landscapes, the Jordan Rift Valley, the Dead Sea basin and a short Red Sea coastline. The Dead Sea lies at a very low elevation, while Dana and Wadi Rum offer different mountain and desert environments. Summer heat and limited water make shade and hydration important, and desert excursions should be arranged with experienced local guides.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not climb monuments, touch fragile carvings or buy antiquities. Use marked paths, carry out rubbish and respect local Bedouin communities who live and work around the site. Choose licensed guides and services, and do not photograph people or animals without permission.",
    "carsAndIndustry": "Regional industries and livelihoods around Petra include Heritage tourism, guiding, transport, hospitality, crafts, public services and local trade. These activities are linked to the area's physical setting and transport connections: Ma'an — Jordan. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes services, tourism, pharmaceuticals, mining, manufacturing, agriculture and international assistance. Water scarcity is one of the country’s defining constraints, affecting cities, farms and industry. Refugee hosting has placed pressure on schools, housing and health systems, while Amman has grown as a regional service centre. The Red Sea port of Aqaba and border crossings are important to trade and travel. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Petra.",
    "developmentAndEconomy": "The regional economy of Petra is shaped by Heritage tourism, guiding, transport, hospitality, crafts, public services and local trade. Petra is much larger than the Treasury viewpoint suggests. Allow time, water and stamina for the main trail and optional routes, and choose hikes based on heat and fitness. Check official ticket categories, opening arrangements and guide options; some paths are steep and exposed. Avoid scheduling a demanding route immediately after a long transfer. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes services, tourism, pharmaceuticals, mining, manufacturing, agriculture and international assistance. Water scarcity is one of the country’s defining constraints, affecting cities, farms and industry. Refugee hosting has placed pressure on schools, housing and health systems, while Amman has grown as a regional service centre. The Red Sea port of Aqaba and border crossings are important to trade and travel. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Petra.",
    "peopleAndSociety": "The people and community life of Petra reflect Southern Jordanian communities, Bedouin heritage, Arabic language and tourism livelihoods. Petra was the capital of the Nabataean kingdom and a major caravan hub linking Arabia, Egypt and the Mediterranean. Its rock-cut façades are only the visible part of a wider city with water channels, cisterns, roads, tombs and agricultural spaces. The Nabataeans adapted to an arid environment through sophisticated water management, and later Roman and Byzantine periods added further layers to the site.\n\nArabic is the official language, and Jordanian dialects reflect Bedouin, urban and regional influences. Hospitality and shared meals are significant social practices; mansaf is an important celebratory dish, while everyday foods include hummus, falafel, breads and grilled dishes. Bedouin poetry, weaving and music remain living traditions. Visitors should ask before photographing people or entering private areas in rural and tribal settings. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Nabataean heritage, Bedouin oral traditions, crafts, hospitality and local foodways. These practices belong to the wider local cultural landscape of Petra, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nArabic is the official language, and Jordanian dialects reflect Bedouin, urban and regional influences. Hospitality and shared meals are significant social practices; mansaf is an important celebratory dish, while everyday foods include hummus, falafel, breads and grilled dishes. Bedouin poetry, weaving and music remain living traditions. Visitors should ask before photographing people or entering private areas in rural and tribal settings. Do not climb monuments, touch fragile carvings or buy antiquities. Use marked paths, carry out rubbish and respect local Bedouin communities who live and work around the site. Choose licensed guides and services, and do not photograph people or animals without permission. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Petra Mansaf",
      "Petra regional cuisine market",
      "Ma'an — Jordan local food"
    ],
    "houseQueries": [
      "Petra local traditional architecture",
      "Ma'an — Jordan historic buildings houses",
      "Petra traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Petra",
        "url": "https://whc.unesco.org/en/list/326/"
      }
    ]
  },
  "iguazu": {
    "countryName": "Argentina–Brazil border region",
    "countryNames": [
      "Argentina",
      "Brazil"
    ],
    "formation": "Iguazú Falls is a huge system of cascades where the Iguazú River drops into a forested gorge on the Argentina–Brazil border. Basalt geology and the river’s changing channels produced a broad arc of waterfalls, while spray supports a humid microclimate on the surrounding cliffs. The two national parks offer different perspectives: Argentina has extensive close-up trails, while Brazil is known for wide panoramas.\n\nRegional position: Argentina – Brazil Border. The Pampas are fertile grasslands, the Andes form a long western boundary, the northwest contains high-altitude valleys, and Patagonia stretches across dry plateaus, lakes, forests and glaciers. These regions have different climates and travel seasons. Iguazú Falls is a shared natural area on the Argentina–Brazil border, not a reason to merge the two countries’ histories or political profiles. In Iguazu Falls, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: The Iguazu border region sits on the stable South American shield with near-zero seismic activity (unlike Argentina's Andean west along the Nazca subduction zone). That background should not be mistaken for a precise forecast for Iguazu Falls; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPlan the Argentine and Brazilian sides as separate visits because border formalities and transport take time. Park entry, trail access and boat operations can change with river levels and weather; check the relevant national park authority before travel. Waterproof protection is useful near spray, but phone use should never distract from railings or wet walkways. For Iguazu Falls, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Iguazú and Paraná rivers, rainforest streams and the falls on the Argentina–Brazil border. The waterscape belongs to Argentina – Brazil Border, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPlan the Argentine and Brazilian sides as separate visits because border formalities and transport take time. Park entry, trail access and boat operations can change with river levels and weather; check the relevant national park authority before travel. Waterproof protection is useful near spray, but phone use should never distract from railings or wet walkways. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Iguazu Falls is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Park trails, bridges and visitor centres; nearby settlements show Argentine and Brazilian urban forms. The built landscape around Iguazu Falls includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nIguazú Falls is a huge system of cascades where the Iguazú River drops into a forested gorge on the Argentina–Brazil border. Basalt geology and the river’s changing channels produced a broad arc of waterfalls, while spray supports a humid microclimate on the surrounding cliffs. The two national parks offer different perspectives: Argentina has extensive close-up trails, while Brazil is known for wide panoramas. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Iguazu Falls is best understood through dishes and products actually associated with this destination or its surrounding region: Argentine Asado, Empanadas, Chipá cheese bread, Yerba mate. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Iguazú Falls is a huge system of cascades where the Iguazú River drops into a forested gorge on the Argentina–Brazil border. Basalt geology and the river’s changing channels produced a broad arc of waterfalls, while spray supports a humid microclimate on the surrounding cliffs. The two national parks offer different perspectives: Argentina has extensive close-up trails, while Brazil is known for wide panoramas. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Atlantic Forest, toucans, coatis, monkeys, butterflies, orchids and rich subtropical biodiversity. The main ecological setting is specific to Iguazu Falls: Argentina – Brazil Border. The Pampas are fertile grasslands, the Andes form a long western boundary, the northwest contains high-altitude valleys, and Patagonia stretches across dry plateaus, lakes, forests and glaciers. These regions have different climates and travel seasons. Iguazú Falls is a shared natural area on the Argentina–Brazil border, not a reason to merge the two countries’ histories or political profiles.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on marked boardwalks, never feed coatis or other wildlife and keep food stored securely. Choose authorised boat operators and follow park instructions around high water. The rainforest is part of the attraction; do not remove plants, disturb nests or leave litter.",
    "carsAndIndustry": "Regional industries and livelihoods around Iguazu Falls include Park tourism, guiding, hospitality, transport, hydroelectricity, agriculture and border trade. These activities are linked to the area's physical setting and transport connections: Argentina – Brazil Border. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nArgentina has a highly urbanised population and a strong tradition of public universities, unions, neighbourhood clubs and cultural associations. Its economy includes agriculture and food processing, energy, mining, manufacturing, services and a sizeable creative sector. Inflation, currency instability and debt have repeatedly affected household planning and public policy; exact economic indicators change quickly and should be checked against dated official statistics rather than treated as permanent national traits. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Iguazu Falls.",
    "developmentAndEconomy": "The regional economy of Iguazu Falls is shaped by Park tourism, guiding, hospitality, transport, hydroelectricity, agriculture and border trade. Plan the Argentine and Brazilian sides as separate visits because border formalities and transport take time. Park entry, trail access and boat operations can change with river levels and weather; check the relevant national park authority before travel. Waterproof protection is useful near spray, but phone use should never distract from railings or wet walkways. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nArgentina has a highly urbanised population and a strong tradition of public universities, unions, neighbourhood clubs and cultural associations. Its economy includes agriculture and food processing, energy, mining, manufacturing, services and a sizeable creative sector. Inflation, currency instability and debt have repeatedly affected household planning and public policy; exact economic indicators change quickly and should be checked against dated official statistics rather than treated as permanent national traits. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Iguazu Falls.",
    "peopleAndSociety": "The people and community life of Iguazu Falls reflect Guaraní heritage, Spanish and Portuguese on opposite sides, and cross-border communities. Iguazú Falls is a huge system of cascades where the Iguazú River drops into a forested gorge on the Argentina–Brazil border. Basalt geology and the river’s changing channels produced a broad arc of waterfalls, while spray supports a humid microclimate on the surrounding cliffs. The two national parks offer different perspectives: Argentina has extensive close-up trails, while Brazil is known for wide panoramas.\n\nSpanish is the main public language, but Indigenous languages and immigrant languages remain part of the country’s social fabric. Tango is strongly associated with Buenos Aires and the Río de la Plata, while folklore, chamamé, Andean music and other regional forms tell different stories. Mate is a shared social ritual in many communities; as with food generally, preparation and etiquette vary by household and region. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Guaraní heritage, regional music and food, and the history of border exchange. These practices belong to the wider local cultural landscape of Iguazu Falls, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSpanish is the main public language, but Indigenous languages and immigrant languages remain part of the country’s social fabric. Tango is strongly associated with Buenos Aires and the Río de la Plata, while folklore, chamamé, Andean music and other regional forms tell different stories. Mate is a shared social ritual in many communities; as with food generally, preparation and etiquette vary by household and region. Stay on marked boardwalks, never feed coatis or other wildlife and keep food stored securely. Choose authorised boat operators and follow park instructions around high water. The rainforest is part of the attraction; do not remove plants, disturb nests or leave litter. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Iguazu Falls Argentine Asado",
      "Iguazu Falls regional cuisine market",
      "Argentina – Brazil Border local food"
    ],
    "houseQueries": [
      "Iguazu Falls local traditional architecture",
      "Argentina – Brazil Border historic buildings houses",
      "Iguazu Falls traditional streets architecture"
    ]
  },
  "halong": {
    "countryName": "Vietnam",
    "formation": "Ha Long Bay’s limestone pillars and islands were shaped by karst processes, where slightly acidic water slowly dissolves soluble rock. The towers rise from a marine landscape of caves, sheltered coves and tidal channels, while fishing communities have long navigated these waters. The bay is part of a wider region that includes Lan Ha Bay and the Cat Ba archipelago, so the scenery belongs to a connected ecological system.\n\nRegional position: Quảng Ninh — Vietnam. Vietnam extends from high northern mountains through the Red River Delta and narrow central coast to the Mekong Delta. Monsoon patterns differ between regions, and typhoons can affect the central coast. Karst landscapes such as Ha Long Bay are fragile and should be explored with low-impact operators. River deltas, caves, beaches and highlands require different transport and seasonal planning. In Ha Long Bay, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Northern Vietnam experiences occasional moderate earthquakes along the Red River fault zone (such as 1935 Điện Biên, M6.7), while coastal and southern areas have low seismicity. That background should not be mistaken for a precise forecast for Ha Long Bay; exposure changes with local ground conditions, slope, distance from water and building design.\n\nCruise durations, overnight routes and transfer times vary significantly by operator. Check that the vessel is licensed, ask what safety equipment and weather cancellation arrangements apply, and confirm which islands or caves are included. Avoid booking solely by the lowest price; boat quality and environmental practice affect both safety and the condition of the bay. For Ha Long Bay, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Gulf of Tonkin channels, sheltered coves, limestone islands and tidal inlets. The waterscape belongs to Quảng Ninh — Vietnam, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nCruise durations, overnight routes and transfer times vary significantly by operator. Check that the vessel is licensed, ask what safety equipment and weather cancellation arrangements apply, and confirm which islands or caves are included. Avoid booking solely by the lowest price; boat quality and environmental practice affect both safety and the condition of the bay. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Ha Long Bay is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Coastal homes, historic fishing-village structures, modern port towns and visitor facilities. The built landscape around Ha Long Bay includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nHa Long Bay’s limestone pillars and islands were shaped by karst processes, where slightly acidic water slowly dissolves soluble rock. The towers rise from a marine landscape of caves, sheltered coves and tidal channels, while fishing communities have long navigated these waters. The bay is part of a wider region that includes Lan Ha Bay and the Cat Ba archipelago, so the scenery belongs to a connected ecological system. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Ha Long Bay is best understood through dishes and products actually associated with this destination or its surrounding region: Chả mực (squid cake), Fresh seafood, Phở, Fresh spring rolls. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Ha Long Bay’s limestone pillars and islands were shaped by karst processes, where slightly acidic water slowly dissolves soluble rock. The towers rise from a marine landscape of caves, sheltered coves and tidal channels, while fishing communities have long navigated these waters. The bay is part of a wider region that includes Lan Ha Bay and the Cat Ba archipelago, so the scenery belongs to a connected ecological system. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Karst islands, mangroves, seagrass, marine species and the endangered Cat Ba langur in the adjacent island area. The main ecological setting is specific to Ha Long Bay: Quảng Ninh — Vietnam. Vietnam extends from high northern mountains through the Red River Delta and narrow central coast to the Mekong Delta. Monsoon patterns differ between regions, and typhoons can affect the central coast. Karst landscapes such as Ha Long Bay are fragile and should be explored with low-impact operators. River deltas, caves, beaches and highlands require different transport and seasonal planning.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Choose operators that manage wastewater and rubbish responsibly, do not throw food to wildlife and avoid touching cave formations. Respect floating communities and ask before photographing residents. The bay is vulnerable to pollution and heavy vessel traffic, so low-impact tours and careful waste practices matter.",
    "carsAndIndustry": "Regional industries and livelihoods around Ha Long Bay include Tourism, ports, fishing, mining-related activity in Quảng Ninh and coastal services. These activities are linked to the area's physical setting and transport connections: Quảng Ninh — Vietnam. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes export manufacturing, electronics, textiles, agriculture, seafood, tourism and services. Rapid urbanisation has brought new jobs and infrastructure, alongside housing, pollution and transport challenges. The Mekong Delta faces salinity and water-management pressures, while mountainous regions have different access to services and markets. Ethnic minority communities maintain distinct languages and cultural practices across the northern highlands and central regions. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Ha Long Bay.",
    "developmentAndEconomy": "The regional economy of Ha Long Bay is shaped by Tourism, ports, fishing, mining-related activity in Quảng Ninh and coastal services. Cruise durations, overnight routes and transfer times vary significantly by operator. Check that the vessel is licensed, ask what safety equipment and weather cancellation arrangements apply, and confirm which islands or caves are included. Avoid booking solely by the lowest price; boat quality and environmental practice affect both safety and the condition of the bay. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes export manufacturing, electronics, textiles, agriculture, seafood, tourism and services. Rapid urbanisation has brought new jobs and infrastructure, alongside housing, pollution and transport challenges. The Mekong Delta faces salinity and water-management pressures, while mountainous regions have different access to services and markets. Ethnic minority communities maintain distinct languages and cultural practices across the northern highlands and central regions. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Ha Long Bay.",
    "peopleAndSociety": "The people and community life of Ha Long Bay reflect Vietnamese-speaking coastal communities shaped by fishing, migration and maritime work. Ha Long Bay’s limestone pillars and islands were shaped by karst processes, where slightly acidic water slowly dissolves soluble rock. The towers rise from a marine landscape of caves, sheltered coves and tidal channels, while fishing communities have long navigated these waters. The bay is part of a wider region that includes Lan Ha Bay and the Cat Ba archipelago, so the scenery belongs to a connected ecological system.\n\nVietnamese is the national language, with many ethnic minority languages used in communities. Food culture varies from northern phở and freshwater fish dishes to central spicy cuisine and southern herbs, fruit and river foods. Ancestor veneration, village festivals, craft traditions and contemporary pop culture coexist. The áo dài is a recognisable national garment, but everyday clothing and customs vary by age, region and setting. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Fishing knowledge, coastal foodways and the cultural memory of floating communities. These practices belong to the wider local cultural landscape of Ha Long Bay, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nVietnamese is the national language, with many ethnic minority languages used in communities. Food culture varies from northern phở and freshwater fish dishes to central spicy cuisine and southern herbs, fruit and river foods. Ancestor veneration, village festivals, craft traditions and contemporary pop culture coexist. The áo dài is a recognisable national garment, but everyday clothing and customs vary by age, region and setting. Choose operators that manage wastewater and rubbish responsibly, do not throw food to wildlife and avoid touching cave formations. Respect floating communities and ask before photographing residents. The bay is vulnerable to pollution and heavy vessel traffic, so low-impact tours and careful waste practices matter. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Ha Long Bay Chả mực (squid cake)",
      "Ha Long Bay regional cuisine market",
      "Quảng Ninh — Vietnam local food"
    ],
    "houseQueries": [
      "Ha Long Bay local traditional architecture",
      "Quảng Ninh — Vietnam historic buildings houses",
      "Ha Long Bay traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Ha Long Bay–Cat Ba Archipelago",
        "url": "https://whc.unesco.org/en/list/672/"
      }
    ]
  },
  "matterhorn": {
    "countryName": "Switzerland",
    "formation": "The Matterhorn is a sharply pyramidal Alpine peak shaped by uplift, glacial erosion and the collision of tectonic plates that built the Alps. Its iconic outline is visible from several valleys, but the mountain is also a serious high-altitude environment with rapidly changing weather, glaciers and objective hazards. Zermatt’s transport system and mountaineering history are part of the destination’s identity.\n\nRegional position: Zermatt, Valais — Switzerland. The Alps dominate the south and centre, while the Jura and Swiss Plateau provide different landscapes and settlement patterns. Mountain railways, glaciers, lakes and hiking trails are major attractions, but altitude, weather and avalanche information matter even in summer. Public transport is excellent, yet remote trails and mountain huts still require realistic time planning and attention to conditions. In Matterhorn, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Switzerland has low-to-moderate seismic activity, mainly in Valais and the Basel region. The strongest recorded historic event was the 1356 Basel earthquake (estimated M6.6). That background should not be mistaken for a precise forecast for Matterhorn; exposure changes with local ground conditions, slope, distance from water and building design.\n\nChoose viewpoints and walks according to fitness, altitude and forecast, not just photographs. Mountain railways and cableways can be affected by wind or maintenance, and trails may be closed by snow or rockfall. Check the local mountain report, carry suitable layers and never attempt a summit route without appropriate training and a qualified guide. For Matterhorn, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Glacial streams, high-altitude lakes and the Matter–Rhône catchments; an inland Alpine peak. The waterscape belongs to Zermatt, Valais — Switzerland, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nChoose viewpoints and walks according to fitness, altitude and forecast, not just photographs. Mountain railways and cableways can be affected by wind or maintenance, and trails may be closed by snow or rockfall. Check the local mountain report, carry suitable layers and never attempt a summit route without appropriate training and a qualified guide. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Matterhorn is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Valais timber houses, stone farm bases, barns, mountain hotels and railway infrastructure. The built landscape around Matterhorn includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Matterhorn is a sharply pyramidal Alpine peak shaped by uplift, glacial erosion and the collision of tectonic plates that built the Alps. Its iconic outline is visible from several valleys, but the mountain is also a serious high-altitude environment with rapidly changing weather, glaciers and objective hazards. Zermatt’s transport system and mountaineering history are part of the destination’s identity. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Matterhorn is best understood through dishes and products actually associated with this destination or its surrounding region: Raclette, Cheese Fondue, Rösti, Valais dried beef. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Matterhorn is a sharply pyramidal Alpine peak shaped by uplift, glacial erosion and the collision of tectonic plates that built the Alps. Its iconic outline is visible from several valleys, but the mountain is also a serious high-altitude environment with rapidly changing weather, glaciers and objective hazards. Zermatt’s transport system and mountaineering history are part of the destination’s identity. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Alpine meadows, larch and pine forests, marmots, ibex, chamois and specialised mountain plants. The main ecological setting is specific to Matterhorn: Zermatt, Valais — Switzerland. The Alps dominate the south and centre, while the Jura and Swiss Plateau provide different landscapes and settlement patterns. Mountain railways, glaciers, lakes and hiking trails are major attractions, but altitude, weather and avalanche information matter even in summer. Public transport is excellent, yet remote trails and mountain huts still require realistic time planning and attention to conditions.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on marked trails, keep away from glacier edges and follow alpine warning signs. Do not approach livestock or wildlife too closely, and take all rubbish back down. Mountain rescue is not a substitute for preparation; choose a route within your ability and respect closures.",
    "carsAndIndustry": "Regional industries and livelihoods around Matterhorn include Mountain tourism, railways, guiding, hotels, restaurants, farming and regional products. These activities are linked to the area's physical setting and transport connections: Zermatt, Valais — Switzerland. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy combines high-value manufacturing, pharmaceuticals, finance, trade, research, tourism and specialised services. The cost of living is high, while public transport and local services are extensive. German, French, Italian and Romansh have national-language status, with language use varying by canton. Cross-border commuting and international migration are important to the labour market. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Matterhorn.",
    "developmentAndEconomy": "The regional economy of Matterhorn is shaped by Mountain tourism, railways, guiding, hotels, restaurants, farming and regional products. Choose viewpoints and walks according to fitness, altitude and forecast, not just photographs. Mountain railways and cableways can be affected by wind or maintenance, and trails may be closed by snow or rockfall. Check the local mountain report, carry suitable layers and never attempt a summit route without appropriate training and a qualified guide. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy combines high-value manufacturing, pharmaceuticals, finance, trade, research, tourism and specialised services. The cost of living is high, while public transport and local services are extensive. German, French, Italian and Romansh have national-language status, with language use varying by canton. Cross-border commuting and international migration are important to the labour market. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Matterhorn.",
    "peopleAndSociety": "The people and community life of Matterhorn reflect German-speaking Valais community with a heritage of alpine farming and mountaineering. The Matterhorn is a sharply pyramidal Alpine peak shaped by uplift, glacial erosion and the collision of tectonic plates that built the Alps. Its iconic outline is visible from several valleys, but the mountain is also a serious high-altitude environment with rapidly changing weather, glaciers and objective hazards. Zermatt’s transport system and mountaineering history are part of the destination’s identity.\n\nSwitzerland is not culturally uniform: Swiss German dialects, French-speaking Romandy, Italian-speaking Ticino and Romansh communities have different media and traditions. Alpine farming, cheese-making, watchmaking, music festivals and local carnival customs contribute to regional identities. Fondue and raclette are well-known, but cuisine varies by canton and is strongly linked to neighbouring countries. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mountain guiding, alpine farming, church feasts and the history of the Matterhorn’s ascent. These practices belong to the wider local cultural landscape of Matterhorn, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSwitzerland is not culturally uniform: Swiss German dialects, French-speaking Romandy, Italian-speaking Ticino and Romansh communities have different media and traditions. Alpine farming, cheese-making, watchmaking, music festivals and local carnival customs contribute to regional identities. Fondue and raclette are well-known, but cuisine varies by canton and is strongly linked to neighbouring countries. Stay on marked trails, keep away from glacier edges and follow alpine warning signs. Do not approach livestock or wildlife too closely, and take all rubbish back down. Mountain rescue is not a substitute for preparation; choose a route within your ability and respect closures. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Matterhorn Raclette",
      "Matterhorn regional cuisine market",
      "Zermatt, Valais — Switzerland local food"
    ],
    "houseQueries": [
      "Matterhorn local traditional architecture",
      "Zermatt, Valais — Switzerland historic buildings houses",
      "Matterhorn traditional streets architecture"
    ]
  },
  "istanbul": {
    "countryName": "Türkiye",
    "formation": "Istanbul’s location on the Bosphorus linked the Black Sea to the Mediterranean and made the city a strategic capital for Byzantine and Ottoman empires. Its neighbourhoods preserve different layers of Greek, Roman, Byzantine, Ottoman and republican life. The city’s identity is not only its monuments: ferries, markets, apartment streets and waterfront villages show how a major metropolis functions across two continents.\n\nRegional position: Marmara — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Istanbul, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Istanbul; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse ferries and rail where practical, and group visits by neighbourhood to reduce time lost in traffic. Historic sites can have queues, security checks and changing schedules; confirm official ticket information for major museums and palaces. Hills and cobblestones make comfortable footwear useful, while crowded transport and markets require ordinary urban awareness. For Istanbul, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Bosporus, Golden Horn, Sea of Marmara and Black Sea coast; ferries and shipping routes. The waterscape belongs to Marmara — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse ferries and rail where practical, and group visits by neighbourhood to reduce time lost in traffic. Historic sites can have queues, security checks and changing schedules; confirm official ticket information for major museums and palaces. Hills and cobblestones make comfortable footwear useful, while crowded transport and markets require ordinary urban awareness. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Istanbul is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Byzantine churches and cisterns, Ottoman mosques and yalı mansions, wooden homes and modern towers. The built landscape around Istanbul includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nIstanbul’s location on the Bosphorus linked the Black Sea to the Mediterranean and made the city a strategic capital for Byzantine and Ottoman empires. Its neighbourhoods preserve different layers of Greek, Roman, Byzantine, Ottoman and republican life. The city’s identity is not only its monuments: ferries, markets, apartment streets and waterfront villages show how a major metropolis functions across two continents. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Istanbul is best understood through dishes and products actually associated with this destination or its surrounding region: Balık ekmek (fish sandwich), Simit, Sultanahmet meatballs, Stuffed mussels. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Istanbul’s location on the Bosphorus linked the Black Sea to the Mediterranean and made the city a strategic capital for Byzantine and Ottoman empires. Its neighbourhoods preserve different layers of Greek, Roman, Byzantine, Ottoman and republican life. The city’s identity is not only its monuments: ferries, markets, apartment streets and waterfront villages show how a major metropolis functions across two continents. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Migratory birds, coastal habitats, forest reserves, wetlands and marine ecosystems. The main ecological setting is specific to Istanbul: Marmara — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Dress respectfully at mosques, follow instructions about prayer areas and ask before photographing worshippers. Do not block narrow streets or ferry access for photos. Support local shops and craftspeople, and remember that historic districts are homes and workplaces, not just heritage backdrops.",
    "carsAndIndustry": "Regional industries and livelihoods around Istanbul include Trade, logistics, finance, tourism, manufacturing, technology, education and creative industries. These activities are linked to the area's physical setting and transport connections: Marmara — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Istanbul.",
    "developmentAndEconomy": "The regional economy of Istanbul is shaped by Trade, logistics, finance, tourism, manufacturing, technology, education and creative industries. Use ferries and rail where practical, and group visits by neighbourhood to reduce time lost in traffic. Historic sites can have queues, security checks and changing schedules; confirm official ticket information for major museums and palaces. Hills and cobblestones make comfortable footwear useful, while crowded transport and markets require ordinary urban awareness. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Istanbul.",
    "peopleAndSociety": "The people and community life of Istanbul reflect Neighbourhood identities across the historic peninsula, Asian shore, Bosporus and outer districts. Istanbul’s location on the Bosphorus linked the Black Sea to the Mediterranean and made the city a strategic capital for Byzantine and Ottoman empires. Its neighbourhoods preserve different layers of Greek, Roman, Byzantine, Ottoman and republican life. The city’s identity is not only its monuments: ferries, markets, apartment streets and waterfront villages show how a major metropolis functions across two continents.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Ramadan evenings, religious festivals, ferry culture, markets, coffeehouses and music venues. These practices belong to the wider local cultural landscape of Istanbul, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Dress respectfully at mosques, follow instructions about prayer areas and ask before photographing worshippers. Do not block narrow streets or ferry access for photos. Support local shops and craftspeople, and remember that historic districts are homes and workplaces, not just heritage backdrops. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Istanbul Balık ekmek (fish sandwich)",
      "Istanbul regional cuisine market",
      "Marmara — Türkiye local food"
    ],
    "houseQueries": [
      "Istanbul local traditional architecture",
      "Marmara — Türkiye historic buildings houses",
      "Istanbul traditional streets architecture"
    ]
  },
  "gaziantep": {
    "countryName": "Türkiye",
    "formation": "Gaziantep’s position between Anatolia and northern Mesopotamia made it a meeting point for caravan trade, agriculture and craft production. The region’s history includes ancient Zeugma on the Euphrates, Roman mosaics, medieval trade networks and Ottoman-era urban life. The historic bazaar, coppersmith workshops and food markets are still working places, while the Zeugma Mosaic Museum helps explain the region’s Roman-era connections.\n\nRegional position: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Gaziantep, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Gaziantep; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe old city is best explored on foot in short sections, with time for the bazaar, museum and food stops. Summer heat can be strong, and some historic buildings or museums may have changing opening arrangements. Check official museum information and current local conditions before visiting, especially when planning excursions beyond the city centre to sites such as Rumkale. For Gaziantep, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Alleben Stream, reservoirs and irrigation links to the Euphrates basin; an inland plateau. The waterscape belongs to Southeastern Anatolia — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe old city is best explored on foot in short sections, with time for the bazaar, museum and food stops. Summer heat can be strong, and some historic buildings or museums may have changing opening arrangements. Check official museum information and current local conditions before visiting, especially when planning excursions beyond the city centre to sites such as Rumkale. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Gaziantep is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Local stone courtyard houses, hans, covered bazaars, mosques and craft workshops. The built landscape around Gaziantep includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nGaziantep’s position between Anatolia and northern Mesopotamia made it a meeting point for caravan trade, agriculture and craft production. The region’s history includes ancient Zeugma on the Euphrates, Roman mosaics, medieval trade networks and Ottoman-era urban life. The historic bazaar, coppersmith workshops and food markets are still working places, while the Zeugma Mosaic Museum helps explain the region’s Roman-era connections. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Gaziantep is best understood through dishes and products actually associated with this destination or its surrounding region: Pistachio Baklava, Beyran soup, Küşleme kebab, Yuvalama. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Gaziantep’s position between Anatolia and northern Mesopotamia made it a meeting point for caravan trade, agriculture and craft production. The region’s history includes ancient Zeugma on the Euphrates, Roman mosaics, medieval trade networks and Ottoman-era urban life. The historic bazaar, coppersmith workshops and food markets are still working places, while the Zeugma Mosaic Museum helps explain the region’s Roman-era connections. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Semi-arid steppe, orchards, pistachio groves, cultivated plains and seasonal bird habitats. The main ecological setting is specific to Gaziantep: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Ask artisans before taking close-up photographs, avoid touching archaeological objects and buy crafts directly from working makers when possible. Gaziantep’s food culture is built on local skill and ingredients, so ask about seasonal preparation rather than treating dishes as generic regional products. Respect residents and businesses in the historic centre.",
    "carsAndIndustry": "Regional industries and livelihoods around Gaziantep include Pistachio agriculture, food processing, textiles, machinery, plastics, metalwork and trade. These activities are linked to the area's physical setting and transport connections: Southeastern Anatolia — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Gaziantep.",
    "developmentAndEconomy": "The regional economy of Gaziantep is shaped by Pistachio agriculture, food processing, textiles, machinery, plastics, metalwork and trade. The old city is best explored on foot in short sections, with time for the bazaar, museum and food stops. Summer heat can be strong, and some historic buildings or museums may have changing opening arrangements. Check official museum information and current local conditions before visiting, especially when planning excursions beyond the city centre to sites such as Rumkale. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Gaziantep.",
    "peopleAndSociety": "The people and community life of Gaziantep reflect A border-region city shaped by trade, migration, local families, students and newer communities. Gaziantep’s position between Anatolia and northern Mesopotamia made it a meeting point for caravan trade, agriculture and craft production. The region’s history includes ancient Zeugma on the Euphrates, Roman mosaics, medieval trade networks and Ottoman-era urban life. The historic bazaar, coppersmith workshops and food markets are still working places, while the Zeugma Mosaic Museum helps explain the region’s Roman-era connections.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Baklava and culinary craft, copperwork, weaving, bazaars and hospitality traditions. These practices belong to the wider local cultural landscape of Gaziantep, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Ask artisans before taking close-up photographs, avoid touching archaeological objects and buy crafts directly from working makers when possible. Gaziantep’s food culture is built on local skill and ingredients, so ask about seasonal preparation rather than treating dishes as generic regional products. Respect residents and businesses in the historic centre. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Gaziantep Pistachio Baklava",
      "Gaziantep regional cuisine market",
      "Southeastern Anatolia — Türkiye local food"
    ],
    "houseQueries": [
      "Gaziantep local traditional architecture",
      "Southeastern Anatolia — Türkiye historic buildings houses",
      "Gaziantep traditional streets architecture"
    ]
  },
  "mardin": {
    "countryName": "Türkiye",
    "formation": "Mardin rises above the Mesopotamian plain, and its stone architecture reflects the region’s position between Anatolia and northern Mesopotamia. Syriac Christian, Kurdish, Arab, Turkish and other communities have contributed to its history. Churches, monasteries, mosques, madrasas and courtyard houses show how religious and civic life developed alongside trade and craft traditions.\n\nRegional position: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Mardin, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Mardin; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe old town is steep and built from narrow streets and stairways; comfortable shoes and realistic walking times matter. Visit major monasteries and historic buildings separately from the bazaar, checking opening arrangements with local custodians. Summer heat can be strong, while the plain may be hazy; plan viewpoints for clear conditions. For Mardin, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Springs, wells, cisterns and the wider Tigris–Euphrates basin; no coast. The waterscape belongs to Southeastern Anatolia — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe old town is steep and built from narrow streets and stairways; comfortable shoes and realistic walking times matter. Visit major monasteries and historic buildings separately from the bazaar, checking opening arrangements with local custodians. Summer heat can be strong, while the plain may be hazy; plan viewpoints for clear conditions. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Mardin is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Honey-coloured limestone houses, carved façades, terraces, courtyards, madrasas and monasteries. The built landscape around Mardin includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nMardin rises above the Mesopotamian plain, and its stone architecture reflects the region’s position between Anatolia and northern Mesopotamia. Syriac Christian, Kurdish, Arab, Turkish and other communities have contributed to its history. Churches, monasteries, mosques, madrasas and courtyard houses show how religious and civic life developed alongside trade and craft traditions. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Mardin is best understood through dishes and products actually associated with this destination or its surrounding region: Kaburga dolması (stuffed ribs), Sembusek, Syriac pastries, Almond candy. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Mardin rises above the Mesopotamian plain, and its stone architecture reflects the region’s position between Anatolia and northern Mesopotamia. Syriac Christian, Kurdish, Arab, Turkish and other communities have contributed to its history. Churches, monasteries, mosques, madrasas and courtyard houses show how religious and civic life developed alongside trade and craft traditions. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Semi-arid steppe, rocky escarpments, orchards, vineyards and cultivated plains. The main ecological setting is specific to Mardin: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Treat churches, monasteries and mosques as active sacred places. Ask permission before photographing people, homes or religious ceremonies, and respect private courtyards. Support local stonework, weaving and food businesses while avoiding intrusive behaviour in residential lanes.",
    "carsAndIndustry": "Regional industries and livelihoods around Mardin include Trade, agriculture, stonework, tourism, education and public services. These activities are linked to the area's physical setting and transport connections: Southeastern Anatolia — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Mardin.",
    "developmentAndEconomy": "The regional economy of Mardin is shaped by Trade, agriculture, stonework, tourism, education and public services. The old town is steep and built from narrow streets and stairways; comfortable shoes and realistic walking times matter. Visit major monasteries and historic buildings separately from the bazaar, checking opening arrangements with local custodians. Summer heat can be strong, while the plain may be hazy; plan viewpoints for clear conditions. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Mardin.",
    "peopleAndSociety": "The people and community life of Mardin reflect Kurdish, Arab, Turkish, Syriac and other communities with varied language and family histories. Mardin rises above the Mesopotamian plain, and its stone architecture reflects the region’s position between Anatolia and northern Mesopotamia. Syriac Christian, Kurdish, Arab, Turkish and other communities have contributed to its history. Churches, monasteries, mosques, madrasas and courtyard houses show how religious and civic life developed alongside trade and craft traditions.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Syriac Christian heritage, Muslim festivals, religious calendars, local music and hospitality. These practices belong to the wider local cultural landscape of Mardin, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Treat churches, monasteries and mosques as active sacred places. Ask permission before photographing people, homes or religious ceremonies, and respect private courtyards. Support local stonework, weaving and food businesses while avoiding intrusive behaviour in residential lanes. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Mardin Kaburga dolması (stuffed ribs)",
      "Mardin regional cuisine market",
      "Southeastern Anatolia — Türkiye local food"
    ],
    "houseQueries": [
      "Mardin local traditional architecture",
      "Southeastern Anatolia — Türkiye historic buildings houses",
      "Mardin traditional streets architecture"
    ]
  },
  "sanliurfa": {
    "countryName": "Türkiye",
    "formation": "Şanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Göbekli Tepe, near the city, contains monumental stone structures dating to the Pre-Pottery Neolithic and has changed how archaeologists discuss the relationship between ritual, gathering and food production. The city itself also reflects Islamic scholarship, Ottoman urban life and contemporary southeastern Anatolian culture.\n\nRegional position: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Şanlıurfa, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Şanlıurfa; exposure changes with local ground conditions, slope, distance from water and building design.\n\nVisit Göbekli Tepe as a protected archaeological site and check official museum and shuttle arrangements before setting out. The area is hot for much of the year, with limited shade around exposed remains. Combine the site with the old city and museum rather than treating it as a quick roadside stop. For Şanlıurfa, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Balıklıgöl pools, springs, wells and Euphrates irrigation canals; inland waters. The waterscape belongs to Southeastern Anatolia — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nVisit Göbekli Tepe as a protected archaeological site and check official museum and shuttle arrangements before setting out. The area is hot for much of the year, with limited shade around exposed remains. Combine the site with the old city and museum rather than treating it as a quick roadside stop. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Şanlıurfa is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Stone courtyard houses, covered bazaars, mosques and much older archaeological stone sites. The built landscape around Şanlıurfa includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nŞanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Göbekli Tepe, near the city, contains monumental stone structures dating to the Pre-Pottery Neolithic and has changed how archaeologists discuss the relationship between ritual, gathering and food production. The city itself also reflects Islamic scholarship, Ottoman urban life and contemporary southeastern Anatolian culture. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Şanlıurfa is best understood through dishes and products actually associated with this destination or its surrounding region: Urfa Kebab, Çiğ köfte, Şıllık dessert, Mırra bitter coffee. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Şanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Göbekli Tepe, near the city, contains monumental stone structures dating to the Pre-Pottery Neolithic and has changed how archaeologists discuss the relationship between ritual, gathering and food production. The city itself also reflects Islamic scholarship, Ottoman urban life and contemporary southeastern Anatolian culture. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Steppe, rocky hills, wetlands, irrigated farmland and migratory bird habitats. The main ecological setting is specific to Şanlıurfa: Southeastern Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not touch pillars, climb on stones or leave the marked visitor path. Respect prayer spaces and ask before photographing residents, especially in traditional neighbourhoods. Support local craftspeople and food businesses, and learn the difference between archaeological interpretation and popular myths about the site.",
    "carsAndIndustry": "Regional industries and livelihoods around Şanlıurfa include Cotton and cereal farming, livestock, food processing, textiles, tourism and trade. These activities are linked to the area's physical setting and transport connections: Southeastern Anatolia — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Şanlıurfa.",
    "developmentAndEconomy": "The regional economy of Şanlıurfa is shaped by Cotton and cereal farming, livestock, food processing, textiles, tourism and trade. Visit Göbekli Tepe as a protected archaeological site and check official museum and shuttle arrangements before setting out. The area is hot for much of the year, with limited shade around exposed remains. Combine the site with the old city and museum rather than treating it as a quick roadside stop. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Şanlıurfa.",
    "peopleAndSociety": "The people and community life of Şanlıurfa reflect Turkish, Kurdish and Arab communities, religious networks, markets and migration histories. Şanlıurfa lies in northern Mesopotamia, a region where early farming, settlement and ritual life developed over millennia. Göbekli Tepe, near the city, contains monumental stone structures dating to the Pre-Pottery Neolithic and has changed how archaeologists discuss the relationship between ritual, gathering and food production. The city itself also reflects Islamic scholarship, Ottoman urban life and contemporary southeastern Anatolian culture.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Sıra gecesi gatherings, regional storytelling, religious observances and food traditions. These practices belong to the wider local cultural landscape of Şanlıurfa, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Do not touch pillars, climb on stones or leave the marked visitor path. Respect prayer spaces and ask before photographing residents, especially in traditional neighbourhoods. Support local craftspeople and food businesses, and learn the difference between archaeological interpretation and popular myths about the site. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Şanlıurfa Urfa Kebab",
      "Şanlıurfa regional cuisine market",
      "Southeastern Anatolia — Türkiye local food"
    ],
    "houseQueries": [
      "Şanlıurfa local traditional architecture",
      "Southeastern Anatolia — Türkiye historic buildings houses",
      "Şanlıurfa traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Göbekli Tepe",
        "url": "https://whc.unesco.org/en/list/1572/"
      }
    ]
  },
  "trabzon": {
    "countryName": "Türkiye",
    "formation": "Trabzon sits on the southern Black Sea coast, where steep mountains descend towards a narrow coastal plain. The city was an important port on routes linking the Caucasus, Anatolia and the Black Sea, and its history includes Byzantine Trebizond, Ottoman administration and regional trade. The surrounding highlands, tea and hazelnut agriculture, monasteries and yayla settlements show the province’s wider cultural landscape.\n\nRegional position: Black Sea — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Trabzon, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Trabzon; exposure changes with local ground conditions, slope, distance from water and building design.\n\nCoastal city visits and highland excursions require different weather planning. Mountain roads can be narrow, foggy or wet, and travel times increase in the summer highlands. Check access rules for monasteries and protected areas, and do not assume a short distance on the map means a quick drive. For Trabzon, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Black Sea coast, mountain streams, upland lakes and steep Pontic valleys. The waterscape belongs to Black Sea — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nCoastal city visits and highland excursions require different weather planning. Mountain roads can be narrow, foggy or wet, and travel times increase in the summer highlands. Check access rules for monasteries and protected areas, and do not assume a short distance on the map means a quick drive. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Trabzon is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Byzantine and Ottoman stone structures, churches, mosques, timber homes and highland dwellings. The built landscape around Trabzon includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nTrabzon sits on the southern Black Sea coast, where steep mountains descend towards a narrow coastal plain. The city was an important port on routes linking the Caucasus, Anatolia and the Black Sea, and its history includes Byzantine Trebizond, Ottoman administration and regional trade. The surrounding highlands, tea and hazelnut agriculture, monasteries and yayla settlements show the province’s wider cultural landscape. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Trabzon is best understood through dishes and products actually associated with this destination or its surrounding region: Kuymak (melted cheese & cornmeal), Akçaabat meatballs, Hamsi (anchovy) dishes, Karadeniz pide. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Trabzon sits on the southern Black Sea coast, where steep mountains descend towards a narrow coastal plain. The city was an important port on routes linking the Caucasus, Anatolia and the Black Sea, and its history includes Byzantine Trebizond, Ottoman administration and regional trade. The surrounding highlands, tea and hazelnut agriculture, monasteries and yayla settlements show the province’s wider cultural landscape. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Humid forests, ferns, conifers, alpine meadows and wildlife of the eastern Black Sea mountains. The main ecological setting is specific to Trabzon: Black Sea — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect local hospitality and ask before photographing people or private property. Stay on marked trails in highland pastures, keep streams clean and avoid disturbing grazing animals. The region’s landscape and food systems depend on rainfall and agriculture, so support local producers where practical.",
    "carsAndIndustry": "Regional industries and livelihoods around Trabzon include Tea and hazelnut farming, fishing, port activity, construction, trade and highland tourism. These activities are linked to the area's physical setting and transport connections: Black Sea — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Trabzon.",
    "developmentAndEconomy": "The regional economy of Trabzon is shaped by Tea and hazelnut farming, fishing, port activity, construction, trade and highland tourism. Coastal city visits and highland excursions require different weather planning. Mountain roads can be narrow, foggy or wet, and travel times increase in the summer highlands. Check access rules for monasteries and protected areas, and do not assume a short distance on the map means a quick drive. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Trabzon.",
    "peopleAndSociety": "The people and community life of Trabzon reflect Black Sea regional identity, local speech, music, food and highland community networks. Trabzon sits on the southern Black Sea coast, where steep mountains descend towards a narrow coastal plain. The city was an important port on routes linking the Caucasus, Anatolia and the Black Sea, and its history includes Byzantine Trebizond, Ottoman administration and regional trade. The surrounding highlands, tea and hazelnut agriculture, monasteries and yayla settlements show the province’s wider cultural landscape.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Horon dance, kemençe music, yayla gatherings and seasonal food traditions. These practices belong to the wider local cultural landscape of Trabzon, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Respect local hospitality and ask before photographing people or private property. Stay on marked trails in highland pastures, keep streams clean and avoid disturbing grazing animals. The region’s landscape and food systems depend on rainfall and agriculture, so support local producers where practical. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Trabzon Kuymak (melted cheese & cornmeal)",
      "Trabzon regional cuisine market",
      "Black Sea — Türkiye local food"
    ],
    "houseQueries": [
      "Trabzon local traditional architecture",
      "Black Sea — Türkiye historic buildings houses",
      "Trabzon traditional streets architecture"
    ]
  },
  "izmir": {
    "countryName": "Türkiye",
    "formation": "İzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Ancient Smyrna, the Roman-era city of Ephesus nearby and later Ottoman port life reveal different chapters of the region. The modern city is also shaped by industry, universities, coastal recreation and its role as a gateway to the Aegean hinterland.\n\nRegional position: Aegean Coast — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In İzmir, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for İzmir; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the waterfront and central districts as a base, then plan separate trips to archaeological sites and nearby coastal towns. Summer heat and strong sun can make exposed ruins tiring, and the wider province is larger than a short city break suggests. Confirm museum hours, intercity transport and ferry schedules before setting out. For İzmir, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "İzmir Gulf, Aegean harbours, ferries, promenades, wetlands and nearby coastal towns. The waterscape belongs to Aegean Coast — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the waterfront and central districts as a base, then plan separate trips to archaeological sites and nearby coastal towns. Summer heat and strong sun can make exposed ruins tiring, and the wider province is larger than a short city break suggests. Confirm museum hours, intercity transport and ferry schedules before setting out. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where İzmir is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Ottoman bazaars, Levantine mansions, historic port buildings, stone houses and modern civic architecture. The built landscape around İzmir includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nİzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Ancient Smyrna, the Roman-era city of Ephesus nearby and later Ottoman port life reveal different chapters of the region. The modern city is also shaped by industry, universities, coastal recreation and its role as a gateway to the Aegean hinterland. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of İzmir is best understood through dishes and products actually associated with this destination or its surrounding region: Boyoz & Kumru, İzmir köfte, Aegean olive-oil dishes, Sakızlı muhallebi. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. İzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Ancient Smyrna, the Roman-era city of Ephesus nearby and later Ottoman port life reveal different chapters of the region. The modern city is also shaped by industry, universities, coastal recreation and its role as a gateway to the Aegean hinterland. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Maquis, pine forest, Gediz Delta wetlands, olive groves and migratory bird habitats. The main ecological setting is specific to İzmir: Aegean Coast — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect archaeological barriers and do not remove fragments from ruins or beaches. In markets and waterfront districts, ask before photographing vendors or residents. Coastal ecosystems and historic neighbourhoods face pressure from development, so choose responsible boat tours and avoid littering.",
    "carsAndIndustry": "Regional industries and livelihoods around İzmir include Port logistics, manufacturing, food processing, textiles, petrochemicals, agriculture and tourism. These activities are linked to the area's physical setting and transport connections: Aegean Coast — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of İzmir.",
    "developmentAndEconomy": "The regional economy of İzmir is shaped by Port logistics, manufacturing, food processing, textiles, petrochemicals, agriculture and tourism. Use the waterfront and central districts as a base, then plan separate trips to archaeological sites and nearby coastal towns. Summer heat and strong sun can make exposed ruins tiring, and the wider province is larger than a short city break suggests. Confirm museum hours, intercity transport and ferry schedules before setting out. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around İzmir.",
    "peopleAndSociety": "The people and community life of İzmir reflect University life, port history, migration and neighbourhood communities across the gulf. İzmir sits on the Aegean coast around a deep natural bay and has long been connected to trade across the eastern Mediterranean. Ancient Smyrna, the Roman-era city of Ephesus nearby and later Ottoman port life reveal different chapters of the region. The modern city is also shaped by industry, universities, coastal recreation and its role as a gateway to the Aegean hinterland.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "İzmir Fair, harvest events, Aegean music, olive-oil cuisine and neighbourhood markets. These practices belong to the wider local cultural landscape of İzmir, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Respect archaeological barriers and do not remove fragments from ruins or beaches. In markets and waterfront districts, ask before photographing vendors or residents. Coastal ecosystems and historic neighbourhoods face pressure from development, so choose responsible boat tours and avoid littering. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "İzmir Boyoz & Kumru",
      "İzmir regional cuisine market",
      "Aegean Coast — Türkiye local food"
    ],
    "houseQueries": [
      "İzmir local traditional architecture",
      "Aegean Coast — Türkiye historic buildings houses",
      "İzmir traditional streets architecture"
    ]
  },
  "antalya": {
    "countryName": "Türkiye",
    "formation": "Antalya sits where the Taurus Mountains meet the Mediterranean, and its history reflects the wider Pamphylian, Greek, Roman, Byzantine, Seljuk and Ottoman worlds. The old harbour and Kaleiçi preserve a compact historic core, while the surrounding province contains ancient cities, mountain routes, beaches and agricultural districts. The region’s tourism image can obscure its working port, farms and year-round urban life.\n\nRegional position: Mediterranean Coast — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Antalya, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Antalya; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the old town and harbour as one walkable section, then plan separate time for archaeological sites or beaches farther along the coast. Summer heat is intense, especially at exposed ruins; carry water, use shade and avoid assuming that sites are close together because they share the Antalya label. For day trips, confirm transport and opening arrangements with the site authority before leaving the city. For Antalya, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Mediterranean beaches, cliffs, coves, river mouths, Taurus springs and canyon streams. The waterscape belongs to Mediterranean Coast — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the old town and harbour as one walkable section, then plan separate time for archaeological sites or beaches farther along the coast. Summer heat is intense, especially at exposed ruins; carry water, use shade and avoid assuming that sites are close together because they share the Antalya label. For day trips, confirm transport and opening arrangements with the site authority before leaving the city. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Antalya is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Kaleiçi Ottoman houses, Roman harbour remains, Seljuk structures and rural stone homes. The built landscape around Antalya includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nAntalya sits where the Taurus Mountains meet the Mediterranean, and its history reflects the wider Pamphylian, Greek, Roman, Byzantine, Seljuk and Ottoman worlds. The old harbour and Kaleiçi preserve a compact historic core, while the surrounding province contains ancient cities, mountain routes, beaches and agricultural districts. The region’s tourism image can obscure its working port, farms and year-round urban life. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Antalya is best understood through dishes and products actually associated with this destination or its surrounding region: Antalya Piyaz (with tahini), Şiş köfte, Burnt goat-milk ice cream, Fresh citrus. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Antalya sits where the Taurus Mountains meet the Mediterranean, and its history reflects the wider Pamphylian, Greek, Roman, Byzantine, Seljuk and Ottoman worlds. The old harbour and Kaleiçi preserve a compact historic core, while the surrounding province contains ancient cities, mountain routes, beaches and agricultural districts. The region’s tourism image can obscure its working port, farms and year-round urban life. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Pine forests, maquis, wetlands, dunes, mountain habitats, birds and nesting sea turtles. The main ecological setting is specific to Antalya: Mediterranean Coast — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Choose licensed operators for boat and outdoor activities, respect protected archaeological remains and avoid removing stones or shells. Beaches and historic neighbourhoods are shared spaces for residents and visitors. In rural villages, ask before photographing people or entering agricultural land, and dispose of waste responsibly.",
    "carsAndIndustry": "Regional industries and livelihoods around Antalya include Tourism, greenhouse farming, citrus, vegetables, port services, construction and trade. These activities are linked to the area's physical setting and transport connections: Mediterranean Coast — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Antalya.",
    "developmentAndEconomy": "The regional economy of Antalya is shaped by Tourism, greenhouse farming, citrus, vegetables, port services, construction and trade. Use the old town and harbour as one walkable section, then plan separate time for archaeological sites or beaches farther along the coast. Summer heat is intense, especially at exposed ruins; carry water, use shade and avoid assuming that sites are close together because they share the Antalya label. For day trips, confirm transport and opening arrangements with the site authority before leaving the city. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Antalya.",
    "peopleAndSociety": "The people and community life of Antalya reflect Urban Antalya, coastal towns, mountain villages, seasonal workers and international residents. Antalya sits where the Taurus Mountains meet the Mediterranean, and its history reflects the wider Pamphylian, Greek, Roman, Byzantine, Seljuk and Ottoman worlds. The old harbour and Kaleiçi preserve a compact historic core, while the surrounding province contains ancient cities, mountain routes, beaches and agricultural districts. The region’s tourism image can obscure its working port, farms and year-round urban life.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Yörük heritage, folk music, oil-wrestling events and regional food traditions. These practices belong to the wider local cultural landscape of Antalya, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Choose licensed operators for boat and outdoor activities, respect protected archaeological remains and avoid removing stones or shells. Beaches and historic neighbourhoods are shared spaces for residents and visitors. In rural villages, ask before photographing people or entering agricultural land, and dispose of waste responsibly. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Antalya Antalya Piyaz (with tahini)",
      "Antalya regional cuisine market",
      "Mediterranean Coast — Türkiye local food"
    ],
    "houseQueries": [
      "Antalya local traditional architecture",
      "Mediterranean Coast — Türkiye historic buildings houses",
      "Antalya traditional streets architecture"
    ]
  },
  "konya": {
    "countryName": "Türkiye",
    "formation": "Konya lies on the Central Anatolian plateau and was an important Seljuk capital in the thirteenth century. Its architecture and urban memory connect caravan trade, Islamic scholarship, Sufi traditions and the wider history of Anatolian settlement. The Mevlana Museum is associated with Jalal al-Din Rumi and the Mevlevi tradition, but the city is also a modern provincial centre with universities, industry and farming around it.\n\nRegional position: Central Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation. In Konya, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Türkiye sits at the junction of the North Anatolian, East Anatolian, and Aegean fault systems, making it one of the world's most seismically active countries. Major destructive earthquakes include Erzincan (1939, M7.8), İzmit/Marmara (1999, M7.6), Van (2011, M7.2), and Kahramanmaraş–Hatay (February 2023, M7.8 & M7.5). That background should not be mistaken for a precise forecast for Konya; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe historic centre can be explored on foot, while archaeological sites and modern attractions may require separate transport. Summer days are hot and dry, and winter conditions on the plateau can be cold. Check museum schedules and any ceremonial or religious event arrangements; visitors should distinguish museum access from participation in devotional practices. For Konya, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Closed Konya Basin wetlands, groundwater, irrigation channels and nearby salt lakes. The waterscape belongs to Central Anatolia — Türkiye, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe historic centre can be explored on foot, while archaeological sites and modern attractions may require separate transport. Summer days are hot and dry, and winter conditions on the plateau can be cold. Check museum schedules and any ceremonial or religious event arrangements; visitors should distinguish museum access from participation in devotional practices. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Konya is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Seljuk stone portals, tiled madrasas, mosques, courtyard houses and the Mevlana complex. The built landscape around Konya includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nKonya lies on the Central Anatolian plateau and was an important Seljuk capital in the thirteenth century. Its architecture and urban memory connect caravan trade, Islamic scholarship, Sufi traditions and the wider history of Anatolian settlement. The Mevlana Museum is associated with Jalal al-Din Rumi and the Mevlevi tradition, but the city is also a modern provincial centre with universities, industry and farming around it. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Konya is best understood through dishes and products actually associated with this destination or its surrounding region: Etli ekmek, Fırın kebabı, Bamya soup, Mevlana candy. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Konya lies on the Central Anatolian plateau and was an important Seljuk capital in the thirteenth century. Its architecture and urban memory connect caravan trade, Islamic scholarship, Sufi traditions and the wider history of Anatolian settlement. The Mevlana Museum is associated with Jalal al-Din Rumi and the Mevlevi tradition, but the city is also a modern provincial centre with universities, industry and farming around it. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Steppe grasslands, salt-lake habitats, flamingos and migratory birds in wetland seasons. The main ecological setting is specific to Konya: Central Anatolia — Türkiye. Türkiye spans the Aegean and Mediterranean coasts, the Black Sea mountains, the central plateau, eastern highlands and river basins connected to Mesopotamia. Active fault systems create significant earthquake risk, so building safety and preparedness are important subjects. Climate varies from humid Black Sea conditions to dry continental interiors and hot Mediterranean summers. Ancient sites, national parks and rural communities require different forms of responsible visitation.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Dress modestly at religious sites and keep voices low in spaces used for prayer or remembrance. Ask before photographing ceremonies and do not treat spiritual practices as staged entertainment. Respect local residents and the rules of museums and tombs.",
    "carsAndIndustry": "Regional industries and livelihoods around Konya include Agriculture, food processing, machinery, automotive supply, furniture and logistics. These activities are linked to the area's physical setting and transport connections: Central Anatolia — Türkiye. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Konya.",
    "developmentAndEconomy": "The regional economy of Konya is shaped by Agriculture, food processing, machinery, automotive supply, furniture and logistics. The historic centre can be explored on foot, while archaeological sites and modern attractions may require separate transport. Summer days are hot and dry, and winter conditions on the plateau can be cold. Check museum schedules and any ceremonial or religious event arrangements; visitors should distinguish museum access from participation in devotional practices. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and textile industries, agriculture, construction, logistics, tourism, energy and services. The country has major regional differences in income, climate, employment and migration patterns. Inflation, currency conditions, earthquake resilience, housing and water management are important public issues. Türkiye also hosts large refugee communities, especially Syrians; exact population figures should be sourced to a dated official estimate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Konya.",
    "peopleAndSociety": "The people and community life of Konya reflect Seljuk heritage, Mevlevi history, universities, manufacturing and farming communities. Konya lies on the Central Anatolian plateau and was an important Seljuk capital in the thirteenth century. Its architecture and urban memory connect caravan trade, Islamic scholarship, Sufi traditions and the wider history of Anatolian settlement. The Mevlana Museum is associated with Jalal al-Din Rumi and the Mevlevi tradition, but the city is also a modern provincial centre with universities, industry and farming around it.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Şeb-i Arus commemoration, Mevlevi music, Sema and regional agricultural traditions. These practices belong to the wider local cultural landscape of Konya, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nTurkish is the official language, while Kurdish, Arabic, Zazaki, Circassian, Armenian, Greek and other languages are part of the country’s social fabric. Cuisine varies from Black Sea anchovy and corn dishes to southeastern kebabs and pistachio sweets, Aegean olive-oil cooking and Central Anatolian grains. Music, craft, coffeehouse culture, tea and hospitality differ regionally. The Bosphorus is a geographic crossing, but Istanbul’s identity is shaped by many communities and eras. Dress modestly at religious sites and keep voices low in spaces used for prayer or remembrance. Ask before photographing ceremonies and do not treat spiritual practices as staged entertainment. Respect local residents and the rules of museums and tombs. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Konya Etli ekmek",
      "Konya regional cuisine market",
      "Central Anatolia — Türkiye local food"
    ],
    "houseQueries": [
      "Konya local traditional architecture",
      "Central Anatolia — Türkiye historic buildings houses",
      "Konya traditional streets architecture"
    ]
  },
  "singapur": {
    "countryName": "Singapore",
    "formation": "Singapore’s compact geography hides several layers of history: a maritime settlement, British trading port, wartime occupation, merger with Malaysia and independent city-state. Historic districts such as Chinatown, Little India and Kampong Glam reflect different migrant histories and religious institutions. The contemporary skyline is closely linked to port logistics, public housing, transport planning and the careful use of limited land.\n\nRegional position: Southeast Asia. Singapore is a low-lying tropical island with dense urban development, reservoirs, parks, mangroves and coastal habitats. Heat, humidity and intense rain are normal planning factors. Green corridors and nature reserves protect biodiversity within the city, while coastal reclamation and sea-level rise create long-term challenges. Public transport is extensive, and walking routes often connect shaded parks with neighbourhood centres. In Singapore, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Singapore has virtually zero local earthquakes, though tremors from major quakes in neighboring Sumatra (Indonesia) are occasionally felt in tall buildings. That background should not be mistaken for a precise forecast for Singapore; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the MRT and sheltered pedestrian links to move between districts, and plan outdoor walks around heat and heavy rain. Hawker centres are excellent places to explore local food, but opening days and peak hours vary. Check attraction reservations and local rules on transport, public spaces and nature reserves. For Singapore, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Singapore and Johor straits, reservoirs, canals, Marina Barrage and reclaimed waterfronts. The waterscape belongs to Southeast Asia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the MRT and sheltered pedestrian links to move between districts, and plan outdoor walks around heat and heavy rain. Hawker centres are excellent places to explore local food, but opening days and peak hours vary. Check attraction reservations and local rules on transport, public spaces and nature reserves. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Singapore is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Historic shophouses, public housing, high-rise offices and conserved multicultural districts. The built landscape around Singapore includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nSingapore’s compact geography hides several layers of history: a maritime settlement, British trading port, wartime occupation, merger with Malaysia and independent city-state. Historic districts such as Chinatown, Little India and Kampong Glam reflect different migrant histories and religious institutions. The contemporary skyline is closely linked to port logistics, public housing, transport planning and the careful use of limited land. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Singapore is best understood through dishes and products actually associated with this destination or its surrounding region: Hainanese Chicken Rice, Laksa, Chili Crab, Kaya Toast. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Singapore’s compact geography hides several layers of history: a maritime settlement, British trading port, wartime occupation, merger with Malaysia and independent city-state. Historic districts such as Chinatown, Little India and Kampong Glam reflect different migrant histories and religious institutions. The contemporary skyline is closely linked to port logistics, public housing, transport planning and the careful use of limited land. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Mangroves, mudflats, nature reserves, otters, monitor lizards, birds and butterflies. The main ecological setting is specific to Singapore: Southeast Asia. Singapore is a low-lying tropical island with dense urban development, reservoirs, parks, mangroves and coastal habitats. Heat, humidity and intense rain are normal planning factors. Green corridors and nature reserves protect biodiversity within the city, while coastal reclamation and sea-level rise create long-term challenges. Public transport is extensive, and walking routes often connect shaded parks with neighbourhood centres.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Follow public-space and waste-disposal rules, be considerate in religious sites and ask before photographing worshippers. Do not feed wildlife in parks or reservoirs. Respect neighbourhoods as residential places and choose food stalls and cultural venues that keep local heritage visible.",
    "carsAndIndustry": "Regional industries and livelihoods around Singapore include Finance, port logistics, aviation, advanced manufacturing, biotechnology, technology and education. These activities are linked to the area's physical setting and transport connections: Southeast Asia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy is built around port logistics, finance, advanced manufacturing, biotechnology, technology, aviation, education and tourism. Land and water are scarce, so planning, public housing and transport are prominent policy areas. Singapore has a highly diverse resident population and a substantial non-resident workforce. Labour policy, living costs and the balance between growth and social cohesion are important public debates. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Singapore.",
    "developmentAndEconomy": "The regional economy of Singapore is shaped by Finance, port logistics, aviation, advanced manufacturing, biotechnology, technology and education. Use the MRT and sheltered pedestrian links to move between districts, and plan outdoor walks around heat and heavy rain. Hawker centres are excellent places to explore local food, but opening days and peak hours vary. Check attraction reservations and local rules on transport, public spaces and nature reserves. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy is built around port logistics, finance, advanced manufacturing, biotechnology, technology, aviation, education and tourism. Land and water are scarce, so planning, public housing and transport are prominent policy areas. Singapore has a highly diverse resident population and a substantial non-resident workforce. Labour policy, living costs and the balance between growth and social cohesion are important public debates. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Singapore.",
    "peopleAndSociety": "The people and community life of Singapore reflect English, Mandarin, Malay and Tamil in a multilingual society shaped by Chinese, Malay, Indian and migrant communities. Singapore’s compact geography hides several layers of history: a maritime settlement, British trading port, wartime occupation, merger with Malaysia and independent city-state. Historic districts such as Chinatown, Little India and Kampong Glam reflect different migrant histories and religious institutions. The contemporary skyline is closely linked to port logistics, public housing, transport planning and the careful use of limited land.\n\nEnglish, Mandarin, Malay and Tamil are official languages, and Singlish is common in informal conversation. Chinese, Malay, Indian and Eurasian communities have distinct foodways, festivals and religious institutions. Hawker centres are important public food spaces, with dishes such as laksa, chicken rice, roti prata and satay reflecting regional exchange. Cultural diversity is lived in neighbourhoods, not only presented through tourist attractions. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Chinese New Year, Hari Raya, Deepavali, Vesak and hawker-centre food traditions. These practices belong to the wider local cultural landscape of Singapore, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nEnglish, Mandarin, Malay and Tamil are official languages, and Singlish is common in informal conversation. Chinese, Malay, Indian and Eurasian communities have distinct foodways, festivals and religious institutions. Hawker centres are important public food spaces, with dishes such as laksa, chicken rice, roti prata and satay reflecting regional exchange. Cultural diversity is lived in neighbourhoods, not only presented through tourist attractions. Follow public-space and waste-disposal rules, be considerate in religious sites and ask before photographing worshippers. Do not feed wildlife in parks or reservoirs. Respect neighbourhoods as residential places and choose food stalls and cultural venues that keep local heritage visible. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Singapore Hainanese Chicken Rice",
      "Singapore regional cuisine market",
      "Southeast Asia local food"
    ],
    "houseQueries": [
      "Singapore local traditional architecture",
      "Southeast Asia historic buildings houses",
      "Singapore traditional streets architecture"
    ]
  },
  "marakes": {
    "countryName": "Morocco",
    "formation": "Marrakech developed around a strategic position between the Atlas Mountains, the Sahara routes and the Atlantic-facing plains. Its medina, gardens, palaces and markets reflect successive dynasties and centuries of trans-Saharan trade. The city’s red-earth walls and riads are part of a carefully adapted urban environment where courtyards, shaded passages and water features moderate heat.\n\nRegional position: Marrakech-Safi — Morocco. The country spans Atlantic and Mediterranean coasts, the Rif and Atlas Mountains, fertile plains and the edge of the Sahara. Mountain villages, imperial cities and oasis settlements have distinct climates and building traditions. The High Atlas can experience snow while coastal cities remain mild. Travel routes should account for mountain road conditions, summer heat, water scarcity and the distance between northern and southern regions. In Marrakech, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Northern and central Morocco face moderate-to-high seismic risk along the Atlas–Rif boundary. Major quakes include Agadir (1960, M5.8), Al Hoceima (2004, M6.4), and Al Haouz/High Atlas (September 2023, M6.8). That background should not be mistaken for a precise forecast for Marrakech; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe medina is easiest to explore with a clear first route and a map saved offline, because lanes can be confusing. Plan visits to palaces, gardens and museums around heat and prayer times, and confirm official opening details. Use licensed guides for deeper historical interpretation, agree prices before services and avoid unsolicited offers that create pressure. For Marrakech, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Tensift river system, historic khettara galleries, wells and irrigated gardens; inland oasis water. The waterscape belongs to Marrakech-Safi — Morocco, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe medina is easiest to explore with a clear first route and a map saved offline, because lanes can be confusing. Plan visits to palaces, gardens and museums around heat and prayer times, and confirm official opening details. Use licensed guides for deeper historical interpretation, agree prices before services and avoid unsolicited offers that create pressure. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Marrakech is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Medina riads, courtyard houses, zellij tilework, carved plaster, city walls and palaces. The built landscape around Marrakech includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nMarrakech developed around a strategic position between the Atlas Mountains, the Sahara routes and the Atlantic-facing plains. Its medina, gardens, palaces and markets reflect successive dynasties and centuries of trans-Saharan trade. The city’s red-earth walls and riads are part of a carefully adapted urban environment where courtyards, shaded passages and water features moderate heat. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Marrakech is best understood through dishes and products actually associated with this destination or its surrounding region: Tagine, Couscous, Harira soup, Moroccan mint tea. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Marrakech developed around a strategic position between the Atlas Mountains, the Sahara routes and the Atlantic-facing plains. Its medina, gardens, palaces and markets reflect successive dynasties and centuries of trans-Saharan trade. The city’s red-earth walls and riads are part of a carefully adapted urban environment where courtyards, shaded passages and water features moderate heat. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Palm groves, dry scrub, Atlas foothills and garden habitats with birds and reptiles. The main ecological setting is specific to Marrakech: Marrakech-Safi — Morocco. The country spans Atlantic and Mediterranean coasts, the Rif and Atlas Mountains, fertile plains and the edge of the Sahara. Mountain villages, imperial cities and oasis settlements have distinct climates and building traditions. The High Atlas can experience snow while coastal cities remain mild. Travel routes should account for mountain road conditions, summer heat, water scarcity and the distance between northern and southern regions.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Ask before photographing artisans, performers or residents, and do not enter private courtyards without invitation. Bargaining is common in some markets, but keep it friendly and fair. Respect mosque access restrictions, support local workshops and avoid buying products made from protected wildlife.",
    "carsAndIndustry": "Regional industries and livelihoods around Marrakech include Tourism, crafts, textiles, souks, agriculture, construction and food services. These activities are linked to the area's physical setting and transport connections: Marrakech-Safi — Morocco. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy combines agriculture, phosphates, manufacturing, automotive supply chains, tourism, services and remittances. Water stress, employment opportunities for young people, rural development and regional inequality shape policy debates. Casablanca is the largest commercial hub, Rabat is the political capital, and northern, Atlantic, mountain and Saharan regions have different economic conditions. Seasonal rainfall and drought affect agriculture and household water use. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Marrakech.",
    "developmentAndEconomy": "The regional economy of Marrakech is shaped by Tourism, crafts, textiles, souks, agriculture, construction and food services. The medina is easiest to explore with a clear first route and a map saved offline, because lanes can be confusing. Plan visits to palaces, gardens and museums around heat and prayer times, and confirm official opening details. Use licensed guides for deeper historical interpretation, agree prices before services and avoid unsolicited offers that create pressure. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy combines agriculture, phosphates, manufacturing, automotive supply chains, tourism, services and remittances. Water stress, employment opportunities for young people, rural development and regional inequality shape policy debates. Casablanca is the largest commercial hub, Rabat is the political capital, and northern, Atlantic, mountain and Saharan regions have different economic conditions. Seasonal rainfall and drought affect agriculture and household water use. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Marrakech.",
    "peopleAndSociety": "The people and community life of Marrakech reflect Arabic- and Amazigh-speaking communities, medina neighbourhoods, market networks and rural links. Marrakech developed around a strategic position between the Atlas Mountains, the Sahara routes and the Atlantic-facing plains. Its medina, gardens, palaces and markets reflect successive dynasties and centuries of trans-Saharan trade. The city’s red-earth walls and riads are part of a carefully adapted urban environment where courtyards, shaded passages and water features moderate heat.\n\nArabic and Amazigh are official languages; Darija is widely spoken in daily conversation, while French remains common in business and administration. Moroccan food traditions vary by city and region, with couscous, tagines, breads, preserved lemons and mint tea appearing in different forms. Gnawa music, Amazigh weaving, zellige tilework, leatherwork and calligraphy connect craft to local histories. In markets, bargaining may be customary, but respectful conversation matters. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Moussems, Gnawa music, Ramadan, Eid, craft traditions and Jemaa el-Fna public culture. These practices belong to the wider local cultural landscape of Marrakech, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nArabic and Amazigh are official languages; Darija is widely spoken in daily conversation, while French remains common in business and administration. Moroccan food traditions vary by city and region, with couscous, tagines, breads, preserved lemons and mint tea appearing in different forms. Gnawa music, Amazigh weaving, zellige tilework, leatherwork and calligraphy connect craft to local histories. In markets, bargaining may be customary, but respectful conversation matters. Ask before photographing artisans, performers or residents, and do not enter private courtyards without invitation. Bargaining is common in some markets, but keep it friendly and fair. Respect mosque access restrictions, support local workshops and avoid buying products made from protected wildlife. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Marrakech Tagine",
      "Marrakech regional cuisine market",
      "Marrakech-Safi — Morocco local food"
    ],
    "houseQueries": [
      "Marrakech local traditional architecture",
      "Marrakech-Safi — Morocco historic buildings houses",
      "Marrakech traditional streets architecture"
    ]
  },
  "reykjavik": {
    "countryName": "Iceland",
    "formation": "Reykjavík grew from a small settlement in a volcanic North Atlantic landscape into Iceland’s political and cultural centre. Its harbour, geothermal heating system, modern architecture and creative industries reflect a city shaped by fishing, renewable energy and literature. The capital is a useful base, but it is not a substitute for Iceland’s diverse rural regions and highland environments.\n\nRegional position: Capital Region — Iceland. Iceland lies on the Mid-Atlantic Ridge and combines glaciers, volcanoes, lava fields, geothermal areas, waterfalls and black-sand coasts. Weather can change quickly, roads may close, and river crossings or highland routes require specific preparation. Visitors should follow road authority and weather alerts, keep to marked paths around fragile moss and geothermal features, and never assume a short drive is a simple one. In Reykjavík, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Iceland experiences thousands of small tremors annually due to active rifting and volcanism. Notable recent events include the 2000 South Iceland quakes (M6.5), 2008 Ölfus (M6.3), and 2023–2024 Reykjanes Peninsula swarms. That background should not be mistaken for a precise forecast for Reykjavík; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the city as a base for museums, harbour walks and nearby geothermal experiences, but treat day trips as weather-dependent journeys. Winter daylight is short, and road or tour cancellations can occur. Check the Icelandic weather and road authorities before leaving the capital, especially for northern lights or coastal excursions. For Reykjavík, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Faxaflói Bay, harbour islands, geothermal pools and protected freshwater sources. The waterscape belongs to Capital Region — Iceland, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the city as a base for museums, harbour walks and nearby geothermal experiences, but treat day trips as weather-dependent journeys. Winter daylight is short, and road or tour cancellations can occur. Check the Icelandic weather and road authorities before leaving the capital, especially for northern lights or coastal excursions. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Reykjavík is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Timber and corrugated-metal houses, compact streets, Hallgrímskirkja and Harpa. The built landscape around Reykjavík includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nReykjavík grew from a small settlement in a volcanic North Atlantic landscape into Iceland’s political and cultural centre. Its harbour, geothermal heating system, modern architecture and creative industries reflect a city shaped by fishing, renewable energy and literature. The capital is a useful base, but it is not a substitute for Iceland’s diverse rural regions and highland environments. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Reykjavík is best understood through dishes and products actually associated with this destination or its surrounding region: Icelandic lamb soup (Kjötsúpa), Skyr, Fresh Atlantic cod, Rye bread (Rúgbrauð). Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Reykjavík grew from a small settlement in a volcanic North Atlantic landscape into Iceland’s political and cultural centre. Its harbour, geothermal heating system, modern architecture and creative industries reflect a city shaped by fishing, renewable energy and literature. The capital is a useful base, but it is not a substitute for Iceland’s diverse rural regions and highland environments. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Lava fields, mosses, lichens, seabirds, wetlands and sub-Arctic coastal vegetation. The main ecological setting is specific to Reykjavík: Capital Region — Iceland. Iceland lies on the Mid-Atlantic Ridge and combines glaciers, volcanoes, lava fields, geothermal areas, waterfalls and black-sand coasts. Weather can change quickly, roads may close, and river crossings or highland routes require specific preparation. Visitors should follow road authority and weather alerts, keep to marked paths around fragile moss and geothermal features, and never assume a short drive is a simple one.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Use marked bathing areas and follow geothermal pool hygiene rules. Stay off fragile moss, obey road barriers and do not stop on highways for photographs. Northern lights are a natural phenomenon, not a guaranteed show; avoid unsafe roadside stops while looking for them.",
    "carsAndIndustry": "Regional industries and livelihoods around Reykjavík include Public administration, education, fisheries, tourism, creative industries and geothermal energy. These activities are linked to the area's physical setting and transport connections: Capital Region — Iceland. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nFishing and seafood processing remain important, alongside tourism, renewable energy, aluminium production, creative industries and services. Geothermal energy supports heating and electricity, while the economy is vulnerable to fluctuations in fish stocks, tourism and global markets. Population and services are concentrated around the capital region; weather and distance can make access to smaller settlements more difficult. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Reykjavík.",
    "developmentAndEconomy": "The regional economy of Reykjavík is shaped by Public administration, education, fisheries, tourism, creative industries and geothermal energy. Use the city as a base for museums, harbour walks and nearby geothermal experiences, but treat day trips as weather-dependent journeys. Winter daylight is short, and road or tour cancellations can occur. Check the Icelandic weather and road authorities before leaving the capital, especially for northern lights or coastal excursions. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nFishing and seafood processing remain important, alongside tourism, renewable energy, aluminium production, creative industries and services. Geothermal energy supports heating and electricity, while the economy is vulnerable to fluctuations in fish stocks, tourism and global markets. Population and services are concentrated around the capital region; weather and distance can make access to smaller settlements more difficult. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Reykjavík.",
    "peopleAndSociety": "The people and community life of Reykjavík reflect Icelandic language, literary tradition, students, migrants and creative communities. Reykjavík grew from a small settlement in a volcanic North Atlantic landscape into Iceland’s political and cultural centre. Its harbour, geothermal heating system, modern architecture and creative industries reflect a city shaped by fishing, renewable energy and literature. The capital is a useful base, but it is not a substitute for Iceland’s diverse rural regions and highland environments.\n\nIcelandic is closely related to Old Norse and is central to a strong literary culture built around sagas, poetry and contemporary writing. Music, design, swimming pools and outdoor recreation are prominent in everyday life. Food traditions include fish, lamb and dairy, while newer restaurant culture uses local ingredients in modern ways. Community pools are social spaces as well as sports facilities, and etiquette differs from hotel-spa expectations. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Þorrablót, National Day, Culture Night, music events and everyday geothermal-pool culture. These practices belong to the wider local cultural landscape of Reykjavík, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nIcelandic is closely related to Old Norse and is central to a strong literary culture built around sagas, poetry and contemporary writing. Music, design, swimming pools and outdoor recreation are prominent in everyday life. Food traditions include fish, lamb and dairy, while newer restaurant culture uses local ingredients in modern ways. Community pools are social spaces as well as sports facilities, and etiquette differs from hotel-spa expectations. Use marked bathing areas and follow geothermal pool hygiene rules. Stay off fragile moss, obey road barriers and do not stop on highways for photographs. Northern lights are a natural phenomenon, not a guaranteed show; avoid unsafe roadside stops while looking for them. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Reykjavík Icelandic lamb soup (Kjötsúpa)",
      "Reykjavík regional cuisine market",
      "Capital Region — Iceland local food"
    ],
    "houseQueries": [
      "Reykjavík local traditional architecture",
      "Capital Region — Iceland historic buildings houses",
      "Reykjavík traditional streets architecture"
    ]
  },
  "havana": {
    "countryName": "Cuba",
    "formation": "Havana grew around a protected harbour and became a key Spanish imperial port linking the Caribbean to Atlantic shipping routes. Its urban fabric includes colonial plazas, nineteenth-century boulevards, twentieth-century apartment blocks and modern neighbourhoods. The city’s music, architecture and street life are inseparable from the histories of slavery, migration, revolution and changing economic conditions.\n\nRegional position: La Habana — Cuba. Cuba is the largest island in the Caribbean and has mountain ranges, karst landscapes, wetlands, coral reefs and long coastlines. Hurricane season, coastal erosion and reef protection are important environmental issues. The island’s west and east have different travel distances and climate patterns; reaching remote national parks or smaller towns may take more time than the compact shape on a map suggests. In Havana, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Western Cuba (Havana) has low seismicity, while eastern Cuba near Santiago lies close to the Oriente Fault and experiences occasional moderate-to-strong quakes (e.g., 2020 Cayman Trench M7.7 felt across the island). That background should not be mistaken for a precise forecast for Havana; exposure changes with local ground conditions, slope, distance from water and building design.\n\nExplore Old Havana in a walkable cluster, then use licensed transport for more distant districts such as Vedado or the waterfront. Heat, limited supplies and changes in local services can affect day-to-day plans; verify payment methods, transport and opening details close to departure. Leave time for neighbourhood walks rather than treating the city as a checklist of monuments. For Havana, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Gulf of Mexico shoreline, Havana harbour, Malecón, coastal wetlands and nearby beaches. The waterscape belongs to La Habana — Cuba, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nExplore Old Havana in a walkable cluster, then use licensed transport for more distant districts such as Vedado or the waterfront. Heat, limited supplies and changes in local services can affect day-to-day plans; verify payment methods, transport and opening details close to departure. Leave time for neighbourhood walks rather than treating the city as a checklist of monuments. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Havana is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Spanish colonial plazas, arcades, courtyards, fortifications, Art Deco and modernist buildings. The built landscape around Havana includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nHavana grew around a protected harbour and became a key Spanish imperial port linking the Caribbean to Atlantic shipping routes. Its urban fabric includes colonial plazas, nineteenth-century boulevards, twentieth-century apartment blocks and modern neighbourhoods. The city’s music, architecture and street life are inseparable from the histories of slavery, migration, revolution and changing economic conditions. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Havana is best understood through dishes and products actually associated with this destination or its surrounding region: Ropa Vieja, Moros y Cristianos, Tostones, Cuban coffee. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Havana grew around a protected harbour and became a key Spanish imperial port linking the Caribbean to Atlantic shipping routes. Its urban fabric includes colonial plazas, nineteenth-century boulevards, twentieth-century apartment blocks and modern neighbourhoods. The city’s music, architecture and street life are inseparable from the histories of slavery, migration, revolution and changing economic conditions. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Mangroves, coastal parks, coral habitats, birds, fish and shoreline species. The main ecological setting is specific to Havana: La Habana — Cuba. Cuba is the largest island in the Caribbean and has mountain ranges, karst landscapes, wetlands, coral reefs and long coastlines. Hurricane season, coastal erosion and reef protection are important environmental issues. The island’s west and east have different travel distances and climate patterns; reaching remote national parks or smaller towns may take more time than the compact shape on a map suggests.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Ask permission before photographing residents, musicians or private homes. Support independent local businesses where possible and be considerate in residential courtyards. Historic buildings may be fragile or under repair; obey barriers and do not enter unsafe structures for photographs.",
    "carsAndIndustry": "Regional industries and livelihoods around Havana include Tourism, port activity, public services, education, food production, culture and small business. These activities are linked to the area's physical setting and transport connections: La Habana — Cuba. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes tourism, public services, biotechnology, agriculture, nickel, sugar and remittances. Fuel, food and infrastructure constraints have affected daily life and the ability of businesses to operate. Family networks, neighbourhood organisations and informal exchange help communities navigate shortages, while emigration shapes households and the workforce. Economic conditions can change rapidly, so travel guidance about payments, supplies and transport must be checked close to departure. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Havana.",
    "developmentAndEconomy": "The regional economy of Havana is shaped by Tourism, port activity, public services, education, food production, culture and small business. Explore Old Havana in a walkable cluster, then use licensed transport for more distant districts such as Vedado or the waterfront. Heat, limited supplies and changes in local services can affect day-to-day plans; verify payment methods, transport and opening details close to departure. Leave time for neighbourhood walks rather than treating the city as a checklist of monuments. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes tourism, public services, biotechnology, agriculture, nickel, sugar and remittances. Fuel, food and infrastructure constraints have affected daily life and the ability of businesses to operate. Family networks, neighbourhood organisations and informal exchange help communities navigate shortages, while emigration shapes households and the workforce. Economic conditions can change rapidly, so travel guidance about payments, supplies and transport must be checked close to departure. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Havana.",
    "peopleAndSociety": "The people and community life of Havana reflect Afro-Cuban, Spanish, Caribbean and migrant histories with neighbourhood-based social life. Havana grew around a protected harbour and became a key Spanish imperial port linking the Caribbean to Atlantic shipping routes. Its urban fabric includes colonial plazas, nineteenth-century boulevards, twentieth-century apartment blocks and modern neighbourhoods. The city’s music, architecture and street life are inseparable from the histories of slavery, migration, revolution and changing economic conditions.\n\nSpanish is the national language, and Cuban music includes son, rumba, danzón, salsa and many regional forms with African and Spanish roots. Religious life includes Catholicism, Protestant communities and Afro-Cuban traditions such as Santería. Food is shaped by local agriculture, history and supply constraints; the familiar combination of rice, beans and plantain varies across households and regions. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Rumba, son, salsa, Santería traditions, Carnival and neighbourhood festivals. These practices belong to the wider local cultural landscape of Havana, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSpanish is the national language, and Cuban music includes son, rumba, danzón, salsa and many regional forms with African and Spanish roots. Religious life includes Catholicism, Protestant communities and Afro-Cuban traditions such as Santería. Food is shaped by local agriculture, history and supply constraints; the familiar combination of rice, beans and plantain varies across households and regions. Ask permission before photographing residents, musicians or private homes. Support independent local businesses where possible and be considerate in residential courtyards. Historic buildings may be fragile or under repair; obey barriers and do not enter unsafe structures for photographs. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Havana Ropa Vieja",
      "Havana regional cuisine market",
      "La Habana — Cuba local food"
    ],
    "houseQueries": [
      "Havana local traditional architecture",
      "La Habana — Cuba historic buildings houses",
      "Havana traditional streets architecture"
    ]
  },
  "roma": {
    "countryName": "Italy",
    "formation": "Rome’s history can be read as a series of reused urban layers: ancient republican and imperial structures, early Christian basilicas, medieval neighbourhoods, Renaissance patronage and modern Italian institutions. The Pantheon, Forum and Colosseum are not isolated monuments; streets, aqueducts, churches and later buildings show how the city adapted earlier infrastructure over centuries. Vatican City is a separate sovereign state within the urban area.\n\nRegional position: Lazio — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan. In Rome, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Italy experiences frequent moderate-to-strong earthquakes along the Apennines and Sicily. Notable historical quakes include Messina (1908, M7.1), Irpinia (1980, M6.9), L'Aquila (2009, M6.3), and Central Italy/Amatrice (2016, M6.2). That background should not be mistaken for a precise forecast for Rome; exposure changes with local ground conditions, slope, distance from water and building design.\n\nGroup the Colosseum and Forum together, reserve major museums and treat the Vatican as its own visit. Summer heat and long security queues can make itineraries tiring. Use official ticket channels, carry water and check church dress requirements. Rome’s centre has restricted traffic zones, so do not assume a rental car can reach every hotel or landmark. For Rome, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Tiber River, aqueducts, fountains and the nearby Tyrrhenian coast at Ostia; inland city. The waterscape belongs to Lazio — Italy, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nGroup the Colosseum and Forum together, reserve major museums and treat the Vatican as its own visit. Summer heat and long security queues can make itineraries tiring. Use official ticket channels, carry water and check church dress requirements. Rome’s centre has restricted traffic zones, so do not assume a rental car can reach every hotel or landmark. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Rome is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Ancient Roman concrete and travertine, medieval towers, Renaissance palaces and Baroque churches. The built landscape around Rome includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nRome’s history can be read as a series of reused urban layers: ancient republican and imperial structures, early Christian basilicas, medieval neighbourhoods, Renaissance patronage and modern Italian institutions. The Pantheon, Forum and Colosseum are not isolated monuments; streets, aqueducts, churches and later buildings show how the city adapted earlier infrastructure over centuries. Vatican City is a separate sovereign state within the urban area. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Rome is best understood through dishes and products actually associated with this destination or its surrounding region: Carbonara & Cacio e Pepe, Supplì (fried risotto balls), Roman-style pizza al taglio, Artisanal Gelato. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Rome’s history can be read as a series of reused urban layers: ancient republican and imperial structures, early Christian basilicas, medieval neighbourhoods, Renaissance patronage and modern Italian institutions. The Pantheon, Forum and Colosseum are not isolated monuments; streets, aqueducts, churches and later buildings show how the city adapted earlier infrastructure over centuries. Vatican City is a separate sovereign state within the urban area. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Pine parks, archaeological gardens, river corridors, birds, bats and urban wildlife. The main ecological setting is specific to Rome: Lazio — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not sit, eat or climb on protected monuments and fountains; follow posted rules at the Spanish Steps and historic squares. Dress respectfully in churches, dispose of rubbish properly and avoid blocking narrow streets. Support neighbourhood businesses beyond the most crowded tourist corridors.",
    "carsAndIndustry": "Regional industries and livelihoods around Rome include Government, tourism, media, education, film, fashion, food and cultural institutions. These activities are linked to the area's physical setting and transport connections: Lazio — Italy. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Rome.",
    "developmentAndEconomy": "The regional economy of Rome is shaped by Government, tourism, media, education, film, fashion, food and cultural institutions. Group the Colosseum and Forum together, reserve major museums and treat the Vatican as its own visit. Summer heat and long security queues can make itineraries tiring. Use official ticket channels, carry water and check church dress requirements. Rome’s centre has restricted traffic zones, so do not assume a rental car can reach every hotel or landmark. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Rome.",
    "peopleAndSociety": "The people and community life of Rome reflect Roman dialect, neighbourhood identities, Catholic institutions, migration and national government. Rome’s history can be read as a series of reused urban layers: ancient republican and imperial structures, early Christian basilicas, medieval neighbourhoods, Renaissance patronage and modern Italian institutions. The Pantheon, Forum and Colosseum are not isolated monuments; streets, aqueducts, churches and later buildings show how the city adapted earlier infrastructure over centuries. Vatican City is a separate sovereign state within the urban area.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Festa de’ Noantri, religious processions, patronal observances and Roman food traditions. These practices belong to the wider local cultural landscape of Rome, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Do not sit, eat or climb on protected monuments and fountains; follow posted rules at the Spanish Steps and historic squares. Dress respectfully in churches, dispose of rubbish properly and avoid blocking narrow streets. Support neighbourhood businesses beyond the most crowded tourist corridors. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Rome Carbonara & Cacio e Pepe",
      "Rome regional cuisine market",
      "Lazio — Italy local food"
    ],
    "houseQueries": [
      "Rome local traditional architecture",
      "Lazio — Italy historic buildings houses",
      "Rome traditional streets architecture"
    ]
  },
  "barselona": {
    "countryName": "Spain",
    "formation": "Barcelona’s urban form combines a medieval port city, the nineteenth-century Eixample expansion and modernist architecture associated with Antoni Gaudí. The grid plan of the Eixample was designed to improve light, ventilation and movement beyond the old walls. Catalan language and civic identity are part of everyday life, so the city is best understood as both a major Spanish metropolis and the capital of Catalonia.\n\nRegional position: Catalonia — Spain. Spain includes Atlantic and Mediterranean coasts, the Pyrenees, Sierra Nevada, central plateaus, wetlands and semi-arid southeastern landscapes. The Canary Islands are volcanic and subtropical, while the Balearic Islands have a Mediterranean climate. Summer heat and drought risk are significant in many regions; walking and outdoor travel are safer and more comfortable when planned around local conditions. In Barcelona, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Spain has moderate seismic risk concentrated in southern Andalusia, Murcia, and the Pyrenees. Notable quakes include Andalusia (1884, M6.5) and Lorca (2011, M5.1). That background should not be mistaken for a precise forecast for Barcelona; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe historic centre, Eixample and waterfront are different walking zones; avoid packing them into one rushed route. Major monuments often use timed entry, and public transport is usually easier than driving in central districts. Keep belongings secure in crowded tourist areas and check local rules on beach use, public drinking and short-term accommodation. For Barcelona, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Mediterranean shore, Port Vell, urban beaches, Besòs and Llobregat waterfronts. The waterscape belongs to Catalonia — Spain, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe historic centre, Eixample and waterfront are different walking zones; avoid packing them into one rushed route. Major monuments often use timed entry, and public transport is usually easier than driving in central districts. Keep belongings secure in crowded tourist areas and check local rules on beach use, public drinking and short-term accommodation. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Barcelona is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Gothic Quarter, Eixample blocks, Modernisme landmarks and Gaudí’s architectural works. The built landscape around Barcelona includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nBarcelona’s urban form combines a medieval port city, the nineteenth-century Eixample expansion and modernist architecture associated with Antoni Gaudí. The grid plan of the Eixample was designed to improve light, ventilation and movement beyond the old walls. Catalan language and civic identity are part of everyday life, so the city is best understood as both a major Spanish metropolis and the capital of Catalonia. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Barcelona is best understood through dishes and products actually associated with this destination or its surrounding region: Pa amb tomàquet (tomato bread), Tapas & Patatas Bravas, Seafood Paella, Crema Catalana. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Barcelona’s urban form combines a medieval port city, the nineteenth-century Eixample expansion and modernist architecture associated with Antoni Gaudí. The grid plan of the Eixample was designed to improve light, ventilation and movement beyond the old walls. Catalan language and civic identity are part of everyday life, so the city is best understood as both a major Spanish metropolis and the capital of Catalonia. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Collserola Natural Park, coastal habitats, river corridors, birds and Mediterranean plants. The main ecological setting is specific to Barcelona: Catalonia — Spain. Spain includes Atlantic and Mediterranean coasts, the Pyrenees, Sierra Nevada, central plateaus, wetlands and semi-arid southeastern landscapes. The Canary Islands are volcanic and subtropical, while the Balearic Islands have a Mediterranean climate. Summer heat and drought risk are significant in many regions; walking and outdoor travel are safer and more comfortable when planned around local conditions.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Remember that the Gothic Quarter and central neighbourhoods are residential districts, not open-air museums. Keep noise down at night, respect apartment entrances and use licensed accommodation. Learning a few words of Catalan or Spanish and supporting neighbourhood businesses helps make a visit more reciprocal.",
    "carsAndIndustry": "Regional industries and livelihoods around Barcelona include Tourism, design, logistics, education, trade, technology, publishing and manufacturing. These activities are linked to the area's physical setting and transport connections: Catalonia — Spain. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes tourism, automotive production, agriculture, renewable energy, logistics, finance and services. Regional economies differ: Madrid is a national administrative and service centre, Catalonia has a major industrial and commercial base, the Basque Country has advanced manufacturing, and many coastal regions depend on seasonal tourism. Housing, youth employment, water scarcity and rural depopulation are major public issues. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Barcelona.",
    "developmentAndEconomy": "The regional economy of Barcelona is shaped by Tourism, design, logistics, education, trade, technology, publishing and manufacturing. The historic centre, Eixample and waterfront are different walking zones; avoid packing them into one rushed route. Major monuments often use timed entry, and public transport is usually easier than driving in central districts. Keep belongings secure in crowded tourist areas and check local rules on beach use, public drinking and short-term accommodation. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes tourism, automotive production, agriculture, renewable energy, logistics, finance and services. Regional economies differ: Madrid is a national administrative and service centre, Catalonia has a major industrial and commercial base, the Basque Country has advanced manufacturing, and many coastal regions depend on seasonal tourism. Housing, youth employment, water scarcity and rural depopulation are major public issues. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Barcelona.",
    "peopleAndSociety": "The people and community life of Barcelona reflect Catalan and Spanish public life, migration, universities and strong neighbourhood associations. Barcelona’s urban form combines a medieval port city, the nineteenth-century Eixample expansion and modernist architecture associated with Antoni Gaudí. The grid plan of the Eixample was designed to improve light, ventilation and movement beyond the old walls. Catalan language and civic identity are part of everyday life, so the city is best understood as both a major Spanish metropolis and the capital of Catalonia.\n\nCastilian Spanish is the national official language, while Catalan/Valencian, Basque, Galician and Aranese have co-official status in their respective territories. Food culture differs by region: rice dishes in Valencia, seafood in Galicia, pintxos in the Basque Country, stews in inland regions and many other traditions. Flamenco is especially associated with Andalusia and Roma history, but it is not a universal Spanish cultural form. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "La Mercè, Sant Jordi, Castells and neighbourhood festa majors. These practices belong to the wider local cultural landscape of Barcelona, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCastilian Spanish is the national official language, while Catalan/Valencian, Basque, Galician and Aranese have co-official status in their respective territories. Food culture differs by region: rice dishes in Valencia, seafood in Galicia, pintxos in the Basque Country, stews in inland regions and many other traditions. Flamenco is especially associated with Andalusia and Roma history, but it is not a universal Spanish cultural form. Remember that the Gothic Quarter and central neighbourhoods are residential districts, not open-air museums. Keep noise down at night, respect apartment entrances and use licensed accommodation. Learning a few words of Catalan or Spanish and supporting neighbourhood businesses helps make a visit more reciprocal. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Barcelona Pa amb tomàquet (tomato bread)",
      "Barcelona regional cuisine market",
      "Catalonia — Spain local food"
    ],
    "houseQueries": [
      "Barcelona local traditional architecture",
      "Catalonia — Spain historic buildings houses",
      "Barcelona traditional streets architecture"
    ]
  },
  "londra": {
    "countryName": "United Kingdom",
    "formation": "London grew from a Roman settlement beside the Thames into a medieval trading centre, imperial capital and global metropolis. Its urban form combines royal and parliamentary institutions, docklands, industrial districts, immigrant neighbourhoods and modern financial centres. The river remains a transport and landscape corridor, while boroughs have distinct local identities and histories.\n\nRegional position: England — United Kingdom. The UK’s landscapes include the Scottish Highlands and islands, Welsh mountains, English national parks, chalk downs, river valleys and a long, varied coastline. Weather is changeable, and walking conditions can shift quickly in upland areas. Historic towns are often linked by rail, but rural transport is less frequent; visitors should plan connections rather than assume that short map distances mean quick journeys. In London, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Located far from active tectonic plate boundaries, the UK experiences very low seismicity—mostly minor tremors under M5.0, such as the 1931 Dogger Bank quake (M6.1 offshore) and 2008 Market Rasen (M5.2). That background should not be mistaken for a precise forecast for London; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe city is large, so plan each day around a cluster of neighbourhoods and use the Underground, buses and rail for longer links. Many museums have free permanent collections but temporary exhibitions may require tickets. Check planned engineering works, museum hours and major event closures, and allow extra time for airport transfers. For London, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Tidal Thames, canals, docks, tributaries and downstream estuarine habitats; inland capital. The waterscape belongs to England — United Kingdom, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe city is large, so plan each day around a cluster of neighbourhoods and use the Underground, buses and rail for longer links. Many museums have free permanent collections but temporary exhibitions may require tickets. Check planned engineering works, museum hours and major event closures, and allow extra time for airport transfers. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where London is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Medieval churches, Georgian terraces, Victorian rail structures, council housing and modern towers. The built landscape around London includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nLondon grew from a Roman settlement beside the Thames into a medieval trading centre, imperial capital and global metropolis. Its urban form combines royal and parliamentary institutions, docklands, industrial districts, immigrant neighbourhoods and modern financial centres. The river remains a transport and landscape corridor, while boroughs have distinct local identities and histories. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of London is best understood through dishes and products actually associated with this destination or its surrounding region: Fish and Chips, Sunday Roast & Yorkshire Pudding, Full English Breakfast, Borough Market street eats. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. London grew from a Roman settlement beside the Thames into a medieval trading centre, imperial capital and global metropolis. Its urban form combines royal and parliamentary institutions, docklands, industrial districts, immigrant neighbourhoods and modern financial centres. The river remains a transport and landscape corridor, while boroughs have distinct local identities and histories. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Royal parks, commons, wetlands, river corridors, deer, foxes, bats and waterbirds. The main ecological setting is specific to London: England — United Kingdom. The UK’s landscapes include the Scottish Highlands and islands, Welsh mountains, English national parks, chalk downs, river valleys and a long, varied coastline. Weather is changeable, and walking conditions can shift quickly in upland areas. Historic towns are often linked by rail, but rural transport is less frequent; visitors should plan connections rather than assume that short map distances mean quick journeys.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. London’s markets, parks and historic streets are shared by residents and visitors. Keep escalators and pavements moving, respect queueing norms, avoid littering and follow rules in royal parks and museums. In residential areas, keep noise low at night and support independent shops and cultural venues.",
    "carsAndIndustry": "Regional industries and livelihoods around London include Finance, government, media, education, culture, technology, tourism and professional services. These activities are linked to the area's physical setting and transport connections: England — United Kingdom. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes financial and professional services, universities, creative industries, manufacturing, energy, life sciences and regional tourism. London is a major global centre, but the North of England, Midlands, Wales, Scotland, Northern Ireland and coastal communities have different economic histories and priorities. Public services, housing, transport and education policy can differ across the four nations because devolution is not identical in every policy area. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of London.",
    "developmentAndEconomy": "The regional economy of London is shaped by Finance, government, media, education, culture, technology, tourism and professional services. The city is large, so plan each day around a cluster of neighbourhoods and use the Underground, buses and rail for longer links. Many museums have free permanent collections but temporary exhibitions may require tickets. Check planned engineering works, museum hours and major event closures, and allow extra time for airport transfers. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes financial and professional services, universities, creative industries, manufacturing, energy, life sciences and regional tourism. London is a major global centre, but the North of England, Midlands, Wales, Scotland, Northern Ireland and coastal communities have different economic histories and priorities. Public services, housing, transport and education policy can differ across the four nations because devolution is not identical in every policy area. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around London.",
    "peopleAndSociety": "The people and community life of London reflect Highly multilingual communities shaped by migration, neighbourhood histories and varied social needs. London grew from a Roman settlement beside the Thames into a medieval trading centre, imperial capital and global metropolis. Its urban form combines royal and parliamentary institutions, docklands, industrial districts, immigrant neighbourhoods and modern financial centres. The river remains a transport and landscape corridor, while boroughs have distinct local identities and histories.\n\nEnglish is the main language across the UK, while Welsh, Scottish Gaelic, Irish and Ulster Scots have different legal and cultural positions in their respective communities. Literature, theatre, football, cricket, music and broadcasting have helped shape global culture, but local traditions are equally important: from Welsh-language arts to Scottish festivals and Northern Irish music. Food reflects both regional agriculture and centuries of migration. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Notting Hill Carnival, Lord Mayor’s Show, theatre, museum nights and local street festivals. These practices belong to the wider local cultural landscape of London, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nEnglish is the main language across the UK, while Welsh, Scottish Gaelic, Irish and Ulster Scots have different legal and cultural positions in their respective communities. Literature, theatre, football, cricket, music and broadcasting have helped shape global culture, but local traditions are equally important: from Welsh-language arts to Scottish festivals and Northern Irish music. Food reflects both regional agriculture and centuries of migration. London’s markets, parks and historic streets are shared by residents and visitors. Keep escalators and pavements moving, respect queueing norms, avoid littering and follow rules in royal parks and museums. In residential areas, keep noise low at night and support independent shops and cultural venues. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "London Fish and Chips",
      "London regional cuisine market",
      "England — United Kingdom local food"
    ],
    "houseQueries": [
      "London local traditional architecture",
      "England — United Kingdom historic buildings houses",
      "London traditional streets architecture"
    ]
  },
  "tokyo": {
    "countryName": "Japan",
    "formation": "Tokyo grew from the Edo shogunate’s castle town into one of the world’s largest metropolitan regions. The city’s form was repeatedly reshaped by the 1923 Great Kantō earthquake, wartime destruction, post-war reconstruction and rapid economic growth. Neighbourhoods such as Asakusa, Ueno, Shibuya and the eastern waterfront each reflect different eras and local functions.\n\nRegional position: Kanto — Japan. The Japanese archipelago is mountainous, densely forested and volcanically active, with most people living in coastal plains. Climate ranges from snowy Hokkaido to subtropical Okinawa. Rail travel connects major cities efficiently, but rural services can be infrequent and seasonal weather affects mountain routes. Visitors should understand local transit etiquette and check typhoon or snowfall information for their region. In Tokyo, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Japan records roughly 1,500+ perceptible earthquakes each year and leads the world in seismic engineering. Major historic events include the 1923 Great Kantō Earthquake (M7.9), 1995 Kobe Earthquake (M6.9), and the 2011 Tōhoku Earthquake & Tsunami (M9.0). That background should not be mistaken for a precise forecast for Tokyo; exposure changes with local ground conditions, slope, distance from water and building design.\n\nChoose a few connected districts per day and use the rail network rather than crossing the city for every attraction. Stations are large and transfers can take time, so allow margin for navigation. Reserve popular museums or observation decks when required and check last-train times if travelling late at night. For Tokyo, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Tokyo Bay, Sumida and Arakawa rivers, canals, reservoirs and reclaimed waterfronts. The waterscape belongs to Kanto — Japan, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nChoose a few connected districts per day and use the rail network rather than crossing the city for every attraction. Stations are large and transfers can take time, so allow margin for navigation. Reserve popular museums or observation decks when required and check last-train times if travelling late at night. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Tokyo is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Edo-period buildings, temples, post-war neighbourhoods, modern stations and high-rise districts. The built landscape around Tokyo includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nTokyo grew from the Edo shogunate’s castle town into one of the world’s largest metropolitan regions. The city’s form was repeatedly reshaped by the 1923 Great Kantō earthquake, wartime destruction, post-war reconstruction and rapid economic growth. Neighbourhoods such as Asakusa, Ueno, Shibuya and the eastern waterfront each reflect different eras and local functions. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Tokyo is best understood through dishes and products actually associated with this destination or its surrounding region: Edomae Sushi, Tonkotsu & Shoyu Ramen, Tempura & Yakitori, Matcha & Wagashi sweets. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Tokyo grew from the Edo shogunate’s castle town into one of the world’s largest metropolitan regions. The city’s form was repeatedly reshaped by the 1923 Great Kantō earthquake, wartime destruction, post-war reconstruction and rapid economic growth. Neighbourhoods such as Asakusa, Ueno, Shibuya and the eastern waterfront each reflect different eras and local functions. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Urban parks, shrine groves, riverbanks, Tama hills, birds, insects and woodland patches. The main ecological setting is specific to Tokyo: Kanto — Japan. The Japanese archipelago is mountainous, densely forested and volcanically active, with most people living in coastal plains. Climate ranges from snowy Hokkaido to subtropical Okinawa. Rail travel connects major cities efficiently, but rural services can be infrequent and seasonal weather affects mountain routes. Visitors should understand local transit etiquette and check typhoon or snowfall information for their region.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Follow station, queueing and public-space etiquette, keep phone calls quiet on trains and dispose of rubbish at designated points. Respect shrines and temples as active religious spaces. Do not block narrow shopping streets or residential lanes for photos.",
    "carsAndIndustry": "Regional industries and livelihoods around Tokyo include Finance, electronics, automotive design, media, research, transport, retail and services. These activities are linked to the area's physical setting and transport connections: Kanto — Japan. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nJapan’s economy combines advanced manufacturing, robotics, vehicles, electronics, finance, retail, tourism and cultural exports. Population ageing and decline affect many rural districts, while major urban areas face housing and transport pressure. Disaster preparedness is an important part of public infrastructure because earthquakes, tsunamis, typhoons and volcanic activity are recurring risks. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Tokyo.",
    "developmentAndEconomy": "The regional economy of Tokyo is shaped by Finance, electronics, automotive design, media, research, transport, retail and services. Choose a few connected districts per day and use the rail network rather than crossing the city for every attraction. Stations are large and transfers can take time, so allow margin for navigation. Reserve popular museums or observation decks when required and check last-train times if travelling late at night. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nJapan’s economy combines advanced manufacturing, robotics, vehicles, electronics, finance, retail, tourism and cultural exports. Population ageing and decline affect many rural districts, while major urban areas face housing and transport pressure. Disaster preparedness is an important part of public infrastructure because earthquakes, tsunamis, typhoons and volcanic activity are recurring risks. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Tokyo.",
    "peopleAndSociety": "The people and community life of Tokyo reflect Residents from across Japan and international communities; ward and neighbourhood identities. Tokyo grew from the Edo shogunate’s castle town into one of the world’s largest metropolitan regions. The city’s form was repeatedly reshaped by the 1923 Great Kantō earthquake, wartime destruction, post-war reconstruction and rapid economic growth. Neighbourhoods such as Asakusa, Ueno, Shibuya and the eastern waterfront each reflect different eras and local functions.\n\nJapanese is the dominant language, with regional dialects and minority languages such as Ainu and Ryukyuan varieties carrying important histories. Tea practice, calligraphy, gardens, theatre, anime, manga, gaming and contemporary design coexist with everyday neighbourhood traditions. Food varies from Hokkaido seafood and Tohoku rice culture to Kansai noodles and Okinawan dishes; it should not be reduced to sushi alone. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Sanja Matsuri, Kanda Matsuri, Sumida fireworks and New Year shrine visits. These practices belong to the wider local cultural landscape of Tokyo, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nJapanese is the dominant language, with regional dialects and minority languages such as Ainu and Ryukyuan varieties carrying important histories. Tea practice, calligraphy, gardens, theatre, anime, manga, gaming and contemporary design coexist with everyday neighbourhood traditions. Food varies from Hokkaido seafood and Tohoku rice culture to Kansai noodles and Okinawan dishes; it should not be reduced to sushi alone. Follow station, queueing and public-space etiquette, keep phone calls quiet on trains and dispose of rubbish at designated points. Respect shrines and temples as active religious spaces. Do not block narrow shopping streets or residential lanes for photos. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Tokyo Edomae Sushi",
      "Tokyo regional cuisine market",
      "Kanto — Japan local food"
    ],
    "houseQueries": [
      "Tokyo local traditional architecture",
      "Kanto — Japan historic buildings houses",
      "Tokyo traditional streets architecture"
    ]
  },
  "bangkok": {
    "countryName": "Thailand",
    "formation": "Bangkok grew along the Chao Phraya River and a network of canals that linked royal compounds, temples, markets and neighbourhoods. Its role as the capital of Siam from the late eighteenth century shaped monumental architecture and trade. Modern expressways, rail lines and towers now sit beside older waterways, showing how the city has continually adapted to floods, commerce and population growth.\n\nRegional position: Central Thailand — Thailand. Thailand contains northern mountains, the central Chao Phraya basin, northeastern plateau, Gulf coast and Andaman Sea islands. Monsoon seasons differ between coasts, and flood conditions can affect travel. Coral reefs, mangroves and limestone karsts are vulnerable to heavy tourism pressure. Visitors should select licensed operators and follow marine-park closures and local environmental rules. In Bangkok, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Central Bangkok has low local seismicity, though northern Thailand near the Chiang Rai fault experiences occasional moderate quakes (2014 Mae Lao, M6.1) and distant Andaman quakes can be felt. That background should not be mistaken for a precise forecast for Bangkok; exposure changes with local ground conditions, slope, distance from water and building design.\n\nGroup visits by river corridor, old city and modern transit districts instead of crossing the metropolis repeatedly. Heat, humidity and sudden heavy rain make shaded breaks useful; river boats and urban rail can sometimes be more predictable than road traffic. For temples and royal sites, check dress requirements, entry rules and official ticketing rather than relying on touts. For Bangkok, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Chao Phraya River, khlong canals, delta wetlands and urban drainage waterways. The waterscape belongs to Central Thailand — Thailand, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nGroup visits by river corridor, old city and modern transit districts instead of crossing the metropolis repeatedly. Heat, humidity and sudden heavy rain make shaded breaks useful; river boats and urban rail can sometimes be more predictable than road traffic. For temples and royal sites, check dress requirements, entry rules and official ticketing rather than relying on touts. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Bangkok is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Raised timber Thai houses, temple compounds, palace buildings and contemporary towers. The built landscape around Bangkok includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nBangkok grew along the Chao Phraya River and a network of canals that linked royal compounds, temples, markets and neighbourhoods. Its role as the capital of Siam from the late eighteenth century shaped monumental architecture and trade. Modern expressways, rail lines and towers now sit beside older waterways, showing how the city has continually adapted to floods, commerce and population growth. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Bangkok is best understood through dishes and products actually associated with this destination or its surrounding region: Pad Thai, Tom Yum Goong, Som Tum (papaya salad), Mango Sticky Rice. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Bangkok grew along the Chao Phraya River and a network of canals that linked royal compounds, temples, markets and neighbourhoods. Its role as the capital of Siam from the late eighteenth century shaped monumental architecture and trade. Modern expressways, rail lines and towers now sit beside older waterways, showing how the city has continually adapted to floods, commerce and population growth. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Mangrove remnants, temple ponds, urban parks, monitor lizards, waterbirds and fish. The main ecological setting is specific to Bangkok: Central Thailand — Thailand. Thailand contains northern mountains, the central Chao Phraya basin, northeastern plateau, Gulf coast and Andaman Sea islands. Monsoon seasons differ between coasts, and flood conditions can affect travel. Coral reefs, mangroves and limestone karsts are vulnerable to heavy tourism pressure. Visitors should select licensed operators and follow marine-park closures and local environmental rules.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Dress respectfully at religious sites, avoid touching sacred objects and never assume that a monk or worshipper is available for photographs. Use licensed transport and be cautious of unsolicited offers that redirect visitors to shops. Bangkok’s canals and markets are working urban spaces, so leave room for residents and vendors.",
    "carsAndIndustry": "Regional industries and livelihoods around Bangkok include Commerce, tourism, government, logistics, food services, manufacturing and finance. These activities are linked to the area's physical setting and transport connections: Central Thailand — Thailand. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes automotive and electronics manufacturing, agriculture, food processing, tourism, logistics and services. Bangkok concentrates national institutions and many high-value jobs, while the northeast, north and southern provinces have different development patterns. Air pollution, flood management, ageing, household debt and regional inequality appear in public debate. Tourism contributes income but can place pressure on water, housing and heritage areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Bangkok.",
    "developmentAndEconomy": "The regional economy of Bangkok is shaped by Commerce, tourism, government, logistics, food services, manufacturing and finance. Group visits by river corridor, old city and modern transit districts instead of crossing the metropolis repeatedly. Heat, humidity and sudden heavy rain make shaded breaks useful; river boats and urban rail can sometimes be more predictable than road traffic. For temples and royal sites, check dress requirements, entry rules and official ticketing rather than relying on touts. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes automotive and electronics manufacturing, agriculture, food processing, tourism, logistics and services. Bangkok concentrates national institutions and many high-value jobs, while the northeast, north and southern provinces have different development patterns. Air pollution, flood management, ageing, household debt and regional inequality appear in public debate. Tourism contributes income but can place pressure on water, housing and heritage areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Bangkok.",
    "peopleAndSociety": "The people and community life of Bangkok reflect Regional migration, Thai and Chinese-Thai communities, migrant workers and urban networks. Bangkok grew along the Chao Phraya River and a network of canals that linked royal compounds, temples, markets and neighbourhoods. Its role as the capital of Siam from the late eighteenth century shaped monumental architecture and trade. Modern expressways, rail lines and towers now sit beside older waterways, showing how the city has continually adapted to floods, commerce and population growth.\n\nThai is the national language, with regional languages and dialects important in daily life. Theravada Buddhism has a visible place in public culture, while Muslim communities in the south, Chinese-Thai traditions and Indigenous groups add to social diversity. Food combines herbs, rice, noodles, seafood and regional techniques; northern khao soi and northeastern som tam differ from central Thai dishes. Temple etiquette includes modest dress and respectful conduct. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Songkran, Loy Krathong, temple fairs, spirit-house practices and street-food culture. These practices belong to the wider local cultural landscape of Bangkok, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThai is the national language, with regional languages and dialects important in daily life. Theravada Buddhism has a visible place in public culture, while Muslim communities in the south, Chinese-Thai traditions and Indigenous groups add to social diversity. Food combines herbs, rice, noodles, seafood and regional techniques; northern khao soi and northeastern som tam differ from central Thai dishes. Temple etiquette includes modest dress and respectful conduct. Dress respectfully at religious sites, avoid touching sacred objects and never assume that a monk or worshipper is available for photographs. Use licensed transport and be cautious of unsolicited offers that redirect visitors to shops. Bangkok’s canals and markets are working urban spaces, so leave room for residents and vendors. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Bangkok Pad Thai",
      "Bangkok regional cuisine market",
      "Central Thailand — Thailand local food"
    ],
    "houseQueries": [
      "Bangkok local traditional architecture",
      "Central Thailand — Thailand historic buildings houses",
      "Bangkok traditional streets architecture"
    ]
  },
  "bali": {
    "countryName": "Indonesia",
    "formation": "Bali is an island in Indonesia with a distinctive Hindu cultural landscape, volcanic interior and coastal settlements. Its temples, irrigation networks and rice terraces are connected through the subak system, which organises water sharing among farming communities. The island is more than a resort strip: upland villages, market towns, ceremonial spaces and fishing communities all shape its identity.\n\nRegional position: Lesser Sunda Islands — Indonesia. The archipelago lies along major tectonic boundaries and includes active volcanoes, deep ocean trenches, coral reefs, rainforests and peatlands. This creates extraordinary biodiversity but also earthquakes, volcanic hazards and seasonal flooding. Travel planning should account for ferry and flight disruptions, local weather and the environmental pressure on reefs and forests. Island names on a map can conceal very long travel times. In Bali, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Indonesia is one of the most seismically active nations on Earth. Major events include the 2004 Indian Ocean/Aceh earthquake & tsunami (M9.1), 2006 Yogyakarta (M6.3), and 2018 Lombok/Palu quakes (M6.9–7.5). That background should not be mistaken for a precise forecast for Bali; exposure changes with local ground conditions, slope, distance from water and building design.\n\nChoose a base with your daily route in mind: travel between the south, central highlands and eastern or northern coast can take longer than the distance suggests. Ceremonies and processions may temporarily change road access, while rainfall affects driving and walking conditions. Dress modestly at temples, check whether a sarong is required and read local guidance before entering sacred courtyards. For Bali, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Indian Ocean and Bali Sea coasts, rivers, Batur caldera lake, reefs and rice-field channels. The waterscape belongs to Lesser Sunda Islands — Indonesia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nChoose a base with your daily route in mind: travel between the south, central highlands and eastern or northern coast can take longer than the distance suggests. Ceremonies and processions may temporarily change road access, while rainfall affects driving and walking conditions. Dress modestly at temples, check whether a sarong is required and read local guidance before entering sacred courtyards. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Bali is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Balinese family compounds, courtyards, shrines, carved gates, temples and thatched structures. The built landscape around Bali includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nBali is an island in Indonesia with a distinctive Hindu cultural landscape, volcanic interior and coastal settlements. Its temples, irrigation networks and rice terraces are connected through the subak system, which organises water sharing among farming communities. The island is more than a resort strip: upland villages, market towns, ceremonial spaces and fishing communities all shape its identity. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Bali is best understood through dishes and products actually associated with this destination or its surrounding region: Nasi Goreng, Babi Guling / Ayam Betutu, Sate Lilit, Fresh tropical smoothie bowls. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Bali is an island in Indonesia with a distinctive Hindu cultural landscape, volcanic interior and coastal settlements. Its temples, irrigation networks and rice terraces are connected through the subak system, which organises water sharing among farming communities. The island is more than a resort strip: upland villages, market towns, ceremonial spaces and fishing communities all shape its identity. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Mangroves, coral reefs, monsoon forests, upland rainforest, volcanic slopes and rice terraces. The main ecological setting is specific to Bali: Lesser Sunda Islands — Indonesia. The archipelago lies along major tectonic boundaries and includes active volcanoes, deep ocean trenches, coral reefs, rainforests and peatlands. This creates extraordinary biodiversity but also earthquakes, volcanic hazards and seasonal flooding. Travel planning should account for ferry and flight disruptions, local weather and the environmental pressure on reefs and forests. Island names on a map can conceal very long travel times.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Treat temples as active places of worship: keep to permitted areas, follow photography restrictions and do not interrupt ceremonies. Water, waste and traffic pressures affect many communities, so refill reusable bottles where safe, avoid single-use plastics and choose local operators that respect reef and wildlife rules.",
    "carsAndIndustry": "Regional industries and livelihoods around Bali include Tourism, rice and coffee farming, crafts, food services, construction and small businesses. These activities are linked to the area's physical setting and transport connections: Lesser Sunda Islands — Indonesia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nIndonesia’s economy includes manufacturing, agriculture, mining, energy, fisheries, digital services and tourism. The country is one of the world’s largest archipelagic states, so island-to-island connections are essential for trade and access to education and health care. Bahasa Indonesia provides a shared national language, while hundreds of local languages are used at home and in community life. Religious practice and customary law vary widely by province. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Bali.",
    "developmentAndEconomy": "The regional economy of Bali is shaped by Tourism, rice and coffee farming, crafts, food services, construction and small businesses. Choose a base with your daily route in mind: travel between the south, central highlands and eastern or northern coast can take longer than the distance suggests. Ceremonies and processions may temporarily change road access, while rainfall affects driving and walking conditions. Dress modestly at temples, check whether a sarong is required and read local guidance before entering sacred courtyards. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nIndonesia’s economy includes manufacturing, agriculture, mining, energy, fisheries, digital services and tourism. The country is one of the world’s largest archipelagic states, so island-to-island connections are essential for trade and access to education and health care. Bahasa Indonesia provides a shared national language, while hundreds of local languages are used at home and in community life. Religious practice and customary law vary widely by province. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Bali.",
    "peopleAndSociety": "The people and community life of Bali reflect Balinese Hindu communities, subak irrigation associations, migrants and international residents. Bali is an island in Indonesia with a distinctive Hindu cultural landscape, volcanic interior and coastal settlements. Its temples, irrigation networks and rice terraces are connected through the subak system, which organises water sharing among farming communities. The island is more than a resort strip: upland villages, market towns, ceremonial spaces and fishing communities all shape its identity.\n\nIndonesia cannot be reduced to Bali or to one religious or artistic tradition. Javanese court arts, Balinese Hindu ceremonies, Minangkabau matrilineal customs, Bugis seafaring histories, Papuan cultures and many other traditions belong to the same republic. Batik, gamelan, shadow puppetry and regional cuisines show how local practices travel and change. Visitors should treat ceremonial spaces as active community institutions, not merely performances. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Galungan, Kuningan, Nyepi, temple odalan ceremonies and offerings. These practices belong to the wider local cultural landscape of Bali, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nIndonesia cannot be reduced to Bali or to one religious or artistic tradition. Javanese court arts, Balinese Hindu ceremonies, Minangkabau matrilineal customs, Bugis seafaring histories, Papuan cultures and many other traditions belong to the same republic. Batik, gamelan, shadow puppetry and regional cuisines show how local practices travel and change. Visitors should treat ceremonial spaces as active community institutions, not merely performances. Treat temples as active places of worship: keep to permitted areas, follow photography restrictions and do not interrupt ceremonies. Water, waste and traffic pressures affect many communities, so refill reusable bottles where safe, avoid single-use plastics and choose local operators that respect reef and wildlife rules. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Bali Nasi Goreng",
      "Bali regional cuisine market",
      "Lesser Sunda Islands — Indonesia local food"
    ],
    "houseQueries": [
      "Bali local traditional architecture",
      "Lesser Sunda Islands — Indonesia historic buildings houses",
      "Bali traditional streets architecture"
    ]
  },
  "kahire": {
    "countryName": "Egypt",
    "formation": "Cairo is a layered metropolis beside the Nile, with Pharaonic, Coptic Christian, Islamic and modern districts. Historic Cairo grew as a centre of trade, learning and religious life; mosques, madrasas, hammams, churches and markets remain integrated into active neighbourhoods. Giza’s pyramids lie on the desert edge beyond the dense city, so the archaeological plateau and urban Cairo are connected but distinct experiences.\n\nRegional position: Lower Egypt — Egypt. Egypt is mostly desert, with the Nile Valley and Delta forming a narrow corridor of dense settlement and cultivation. The Red Sea coast, Sinai mountains, Western Desert oases and Mediterranean shore provide very different environments. Summer heat can be extreme, and distances between archaeological sites are long. Visitors should plan water, shade, transport and site access carefully, especially away from major cities. In Cairo & Giza, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Egypt has low-to-moderate seismic risk focused near the Red Sea, Gulf of Suez, and Nile Delta. The most notable recent urban quake was the 1992 Cairo earthquake (M5.8). That background should not be mistaken for a precise forecast for Cairo & Giza; exposure changes with local ground conditions, slope, distance from water and building design.\n\nTreat Giza and central Cairo as separate visits and allow time for traffic. At major monuments use official ticket channels and authorised guides, and verify current site access and museum arrangements. Heat, dust and busy roads make water, sun protection and careful crossing essential. Start early for exposed archaeological areas. For Cairo & Giza, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Nile River, islands, canals, embankments and historic garden water systems. The waterscape belongs to Lower Egypt — Egypt, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nTreat Giza and central Cairo as separate visits and allow time for traffic. At major monuments use official ticket channels and authorised guides, and verify current site access and museum arrangements. Heat, dust and busy roads make water, sun protection and careful crossing essential. Start early for exposed archaeological areas. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Cairo & Giza is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Pharaonic Giza monuments, Fatimid and Mamluk mosques, Ottoman homes and Coptic churches. The built landscape around Cairo & Giza includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nCairo is a layered metropolis beside the Nile, with Pharaonic, Coptic Christian, Islamic and modern districts. Historic Cairo grew as a centre of trade, learning and religious life; mosques, madrasas, hammams, churches and markets remain integrated into active neighbourhoods. Giza’s pyramids lie on the desert edge beyond the dense city, so the archaeological plateau and urban Cairo are connected but distinct experiences. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Cairo & Giza is best understood through dishes and products actually associated with this destination or its surrounding region: Koshari (lentil, rice & pasta dish), Ful Medames, Ta'ameya (Egyptian falafel), Kunafa. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Cairo is a layered metropolis beside the Nile, with Pharaonic, Coptic Christian, Islamic and modern districts. Historic Cairo grew as a centre of trade, learning and religious life; mosques, madrasas, hammams, churches and markets remain integrated into active neighbourhoods. Giza’s pyramids lie on the desert edge beyond the dense city, so the archaeological plateau and urban Cairo are connected but distinct experiences. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Nile corridor, desert fringes, wetlands, urban parks, birds, fish and desert-adapted species. The main ecological setting is specific to Cairo & Giza: Lower Egypt — Egypt. Egypt is mostly desert, with the Nile Valley and Delta forming a narrow corridor of dense settlement and cultivation. The Red Sea coast, Sinai mountains, Western Desert oases and Mediterranean shore provide very different environments. Summer heat can be extreme, and distances between archaeological sites are long. Visitors should plan water, shade, transport and site access carefully, especially away from major cities.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect prayer spaces, homes and working markets, and ask before photographing people. Do not touch or climb on ancient masonry, buy antiquities or accept unofficial access offers. Historic Cairo’s streets are living commercial and residential spaces, so support local businesses without blocking doorways or workshops.",
    "carsAndIndustry": "Regional industries and livelihoods around Cairo & Giza include Government, trade, manufacturing, transport, education, media, construction and tourism. These activities are linked to the area's physical setting and transport connections: Lower Egypt — Egypt. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes agriculture, tourism, manufacturing, energy, construction, services and revenue connected to the Suez Canal. Most residents live near the Nile Valley and Delta, where land and water pressure are intense. Population growth, urban expansion, employment, education and the management of water resources are major long-term questions. Conditions in Cairo, Alexandria, Upper Egypt and the desert frontier differ considerably. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Cairo & Giza.",
    "developmentAndEconomy": "The regional economy of Cairo & Giza is shaped by Government, trade, manufacturing, transport, education, media, construction and tourism. Treat Giza and central Cairo as separate visits and allow time for traffic. At major monuments use official ticket channels and authorised guides, and verify current site access and museum arrangements. Heat, dust and busy roads make water, sun protection and careful crossing essential. Start early for exposed archaeological areas. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes agriculture, tourism, manufacturing, energy, construction, services and revenue connected to the Suez Canal. Most residents live near the Nile Valley and Delta, where land and water pressure are intense. Population growth, urban expansion, employment, education and the management of water resources are major long-term questions. Conditions in Cairo, Alexandria, Upper Egypt and the desert frontier differ considerably. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Cairo & Giza.",
    "peopleAndSociety": "The people and community life of Cairo & Giza reflect Arabic-speaking metropolitan communities, religious institutions, education and family networks. Cairo is a layered metropolis beside the Nile, with Pharaonic, Coptic Christian, Islamic and modern districts. Historic Cairo grew as a centre of trade, learning and religious life; mosques, madrasas, hammams, churches and markets remain integrated into active neighbourhoods. Giza’s pyramids lie on the desert edge beyond the dense city, so the archaeological plateau and urban Cairo are connected but distinct experiences.\n\nArabic is the official language, and Egyptian Arabic is widely understood across the Arab world through film, music and television. Coptic Christian traditions, Islamic scholarship, Nubian languages and regional customs add to the country’s cultural range. Food includes ful medames, koshari, molokhia, breads and grilled dishes, with local ingredients and serving styles varying by place and season. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Ramadan lanterns, Eid, Coptic Christian festivals, Sufi celebrations and traditional music. These practices belong to the wider local cultural landscape of Cairo & Giza, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nArabic is the official language, and Egyptian Arabic is widely understood across the Arab world through film, music and television. Coptic Christian traditions, Islamic scholarship, Nubian languages and regional customs add to the country’s cultural range. Food includes ful medames, koshari, molokhia, breads and grilled dishes, with local ingredients and serving styles varying by place and season. Respect prayer spaces, homes and working markets, and ask before photographing people. Do not touch or climb on ancient masonry, buy antiquities or accept unofficial access offers. Historic Cairo’s streets are living commercial and residential spaces, so support local businesses without blocking doorways or workshops. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Cairo & Giza Koshari (lentil",
      "Cairo & Giza regional cuisine market",
      "Lower Egypt — Egypt local food"
    ],
    "houseQueries": [
      "Cairo & Giza local traditional architecture",
      "Lower Egypt — Egypt historic buildings houses",
      "Cairo & Giza traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Historic Cairo",
        "url": "https://whc.unesco.org/en/list/89/"
      }
    ]
  },
  "new-york": {
    "countryName": "United States",
    "formation": "New York City grew from a Dutch colonial port into a major immigration gateway and financial, cultural and media centre. Its five boroughs have distinct histories, from Manhattan’s dense commercial core to Brooklyn’s neighbourhoods, Queens’ linguistic diversity, the Bronx’s music history and Staten Island’s suburban and maritime landscapes. The city’s skyline is visible, but its identity is built at street level.\n\nRegional position: New York — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest. In New York City, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: New York City has very low seismic risk (occasional minor tremors like 2024 New Jersey M4.8), whereas the US West Coast and Alaska experience major Ring of Fire earthquakes (e.g., 1906 San Francisco, 1964 Alaska M9.2). That background should not be mistaken for a precise forecast for New York City; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the subway and walking for most central routes, but group activities by borough to avoid unnecessary cross-city travel. Timed tickets are common at observation decks and major museums. Weather affects ferry and outdoor plans, and peak commuting hours can make trains crowded; check service notices and official venue pages. For New York City, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Hudson and East Rivers, New York Harbor, Atlantic beaches, tidal marshes and estuaries. The waterscape belongs to New York — United States, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the subway and walking for most central routes, but group activities by borough to avoid unnecessary cross-city travel. Timed tickets are common at observation decks and major museums. Weather affects ferry and outdoor plans, and peak commuting hours can make trains crowded; check service notices and official venue pages. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where New York City is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Brownstones, cast-iron lofts, Beaux-Arts buildings, Art Deco towers and contemporary skyscrapers. The built landscape around New York City includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nNew York City grew from a Dutch colonial port into a major immigration gateway and financial, cultural and media centre. Its five boroughs have distinct histories, from Manhattan’s dense commercial core to Brooklyn’s neighbourhoods, Queens’ linguistic diversity, the Bronx’s music history and Staten Island’s suburban and maritime landscapes. The city’s skyline is visible, but its identity is built at street level. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of New York City is best understood through dishes and products actually associated with this destination or its surrounding region: New York-style pizza slice, Bagels with lox & cream cheese, Pastrami on rye, Cheesecake. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. New York City grew from a Dutch colonial port into a major immigration gateway and financial, cultural and media centre. Its five boroughs have distinct histories, from Manhattan’s dense commercial core to Brooklyn’s neighbourhoods, Queens’ linguistic diversity, the Bronx’s music history and Staten Island’s suburban and maritime landscapes. The city’s skyline is visible, but its identity is built at street level. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Jamaica Bay, Central Park, Pelham Bay, salt marshes, migratory birds and coastal species. The main ecological setting is specific to New York City: New York — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Treat neighbourhoods as homes rather than attractions. Ask before photographing residents, avoid blocking sidewalks and do not trespass on rooftops or transit property for views. Respect park rules, use marked crossings and support local food businesses beyond the most famous tourist blocks.",
    "carsAndIndustry": "Regional industries and livelihoods around New York City include Finance, media, technology, health, education, fashion, culture, logistics and tourism. These activities are linked to the area's physical setting and transport connections: New York — United States. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of New York City.",
    "developmentAndEconomy": "The regional economy of New York City is shaped by Finance, media, technology, health, education, fashion, culture, logistics and tourism. Use the subway and walking for most central routes, but group activities by borough to avoid unnecessary cross-city travel. Timed tickets are common at observation decks and major museums. Weather affects ferry and outdoor plans, and peak commuting hours can make trains crowded; check service notices and official venue pages. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around New York City.",
    "peopleAndSociety": "The people and community life of New York City reflect Multilingual boroughs shaped by migration, long-standing communities and different local histories. New York City grew from a Dutch colonial port into a major immigration gateway and financial, cultural and media centre. Its five boroughs have distinct histories, from Manhattan’s dense commercial core to Brooklyn’s neighbourhoods, Queens’ linguistic diversity, the Bronx’s music history and Staten Island’s suburban and maritime landscapes. The city’s skyline is visible, but its identity is built at street level.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "West Indian American Day Carnival, Lunar New Year, Pride and neighbourhood street fairs. These practices belong to the wider local cultural landscape of New York City, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Treat neighbourhoods as homes rather than attractions. Ask before photographing residents, avoid blocking sidewalks and do not trespass on rooftops or transit property for views. Respect park rules, use marked crossings and support local food businesses beyond the most famous tourist blocks. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "New York City New York-style pizza slice",
      "New York City regional cuisine market",
      "New York — United States local food"
    ],
    "houseQueries": [
      "New York City local traditional architecture",
      "New York — United States historic buildings houses",
      "New York City traditional streets architecture"
    ]
  },
  "rio": {
    "countryName": "Brazil",
    "formation": "Rio de Janeiro occupies a dramatic setting between granite mountains, Atlantic beaches, forests and Guanabara Bay. Its history includes Portuguese colonial rule, slavery, imperial government and the growth of a modern Brazilian metropolis. Samba, Carnival and football are important symbols, but the city’s culture also comes from neighbourhood communities, Afro-Brazilian traditions and everyday life in its many districts.\n\nRegional position: Rio de Janeiro — Brazil. The Amazon rainforest is only one of Brazil’s major biomes: the Cerrado savanna, Atlantic Forest, Caatinga, Pantanal wetlands and southern grasslands are also essential. River systems, seasonal rainfall and land-use pressure affect travel and conservation. Iguazú Falls is shared with Argentina, while the broader Brazilian national story should be understood independently of this border destination. In Rio de Janeiro, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Sitting squarely in the middle of the South American tectonic plate, Brazil is one of the least seismically active large countries in the world, experiencing only rare minor intraplate tremors. That background should not be mistaken for a precise forecast for Rio de Janeiro; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPlan by zones—historic centre, South Zone beaches, Tijuca Forest and other districts—because traffic and topography make cross-city trips slow. Heat, heavy rain and steep trails affect outdoor activities. Use trusted transport, check official attraction and park information, and avoid displaying valuables in crowded public places. For Rio de Janeiro, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Guanabara Bay, Atlantic beaches, lagoons, Tijuca watershed and coastal waterways. The waterscape belongs to Rio de Janeiro — Brazil, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPlan by zones—historic centre, South Zone beaches, Tijuca Forest and other districts—because traffic and topography make cross-city trips slow. Heat, heavy rain and steep trails affect outdoor activities. Use trusted transport, check official attraction and park information, and avoid displaying valuables in crowded public places. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Rio de Janeiro is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Colonial churches, civic buildings, modernist landmarks and dense residential neighbourhoods. The built landscape around Rio de Janeiro includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nRio de Janeiro occupies a dramatic setting between granite mountains, Atlantic beaches, forests and Guanabara Bay. Its history includes Portuguese colonial rule, slavery, imperial government and the growth of a modern Brazilian metropolis. Samba, Carnival and football are important symbols, but the city’s culture also comes from neighbourhood communities, Afro-Brazilian traditions and everyday life in its many districts. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Rio de Janeiro is best understood through dishes and products actually associated with this destination or its surrounding region: Feijoada (black bean stew), Pão de Queijo (cheese bread), Churrasco BBQ, Açaí bowls & Caipirinha. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Rio de Janeiro occupies a dramatic setting between granite mountains, Atlantic beaches, forests and Guanabara Bay. Its history includes Portuguese colonial rule, slavery, imperial government and the growth of a modern Brazilian metropolis. Samba, Carnival and football are important symbols, but the city’s culture also comes from neighbourhood communities, Afro-Brazilian traditions and everyday life in its many districts. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Atlantic Forest fragments, Tijuca slopes, bromeliads, birds, monkeys and endemic plants. The main ecological setting is specific to Rio de Janeiro: Rio de Janeiro — Brazil. The Amazon rainforest is only one of Brazil’s major biomes: the Cerrado savanna, Atlantic Forest, Caatinga, Pantanal wetlands and southern grasslands are also essential. River systems, seasonal rainfall and land-use pressure affect travel and conservation. Iguazú Falls is shared with Argentina, while the broader Brazilian national story should be understood independently of this border destination.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect residents in favelas and never enter a community tour without a credible local organisation and clear consent. Do not leave belongings unattended on beaches, avoid feeding wildlife and use marked forest trails. Carnival and public events are community traditions, not permission to photograph anyone without consent.",
    "carsAndIndustry": "Regional industries and livelihoods around Rio de Janeiro include Tourism, oil and gas services, port activity, media, culture, education and retail. These activities are linked to the area's physical setting and transport connections: Rio de Janeiro — Brazil. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nBrazil is highly urbanised and socially diverse. Its economy spans agriculture, mining, manufacturing, energy, finance, digital services and a large domestic market. Inequality, land concentration, access to public services, deforestation and the rights of Indigenous peoples are persistent policy questions. Conditions vary sharply between metropolitan areas, rural regions and remote Amazonian communities, so national averages cannot stand in for local experience. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Rio de Janeiro.",
    "developmentAndEconomy": "The regional economy of Rio de Janeiro is shaped by Tourism, oil and gas services, port activity, media, culture, education and retail. Plan by zones—historic centre, South Zone beaches, Tijuca Forest and other districts—because traffic and topography make cross-city trips slow. Heat, heavy rain and steep trails affect outdoor activities. Use trusted transport, check official attraction and park information, and avoid displaying valuables in crowded public places. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nBrazil is highly urbanised and socially diverse. Its economy spans agriculture, mining, manufacturing, energy, finance, digital services and a large domestic market. Inequality, land concentration, access to public services, deforestation and the rights of Indigenous peoples are persistent policy questions. Conditions vary sharply between metropolitan areas, rural regions and remote Amazonian communities, so national averages cannot stand in for local experience. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Rio de Janeiro.",
    "peopleAndSociety": "The people and community life of Rio de Janeiro reflect Afro-Brazilian, Indigenous, Portuguese and migrant histories, samba schools and neighbourhood life. Rio de Janeiro occupies a dramatic setting between granite mountains, Atlantic beaches, forests and Guanabara Bay. Its history includes Portuguese colonial rule, slavery, imperial government and the growth of a modern Brazilian metropolis. Samba, Carnival and football are important symbols, but the city’s culture also comes from neighbourhood communities, Afro-Brazilian traditions and everyday life in its many districts.\n\nPortuguese is the national language, while Indigenous languages and immigrant languages remain part of the cultural landscape. Brazilian music includes samba, choro, bossa nova, forró, sertanejo, funk and many local traditions; none represents the whole country. Cuisine reflects Indigenous foods, African culinary knowledge, Portuguese colonial history and later immigration. Regional dishes and accents can change dramatically across such a large territory. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Carnival, samba-school rehearsals, Festa de Iemanjá and June festivals. These practices belong to the wider local cultural landscape of Rio de Janeiro, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nPortuguese is the national language, while Indigenous languages and immigrant languages remain part of the cultural landscape. Brazilian music includes samba, choro, bossa nova, forró, sertanejo, funk and many local traditions; none represents the whole country. Cuisine reflects Indigenous foods, African culinary knowledge, Portuguese colonial history and later immigration. Regional dishes and accents can change dramatically across such a large territory. Respect residents in favelas and never enter a community tour without a credible local organisation and clear consent. Do not leave belongings unattended on beaches, avoid feeding wildlife and use marked forest trails. Carnival and public events are community traditions, not permission to photograph anyone without consent. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Rio de Janeiro Feijoada (black bean stew)",
      "Rio de Janeiro regional cuisine market",
      "Rio de Janeiro — Brazil local food"
    ],
    "houseQueries": [
      "Rio de Janeiro local traditional architecture",
      "Rio de Janeiro — Brazil historic buildings houses",
      "Rio de Janeiro traditional streets architecture"
    ]
  },
  "sidney": {
    "countryName": "Australia",
    "formation": "Sydney’s harbour is a natural drowned river valley with deep inlets and headlands, and it has been central to the city’s development as a port. The city stands on Gadigal and other Aboriginal lands, with deep Indigenous histories predating British colonisation in 1788. The Opera House and Harbour Bridge are modern landmarks, but coastal walks, suburbs and cultural centres reveal a much larger urban region.\n\nRegional position: New South Wales — Australia. The continent includes tropical monsoon landscapes in the north, temperate forests in the southeast, alpine areas in the southeast and Tasmania, dry interior deserts and extensive reef systems. The Great Barrier Reef is a connected marine ecosystem, not simply a collection of beach stops. Summer heat, bushfire conditions, long driving distances and limited services in remote areas make route planning and water preparation essential. In Sydney, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Located inside the Indo-Australian plate, Australia has low seismicity overall, with occasional moderate intraplate quakes such as Newcastle (1989, M5.6) and Woods Point (2021, M5.9). That background should not be mistaken for a precise forecast for Sydney; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe harbour, central business district, beaches and Blue Mountains are separate zones. Use ferries for harbour connections and check beach flags and surf conditions before swimming. UV exposure can be strong even on mild days; use sun protection and follow lifeguard instructions. Allow extra time for rail or road trips beyond the city. For Sydney, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Sydney Harbour, Parramatta River, ocean beaches, coastal lagoons and harbour coves. The waterscape belongs to New South Wales — Australia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe harbour, central business district, beaches and Blue Mountains are separate zones. Use ferries for harbour connections and check beach flags and surf conditions before swimming. UV exposure can be strong even on mild days; use sun protection and follow lifeguard instructions. Allow extra time for rail or road trips beyond the city. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Sydney is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Colonial sandstone, Victorian terraces, Federation houses and contemporary waterfront buildings. The built landscape around Sydney includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nSydney’s harbour is a natural drowned river valley with deep inlets and headlands, and it has been central to the city’s development as a port. The city stands on Gadigal and other Aboriginal lands, with deep Indigenous histories predating British colonisation in 1788. The Opera House and Harbour Bridge are modern landmarks, but coastal walks, suburbs and cultural centres reveal a much larger urban region. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Sydney is best understood through dishes and products actually associated with this destination or its surrounding region: Flat White coffee, Sydney Rock Oysters, Meat Pies, Pavlova. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Sydney’s harbour is a natural drowned river valley with deep inlets and headlands, and it has been central to the city’s development as a port. The city stands on Gadigal and other Aboriginal lands, with deep Indigenous histories predating British colonisation in 1788. The Opera House and Harbour Bridge are modern landmarks, but coastal walks, suburbs and cultural centres reveal a much larger urban region. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Eucalyptus woodland, heathland, wetlands, cockatoos, lorikeets and marine habitats. The main ecological setting is specific to Sydney: New South Wales — Australia. The continent includes tropical monsoon landscapes in the north, temperate forests in the southeast, alpine areas in the southeast and Tasmania, dry interior deserts and extensive reef systems. The Great Barrier Reef is a connected marine ecosystem, not simply a collection of beach stops. Summer heat, bushfire conditions, long driving distances and limited services in remote areas make route planning and water preparation essential.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Swim between red and yellow flags, never enter closed beaches and keep a safe distance from cliff edges. Respect Aboriginal cultural sites and do not remove shells or rocks from protected areas. Keep harbour and coastal litter out of the water and support local businesses in neighbourhood centres.",
    "carsAndIndustry": "Regional industries and livelihoods around Sydney include Finance, education, technology, media, health, port logistics, tourism and professional services. These activities are linked to the area's physical setting and transport connections: New South Wales — Australia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nAustralia’s population is concentrated in coastal cities, while the interior contains vast areas with low population density. Migration has shaped contemporary urban life, and First Nations communities remain culturally and politically distinct rather than forming one single group. The economy combines services, education, mining, agriculture, energy and advanced industries. Regional housing, water access, fire risk and the distance between communities are important factors in public policy. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Sydney.",
    "developmentAndEconomy": "The regional economy of Sydney is shaped by Finance, education, technology, media, health, port logistics, tourism and professional services. The harbour, central business district, beaches and Blue Mountains are separate zones. Use ferries for harbour connections and check beach flags and surf conditions before swimming. UV exposure can be strong even on mild days; use sun protection and follow lifeguard instructions. Allow extra time for rail or road trips beyond the city. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nAustralia’s population is concentrated in coastal cities, while the interior contains vast areas with low population density. Migration has shaped contemporary urban life, and First Nations communities remain culturally and politically distinct rather than forming one single group. The economy combines services, education, mining, agriculture, energy and advanced industries. Regional housing, water access, fire risk and the distance between communities are important factors in public policy. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Sydney.",
    "peopleAndSociety": "The people and community life of Sydney reflect Aboriginal and Torres Strait Islander histories alongside a highly multicultural urban population. Sydney’s harbour is a natural drowned river valley with deep inlets and headlands, and it has been central to the city’s development as a port. The city stands on Gadigal and other Aboriginal lands, with deep Indigenous histories predating British colonisation in 1788. The Opera House and Harbour Bridge are modern landmarks, but coastal walks, suburbs and cultural centres reveal a much larger urban region.\n\nAustralian English includes local expressions, but hundreds of languages are spoken, including Aboriginal and Torres Strait Islander languages and languages brought by migration. Food culture varies from seafood and bush foods to Mediterranean, East and South Asian influences. Sport, outdoor recreation, music festivals and community events are visible parts of public life, but local experience differs between major cities, remote communities and the tropics. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Vivid Sydney, Lunar New Year, Aboriginal cultural events and surf-club traditions. These practices belong to the wider local cultural landscape of Sydney, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nAustralian English includes local expressions, but hundreds of languages are spoken, including Aboriginal and Torres Strait Islander languages and languages brought by migration. Food culture varies from seafood and bush foods to Mediterranean, East and South Asian influences. Sport, outdoor recreation, music festivals and community events are visible parts of public life, but local experience differs between major cities, remote communities and the tropics. Swim between red and yellow flags, never enter closed beaches and keep a safe distance from cliff edges. Respect Aboriginal cultural sites and do not remove shells or rocks from protected areas. Keep harbour and coastal litter out of the water and support local businesses in neighbourhood centres. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Sydney Flat White coffee",
      "Sydney regional cuisine market",
      "New South Wales — Australia local food"
    ],
    "houseQueries": [
      "Sydney local traditional architecture",
      "New South Wales — Australia historic buildings houses",
      "Sydney traditional streets architecture"
    ]
  },
  "seul": {
    "countryName": "South Korea",
    "formation": "Seoul developed along the Han River and became the capital of Joseon in the fourteenth century. Palace compounds, city walls and Confucian institutions sit alongside Japanese-colonial-era buildings, post-war reconstruction and contemporary high-rise districts. The city’s rapid transformation after the Korean War is visible in its transport, housing and commercial architecture, but historic neighbourhoods remain active communities.\n\nRegional position: Capital Area — South Korea. The peninsula is mountainous, with dense urban corridors, river basins, forested ranges and a long coastline. Jeju is a volcanic island with lava tubes and a distinct regional culture. Summer monsoon rainfall and humid heat contrast with cold winters, while hiking areas can be steep. Public transport is highly developed between major cities, but rural and island routes require checking schedules and weather. In Seoul, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: South Korea has relatively low seismicity compared to Japan, though minor-to-moderate intraplate quakes occur, including Gyeongju (2016, M5.8) and Pohang (2017, M5.4). That background should not be mistaken for a precise forecast for Seoul; exposure changes with local ground conditions, slope, distance from water and building design.\n\nUse the subway to connect separate districts and avoid trying to cross the city repeatedly in one day. Palace hours, museum schedules and seasonal garden access vary. Hills and mountain trails can be steep, while summer heat and winter cold are significant. Check local service updates and follow queueing norms on public transport. For Seoul, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Han River, Cheonggyecheon, river islands, tributaries and urban waterways. The waterscape belongs to Capital Area — South Korea, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nUse the subway to connect separate districts and avoid trying to cross the city repeatedly in one day. Palace hours, museum schedules and seasonal garden access vary. Hills and mountain trails can be steep, while summer heat and winter cold are significant. Check local service updates and follow queueing norms on public transport. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Seoul is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Joseon palaces, hanok houses, Buddhist temples, post-war apartments and contemporary towers. The built landscape around Seoul includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nSeoul developed along the Han River and became the capital of Joseon in the fourteenth century. Palace compounds, city walls and Confucian institutions sit alongside Japanese-colonial-era buildings, post-war reconstruction and contemporary high-rise districts. The city’s rapid transformation after the Korean War is visible in its transport, housing and commercial architecture, but historic neighbourhoods remain active communities. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Seoul is best understood through dishes and products actually associated with this destination or its surrounding region: Korean BBQ (Samgyeopsal), Bibimbap, Tteokbokki & Kimchi Jjigae, Bingsu shaved ice. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Seoul developed along the Han River and became the capital of Joseon in the fourteenth century. Palace compounds, city walls and Confucian institutions sit alongside Japanese-colonial-era buildings, post-war reconstruction and contemporary high-rise districts. The city’s rapid transformation after the Korean War is visible in its transport, housing and commercial architecture, but historic neighbourhoods remain active communities. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Bukhansan, green belts, palace gardens, restored streams, birds and forest species. The main ecological setting is specific to Seoul: Capital Area — South Korea. The peninsula is mountainous, with dense urban corridors, river basins, forested ranges and a long coastline. Jeju is a volcanic island with lava tubes and a distinct regional culture. Summer monsoon rainfall and humid heat contrast with cold winters, while hiking areas can be steep. Public transport is highly developed between major cities, but rural and island routes require checking schedules and weather.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect quiet residential areas such as traditional hanok neighbourhoods, and do not enter private courtyards for photos. Ask before photographing vendors and residents. At palaces and memorials, follow posted rules and treat the sites as places of cultural memory rather than props.",
    "carsAndIndustry": "Regional industries and livelihoods around Seoul include Technology, electronics, finance, education, media, retail, government and cultural exports. These activities are linked to the area's physical setting and transport connections: Capital Area — South Korea. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe country’s economy is built around export-oriented manufacturing, semiconductors, vehicles, shipbuilding, batteries, services and digital technology. Education and urban housing are prominent social issues, alongside low fertility, population ageing and the concentration of work in the Seoul metropolitan area. Busan, Daegu, Gwangju, Daejeon and Jeju have different economic and cultural roles, and the capital is not a complete picture of the country. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Seoul.",
    "developmentAndEconomy": "The regional economy of Seoul is shaped by Technology, electronics, finance, education, media, retail, government and cultural exports. Use the subway to connect separate districts and avoid trying to cross the city repeatedly in one day. Palace hours, museum schedules and seasonal garden access vary. Hills and mountain trails can be steep, while summer heat and winter cold are significant. Check local service updates and follow queueing norms on public transport. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe country’s economy is built around export-oriented manufacturing, semiconductors, vehicles, shipbuilding, batteries, services and digital technology. Education and urban housing are prominent social issues, alongside low fertility, population ageing and the concentration of work in the Seoul metropolitan area. Busan, Daegu, Gwangju, Daejeon and Jeju have different economic and cultural roles, and the capital is not a complete picture of the country. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Seoul.",
    "peopleAndSociety": "The people and community life of Seoul reflect Korean-speaking capital region with internal migration, international residents and varied districts. Seoul developed along the Han River and became the capital of Joseon in the fourteenth century. Palace compounds, city walls and Confucian institutions sit alongside Japanese-colonial-era buildings, post-war reconstruction and contemporary high-rise districts. The city’s rapid transformation after the Korean War is visible in its transport, housing and commercial architecture, but historic neighbourhoods remain active communities.\n\nKorean is the national language, written with Hangul, and regional dialects carry local identity. Food traditions include fermented vegetables, rice, soups, grilled dishes and regional specialities; the well-known restaurant culture sits alongside home cooking and market food. K-pop, film, television and gaming have international reach, but traditional music, craft, literature and local festivals are also part of cultural life. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Chuseok, Seollal, lantern festivals, palace ceremonies and neighbourhood market traditions. These practices belong to the wider local cultural landscape of Seoul, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nKorean is the national language, written with Hangul, and regional dialects carry local identity. Food traditions include fermented vegetables, rice, soups, grilled dishes and regional specialities; the well-known restaurant culture sits alongside home cooking and market food. K-pop, film, television and gaming have international reach, but traditional music, craft, literature and local festivals are also part of cultural life. Respect quiet residential areas such as traditional hanok neighbourhoods, and do not enter private courtyards for photos. Ask before photographing vendors and residents. At palaces and memorials, follow posted rules and treat the sites as places of cultural memory rather than props. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Seoul Korean BBQ (Samgyeopsal)",
      "Seoul regional cuisine market",
      "Capital Area — South Korea local food"
    ],
    "houseQueries": [
      "Seoul local traditional architecture",
      "Capital Area — South Korea historic buildings houses",
      "Seoul traditional streets architecture"
    ]
  },
  "prag": {
    "countryName": "Czechia",
    "formation": "Prague developed around the Vltava River and became a political and cultural centre of the Bohemian kingdom and later the Habsburg lands. Gothic, Renaissance, Baroque and modern architecture coexist in the historic centre, while twentieth-century events—from the founding of Czechoslovakia to Nazi occupation, communist rule and the Velvet Revolution—shaped its civic identity.\n\nRegional position: Bohemia — Czechia. The country is mostly a basin and upland landscape surrounded by mountain ranges rather than a high alpine state. Bohemian Switzerland, the Krkonoše, Moravian karst areas and South Moravian vineyards illustrate the variety. River valleys shaped historic trade routes and city locations. Visitors can use regional rail and buses to reach many towns, but rural hiking routes require attention to marked paths and seasonal weather. In Prague, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Czechia is seismically quiet; only minor earthquake swarms occur occasionally near the western Cheb basin (typically under M4.5). That background should not be mistaken for a precise forecast for Prague; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe Old Town, Castle district and Malá Strana are walkable but involve steep streets and cobbles. Use trams for longer connections and check official museum or castle ticket information. Crowds gather around the Charles Bridge and central squares; quieter visits are possible early in the day or by exploring beyond the main tourist corridor. For Prague, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Vltava River, river islands, embankments, streams and historic mill channels; inland city. The waterscape belongs to Bohemia — Czechia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe Old Town, Castle district and Malá Strana are walkable but involve steep streets and cobbles. Use trams for longer connections and check official museum or castle ticket information. Crowds gather around the Charles Bridge and central squares; quieter visits are possible early in the day or by exploring beyond the main tourist corridor. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Prague is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Romanesque and Gothic churches, Renaissance courtyards, Baroque palaces, Art Nouveau and Cubism. The built landscape around Prague includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nPrague developed around the Vltava River and became a political and cultural centre of the Bohemian kingdom and later the Habsburg lands. Gothic, Renaissance, Baroque and modern architecture coexist in the historic centre, while twentieth-century events—from the founding of Czechoslovakia to Nazi occupation, communist rule and the Velvet Revolution—shaped its civic identity. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Prague is best understood through dishes and products actually associated with this destination or its surrounding region: Svíčková (beef in cream sauce), Goulash with bread dumplings, Trdelník chimney cake, Czech pilsner. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Prague developed around the Vltava River and became a political and cultural centre of the Bohemian kingdom and later the Habsburg lands. Gothic, Renaissance, Baroque and modern architecture coexist in the historic centre, while twentieth-century events—from the founding of Czechoslovakia to Nazi occupation, communist rule and the Velvet Revolution—shaped its civic identity. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Stromovka, wooded hills, river corridors, urban birds, bats, insects and native plants. The main ecological setting is specific to Prague: Bohemia — Czechia. The country is mostly a basin and upland landscape surrounded by mountain ranges rather than a high alpine state. Bohemian Switzerland, the Krkonoše, Moravian karst areas and South Moravian vineyards illustrate the variety. River valleys shaped historic trade routes and city locations. Visitors can use regional rail and buses to reach many towns, but rural hiking routes require attention to marked paths and seasonal weather.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect residential buildings and quiet hours, do not feed urban wildlife and avoid unlicensed currency exchange or tour offers. Stay off restricted parts of monuments and bridges. Prague is more than a nightlife destination; local theatres, markets and neighbourhood cafés offer a fuller picture.",
    "carsAndIndustry": "Regional industries and livelihoods around Prague include Tourism, public administration, education, technology, engineering, manufacturing and creative work. These activities are linked to the area's physical setting and transport connections: Bohemia — Czechia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nCzechia’s economy is closely linked to European manufacturing and trade, with automotive production, engineering, services, technology and tourism playing important roles. Prague has a different economic profile from smaller industrial towns and rural regions. Public debate often concerns housing affordability, transport connections, energy security and the country’s place in the European Union. The country is landlocked, so cross-border rail and road links are important to daily mobility. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Prague.",
    "developmentAndEconomy": "The regional economy of Prague is shaped by Tourism, public administration, education, technology, engineering, manufacturing and creative work. The Old Town, Castle district and Malá Strana are walkable but involve steep streets and cobbles. Use trams for longer connections and check official museum or castle ticket information. Crowds gather around the Charles Bridge and central squares; quieter visits are possible early in the day or by exploring beyond the main tourist corridor. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nCzechia’s economy is closely linked to European manufacturing and trade, with automotive production, engineering, services, technology and tourism playing important roles. Prague has a different economic profile from smaller industrial towns and rural regions. Public debate often concerns housing affordability, transport connections, energy security and the country’s place in the European Union. The country is landlocked, so cross-border rail and road links are important to daily mobility. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Prague.",
    "peopleAndSociety": "The people and community life of Prague reflect Czech language, literature, university life, Jewish and German-speaking histories and Bohemian heritage. Prague developed around the Vltava River and became a political and cultural centre of the Bohemian kingdom and later the Habsburg lands. Gothic, Renaissance, Baroque and modern architecture coexist in the historic centre, while twentieth-century events—from the founding of Czechoslovakia to Nazi occupation, communist rule and the Velvet Revolution—shaped its civic identity.\n\nCzech is a West Slavic language, and regional dialects and local customs persist despite the country’s compact size. Czech literature, classical music, theatre, puppetry, glassmaking and beer culture are internationally recognised, but everyday cultural life is not limited to Prague. Moravian folk music and wine traditions, for example, have a different character from the capital’s historic cafés and concert halls. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Christmas and Easter markets, Prague Spring, neighbourhood events and café culture. These practices belong to the wider local cultural landscape of Prague, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCzech is a West Slavic language, and regional dialects and local customs persist despite the country’s compact size. Czech literature, classical music, theatre, puppetry, glassmaking and beer culture are internationally recognised, but everyday cultural life is not limited to Prague. Moravian folk music and wine traditions, for example, have a different character from the capital’s historic cafés and concert halls. Respect residential buildings and quiet hours, do not feed urban wildlife and avoid unlicensed currency exchange or tour offers. Stay off restricted parts of monuments and bridges. Prague is more than a nightlife destination; local theatres, markets and neighbourhood cafés offer a fuller picture. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Prague Svíčková (beef in cream sauce)",
      "Prague regional cuisine market",
      "Bohemia — Czechia local food"
    ],
    "houseQueries": [
      "Prague local traditional architecture",
      "Bohemia — Czechia historic buildings houses",
      "Prague traditional streets architecture"
    ]
  },
  "dubrovnik": {
    "countryName": "Croatia",
    "formation": "Dubrovnik, historically Ragusa, was a maritime republic whose prosperity relied on diplomacy, shipping and trade across the Adriatic and Mediterranean. Its walls and stone streets are not merely a film set: they enclose a living historic city with churches, homes, shops and municipal services. The 1990s war left damage that has since been repaired, but memory of the siege remains part of local history.\n\nRegional position: Dalmatia — Croatia. Croatia’s geography combines a long karst coastline, hundreds of islands, the Dinaric Alps, forested national parks and the Pannonian lowlands. The coast is dry and sunny in summer, while inland winters can be colder and snowier. Limestone landscapes create caves, sinkholes and clear rivers, making water protection and marked trail use particularly important in national parks. In Dubrovnik, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Croatia lies in an active Mediterranean seismic zone. Notable quakes include Dubrovnik (1667, devastating historic quake), Zagreb (2020, M5.4), and Petrinja (2020, M6.4). That background should not be mistaken for a precise forecast for Dubrovnik; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe old town is compact but steep in places, and the city walls are exposed to sun and crowds. Visit early or later in the day when possible, book timed attractions where required and consider ferries for nearby islands. Cruise-ship arrivals can make the historic centre especially busy, so allow flexibility and avoid overloading a short stop. For Dubrovnik, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Southern Adriatic coast, Elaphiti Islands, small coves and harbour waters. The waterscape belongs to Dalmatia — Croatia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe old town is compact but steep in places, and the city walls are exposed to sun and crowds. Visit early or later in the day when possible, book timed attractions where required and consider ferries for nearby islands. Cruise-ship arrivals can make the historic centre especially busy, so allow flexibility and avoid overloading a short stop. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Dubrovnik is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Limestone city walls, monasteries, palaces, tiled roofs and narrow residential streets. The built landscape around Dubrovnik includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nDubrovnik, historically Ragusa, was a maritime republic whose prosperity relied on diplomacy, shipping and trade across the Adriatic and Mediterranean. Its walls and stone streets are not merely a film set: they enclose a living historic city with churches, homes, shops and municipal services. The 1990s war left damage that has since been repaired, but memory of the siege remains part of local history. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Dubrovnik is best understood through dishes and products actually associated with this destination or its surrounding region: Black Cuttlefish Risotto, Peka slow-cooked meat/octopus, Ston Oysters, Rožata custard. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Dubrovnik, historically Ragusa, was a maritime republic whose prosperity relied on diplomacy, shipping and trade across the Adriatic and Mediterranean. Its walls and stone streets are not merely a film set: they enclose a living historic city with churches, homes, shops and municipal services. The 1990s war left damage that has since been repaired, but memory of the siege remains part of local history. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Maquis shrubland, pine forests, rocky shores, seabirds and Mediterranean island ecosystems. The main ecological setting is specific to Dubrovnik: Dalmatia — Croatia. Croatia’s geography combines a long karst coastline, hundreds of islands, the Dinaric Alps, forested national parks and the Pannonian lowlands. The coast is dry and sunny in summer, while inland winters can be colder and snowier. Limestone landscapes create caves, sinkholes and clear rivers, making water protection and marked trail use particularly important in national parks.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Keep voices low in narrow residential lanes, do not sit on doorsteps or block entrances, and follow rules for the walls and heritage buildings. Choose locally run accommodation and restaurants where possible. The old town is a protected heritage place and a neighbourhood; visitor behaviour affects residents as well as monuments.",
    "carsAndIndustry": "Regional industries and livelihoods around Dubrovnik include Tourism, maritime services, hospitality, food businesses and heritage management. These activities are linked to the area's physical setting and transport connections: Dalmatia — Croatia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nTourism is important, especially along the Adriatic coast, but manufacturing, shipbuilding, food production, services, agriculture and technology also contribute to the economy. Seasonal work, regional depopulation and the gap between coastal and inland opportunities are ongoing issues. Public transport is strongest around larger cities and main routes; islands and smaller settlements require more careful ferry and bus planning. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Dubrovnik.",
    "developmentAndEconomy": "The regional economy of Dubrovnik is shaped by Tourism, maritime services, hospitality, food businesses and heritage management. The old town is compact but steep in places, and the city walls are exposed to sun and crowds. Visit early or later in the day when possible, book timed attractions where required and consider ferries for nearby islands. Cruise-ship arrivals can make the historic centre especially busy, so allow flexibility and avoid overloading a short stop. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nTourism is important, especially along the Adriatic coast, but manufacturing, shipbuilding, food production, services, agriculture and technology also contribute to the economy. Seasonal work, regional depopulation and the gap between coastal and inland opportunities are ongoing issues. Public transport is strongest around larger cities and main routes; islands and smaller settlements require more careful ferry and bus planning. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Dubrovnik.",
    "peopleAndSociety": "The people and community life of Dubrovnik reflect Dalmatian regional identity, Croatian language, maritime history and seasonal workers. Dubrovnik, historically Ragusa, was a maritime republic whose prosperity relied on diplomacy, shipping and trade across the Adriatic and Mediterranean. Its walls and stone streets are not merely a film set: they enclose a living historic city with churches, homes, shops and municipal services. The 1990s war left damage that has since been repaired, but memory of the siege remains part of local history.\n\nCroatian is a South Slavic language written in the Latin alphabet. The country’s cultural life includes klapa singing, tamburica music, lace-making, stonework, wine traditions and different regional cuisines. Istria has strong Mediterranean influences, Dalmatia is tied to the Adriatic, and Slavonia has a distinct inland food and music culture. A respectful visit recognises that historic centres are also residential neighbourhoods. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Feast of Saint Blaise, klapa singing, seafood cuisine and maritime events. These practices belong to the wider local cultural landscape of Dubrovnik, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCroatian is a South Slavic language written in the Latin alphabet. The country’s cultural life includes klapa singing, tamburica music, lace-making, stonework, wine traditions and different regional cuisines. Istria has strong Mediterranean influences, Dalmatia is tied to the Adriatic, and Slavonia has a distinct inland food and music culture. A respectful visit recognises that historic centres are also residential neighbourhoods. Keep voices low in narrow residential lanes, do not sit on doorsteps or block entrances, and follow rules for the walls and heritage buildings. Choose locally run accommodation and restaurants where possible. The old town is a protected heritage place and a neighbourhood; visitor behaviour affects residents as well as monuments. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Dubrovnik Black Cuttlefish Risotto",
      "Dubrovnik regional cuisine market",
      "Dalmatia — Croatia local food"
    ],
    "houseQueries": [
      "Dubrovnik local traditional architecture",
      "Dalmatia — Croatia historic buildings houses",
      "Dubrovnik traditional streets architecture"
    ]
  },
  "amalfi": {
    "countryName": "Italy",
    "formation": "The Amalfi Coast is a cultural landscape, not a string of unrelated viewpoints. Towns such as Amalfi, Ravello and Positano developed around steep slopes, small harbours, terraced cultivation and maritime trade. The dramatic road follows a narrow coastal shelf, while historic stairways connect buildings to orchards and churches above the shore. The scenery is the result of both geology and long human adaptation: terraces, retaining walls and settlements make the difficult terrain usable.\n\nRegional position: Campania — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan. In Amalfi Coast, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Italy experiences frequent moderate-to-strong earthquakes along the Apennines and Sicily. Notable historical quakes include Messina (1908, M7.1), Irpinia (1980, M6.9), L'Aquila (2009, M6.3), and Central Italy/Amatrice (2016, M6.2). That background should not be mistaken for a precise forecast for Amalfi Coast; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPlan the coast by clusters rather than trying to stop at every village in one day. Road traffic can move slowly on the narrow coastal route, and buses may be crowded in peak periods; ferries can be a useful alternative when sea conditions and seasonal schedules permit. Stairs are common, so allow extra time if mobility is limited. Check local access rules, parking arrangements and boat timetables close to travel. For Amalfi Coast, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Tyrrhenian Sea, small coves, beaches and harbours separated by steep coastal cliffs. The waterscape belongs to Campania — Italy, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPlan the coast by clusters rather than trying to stop at every village in one day. Road traffic can move slowly on the narrow coastal route, and buses may be crowded in peak periods; ferries can be a useful alternative when sea conditions and seasonal schedules permit. Stairs are common, so allow extra time if mobility is limited. Check local access rules, parking arrangements and boat timetables close to travel. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Amalfi Coast is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Compact stone houses, stairways, vaulted passages, Amalfi Cathedral and Ravello villas. The built landscape around Amalfi Coast includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Amalfi Coast is a cultural landscape, not a string of unrelated viewpoints. Towns such as Amalfi, Ravello and Positano developed around steep slopes, small harbours, terraced cultivation and maritime trade. The dramatic road follows a narrow coastal shelf, while historic stairways connect buildings to orchards and churches above the shore. The scenery is the result of both geology and long human adaptation: terraces, retaining walls and settlements make the difficult terrain usable. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Amalfi Coast is best understood through dishes and products actually associated with this destination or its surrounding region: Scialatielli ai frutti di mare, Sfogliatella pastries, Caprese salad, Limoncello. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Amalfi Coast is a cultural landscape, not a string of unrelated viewpoints. Towns such as Amalfi, Ravello and Positano developed around steep slopes, small harbours, terraced cultivation and maritime trade. The dramatic road follows a narrow coastal shelf, while historic stairways connect buildings to orchards and churches above the shore. The scenery is the result of both geology and long human adaptation: terraces, retaining walls and settlements make the difficult terrain usable. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Mediterranean scrub, pine stands, marine habitats and terraced lemon groves. The main ecological setting is specific to Amalfi Coast: Campania — Italy. Italy stretches from the Alps to the Mediterranean islands and includes the Apennines, volcanic areas, fertile plains and long coastlines. The country has active volcanoes and seismic zones, so geology is part of both the landscape and planning. Historic centres are often best explored on foot, but summer heat, steep steps, limited-access zones and seasonal crowding affect how visitors should plan.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on marked paths and avoid climbing over terrace walls or entering private lemon groves without permission. Support small local businesses, keep noise low in residential lanes and do not leave litter on beaches or cliff paths. The coast’s built landscape is fragile: careless foot traffic can damage dry-stone walls and gardens that help prevent erosion.",
    "carsAndIndustry": "Regional industries and livelihoods around Amalfi Coast include Tourism, hospitality, restaurants, ferries, lemon growing, olive oil and small crafts. These activities are linked to the area's physical setting and transport connections: Campania — Italy. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Amalfi Coast.",
    "developmentAndEconomy": "The regional economy of Amalfi Coast is shaped by Tourism, hospitality, restaurants, ferries, lemon growing, olive oil and small crafts. Plan the coast by clusters rather than trying to stop at every village in one day. Road traffic can move slowly on the narrow coastal route, and buses may be crowded in peak periods; ferries can be a useful alternative when sea conditions and seasonal schedules permit. Stairs are common, so allow extra time if mobility is limited. Check local access rules, parking arrangements and boat timetables close to travel. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nItaly’s economy includes machinery, vehicles, fashion, food production, design, tourism, agriculture, finance and small specialist manufacturers. The industrial north and more agricultural or tourism-dependent parts of the south have different employment patterns. An ageing population, regional inequality, youth employment and pressures on historic urban centres are recurring policy issues. Family businesses and local production districts remain economically important. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Amalfi Coast.",
    "peopleAndSociety": "The people and community life of Amalfi Coast reflect Campania village identities, family businesses, fishing, farming and seasonal tourism. The Amalfi Coast is a cultural landscape, not a string of unrelated viewpoints. Towns such as Amalfi, Ravello and Positano developed around steep slopes, small harbours, terraced cultivation and maritime trade. The dramatic road follows a narrow coastal shelf, while historic stairways connect buildings to orchards and churches above the shore. The scenery is the result of both geology and long human adaptation: terraces, retaining walls and settlements make the difficult terrain usable.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Feast of Saint Andrew, religious processions, lemon cultivation and local food traditions. These practices belong to the wider local cultural landscape of Amalfi Coast, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nItalian is the national language, while regional languages and dialects—from Neapolitan and Sicilian to Sardinian and Friulian—reflect local histories. Food is highly regional: pasta shapes, breads, cheeses, cured meats, seafood and desserts differ from town to town. Art, opera, cinema, design and architecture are major parts of cultural life, but contemporary Italy also includes immigrant communities and changing urban cultures. Stay on marked paths and avoid climbing over terrace walls or entering private lemon groves without permission. Support small local businesses, keep noise low in residential lanes and do not leave litter on beaches or cliff paths. The coast’s built landscape is fragile: careless foot traffic can damage dry-stone walls and gardens that help prevent erosion. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Amalfi Coast Scialatielli ai frutti di mare",
      "Amalfi Coast regional cuisine market",
      "Campania — Italy local food"
    ],
    "houseQueries": [
      "Amalfi Coast local traditional architecture",
      "Campania — Italy historic buildings houses",
      "Amalfi Coast traditional streets architecture"
    ]
  },
  "galapagos": {
    "countryName": "Ecuador",
    "formation": "The Galápagos Islands are oceanic volcanic islands whose isolation helped produce a remarkable number of endemic species. Their ecosystems are not interchangeable with mainland Ecuador: marine currents, island age and habitat differences influence which animals and plants live where. The islands are also inhabited communities, and conservation rules shape travel, fishing, settlement and research.\n\nRegional position: Galápagos Province — Ecuador. Ecuador is crossed by the Andes, and the country’s four broad natural regions are unusually close together. The Galápagos are oceanic islands with endemic species and strict conservation needs; they are part of Ecuador, not a separate country. The mainland contains cloud forests, páramo grasslands, tropical lowlands and active volcanic terrain. Altitude changes can affect walking pace and temperature within a short journey. In Galápagos Islands, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Ecuador sits on the Pacific Ring of Fire with active subduction earthquakes (e.g., 1906 Ecuador–Colombia M8.8, 2016 Pedernales M7.8) and active Galápagos volcanoes like Sierra Negra and La Cumbre. That background should not be mistaken for a precise forecast for Galápagos Islands; exposure changes with local ground conditions, slope, distance from water and building design.\n\nMost visits are organised around licensed boats, designated visitor sites and guided land excursions. Routes and landing points are regulated and can change; confirm the itinerary with an authorised operator and the Galápagos National Park Directorate. Build extra time around flights and inter-island transfers, and do not assume every island can be visited independently. For Galápagos Islands, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Endemic giant tortoises, marine iguanas, finches, flightless cormorants and seabirds. The main ecological setting is specific to Galápagos Islands: Galápagos Province — Ecuador. Ecuador is crossed by the Andes, and the country’s four broad natural regions are unusually close together. The Galápagos are oceanic islands with endemic species and strict conservation needs; they are part of Ecuador, not a separate country. The mainland contains cloud forests, páramo grasslands, tropical lowlands and active volcanic terrain. Altitude changes can affect walking pace and temperature within a short journey.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on marked paths, keep the required distance from wildlife, never feed animals and do not remove natural materials. Biosecurity checks protect the islands from invasive species, so clean footwear and declare food or biological materials as instructed. Choose operators who follow park rules and contribute to local conservation.",
    "beachesAndIslands": "Pacific Ocean, sheltered bays, lava shores, mangroves and nutrient-rich marine currents. The waterscape belongs to Galápagos Province — Ecuador, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nMost visits are organised around licensed boats, designated visitor sites and guided land excursions. Routes and landing points are regulated and can change; confirm the itinerary with an authorised operator and the Galápagos National Park Directorate. Build extra time around flights and inter-island transfers, and do not assume every island can be visited independently. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Galápagos Islands is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Small port-town buildings, research facilities and low-impact visitor infrastructure. The built landscape around Galápagos Islands includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Galápagos Islands are oceanic volcanic islands whose isolation helped produce a remarkable number of endemic species. Their ecosystems are not interchangeable with mainland Ecuador: marine currents, island age and habitat differences influence which animals and plants live where. The islands are also inhabited communities, and conservation rules shape travel, fishing, settlement and research. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Galápagos Islands is best understood through dishes and products actually associated with this destination or its surrounding region: Fresh Ceviche, Encebollado fish stew, Bolón de verde (plantain dumplings). Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Galápagos Islands are oceanic volcanic islands whose isolation helped produce a remarkable number of endemic species. Their ecosystems are not interchangeable with mainland Ecuador: marine currents, island age and habitat differences influence which animals and plants live where. The islands are also inhabited communities, and conservation rules shape travel, fishing, settlement and research. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Galápagos Islands include Tourism, fisheries, conservation research, park services and local island businesses. These activities are linked to the area's physical setting and transport connections: Galápagos Province — Ecuador. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes oil, bananas, shrimp, flowers, cacao, tourism, manufacturing and services. The dollarised monetary system affects how the government responds to financial shocks because it does not issue a national currency. Social and economic conditions vary between Quito and other highland cities, the coast, rural communities and the Amazon. Indigenous languages, especially Kichwa and Shuar, are important parts of the country’s cultural and political landscape. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Galápagos Islands.",
    "developmentAndEconomy": "The regional economy of Galápagos Islands is shaped by Tourism, fisheries, conservation research, park services and local island businesses. Most visits are organised around licensed boats, designated visitor sites and guided land excursions. Routes and landing points are regulated and can change; confirm the itinerary with an authorised operator and the Galápagos National Park Directorate. Build extra time around flights and inter-island transfers, and do not assume every island can be visited independently. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes oil, bananas, shrimp, flowers, cacao, tourism, manufacturing and services. The dollarised monetary system affects how the government responds to financial shocks because it does not issue a national currency. Social and economic conditions vary between Quito and other highland cities, the coast, rural communities and the Amazon. Indigenous languages, especially Kichwa and Shuar, are important parts of the country’s cultural and political landscape. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Galápagos Islands.",
    "peopleAndSociety": "The people and community life of Galápagos Islands reflect Spanish-speaking Ecuadorian communities, long-established island families and conservation workers. The Galápagos Islands are oceanic volcanic islands whose isolation helped produce a remarkable number of endemic species. Their ecosystems are not interchangeable with mainland Ecuador: marine currents, island age and habitat differences influence which animals and plants live where. The islands are also inhabited communities, and conservation rules shape travel, fishing, settlement and research.\n\nSpanish is the most widely used language, but Ecuador’s constitution and communities recognise Indigenous languages and identities. Andean weaving, music and festivals differ from coastal food and maritime culture; Afro-Ecuadorian communities have influential traditions in Esmeraldas and the Chota Valley. Cacao, plantain, corn, potatoes, seafood and highland grains appear in many regional cuisines, with recipes tied to local ecology. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Conservation education, maritime traditions, island anniversaries and biosecurity practices. These practices belong to the wider local cultural landscape of Galápagos Islands, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSpanish is the most widely used language, but Ecuador’s constitution and communities recognise Indigenous languages and identities. Andean weaving, music and festivals differ from coastal food and maritime culture; Afro-Ecuadorian communities have influential traditions in Esmeraldas and the Chota Valley. Cacao, plantain, corn, potatoes, seafood and highland grains appear in many regional cuisines, with recipes tied to local ecology. Stay on marked paths, keep the required distance from wildlife, never feed animals and do not remove natural materials. Biosecurity checks protect the islands from invasive species, so clean footwear and declare food or biological materials as instructed. Choose operators who follow park rules and contribute to local conservation. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Galápagos Islands Fresh Ceviche",
      "Galápagos Islands regional cuisine market",
      "Galápagos Province — Ecuador local food"
    ],
    "houseQueries": [
      "Galápagos Islands local traditional architecture",
      "Galápagos Province — Ecuador historic buildings houses",
      "Galápagos Islands traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Galápagos Islands",
        "url": "https://whc.unesco.org/en/list/1/"
      }
    ]
  },
  "jokulsarlon": {
    "countryName": "Iceland",
    "formation": "Jökulsárlón is a glacial lagoon at the edge of Vatnajökull, where icebergs break from a retreating glacier tongue and drift towards the sea. The lagoon’s shape and ice conditions change over time, making it a visible example of a dynamic glacial environment. Diamond Beach is nearby, but the ice fragments there are natural and temporary rather than fixed sculptures.\n\nRegional position: Vatnajökull — Iceland. Iceland lies on the Mid-Atlantic Ridge and combines glaciers, volcanoes, lava fields, geothermal areas, waterfalls and black-sand coasts. Weather can change quickly, roads may close, and river crossings or highland routes require specific preparation. Visitors should follow road authority and weather alerts, keep to marked paths around fragile moss and geothermal features, and never assume a short drive is a simple one. In Jökulsárlón & Diamond Beach, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Iceland experiences thousands of small tremors annually due to active rifting and volcanism. Notable recent events include the 2000 South Iceland quakes (M6.5), 2008 Ölfus (M6.3), and 2023–2024 Reykjanes Peninsula swarms. That background should not be mistaken for a precise forecast for Jökulsárlón & Diamond Beach; exposure changes with local ground conditions, slope, distance from water and building design.\n\nDo not assume the lagoon is safe to approach at every point. Boat tours, shoreline access and road conditions depend on weather and seasonal operations. Check official local notices, keep well back from waves and ice, and allow driving time on the Ring Road; wind and winter conditions can change quickly. For Jökulsárlón & Diamond Beach, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Glacial lagoon, Breiðamerkurjökull outlet, short outlet river, Atlantic shore and Diamond Beach. The waterscape belongs to Vatnajökull — Iceland, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nDo not assume the lagoon is safe to approach at every point. Boat tours, shoreline access and road conditions depend on weather and seasonal operations. Check official local notices, keep well back from waves and ice, and allow driving time on the Ring Road; wind and winter conditions can change quickly. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Jökulsárlón & Diamond Beach is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Sparse rural buildings and visitor facilities; the glacial landscape is the principal heritage feature. The built landscape around Jökulsárlón & Diamond Beach includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nJökulsárlón is a glacial lagoon at the edge of Vatnajökull, where icebergs break from a retreating glacier tongue and drift towards the sea. The lagoon’s shape and ice conditions change over time, making it a visible example of a dynamic glacial environment. Diamond Beach is nearby, but the ice fragments there are natural and temporary rather than fixed sculptures. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Jökulsárlón & Diamond Beach is best understood through dishes and products actually associated with this destination or its surrounding region: Langoustine lobster soup (Höfn), Icelandic lamb, Rye bread & smoked trout. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Jökulsárlón is a glacial lagoon at the edge of Vatnajökull, where icebergs break from a retreating glacier tongue and drift towards the sea. The lagoon’s shape and ice conditions change over time, making it a visible example of a dynamic glacial environment. Diamond Beach is nearby, but the ice fragments there are natural and temporary rather than fixed sculptures. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Seals, seabirds, coastal plants, wetlands and a rapidly changing glacier-fed ecosystem. The main ecological setting is specific to Jökulsárlón & Diamond Beach: Vatnajökull — Iceland. Iceland lies on the Mid-Atlantic Ridge and combines glaciers, volcanoes, lava fields, geothermal areas, waterfalls and black-sand coasts. Weather can change quickly, roads may close, and river crossings or highland routes require specific preparation. Visitors should follow road authority and weather alerts, keep to marked paths around fragile moss and geothermal features, and never assume a short drive is a simple one.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Never climb onto icebergs or enter the water to retrieve ice. Keep a distance from the surf, which can be powerful even when the beach looks calm. Take all rubbish away and use marked viewing areas to protect fragile coastal ground.",
    "carsAndIndustry": "Regional industries and livelihoods around Jökulsárlón & Diamond Beach include Glacier tourism, guiding, transport, farming, fishing and small rural accommodation. These activities are linked to the area's physical setting and transport connections: Vatnajökull — Iceland. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nFishing and seafood processing remain important, alongside tourism, renewable energy, aluminium production, creative industries and services. Geothermal energy supports heating and electricity, while the economy is vulnerable to fluctuations in fish stocks, tourism and global markets. Population and services are concentrated around the capital region; weather and distance can make access to smaller settlements more difficult. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Jökulsárlón & Diamond Beach.",
    "developmentAndEconomy": "The regional economy of Jökulsárlón & Diamond Beach is shaped by Glacier tourism, guiding, transport, farming, fishing and small rural accommodation. Do not assume the lagoon is safe to approach at every point. Boat tours, shoreline access and road conditions depend on weather and seasonal operations. Check official local notices, keep well back from waves and ice, and allow driving time on the Ring Road; wind and winter conditions can change quickly. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nFishing and seafood processing remain important, alongside tourism, renewable energy, aluminium production, creative industries and services. Geothermal energy supports heating and electricity, while the economy is vulnerable to fluctuations in fish stocks, tourism and global markets. Population and services are concentrated around the capital region; weather and distance can make access to smaller settlements more difficult. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Jökulsárlón & Diamond Beach.",
    "peopleAndSociety": "The people and community life of Jökulsárlón & Diamond Beach reflect Southeast Iceland’s dispersed communities, farming families and coastal workers. Jökulsárlón is a glacial lagoon at the edge of Vatnajökull, where icebergs break from a retreating glacier tongue and drift towards the sea. The lagoon’s shape and ice conditions change over time, making it a visible example of a dynamic glacial environment. Diamond Beach is nearby, but the ice fragments there are natural and temporary rather than fixed sculptures.\n\nIcelandic is closely related to Old Norse and is central to a strong literary culture built around sagas, poetry and contemporary writing. Music, design, swimming pools and outdoor recreation are prominent in everyday life. Food traditions include fish, lamb and dairy, while newer restaurant culture uses local ingredients in modern ways. Community pools are social spaces as well as sports facilities, and etiquette differs from hotel-spa expectations. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Icelandic maritime and literary heritage, seasonal gatherings and local community events. These practices belong to the wider local cultural landscape of Jökulsárlón & Diamond Beach, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nIcelandic is closely related to Old Norse and is central to a strong literary culture built around sagas, poetry and contemporary writing. Music, design, swimming pools and outdoor recreation are prominent in everyday life. Food traditions include fish, lamb and dairy, while newer restaurant culture uses local ingredients in modern ways. Community pools are social spaces as well as sports facilities, and etiquette differs from hotel-spa expectations. Never climb onto icebergs or enter the water to retrieve ice. Keep a distance from the surf, which can be powerful even when the beach looks calm. Take all rubbish away and use marked viewing areas to protect fragile coastal ground. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Jökulsárlón & Diamond Beach Langoustine lobster soup (Höfn)",
      "Jökulsárlón & Diamond Beach regional cuisine market",
      "Vatnajökull — Iceland local food"
    ],
    "houseQueries": [
      "Jökulsárlón & Diamond Beach local traditional architecture",
      "Vatnajökull — Iceland historic buildings houses",
      "Jökulsárlón & Diamond Beach traditional streets architecture"
    ]
  },
  "zanzibar": {
    "countryName": "Tanzania",
    "formation": "Zanzibar’s Stone Town reflects centuries of Swahili coastal life and Indian Ocean exchange among African, Arab, Persian, Indian and European communities. The island’s history includes sultanate rule, plantation economies, the slave trade and the 1964 revolution. Clove cultivation and maritime trade shaped settlement patterns, while fishing villages and inland farms remain important beyond the historic waterfront.\n\nRegional position: Zanzibar Archipelago — Tanzania. Tanzania includes Mount Kilimanjaro, the Great Rift Valley, Lake Victoria, Lake Tanganyika, the Serengeti plains, coastal forests and the Zanzibar archipelago. Rainfall patterns affect wildlife movement and road conditions. National parks protect ecological systems that cross administrative boundaries; responsible safaris respect distance from animals and the rights of communities living near protected areas. In Zanzibar, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Tanzania experiences moderate rift-related seismicity along the East African Rift (e.g., 2016 Kagera M5.9), while Zanzibar's coastal islands have low seismic activity. That background should not be mistaken for a precise forecast for Zanzibar; exposure changes with local ground conditions, slope, distance from water and building design.\n\nStone Town is best explored slowly on foot, while beaches and forest reserves require separate transport. Tides affect some beach activities, and boat trips depend on sea conditions. Check ferry and flight schedules, protected-area entry rules and local customs before travelling between the islands and mainland Tanzania. For Zanzibar, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Zanzibar red colobus, coral reefs, turtles, dolphins, coastal forests and seagrass species. The main ecological setting is specific to Zanzibar: Zanzibar Archipelago — Tanzania. Tanzania includes Mount Kilimanjaro, the Great Rift Valley, Lake Victoria, Lake Tanganyika, the Serengeti plains, coastal forests and the Zanzibar archipelago. Rainfall patterns affect wildlife movement and road conditions. National parks protect ecological systems that cross administrative boundaries; responsible safaris respect distance from animals and the rights of communities living near protected areas.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Dress respectfully in residential and religious areas, ask before photographing residents and avoid entering private courtyards. Choose responsible spice and marine tours, do not buy wildlife products and keep waste out of beaches and reef habitats. Learn about the island’s difficult history with care and respect.",
    "beachesAndIslands": "Indian Ocean reefs, tidal flats, mangroves, seagrass and channels between islands. The waterscape belongs to Zanzibar Archipelago — Tanzania, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nStone Town is best explored slowly on foot, while beaches and forest reserves require separate transport. Tides affect some beach activities, and boat trips depend on sea conditions. Check ferry and flight schedules, protected-area entry rules and local customs before travelling between the islands and mainland Tanzania. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Zanzibar is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Stone Town coral-rag buildings, carved doors, balconies, mosques and merchant courtyards. The built landscape around Zanzibar includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nZanzibar’s Stone Town reflects centuries of Swahili coastal life and Indian Ocean exchange among African, Arab, Persian, Indian and European communities. The island’s history includes sultanate rule, plantation economies, the slave trade and the 1964 revolution. Clove cultivation and maritime trade shaped settlement patterns, while fishing villages and inland farms remain important beyond the historic waterfront. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Zanzibar is best understood through dishes and products actually associated with this destination or its surrounding region: Zanzibar Pizza (Forodhani), Urojo (Zanzibar Mix), Spiced octopus curry, Fresh sugarcane juice. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Zanzibar’s Stone Town reflects centuries of Swahili coastal life and Indian Ocean exchange among African, Arab, Persian, Indian and European communities. The island’s history includes sultanate rule, plantation economies, the slave trade and the 1964 revolution. Clove cultivation and maritime trade shaped settlement patterns, while fishing villages and inland farms remain important beyond the historic waterfront. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Zanzibar include Tourism, spice farming, fishing, seaweed cultivation, trade and transport. These activities are linked to the area's physical setting and transport connections: Zanzibar Archipelago — Tanzania. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nAgriculture employs a large share of the population, while tourism, mining, transport, construction and services contribute to economic growth. Kiswahili is a major unifying language, alongside many community languages and English in some official and educational settings. Rural infrastructure, education access, urban growth and conservation policy shape social outcomes. The costs and benefits of wildlife tourism are not evenly distributed among nearby communities. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Zanzibar.",
    "developmentAndEconomy": "The regional economy of Zanzibar is shaped by Tourism, spice farming, fishing, seaweed cultivation, trade and transport. Stone Town is best explored slowly on foot, while beaches and forest reserves require separate transport. Tides affect some beach activities, and boat trips depend on sea conditions. Check ferry and flight schedules, protected-area entry rules and local customs before travelling between the islands and mainland Tanzania. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nAgriculture employs a large share of the population, while tourism, mining, transport, construction and services contribute to economic growth. Kiswahili is a major unifying language, alongside many community languages and English in some official and educational settings. Rural infrastructure, education access, urban growth and conservation policy shape social outcomes. The costs and benefits of wildlife tourism are not evenly distributed among nearby communities. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Zanzibar.",
    "peopleAndSociety": "The people and community life of Zanzibar reflect Swahili language and coastal culture, Muslim communities and Indian Ocean trade histories. Zanzibar’s Stone Town reflects centuries of Swahili coastal life and Indian Ocean exchange among African, Arab, Persian, Indian and European communities. The island’s history includes sultanate rule, plantation economies, the slave trade and the 1964 revolution. Clove cultivation and maritime trade shaped settlement patterns, while fishing villages and inland farms remain important beyond the historic waterfront.\n\nKiswahili culture links coastal towns, mainland communities and the islands, but Tanzania includes many ethnic and linguistic groups. Taarab music, ngoma dance, Maasai beadwork, coastal architecture and local craft traditions have different origins. Food varies from ugali and pilau to coastal seafood and dishes influenced by Indian Ocean trade. Zanzibar’s Swahili heritage is distinct from the cultures of the northern highlands and southern regions. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mwaka Kogwa, Eid, taarab music, dhow sailing and spice-growing traditions. These practices belong to the wider local cultural landscape of Zanzibar, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nKiswahili culture links coastal towns, mainland communities and the islands, but Tanzania includes many ethnic and linguistic groups. Taarab music, ngoma dance, Maasai beadwork, coastal architecture and local craft traditions have different origins. Food varies from ugali and pilau to coastal seafood and dishes influenced by Indian Ocean trade. Zanzibar’s Swahili heritage is distinct from the cultures of the northern highlands and southern regions. Dress respectfully in residential and religious areas, ask before photographing residents and avoid entering private courtyards. Choose responsible spice and marine tours, do not buy wildlife products and keep waste out of beaches and reef habitats. Learn about the island’s difficult history with care and respect. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Zanzibar Zanzibar Pizza (Forodhani)",
      "Zanzibar regional cuisine market",
      "Zanzibar Archipelago — Tanzania local food"
    ],
    "houseQueries": [
      "Zanzibar local traditional architecture",
      "Zanzibar Archipelago — Tanzania historic buildings houses",
      "Zanzibar traditional streets architecture"
    ]
  },
  "serengeti": {
    "countryName": "Tanzania",
    "formation": "The Serengeti is a large savanna ecosystem whose wildlife movements follow rainfall, grass growth and access to water across Tanzania and Kenya. The famous wildebeest migration is a dynamic ecological process rather than a fixed annual parade with guaranteed dates. Grassland, riverine forest and woodland each support different species, and the ecosystem extends beyond the national park boundary.\n\nRegional position: Northern Tanzania — Tanzania. Tanzania includes Mount Kilimanjaro, the Great Rift Valley, Lake Victoria, Lake Tanganyika, the Serengeti plains, coastal forests and the Zanzibar archipelago. Rainfall patterns affect wildlife movement and road conditions. National parks protect ecological systems that cross administrative boundaries; responsible safaris respect distance from animals and the rights of communities living near protected areas. In Serengeti National Park, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Tanzania experiences moderate rift-related seismicity along the East African Rift (e.g., 2016 Kagera M5.9), while Zanzibar's coastal islands have low seismic activity. That background should not be mistaken for a precise forecast for Serengeti National Park; exposure changes with local ground conditions, slope, distance from water and building design.\n\nSafari routes depend on season, road conditions and animal movement; ask operators to explain why they choose a route instead of promising a specific sighting. Use licensed guides and vehicles, plan realistic driving times and check park entry rules. Weather and distance can make transfers long, so leave flexibility in the itinerary. For Serengeti National Park, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Wildebeest, zebra, gazelles, lions, hyenas, cheetahs and extensive savanna birdlife. The main ecological setting is specific to Serengeti National Park: Northern Tanzania — Tanzania. Tanzania includes Mount Kilimanjaro, the Great Rift Valley, Lake Victoria, Lake Tanganyika, the Serengeti plains, coastal forests and the Zanzibar archipelago. Rainfall patterns affect wildlife movement and road conditions. National parks protect ecological systems that cross administrative boundaries; responsible safaris respect distance from animals and the rights of communities living near protected areas.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay inside vehicles where required, never pressure drivers to approach animals too closely and do not feed wildlife. Keep noise low near animals and respect other visitors’ viewing time. Support operators that employ local guides and contribute to conservation and nearby communities.",
    "beachesAndIslands": "Mara and Grumeti rivers, seasonal streams, wetlands and savanna waterholes. The waterscape belongs to Northern Tanzania — Tanzania, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nSafari routes depend on season, road conditions and animal movement; ask operators to explain why they choose a route instead of promising a specific sighting. Use licensed guides and vehicles, plan realistic driving times and check park entry rules. Weather and distance can make transfers long, so leave flexibility in the itinerary. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Serengeti National Park is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Low-impact lodges, camps and ranger facilities; nearby villages and pastoral settlements. The built landscape around Serengeti National Park includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Serengeti is a large savanna ecosystem whose wildlife movements follow rainfall, grass growth and access to water across Tanzania and Kenya. The famous wildebeest migration is a dynamic ecological process rather than a fixed annual parade with guaranteed dates. Grassland, riverine forest and woodland each support different species, and the ecosystem extends beyond the national park boundary. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Serengeti National Park is best understood through dishes and products actually associated with this destination or its surrounding region: Nyama Choma (grilled meat), Ugali & Sukuma Wiki, Tanzanian spiced chai. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Serengeti is a large savanna ecosystem whose wildlife movements follow rainfall, grass growth and access to water across Tanzania and Kenya. The famous wildebeest migration is a dynamic ecological process rather than a fixed annual parade with guaranteed dates. Grassland, riverine forest and woodland each support different species, and the ecosystem extends beyond the national park boundary. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Serengeti National Park include Wildlife tourism, guiding, conservation, park services, livestock keeping and agriculture. These activities are linked to the area's physical setting and transport connections: Northern Tanzania — Tanzania. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nAgriculture employs a large share of the population, while tourism, mining, transport, construction and services contribute to economic growth. Kiswahili is a major unifying language, alongside many community languages and English in some official and educational settings. Rural infrastructure, education access, urban growth and conservation policy shape social outcomes. The costs and benefits of wildlife tourism are not evenly distributed among nearby communities. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Serengeti National Park.",
    "developmentAndEconomy": "The regional economy of Serengeti National Park is shaped by Wildlife tourism, guiding, conservation, park services, livestock keeping and agriculture. Safari routes depend on season, road conditions and animal movement; ask operators to explain why they choose a route instead of promising a specific sighting. Use licensed guides and vehicles, plan realistic driving times and check park entry rules. Weather and distance can make transfers long, so leave flexibility in the itinerary. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nAgriculture employs a large share of the population, while tourism, mining, transport, construction and services contribute to economic growth. Kiswahili is a major unifying language, alongside many community languages and English in some official and educational settings. Rural infrastructure, education access, urban growth and conservation policy shape social outcomes. The costs and benefits of wildlife tourism are not evenly distributed among nearby communities. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Serengeti National Park.",
    "peopleAndSociety": "The people and community life of Serengeti National Park reflect Maasai and other northern Tanzanian communities with varied pastoral and farming histories. The Serengeti is a large savanna ecosystem whose wildlife movements follow rainfall, grass growth and access to water across Tanzania and Kenya. The famous wildebeest migration is a dynamic ecological process rather than a fixed annual parade with guaranteed dates. Grassland, riverine forest and woodland each support different species, and the ecosystem extends beyond the national park boundary.\n\nKiswahili culture links coastal towns, mainland communities and the islands, but Tanzania includes many ethnic and linguistic groups. Taarab music, ngoma dance, Maasai beadwork, coastal architecture and local craft traditions have different origins. Food varies from ugali and pilau to coastal seafood and dishes influenced by Indian Ocean trade. Zanzibar’s Swahili heritage is distinct from the cultures of the northern highlands and southern regions. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Pastoral knowledge, livestock traditions, oral storytelling and community ceremonies. These practices belong to the wider local cultural landscape of Serengeti National Park, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nKiswahili culture links coastal towns, mainland communities and the islands, but Tanzania includes many ethnic and linguistic groups. Taarab music, ngoma dance, Maasai beadwork, coastal architecture and local craft traditions have different origins. Food varies from ugali and pilau to coastal seafood and dishes influenced by Indian Ocean trade. Zanzibar’s Swahili heritage is distinct from the cultures of the northern highlands and southern regions. Stay inside vehicles where required, never pressure drivers to approach animals too closely and do not feed wildlife. Keep noise low near animals and respect other visitors’ viewing time. Support operators that employ local guides and contribute to conservation and nearby communities. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Serengeti National Park Nyama Choma (grilled meat)",
      "Serengeti National Park regional cuisine market",
      "Northern Tanzania — Tanzania local food"
    ],
    "houseQueries": [
      "Serengeti National Park local traditional architecture",
      "Northern Tanzania — Tanzania historic buildings houses",
      "Serengeti National Park traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Serengeti National Park",
        "url": "https://whc.unesco.org/en/list/156/"
      }
    ]
  },
  "yosemite": {
    "countryName": "United States",
    "formation": "Yosemite Valley was sculpted by glaciers that widened and steepened a river valley within the Sierra Nevada. Granite cliffs such as El Capitan and Half Dome, waterfalls, meadows and giant sequoia groves form different ecological zones. The Ahwahneechee people have deep histories in the valley, and Indigenous stewardship remains important to understanding the park beyond its famous viewpoints.\n\nRegional position: Sierra Nevada, California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest. In Yosemite National Park, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "Yosemite is in California's Sierra Nevada, a region whose long geological history includes uplift, fractures, glaciation and continuing landscape change. California has many active faults and damaging shaking is possible across the state, although the level of shaking expected varies by location and local ground conditions. Yosemite's hazards should therefore not be described using a generic New York or national-average earthquake statement.\n\nIn Yosemite Valley, rockfall is a major natural process: steep, fractured granite cliffs shed rock through weathering, water, freezing and other processes; earthquakes can also trigger falls. The National Park Service documents recurring rockfall activity and advises visitors to remain alert near cliffs and fresh debris. Snow, storms, fire and changing trail conditions also affect access, so check the park's current safety notices.",
    "beachesAndIslands": "Merced River, waterfalls, meadows, high-country lakes and Sierra Nevada watersheds. The waterscape belongs to Sierra Nevada, California — United States, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nEntry reservations and road access can change by season, and parking fills early at popular locations. Check National Park Service alerts, shuttle information, trail closures and wildfire conditions before travelling. Mountain weather can differ from the valley floor, and strenuous hikes require water, layers and realistic return times. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Yosemite National Park is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Historic lodges, ranger facilities, visitor centres and Indigenous cultural landscapes. The built landscape around Yosemite National Park includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nYosemite Valley was sculpted by glaciers that widened and steepened a river valley within the Sierra Nevada. Granite cliffs such as El Capitan and Half Dome, waterfalls, meadows and giant sequoia groves form different ecological zones. The Ahwahneechee people have deep histories in the valley, and Indigenous stewardship remains important to understanding the park beyond its famous viewpoints. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Yosemite National Park is best understood through dishes and products actually associated with this destination or its surrounding region: California sourdough & trail chili, Sierra trout, Artisanal camp coffee. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Yosemite Valley was sculpted by glaciers that widened and steepened a river valley within the Sierra Nevada. Granite cliffs such as El Capitan and Half Dome, waterfalls, meadows and giant sequoia groves form different ecological zones. The Ahwahneechee people have deep histories in the valley, and Indigenous stewardship remains important to understanding the park beyond its famous viewpoints. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Giant sequoias, montane forest, black bears, mule deer, bobcats and alpine plants. The main ecological setting is specific to Yosemite National Park: Sierra Nevada, California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on trails, keep food secured in bear-proof storage and never approach or feed wildlife. Do not swim near dangerous currents or cross closed barriers for photographs. Respect Indigenous history, take all rubbish out and follow fire restrictions.",
    "carsAndIndustry": "Regional industries and livelihoods around Yosemite National Park include Park services, guiding, hospitality, transport, conservation and gateway-community businesses. These activities are linked to the area's physical setting and transport connections: Sierra Nevada, California — United States. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Yosemite National Park.",
    "developmentAndEconomy": "The regional economy of Yosemite National Park is shaped by Park services, guiding, hospitality, transport, conservation and gateway-community businesses. Entry reservations and road access can change by season, and parking fills early at popular locations. Check National Park Service alerts, shuttle information, trail closures and wildfire conditions before travelling. Mountain weather can differ from the valley floor, and strenuous hikes require water, layers and realistic return times. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Yosemite National Park.",
    "peopleAndSociety": "The people and community life of Yosemite National Park reflect Ahwahneechee and Southern Sierra Miwok histories, park staff and gateway-town residents. Yosemite Valley was sculpted by glaciers that widened and steepened a river valley within the Sierra Nevada. Granite cliffs such as El Capitan and Half Dome, waterfalls, meadows and giant sequoia groves form different ecological zones. The Ahwahneechee people have deep histories in the valley, and Indigenous stewardship remains important to understanding the park beyond its famous viewpoints.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Indigenous cultural knowledge, outdoor education, park conservation and community events. These practices belong to the wider local cultural landscape of Yosemite National Park, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Stay on trails, keep food secured in bear-proof storage and never approach or feed wildlife. Do not swim near dangerous currents or cross closed barriers for photographs. Respect Indigenous history, take all rubbish out and follow fire restrictions. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Yosemite National Park California sourdough & trail chili",
      "Yosemite National Park regional cuisine market",
      "Sierra Nevada, California — United States local food"
    ],
    "houseQueries": [
      "Yosemite National Park local traditional architecture",
      "Sierra Nevada, California — United States historic buildings houses",
      "Yosemite National Park traditional streets architecture"
    ],
    "sources": [
      {
        "title": "National Park Service — Yosemite rockfall",
        "url": "https://www.nps.gov/yose/learn/nature/rockfall.htm"
      },
      {
        "title": "USGS — Geology of Yosemite National Park",
        "url": "https://www.usgs.gov/geology-and-ecology-of-national-parks/geology-yosemite-national-park"
      },
      {
        "title": "National Park Service — Yosemite safety information",
        "url": "https://www.nps.gov/yose/planyourvisit/safety.htm"
      },
      {
        "title": "US National Park Service — Yosemite",
        "url": "https://www.nps.gov/yose/index.htm"
      }
    ]
  },
  "plitvice": {
    "countryName": "Croatia",
    "formation": "Plitvice Lakes is a chain of lakes and waterfalls formed by travertine barriers created through the interaction of water, minerals, algae and microorganisms. These barriers are active and fragile, meaning the landscape continues to change. The park’s forests, streams and wildlife are as important as the famous turquoise water, and water colour varies with light, minerals and weather.\n\nRegional position: Lika-Senj — Croatia. Croatia’s geography combines a long karst coastline, hundreds of islands, the Dinaric Alps, forested national parks and the Pannonian lowlands. The coast is dry and sunny in summer, while inland winters can be colder and snowier. Limestone landscapes create caves, sinkholes and clear rivers, making water protection and marked trail use particularly important in national parks. In Plitvice Lakes National Park, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Croatia lies in an active Mediterranean seismic zone. Notable quakes include Dubrovnik (1667, devastating historic quake), Zagreb (2020, M5.4), and Petrinja (2020, M6.4). That background should not be mistaken for a precise forecast for Plitvice Lakes National Park; exposure changes with local ground conditions, slope, distance from water and building design.\n\nChoose an official park route and check the current ticket, entrance and boat or shuttle arrangements before arrival. Boardwalks can be crowded and slippery, and the full circuit may take longer than expected. Swimming is not permitted in the lakes; follow park rules even when water appears inviting. For Plitvice Lakes National Park, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Connected karst lakes, streams, waterfalls and the Korana River system. The waterscape belongs to Lika-Senj — Croatia, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nChoose an official park route and check the current ticket, entrance and boat or shuttle arrangements before arrival. Boardwalks can be crowded and slippery, and the full circuit may take longer than expected. Swimming is not permitted in the lakes; follow park rules even when water appears inviting. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Plitvice Lakes National Park is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Lika stone-and-timber farmhouses, rural buildings and limited park visitor structures. The built landscape around Plitvice Lakes National Park includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nPlitvice Lakes is a chain of lakes and waterfalls formed by travertine barriers created through the interaction of water, minerals, algae and microorganisms. These barriers are active and fragile, meaning the landscape continues to change. The park’s forests, streams and wildlife are as important as the famous turquoise water, and water colour varies with light, minerals and weather. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Plitvice Lakes National Park is best understood through dishes and products actually associated with this destination or its surrounding region: Lika lamb under the bell (Peka), Base cheese (Škripavac), Plum strudel. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Plitvice Lakes is a chain of lakes and waterfalls formed by travertine barriers created through the interaction of water, minerals, algae and microorganisms. These barriers are active and fragile, meaning the landscape continues to change. The park’s forests, streams and wildlife are as important as the famous turquoise water, and water colour varies with light, minerals and weather. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Beech and fir forests, brown bears, wolves, lynx, otters and forest birds. The main ecological setting is specific to Plitvice Lakes National Park: Lika-Senj — Croatia. Croatia’s geography combines a long karst coastline, hundreds of islands, the Dinaric Alps, forested national parks and the Pannonian lowlands. The coast is dry and sunny in summer, while inland winters can be colder and snowier. Limestone landscapes create caves, sinkholes and clear rivers, making water protection and marked trail use particularly important in national parks.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay on boardwalks and marked trails, never enter the water and do not feed wildlife. Travertine barriers are easily damaged by trampling, so even a small shortcut can have lasting effects. Carry waste out and respect route closures made for conservation or safety.",
    "carsAndIndustry": "Regional industries and livelihoods around Plitvice Lakes National Park include Tourism, forestry, agriculture, food production and local hospitality. These activities are linked to the area's physical setting and transport connections: Lika-Senj — Croatia. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nTourism is important, especially along the Adriatic coast, but manufacturing, shipbuilding, food production, services, agriculture and technology also contribute to the economy. Seasonal work, regional depopulation and the gap between coastal and inland opportunities are ongoing issues. Public transport is strongest around larger cities and main routes; islands and smaller settlements require more careful ferry and bus planning. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Plitvice Lakes National Park.",
    "developmentAndEconomy": "The regional economy of Plitvice Lakes National Park is shaped by Tourism, forestry, agriculture, food production and local hospitality. Choose an official park route and check the current ticket, entrance and boat or shuttle arrangements before arrival. Boardwalks can be crowded and slippery, and the full circuit may take longer than expected. Swimming is not permitted in the lakes; follow park rules even when water appears inviting. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nTourism is important, especially along the Adriatic coast, but manufacturing, shipbuilding, food production, services, agriculture and technology also contribute to the economy. Seasonal work, regional depopulation and the gap between coastal and inland opportunities are ongoing issues. Public transport is strongest around larger cities and main routes; islands and smaller settlements require more careful ferry and bus planning. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Plitvice Lakes National Park.",
    "peopleAndSociety": "The people and community life of Plitvice Lakes National Park reflect Lika rural identity, Croatian language, mountain villages and agricultural communities. Plitvice Lakes is a chain of lakes and waterfalls formed by travertine barriers created through the interaction of water, minerals, algae and microorganisms. These barriers are active and fragile, meaning the landscape continues to change. The park’s forests, streams and wildlife are as important as the famous turquoise water, and water colour varies with light, minerals and weather.\n\nCroatian is a South Slavic language written in the Latin alphabet. The country’s cultural life includes klapa singing, tamburica music, lace-making, stonework, wine traditions and different regional cuisines. Istria has strong Mediterranean influences, Dalmatia is tied to the Adriatic, and Slavonia has a distinct inland food and music culture. A respectful visit recognises that historic centres are also residential neighbourhoods. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Harvest customs, local fairs, regional food and conservation traditions. These practices belong to the wider local cultural landscape of Plitvice Lakes National Park, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCroatian is a South Slavic language written in the Latin alphabet. The country’s cultural life includes klapa singing, tamburica music, lace-making, stonework, wine traditions and different regional cuisines. Istria has strong Mediterranean influences, Dalmatia is tied to the Adriatic, and Slavonia has a distinct inland food and music culture. A respectful visit recognises that historic centres are also residential neighbourhoods. Stay on boardwalks and marked trails, never enter the water and do not feed wildlife. Travertine barriers are easily damaged by trampling, so even a small shortcut can have lasting effects. Carry waste out and respect route closures made for conservation or safety. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Plitvice Lakes National Park Lika lamb under the bell (Peka)",
      "Plitvice Lakes National Park regional cuisine market",
      "Lika-Senj — Croatia local food"
    ],
    "houseQueries": [
      "Plitvice Lakes National Park local traditional architecture",
      "Lika-Senj — Croatia historic buildings houses",
      "Plitvice Lakes National Park traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Plitvice Lakes National Park",
        "url": "https://whc.unesco.org/en/list/98/"
      }
    ]
  },
  "seyseller": {
    "countryName": "Seychelles",
    "formation": "The Seychelles archipelago contains both ancient granitic islands and low coral islands, creating different habitats and settlement patterns. Mahé, Praslin and La Digue each have distinct coastlines and communities. The islands’ Creole identity grew through African, European, Malagasy and Asian connections, while endemic plants and animals make conservation central to the national story.\n\nRegional position: Western Indian Ocean — Seychelles. The inner islands include ancient granitic formations, while outer islands are often coral atolls. Beaches, seagrass beds, mangroves and reefs are important habitats. Some endemic species are highly vulnerable to introduced predators and habitat change. Reef-safe behaviour, careful waste disposal and following protected-area rules help reduce the impact of tourism. In Seychelles (Mahé, Praslin & La Digue), the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Located on the stable Somali Plate far from major fault lines, Seychelles experiences virtually zero local earthquakes. That background should not be mistaken for a precise forecast for Seychelles (Mahé, Praslin & La Digue); exposure changes with local ground conditions, slope, distance from water and building design.\n\nChoose an island base according to ferry links, walking and cycling conditions, and the activities you want to do. Ferry schedules may change with sea conditions, and small islands have fewer services than Mahé. Check protected-area access and seasonal weather before planning boat excursions or remote beach visits. For Seychelles (Mahé, Praslin & La Digue), weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Coco de mer palms, giant tortoises, seabirds, reef fish and sea turtles. The main ecological setting is specific to Seychelles (Mahé, Praslin & La Digue): Western Indian Ocean — Seychelles. The inner islands include ancient granitic formations, while outer islands are often coral atolls. Beaches, seagrass beds, mangroves and reefs are important habitats. Some endemic species are highly vulnerable to introduced predators and habitat change. Reef-safe behaviour, careful waste disposal and following protected-area rules help reduce the impact of tourism.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not remove shells, coral or plants from protected areas. Keep distance from nesting turtles and seabirds, use marked paths and take rubbish away. Buy from local producers when possible and ask before photographing residents or fishing activities.",
    "beachesAndIslands": "Granitic inner islands, coral outer islands, reefs, seagrass and Western Indian Ocean shores. The waterscape belongs to Western Indian Ocean — Seychelles, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nChoose an island base according to ferry links, walking and cycling conditions, and the activities you want to do. Ferry schedules may change with sea conditions, and small islands have fewer services than Mahé. Check protected-area access and seasonal weather before planning boat excursions or remote beach visits. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Seychelles (Mahé, Praslin & La Digue) is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Creole houses, raised verandas, timber shutters, plantation-era buildings and modern island homes. The built landscape around Seychelles (Mahé, Praslin & La Digue) includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Seychelles archipelago contains both ancient granitic islands and low coral islands, creating different habitats and settlement patterns. Mahé, Praslin and La Digue each have distinct coastlines and communities. The islands’ Creole identity grew through African, European, Malagasy and Asian connections, while endemic plants and animals make conservation central to the national story. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Seychelles (Mahé, Praslin & La Digue) is best understood through dishes and products actually associated with this destination or its surrounding region: Octopus coconut curry, Grilled red snapper, Breadfruit chips, Ladob banana dessert. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Seychelles archipelago contains both ancient granitic islands and low coral islands, creating different habitats and settlement patterns. Mahé, Praslin and La Digue each have distinct coastlines and communities. The islands’ Creole identity grew through African, European, Malagasy and Asian connections, while endemic plants and animals make conservation central to the national story. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Seychelles (Mahé, Praslin & La Digue) include Tourism, fisheries, tuna processing, transport, public services and small-scale farming. These activities are linked to the area's physical setting and transport connections: Western Indian Ocean — Seychelles. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nTourism, fisheries, maritime services and public-sector activity support the economy. The country is vulnerable to global travel shocks, imported food and fuel prices, and changes in fish stocks. Coastal development, housing, waste management and marine conservation have direct impacts on livelihoods. The main inhabited island of Mahé contains most institutions, while Praslin and La Digue have different rhythms and service availability. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Seychelles (Mahé, Praslin & La Digue).",
    "developmentAndEconomy": "The regional economy of Seychelles (Mahé, Praslin & La Digue) is shaped by Tourism, fisheries, tuna processing, transport, public services and small-scale farming. Choose an island base according to ferry links, walking and cycling conditions, and the activities you want to do. Ferry schedules may change with sea conditions, and small islands have fewer services than Mahé. Check protected-area access and seasonal weather before planning boat excursions or remote beach visits. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nTourism, fisheries, maritime services and public-sector activity support the economy. The country is vulnerable to global travel shocks, imported food and fuel prices, and changes in fish stocks. Coastal development, housing, waste management and marine conservation have direct impacts on livelihoods. The main inhabited island of Mahé contains most institutions, while Praslin and La Digue have different rhythms and service availability. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Seychelles (Mahé, Praslin & La Digue).",
    "peopleAndSociety": "The people and community life of Seychelles (Mahé, Praslin & La Digue) reflect Seychellois Creole, English and French; distinct island communities and multicultural histories. The Seychelles archipelago contains both ancient granitic islands and low coral islands, creating different habitats and settlement patterns. Mahé, Praslin and La Digue each have distinct coastlines and communities. The islands’ Creole identity grew through African, European, Malagasy and Asian connections, while endemic plants and animals make conservation central to the national story.\n\nSeychellois Creole, English and French are widely used, reflecting the islands’ colonial and migration histories. Music and dance mix African, European and Indian Ocean influences; moutya is a significant cultural form with roots in enslaved communities. Food often combines fish, coconut, rice, spices and tropical produce. Visitors should ask before photographing residents or private property, especially in small communities. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Creole Festival, moutya music and dance, religious celebrations and Creole cuisine. These practices belong to the wider local cultural landscape of Seychelles (Mahé, Praslin & La Digue), where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSeychellois Creole, English and French are widely used, reflecting the islands’ colonial and migration histories. Music and dance mix African, European and Indian Ocean influences; moutya is a significant cultural form with roots in enslaved communities. Food often combines fish, coconut, rice, spices and tropical produce. Visitors should ask before photographing residents or private property, especially in small communities. Do not remove shells, coral or plants from protected areas. Keep distance from nesting turtles and seabirds, use marked paths and take rubbish away. Buy from local producers when possible and ask before photographing residents or fishing activities. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Seychelles (Mahé, Praslin & La Digue) Octopus coconut curry",
      "Seychelles (Mahé, Praslin & La Digue) regional cuisine market",
      "Western Indian Ocean — Seychelles local food"
    ],
    "houseQueries": [
      "Seychelles (Mahé, Praslin & La Digue) local traditional architecture",
      "Western Indian Ocean — Seychelles historic buildings houses",
      "Seychelles (Mahé, Praslin & La Digue) traditional streets architecture"
    ]
  },
  "jeju": {
    "countryName": "South Korea",
    "formation": "Jeju is a volcanic island formed by successive eruptions, with basalt coastlines, lava tubes, oreum volcanic cones and Hallasan at its centre. Its natural systems differ from mainland Korea, and the island also has a distinctive history, including the 1948–49 Jeju uprising and its aftermath. The haenyeo women divers represent a remarkable living maritime tradition tied to the island’s coastal ecology.\n\nRegional position: Jeju Province — South Korea. The peninsula is mountainous, with dense urban corridors, river basins, forested ranges and a long coastline. Jeju is a volcanic island with lava tubes and a distinct regional culture. Summer monsoon rainfall and humid heat contrast with cold winters, while hiking areas can be steep. Public transport is highly developed between major cities, but rural and island routes require checking schedules and weather. In Jeju Island, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: South Korea has relatively low seismicity compared to Japan, though minor-to-moderate intraplate quakes occur, including Gyeongju (2016, M5.8) and Pohang (2017, M5.4). That background should not be mistaken for a precise forecast for Jeju Island; exposure changes with local ground conditions, slope, distance from water and building design.\n\nA car can make rural areas easier to reach, but buses and organised tours serve many main sites. Weather around Hallasan changes quickly, and trail entry may be limited by season or conditions. Check current park notices, sea conditions and ferry or flight status, and do not plan every attraction on opposite sides of the island into one day. For Jeju Island, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Hallasan, volcanic shores, lava tubes, tuff cones, beaches and coastal fishing harbours. The waterscape belongs to Jeju Province — South Korea, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nA car can make rural areas easier to reach, but buses and organised tours serve many main sites. Weather around Hallasan changes quickly, and trail entry may be limited by season or conditions. Check current park notices, sea conditions and ferry or flight status, and do not plan every attraction on opposite sides of the island into one day. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Jeju Island is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Volcanic-stone walls, low-roofed homes, stone fences, thatched houses and modern resort buildings. The built landscape around Jeju Island includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nJeju is a volcanic island formed by successive eruptions, with basalt coastlines, lava tubes, oreum volcanic cones and Hallasan at its centre. Its natural systems differ from mainland Korea, and the island also has a distinctive history, including the 1948–49 Jeju uprising and its aftermath. The haenyeo women divers represent a remarkable living maritime tradition tied to the island’s coastal ecology. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Jeju Island is best understood through dishes and products actually associated with this destination or its surrounding region: Jeju Black Pork BBQ, Abalone porridge (Jeonbokjuk), Hallabong citrus sweets. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Jeju is a volcanic island formed by successive eruptions, with basalt coastlines, lava tubes, oreum volcanic cones and Hallasan at its centre. Its natural systems differ from mainland Korea, and the island also has a distinctive history, including the 1948–49 Jeju uprising and its aftermath. The haenyeo women divers represent a remarkable living maritime tradition tied to the island’s coastal ecology. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Temperate forest, volcanic grassland, wetlands, lava-tube habitats and marine species. The main ecological setting is specific to Jeju Island: Jeju Province — South Korea. The peninsula is mountainous, with dense urban corridors, river basins, forested ranges and a long coastline. Jeju is a volcanic island with lava tubes and a distinct regional culture. Summer monsoon rainfall and humid heat contrast with cold winters, while hiking areas can be steep. Public transport is highly developed between major cities, but rural and island routes require checking schedules and weather.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Protect lava formations and coastal habitats by staying on designated paths. Do not disturb haenyeo divers or film them without consent, and respect memorial sites connected to difficult local history. Reef and shoreline ecosystems are sensitive to litter, so carry reusable supplies and take waste away.",
    "carsAndIndustry": "Regional industries and livelihoods around Jeju Island include Tourism, citrus farming, fisheries, food processing, transport and local services. These activities are linked to the area's physical setting and transport connections: Jeju Province — South Korea. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe country’s economy is built around export-oriented manufacturing, semiconductors, vehicles, shipbuilding, batteries, services and digital technology. Education and urban housing are prominent social issues, alongside low fertility, population ageing and the concentration of work in the Seoul metropolitan area. Busan, Daegu, Gwangju, Daejeon and Jeju have different economic and cultural roles, and the capital is not a complete picture of the country. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Jeju Island.",
    "developmentAndEconomy": "The regional economy of Jeju Island is shaped by Tourism, citrus farming, fisheries, food processing, transport and local services. A car can make rural areas easier to reach, but buses and organised tours serve many main sites. Weather around Hallasan changes quickly, and trail entry may be limited by season or conditions. Check current park notices, sea conditions and ferry or flight status, and do not plan every attraction on opposite sides of the island into one day. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe country’s economy is built around export-oriented manufacturing, semiconductors, vehicles, shipbuilding, batteries, services and digital technology. Education and urban housing are prominent social issues, alongside low fertility, population ageing and the concentration of work in the Seoul metropolitan area. Busan, Daegu, Gwangju, Daejeon and Jeju have different economic and cultural roles, and the capital is not a complete picture of the country. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Jeju Island.",
    "peopleAndSociety": "The people and community life of Jeju Island reflect Jeju dialect, maritime identity, haenyeo women divers and distinct island historical memory. Jeju is a volcanic island formed by successive eruptions, with basalt coastlines, lava tubes, oreum volcanic cones and Hallasan at its centre. Its natural systems differ from mainland Korea, and the island also has a distinctive history, including the 1948–49 Jeju uprising and its aftermath. The haenyeo women divers represent a remarkable living maritime tradition tied to the island’s coastal ecology.\n\nKorean is the national language, written with Hangul, and regional dialects carry local identity. Food traditions include fermented vegetables, rice, soups, grilled dishes and regional specialities; the well-known restaurant culture sits alongside home cooking and market food. K-pop, film, television and gaming have international reach, but traditional music, craft, literature and local festivals are also part of cultural life. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Haenyeo diving culture, village guardian practices, shamanic rituals and seasonal festivals. These practices belong to the wider local cultural landscape of Jeju Island, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nKorean is the national language, written with Hangul, and regional dialects carry local identity. Food traditions include fermented vegetables, rice, soups, grilled dishes and regional specialities; the well-known restaurant culture sits alongside home cooking and market food. K-pop, film, television and gaming have international reach, but traditional music, craft, literature and local festivals are also part of cultural life. Protect lava formations and coastal habitats by staying on designated paths. Do not disturb haenyeo divers or film them without consent, and respect memorial sites connected to difficult local history. Reef and shoreline ecosystems are sensitive to litter, so carry reusable supplies and take waste away. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Jeju Island Jeju Black Pork BBQ",
      "Jeju Island regional cuisine market",
      "Jeju Province — South Korea local food"
    ],
    "houseQueries": [
      "Jeju Island local traditional architecture",
      "Jeju Province — South Korea historic buildings houses",
      "Jeju Island traditional streets architecture"
    ]
  },
  "palawan": {
    "countryName": "Philippines",
    "formation": "Palawan’s limestone karsts, lagoons, reefs and mangrove forests create a diverse island ecosystem between the South China Sea and Sulu Sea. El Nido and Coron are famous for boat routes, but the province includes Indigenous communities, fishing villages and protected landscapes. The marine environment is connected: damage to reefs, mangroves or seagrass affects fisheries and shoreline stability.\n\nRegional position: Mimaropa — Philippines. The Philippines comprises more than 7,000 islands in a region shaped by volcanoes, coral reefs, monsoon winds and typhoons. Palawan’s limestone coast is only one part of a much wider marine and forest environment. The best route depends on weather and ferry schedules, and island-hopping should be planned with local sea conditions in mind. Coral reefs and mangroves are sensitive ecosystems, not unlimited recreational space. In Palawan (El Nido & Coron), the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Situated on the Pacific Ring of Fire, the Philippines experiences frequent strong earthquakes (e.g., 1990 Luzon M7.7, 2013 Bohol M7.2), though Palawan itself sits on a comparatively quieter continental block. That background should not be mistaken for a precise forecast for Palawan (El Nido & Coron); exposure changes with local ground conditions, slope, distance from water and building design.\n\nBoat tours depend on sea conditions, local permits and route capacity. Compare operators by safety equipment, group size and conservation practices rather than only by price. Bring cash where needed, confirm transfers and avoid tight connections after island excursions. Weather can disrupt flights and boats, especially during monsoon periods. For Palawan (El Nido & Coron), weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Coral reefs, dugongs, sea turtles, tropical forest and endemic island species. The main ecological setting is specific to Palawan (El Nido & Coron): Mimaropa — Philippines. The Philippines comprises more than 7,000 islands in a region shaped by volcanoes, coral reefs, monsoon winds and typhoons. Palawan’s limestone coast is only one part of a much wider marine and forest environment. The best route depends on weather and ferry schedules, and island-hopping should be planned with local sea conditions in mind. Coral reefs and mangroves are sensitive ecosystems, not unlimited recreational space.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Never stand on coral, collect shells or feed marine wildlife. Use reef-safe products where appropriate, keep distance from nesting animals and follow local rules on protected lagoons. Ask before photographing Indigenous communities and support locally owned guides and homestays.",
    "beachesAndIslands": "South China Sea and Sulu Sea coasts, lagoons, mangroves, reefs and island channels. The waterscape belongs to Mimaropa — Philippines, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nBoat tours depend on sea conditions, local permits and route capacity. Compare operators by safety equipment, group size and conservation practices rather than only by price. Bring cash where needed, confirm transfers and avoid tight connections after island excursions. Weather can disrupt flights and boats, especially during monsoon periods. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Palawan (El Nido & Coron) is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Timber and bamboo houses, palm-thatch roofs, raised coastal homes and fishing settlements. The built landscape around Palawan (El Nido & Coron) includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nPalawan’s limestone karsts, lagoons, reefs and mangrove forests create a diverse island ecosystem between the South China Sea and Sulu Sea. El Nido and Coron are famous for boat routes, but the province includes Indigenous communities, fishing villages and protected landscapes. The marine environment is connected: damage to reefs, mangroves or seagrass affects fisheries and shoreline stability. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Palawan (El Nido & Coron) is best understood through dishes and products actually associated with this destination or its surrounding region: Chicken Inasal, Kinilaw (Filipino ceviche), Fresh mango & halo-halo. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Palawan’s limestone karsts, lagoons, reefs and mangrove forests create a diverse island ecosystem between the South China Sea and Sulu Sea. El Nido and Coron are famous for boat routes, but the province includes Indigenous communities, fishing villages and protected landscapes. The marine environment is connected: damage to reefs, mangroves or seagrass affects fisheries and shoreline stability. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Palawan (El Nido & Coron) include Tourism, fisheries, pearls, agriculture, transport and local trading. These activities are linked to the area's physical setting and transport connections: Mimaropa — Philippines. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes services, electronics manufacturing, agriculture, tourism, business-process outsourcing and remittances. The archipelagic geography makes ferry links, inter-island aviation and resilient infrastructure essential. Typhoons, earthquakes, volcanic hazards and coastal exposure affect housing, agriculture and disaster preparedness. The country is young and highly mobile, while regional differences in income, language, access to services and land ownership remain substantial. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Palawan (El Nido & Coron).",
    "developmentAndEconomy": "The regional economy of Palawan (El Nido & Coron) is shaped by Tourism, fisheries, pearls, agriculture, transport and local trading. Boat tours depend on sea conditions, local permits and route capacity. Compare operators by safety equipment, group size and conservation practices rather than only by price. Bring cash where needed, confirm transfers and avoid tight connections after island excursions. Weather can disrupt flights and boats, especially during monsoon periods. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes services, electronics manufacturing, agriculture, tourism, business-process outsourcing and remittances. The archipelagic geography makes ferry links, inter-island aviation and resilient infrastructure essential. Typhoons, earthquakes, volcanic hazards and coastal exposure affect housing, agriculture and disaster preparedness. The country is young and highly mobile, while regional differences in income, language, access to services and land ownership remain substantial. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Palawan (El Nido & Coron).",
    "peopleAndSociety": "The people and community life of Palawan (El Nido & Coron) reflect Tagbanua, Pala’wan and other Indigenous communities alongside wider Filipino migration. Palawan’s limestone karsts, lagoons, reefs and mangrove forests create a diverse island ecosystem between the South China Sea and Sulu Sea. El Nido and Coron are famous for boat routes, but the province includes Indigenous communities, fishing villages and protected landscapes. The marine environment is connected: damage to reefs, mangroves or seagrass affects fisheries and shoreline stability.\n\nFilipino and English are official languages, while many regional languages—including Cebuano, Ilocano, Hiligaynon and others—are used in daily life. Catholic festivals are visible in many areas, but Muslim, Indigenous and other religious communities have their own traditions. Food combines Austronesian, Chinese, Spanish and American influences; adobo, sinigang, kinilaw and regional noodle or rice dishes differ from household to household. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Indigenous weaving, boatbuilding, fishing knowledge, music and community celebrations. These practices belong to the wider local cultural landscape of Palawan (El Nido & Coron), where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nFilipino and English are official languages, while many regional languages—including Cebuano, Ilocano, Hiligaynon and others—are used in daily life. Catholic festivals are visible in many areas, but Muslim, Indigenous and other religious communities have their own traditions. Food combines Austronesian, Chinese, Spanish and American influences; adobo, sinigang, kinilaw and regional noodle or rice dishes differ from household to household. Never stand on coral, collect shells or feed marine wildlife. Use reef-safe products where appropriate, keep distance from nesting animals and follow local rules on protected lagoons. Ask before photographing Indigenous communities and support locally owned guides and homestays. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Palawan (El Nido & Coron) Chicken Inasal",
      "Palawan (El Nido & Coron) regional cuisine market",
      "Mimaropa — Philippines local food"
    ],
    "houseQueries": [
      "Palawan (El Nido & Coron) local traditional architecture",
      "Mimaropa — Philippines historic buildings houses",
      "Palawan (El Nido & Coron) traditional streets architecture"
    ]
  },
  "geiranger": {
    "countryName": "Norway",
    "formation": "Geirangerfjord is part of western Norway’s steep glacial fjord landscape. Ice carved deep valleys that were later flooded by the sea, leaving high rock walls, waterfalls and small farms on narrow shelves. The famous cascades are seasonal expressions of snowmelt and rainfall, while abandoned farmsteads show how people adapted to difficult terrain long before mass tourism.\n\nRegional position: Møre og Romsdal — Norway. Norway’s coast is deeply indented by fjords, with mountains, glaciers, waterfalls and high plateaus inland. Weather varies between the wet west coast, colder inland areas and the Arctic north. Mountain roads and ferry schedules can be seasonal, and daylight varies dramatically through the year. Visitors should use marked routes and respect grazing areas, fragile tundra and wildlife habitats. In Geirangerfjord, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Norway has low seismic activity with mostly minor offshore tremors, though steep fjord rockwalls carry localized rockslide/tsunami monitoring (such as Åkneset near Geiranger). That background should not be mistaken for a precise forecast for Geirangerfjord; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe fjord can be explored from viewpoints, walking routes and boat services, but the best option depends on weather, cruise traffic and seasonal transport. Mountain roads may be closed or restricted outside summer. Check local road and ferry notices, allow time for narrow roads and do not assume that a viewpoint is accessible in every month. For Geirangerfjord, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Marine life, seabirds, mountain vegetation, forests and upland pastures. The main ecological setting is specific to Geirangerfjord: Møre og Romsdal — Norway. Norway’s coast is deeply indented by fjords, with mountains, glaciers, waterfalls and high plateaus inland. Weather varies between the wet west coast, colder inland areas and the Arctic north. Mountain roads and ferry schedules can be seasonal, and daylight varies dramatically through the year. Visitors should use marked routes and respect grazing areas, fragile tundra and wildlife habitats.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Use marked paths and avoid approaching cliff edges for photographs. Keep drones away from wildlife and follow local restrictions near nesting sites and farms. The fjord is a protected landscape and a home for residents; reduce noise, carry out rubbish and respect private land and farm tracks.",
    "beachesAndIslands": "Geirangerfjord, Storfjord, waterfalls, saltwater inlet and steep mountain streams. The waterscape belongs to Møre og Romsdal — Norway, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe fjord can be explored from viewpoints, walking routes and boat services, but the best option depends on weather, cruise traffic and seasonal transport. Mountain roads may be closed or restricted outside summer. Check local road and ferry notices, allow time for narrow roads and do not assume that a viewpoint is accessible in every month. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Geirangerfjord is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Historic timber farmsteads, grass roofs, small fjord settlements and mountain buildings. The built landscape around Geirangerfjord includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nGeirangerfjord is part of western Norway’s steep glacial fjord landscape. Ice carved deep valleys that were later flooded by the sea, leaving high rock walls, waterfalls and small farms on narrow shelves. The famous cascades are seasonal expressions of snowmelt and rainfall, while abandoned farmsteads show how people adapted to difficult terrain long before mass tourism. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Geirangerfjord is best understood through dishes and products actually associated with this destination or its surrounding region: Norwegian salmon & brown cheese (Brunost), Fårikål (lamb & cabbage), Waffles with berry jam. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Geirangerfjord is part of western Norway’s steep glacial fjord landscape. Ice carved deep valleys that were later flooded by the sea, leaving high rock walls, waterfalls and small farms on narrow shelves. The famous cascades are seasonal expressions of snowmelt and rainfall, while abandoned farmsteads show how people adapted to difficult terrain long before mass tourism. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Geirangerfjord include Tourism, ferries, guiding, accommodation, farming and local food production. These activities are linked to the area's physical setting and transport connections: Møre og Romsdal — Norway. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy combines petroleum, shipping, fisheries, hydropower, manufacturing, services and technology. Public welfare institutions and collective bargaining shape employment and social policy. Rural settlement, high living costs, regional transport and the transition away from fossil-fuel dependence are recurring issues. The oil fund is a public financial institution, not a private savings account, and its role is part of the country’s long-term fiscal framework. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Geirangerfjord.",
    "developmentAndEconomy": "The regional economy of Geirangerfjord is shaped by Tourism, ferries, guiding, accommodation, farming and local food production. The fjord can be explored from viewpoints, walking routes and boat services, but the best option depends on weather, cruise traffic and seasonal transport. Mountain roads may be closed or restricted outside summer. Check local road and ferry notices, allow time for narrow roads and do not assume that a viewpoint is accessible in every month. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy combines petroleum, shipping, fisheries, hydropower, manufacturing, services and technology. Public welfare institutions and collective bargaining shape employment and social policy. Rural settlement, high living costs, regional transport and the transition away from fossil-fuel dependence are recurring issues. The oil fund is a public financial institution, not a private savings account, and its role is part of the country’s long-term fiscal framework. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Geirangerfjord.",
    "peopleAndSociety": "The people and community life of Geirangerfjord reflect Western Norwegian coastal and mountain communities with dispersed rural settlements. Geirangerfjord is part of western Norway’s steep glacial fjord landscape. Ice carved deep valleys that were later flooded by the sea, leaving high rock walls, waterfalls and small farms on narrow shelves. The famous cascades are seasonal expressions of snowmelt and rainfall, while abandoned farmsteads show how people adapted to difficult terrain long before mass tourism.\n\nNorwegian is used in two written standards, Bokmål and Nynorsk, and Sami languages are spoken in the north. Outdoor recreation, literature, folk music and local food traditions are important, but city life in Oslo and Bergen differs from coastal villages and inland communities. Sami duodji craft, joik singing and reindeer-herding knowledge are living cultural traditions rather than historical curiosities. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Traditional farm life, local food, boat culture and Norwegian national celebrations. These practices belong to the wider local cultural landscape of Geirangerfjord, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nNorwegian is used in two written standards, Bokmål and Nynorsk, and Sami languages are spoken in the north. Outdoor recreation, literature, folk music and local food traditions are important, but city life in Oslo and Bergen differs from coastal villages and inland communities. Sami duodji craft, joik singing and reindeer-herding knowledge are living cultural traditions rather than historical curiosities. Use marked paths and avoid approaching cliff edges for photographs. Keep drones away from wildlife and follow local restrictions near nesting sites and farms. The fjord is a protected landscape and a home for residents; reduce noise, carry out rubbish and respect private land and farm tracks. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Geirangerfjord Norwegian salmon & brown cheese (Brunost)",
      "Geirangerfjord regional cuisine market",
      "Møre og Romsdal — Norway local food"
    ],
    "houseQueries": [
      "Geirangerfjord local traditional architecture",
      "Møre og Romsdal — Norway historic buildings houses",
      "Geirangerfjord traditional streets architecture"
    ]
  },
  "grand-canyon": {
    "countryName": "United States",
    "formation": "The Grand Canyon is a vast river-carved landscape exposing layers of rock that record hundreds of millions of years of geological history. The Colorado River continues to shape the canyon, while uplift of the Colorado Plateau created the elevation and relief visitors see today. Indigenous peoples have deep cultural and contemporary connections to the canyon; it is not simply an empty wilderness or a single viewpoint.\n\nRegional position: Arizona — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest. In Grand Canyon, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "Grand Canyon lies on the Colorado Plateau, but the wider region is not geologically motionless. The National Park Service describes numerous normal faults cutting the canyon; the Hurricane and Toroweap faults in northwestern Arizona preserve evidence of significant movement over geological time. This is a regional geological description, not a prediction of when an earthquake may occur.\n\nFor visitors, the physical hazards most directly associated with the canyon landscape include steep and unstable rock slopes, sudden changes in weather, extreme summer heat, flash flooding in side canyons and the demanding conditions of the Colorado River corridor. Conditions differ sharply between the rim, inner canyon and river. Follow current National Park Service alerts and closures, and treat official trail and weather information as more reliable than a general destination summary.",
    "beachesAndIslands": "Colorado River, tributaries, seasonal washes and desert groundwater sources. The waterscape belongs to Arizona — United States, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nDecide whether the visit is a rim experience, a short trail or a strenuous descent before setting out. Distances and elevation changes are easy to underestimate, and temperatures can differ sharply between the rim and inner canyon. Check National Park Service alerts, water availability, shuttle routes and trail conditions; never rely on a return climb being quick. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Grand Canyon is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Historic rim lodges, ranger buildings and Indigenous cultural landscapes. The built landscape around Grand Canyon includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Grand Canyon is a vast river-carved landscape exposing layers of rock that record hundreds of millions of years of geological history. The Colorado River continues to shape the canyon, while uplift of the Colorado Plateau created the elevation and relief visitors see today. Indigenous peoples have deep cultural and contemporary connections to the canyon; it is not simply an empty wilderness or a single viewpoint. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Grand Canyon is best understood through dishes and products actually associated with this destination or its surrounding region: Navajo frybread tacos, Sonoran hot dogs, Prickly pear prickly-lemonade. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Grand Canyon is a vast river-carved landscape exposing layers of rock that record hundreds of millions of years of geological history. The Colorado River continues to shape the canyon, while uplift of the Colorado Plateau created the elevation and relief visitors see today. Indigenous peoples have deep cultural and contemporary connections to the canyon; it is not simply an empty wilderness or a single viewpoint. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Pinyon-juniper woodland, ponderosa forests, condors, bighorn sheep and desert species. The main ecological setting is specific to Grand Canyon: Arizona — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay behind barriers, carry out all waste and do not feed wildlife. Use designated trails to limit erosion and protect archaeological sites. Learn about the canyon’s Indigenous nations and respect restricted cultural areas; a responsible visit includes listening to the people whose histories are rooted there.",
    "carsAndIndustry": "Regional industries and livelihoods around Grand Canyon include Tourism, park services, guiding, transport, hospitality and Indigenous regional economies. These activities are linked to the area's physical setting and transport connections: Arizona — United States. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Grand Canyon.",
    "developmentAndEconomy": "The regional economy of Grand Canyon is shaped by Tourism, park services, guiding, transport, hospitality and Indigenous regional economies. Decide whether the visit is a rim experience, a short trail or a strenuous descent before setting out. Distances and elevation changes are easy to underestimate, and temperatures can differ sharply between the rim and inner canyon. Check National Park Service alerts, water availability, shuttle routes and trail conditions; never rely on a return climb being quick. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Grand Canyon.",
    "peopleAndSociety": "The people and community life of Grand Canyon reflect Hualapai, Havasupai, Hopi, Navajo and other Indigenous nations with distinct histories. The Grand Canyon is a vast river-carved landscape exposing layers of rock that record hundreds of millions of years of geological history. The Colorado River continues to shape the canyon, while uplift of the Colorado Plateau created the elevation and relief visitors see today. Indigenous peoples have deep cultural and contemporary connections to the canyon; it is not simply an empty wilderness or a single viewpoint.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Indigenous cultural knowledge, outdoor education, park conservation and tribal heritage. These practices belong to the wider local cultural landscape of Grand Canyon, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Stay behind barriers, carry out all waste and do not feed wildlife. Use designated trails to limit erosion and protect archaeological sites. Learn about the canyon’s Indigenous nations and respect restricted cultural areas; a responsible visit includes listening to the people whose histories are rooted there. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Grand Canyon Navajo frybread tacos",
      "Grand Canyon regional cuisine market",
      "Arizona — United States local food"
    ],
    "houseQueries": [
      "Grand Canyon local traditional architecture",
      "Arizona — United States historic buildings houses",
      "Grand Canyon traditional streets architecture"
    ],
    "sources": [
      {
        "title": "National Park Service — Grand Canyon geology and faults",
        "url": "https://www.nps.gov/grca/learn/nature/grca-geology.htm"
      },
      {
        "title": "USGS — Geology of Grand Canyon National Park",
        "url": "https://www.usgs.gov/geology-and-ecology-of-national-parks/geology-grand-canyon-national-park"
      },
      {
        "title": "US National Park Service — Grand Canyon",
        "url": "https://www.nps.gov/grca/index.htm"
      }
    ]
  },
  "san-francisco": {
    "countryName": "United States",
    "formation": "San Francisco grew around a deep natural harbour and hills at the entrance to San Francisco Bay. Its history includes Ohlone homelands, Spanish and Mexican periods, the Gold Rush, Chinese immigration, port labour, earthquake and fire, and twentieth-century technology industries. The city’s neighbourhoods are compact on a map but separated by steep slopes, microclimates and distinct social histories.\n\nRegional position: California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest. In San Francisco, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "San Francisco is in one of the United States' most seismically active metropolitan regions. The Bay Area is influenced by several active faults, notably the San Andreas and Hayward systems, as well as other mapped and less visible faults. The California Geological Survey identifies the Bay Area among the state's higher earthquake-shaking-potential areas; expected shaking also depends on the distance to a fault and the ground beneath a neighbourhood.\n\nThe city's waterfront, hills and filled or soft-soil areas do not respond identically during an earthquake. This is why a single citywide label cannot describe the risk of every building or district. Other local hazards include coastal flooding, wildfire smoke in the wider region, and steep-slope instability. For current preparedness and hazard information, use the City and County of San Francisco and California Geological Survey resources.",
    "beachesAndIslands": "San Francisco Bay, Golden Gate, Pacific coast, tidal wetlands and harbour piers. The waterscape belongs to California — United States, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nWeather can differ between the sunny Mission, windy waterfront and foggy western side on the same day. Layered clothing is useful, and hills make walking more strenuous than distances suggest. Use public transit for cross-city trips, check cable-car operating details and reserve Alcatraz tickets through official channels. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where San Francisco is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Victorian and Edwardian houses, Mission Revival buildings, Chinatown streets and modern towers. The built landscape around San Francisco includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nSan Francisco grew around a deep natural harbour and hills at the entrance to San Francisco Bay. Its history includes Ohlone homelands, Spanish and Mexican periods, the Gold Rush, Chinese immigration, port labour, earthquake and fire, and twentieth-century technology industries. The city’s neighbourhoods are compact on a map but separated by steep slopes, microclimates and distinct social histories. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of San Francisco is best understood through dishes and products actually associated with this destination or its surrounding region: Sourdough clam chowder bread bowl, Mission-style burritos, Dungeness crab, Ghirardelli chocolate. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. San Francisco grew around a deep natural harbour and hills at the entrance to San Francisco Bay. Its history includes Ohlone homelands, Spanish and Mexican periods, the Gold Rush, Chinese immigration, port labour, earthquake and fire, and twentieth-century technology industries. The city’s neighbourhoods are compact on a map but separated by steep slopes, microclimates and distinct social histories. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Coastal scrub, grasslands, wetlands, sea lions, seabirds and estuarine habitats. The main ecological setting is specific to San Francisco: California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect unhoused residents and do not film people in distress. Keep belongings secure, follow park and coastal rules, and avoid leaving food or litter in wildlife areas. The city is a community with housing pressures, so be considerate in residential streets and support local businesses.",
    "carsAndIndustry": "Regional industries and livelihoods around San Francisco include Technology, finance, tourism, education, health, port services and creative industries. These activities are linked to the area's physical setting and transport connections: California — United States. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of San Francisco.",
    "developmentAndEconomy": "The regional economy of San Francisco is shaped by Technology, finance, tourism, education, health, port services and creative industries. Weather can differ between the sunny Mission, windy waterfront and foggy western side on the same day. Layered clothing is useful, and hills make walking more strenuous than distances suggest. Use public transit for cross-city trips, check cable-car operating details and reserve Alcatraz tickets through official channels. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around San Francisco.",
    "peopleAndSociety": "The people and community life of San Francisco reflect Ohlone histories, migration, immigration, neighbourhood identities and social movements. San Francisco grew around a deep natural harbour and hills at the entrance to San Francisco Bay. Its history includes Ohlone homelands, Spanish and Mexican periods, the Gold Rush, Chinese immigration, port labour, earthquake and fire, and twentieth-century technology industries. The city’s neighbourhoods are compact on a map but separated by steep slopes, microclimates and distinct social histories.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Pride, Chinese New Year, Carnaval, Fleet Week and neighbourhood street festivals. These practices belong to the wider local cultural landscape of San Francisco, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Respect unhoused residents and do not film people in distress. Keep belongings secure, follow park and coastal rules, and avoid leaving food or litter in wildlife areas. The city is a community with housing pressures, so be considerate in residential streets and support local businesses. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "San Francisco Sourdough clam chowder bread bowl",
      "San Francisco regional cuisine market",
      "California — United States local food"
    ],
    "houseQueries": [
      "San Francisco local traditional architecture",
      "California — United States historic buildings houses",
      "San Francisco traditional streets architecture"
    ],
    "sources": [
      {
        "title": "California Geological Survey — Earthquake shaking potential",
        "url": "https://www.conservation.ca.gov/cgs/sh/earthquake-shaking-potential"
      },
      {
        "title": "USGS — California earthquake information",
        "url": "https://www.usgs.gov/programs/earthquake-hazards/science/information-region-california"
      }
    ]
  },
  "los-angeles": {
    "countryName": "United States",
    "formation": "Los Angeles is a region of interconnected neighbourhoods spread across a broad basin between mountains and the Pacific. Its growth was shaped by Indigenous Tongva and other communities, Spanish and Mexican periods, railways, water infrastructure, film production, aerospace and car-oriented suburban development. The Hollywood sign is only one small element in a metropolitan area with many cultural centres.\n\nRegional position: California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest. In Los Angeles, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "Los Angeles sits within the complex tectonic setting of Southern California, where the Pacific and North American plates move past one another across a broad network of faults. The San Andreas Fault is important, but it is not the only source of earthquake hazard: faults beneath and around the Los Angeles Basin also contribute to regional shaking potential. California's official hazard maps show that risk varies substantially across the state and within metropolitan areas.\n\nLocal conditions matter. Sedimentary basin deposits can amplify shaking, while hillside districts face different terrain-related issues such as landslides and debris flows during intense rain. Heat, drought and wildfire are also important parts of the region's environmental profile. A responsible overview distinguishes long-term geological hazard from a prediction: no paragraph can forecast the timing or size of a future earthquake.",
    "beachesAndIslands": "Pacific coast, Los Angeles River, harbour, reservoirs and coastal lagoons. The waterscape belongs to California — United States, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nDo not plan Los Angeles as a compact walking city. Distances, traffic and parking can dominate the day, so group activities by area and consider rail or bus where routes work. Coastal weather may be cooler than inland valleys, and heat or wildfire conditions can affect outdoor plans. Check event traffic and venue rules before travelling. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Los Angeles is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Spanish and Mexican adobe, Craftsman houses, Spanish Colonial Revival and mid-century modern buildings. The built landscape around Los Angeles includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nLos Angeles is a region of interconnected neighbourhoods spread across a broad basin between mountains and the Pacific. Its growth was shaped by Indigenous Tongva and other communities, Spanish and Mexican periods, railways, water infrastructure, film production, aerospace and car-oriented suburban development. The Hollywood sign is only one small element in a metropolitan area with many cultural centres. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Los Angeles is best understood through dishes and products actually associated with this destination or its surrounding region: Street birria & al pastor tacos, In-N-Out burger, Korean BBQ in Koreatown, California avocado toast. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Los Angeles is a region of interconnected neighbourhoods spread across a broad basin between mountains and the Pacific. Its growth was shaped by Indigenous Tongva and other communities, Spanish and Mexican periods, railways, water infrastructure, film production, aerospace and car-oriented suburban development. The Hollywood sign is only one small element in a metropolitan area with many cultural centres. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Chaparral, coastal sage scrub, oak woodland, wetlands, marine habitats and mountain wildlife. The main ecological setting is specific to Los Angeles: California — United States. The continental scale explains much of the country’s environmental variety: Arctic tundra in Alaska, deserts in the Southwest, temperate forests in the East, prairie grasslands, the Great Lakes, the Mississippi basin and Pacific mountain ranges. National parks protect only part of this ecological range; many landscapes are also working farms, Indigenous homelands and inhabited rural regions. Travel distances can be much longer than a map’s city labels suggest.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect the region’s Indigenous history and do not enter restricted canyon, fire or habitat areas. Use legal parking, keep valuables out of sight and follow beach and trail regulations. Film and celebrity culture can make people targets for cameras; never photograph private individuals without consent.",
    "carsAndIndustry": "Regional industries and livelihoods around Los Angeles include Entertainment, aerospace, technology, international trade, fashion, education and logistics. These activities are linked to the area's physical setting and transport connections: California — United States. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Los Angeles.",
    "developmentAndEconomy": "The regional economy of Los Angeles is shaped by Entertainment, aerospace, technology, international trade, fashion, education and logistics. Do not plan Los Angeles as a compact walking city. Distances, traffic and parking can dominate the day, so group activities by area and consider rail or bus where routes work. Coastal weather may be cooler than inland valleys, and heat or wildfire conditions can affect outdoor plans. Check event traffic and venue rules before travelling. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nPublic life is shaped by federalism, immigration, racial and regional histories, religious diversity, a large private economy and active civic organisations. Health care, education, housing, transport and voting procedures differ by state and locality, so a national average rarely describes an individual community. The economy combines technology, finance, agriculture, manufacturing, energy, entertainment and research, with major differences between metropolitan regions and rural areas. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Los Angeles.",
    "peopleAndSociety": "The people and community life of Los Angeles reflect Mexican, Central American, Asian, Black and Indigenous histories with strong neighbourhood identities. Los Angeles is a region of interconnected neighbourhoods spread across a broad basin between mountains and the Pacific. Its growth was shaped by Indigenous Tongva and other communities, Spanish and Mexican periods, railways, water infrastructure, film production, aerospace and car-oriented suburban development. The Hollywood sign is only one small element in a metropolitan area with many cultural centres.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mexican-American celebrations, Lunar New Year, Pride, film festivals and local parades. These practices belong to the wider local cultural landscape of Los Angeles, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nThe country has no single everyday culture that represents all residents. English is dominant in public life, Spanish is widely used, and hundreds of Indigenous and immigrant languages are spoken. Regional food traditions reflect Indigenous ingredients, African American cooking, European settlement, Latin American migration and Asian diasporas. Jazz, blues, country, hip-hop, film, literature and scientific institutions all developed through exchange among communities rather than from one uniform tradition. Respect the region’s Indigenous history and do not enter restricted canyon, fire or habitat areas. Use legal parking, keep valuables out of sight and follow beach and trail regulations. Film and celebrity culture can make people targets for cameras; never photograph private individuals without consent. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Los Angeles Street birria & al pastor tacos",
      "Los Angeles regional cuisine market",
      "California — United States local food"
    ],
    "houseQueries": [
      "Los Angeles local traditional architecture",
      "California — United States historic buildings houses",
      "Los Angeles traditional streets architecture"
    ],
    "sources": [
      {
        "title": "California Geological Survey — Earthquake shaking potential",
        "url": "https://www.conservation.ca.gov/cgs/sh/earthquake-shaking-potential"
      },
      {
        "title": "California Geological Survey — Significant earthquakes and faults",
        "url": "https://www.conservation.ca.gov/cgs/earthquakes/significant"
      }
    ]
  },
  "banff": {
    "countryName": "Canada",
    "formation": "Banff and Lake Louise sit within the Canadian Rockies, where glacial erosion, uplift and changing climate produced steep valleys, hanging glaciers and clear alpine lakes. The turquoise colour of some lakes comes from fine rock flour suspended in glacial meltwater, not artificial colouring. The town, railway history and national park management are part of the story as much as the mountain scenery.\n\nRegional position: Alberta — Canada. Canada spans Arctic tundra, boreal forest, prairie, Great Lakes, Atlantic and Pacific coasts, the Rocky Mountains and extensive freshwater systems. Distances are enormous, and winter conditions can affect roads and flights. Wildlife viewing requires distance and food-storage rules; parks protect ecological corridors as well as scenery. In northern regions, daylight, weather and limited services shape the practicalities of travel. In Banff & Lake Louise, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Central Canada and the Rockies (Banff) have very low seismic risk; major earthquakes occur mainly along the Pacific Cascadia subduction zone (e.g., 1700 Cascadia M9.0, 1949 Haida Gwaii M8.1). That background should not be mistaken for a precise forecast for Banff & Lake Louise; exposure changes with local ground conditions, slope, distance from water and building design.\n\nPopular lakes require advance transport planning. Parks Canada notes that parking is limited at Lake Louise and recommends shuttles or public transit; access arrangements can change by season. Hiking conditions depend on snow, wildlife activity and trail closures, so check official park alerts on the day. Do not assume a short trail is risk-free in mountain weather. For Banff & Lake Louise, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "beachesAndIslands": "Bow River, Lake Louise, Moraine Lake, glacial streams and Rocky Mountain watersheds. The waterscape belongs to Alberta — Canada, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nPopular lakes require advance transport planning. Parks Canada notes that parking is limited at Lake Louise and recommends shuttles or public transit; access arrangements can change by season. Hiking conditions depend on snow, wildlife activity and trail closures, so check official park alerts on the day. Do not assume a short trail is risk-free in mountain weather. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Banff & Lake Louise is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Railway-era hotels, timber lodges, mountain homes and park visitor facilities. The built landscape around Banff & Lake Louise includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nBanff and Lake Louise sit within the Canadian Rockies, where glacial erosion, uplift and changing climate produced steep valleys, hanging glaciers and clear alpine lakes. The turquoise colour of some lakes comes from fine rock flour suspended in glacial meltwater, not artificial colouring. The town, railway history and national park management are part of the story as much as the mountain scenery. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Banff & Lake Louise is best understood through dishes and products actually associated with this destination or its surrounding region: Alberta bison burger, BeaverTails pastry, Maple cedar salmon. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Banff and Lake Louise sit within the Canadian Rockies, where glacial erosion, uplift and changing climate produced steep valleys, hanging glaciers and clear alpine lakes. The turquoise colour of some lakes comes from fine rock flour suspended in glacial meltwater, not artificial colouring. The town, railway history and national park management are part of the story as much as the mountain scenery. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "natureAndWildlife": "Conifer forests, alpine meadows, wetlands, grizzly and black bears, elk and bighorn sheep. The main ecological setting is specific to Banff & Lake Louise: Alberta — Canada. Canada spans Arctic tundra, boreal forest, prairie, Great Lakes, Atlantic and Pacific coasts, the Rocky Mountains and extensive freshwater systems. Distances are enormous, and winter conditions can affect roads and flights. Wildlife viewing requires distance and food-storage rules; parks protect ecological corridors as well as scenery. In northern regions, daylight, weather and limited services shape the practicalities of travel.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Keep a generous distance from wildlife, store food as park rules require and never feed animals. Stay on marked trails to protect fragile alpine plants and avoid walking on lake ice unless authorities explicitly permit it. The park is an ecosystem first and a scenic destination second.",
    "carsAndIndustry": "Regional industries and livelihoods around Banff & Lake Louise include Tourism, park management, guiding, accommodation, transport and outdoor retail. These activities are linked to the area's physical setting and transport connections: Alberta — Canada. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes energy, mining, agriculture, forestry, manufacturing, finance, technology, education and services. Resource regions and large metropolitan areas have different labour markets and housing pressures. English and French are official at the federal level, while Indigenous languages and immigrant languages are important in communities. Reconciliation, immigration, housing affordability and climate adaptation remain major public questions. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Banff & Lake Louise.",
    "developmentAndEconomy": "The regional economy of Banff & Lake Louise is shaped by Tourism, park management, guiding, accommodation, transport and outdoor retail. Popular lakes require advance transport planning. Parks Canada notes that parking is limited at Lake Louise and recommends shuttles or public transit; access arrangements can change by season. Hiking conditions depend on snow, wildlife activity and trail closures, so check official park alerts on the day. Do not assume a short trail is risk-free in mountain weather. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes energy, mining, agriculture, forestry, manufacturing, finance, technology, education and services. Resource regions and large metropolitan areas have different labour markets and housing pressures. English and French are official at the federal level, while Indigenous languages and immigrant languages are important in communities. Reconciliation, immigration, housing affordability and climate adaptation remain major public questions. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Banff & Lake Louise.",
    "peopleAndSociety": "The people and community life of Banff & Lake Louise reflect Indigenous Bow Valley histories, Treaty 7 First Nations, Métis communities and seasonal workers. Banff and Lake Louise sit within the Canadian Rockies, where glacial erosion, uplift and changing climate produced steep valleys, hanging glaciers and clear alpine lakes. The turquoise colour of some lakes comes from fine rock flour suspended in glacial meltwater, not artificial colouring. The town, railway history and national park management are part of the story as much as the mountain scenery.\n\nCanadian cultural life is plural and regionally varied. Indigenous art, language revitalisation and land-based knowledge are central, while French-language arts in Quebec, Acadian culture, prairie music, Inuit throat singing and immigrant cultural organisations add further traditions. Food varies from Atlantic seafood and prairie grains to Pacific salmon and multicultural city cuisines. The familiar image of a single national wilderness overlooks vibrant urban life. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Indigenous cultural interpretation, mountain recreation, railway heritage and outdoor education. These practices belong to the wider local cultural landscape of Banff & Lake Louise, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nCanadian cultural life is plural and regionally varied. Indigenous art, language revitalisation and land-based knowledge are central, while French-language arts in Quebec, Acadian culture, prairie music, Inuit throat singing and immigrant cultural organisations add further traditions. Food varies from Atlantic seafood and prairie grains to Pacific salmon and multicultural city cuisines. The familiar image of a single national wilderness overlooks vibrant urban life. Keep a generous distance from wildlife, store food as park rules require and never feed animals. Stay on marked trails to protect fragile alpine plants and avoid walking on lake ice unless authorities explicitly permit it. The park is an ecosystem first and a scenic destination second. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Banff & Lake Louise Alberta bison burger",
      "Banff & Lake Louise regional cuisine market",
      "Alberta — Canada local food"
    ],
    "houseQueries": [
      "Banff & Lake Louise local traditional architecture",
      "Alberta — Canada historic buildings houses",
      "Banff & Lake Louise traditional streets architecture"
    ],
    "sources": [
      {
        "title": "Parks Canada — Banff National Park",
        "url": "https://parks.canada.ca/pn-np/ab/banff"
      },
      {
        "title": "Parks Canada — Lake Louise and visitor access",
        "url": "https://parks.canada.ca/pn-np/ab/banff/visit/les10-top10/louise?wbdisable=true"
      }
    ]
  },
  "meksika": {
    "countryName": "Mexico",
    "formation": "The Tulum coast and Chichén Itzá belong to different but connected chapters of Maya history. Tulum was a coastal settlement and trading point in the Postclassic period, while Chichén Itzá was a major political and ceremonial centre whose architecture reflects long regional development and exchange. The Yucatán’s limestone bedrock stores freshwater in underground systems and cenotes, making water central to settlement and sacred life.\n\nRegional position: Yucatán Peninsula — Mexico. Mexico includes deserts, high volcanic plateaus, tropical forests, mangroves, coral reefs and two long coastlines. The Yucatán’s limestone terrain contains cenotes, while the central highlands have volcanoes and high-altitude cities. Hurricane exposure, heat, altitude and water scarcity vary regionally. Archaeological sites and natural reserves often require regulated access to protect fragile remains and habitats. In Tulum & Chichén Itzá, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Southern and central Mexico are highly seismically active along the Cocos subduction zone (e.g., 1985 Mexico City M8.0, 2017 Puebla M7.1), while the Yucatán Peninsula (Tulum/Cancún) is seismically quiet. That background should not be mistaken for a precise forecast for Tulum & Chichén Itzá; exposure changes with local ground conditions, slope, distance from water and building design.\n\nTreat Tulum’s coastal ruins and Chichén Itzá as separate excursions; the road journey is longer than a casual map glance suggests. Heat and sun exposure are significant at archaeological sites, and cenote access may have separate rules. Check official site tickets, opening hours and transport before committing to a day trip. For Tulum & Chichén Itzá, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Tropical dry forest, mangroves, coastal dunes, reefs, jaguars, birds and sea turtles. The main ecological setting is specific to Tulum & Chichén Itzá: Yucatán Peninsula — Mexico. Mexico includes deserts, high volcanic plateaus, tropical forests, mangroves, coral reefs and two long coastlines. The Yucatán’s limestone terrain contains cenotes, while the central highlands have volcanoes and high-altitude cities. Hurricane exposure, heat, altitude and water scarcity vary regionally. Archaeological sites and natural reserves often require regulated access to protect fragile remains and habitats.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not climb restricted structures, touch carved surfaces or take archaeological material. Use reef- and cenote-conscious operators, shower before entering sensitive waters when requested and avoid sunscreen products prohibited by local rules. Respect Maya communities and learn from locally led guides.",
    "beachesAndIslands": "Caribbean coast, cenotes, underground rivers, limestone caves and reef waters. The waterscape belongs to Yucatán Peninsula — Mexico, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nTreat Tulum’s coastal ruins and Chichén Itzá as separate excursions; the road journey is longer than a casual map glance suggests. Heat and sun exposure are significant at archaeological sites, and cenote access may have separate rules. Check official site tickets, opening hours and transport before committing to a day trip. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Tulum & Chichén Itzá is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Maya limestone temples and platforms, Tulum’s coastal walls and contemporary Yucatec homes. The built landscape around Tulum & Chichén Itzá includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Tulum coast and Chichén Itzá belong to different but connected chapters of Maya history. Tulum was a coastal settlement and trading point in the Postclassic period, while Chichén Itzá was a major political and ceremonial centre whose architecture reflects long regional development and exchange. The Yucatán’s limestone bedrock stores freshwater in underground systems and cenotes, making water central to settlement and sacred life. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Tulum & Chichén Itzá is best understood through dishes and products actually associated with this destination or its surrounding region: Tacos al pastor, Cochinita pibil (Yucatán slow-roasted pork), Guacamole & fresh ceviche, Churros. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Tulum coast and Chichén Itzá belong to different but connected chapters of Maya history. Tulum was a coastal settlement and trading point in the Postclassic period, while Chichén Itzá was a major political and ceremonial centre whose architecture reflects long regional development and exchange. The Yucatán’s limestone bedrock stores freshwater in underground systems and cenotes, making water central to settlement and sacred life. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Tulum & Chichén Itzá include Tourism, agriculture, construction, fishing, crafts and regional transport. These activities are linked to the area's physical setting and transport connections: Yucatán Peninsula — Mexico. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes manufacturing, automotive and electronics supply chains, oil and gas, agriculture, tourism, remittances, logistics and services. The US–Mexico economic relationship shapes trade and migration, while inequality and informal employment remain important. Indigenous language rights, water stress, urban growth and public security affect regions differently. The country’s size and diversity make a single national description inadequate. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Tulum & Chichén Itzá.",
    "developmentAndEconomy": "The regional economy of Tulum & Chichén Itzá is shaped by Tourism, agriculture, construction, fishing, crafts and regional transport. Treat Tulum’s coastal ruins and Chichén Itzá as separate excursions; the road journey is longer than a casual map glance suggests. Heat and sun exposure are significant at archaeological sites, and cenote access may have separate rules. Check official site tickets, opening hours and transport before committing to a day trip. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes manufacturing, automotive and electronics supply chains, oil and gas, agriculture, tourism, remittances, logistics and services. The US–Mexico economic relationship shapes trade and migration, while inequality and informal employment remain important. Indigenous language rights, water stress, urban growth and public security affect regions differently. The country’s size and diversity make a single national description inadequate. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Tulum & Chichén Itzá.",
    "peopleAndSociety": "The people and community life of Tulum & Chichén Itzá reflect Yucatec Maya language and identity alongside Spanish-speaking towns and migrant communities. The Tulum coast and Chichén Itzá belong to different but connected chapters of Maya history. Tulum was a coastal settlement and trading point in the Postclassic period, while Chichén Itzá was a major political and ceremonial centre whose architecture reflects long regional development and exchange. The Yucatán’s limestone bedrock stores freshwater in underground systems and cenotes, making water central to settlement and sacred life.\n\nSpanish is widely used, but Mexico recognises many Indigenous languages and communities. Muralism, cinema, literature, popular music, craft traditions and religious festivals connect local histories to national life. Food traditions include maize, beans, chile, cacao, squash, seafood and regional cooking methods; tacos are a broad category, not one standard dish. Oaxaca, Yucatán, Puebla, the north and the coast each have distinctive culinary identities. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Maya weaving, cuisine, language, religious syncretism and community festivities. These practices belong to the wider local cultural landscape of Tulum & Chichén Itzá, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSpanish is widely used, but Mexico recognises many Indigenous languages and communities. Muralism, cinema, literature, popular music, craft traditions and religious festivals connect local histories to national life. Food traditions include maize, beans, chile, cacao, squash, seafood and regional cooking methods; tacos are a broad category, not one standard dish. Oaxaca, Yucatán, Puebla, the north and the coast each have distinctive culinary identities. Do not climb restricted structures, touch carved surfaces or take archaeological material. Use reef- and cenote-conscious operators, shower before entering sensitive waters when requested and avoid sunscreen products prohibited by local rules. Respect Maya communities and learn from locally led guides. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Tulum & Chichén Itzá Tacos al pastor",
      "Tulum & Chichén Itzá regional cuisine market",
      "Yucatán Peninsula — Mexico local food"
    ],
    "houseQueries": [
      "Tulum & Chichén Itzá local traditional architecture",
      "Yucatán Peninsula — Mexico historic buildings houses",
      "Tulum & Chichén Itzá traditional streets architecture"
    ]
  },
  "victoria-falls": {
    "countryName": "Zambia–Zimbabwe border region",
    "countryNames": [
      "Zambia",
      "Zimbabwe"
    ],
    "formation": "Victoria Falls lies on the Zambezi River between Zambia and Zimbabwe and is known locally as Mosi-oa-Tunya, “The Smoke That Thunders.” The river drops into a long basalt gorge, creating spray and a rainforest microclimate along the rim. Water volume changes with the seasonal cycle, so the visual experience is different at high and low flow; neither season tells the whole story.\n\nRegional position: Zambezi River — Zambia & Zimbabwe. Zambia is landlocked and contains high plateaus, woodland, wetlands and major river systems. The Zambezi creates the country’s southern boundary with Zimbabwe in some sections and feeds Victoria Falls; the falls are a shared destination, not a national border monument belonging to only one side. Seasonal rains affect roads, wildlife movement and water levels, so safari routes require local advice. In Victoria Falls, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Situated mostly on stable southern African crust with low-to-moderate rift tremors near Lake Kariba and the East African Rift borderlands. That background should not be mistaken for a precise forecast for Victoria Falls; exposure changes with local ground conditions, slope, distance from water and building design.\n\nThe two national park viewpoints are in different countries, so crossing the border requires valid documents and current entry arrangements. Check visa rules, park fees and bridge access before planning both sides. High water can create heavy spray that obscures views, while low water may reveal more rock detail; choose according to your priorities. For Victoria Falls, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Spray-zone rainforest, elephants, hippos, crocodiles, river birds and Zambezi habitats. The main ecological setting is specific to Victoria Falls: Zambezi River — Zambia & Zimbabwe. Zambia is landlocked and contains high plateaus, woodland, wetlands and major river systems. The Zambezi creates the country’s southern boundary with Zimbabwe in some sections and feeds Victoria Falls; the falls are a shared destination, not a national border monument belonging to only one side. Seasonal rains affect roads, wildlife movement and water levels, so safari routes require local advice.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Stay behind barriers and follow park staff instructions near cliffs and slippery paths. Do not approach wildlife or attempt river activities without licensed operators and verified safety standards. Respect local communities and avoid leaving litter in the rainforest or river corridor.",
    "beachesAndIslands": "Zambezi River, basalt gorges, spray forest and river channels on the Zambia–Zimbabwe border. The waterscape belongs to Zambezi River — Zambia & Zimbabwe, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nThe two national park viewpoints are in different countries, so crossing the border requires valid documents and current entry arrangements. Check visa rules, park fees and bridge access before planning both sides. High water can create heavy spray that obscures views, while low water may reveal more rock detail; choose according to your priorities. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Victoria Falls is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Railway and bridge heritage, local-town buildings, lodges and park visitor facilities. The built landscape around Victoria Falls includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nVictoria Falls lies on the Zambezi River between Zambia and Zimbabwe and is known locally as Mosi-oa-Tunya, “The Smoke That Thunders.” The river drops into a long basalt gorge, creating spray and a rainforest microclimate along the rim. Water volume changes with the seasonal cycle, so the visual experience is different at high and low flow; neither season tells the whole story. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Victoria Falls is best understood through dishes and products actually associated with this destination or its surrounding region: Sadza (maize porridge) & bream fish, Biltong dried meat, Zambezi ginger beer. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Victoria Falls lies on the Zambezi River between Zambia and Zimbabwe and is known locally as Mosi-oa-Tunya, “The Smoke That Thunders.” The river drops into a long basalt gorge, creating spray and a rainforest microclimate along the rim. Water volume changes with the seasonal cycle, so the visual experience is different at high and low flow; neither season tells the whole story. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Victoria Falls include Tourism, park services, hospitality, transport and cross-border trade in two countries. These activities are linked to the area's physical setting and transport connections: Zambezi River — Zambia & Zimbabwe. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nMining, agriculture, tourism, construction, energy and services contribute to the economy. Copper exports make the country sensitive to global commodity prices and investment conditions. Rural access to health care, schools, roads and electricity varies widely, while urban growth creates pressure on housing and public transport. English is the official language, and major local languages such as Bemba, Nyanja, Tonga and Lozi are widely used. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Victoria Falls.",
    "developmentAndEconomy": "The regional economy of Victoria Falls is shaped by Tourism, park services, hospitality, transport and cross-border trade in two countries. The two national park viewpoints are in different countries, so crossing the border requires valid documents and current entry arrangements. Check visa rules, park fees and bridge access before planning both sides. High water can create heavy spray that obscures views, while low water may reveal more rock detail; choose according to your priorities. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nMining, agriculture, tourism, construction, energy and services contribute to the economy. Copper exports make the country sensitive to global commodity prices and investment conditions. Rural access to health care, schools, roads and electricity varies widely, while urban growth creates pressure on housing and public transport. English is the official language, and major local languages such as Bemba, Nyanja, Tonga and Lozi are widely used. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Victoria Falls.",
    "peopleAndSociety": "The people and community life of Victoria Falls reflect Tonga, Lozi and other communities with distinct livelihoods on both sides of the border. Victoria Falls lies on the Zambezi River between Zambia and Zimbabwe and is known locally as Mosi-oa-Tunya, “The Smoke That Thunders.” The river drops into a long basalt gorge, creating spray and a rainforest microclimate along the rim. Water volume changes with the seasonal cycle, so the visual experience is different at high and low flow; neither season tells the whole story.\n\nZambia has many language communities and strong traditions of music, dance, basketry, pottery and storytelling. Ceremonies such as Kuomboka and Nc’wala have specific cultural and historical settings and should be approached with respect. Food often includes nshima with vegetables, fish or meat, but ingredients and meals differ among regions and households. Visitors should ask before photographing ceremonies or people. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mosi-oa-Tunya cultural memory, traditional music, crafts and Zambezi community life. These practices belong to the wider local cultural landscape of Victoria Falls, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nZambia has many language communities and strong traditions of music, dance, basketry, pottery and storytelling. Ceremonies such as Kuomboka and Nc’wala have specific cultural and historical settings and should be approached with respect. Food often includes nshima with vegetables, fish or meat, but ingredients and meals differ among regions and households. Visitors should ask before photographing ceremonies or people. Stay behind barriers and follow park staff instructions near cliffs and slippery paths. Do not approach wildlife or attempt river activities without licensed operators and verified safety standards. Respect local communities and avoid leaving litter in the rainforest or river corridor. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Victoria Falls Sadza (maize porridge) & bream fish",
      "Victoria Falls regional cuisine market",
      "Zambezi River — Zambia & Zimbabwe local food"
    ],
    "houseQueries": [
      "Victoria Falls local traditional architecture",
      "Zambezi River — Zambia & Zimbabwe historic buildings houses",
      "Victoria Falls traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Mosi-oa-Tunya / Victoria Falls",
        "url": "https://whc.unesco.org/en/list/509/"
      }
    ]
  },
  "cape-town": {
    "countryName": "South Africa",
    "formation": "Cape Town’s geography is defined by Table Mountain, the Atlantic coastline, the Cape Peninsula and the meeting of several ecological zones. The city’s history includes Indigenous Khoi and San communities, Dutch and British colonial rule, slavery, forced removals and apartheid. Its scenic districts are connected to a much more complex urban history, including the Cape Flats and townships that are often absent from postcard images.\n\nRegional position: Western Cape — South Africa. The country ranges from the dry Karoo and Kalahari margins to the Drakensberg, Highveld grasslands, subtropical east coast and Cape fynbos. Table Mountain is only a small part of a very varied biodiversity system. Distances are substantial, and road safety, wildlife rules, seasonal water availability and regional weather should be considered when planning a route. In Cape Town, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Low-to-moderate seismic activity; occasional minor tremors occur near the Western Cape (1969 Ceres M6.3) and mining regions. That background should not be mistaken for a precise forecast for Cape Town; exposure changes with local ground conditions, slope, distance from water and building design.\n\nTreat the peninsula, mountain, central city and Winelands as separate day areas. Wind can affect Table Mountain cableway operations, while mountain trails require weather checks and suitable footwear. Use reputable transport, check the latest park and beach guidance, and do not plan a remote hike alone simply because a route looks short on a map. For Cape Town, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Cape Floral Region fynbos, endemic plants, wetlands, kelp forests and coastal species. The main ecological setting is specific to Cape Town: Western Cape — South Africa. The country ranges from the dry Karoo and Kalahari margins to the Drakensberg, Highveld grasslands, subtropical east coast and Cape fynbos. Table Mountain is only a small part of a very varied biodiversity system. Distances are substantial, and road safety, wildlife rules, seasonal water availability and regional weather should be considered when planning a route.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Support locally led cultural visits and businesses, and avoid treating communities as photo subjects. Respect signs and access limits in nature reserves, use water carefully and keep a safe distance from baboons and other wildlife. The city’s history includes painful displacement; approach memorials and neighbourhood histories with care.",
    "beachesAndIslands": "Atlantic and Indian Ocean shores, Table Bay, False Bay, harbours and mountain streams. The waterscape belongs to Western Cape — South Africa, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nTreat the peninsula, mountain, central city and Winelands as separate day areas. Wind can affect Table Mountain cableway operations, while mountain trails require weather checks and suitable footwear. Use reputable transport, check the latest park and beach guidance, and do not plan a remote hike alone simply because a route looks short on a map. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Cape Town is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Cape Dutch gables, Victorian terraces, Bo-Kaap houses and contemporary city architecture. The built landscape around Cape Town includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nCape Town’s geography is defined by Table Mountain, the Atlantic coastline, the Cape Peninsula and the meeting of several ecological zones. The city’s history includes Indigenous Khoi and San communities, Dutch and British colonial rule, slavery, forced removals and apartheid. Its scenic districts are connected to a much more complex urban history, including the Cape Flats and townships that are often absent from postcard images. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Cape Town is best understood through dishes and products actually associated with this destination or its surrounding region: Bobotie spiced bake, Cape Malay curry, Braai barbecue, Biltong & Malva pudding. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Cape Town’s geography is defined by Table Mountain, the Atlantic coastline, the Cape Peninsula and the meeting of several ecological zones. The city’s history includes Indigenous Khoi and San communities, Dutch and British colonial rule, slavery, forced removals and apartheid. Its scenic districts are connected to a much more complex urban history, including the Cape Flats and townships that are often absent from postcard images. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Cape Town include Tourism, port logistics, finance, film, education, agriculture, wine and fisheries. These activities are linked to the area's physical setting and transport connections: Western Cape — South Africa. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes mining, manufacturing, finance, agriculture, tourism, energy and creative industries. Unemployment, inequality, electricity reliability, water management and transport are major policy questions. The three-capital arrangement reflects historical institutional development: Pretoria is the administrative capital, Cape Town the legislative seat and Bloemfontein the traditional judicial capital. Conditions vary greatly between metropolitan regions, small towns and rural provinces. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Cape Town.",
    "developmentAndEconomy": "The regional economy of Cape Town is shaped by Tourism, port logistics, finance, film, education, agriculture, wine and fisheries. Treat the peninsula, mountain, central city and Winelands as separate day areas. Wind can affect Table Mountain cableway operations, while mountain trails require weather checks and suitable footwear. Use reputable transport, check the latest park and beach guidance, and do not plan a remote hike alone simply because a route looks short on a map. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes mining, manufacturing, finance, agriculture, tourism, energy and creative industries. Unemployment, inequality, electricity reliability, water management and transport are major policy questions. The three-capital arrangement reflects historical institutional development: Pretoria is the administrative capital, Cape Town the legislative seat and Bloemfontein the traditional judicial capital. Conditions vary greatly between metropolitan regions, small towns and rural provinces. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Cape Town.",
    "peopleAndSociety": "The people and community life of Cape Town reflect Khoi and San histories, Xhosa communities, Malay heritage, migration and multilingual life. Cape Town’s geography is defined by Table Mountain, the Atlantic coastline, the Cape Peninsula and the meeting of several ecological zones. The city’s history includes Indigenous Khoi and San communities, Dutch and British colonial rule, slavery, forced removals and apartheid. Its scenic districts are connected to a much more complex urban history, including the Cape Flats and townships that are often absent from postcard images.\n\nSouth Africa has eleven official languages, with English widely used in business and public life and isiZulu, isiXhosa, Afrikaans, Sesotho and others important in communities. Music, storytelling, dance, sport and food reflect many traditions. Braai culture is common but not uniform; Cape Malay cooking, Xhosa and Zulu foodways, Indian South African cuisine and Afrikaans regional dishes each carry different histories. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Cape Minstrel Carnival, jazz, Malay cooking, wine harvest and Indigenous heritage. These practices belong to the wider local cultural landscape of Cape Town, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nSouth Africa has eleven official languages, with English widely used in business and public life and isiZulu, isiXhosa, Afrikaans, Sesotho and others important in communities. Music, storytelling, dance, sport and food reflect many traditions. Braai culture is common but not uniform; Cape Malay cooking, Xhosa and Zulu foodways, Indian South African cuisine and Afrikaans regional dishes each carry different histories. Support locally led cultural visits and businesses, and avoid treating communities as photo subjects. Respect signs and access limits in nature reserves, use water carefully and keep a safe distance from baboons and other wildlife. The city’s history includes painful displacement; approach memorials and neighbourhood histories with care. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Cape Town Bobotie spiced bake",
      "Cape Town regional cuisine market",
      "Western Cape — South Africa local food"
    ],
    "houseQueries": [
      "Cape Town local traditional architecture",
      "Western Cape — South Africa historic buildings houses",
      "Cape Town traditional streets architecture"
    ]
  },
  "dubai": {
    "countryName": "United Arab Emirates",
    "formation": "Dubai developed from a small Gulf trading and pearling settlement into a major port and aviation hub. Its creek connected merchant quarters, warehouses and souks before large-scale oil production and later diversification transformed the urban landscape. The city is part of the United Arab Emirates, a federation of seven emirates, and its legal and administrative arrangements should be distinguished from those of Abu Dhabi and other emirates.\n\nRegional position: Dubai — United Arab Emirates. The UAE combines the Hajar Mountains, gravel plains, desert dunes, mangrove habitats and a long coastline on the Gulf and Gulf of Oman. Water scarcity and extreme summer heat influence architecture, energy use and daily schedules. Nature reserves and restored wetlands offer a different perspective from city skylines, and desert environments are fragile even when they appear empty. In Dubai, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Low local seismic hazard, though tremors from earthquakes across the Zagros belt in Iran are occasionally felt in high-rise towers. That background should not be mistaken for a precise forecast for Dubai; exposure changes with local ground conditions, slope, distance from water and building design.\n\nHeat is a major planning factor for much of the year; schedule outdoor walks for cooler hours and use indoor transit connections where possible. Distances between older districts, beaches and newer developments can be substantial. Confirm current opening hours, transport changes and venue rules, particularly during religious holidays or extreme weather. For Dubai, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Desert scrub, salt flats, mangroves, coastal birds, turtles and marine habitats. The main ecological setting is specific to Dubai: Dubai — United Arab Emirates. The UAE combines the Hajar Mountains, gravel plains, desert dunes, mangrove habitats and a long coastline on the Gulf and Gulf of Oman. Water scarcity and extreme summer heat influence architecture, energy use and daily schedules. Nature reserves and restored wetlands offer a different perspective from city skylines, and desert environments are fragile even when they appear empty.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Respect local expectations around public behaviour, dress and photography, especially near government buildings, places of worship and family spaces. Do not photograph people without consent. Use licensed desert and water-sport operators and avoid activities that disturb wildlife or damage desert habitats.",
    "beachesAndIslands": "Persian Gulf shore, Dubai Creek, marinas, artificial islands and desert-edge waterways. The waterscape belongs to Dubai — United Arab Emirates, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nHeat is a major planning factor for much of the year; schedule outdoor walks for cooler hours and use indoor transit connections where possible. Distances between older districts, beaches and newer developments can be substantial. Confirm current opening hours, transport changes and venue rules, particularly during religious holidays or extreme weather. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Dubai is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Emirati courtyard houses, barjeel wind towers, shaded arcades and contemporary skyscrapers. The built landscape around Dubai includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nDubai developed from a small Gulf trading and pearling settlement into a major port and aviation hub. Its creek connected merchant quarters, warehouses and souks before large-scale oil production and later diversification transformed the urban landscape. The city is part of the United Arab Emirates, a federation of seven emirates, and its legal and administrative arrangements should be distinguished from those of Abu Dhabi and other emirates. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Dubai is best understood through dishes and products actually associated with this destination or its surrounding region: Shawarma & Machboos spiced rice, Luqaimat honey dumplings, Arabic coffee & dates. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Dubai developed from a small Gulf trading and pearling settlement into a major port and aviation hub. Its creek connected merchant quarters, warehouses and souks before large-scale oil production and later diversification transformed the urban landscape. The city is part of the United Arab Emirates, a federation of seven emirates, and its legal and administrative arrangements should be distinguished from those of Abu Dhabi and other emirates. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Dubai include Trade, aviation, logistics, finance, property, tourism, retail and professional services. These activities are linked to the area's physical setting and transport connections: Dubai — United Arab Emirates. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nCitizens are a minority of the resident population, and migration is central to the country’s workforce, universities and urban culture. The economy has diversified into aviation, logistics, finance, tourism, manufacturing, energy and technology, while hydrocarbons remain strategically important. The legal and social environment is shaped by federal law and emirate-level rules; residents and visitors should verify current requirements rather than rely on assumptions from another Gulf state. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Dubai.",
    "developmentAndEconomy": "The regional economy of Dubai is shaped by Trade, aviation, logistics, finance, property, tourism, retail and professional services. Heat is a major planning factor for much of the year; schedule outdoor walks for cooler hours and use indoor transit connections where possible. Distances between older districts, beaches and newer developments can be substantial. Confirm current opening hours, transport changes and venue rules, particularly during religious holidays or extreme weather. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nCitizens are a minority of the resident population, and migration is central to the country’s workforce, universities and urban culture. The economy has diversified into aviation, logistics, finance, tourism, manufacturing, energy and technology, while hydrocarbons remain strategically important. The legal and social environment is shaped by federal law and emirate-level rules; residents and visitors should verify current requirements rather than rely on assumptions from another Gulf state. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Dubai.",
    "peopleAndSociety": "The people and community life of Dubai reflect Emirati citizens and a large expatriate population; Arabic and English in public life. Dubai developed from a small Gulf trading and pearling settlement into a major port and aviation hub. Its creek connected merchant quarters, warehouses and souks before large-scale oil production and later diversification transformed the urban landscape. The city is part of the United Arab Emirates, a federation of seven emirates, and its legal and administrative arrangements should be distinguished from those of Abu Dhabi and other emirates.\n\nArabic is the official language, while English is widely used in commerce and everyday urban transactions. Emirati heritage includes maritime skills, date cultivation, falconry, poetry, hospitality and desert knowledge. Contemporary cities are highly international, but local customs remain significant in family life, religious observance and public etiquette. The contrast between historic coastal settlements, oasis towns and high-rise districts is part of the country’s identity. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Ramadan, Eid, National Day, dhow heritage, poetry and falconry traditions. These practices belong to the wider local cultural landscape of Dubai, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nArabic is the official language, while English is widely used in commerce and everyday urban transactions. Emirati heritage includes maritime skills, date cultivation, falconry, poetry, hospitality and desert knowledge. Contemporary cities are highly international, but local customs remain significant in family life, religious observance and public etiquette. The contrast between historic coastal settlements, oasis towns and high-rise districts is part of the country’s identity. Respect local expectations around public behaviour, dress and photography, especially near government buildings, places of worship and family spaces. Do not photograph people without consent. Use licensed desert and water-sport operators and avoid activities that disturb wildlife or damage desert habitats. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Dubai Shawarma & Machboos spiced rice",
      "Dubai regional cuisine market",
      "Dubai — United Arab Emirates local food"
    ],
    "houseQueries": [
      "Dubai local traditional architecture",
      "Dubai — United Arab Emirates historic buildings houses",
      "Dubai traditional streets architecture"
    ]
  },
  "tac-mahal": {
    "countryName": "India",
    "formation": "The Taj Mahal in Agra was commissioned by Mughal emperor Shah Jahan as a mausoleum for Mumtaz Mahal and completed in the seventeenth century. Its symmetry, garden layout, calligraphy, pietra dura inlay and marble craftsmanship bring together Persian, Central Asian and Indian architectural traditions. Agra also contains the Red Fort and other Mughal-era structures, making the city more than a single-monument stop.\n\nRegional position: Uttar Pradesh — India. The Himalayan mountain system, Indo-Gangetic Plain, Thar Desert, Deccan Plateau, Western and Eastern Ghats and extensive coastline create strong regional differences. Monsoon timing affects farming, water storage and travel. High-altitude destinations require acclimatisation, while heat and humidity can be severe in plains and coastal cities. India’s protected areas include important habitats for elephants, tigers, rhinos, lions and many other species. In Taj Mahal & Agra, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Northern India along the Himalayan front is highly seismically active (e.g., 2001 Bhuj M7.7, 2005 Kashmir M7.6), while Agra and central/southern India experience lower seismicity. That background should not be mistaken for a precise forecast for Taj Mahal & Agra; exposure changes with local ground conditions, slope, distance from water and building design.\n\nEntry is time- and ticket-controlled, and security screening can take time. Check the official Archaeological Survey of India ticket information, current visitor rules and closure days before travel. Early visits can reduce heat and crowds, while the best photography viewpoint may require separate access or timing. For Taj Mahal & Agra, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "River corridors, garden compounds, dry plains, birds and agricultural habitats. The main ecological setting is specific to Taj Mahal & Agra: Uttar Pradesh — India. The Himalayan mountain system, Indo-Gangetic Plain, Thar Desert, Deccan Plateau, Western and Eastern Ghats and extensive coastline create strong regional differences. Monsoon timing affects farming, water storage and travel. High-altitude destinations require acclimatisation, while heat and humidity can be severe in plains and coastal cities. India’s protected areas include important habitats for elephants, tigers, rhinos, lions and many other species.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Do not touch or mark the marble, and follow rules for footwear, bags and photography. Use authorised guides and avoid touts selling unofficial access. Respect prayer and memorial spaces, keep the grounds clean and learn about the artisans whose work created the inlay and calligraphy.",
    "beachesAndIslands": "Yamuna River, historic gardens, riverbanks and alluvial plain; inland city. The waterscape belongs to Uttar Pradesh — India, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nEntry is time- and ticket-controlled, and security screening can take time. Check the official Archaeological Survey of India ticket information, current visitor rules and closure days before travel. Early visits can reduce heat and crowds, while the best photography viewpoint may require separate access or timing. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Taj Mahal & Agra is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Mughal marble mausoleum, charbagh garden, Red Fort sandstone and Agra’s craft quarters. The built landscape around Taj Mahal & Agra includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nThe Taj Mahal in Agra was commissioned by Mughal emperor Shah Jahan as a mausoleum for Mumtaz Mahal and completed in the seventeenth century. Its symmetry, garden layout, calligraphy, pietra dura inlay and marble craftsmanship bring together Persian, Central Asian and Indian architectural traditions. Agra also contains the Red Fort and other Mughal-era structures, making the city more than a single-monument stop. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Taj Mahal & Agra is best understood through dishes and products actually associated with this destination or its surrounding region: Agra Petha (candied ash gourd), Butter chicken & Garlic Naan, Biryani, Masala Chai. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. The Taj Mahal in Agra was commissioned by Mughal emperor Shah Jahan as a mausoleum for Mumtaz Mahal and completed in the seventeenth century. Its symmetry, garden layout, calligraphy, pietra dura inlay and marble craftsmanship bring together Persian, Central Asian and Indian architectural traditions. Agra also contains the Red Fort and other Mughal-era structures, making the city more than a single-monument stop. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Taj Mahal & Agra include Tourism, leather goods, footwear, stone carving, handicrafts, education and trade. These activities are linked to the area's physical setting and transport connections: Uttar Pradesh — India. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nIndia’s economy includes agriculture, manufacturing, information technology, pharmaceuticals, finance, construction and a large informal sector. Development varies widely among states, cities and rural districts. Caste discrimination, gender inequality, access to education and health care, water stress and employment are important social questions. The country’s scale means that national data should be read alongside state-level evidence and local context. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Taj Mahal & Agra.",
    "developmentAndEconomy": "The regional economy of Taj Mahal & Agra is shaped by Tourism, leather goods, footwear, stone carving, handicrafts, education and trade. Entry is time- and ticket-controlled, and security screening can take time. Check the official Archaeological Survey of India ticket information, current visitor rules and closure days before travel. Early visits can reduce heat and crowds, while the best photography viewpoint may require separate access or timing. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nIndia’s economy includes agriculture, manufacturing, information technology, pharmaceuticals, finance, construction and a large informal sector. Development varies widely among states, cities and rural districts. Caste discrimination, gender inequality, access to education and health care, water stress and employment are important social questions. The country’s scale means that national data should be read alongside state-level evidence and local context. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Taj Mahal & Agra.",
    "peopleAndSociety": "The people and community life of Taj Mahal & Agra reflect Agra’s Mughal court legacy, Hindi and Urdu use, artisan families and local markets. The Taj Mahal in Agra was commissioned by Mughal emperor Shah Jahan as a mausoleum for Mumtaz Mahal and completed in the seventeenth century. Its symmetry, garden layout, calligraphy, pietra dura inlay and marble craftsmanship bring together Persian, Central Asian and Indian architectural traditions. Agra also contains the Red Fort and other Mughal-era structures, making the city more than a single-monument stop.\n\nHindi and English are used in many national settings, while the Constitution recognises numerous scheduled languages and hundreds of languages and dialects are spoken. Food, clothing, music and festivals vary by region, religion, caste, language and local history. Classical traditions such as Hindustani and Carnatic music coexist with film music, folk forms and contemporary scenes. No single dish or festival represents India as a whole. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Mughal craft, calligraphy, marble inlay, local cuisine and religious festivals. These practices belong to the wider local cultural landscape of Taj Mahal & Agra, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nHindi and English are used in many national settings, while the Constitution recognises numerous scheduled languages and hundreds of languages and dialects are spoken. Food, clothing, music and festivals vary by region, religion, caste, language and local history. Classical traditions such as Hindustani and Carnatic music coexist with film music, folk forms and contemporary scenes. No single dish or festival represents India as a whole. Do not touch or mark the marble, and follow rules for footwear, bags and photography. Use authorised guides and avoid touts selling unofficial access. Respect prayer and memorial spaces, keep the grounds clean and learn about the artisans whose work created the inlay and calligraphy. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Taj Mahal & Agra Agra Petha (candied ash gourd)",
      "Taj Mahal & Agra regional cuisine market",
      "Uttar Pradesh — India local food"
    ],
    "houseQueries": [
      "Taj Mahal & Agra local traditional architecture",
      "Uttar Pradesh — India historic buildings houses",
      "Taj Mahal & Agra traditional streets architecture"
    ],
    "sources": [
      {
        "title": "UNESCO — Taj Mahal",
        "url": "https://whc.unesco.org/en/list/252/"
      }
    ]
  },
  "queenstown": {
    "countryName": "New Zealand",
    "formation": "Queenstown and Milford Sound are in the South Island of New Zealand, within landscapes shaped by glaciation, uplift and high rainfall. Queenstown sits beside Lake Wakatipu and the Remarkables, while Milford Sound—more accurately a fjord—has steep rock walls, waterfalls and temperate rainforest. Māori histories and place names connect these landscapes to a much longer cultural geography.\n\nRegional position: South Island — New Zealand. New Zealand has two main islands with alpine ranges, volcanic plateaus, fjords, temperate rainforest, glaciers and long coastlines. The South Island’s mountains and the North Island’s geothermal and volcanic regions create very different routes. Weather changes quickly, and outdoor travel requires checking track alerts, river levels and avalanche information. Conservation areas have strict rules to protect endemic species. In Queenstown & Milford Sound, the form of the land affects settlement, access, building materials and how water moves through the area. This local setting is essential for interpreting the destination; national geography alone cannot describe every valley, island, river or urban district.",
    "earthquakes": "At the wider national or tectonic scale: Known as the 'Shaky Isles' along the Pacific Ring of Fire; major earthquakes include Napier (1931, M7.8), Christchurch (2011, M6.2), and Kaikōura (2016, M7.8). That background should not be mistaken for a precise forecast for Queenstown & Milford Sound; exposure changes with local ground conditions, slope, distance from water and building design.\n\nMilford Sound is a long road journey from Queenstown, and weather can affect the Milford Road, boat departures and flightseeing. Build a full day into the plan and check official road and avalanche alerts. Outdoor activities require operator checks, and mountain weather can change rapidly even when conditions in town look calm. For Queenstown & Milford Sound, weather, terrain, water levels and access conditions can be as important as seismic exposure. Check current advice from the relevant geological, meteorological, municipal or park authority rather than relying on a permanent risk label.",
    "natureAndWildlife": "Beech forest, alpine grasslands, wetlands, kea, kākā and fjord marine habitats. The main ecological setting is specific to Queenstown & Milford Sound: South Island — New Zealand. New Zealand has two main islands with alpine ranges, volcanic plateaus, fjords, temperate rainforest, glaciers and long coastlines. The South Island’s mountains and the North Island’s geothermal and volcanic regions create very different routes. Weather changes quickly, and outdoor travel requires checking track alerts, river levels and avalanche information. Conservation areas have strict rules to protect endemic species.\n\nEnvironmental protection in this region involves more than preserving a famous animal or viewpoint. Habitat connectivity, water quality, waste management and land-use decisions all affect the long-term health of the local ecosystem. Use marked tracks, follow biosecurity advice and do not approach seals or birds. Keep distance from waterfalls and steep edges, and carry out all rubbish. Choose operators that manage visitor numbers and protect the fjord’s marine environment.",
    "beachesAndIslands": "Lake Wakatipu, glacial valleys, Milford Sound fjord and South Island mountain rivers. The waterscape belongs to South Island — New Zealand, not to a generic list of national beaches. It may consist of open coast, sheltered lagoon, river, lake, fjord, wetland or mountain watershed; each has different access, ecological and safety conditions.\n\nMilford Sound is a long road journey from Queenstown, and weather can affect the Milford Road, boat departures and flightseeing. Build a full day into the plan and check official road and avalanche alerts. Outdoor activities require operator checks, and mountain weather can change rapidly even when conditions in town look calm. Season, tide, river flow, wind, rainfall and local transport can change what is reachable. Where Queenstown & Milford Sound is inland, rivers, lakes, springs, canals or reservoirs are the relevant water features rather than an invented beach or island.",
    "famousHouses": "Gold-rush buildings, timber cottages, modern resort architecture and fjord visitor facilities. The built landscape around Queenstown & Milford Sound includes both landmark architecture and ordinary homes, workshops, religious buildings and public spaces. Construction materials and layouts often respond to local climate, terrain, available stone or timber, trade and household life.\n\nQueenstown and Milford Sound are in the South Island of New Zealand, within landscapes shaped by glaciation, uplift and high rainfall. Queenstown sits beside Lake Wakatipu and the Remarkables, while Milford Sound—more accurately a fjord—has steep rock walls, waterfalls and temperate rainforest. Māori histories and place names connect these landscapes to a much longer cultural geography. Historic buildings should be read as part of a lived settlement. Their courtyards, street patterns, roofs, drainage and decorative details can reveal how communities adapted to the local environment and to different periods of political and economic change.",
    "famousFoods": "The food culture of Queenstown & Milford Sound is best understood through dishes and products actually associated with this destination or its surrounding region: Fergburger, New Zealand lamb & Bluff oysters, Green-lipped mussels, Hokey Pokey ice cream. Recipes are not fixed national formulas; ingredients, seasoning and serving styles vary between households, markets and restaurants.\n\nFood is also a record of geography and work: farming, fishing, trade, migration and preservation techniques determine what is available and how it is prepared. Queenstown and Milford Sound are in the South Island of New Zealand, within landscapes shaped by glaciation, uplift and high rainfall. Queenstown sits beside Lake Wakatipu and the Remarkables, while Milford Sound—more accurately a fjord—has steep rock walls, waterfalls and temperate rainforest. Māori histories and place names connect these landscapes to a much longer cultural geography. Seasonal markets and family-run food businesses often explain local cuisine more accurately than a generic list of national dishes.",
    "carsAndIndustry": "Regional industries and livelihoods around Queenstown & Milford Sound include Tourism, adventure recreation, hospitality, wine, agriculture and creative services. These activities are linked to the area's physical setting and transport connections: South Island — New Zealand. The destination's economy therefore includes the work that supports residents, not only the visitor services visible in the main tourist area.\n\nThe economy includes agriculture, food exports, tourism, education, film, technology and services. Housing affordability, rural health access, productivity and climate adaptation are important public issues. English and Māori are official languages, and New Zealand Sign Language also has official status. Pacific and Asian communities have contributed to the country’s urban culture, particularly in Auckland and other major centres. At the local scale, employment may depend on seasonal visitors, small producers, public institutions or access to larger markets. This distinction matters when evaluating the strengths and pressures of Queenstown & Milford Sound.",
    "developmentAndEconomy": "The regional economy of Queenstown & Milford Sound is shaped by Tourism, adventure recreation, hospitality, wine, agriculture and creative services. Milford Sound is a long road journey from Queenstown, and weather can affect the Milford Road, boat departures and flightseeing. Build a full day into the plan and check official road and avalanche alerts. Outdoor activities require operator checks, and mountain weather can change rapidly even when conditions in town look calm. Tourism can support jobs and infrastructure, but it can also increase seasonal work, traffic, housing costs, water consumption and waste. The balance varies between districts and nearby rural communities.\n\nThe economy includes agriculture, food exports, tourism, education, film, technology and services. Housing affordability, rural health access, productivity and climate adaptation are important public issues. English and Māori are official languages, and New Zealand Sign Language also has official status. Pacific and Asian communities have contributed to the country’s urban culture, particularly in Auckland and other major centres. A useful development profile considers public services, transport, energy, water, education, job quality and the distribution of economic benefits. National averages are background indicators; they do not describe every household or neighbourhood around Queenstown & Milford Sound.",
    "peopleAndSociety": "The people and community life of Queenstown & Milford Sound reflect Ngāi Tahu ancestral landscapes, Māori place names, residents and seasonal workers. Queenstown and Milford Sound are in the South Island of New Zealand, within landscapes shaped by glaciation, uplift and high rainfall. Queenstown sits beside Lake Wakatipu and the Remarkables, while Milford Sound—more accurately a fjord—has steep rock walls, waterfalls and temperate rainforest. Māori histories and place names connect these landscapes to a much longer cultural geography.\n\nMāori language, kapa haka, carving, weaving and tikanga are living parts of national culture, not only ceremonial displays. Local Māori protocols vary by iwi and marae. Rugby is prominent, but music, film, literature, outdoor recreation and Pacific cultural festivals are also important. Food culture combines Māori ingredients such as kūmara with British, Pacific and Asian influences. Language, faith, migration and family practices vary between neighbourhoods and households. No single custom represents every resident; an accurate regional account recognises long-established communities, minority groups, recent arrivals and seasonal workers.",
    "traditionsAndFestivals": "Māori heritage, gold-mining history, winter sports and regional food and wine events. These practices belong to the wider local cultural landscape of Queenstown & Milford Sound, where public celebrations, work routines, religious observances and family traditions can differ between communities.\n\nMāori language, kapa haka, carving, weaving and tikanga are living parts of national culture, not only ceremonial displays. Local Māori protocols vary by iwi and marae. Rugby is prominent, but music, film, literature, outdoor recreation and Pacific cultural festivals are also important. Food culture combines Māori ingredients such as kūmara with British, Pacific and Asian influences. Use marked tracks, follow biosecurity advice and do not approach seals or birds. Keep distance from waterfalls and steep edges, and carry out all rubbish. Choose operators that manage visitor numbers and protect the fjord’s marine environment. Traditions are not merely performances for visitors: they can carry religious meaning, collective memory, seasonal knowledge or community identity. Ask before photographing people, follow local guidance and support the practitioners who keep cultural knowledge alive.",
    "foodQueries": [
      "Queenstown & Milford Sound Fergburger",
      "Queenstown & Milford Sound regional cuisine market",
      "South Island — New Zealand local food"
    ],
    "houseQueries": [
      "Queenstown & Milford Sound local traditional architecture",
      "South Island — New Zealand historic buildings houses",
      "Queenstown & Milford Sound traditional streets architecture"
    ]
  }
};
