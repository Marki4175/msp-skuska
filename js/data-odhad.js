QUESTIONS.push(
{
  id: 'fpa-princip', n: 15, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'FPA – základný princíp',
  quiz: [
    { q: 'Čo merajú funkčné body?', o: ['Funkčnú veľkosť softvéru z pohľadu používateľa', 'Úsilie v osobo-mesiacoch', 'Počet riadkov kódu', 'Počet chýb'], c: 0 },
    { q: 'Kto a kde vyvinul FPA?', o: ['Albrecht v IBM', 'McCabe v NASA', 'Boehm v TRW', 'Royce v Lockheed'], c: 0 },
    { q: 'Prečo je FPA lepšia ako LOC pre skorý odhad?', o: ['Dá sa spočítať už zo špecifikácie a nezávisí od jazyka', 'Je vždy presnejšia na jeden riadok', 'Nepotrebuje požiadavky', 'Je povinná podľa ISO'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi funkčnými bodmi a úsilím?', a: 'FP sú <b>veľkosť</b> (koľko funkcionality), úsilie je <b>práca</b> (osobo-mesiace). Rovnaký počet FP môže stáť rôzne úsilie podľa jazyka, tímu a projektu. Preto ide cesta FP → LOC (podľa jazyka) → COCOMO (podľa typu projektu a faktorov) → úsilie.' },
  see: ['fpa-postup', 'loc', 'cocomo-81']
},
{
  id: 'fpa-postup', n: 16, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'FPA – ako na to?',
  widget: 'fpa',
  quiz: [
    { q: 'Ako sa počíta VAF?', o: ['0,65 + ΣF/100', 'UFP × 0,65', '2,4 × KLOC^1,05', 'e − n + 2p'], c: 0 },
    { q: 'Aký je rozsah VAF pri 14 charakteristikách po 0–5 bodov?', o: ['0,65 – 1,35', '0 – 1', '1 – 5', '0,9 – 1,4'], c: 0, e: '0,65 + 0/100 = 0,65 a 0,65 + 70/100 = 1,35.' },
    { q: 'Ktorý typ funkcie má najvyššie váhy?', o: ['Interné logické súbory (7/10/15)', 'Vstupy (3/4/6)', 'Dopyty (3/4/6)', 'Výstupy (4/5/7)'], c: 0 }
  ],
  follow: { q: 'Systém má UFP = 100 a súčet charakteristík 35. Koľko je AFP a koľko LOC v C?', a: 'VAF = 0,65 + 35/100 = <b>1,00</b> → AFP = 100. LOC = 100 × 128 = <b>12 800</b> riadkov, teda 12,8 KLOC – to je vstup do COCOMO.' },
  see: ['fpa-princip', 'basic-cocomo', 'loc']
},
{
  id: 'cocomo-81', n: 17, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'COCOMO 81',
  widget: 'cocomo', wdata: { mode: 'basic' },
  quiz: [
    { q: 'Aké sú tri úrovne (modely) COCOMO 81?', o: ['Basic, Intermediate, Detailed', 'Application Composition, Early Design, Post-architecture', 'Organic, Semidetached, Embedded', 'Initial, Managed, Defined'], c: 0, e: 'Organic/Semidetached/Embedded sú typy (módy) projektov, nie úrovne modelu.' },
    { q: 'Ktorý typ projektu má tesné obmedzenia HW, SW a prevádzky?', o: ['Vnorený (embedded)', 'Organický', 'Polo-oddelený', 'Agilný'], c: 0 },
    { q: 'Pre aký proces bol COCOMO 81 navrhnutý?', o: ['Vodopádový', 'Scrum', 'Kanban', 'XP'], c: 0 }
  ],
  follow: { q: 'Prečo je v COCOMO exponent b väčší ako 1?', a: 'Vyjadruje <b>diseconomy of scale</b> – s veľkosťou rastie réžia komunikácie, integrácie a koordinácie, takže úsilie rastie rýchlejšie ako lineárne. Pri vnorených projektoch najrýchlejšie (b = 1,20).' },
  see: ['basic-cocomo', 'intermediate-cocomo', 'detailed-cocomo', 'cocomo-ii', 'fpa-postup']
},
{
  id: 'cocomo-ii', n: 18, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'COCOMO II',
  widget: 'cocomo2',
  quiz: [
    { q: 'Ktoré sú tri modely COCOMO II?', o: ['Application Composition, Early Design, Post-architecture', 'Basic, Intermediate, Detailed', 'Organic, Semidetached, Embedded', 'Inception, Elaboration, Construction'], c: 0 },
    { q: 'Čo ovplyvňujú faktory škály (PREC, FLEX, RESL, TEAM, PMAT)?', o: ['Exponent vo vzorci úsilia', 'Iba počet riadkov kódu', 'Iba trvanie testovania', 'Počet funkčných bodov'], c: 0 },
    { q: 'Čo znamená PMAT?', o: ['Zrelosť procesu (Process Maturity)', 'Počet matíc', 'Product Maintenance', 'Project Manager Time'], c: 0 }
  ],
  follow: { q: 'Prečo COCOMO II nahradil Basic/Intermediate/Detailed modelmi podľa fáz?', a: 'Lebo v modernom vývoji vieme o projekte postupne viac. Na začiatku nemáme LOC ani architektúru, preto hrubý model; neskôr spresníme. Odhad sa má <b>opakovať počas projektu</b> – to hovorí aj prednáška o odhadovaní.' },
  see: ['cocomo-81', 'cmmi-urovne', 'fpa-princip']
},
{
  id: 'basic-cocomo', n: 68, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'Basic COCOMO',
  widget: 'cocomo', wdata: { mode: 'basic' },
  quiz: [
    { q: 'Aké sú koeficienty a, b pre organický projekt v Basic COCOMO?', o: ['2,4 a 1,05', '3,6 a 1,20', '3,2 a 1,05', '2,94 a 0,91'], c: 0, e: '3,2 a 1,05 sú koeficienty Intermediate COCOMO.' },
    { q: 'Ako sa počíta priemerný počet ľudí?', o: ['P = E / D', 'P = D / E', 'P = E × D', 'P = KLOC / 10'], c: 0 },
    { q: 'Čo chýba Basic COCOMO?', o: ['Nákladové faktory (atribúty projektu)', 'Vzorec pre úsilie', 'Typy projektov', 'Vstup veľkosti'], c: 0 }
  ],
  follow: { q: 'Prečo nemôžeš na projekt s E = 100 PM a D = 10 mesiacov dať 100 ľudí na 1 mesiac?', a: 'Lebo úsilie a čas nie sú zameniteľné – <b>Brooksov zákon</b>: pridanie ľudí zvyšuje réžiu komunikácie a zaúčania. COCOMO dáva aj odporúčané trvanie D; jeho výrazné skrátenie zvyšuje úsilie (faktor SCED v Intermediate).' },
  see: ['cocomo-81', 'intermediate-cocomo', 'fpa-postup']
},
{
  id: 'intermediate-cocomo', n: 69, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'Intermediate COCOMO',
  widget: 'cocomo', wdata: { mode: 'inter' },
  quiz: [
    { q: 'Koľko nákladových faktorov má Intermediate COCOMO?', o: ['15', '5', '14', '17'], c: 0, e: '14 je počet charakteristík pri VAF vo FPA, 5 sú faktory škály v COCOMO II.' },
    { q: 'Ako sa získa EAF?', o: ['Súčin násobiteľov všetkých 15 faktorov', 'Súčet faktorov / 100 + 0,65', 'Priemer faktorov', 'KLOC × 15'], c: 0 },
    { q: 'Do ktorej skupiny patrí „schopnosti analytikov (ACAP)“?', o: ['Personál', 'Produkt', 'Hardvér', 'Projekt'], c: 0 }
  ],
  follow: { q: 'Prečo má faktor „požadovaný harmonogram“ (SCED) hodnotu &gt; 1 aj pri predĺžení aj pri skrátení?', a: 'Nominálny harmonogram je optimálny. <b>Skrátenie</b> (1,23) vyžaduje viac ľudí a paralelizmu → réžia. <b>Predĺženie</b> (1,10) tiež stojí viac – ľudia sú dlhšie na projekte, rastú réžijné náklady a stráca sa tempo.' },
  see: ['basic-cocomo', 'detailed-cocomo', 'cocomo-81']
},
{
  id: 'detailed-cocomo', n: 70, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'Detailed COCOMO',
  widget: 'cocomo', wdata: { mode: 'detailed' },
  quiz: [
    { q: 'Čím sa Detailed COCOMO líši od Intermediate?', o: ['Hodnotí vplyv nákladových faktorov v každej fáze zvlášť', 'Nepoužíva KLOC', 'Má len 5 faktorov', 'Je určený pre agilné projekty'], c: 0 },
    { q: 'Ktorá NIE JE fáza Detailed COCOMO?', o: ['Retrospektíva', 'Plán a požiadavky', 'Detailný návrh', 'Integrácia a test'], c: 0 }
  ],
  follow: { q: 'Na ktorú fázu pripadá najviac úsilia?', a: 'Typicky na <b>kódovanie a testovanie modulov</b> (okolo 40 %), potom detailný návrh. Ale chyby vzniknuté v požiadavkách a návrhu sú najdrahšie – preto sa oplatí investovať do review v skorých fázach (vidno to aj v AMEISE).' },
  see: ['intermediate-cocomo', 'cocomo-81', 'ameise']
}
);
