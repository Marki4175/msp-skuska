(function () {
var CMMI_LEVELS = { sel: 1, levels: [
  { k: 1, name: 'Initial', d: 'Chaotický, ad hoc proces, úspech závisí od <b>individuálneho hrdinstva</b>. Východiskový bod pre nový alebo nezdokumentovaný proces.' },
  { k: 2, name: 'Managed (Repeatable)', d: 'Proces je zdokumentovaný natoľko, že sa dá <b>zopakovať</b>; projekty sú plánované a riadené.', items: ['CM – Configuration Management', 'MA – Measurement and Analysis', 'PMC – Project Monitoring and Control', 'PP – Project Planning', 'PPQA – Process and Product QA', 'REQM – Requirements Management', 'SAM – Supplier Agreement Management'] },
  { k: 3, name: 'Defined', d: 'Proces je definovaný a potvrdený ako <b>štandardný proces organizácie</b>; projekty si ho prispôsobujú.', items: ['DAR – Decision Analysis and Resolution', 'IPM – Integrated Project Management', 'OPD – Organizational Process Definition', 'OPF – Organizational Process Focus', 'OT – Organizational Training', 'PI – Product Integration', 'RD – Requirements Development', 'RSKM – Risk Management', 'TS – Technical Solution', 'VAL – Validation', 'VER – Verification'] },
  { k: 4, name: 'Quantitatively Managed', d: 'Proces je <b>kvantitatívne riadený</b> podľa dohodnutých metrík (štatistické riadenie).', items: ['OPP – Organizational Process Performance', 'QPM – Quantitative Project Management'] },
  { k: 5, name: 'Optimizing', d: 'Riadenie procesu zahŕňa <b>zámernú optimalizáciu a zlepšovanie</b> procesu, prevenciu príčin chýb.', items: ['CAR – Causal Analysis and Resolution', 'OPM – Organizational Performance Management'] }
] };

QUESTIONS.push(
{
  id: 'retrospektiva', n: 59, cat: 'zrelost', src: 'Prednáška 10',
  q: 'Retrospektíva',
  lead: 'Retrospektíva je <b>štruktúrovaný spôsob, ako zachytiť poučenia</b> a vytvoriť <b>konkrétne akčné plány na zlepšenie</b> ďalšieho projektu alebo fázy. Retrospektívne stretnutie je na konci projektu (alebo iterácie), kde tím projekt hodnotí.',
  analogy: 'rozbor zápasu po zápase – tréner s tímom pozrú, čo fungovalo, čo nie, a dohodnú, čo budú inak trénovať do ďalšieho zápasu.',
  outline: [
    'Definícia: <b>štruktúrovaný spôsob zachytenia poučení</b> + <b>konkrétne akčné plány</b> pre ďalší projekt alebo fázu.',
    '<b>Retrospektívne stretnutie</b>: na konci projektu členovia tímu hodnotia projekt a učia sa lekcie pre ďalší projekt.',
    'V agile po každej iterácii (Scrum: sprint retrospective; DAD: jednoducho „retrospektíva“).',
    'Typický priebeh: pripraviť prostredie → zozbierať dáta (metriky, udalosti) → nájsť príčiny → rozhodnúť akcie → uzavrieť.',
    'Otázky: Čo fungovalo? Čo nefungovalo? Čo zlepšíme? (Start / Stop / Continue).',
    'Bezpečné prostredie – hľadáme príčiny v procese, nie vinníkov.',
    'Využíva metriky projektu (úsilie, produktivita, kvalita); je motorom zlepšovania procesu (CMMI 5 – CAR).'
  ],
  speech: [
    'Retrospektíva je podľa prednášky <b>štruktúrovaný spôsob, ako zachytiť poučenia</b> z projektu a vytvoriť <b>konkrétne akčné plány</b> na zlepšenie ďalšieho projektu alebo ďalšej fázy projektu. <b>Retrospektívne stretnutie</b> je stretnutie na konci projektu, na ktorom členovia tímu projekt vyhodnotia a naučia sa lekcie, ktoré použijú v ďalšom projekte.',
    'V agilných metódach sa retrospektíva nerobí až na konci, ale <b>po každej iterácii</b> – v Scrume je to sprint retrospective, v DAD jednoducho retrospektíva. Typický priebeh: pripravíme prostredie, zozbierame dáta – čo sa stalo, aké máme metriky –, hľadáme príčiny, rozhodneme konkrétne akcie a stretnutie uzavrieme. Klasické otázky sú: čo fungovalo, čo nefungovalo a čo zlepšíme, alebo formát „začať – prestať – pokračovať“.',
    'Dôležité je <b>bezpečné prostredie</b> – hľadáme príčiny v procese, nie vinníkov. Výstupom musia byť <b>konkrétne akcie</b> so zodpovednou osobou, nie len zoznam sťažností. Retrospektíva využíva metriky projektu – úsilie, produktivitu a kvalitu – a je motorom zlepšovania procesu, ktoré sa v CMMI na najvyššej úrovni robí systematicky.'
  ],
  widget: 'flow',
  wdata: { layout: 'cycle', center: 'retrospektíva', steps: [['Priprav prostredie', 'Cieľ stretnutia, pravidlá, bezpečná atmosféra – hľadáme príčiny, nie vinníkov.'], ['Zozbieraj dáta', 'Časová os udalostí, metriky projektu (úsilie, produktivita, chyby), pocity tímu.'], ['Nájdi príčiny', 'Prečo sa veci stali? Čo fungovalo, čo nie? (napr. 5× prečo)'], ['Rozhodni akcie', 'Konkrétne, merateľné akcie so zodpovednou osobou a termínom.'], ['Uzavri a aplikuj', 'Zhrnutie, spätná väzba na stretnutie; akcie sa uplatnia v ďalšej iterácii/projekte.']], loop: 'V agile sa cyklus opakuje po každej iterácii.' },
  quiz: [
    { q: 'Čo je výstupom dobrej retrospektívy?', o: ['Poučenia a konkrétne akčné plány na zlepšenie', 'Zoznam vinníkov', 'Nový odhad COCOMO', 'Podpísaná akceptácia'], c: 0 },
    { q: 'Kedy sa v Scrume robí retrospektíva?', o: ['Na konci každého šprintu', 'Iba na konci celého projektu', 'Pred každým daily scrumom', 'Nikdy'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi retrospektívou a hodnotením projektu?', a: 'Hodnotenie projektu meria výsledky (náklady, príjem, metriky). Retrospektíva je <b>tímová reflexia</b>, ktorá z týchto dát a skúseností vyvodí <b>akcie na zlepšenie</b> procesu a spolupráce.' },
  see: ['hodnotenie-timu', 'metriky-projektu', 'scrum', 'cmmi-urovne']
},
{
  id: 'hodnotenie-timu', n: 60, cat: 'zrelost', src: 'Prednáška 10, 11',
  q: 'Hodnotenie tímu a jednotlivcov',
  lead: 'Tím a jednotlivcov hodnotíme podľa <b>osobného odborného rastu, povedomia o tíme a tímovej práce</b>; výsledky sa prehľadne zobrazujú <b>radarovým (pavučinovým) grafom</b>. Základom sú <b>jasné merateľné ciele</b> a zručnosti (soft/hard skills).',
  analogy: 'hodnotenie hráčov po sezóne: každý má graf – rýchlosť, technika, spolupráca, kondícia – a hneď vidno, kto je silný kde a čo má zlepšiť.',
  outline: [
    'Kritériá z prednášky: <b>osobný odborný rast</b>, <b>povedomie o tíme</b>, <b>tímová práca</b>.',
    'Vizualizácia: <b>radarový / pavučinový graf</b> – viac kritérií naraz, porovnanie jednotlivca a tímu.',
    'Zručnosti: <b>soft skills</b> (EQ, komunikácia, spolupráca) a <b>hard skills</b>, kvalifikácia; katalóg DISCO.',
    'Roly (reportér, detektív, organizátor…) – kto ktorú rolu zvláda.',
    'Lipman: <b>jasné merateľné ciele</b> – splnenie je fakt, nie debata; riešiť konflikty priamo a spravodlivo; vidieť očami iných; myslieť v aktívach a pasívach.',
    'Metriky projektu na úrovni jednotlivca (produktivita) opatrne – kontext, kvalita.',
    'Prepojenie s retrospektívou a P-CMM (People CMM).'
  ],
  speech: [
    'Desiata prednáška uvádza tri oblasti, podľa ktorých hodnotíme tím a jednotlivcov: <b>osobný odborný rast</b> – ako sa človek zlepšil v zručnostiach, <b>povedomie o tíme</b> – či vie, čo robia a potrebujú ostatní, a <b>tímová práca</b> – ako spolupracuje. Výsledky sa zobrazujú <b>radarovým, teda pavučinovým grafom</b>, kde každá os je jedno kritérium. Na prvý pohľad vidno silné a slabé stránky a dá sa porovnať jednotlivec s tímovým priemerom.',
    'Pri hodnotení sa pozeráme na <b>soft skills</b> – komunikáciu, medziľudské zručnosti, spoluprácu – aj na <b>hard skills</b> a kvalifikácie, a na to, ktoré roly človek zvláda, napríklad reportér, diagnostik či organizátor. Produktivitu jednotlivca z metrík projektu treba používať opatrne, s ohľadom na kontext a kvalitu.',
    'Prednáška 11 cituje tipy na riadenie ľudí: hlavne stanoviť <b>jasné a merateľné ciele</b>, aby to, či ich človek splnil, bol fakt, a nie predmet debaty; konflikty riešiť priamo a spravodlivo; snažiť sa vidieť veci očami druhých. Hodnotenie by malo viesť k plánu rozvoja – podobne ako retrospektíva pri procese.'
  ],
  widget: 'radar',
  quiz: [
    { q: 'Ktoré tri oblasti hodnotenia tímu uvádza prednáška 10?', o: ['Osobný odborný rast, povedomie o tíme, tímová práca', 'LOC, CC, fan-out', 'Čas, rozpočet, rozsah', 'Inception, construction, transition'], c: 0 },
    { q: 'Aký graf sa odporúča na hodnotenie tímu?', o: ['Radarový (pavučinový)', 'Ganttov', 'Hump chart', 'Graf toku riadenia'], c: 0 }
  ],
  follow: { q: 'Prečo nie je dobré hodnotiť programátora počtom napísaných riadkov?', a: 'LOC závisí od jazyka a štýlu a odmeňuje ukecaný kód; nehovorí nič o kvalite, pomoci tímu ani o zložitosti úloh. Lepšie je hodnotiť viacrozmerne (radar) podľa vopred dohodnutých cieľov.' },
  see: ['retrospektiva', 'vyvojovy-tim', 'povedomie-timu', 'metriky-projektu']
},
{
  id: 'cmmi', n: 61, cat: 'zrelost', src: 'Prednáška 10',
  q: 'Ako funguje CMMI?',
  lead: '<b>Capability Maturity Model Integration</b> (SEI, Carnegie Mellon) je model <b>zlepšovania procesov</b>: opisuje osvedčené praktiky v <b>procesných oblastiach</b> a organizáciu zaradí do <b>úrovne zrelosti</b>. Organizácia sa <b>necertifikuje, ale hodnotí (appraisal)</b> – metódou SCAMPI.',
  analogy: 'hodnotenie reštaurácie inšpektorom – nedostaneš „certifikát dobrého jedla“, ale hodnotenie, ako zrelo sú zvládnuté procesy kuchyne, a zoznam, čo zlepšiť.',
  outline: [
    'Pôvod: <b>CMM</b> (SEI, pre vládnych dodávateľov USA – DoD) → <b>CMMI</b>; zlepšovanie softvérového projektu/procesu.',
    'Tri modely: <b>CMMI-DEV</b> (vývoj produktov a služieb), <b>CMMI-SVC</b> (služby), <b>CMMI-ACQ</b> (akvizícia).',
    '<b>Procesné oblasti</b> (napr. REQM, PP, PMC, CM, MA…) so cieľmi a praktikami; zoskupené do <b>5 úrovní zrelosti</b>.',
    'Organizácia sa <b>necertifikuje, ale appraisuje</b>; metóda <b>SCAMPI</b>, triedy <b>A (formálna), B, C (neformálna)</b>.',
    'Dôvody appraisalu: porovnať sa s best practices a nájsť zlepšenia; informovať zákazníkov a dodávateľov; splniť zmluvné požiadavky.',
    'Súvisiace: P-CMM (ľudia), SPICE (ISO/IEC 15504), TSP, AIM = CMMI + TSP.',
    'Kritika: zrelosť procesu nie je nutná podmienka úspechu; byrokracia.'
  ],
  speech: [
    'CMMI, <b>Capability Maturity Model Integration</b>, vzniklo na Software Engineering Institute na Carnegie Mellon University. Predchodca CMM mal pôvodne hodnotiť schopnosť <b>vládnych dodávateľov</b> v USA zvládnuť softvérový projekt. Prednáška ho uvádza ako model <b>zlepšovania a evolúcie softvérových projektov</b>.',
    'Existujú tri modely: <b>CMMI pre vývoj</b> produktov a služieb, <b>CMMI pre služby</b> – ich zriadenie a riadenie – a <b>CMMI pre akvizíciu</b>, teda nákup produktov a služieb. Model opisuje <b>procesné oblasti</b> – napríklad riadenie požiadaviek, plánovanie projektu, konfiguračný manažment či meranie a analýzu – a každá má ciele a odporúčané praktiky. Oblasti sú zoskupené do <b>piatich úrovní zrelosti</b>; aby bola organizácia na úrovni, musí spĺňať oblasti danej aj nižších úrovní.',
    'Dôležitý detail: organizácia sa podľa CMMI <b>necertifikuje, ale hodnotí – appraisal</b>, metódou <b>SCAMPI</b> v triedach A – formálna, B a C – neformálna. Dôvody sú tri: zistiť, ako sú procesy na tom v porovnaní s best practices a kde sa zlepšiť; informovať zákazníkov a dodávateľov; a splniť zmluvné požiadavky. Kritici upozorňujú, že zrelosť procesu nie je nutnou podmienkou úspešného vývoja.'
  ],
  widget: 'levels', wdata: CMMI_LEVELS,
  quiz: [
    { q: 'Môže byť organizácia „certifikovaná“ podľa CMMI?', o: ['Nie, je hodnotená (appraised)', 'Áno, certifikátom ISO', 'Áno, ale len na úrovni 5', 'Áno, každý rok automaticky'], c: 0 },
    { q: 'Ktoré sú tri modely CMMI?', o: ['DEV, SVC, ACQ', 'Basic, Intermediate, Detailed', 'Strategy, Design, Operation', 'Initial, Managed, Defined'], c: 0 },
    { q: 'Ako sa volá metóda hodnotenia CMMI?', o: ['SCAMPI', 'SPICE', 'COCOMO', 'DISCO'], c: 0 }
  ],
  follow: { q: 'Prečo by firma chcela CMMI appraisal?', a: 'Aby (1) porovnala svoje procesy s best practices a našla oblasti zlepšenia, (2) ukázala zákazníkom a dodávateľom zrelosť procesov, (3) splnila zmluvné požiadavky – napr. vo vládnych alebo obranných zákazkách.' },
  see: ['cmmi-urovne', 'cmmi-agilny', 'cim', 'tmm']
},
{
  id: 'cmmi-urovne', n: 62, cat: 'zrelost', src: 'Prednáška 10',
  q: '5 úrovní CMMI',
  lead: '<b>1 Initial</b> (chaos, hrdinovia) → <b>2 Managed / Repeatable</b> (opakovateľný, riadené projekty) → <b>3 Defined</b> (štandardný proces organizácie) → <b>4 Quantitatively Managed</b> (riadenie metrikami) → <b>5 Optimizing</b> (sústavné zlepšovanie).',
  analogy: 'varenie: 1 – varíš bez receptu a raz sa podarí, raz nie; 2 – máš recept a vieš to zopakovať; 3 – celá reštaurácia varí podľa jednej kuchárskej knihy; 4 – merajú sa časy, teploty, gramáže; 5 – recepty sa podľa meraní stále vylepšujú.',
  outline: [
    '<b>1 – Initial</b>: chaotický, ad hoc, individuálne hrdinstvo; východisko pre nový/nezdokumentovaný proces.',
    '<b>2 – Managed (Repeatable)</b>: proces zdokumentovaný tak, že sa dá zopakovať. Oblasti: <b>CM, MA, PMC, PP, PPQA, REQM, SAM</b>.',
    '<b>3 – Defined</b>: štandardný biznis proces organizácie. Oblasti: <b>DAR, IPM, OPD, OPF, OT, PI, RD, RSKM, TS, VAL, VER</b>.',
    '<b>4 – Quantitatively Managed</b>: kvantitatívne riadenie podľa metrík. Oblasti: <b>OPP, QPM</b>.',
    '<b>5 – Optimizing</b>: zámerná optimalizácia procesu. Oblasti: <b>CAR, OPM</b>.',
    'Úrovne sa nedajú preskočiť – vyššia vyžaduje splnenie nižších.'
  ],
  speech: [
    'CMMI má päť úrovní zrelosti. <b>Úroveň 1 – Initial</b>: proces je chaotický, ad hoc a úspech závisí od <b>individuálneho hrdinstva</b>; je to východiskový bod pre nový alebo nezdokumentovaný proces.',
    '<b>Úroveň 2 – Managed</b>, v starom CMM <b>Repeatable</b>: proces je zdokumentovaný aspoň natoľko, že sa dá <b>zopakovať</b>. Projekty sú plánované a riadené – sem patria oblasti plánovanie projektu, monitorovanie a riadenie projektu, <b>riadenie požiadaviek</b>, konfiguračný manažment, meranie a analýza, zabezpečenie kvality procesu a produktu a riadenie dodávateľov.',
    '<b>Úroveň 3 – Defined</b>: proces je definovaný ako <b>štandardný proces celej organizácie</b>. Pribúda vývoj požiadaviek, technické riešenie, integrácia produktu, verifikácia, validácia, riadenie rizík, školenia a definícia a zameranie procesov organizácie.',
    '<b>Úroveň 4 – Quantitatively Managed</b>: proces je <b>riadený kvantitatívne</b> podľa dohodnutých metrík – výkonnosť procesov organizácie a kvantitatívne riadenie projektu. <b>Úroveň 5 – Optimizing</b>: riadenie zahŕňa <b>zámernú optimalizáciu a zlepšovanie procesu</b> – kauzálna analýza a riešenie príčin chýb a riadenie výkonnosti organizácie.'
  ],
  widget: 'levels', wdata: CMMI_LEVELS,
  quiz: [
    { q: 'Na ktorej úrovni je proces riadený kvantitatívne podľa metrík?', o: ['4 – Quantitatively Managed', '2 – Managed', '3 – Defined', '5 – Optimizing'], c: 0 },
    { q: 'Do ktorej úrovne patrí REQM (Requirements Management)?', o: ['2', '3', '4', '5'], c: 0, e: 'Pozor: RD (Requirements Development) je na úrovni 3.' },
    { q: 'Čo charakterizuje úroveň 1?', o: ['Chaos, ad hoc, individuálne hrdinstvo', 'Štandardný proces organizácie', 'Sústavná optimalizácia', 'Kvantitatívne riadenie'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi úrovňou 2 a 3?', a: 'Na úrovni 2 sú procesy riadené <b>na úrovni projektov</b> – každý projekt môže mať trochu iný, ale opakovateľný postup. Na úrovni 3 existuje <b>štandardný proces organizácie</b>, z ktorého projekty vychádzajú a prispôsobujú si ho.' },
  see: ['cmmi', 'cmmi-agilny', 'tmm', 'cim']
},
{
  id: 'cmmi-agilny', n: 63, cat: 'zrelost', src: 'Prednáška 10',
  q: 'CMMI a agilný vývoj',
  lead: 'Spojenie CMMI a agile <b>nie je nemožné</b>: <b>DAD, Scrum, FDD</b> sú v poriadku. Problém je <b>XP</b> – jeho <b>riadenie požiadaviek je nezlučiteľné s CMMI</b>. CMMI hovorí <b>čo</b> má proces spĺňať, agilné metódy <b>ako</b> to robiť.',
  analogy: 'CMMI je ako stavebný zákon (čo musí dom spĺňať), agilné metódy sú spôsob stavania. Moderná montovaná stavba môže zákon splniť – len to treba vedieť doložiť.',
  outline: [
    'Prednáška: „<b>Not impossible</b>“ – CMMI a agile sa dajú kombinovať.',
    '<b>DAD, Scrum, FDD – OK</b>: majú plánovanie, sledovanie, explicitné procesy alebo governance.',
    '<b>XP – riadenie požiadaviek nezlučiteľné s CMMI</b> (REQM: ústne požiadavky, user stories na kartičkách, slabá sledovateľnosť).',
    'CMMI definuje <b>čo</b> (ciele, praktiky), nie <b>ako</b> – agilné praktiky môžu ciele napĺňať.',
    'Mapovanie: sprint planning → PP; daily scrum, burndown → PMC; retrospektíva → OPF/CAR; backlog → REQM; Definition of Done → PPQA.',
    'Riziko: byrokratizácia agile; prínos: disciplína a škálovanie (DAD má explicitný governance).'
  ],
  speech: [
    'Na prvý pohľad pôsobí CMMI ako ťažký, dokumentmi riadený model a agile ako jeho opak. Prednáška však hovorí jasne: spojenie <b>nie je nemožné</b>. <b>DAD, Scrum aj FDD sú s CMMI zlučiteľné</b>. Problematické je <b>XP</b>, konkrétne jeho <b>proces riadenia požiadaviek</b>, ktorý je s CMMI nezlučiteľný – požiadavky sú v XP prevažne ústne, na kartičkách, so zákazníkom na mieste, bez formálnej sledovateľnosti, ktorú oblasť REQM vyžaduje.',
    'Kľúčové je pochopiť, že CMMI hovorí, <b>čo</b> má proces dosahovať – ciele a praktiky v procesných oblastiach –, ale nepredpisuje, <b>ako</b>. Agilné praktiky tieto ciele často napĺňajú. Napríklad plánovanie šprintu a odhady zodpovedajú <b>plánovaniu projektu</b>, daily scrum a burndown graf <b>monitorovaniu a riadeniu projektu</b>, product backlog <b>riadeniu požiadaviek</b> a retrospektíva <b>zlepšovaniu procesu</b> a kauzálnej analýze.',
    'DAD je tu dobrý príklad – má explicitný governance a je „enterprise aware“, takže sa ľahšie mapuje na CMMI. Riziko spojenia je, že agile zbyrokratizujeme; prínosom je väčšia disciplína a schopnosť škálovať.'
  ],
  widget: 'sorter',
  wdata: {
    prompt: 'Je metóda podľa prednášky 10 zlučiteľná s CMMI?',
    cats: ['Zlučiteľná', 'Problém (nezlučiteľná časť)'],
    items: [['DAD', 0], ['Scrum', 0], ['FDD', 0], ['XP – riadenie požiadaviek', 1]]
  },
  quiz: [
    { q: 'Ktorá agilná metóda je podľa prednášky problematická pre CMMI?', o: ['XP (riadenie požiadaviek)', 'Scrum', 'DAD', 'FDD'], c: 0 },
    { q: 'Ktorej procesnej oblasti CMMI zodpovedá retrospektíva najviac?', o: ['Zlepšovanie procesu (OPF) / kauzálna analýza (CAR)', 'SAM – dodávatelia', 'PI – integrácia produktu', 'OT – školenia'], c: 0 }
  ],
  follow: { q: 'Ako by si XP tím pripravil na CMMI appraisal?', a: 'Doplniť sledovateľnosť požiadaviek – user stories evidovať v nástroji, prepojiť s akceptačnými testami a commitmi, zaznamenávať zmeny a ich schválenie. Teda zachovať praktiky XP, ale urobiť riadenie požiadaviek dokázateľné.' },
  see: ['cmmi', 'xp', 'dad', 'scrum']
},
{
  id: 'cim', n: 64, cat: 'zrelost', src: 'Prednáška 10',
  q: 'CIM',
  lead: '<b>Capability Immaturity Model</b> – satirické rozšírenie CMM o <b>záporné úrovne</b> „nezrelosti“. <b>Finkelstein</b>: 0 hlúpy (foolish), −1 sprostý (stupid), −2 šialený (lunatic). <b>Schorsch</b>: 0 nedbanlivý, −1 obštrukčný, −2 pohŕdavý, −3 podkopávajúci.',
  analogy: 'ak CMMI je rebríček, ako dobre firma varí, CIM je rebríček, ako veľmi kuchyňa aktívne škodí – od „neumyté riady“ po „šéf vyhadzuje kuchárov, čo chcú umývať“.',
  outline: [
    'Kritická/satirická reakcia na CMM – opisuje organizácie <b>horšie ako úroveň 1</b>.',
    '<b>Finkelstein (1992)</b>: <b>0 – foolish</b> (hlúpy), <b>−1 – stupid</b> (sprostý), <b>−2 – lunatic</b> (šialený).',
    '<b>Schorsch (1996)</b>: <b>0 – negligent</b> (nedbanlivý: proces je formalita), <b>−1 – obstructive</b> (obštrukčný: vynucujú sa kontraproduktívne procesy), <b>−2 – contemptuous</b> (pohŕdavý: pohŕdanie dobrou praxou), <b>−3 – undermining</b> (podkopávajúci: aktívne sabotuje konkurenčné/úspešné skupiny).',
    'Pointa: manažment môže proces nielen nezlepšovať, ale <b>aktívne zhoršovať</b>.',
    'Súvisí s kritikou CMMI: zrelosť procesu ≠ úspech; byrokracia bez zmyslu.'
  ],
  speech: [
    'CIM, <b>Capability Immaturity Model</b>, je satirická, ale poučná reakcia na CMM. Kým CMM začína úrovňou 1 – chaos –, CIM hovorí, že existujú organizácie <b>ešte horšie</b>, a pridáva <b>nulovú a záporné úrovne</b>.',
    'Prvú verziu navrhol <b>Finkelstein</b>: úroveň <b>0 – foolish</b>, teda hlúpa, <b>−1 – stupid</b>, sprostá, a <b>−2 – lunatic</b>, šialená organizácia. <b>Schorsch</b> ju neskôr rozpracoval: úroveň <b>0 – negligent</b>, nedbanlivá – procesy sa síce deklarujú, ale nikto ich neberie vážne. <b>−1 – obstructive</b>, obštrukčná – vynucujú sa kontraproduktívne procesy a papierovanie, ktoré prácu brzdí. <b>−2 – contemptuous</b>, pohŕdavá – organizácia otvorene pohŕda dobrou softvérovou praxou. A <b>−3 – undermining</b>, podkopávajúca – manažment aktívne sabotuje tých, ktorí to robia dobre.',
    'Pointa CIM je, že zlý manažment nemusí len zanedbávať zlepšovanie, ale môže proces <b>aktívne zhoršovať</b>. Zároveň dopĺňa kritiku CMMI z prednášky: procesy kvôli procesom nevedú k úspechu.'
  ],
  widget: 'levels',
  wdata: { down: true, sel: 0, levels: [
    { k: '0', name: 'Negligent / Foolish', d: '<b>Schorsch – nedbanlivá:</b> procesy sú formalita, nikto ich nedodržiava. <b>Finkelstein – foolish</b> (hlúpa).' },
    { k: '−1', name: 'Obstructive / Stupid', d: '<b>Schorsch – obštrukčná:</b> vynucujú sa kontraproduktívne procesy a byrokracia, ktorá brzdí prácu. <b>Finkelstein – stupid</b> (sprostá).' },
    { k: '−2', name: 'Contemptuous / Lunatic', d: '<b>Schorsch – pohŕdavá:</b> otvorené pohŕdanie dobrou praxou softvérového inžinierstva. <b>Finkelstein – lunatic</b> (šialená).' },
    { k: '−3', name: 'Undermining', d: '<b>Schorsch – podkopávajúca:</b> manažment aktívne sabotuje a podkopáva úspešné skupiny a dobrú prácu. (Finkelstein túto úroveň nemá.)' }
  ] },
  quiz: [
    { q: 'Čo opisuje CIM?', o: ['Úrovne „nezrelosti“ horšie ako CMM úroveň 1', 'Model odhadu nákladov', 'Model testovacieho procesu', 'Fázy ITIL'], c: 0 },
    { q: 'Ktorá je najnižšia úroveň podľa Schorscha?', o: ['−3 Undermining', '−2 Lunatic', '0 Foolish', '1 Initial'], c: 0 }
  ],
  follow: { q: 'Prečo sa CIM uvádza v predmete, keď je to satira?', a: 'Ukazuje reálne patológie organizácií – byrokraciu, pohŕdanie kvalitou, sabotovanie zlepšení. Manažér by ich mal vedieť rozpoznať, lebo vtedy žiadny model zrelosti ani metrika nepomôže.' },
  see: ['cmmi', 'cmmi-urovne', 'tmm']
},
{
  id: 'tmm', n: 65, cat: 'zrelost', src: 'Prednáška 10',
  q: 'TMM',
  lead: '<b>Testing Maturity Model</b> – model zrelosti <b>testovacieho procesu</b> s 5 úrovňami: <b>1 Initial</b> (ad hoc), <b>2 Definition</b> (testovanie definované, z požiadaviek), <b>3 Integration</b> (integrované do životného cyklu, V-model), <b>4 Management and measurement</b> (vo všetkých fázach, kritériá kvality), <b>5 Optimization</b> (prevencia chýb).',
  analogy: 'CMMI pre testerov – od „niekto to pred odovzdaním preklikne“ až po „testovací proces sám testujeme a vylepšujeme každú iteráciu“.',
  outline: [
    'Illinois Institute of Technology (Burnstein, 1996); doplnok k CMM zameraný na testovanie (nástupca TMMi).',
    '<b>1 – Initial</b>: ad hoc metódy, výsledky neopakovateľné, žiadny štandard kvality.',
    '<b>2 – Definition</b>: testovanie je proces – stratégie, plány, testovacie prípady <b>založené na požiadavkách</b>; začína sa až po dokončení produktu.',
    '<b>3 – Integration</b>: testovanie <b>integrované do životného cyklu</b> (napr. V-model), riadené rizikami, nezávislé od vývoja.',
    '<b>4 – Management and measurement</b>: testovacie aktivity vo <b>všetkých fázach</b> vrátane review požiadaviek a návrhu; kritériá kvality pre všetky produkty.',
    '<b>5 – Optimization</b>: testovací proces sa sám testuje a zlepšuje každú iteráciu; <b>prevencia</b> chýb namiesto detekcie.'
  ],
  speech: [
    'TMM, <b>Testing Maturity Model</b>, je model zrelosti zameraný špeciálne na <b>testovací proces</b>. Vznikol na Illinois Institute of Technology ako doplnok k CMM, ktorý testovaniu nevenoval dosť pozornosti. Má päť úrovní.',
    '<b>Úroveň 1 – Initial</b>: testuje sa ad hoc, výsledky nie sú opakovateľné a neexistuje štandard kvality. <b>Úroveň 2 – Definition</b>: testovanie je <b>definované ako proces</b> – existujú testovacie stratégie, plány a testovacie prípady <b>založené na požiadavkách</b>. Testovanie však začína až po dokončení produktu a jeho cieľom je porovnať produkt s požiadavkami.',
    '<b>Úroveň 3 – Integration</b>: testovanie je <b>integrované do životného cyklu</b>, napríklad do V-modelu, potreba testovania vychádza z riadenia rizík a testuje sa s istou nezávislosťou od vývoja. <b>Úroveň 4 – Management and measurement</b>: testovacie aktivity prebiehajú <b>vo všetkých fázach</b> vrátane review požiadaviek a návrhu a pre všetky produkty organizácie sú dohodnuté kritériá kvality. <b>Úroveň 5 – Optimization</b>: samotný testovací proces sa testuje a zlepšuje v každej iterácii a dôraz je na <b>prevenciu chýb</b> počas celého cyklu, nie na ich detekciu.'
  ],
  widget: 'levels',
  wdata: { sel: 1, levels: [
    { k: 1, name: 'Initial', d: 'Ad hoc metódy testovania, výsledky nie sú opakovateľné, neexistuje štandard kvality.' },
    { k: 2, name: 'Definition', d: 'Testovanie je definované ako proces: stratégie, plány, testovacie prípady <b>založené na požiadavkách</b>. Začína sa až po dokončení produktu – cieľ je porovnať produkt s požiadavkami.' },
    { k: 3, name: 'Integration', d: 'Testovanie je <b>integrované do životného cyklu</b> (napr. V-model). Potreba testovania vychádza z riadenia rizík, testuje sa nezávisle od vývoja.' },
    { k: 4, name: 'Management & measurement', d: 'Testovacie aktivity vo <b>všetkých fázach</b> vrátane review požiadaviek a návrhu. Dohodnuté kritériá kvality pre všetky interné aj externé produkty.' },
    { k: 5, name: 'Optimization', d: 'Testovací proces sa sám testuje a zlepšuje v každej iterácii; <b>prevencia chýb</b> počas celého cyklu namiesto ich detekcie.' }
  ] },
  quiz: [
    { q: 'Na ktorej úrovni TMM je testovanie integrované do životného cyklu (napr. V-model)?', o: ['3 – Integration', '2 – Definition', '4 – Management and measurement', '5 – Optimization'], c: 0 },
    { q: 'Čo charakterizuje TMM úroveň 5?', o: ['Prevencia chýb a zlepšovanie samotného testovacieho procesu', 'Ad hoc testovanie', 'Testovanie až po dokončení produktu', 'Testy založené na požiadavkách'], c: 0 }
  ],
  follow: { q: 'V čom je rozdiel medzi TMM 2 a 4, keď obe pracujú s požiadavkami?', a: 'Na úrovni 2 sa testy <b>odvodzujú</b> z požiadaviek, ale testuje sa <b>až hotový produkt</b>. Na úrovni 4 sa testuje (reviewuje) <b>už samotné požiadavky a návrh</b> – testovanie je vo všetkých fázach a riadi sa metrikami kvality.' },
  see: ['cmmi-urovne', 'v-model', 'poziadavky-pri-testovani', 'qa-testovanie']
},
{
  id: 'itil-v3', n: 66, cat: 'itil', src: 'Prednáška ITIL',
  q: 'ITIL V3',
  lead: '<b>IT Infrastructure Library</b> – súbor best practices pre <b>správu IT služieb</b> (orientácia na služby, nie produkty). V3 (2007, update 2011) je postavená na <b>životnom cykle služby</b>: <b>Service Strategy → Design → Transition → Operation</b> a okolo toho <b>Continual Service Improvement</b>.',
  analogy: 'reštaurácia ako služba: stratégia (aký typ reštaurácie a pre koho), dizajn (menu, kuchyňa), prechod (zaučenie, otvorenie), prevádzka (každodenné varenie a obsluha) a neustále zlepšovanie podľa spätnej väzby hostí.',
  outline: [
    'História: koniec 80. rokov (UK vláda), <b>V2 2000/01, V3 2007 (update 2011), ITIL 4 2019</b>; služby namiesto produktov.',
    '<b>Service Strategy</b>: stratégia obsluhy zákazníkov – ktoré služby ponúkať a aké schopnosti rozvíjať (portfólio, financie, dopyt).',
    '<b>Service Design</b>: návrh nových služieb a zmien existujúcich (katalóg, SLA, kapacita, dostupnosť, kontinuita, bezpečnosť).',
    '<b>Service Transition</b>: vybudovanie a nasadenie služieb, koordinované zmeny (change, release & deployment, konfigurácie, znalosti).',
    '<b>Service Operation</b>: efektívne a účinné poskytovanie služieb – požiadavky používateľov, incidenty, problémy, rutinné úlohy; service desk.',
    '<b>Continual Service Improvement</b>: učiť sa z úspechov a zlyhaní metódami manažmentu kvality, v súlade s ISO 20000.'
  ],
  speech: [
    'ITIL, <b>IT Infrastructure Library</b>, je zbierka osvedčených postupov pre <b>správu IT služieb</b>. Na rozdiel od zvyšku predmetu sa neorientuje na vývoj produktu, ale na <b>služby</b>. Vznikla koncom 80. rokov, verzia 2 vyšla v rokoch 2000 a 2001, <b>verzia 3 v roku 2007</b> s aktualizáciou 2011 a ITIL 4 v roku 2019.',
    'ITIL V3 je postavená na <b>životnom cykle služby</b> s piatimi fázami. <b>Service Strategy</b> rozhoduje o stratégii obsluhy zákazníkov – na základe ich potrieb a trhu určí, aké služby bude IT organizácia ponúkať a aké schopnosti treba rozvíjať; cieľom je, aby IT myslelo strategicky. <b>Service Design</b> navrhuje nové služby a zmeny existujúcich. <b>Service Transition</b> služby buduje a nasadzuje a zabezpečuje, aby zmeny prebiehali koordinovane. <b>Service Operation</b> zabezpečuje, aby boli služby poskytované efektívne a účinne – vybavuje požiadavky používateľov, rieši výpadky a problémy a rutinné úlohy.',
    'Celý cyklus obaľuje <b>Continual Service Improvement</b>, ktoré používa metódy manažmentu kvality, aby sa organizácia učila z úspechov aj zlyhaní a neustále zlepšovala procesy a služby, v súlade s normou ISO 20000.'
  ],
  widget: 'rings',
  wdata: { sel: '0', rings: [
    { t: 'Strategy', s: 'Service Strategy', d: 'Rozhodnúť o stratégii obsluhy zákazníkov: z potrieb zákazníkov a trhu určiť, ktoré služby ponúkať a aké schopnosti rozvíjať. Procesy napr. riadenie portfólia služieb, finančný manažment, riadenie dopytu.' },
    { t: 'Design / Transition / Operation', seg: [
      { t: 'Design', s: 'Service Design', d: 'Návrh nových IT služieb aj zmien a vylepšení existujúcich. Procesy: katalóg služieb, riadenie úrovne služieb (SLA), kapacita, dostupnosť, kontinuita, informačná bezpečnosť, dodávatelia.' },
      { t: 'Transition', s: 'Service Transition', d: 'Vybudovanie a nasadenie služieb; zmeny služieb a procesov prebiehajú koordinovane. Procesy: riadenie zmien, release a deployment, správa konfigurácií a aktív, manažment znalostí.' },
      { t: 'Operation', s: 'Service Operation', d: 'Efektívne a účinné poskytovanie služieb: vybavovanie požiadaviek, riešenie výpadkov (incidenty), problémov, rutinné úlohy. Funkcie: service desk, technický a aplikačný manažment, IT operácie.' }
    ] },
    { t: 'Continual Service Improvement', s: 'CSI', d: 'Metódy manažmentu kvality – učiť sa z minulých úspechov a zlyhaní a sústavne zlepšovať efektívnosť a účinnosť IT procesov a služieb (v súlade s ISO 20000).' }
  ] },
  quiz: [
    { q: 'Ktorá fáza ITIL V3 rieši incidenty a požiadavky používateľov?', o: ['Service Operation', 'Service Strategy', 'Service Design', 'Service Transition'], c: 0 },
    { q: 'Ktorá fáza ITIL V3 zabezpečuje koordinované nasadenie a zmeny služieb?', o: ['Service Transition', 'Service Operation', 'CSI', 'Service Strategy'], c: 0 },
    { q: 'Na čo je ITIL orientovaný?', o: ['Na služby', 'Na produkty', 'Na kód', 'Na metriky LOC'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi incidentom a problémom v ITIL?', a: '<b>Incident</b> je neplánované prerušenie alebo zhoršenie služby – cieľom je čo najrýchlejšie obnoviť službu. <b>Problém</b> je neznáma <b>príčina</b> jedného alebo viacerých incidentov – cieľom je nájsť a odstrániť príčinu, aby sa incidenty neopakovali.' },
  see: ['itil-4', 'zmeny-evolucia', 'cmmi']
},
{
  id: 'itil-4', n: 67, cat: 'itil', src: 'Prednáška ITIL',
  q: 'ITIL 4',
  lead: 'ITIL 4 (2019) je <b>operačný model na poskytovanie technológiami podporených produktov a služieb</b>, zahŕňa <b>Agile, DevOps a Lean</b> a je „rámcom pre service management“ (nielen IT). Jadro: <b>4 dimenzie</b> a <b>systém hodnoty služby (SVS)</b> s <b>34 praktikami</b> (všeobecné, servisné, technické).',
  analogy: 'z kuchárskej knihy s pevnými receptami (V3) sa stal flexibilný systém varenia – princípy, hodnotový reťazec a sada praktík, ktoré kombinuješ podľa situácie, aj v kuchyni na agilný spôsob.',
  outline: [
    '2019; prepracovaná, zjednodušená dokumentácia s príkladmi; trendy <b>Agile, DevOps, Lean</b>; „framework for service management“ (aj podnikové/biznis služby).',
    '<b>4 dimenzie</b>: organizácie a ľudia; informácie a technológie; partneri a dodávatelia; hodnotové toky a procesy.',
    '<b>SVS</b> (Service Value System): <b>princípy</b>, <b>governance</b>, <b>hodnotový reťazec služby</b>, <b>neustále zlepšovanie</b>, <b>praktiky</b>.',
    'Praktiky: <b>14 všeobecných</b> (stratégia, portfólio, architektúra, financie, ľudia, zlepšovanie, meranie, riziká, bezpečnosť, znalosti, zmena organizácie, projekty, vzťahy, dodávatelia).',
    '<b>17 servisných</b> (biznis analýza, katalóg, dizajn, SLM, dostupnosť, kapacita, kontinuita, monitoring, service desk, incidenty, požiadavky, problémy, release, change enablement, validácia a testovanie, konfigurácie, IT aktíva) a <b>3 technické</b> (nasadenie, infraštruktúra a platformy, vývoj a správa SW).',
    'Certifikácia: <b>Foundation → Managing Professional → Strategic Leader → Master</b>.'
  ],
  speech: [
    'ITIL 4 vyšla v roku <b>2019</b>. Prednáška ju opisuje ako <b>operačný model na poskytovanie produktov a služieb podporených technológiami</b>. Dokumentácia bola kompletne prepracovaná, zjednodušená a doplnená o praktické príklady. Hlavné novinky: odráža trendy vo vývoji a prevádzke a radí, ako uplatniť <b>Agile, DevOps a Lean</b> v správe služieb, a deklaruje sa ako <b>rámec pre service management</b> všeobecne, nielen pre IT.',
    'Prvý pilier sú <b>štyri dimenzie</b>, ktoré treba pri každej službe zvážiť: <b>organizácie a ľudia</b>, <b>informácie a technológie</b>, <b>partneri a dodávatelia</b> a <b>hodnotové toky a procesy</b>. Druhý pilier je <b>systém hodnoty služby – SVS</b>, ktorý tvoria <b>vodiace princípy</b>, <b>governance</b>, <b>hodnotový reťazec služby</b>, <b>neustále zlepšovanie</b> a <b>praktiky</b>.',
    'Namiesto procesov z V3 má ITIL 4 <b>34 praktík</b>: 14 všeobecných manažérskych – napríklad stratégia, riadenie rizík, projektový manažment –, 17 praktík správy služieb – napríklad service desk, incidenty, problémy, change enablement či validácia a testovanie služieb – a 3 technické: nasadenie, infraštruktúra a platformy a vývoj a správa softvéru. Certifikačná cesta je Foundation, Managing Professional, Strategic Leader a Master.'
  ],
  widget: 'sorter',
  wdata: {
    prompt: 'Do ktorej skupiny praktík ITIL 4 patrí?',
    cats: ['Všeobecná (general)', 'Správa služieb (service)', 'Technická (technical)'],
    items: [
      ['Strategy management', 0], ['Risk management', 0], ['Project management', 0], ['Supplier management', 0], ['Continual improvement', 0],
      ['Incident management', 1], ['Service desk', 1], ['Change enablement', 1], ['Problem management', 1], ['Service level management', 1],
      ['Deployment management', 2], ['Infrastructure and platform management', 2], ['Software development and management', 2]
    ]
  },
  quiz: [
    { q: 'Ktoré sú 4 dimenzie ITIL 4?', o: ['Organizácie a ľudia; informácie a technológie; partneri a dodávatelia; hodnotové toky a procesy', 'Strategy, Design, Transition, Operation', 'Ľudia, procesy, nástroje, peniaze', 'Plan, Do, Check, Act'], c: 0 },
    { q: 'Čo tvorí SVS (Service Value System)?', o: ['Princípy, governance, hodnotový reťazec, neustále zlepšovanie, praktiky', 'Iba 5 fáz životného cyklu', 'Iba service desk', 'CMMI úrovne'], c: 0 },
    { q: 'Ktoré prístupy ITIL 4 výslovne zahŕňa?', o: ['Agile, DevOps, Lean', 'Iba vodopád', 'Cleanroom a RAD', 'COCOMO'], c: 0 }
  ],
  follow: { q: 'Aký je hlavný rozdiel medzi ITIL V3 a ITIL 4?', a: 'V3 je postavená na <b>životnom cykle služby</b> (5 fáz, procesy). ITIL 4 je postavená na <b>systéme hodnoty služby</b> a flexibilnom <b>hodnotovom reťazci</b> so <b>34 praktikami</b>, zahŕňa Agile/DevOps/Lean a ide za hranice IT k všeobecnému service managementu.' },
  see: ['itil-v3', 'dad', 'zmeny-evolucia']
}
);
})();
