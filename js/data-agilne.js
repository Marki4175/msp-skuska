QUESTIONS.push(
{
  id: 'scrum', n: 26, cat: 'agilne', src: 'Prednáška 2, 5',
  q: 'Scrum',
  lead: 'Agilný rámec na riadenie vývoja v krátkych iteráciách – <b>šprintoch</b> (1–4 týždne). Tri roly (<b>Product Owner, Scrum Master, vývojový tím</b>), artefakty (<b>product backlog, sprint backlog, inkrement</b>) a udalosti (<b>plánovanie, daily scrum, review, retrospektíva</b>).',
  analogy: 'ragbyový tím (odtiaľ „scrum“): celý tím ide spolu po ihrisku, po každej akcii sa krátko zomkne, dohodne a ide ďalej.',
  outline: [
    'Pôvod: Takeuchi & Nonaka (1986, ragbyová metafora), Schwaber & Sutherland (1995).',
    'Roly: <b>Product Owner</b> (priority, backlog, hodnota), <b>Scrum Master</b> (proces, odstraňuje prekážky), <b>vývojový tím</b> (samoorganizovaný, 3–9 ľudí).',
    'Artefakty: <b>product backlog</b> (priorizovaný zoznam), <b>sprint backlog</b>, <b>inkrement</b> (potenciálne dodateľný).',
    'Udalosti: <b>sprint planning → daily scrum (15 min) → sprint review (demo) → retrospektíva</b>.',
    'Empirizmus: transparentnosť, inšpekcia, adaptácia; Agilný manifest – ľudia a interakcie pred procesmi a nástrojmi.',
    'Kritika (DAD): Scrum pokrýva len <b>konštrukciu</b>; chýba začiatok a nasadenie → hrozí <b>Water-Scrum-Fall</b>; zvláštna terminológia („sprint“, „Scrum Master“).',
    'S CMMI zlučiteľný (prednáška 10).'
  ],
  speech: [
    'Scrum je najrozšírenejší agilný rámec. Pojem pochádza z ragby a z článku <b>Takeuchiho a Nonaku z roku 1986</b>; ako metódu pre softvér ho v roku <b>1995 predstavili Schwaber a Sutherland</b>. Vychádza z hodnôt Agilného manifestu – napríklad že ľudia a ich spolupráca sú dôležitejší ako procesy a nástroje.',
    'Scrum má <b>tri roly</b>. <b>Product Owner</b> zodpovedá za hodnotu produktu a priority v product backlogu. <b>Scrum Master</b> dbá na dodržiavanie procesu a odstraňuje prekážky. <b>Vývojový tím</b> je malý a samoorganizovaný. Práca prebieha v <b>šprintoch</b> dlhých jeden až štyri týždne. Šprint začína <b>plánovaním</b>, kde tím vyberie položky z <b>product backlogu</b> do <b>sprint backlogu</b>. Každý deň je 15-minútový <b>daily scrum</b>. Na konci je <b>sprint review</b>, kde sa ukáže hotový <b>inkrement</b> stakeholderom, a <b>retrospektíva</b>, kde tím zlepšuje svoj proces.',
    'Prednáška o DAD však upozorňuje, že Scrum pokrýva hlavne <b>konštrukciu</b> – chýba mu začiatok projektu a nasadenie, a firmy potom končia pri <b>Water-Scrum-Fall</b>: ťažký vodopádový začiatok, Scrum v strede a ťažké vodopádové nasadenie. Kritizuje aj terminológiu – celý projekt predsa „nešprintujeme“.'
  ],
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
  lead: '<b>Extreme Programming</b> (Kent Beck, 1999) dovádza dobré praktiky „do extrému“: ak je review dobré, rob ho stále → <b>párové programovanie</b>; ak sú testy dobré, píš ich stále → <b>TDD</b>; plus malé releasy, CI, refaktoring, zákazník na mieste.',
  analogy: 'rallye – pilot riadi (driver) a navigátor číta trasu a upozorňuje na zákruty. Pravidelne sa vymieňajú.',
  outline: [
    '<b>Kent Beck, 1999</b>; hodnoty: komunikácia, jednoduchosť, spätná väzba, odvaha, rešpekt.',
    'Praktiky: <b>párové programovanie, TDD, kontinuálna integrácia, malé releasy, refaktoring, jednoduchý návrh</b>, plánovacia hra, kolektívne vlastníctvo kódu, štandardy kódu, udržateľné tempo (40 h), <b>zákazník na mieste</b>.',
    '<b>Párové programovanie</b>: dvaja pri jednom počítači – <b>driver</b> píše, <b>navigator</b> priebežne kontroluje a premýšľa o smere; role sa striedajú.',
    'Výhody páru: kontinuálne review → menej chýb, zdieľanie znalostí, lepší návrh, nižšie riziko „jediného experta“.',
    'Nevýhody: viac osobo-hodín na úlohu, nie každému vyhovuje, osobnostné konflikty.',
    'Prednáška 10: <b>XP je nezlučiteľné s CMMI</b> v oblasti riadenia požiadaviek (ústne, user stories, bez formálnej sledovateľnosti).'
  ],
  speech: [
    'Extreme Programming, skrátene XP, predstavil <b>Kent Beck v roku 1999</b>. Myšlienka názvu je, že dobré praktiky dovedieme <b>do extrému</b>: ak je code review užitočné, robme ho neustále – to je párové programovanie. Ak sú testy užitočné, píšme ich stále a dopredu – to je TDD. Ak je integrácia dôležitá, integrujme viackrát denne.',
    'XP stojí na hodnotách komunikácia, jednoduchosť, spätná väzba, odvaha a rešpekt, a má súbor praktík: <b>malé časté releasy, plánovaciu hru, jednoduchý návrh, refaktoring, kontinuálnu integráciu, kolektívne vlastníctvo kódu</b>, udržateľné tempo a <b>zákazníka na mieste</b>, ktorý priebežne odpovedá na otázky.',
    '<b>Párové programovanie</b> znamená, že dvaja programátori pracujú pri jednom počítači. Jeden je <b>driver</b> – píše kód –, druhý je <b>navigator</b> – sleduje, kontroluje chyby a premýšľa o návrhu a smerovaní. Pravidelne si roly vymieňajú. Výhodou je neustále review, menej chýb, zdieľanie znalostí v tíme a lepší návrh. Nevýhodou je, že spotrebuje viac osobo-hodín a nie každému vyhovuje. Z pohľadu CMMI prednáška uvádza, že <b>XP je nezlučiteľné v riadení požiadaviek</b>, lebo požiadavky sú prevažne ústne a v user stories bez formálnej sledovateľnosti.'
  ],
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
  lead: '<b>Test-Driven Development</b>: najprv napíšeš <b>test, ktorý zlyhá</b> (červená), potom <b>minimálny kód, aby prešiel</b> (zelená), a nakoniec <b>refaktoruješ</b>. Krátky cyklus red → green → refactor sa stále opakuje.',
  analogy: 'najprv si napíšeš otázky na písomku a odpovede k nim, a až potom sa učíš – presne vieš, čo musíš vedieť, a hneď si overíš, či to vieš.',
  outline: [
    'Kent Beck (súčasť XP), cca 2002; „test-first“.',
    '<b>Red</b> – napíš malý test pre novú funkciu, spusti ho, musí zlyhať.',
    '<b>Green</b> – napíš najjednoduchší kód, ktorý test splní.',
    '<b>Refactor</b> – vylepši štruktúru kódu, testy musia stále prechádzať.',
    'Výhody: vysoké pokrytie testami, <b>bezpečnostná sieť pre regresné testy</b>, jednoduchší návrh, testy ako živá dokumentácia.',
    'Nevýhody: spomalí začiatok, ťažké pre UI/legacy kód, testy treba udržiavať.',
    'Prednáška 8b: dokumentácia testov je dôležitá aj v agile (TDD, XP).'
  ],
  speech: [
    'Test-Driven Development, teda vývoj riadený testami, popularizoval <b>Kent Beck</b> ako súčasť XP. Princíp je obrátiť klasické poradie: <b>najprv napíšeme test, až potom kód</b>.',
    'Prebieha to v krátkom cykle s tromi krokmi. <b>Červená</b>: napíšeme malý test pre novú funkcionalitu a spustíme ho – musí <b>zlyhať</b>, lebo kód ešte neexistuje; tým overíme, že test naozaj niečo testuje. <b>Zelená</b>: napíšeme <b>najjednoduchší kód</b>, ktorý test splní. <b>Refaktor</b>: upravíme štruktúru kódu – odstránime duplicity, zlepšíme názvy – a testy musia stále prechádzať. Potom ďalší test a ďalšie kolo, často len niekoľko minút.',
    '<b>Výhody</b>: vzniká vysoké pokrytie testami, ktoré slúži ako <b>bezpečnostná sieť pre regresné testovanie</b> pri každej zmene; kód má jednoduchší, testovateľný návrh; a testy sú zároveň živou dokumentáciou, čo prednáška o testovaní zdôrazňuje – dokumentácia testov je dôležitá aj v agilných prístupoch. <b>Nevýhody</b>: spomalí začiatok, ťažšie sa aplikuje na používateľské rozhranie a starý kód, a testy treba udržiavať.'
  ],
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
  lead: '<b>Feature-Driven Development</b> (Jeff De Luca, Peter Coad, 1997–99): vývoj riadený <b>malými funkciami (features)</b> hodnotnými pre klienta. Päť procesov: <b>celkový model → zoznam funkcií → plán podľa funkcií → návrh podľa funkcie → budovanie podľa funkcie</b>.',
  analogy: 'stavba po izbách podľa nákresu celého domu – najprv celkový plán, potom zoznam izieb, a každú izbu dokončíš za pár dní a odovzdáš.',
  outline: [
    '<b>Jeff De Luca, Peter Coad</b>, projekt v Singapure 1997; publikované 1999.',
    'Feature = malá funkcia hodnotná pre klienta, max. ~2 týždne; šablóna „<b>&lt;akcia&gt; &lt;výsledok&gt; &lt;pre/z&gt; &lt;objekt&gt;</b>“, napr. „vypočítaj súčet predaja“.',
    'Procesy 1–3 raz na začiatku: <b>vytvor celkový model</b> (doménový objektový model), <b>zostav zoznam funkcií</b>, <b>naplánuj podľa funkcií</b>.',
    'Procesy 4–5 iteratívne: <b>navrhni podľa funkcie</b>, <b>postav podľa funkcie</b> (kód, inšpekcie, unit testy, integrácia).',
    'Roly: hlavný architekt, <b>chief programmer</b>, <b>vlastníci tried</b> (class owners), tímy pre funkcie.',
    'Dobre škáluje na väčšie tímy; postup sa meria percentom dokončených míľnikov funkcií; prednáška 10: zlučiteľné s CMMI.'
  ],
  speech: [
    'FDD, <b>Feature-Driven Development</b>, vytvorili <b>Jeff De Luca a Peter Coad</b> koncom 90. rokov pri veľkom bankovom projekte v Singapure. Je to agilná metóda, ktorej centrom sú <b>features</b> – malé funkcie, ktoré majú hodnotu pre klienta a dajú sa dokončiť najviac za približne dva týždne. Zapisujú sa šablónou akcia–výsledok–objekt, napríklad „vypočítaj celkovú sumu objednávky“.',
    'FDD má <b>päť procesov</b>. Prvé tri sa robia raz na začiatku: <b>vytvorenie celkového modelu</b> domény, <b>zostavenie zoznamu funkcií</b> a <b>plánovanie podľa funkcií</b>, kde sa funkcie pridelia vedúcim programátorom. Zvyšné dva sa opakujú pre každú funkciu: <b>návrh podľa funkcie</b> a <b>budovanie podľa funkcie</b> – kódovanie, inšpekcie kódu, unit testy a integrácia.',
    'Typické roly sú hlavný architekt, <b>chief programmer</b>, ktorý vedie tím pre funkciu, a <b>vlastníci tried</b>, ktorí zodpovedajú za konkrétne triedy. Oproti XP je FDD viac modelovo orientované, <b>lepšie škáluje na väčšie tímy</b> a umožňuje presné meranie postupu podľa dokončených funkcií – prednáška ho uvádza ako zlučiteľné s CMMI.'
  ],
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
  lead: '<b>Disciplined Agile Delivery</b>: „<b>people-first, učiaci sa, hybridný</b> agilný prístup k dodávke IT riešení. Má životný cyklus <b>riziko–hodnota</b>, je <b>riadený cieľmi</b>, <b>uvedomuje si podnik</b> a je <b>škálovateľný</b>.“ Rozširuje Scrum na celý životný cyklus.',
  analogy: 'Scrum je dobrý motor, ale DAD je celé auto – pridá štartér (začiatok projektu), prevodovku a brzdy (riadenie) a cestu až do cieľa (nasadenie).',
  outline: [
    'Pôvodne IBM (Scott Ambler, Mark Lines), ale voľne dostupný, bez IBM nástrojov.',
    '<b>Hybrid</b>: Scrum + Agile Modeling, XP, UP, Kanban, Lean, Outside-In Development…',
    'Celý životný cyklus: <b>Inception → Construction → Transition</b> (nielen konštrukcia ako Scrum); podporuje viac cyklov (agilný, lean, continuous delivery).',
    '<b>Spotrebiteľné riešenia</b>, nie len „potenciálne dodateľný softvér“ – aj dokumentácia, HW, zmena procesov a organizácie.',
    '<b>Stakeholderi</b> namiesto „zákazníka“ (prevádzka, podpora, architekti, audítori).',
    'Bežná terminológia: iterácia (nie šprint), team lead (nie Scrum Master), koordinačné stretnutie, demo; proti <b>Water-Scrum-Fall</b>.',
    '<b>Riadený cieľmi</b> (napr. „Preskúmaj počiatočný rozsah“ s rozhodovacími bodmi a možnosťami) + explicitný governance.',
    'Zhrnutie 5 bodov: spotrebiteľné riešenia, celý cyklus, mimo „značiek“, governance, ciele → škálovanie.'
  ],
  speech: [
    'Disciplined Agile Delivery, skrátene DAD, vznikol v IBM, ale je voľne dostupný a nevyžaduje IBM nástroje. Definícia hovorí, že je to <b>hybridný agilný prístup zameraný na ľudí a učenie sa</b>, ktorý má <b>životný cyklus riadený rizikom a hodnotou</b>, je <b>riadený cieľmi</b>, <b>uvedomuje si podnikové prostredie</b> a je <b>škálovateľný</b>.',
    'Prečo vznikol? Mnohé firmy začínajú agile Scrumom, ale Scrum pokrýva len <b>konštrukciu</b>. DAD je <b>hybrid</b> – rozširuje Scrum o osvedčené stratégie z XP, Agile Modeling, Unified Process, Kanbanu a Lean. Pokrýva <b>celý životný cyklus</b> od začiatku – Inception – cez Construction až po nasadenie – Transition – a nepredpisuje jeden cyklus, lebo jeden prístup nesedí všetkým.',
    'DAD sa zameriava na <b>spotrebiteľné riešenia</b>, nielen „potenciálne dodateľný softvér“ – teda aj dokumentáciu, hardvér a zmeny biznis procesov. Namiesto zákazníka hovorí o <b>stakeholderoch</b> – aj prevádzka, podpora či audítori. Používa <b>bežnú terminológiu</b> – iterácia namiesto šprintu, team lead namiesto Scrum Mastera –, čím bojuje proti <b>Water-Scrum-Fall</b>. A je <b>riadený cieľmi</b>: namiesto predpisu dáva pre každý cieľ, napríklad preskúmanie počiatočného rozsahu, viac možností s ich výhodami a nevýhodami, a pridáva explicitný governance.'
  ],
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
  lead: 'DAD opisuje 4 vnorené úrovne povedomia: <b>individuálne</b> („Ako môžem byť najlepším ja?“), <b>tímové</b> („Ako môžem pomôcť tímu?“), <b>podnikové</b> („Ako môžem pomôcť organizácii?“) a <b>komunitné</b> („Ako môžem prispieť komunite?“).',
  analogy: 'hráč futbalu: najprv trénuje sám, potom hrá pre tím, ďalej myslí na celý klub a nakoniec aj na mládež a fanúšikov v meste.',
  outline: [
    'Obrázok z prednášky DAD: vnorené elipsy od jednotlivca po komunitu.',
    '<b>Individuálne</b> – „Ako môžem byť najlepším ja?“: osobný rozvoj, zručnosti (generalizujúci špecialista).',
    '<b>Tímové</b> – „Ako môžem pomôcť tímu?“: spolupráca, zdieľanie znalostí, pomoc kolegom, spoločná zodpovednosť.',
    '<b>Podnikové</b> – „Ako môžem pomôcť organizácii?“: architektúra, znovupoužitie, štandardy, governance (DAD je „enterprise aware“).',
    '<b>Komunitné</b> – „Ako môžem prispieť komunite?“: open source, prednášky, mentorovanie.',
    'Agilný tím nemá optimalizovať len seba – lokálne optimum môže škodiť podniku.',
    'Prednáška 10: <b>povedomie o tíme</b> je jedno z kritérií hodnotenia tímu (radarový graf).'
  ],
  speech: [
    'Povedomie tímu je pojem z Disciplined Agile Delivery. Na obrázku z prednášky sú <b>štyri vnorené úrovne</b>, každá s jednou otázkou, ktorú si má člen tímu klásť.',
    'Najvnútornejšia je <b>individuálne povedomie</b>: „Ako môžem byť najlepším ja?“ – teda osobný rozvoj, zlepšovanie zručností. Druhá je <b>tímové povedomie</b>: „Ako môžem pomôcť tímu?“ – spolupráca, zdieľanie znalostí, pomoc kolegovi, keď sa zasekne, spoločná zodpovednosť za výsledok. Tretia je <b>podnikové povedomie</b>: „Ako môžem pomôcť svojej organizácii?“ – tím nerobí riešenie izolovane, ale rešpektuje podnikovú architektúru, znovupoužíva existujúce veci a dodržiava štandardy. To je presne vlastnosť <b>„enterprise aware“</b> z definície DAD. Najvonkajšia je <b>komunitné povedomie</b>: „Ako môžem niečo vrátiť komunite?“ – napríklad open source, prednášky alebo mentorovanie.',
    'Pointa je, že agilný tím nemá optimalizovať len sám seba, lebo lokálne optimum môže škodiť celku. A v 10. prednáške je <b>povedomie o tíme</b> jedno z kritérií, podľa ktorých hodnotíme tím a jednotlivcov, napríklad v radarovom grafe.'
  ],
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
