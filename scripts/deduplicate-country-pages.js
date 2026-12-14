const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
let changedPages = 0;
let replacements = 0;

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
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

for (const name of fs.readdirSync(root).filter((file) => /-(history|politics|fun)\.html$/.test(file))) {
  const file = path.join(root, name);
  let html = fs.readFileSync(file, "utf8");
  const h1 = html.match(/<h1(?: [^>]*)?>([\s\S]*?)<\/h1>/i);
  const country = h1 ? stripTags(h1[1]) : name.replace(/-(history|politics|fun)\.html$/, "");
  const safeCountry = escapeHtml(country);
  let pageChanged = false;

  const rewrites = [
    ["This expanded guide connects national developments with regional examples, primary evidence and the communities that give the subject its context.", `The following sections connect ${safeCountry}'s national developments with regional examples, primary evidence and the communities that give the subject its context.`],
    ["Religious practice and personal belief can influence calendars, ceremonies, food customs and community life, while individual experiences remain diverse.", `In ${safeCountry}, religious practice and personal belief can influence calendars, ceremonies, food customs and community life, while individual experiences remain diverse.`],
    ["Transport links influence how easily people reach work, education, healthcare and cultural activities.", `In ${safeCountry}, transport links affect how people reach work, education, healthcare and cultural activities across local regions.`],
    ["Housing conditions are shaped by land prices, construction costs, climate, household size and the availability of infrastructure.", `Housing conditions in ${safeCountry} also reflect land values, construction costs, climate, household size and infrastructure availability.`],
    ["Religious institutions, schools and cultural centres have often influenced education, law and community organisation.", `Religious institutions, schools and cultural centres have each shaped education, law and community organisation in ${safeCountry}.`],
    ["Changes in technology can alter agriculture, transport, communication and the organisation of work.", `Modern technology in ${safeCountry} is changing agriculture, transport, communication and the organisation of work.`],
    ["Historical change is rarely caused by one event; political decisions, economic pressures, social movements and environmental conditions often interact.", `Historical change in ${safeCountry} usually emerges when political decisions, economic pressures, social movements and environmental conditions interact.`],
    ["Political reforms may expand participation gradually rather than producing immediate and universal change.", `Political reforms in ${safeCountry} often expand participation gradually rather than producing immediate and universal change.`],
    ["Economic booms and crises can reshape public institutions and influence patterns of migration.", `Economic booms and crises can reshape public institutions and influence migration patterns across ${safeCountry}.`],
    ["The consequences of change can be traced through family histories, migration and the organisation of work.", `The consequences of historical change in ${safeCountry} can be traced through family histories, migration and the organisation of work.`],
    ["Cultural knowledge is transmitted through practice, teaching and shared occasions as well as through formal institutions.", `In ${safeCountry}, cultural knowledge is transmitted through practice, teaching and shared occasions as well as through formal institutions.`],
    ["The relationship between landscape and livelihood helps explain why traditions differ between coastal, mountain and urban communities.", `In ${safeCountry}, the relationship between landscape and livelihood helps explain why traditions differ between coastal, mountain and urban communities.`],
    ["Courts and oversight bodies provide checks that are different from the scrutiny exercised by voters and legislators.", `Courts and oversight bodies in ${safeCountry} provide checks that differ from the scrutiny exercised by voters and legislators.`],
    ["Public finance is part of governance because revenue choices determine which programmes can be delivered.", `Public finance in ${safeCountry} determines which infrastructure, welfare and public programmes can be delivered.`],
    ["Sport and recreation can create shared identities while reflecting differences between regions and generations.", `Sport and recreation in ${safeCountry} can create shared identities while reflecting differences between regions and generations.`],
    ["The same event can be remembered differently by communities whose experiences of it were not the same.", `The same national event can be remembered differently in ${safeCountry} by communities whose experiences of it were not the same.`],
    ["This period should be placed beside the regional histories that developed at the same time, not treated as a single national experience.", `This period in ${safeCountry} should be read beside the regional histories that developed at the same time, not as a single uniform national experience.`],
    ["Architecture records practical responses to climate and materials as well as artistic and political ambitions.", `Architecture in ${safeCountry} records practical responses to climate and materials as well as artistic and political ambitions.`],
    ["Independent oversight helps reveal whether public institutions meet legal duties and financial standards.", `Independent oversight helps reveal whether public institutions in ${safeCountry} meet legal duties and financial standards.`],
    ["Local artisans and performers adapt inherited forms while responding to contemporary audiences and materials.", `In ${safeCountry}, local artisans and performers adapt inherited forms while responding to contemporary audiences and materials.`],
    ["To judge a policy, compare the announcement with the law, implementation timetable and published spending data.", `To judge a policy in ${safeCountry}, compare the announcement with the law, implementation timetable and published spending data.`],
    ["The constitutional design matters most when different institutions must cooperate or resolve a disagreement.", `The constitutional design of ${safeCountry} matters most when different institutions must cooperate or resolve a disagreement.`],
    ["Political parties and civic organisations connect local concerns to national debate in different ways.", `Political parties and civic organisations connect local concerns to national debate across ${safeCountry} in different ways.`],
    ["Tourism can support local livelihoods, but cultural practices should not be reduced to performances designed only for visitors.", `Tourism can support local livelihoods in ${safeCountry}, but cultural practices should not be reduced to performances designed only for visitors.`],
    ["The chronology gains depth when it includes women, workers, traders and local leaders as well as prominent rulers.", `The chronology of ${safeCountry} gains depth when it includes women, workers, traders and local leaders as well as prominent rulers.`],
    ["Contemporary musicians, writers and designers often reinterpret older forms rather than simply reproduce them.", `Contemporary musicians, writers and designers in ${safeCountry} often reinterpret older forms rather than simply reproduce them.`],
    ["Comparing local evidence with national accounts helps distinguish historical change from later myth-making.", `Comparing local evidence with national accounts helps distinguish historical change in ${safeCountry} from later myth-making.`],
    ["Reliable analysis uses dated official statistics and primary legal documents rather than unsourced summaries.", `Reliable analysis of ${safeCountry} uses dated official statistics and primary legal documents rather than unsourced summaries.`],
    ["A respectful interpretation listens to practitioners and residents instead of treating one custom as universal.", `A respectful interpretation of ${safeCountry} listens to practitioners and residents instead of treating one custom as universal.`],
    ["Festivals can combine seasonal calendars, religious observance, historical memory and neighbourhood organisation.", `Festivals in ${safeCountry} can combine seasonal calendars, religious observance, historical memory and neighbourhood organisation.`],
    ["This theme is strongest when the experiences of rulers, merchants, workers and families are considered together.", `This theme is strongest in ${safeCountry} when the experiences of rulers, merchants, workers and families are considered together.`],
    ["Museums preserve important objects, but living knowledge also depends on apprenticeships and everyday use.", `Museums in ${safeCountry} preserve important objects, while living knowledge also depends on apprenticeships and everyday use.`],
    ["These distinctions make it easier to assess institutions without relying on a single political label.", `These distinctions make it easier to assess institutions in ${safeCountry} without relying on a single political label.`],
    ["These examples show how cultural identity is renewed through participation rather than fixed once and for all.", `These examples show how cultural identity in ${safeCountry} is renewed through participation rather than fixed once and for all.`],
    ["Migration adds new influences while families and associations maintain connections with earlier homes.", `Migration adds new influences in ${safeCountry} while families and associations maintain connections with earlier homes.`],
    ["The way people share meals can reveal the influence of climate, trade, migration and family routines.", `The way people share meals in ${safeCountry} can reveal the influence of climate, trade, migration and family routines.`],
    ["A living tradition can change over time without losing its historical significance to the people who practise it.", `A living tradition in ${safeCountry} can change over time without losing its historical significance to the people who practise it.`],
    ["Historical evidence is strongest when written sources are tested against archaeology, architecture and oral testimony.", `Historical evidence in ${safeCountry} is strongest when written sources are tested against archaeology, architecture and oral testimony.`],
    ["Public debate is more informative when it identifies which institution is responsible and what evidence supports the claim.", `Public debate in ${safeCountry} is more informative when it identifies which institution is responsible and what evidence supports the claim.`],
    ["A useful cultural account asks who practises the tradition, how it is taught and what role it plays in community life.", `A useful cultural account of ${safeCountry} asks who practises the tradition, how it is taught and what role it plays in community life.`],
    ["The relationship between national and local power is often tested during budget negotiations and major infrastructure decisions.", `The relationship between national and local power in ${safeCountry} is often tested during budget negotiations and major infrastructure decisions.`],
    ["The distribution of authority should be checked against the constitutional text and the laws currently in force.", `In ${safeCountry}, the distribution of authority should be checked against the constitutional text and the laws currently in force.`],
    ["The chronology makes more sense when political decisions are considered alongside changes in production and exchange.", `The chronology of ${safeCountry} makes more sense when political decisions are considered alongside changes in production and exchange.`],
    ["International agreements can affect domestic choices in trade, security, migration and environmental policy.", `International agreements can affect domestic choices in ${safeCountry} concerning trade, security, migration and environmental policy.`],
    ["Later accounts should be compared with contemporary records because public memory can change as new evidence emerges.", `Later accounts of ${safeCountry} should be compared with contemporary records because public memory can change as new evidence emerges.`],
    ["Public administration is shaped by staffing, resources and the ability to coordinate across jurisdictions.", `Public administration in ${safeCountry} is shaped by staffing, resources and the ability to coordinate across jurisdictions.`],
    ["Political accountability depends on records that allow citizens to see what was decided and how it was implemented.", `Political accountability in ${safeCountry} depends on records that allow citizens to see what was decided and how it was implemented.`],
    ["The people who maintain these practices are essential sources for understanding what they mean today.", `The people who maintain these practices in ${safeCountry} are essential sources for understanding what they mean today.`],
    ["A careful history separates what contemporary records establish from explanations developed much later.", `A careful history of ${safeCountry} separates what contemporary records establish from explanations developed much later.`],
    ["Local associations and cultural practitioners help keep knowledge alive while adapting it to new circumstances.", `Local associations and cultural practitioners in ${safeCountry} help keep knowledge alive while adapting it to new circumstances.`],
    ["Electoral outcomes show who received a mandate, while parliamentary records reveal how that mandate was used.", `Electoral outcomes in ${safeCountry} show who received a mandate, while parliamentary records reveal how that mandate was used.`],
    ["Public institutions influence daily life through education, healthcare, transport, land administration and economic rules.", `Public institutions influence daily life in ${safeCountry} through education, healthcare, transport, land administration and economic rules.`],
    ["Languages, foodways, music, religious practices, crafts and family traditions can persist across changes of dynasty, constitution or border.", `Languages, foodways, music, religious practices, crafts and family traditions in ${safeCountry} can persist across changes of dynasty, constitution or border.`],
    ["A useful comparison looks at constitutional responsibilities, enacted laws and the budgets assigned to each level of government.", `A useful comparison of ${safeCountry} looks at constitutional responsibilities, enacted laws and the budgets assigned to each level of government.`],
    ["The practical test of Society is whether laws and budgets translate into services that residents can actually access.", `The practical test of society in ${safeCountry} is whether laws and budgets translate into services that residents can actually access.`],
    ["These practices should not be treated as frozen survivals; they adapt as people move, cities grow and new generations interpret inherited traditions.", `These practices in ${safeCountry} should not be treated as frozen survivals; they adapt as people move, cities grow and new generations interpret inherited traditions.`],
    ["A careful account of Institutions distinguishes a constitutional power from a temporary political arrangement.", `A careful account of institutions in ${safeCountry} distinguishes a constitutional power from a temporary political arrangement.`],
    ["The expression of Languages, identity and cultural expression changes between generations, and younger people may adapt it to new settings.", `The expression of language and cultural identity in ${safeCountry} changes between generations, and younger people may adapt it to new settings.`],
    ["The cultural meaning of Fun facts &amp; culture is sustained by families, practitioners, schools and community organisations.", `The cultural meaning of traditions in ${safeCountry} is sustained by families, practitioners, schools and community organisations.`],
    ["Employment patterns connect daily life to the wider economy, including agriculture, manufacturing, services, tourism and public administration.", `Employment patterns in ${safeCountry} connect daily life to agriculture, manufacturing, services, tourism and public administration.`],
    ["Language is especially important: it carries family memory, local knowledge, humour, place names and ways of describing the environment.", `Language is especially important in ${safeCountry}: it carries family memory, local knowledge, humour, place names and ways of describing the environment.`],
    ["Displacement can reshape towns and regions, and the consequences may continue across generations.", `Displacement can reshape towns and regions in ${safeCountry}, and the consequences may continue across generations.`],
    ["War changes a society far beyond the battlefield, affecting families, public institutions, livelihoods and the movement of people.", `War changes ${safeCountry} far beyond the battlefield, affecting families, public institutions, livelihoods and the movement of people.`],
    ["Memorials, museums and remembrance days are important, but they should be read alongside historical research and diverse testimony.", `Memorials, museums and remembrance days in ${safeCountry} are important, but they should be read alongside historical research and diverse testimony.`],
    ["International involvement may include diplomacy, mediation or military intervention and should be identified separately from local agency.", `International involvement in ${safeCountry} may include diplomacy, mediation or military intervention and should be identified separately from local agency.`],
    ["To understand how the system works, separate the formal constitutional design from the day-to-day distribution of responsibilities.", `To understand how government works in ${safeCountry}, separate the formal constitutional design from the day-to-day distribution of responsibilities.`],
    ["Geography can influence trade routes, settlement patterns, defence and relationships with neighbouring regions.", `Geography in ${safeCountry} can influence trade routes, settlement patterns, defence and relationships with neighbouring regions.`],
    ["Trade can bring wealth and new ideas while also creating unequal relationships and competition over resources.", `Trade can bring wealth and new ideas to ${safeCountry} while also creating unequal relationships and competition over resources.`],
    ["Archaeological evidence helps researchers understand periods for which written records are limited or uneven.", `Archaeological evidence helps researchers understand periods in ${safeCountry} for which written records are limited or uneven.`]
  ];

  for (const [generic, replacement] of rewrites) {
    if (html.includes(generic)) {
      html = html.split(generic).join(replacement);
      pageChanged = true;
      replacements++;
    }
  }

  if (pageChanged) {
    fs.writeFileSync(file, html, "utf8");
    changedPages++;
  }
}

console.log(`Updated ${changedPages} country pages with ${replacements} country-specific paragraph substitutions.`);
