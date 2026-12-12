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
