QUESTIONS.push(
{
  id: 'scrum', n: 26, cat: 'agilne', src: 'Prednáška 2, 5',
  q: 'Scrum',
  widget: 'flow',
  wdata: { layout: 'cycle', center: 'šprint 1–4 týždne', steps: [['Product backlog', 'Priorizovaný zoznam všetkého, čo produkt potrebuje. Spravuje ho <b>Product Owner</b>.'], ['Sprint planning', 'Tím vyberie položky z vrchu backlogu, ktoré stihne, a rozloží ich na úlohy → <b>sprint backlog</b>.'], ['Šprint + daily scrum', 'Vývoj. Každý deň 15-minútový <b>daily scrum</b>: čo som urobil, čo urobím, čo mi bráni. Scrum Master odstraňuje prekážky.'], ['Sprint review', 'Ukážka hotového <b>inkrementu</b> stakeholderom, spätná väzba, úprava backlogu.'], ['Retrospektíva', 'Tím hodnotí proces: čo fungovalo, čo nie, čo zlepšíme v ďalšom šprinte.']], loop: 'Cyklus sa opakuje každý šprint; výsledkom je potenciálne dodateľný inkrement.' },
  quiz: [
    { q: 'Kto v Scrume spravuje a priorizuje product backlog?', o: ['Product Owner', 'Scrum Master', 'Zákazník priamo', 'Projektový manažér'], c: 0 },
    { q: 'Ako dlho trvá daily scrum?', o: ['Približne 15 minút', '2 hodiny', 'Celý deň', 'Koná sa raz za šprint'], c: 0 },
    { q: 'Čo je Water-Scrum-Fall?', o: ['Ťažký vodopádový začiatok, Scrum konštrukcia a ťažké vodopádové nasadenie', 'Nová verzia Scrumu', 'Kombinácia Scrumu a XP', 'Typ šprintu'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi sprint review a retrospektívou?', a: '<b>Review</b> sa zameriava na <b>produkt</b> – čo sme dodali, ukážka stakeholderom, spätná väzba. <b>Retrospektíva</b> sa zameriava na <b>proces a tím</b> – ako sme pracovali a čo zlepšíme.' },
  see: ['dad', 'retrospektiva', 'xp', 'cmmi-agilny']
},
{
  id: 'xp', n: 29, cat: 'agilne', src: 'Prednáška 2, 5, 10',
  q: 'XP, párové programovanie',
  widget: 'sorter',
  wdata: {
    prompt: 'Je to praktika XP, alebo patrí skôr inde?',
    cats: ['Praktika XP', 'Nie je z XP'],
    items: [
      ['Dvaja programátori pri jednom počítači (driver a navigator)', 0], ['Testy sa píšu pred kódom', 0], ['Integrácia kódu viackrát denne', 0], ['Zákazník sedí s tímom a odpovedá na otázky', 0], ['Ktokoľvek môže upraviť ktorúkoľvek časť kódu', 0], ['Udržateľné tempo – žiadne trvalé nadčasy', 0],
      ['Formálny dôkaz správnosti kódu pred integráciou', 1], ['Detailná špecifikácia schválená pred začatím kódovania', 1], ['Rola Scrum Master', 1], ['Štatistické testovanie podľa prevádzkového profilu', 1]
    ]
  },
  quiz: [
    { q: 'Kto je autorom XP?', o: ['Kent Beck', 'Jeff De Luca', 'Barry Boehm', 'Ken Schwaber'], c: 0 },
    { q: 'Čo robí navigator v páre?', o: ['Kontroluje kód, hľadá chyby a premýšľa o smere návrhu', 'Píše kód na klávesnici', 'Komunikuje so zákazníkom mimo miestnosti', 'Iba testuje hotový kód'], c: 0 },
    { q: 'Prečo je XP podľa prednášky problematické pre CMMI?', o: ['Riadenie požiadaviek nie je formálne a sledovateľné', 'XP nemá testy', 'XP nemá iterácie', 'XP nepoužíva programovanie'], c: 0 }
  ],
  follow: { q: 'Je párové programovanie plytvanie, keď na jednej úlohe pracujú dvaja?', a: 'Krátkodobo stojí viac osobo-hodín, ale znižuje počet chýb (tie sú neskôr drahé), zlepšuje návrh a šíri znalosti – menšie riziko, keď niekto odíde. Celkovo sa často oplatí, najmä pri zložitom kóde.' },
  see: ['tdd', 'scrum', 'cmmi-agilny', 'dokumentacia-testov']
},
{
  id: 'tdd', n: 30, cat: 'agilne', src: 'Prednáška 2, 8b',
  q: 'TDD',
  widget: 'flow',
  wdata: { layout: 'cycle', center: 'TDD', steps: [['🔴 Red', 'Napíš malý test pre novú funkciu a spusti ho. <b>Musí zlyhať</b> – inak test nič neoveruje alebo funkcia už existuje.'], ['🟢 Green', 'Napíš <b>minimálny</b> kód, aby test prešiel. Nič navyše.'], ['🔵 Refactor', 'Vylepši štruktúru (duplicity, názvy, návrh). Všetky testy musia stále prechádzať – sú bezpečnostnou sieťou.']], loop: 'Cyklus trvá minúty a stále sa opakuje; testy sa hromadia a tvoria regresnú sadu.' },
  quiz: [
    { q: 'Aké je poradie krokov v TDD?', o: ['Red → Green → Refactor', 'Green → Red → Refactor', 'Code → Test → Deploy', 'Refactor → Red → Green'], c: 0 },
    { q: 'Prečo musí nový test najprv zlyhať?', o: ['Aby sme overili, že test naozaj testuje novú funkciu', 'Lebo to vyžaduje kompilátor', 'Aby bol kód pomalší', 'Nemusí, to je chyba'], c: 0 }
  ],
  follow: { q: 'Ako TDD súvisí s regresným testovaním?', a: 'Každý napísaný test zostáva v sade a spúšťa sa pri každej zmene – vzniká automatická <b>regresná sada</b>, ktorá hneď ukáže, ak zmena pokazila niečo, čo predtým fungovalo.' },
  see: ['xp', 'regresny-test', 'testovanie-modulov']
},
{
  id: 'fdd', n: 31, cat: 'agilne', src: 'Prednáška 2',
  q: 'FDD',
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['1. Celkový model', 'Doménoví experti a vývojári spolu vytvoria objektový model domény (triedy, vzťahy).', 'raz'], ['2. Zoznam funkcií', 'Rozklad na oblasti → aktivity → features („vypočítaj súčet predaja“). Každá max. ~2 týždne.', 'raz'], ['3. Plán podľa funkcií', 'Poradie funkcií, pridelenie chief programmerom, vlastníci tried.', 'raz'], ['4. Návrh podľa funkcie', 'Chief programmer s vlastníkmi tried navrhne funkciu (sekvenčné diagramy), inšpekcia návrhu.', 'iteratívne'], ['5. Budovanie podľa funkcie', 'Kód, inšpekcia kódu, unit testy, integrácia do buildu. Funkcia je hotová.', 'iteratívne']], loop: 'Kroky 4 a 5 sa opakujú pre každú funkciu (alebo malú skupinu funkcií).' },
  quiz: [
    { q: 'Čo je „feature“ v FDD?', o: ['Malá funkcia hodnotná pre klienta, dokončiteľná do ~2 týždňov', 'Celý modul systému', 'Chyba v kóde', 'Testovací prípad'], c: 0 },
    { q: 'Ktoré procesy FDD sa opakujú pre každú funkciu?', o: ['Návrh podľa funkcie a budovanie podľa funkcie', 'Celkový model a zoznam funkcií', 'Všetkých päť', 'Žiadny'], c: 0 },
    { q: 'Kto sú autori FDD?', o: ['Jeff De Luca a Peter Coad', 'Kent Beck a Ward Cunningham', 'Schwaber a Sutherland', 'Jacobson, Booch, Rumbaugh'], c: 0 }
  ],
  follow: { q: 'Čím sa FDD líši od XP?', a: 'FDD začína <b>celkovým modelom</b> a má individuálne <b>vlastníctvo tried</b> a chief programmerov; XP má kolektívne vlastníctvo kódu, párové programovanie a minimum úvodného návrhu. FDD lepšie škáluje na väčšie tímy.' },
  see: ['xp', 'scrum', 'cmmi-agilny']
},
{
  id: 'dad', n: 33, cat: 'agilne', src: 'Prednáška 5',
  q: 'DAD',
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Inception', 'Začiatok: preskúmaj počiatočný rozsah, identifikuj architektúru, vytvor tím, zosúlaď so stakeholdermi a podnikom. Krátke – nie ťažká vodopádová fáza.', 'ciele: rozsah, architektúra'], ['Construction', 'Iterácie: produkuj spotrebiteľné riešenie, rieš meniace sa potreby, koordinuj aktivity, zlepšuj kvalitu. Techniky z XP, Scrum, AM.', 'iterácie'], ['Transition', 'Nasadenie: priprav nasadenie, nasaď riešenie, over, že stakeholderi sú pripravení ho používať.', 'release'], ['Stále (ongoing)', 'Rozvíjaj členov tímu, využívaj a zlepšuj podnikovú infraštruktúru, rieš riziká, zlepšuj proces, buď v súlade s governance.', 'počas celého cyklu']], hint: 'Klikni na fázu. Príklad cieľa „Preskúmaj počiatočný rozsah“ má rozhodovacie body: úroveň detailu, typy pohľadov, stratégia modelovania, správa pracovných položiek, nefunkčné požiadavky – a pre každý viac možností.' },
  quiz: [
    { q: 'Aké tri fázy má životný cyklus DAD?', o: ['Inception, Construction, Transition', 'Plan, Sprint, Review', 'Requirements, Design, Code', 'Strategy, Design, Operation'], c: 0 },
    { q: 'Čo znamená, že DAD je „riadený cieľmi“?', o: ['Pre každý cieľ ponúka viac možností s výhodami a nevýhodami namiesto jedného predpisu', 'Má pevne predpísaný postup ako Scrum', 'Cieľom je len rýchlosť', 'Nepoužíva žiadne ciele'], c: 0 },
    { q: 'Prečo DAD hovorí o stakeholderoch namiesto zákazníka?', o: ['V podniku sú dôležití aj prevádzka, podpora, architekti, audítori', 'Lebo zákazník nie je dôležitý', 'Je to len iný preklad', 'Kvôli CMMI certifikácii'], c: 0 }
  ],
  follow: { q: 'Čo je „spotrebiteľné riešenie“ oproti „potenciálne dodateľnému softvéru“?', a: 'Stakeholder nechce len kód, ktorý by sa „dal“ nasadiť, ale riešenie, ktoré vie <b>pochopiť, prijať, podporovať a rozvíjať</b> – teda aj s dokumentáciou, hardvérom, upravenými procesmi a zaškolenými ľuďmi.' },
  see: ['scrum', 'povedomie-timu', 'up', 'cmmi-agilny']
},
{
  id: 'povedomie-timu', n: 34, cat: 'agilne', src: 'Prednáška 5, 10',
  q: 'Povedomie (agilného) tímu',
  widget: 'rings',
  wdata: { sel: '1', rings: [
    { t: 'Individuálne', s: '„Ako môžem byť najlepším ja?“', d: 'Osobný rozvoj, učenie sa nových zručností, kvalita vlastnej práce. V DAD sa cení „generalizujúci špecialista“ – expert v jednej oblasti, ktorý vie aj veľa ďalšieho.' },
    { t: 'Tímové', s: '„Ako môžem pomôcť tímu?“', d: 'Spolupráca, zdieľanie znalostí, pomoc kolegom, transparentnosť (napr. na koordinačnom stretnutí), spoločná zodpovednosť za výsledok.' },
    { t: 'Podnikové', s: '„Ako môžem pomôcť organizácii?“', d: 'DAD je „enterprise aware“: tím rešpektuje podnikovú architektúru, znovupoužíva komponenty, dodržiava štandardy a governance a myslí na prevádzku a podporu.' },
    { t: 'Komunitné', s: '„Ako môžem prispieť komunite?“', d: 'Prínos mimo firmy: open source, prednášky, články, mentorovanie, profesijné komunity.' }
  ] },
  quiz: [
    { q: 'Ktorá otázka patrí k podnikovému povedomiu?', o: ['Ako môžem pomôcť svojej organizácii?', 'Ako môžem byť najlepším ja?', 'Ako môžem pomôcť tímu?', 'Ako môžem prispieť komunite?'], c: 0 },
    { q: 'Ktorá vlastnosť z definície DAD súvisí s podnikovým povedomím?', o: ['Enterprise aware', 'Risk-value lifecycle', 'People-first', 'Learning-oriented'], c: 0 }
  ],
  follow: { q: 'Prečo je zlé, keď tím optimalizuje len sám seba?', a: 'Napríklad si vyberie vlastnú technológiu alebo databázu, lebo je preň rýchlejšia – ale podnik ju potom musí roky podporovať. Lokálne optimum tímu tak spôsobí vyššie náklady celej organizácie.' },
  see: ['dad', 'hodnotenie-timu', 'vyvojovy-tim']
}
);
