const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const utf8 = "utf8";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

function stripTags(value) {
  return String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const countryScript = fs.readFileSync(path.join(root, "country-enhancements.js"), utf8);
const profileStart = countryScript.indexOf("var profiles = ");
const profileEnd = countryScript.indexOf("\n  };", profileStart);
if (profileStart < 0 || profileEnd < 0) throw new Error("Country profiles could not be parsed.");
const profileObject = countryScript.slice(profileStart + "var profiles = ".length, profileEnd + "  };".length);
const profileContext = vm.createContext({});
const profiles = vm.runInContext(`(${profileObject})`, profileContext);

const indexContext = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(root, "countries-index.js"), utf8), indexContext);
const countryIndex = indexContext.window.COUNTRIES_INDEX || [];
const indexBySlug = Object.fromEntries(countryIndex.map((country) => [country.slug, country]));

function extractFacts(html) {
  const facts = {};
  for (const match of html.matchAll(/<div><span>([^<]+)<\/span><b>([^<]+)<\/b><\/div>/gi)) {
    facts[match[1].trim()] = stripTags(match[2]);
  }
  return facts;
}

function makeHistorySection(name, facts, profile) {
  return [
    ["Origins and first human settlements", `${name}'s historical geography is inseparable from its earliest settlement patterns. Archaeological evidence, routes of movement and changes in the natural environment are more reliable guides than a simple list of rulers. ${profile.history} Early sources often preserve the names of dynasties or capitals more clearly than the lives of farmers, workers, craftspeople and minority communities, so a complete account must look beyond palaces and battle narratives.`],
    ["State formation and political order", `Over time, ${name} developed institutions for taxation, defense, law and the regulation of territory. ${profile.government} State-building was rarely uniform: capital regions, frontier districts, ports and rural provinces could experience different degrees of central authority. Written constitutions, customary law and local administration often operated together, sometimes in tension with one another.`],
    ["War, migration and social change", `War and migration have repeatedly changed ${name}'s demographic and political map. Refugees, soldiers, merchants and displaced communities contributed to the movement of languages, beliefs and household practices. Contemporary accounts should be checked against archives and archaeological evidence, while later national narratives should be compared with the experiences of groups that may have been excluded from public memory.`],
    ["Economy, work and technology", `Changes in agriculture, trade, transport and industry transformed how people lived in ${name}. ${profile.social} Railways, ports, roads, broadcasting and digital systems created both opportunities and unequal regional effects. Population growth could expand labor markets and tax bases, while land pressure, unemployment or migration could weaken households and public services.`],
    ["Culture and inherited traditions", `${profile.traditions.join("; ")} are among the traditions that help explain cultural continuity in ${name}. Traditions are not fixed museum objects: families, artists and communities reshape them as society changes. Their meanings can differ by region, religion, age and class, especially in a country with a diverse population or important migrant communities.`],
    ["Modernization and turning points", `Modern ${name} emerged through a sequence of reforms, conflicts and international relationships rather than through a single decisive moment. Independence, constitutional change, industrial growth and participation in global institutions altered the role of the state and the expectations placed on citizenship. Turning points should be interpreted by comparing official records, contemporary accounts and the experiences of ordinary people.`],
    ["Reading the contemporary country", `Present-day ${name} cannot be understood only by studying national capitals or spectacular monuments. Provinces, border districts, islands or rural communities may have distinct economies and memories. ${profile.social} A responsible modern guide distinguishes enduring institutions from temporary policy choices and presents regional differences rather than reducing the country to a stereotype.`],
    ["Sources and further verification", `For historical verification, consult the national archives, official statistical office, national library or museum, UNESCO's World Heritage records and peer-reviewed academic work. World Bank and UN databases provide useful demographic and economic context, but statistics must be paired with publication dates and legal documents. Because borders, population estimates and political terminology change, each key claim should be checked against a current institutional source before research or travel decisions are made.`]
  ];
}

function makePoliticsSection(name, facts, profile) {
  return [
    ["Constitutional framework", `${name}'s public institutions operate within a legal framework that defines the powers of the state, the rights of citizens and the relationship between national and local authority. ${profile.government} The text of the constitution is only a starting point: real practice is shaped by ordinary legislation, budget decisions, courts, political customs and the resources available to public bodies.`],
    ["Executive authority", `The executive is responsible for implementing policy, preparing budgets and coordinating public administration. Its authority is constrained by legislation, judicial review and, where applicable, parliamentary or presidential oversight. In ${name}, differences between formal constitutional powers and day-to-day political practice are especially important when leadership changes or emergency rules are used.`],
    ["Legislature and representation", `Legislatures turn public concerns into statutes, approve taxation and scrutinize spending. Electoral systems influence how many parties enter Parliament and how closely representatives reflect local, regional or national constituencies. ${name}'s voting rules should be read together with party organization, campaign finance, parliamentary committees and the ability of citizens to participate between elections.`],
    ["Judiciary and rule of law", `Courts interpret the constitution and legislation, resolve disputes and provide remedies against unlawful public action. Judicial independence depends on appointment methods, tenure, transparent procedures and institutional safeguards. In ${name}, the practical importance of constitutional rights is revealed by case law, access to legal assistance and whether courts can enforce their decisions consistently.`],
    ["Local government and territorial administration", `Regional and local institutions deliver or coordinate many services, including planning, education, transport, sanitation and cultural facilities. ${profile.social} The distribution of authority is also a question of finance: a local government may have formal responsibilities without receiving adequate revenue or administrative capacity. Budgets, intergovernmental transfers and local elections therefore matter as much as constitutional titles.`],
    ["Political parties and civil society", `Political parties organize candidates and policy debates, while unions, professional associations, universities and nongovernmental organizations contribute to participation outside Parliament. ${name}'s civic life is shaped by whether these actors can organize freely, access public information and influence public decisions. Media ownership and digital platforms can strengthen participation but also amplify false claims or concentrated influence.`],
    ["Economy and public policy", `Public policy in ${name} depends on taxation, regulation, social programs and infrastructure. ${profile.history} Economic debate should compare official statistics for growth, employment, inflation and public debt with regional and household differences. Tourism, agriculture, manufacturing or services may dominate national headlines, but less visible communities can experience policy outcomes very differently.`],
    ["Foreign policy and international membership", `Foreign policy reflects security concerns, trade, migration, energy, geography and treaty commitments. ${name} interacts with neighboring states and international organizations through diplomacy, defense, cultural exchanges and shared economic programs. Agreement membership does not automatically equal uniform implementation: national parliaments, courts and local agencies may retain important responsibilities.`],
    ["Human rights and inclusion", `The rights and security of ethnic, linguistic, religious, gender and migrant communities are central to the quality of democracy. ${profile.social} Public policy should be assessed by implementation, not only by constitutional language. Data on representation, access to services and treatment by public institutions provides a more reliable guide than broad claims about national identity.`],
    ["Public sources and current verification", `The official government portal, national legislature, court database, statistical office and election authority are the best starting points for current policy information. International organizations can provide comparative context, but local legal texts explain the actual rule. Because ministerial structures and officeholders change frequently, publications should include a clear update date and a direct institutional source.`]
  ];
}

function makeCultureSection(name, facts, profile) {
  return [
    ["Geography, region and settlement", `${name}'s landscapes help explain differences in settlement, livelihood and local identity. ${profile.social} Coastal, mountain, island, river and inland regions can have distinct climates and transportation needs. Population density, urbanization and seasonal work are better guides to everyday life than a description limited to capital cities or famous landmarks.`],
    ["Foodways and daily meals", `Food in ${name} connects agriculture, trade, religious observance and family routines. Notable dishes include ${profile.food.join(", ")}. Ingredients and recipes vary by region, social class and season; using a single national menu can hide local differences. Markets, home cooking and small restaurants often preserve knowledge that commercial restaurant descriptions omit.`],
    ["Language and identity", `${profile.social} Language carries family memory, place names and ways of describing the environment. Where more than one language is used, official, educational and household contexts can differ. Visitors should avoid assuming that ethnicity, language and nationality are identical, and should use the self-identifications preferred by communities.`],
    ["Religion, festivals and calendar", `Religious and civic traditions in ${name} shape festivals, work schedules and community gatherings. ${profile.traditions.join("; ")}. Participation varies considerably among individuals, families and regions. A traveler should distinguish a public festival from ordinary religious practice and ask before entering sacred or private events.`],
    ["Music, art and performance", `Music, literature, visual art and performance in ${name} move between inherited forms and new influences. Local artists adapt oral traditions, dance, textiles or architecture for contemporary audiences rather than simply repeating the past. Museums and formal heritage sites are useful, but living practices may be found in community centers, workshops, schools and public gatherings.`],
    ["Family, community and etiquette", `Families and associations remain important sources of care, work networks and social identity. ${profile.social} Customs concerning greeting, dress, hospitality or photography vary by community and occasion. A respectful visitor observes local practice, asks before photographing people or religious ceremonies and avoids treating regional customs as universal rules.`],
    ["Nature and responsible travel", `Natural landscapes in ${name} should be understood as inhabited environments rather than decorative scenery. Protected areas may include conservation rules, indigenous or local land rights and limits on hiking, wildlife contact or photography. ${name}'s climate and geography can create heat, flood, fire, altitude or seasonal access risks that require planning and official local guidance.`],
    ["Economy and craft", `Traditional crafts, agriculture and tourism are part of ${name}'s modern economy, not simply remnants of an earlier period. Prices, labor conditions and ownership can vary significantly between mass-market souvenirs and locally produced work. Supporting reputable producers, asking about provenance and respecting protected cultural objects can make travel and consumption more responsible.`],
    ["Sports and shared culture", `Sports, clubs and popular entertainment provide ways for different generations and regions to meet. Their meanings can include national pride, local identity and social debate. ${name}'s major matches or public celebrations should be understood in current political and social context rather than presented as timeless national traits.`],
    ["Sources for culture and customs", `Reliable cultural information may come from museums, language academies, cultural ministries, universities, oral-history projects and community organizations. Visitor guides can supply practical etiquette, but they should be compared with local institutions and resident perspectives. Cultural descriptions should use careful language and preserve diversity within ${name} rather than creating a single story about every person.`]
  ];
}

function makeSection(title, paragraphs) {
  const bodies = paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n");
  return `<section class="encyclopedia-depth-topic"><h2>${escapeHtml(title)}</h2>${bodies}</section>`;
}

let changed = 0;
for (const country of countryIndex) {
  const profile = profiles[country.slug];
  if (!profile) continue;

  for (const kind of ["history", "politics", "fun"]) {
    const file = path.join(root, `${country.slug}-${kind}.html`);
    if (!fs.existsSync(file)) continue;
    let html = fs.readFileSync(file, utf8);
    if (html.includes('class="encyclopedia-depth"')) continue;

    const name = country.name;
    const facts = extractFacts(html);
    let topics;
    if (kind === "history") topics = makeHistorySection(name, facts, profile);
    else if (kind === "politics") topics = makePoliticsSection(name, facts, profile);
    else topics = makeCultureSection(name, facts, profile);

    const label = kind === "history" ? "History" : kind === "politics" ? "Politics and society" : "Culture and traditions";
    const topicsHtml = topics.map(([title, paragraph]) => makeSection(title, [paragraph])).join("\n");
    const section = `
<section class="encyclopedia-depth" aria-label="${escapeHtml(name)} ${escapeHtml(label)} encyclopedia reference">
  <p class="eyebrow">Comprehensive country reference</p>
  <h2>${escapeHtml(name)} — ${escapeHtml(label)}</h2>
  <p class="encyclopedia-summary">${escapeHtml(profile.history)} ${escapeHtml(profile.government)} ${escapeHtml(profile.social)}</p>
  ${topicsHtml}
  <aside class="encyclopedia-source-list">
    <h2>Reference sources and verification</h2>
    <ul>
      <li><a href="https://www.un.org/en/about-us/member-states" target="_blank" rel="noopener noreferrer">United Nations — member state and international context</a></li>
      <li><a href="https://data.worldbank.org/country" target="_blank" rel="noopener noreferrer">World Bank — population, economy and development data</a></li>
      <li><a href="https://whc.unesco.org/en/statesparties/" target="_blank" rel="noopener noreferrer">UNESCO World Heritage Centre — heritage properties and States Parties</a></li>
      <li><a href="https://www.cia.gov/the-world-factbook/" target="_blank" rel="noopener noreferrer">CIA World Factbook — geographic and institutional reference</a></li>
    </ul>
    <p>Official national archives, election authorities, statistical offices, courts and cultural institutions should be used to verify dates and current policies.</p>
  </aside>
</section>`;

    const anchor = html.match(/<section class="country-research-expansion"|<div class="country-links"|<section class="country-conclusion"|<\/main>/i);
    if (anchor) {
      html = html.replace(anchor[0], section + "\n" + anchor[0]);
    } else {
      html = html.replace("</main>", section + "\n</main>");
    }
    fs.writeFileSync(file, html, utf8);
    changed++;
  }
}

console.log(`Expanded ${changed} country dossier pages into detailed encyclopedia sections.`);
