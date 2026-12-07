QUESTIONS.push(
{
  id: 'fpa-princip', n: 15, cat: 'odhad', src: 'Prednáška 1–2',
  q: 'FPA – základný princíp',
  lead: 'Analýza funkčných bodov (FPA, Albrecht, IBM) meria <b>funkčnú veľkosť softvéru z pohľadu používateľa</b> – čo systém robí (vstupy, výstupy, dopyty, súbory, rozhrania), nie koľko riadkov má. Dá sa použiť <b>skoro</b>, už z požiadaviek.',
  analogy: 'architekt počíta dom v metroch štvorcových, nie v počte tehál. Funkčné body sú „metre štvorcové“ softvéru.',
  outline: [
    '<b>Albrecht (IBM), 1979/1983</b> – vznikli, aby IBM vedela zdôvodniť cenu vývoja zákazníkom; cena silne korelovala s počtom FP.',
    'Meria <b>funkčnú veľkosť</b>, nie úsilie – FP a úsilie spolu korelujú, ale nie sú to isté.',
    'Cieľ: <b>odpútať sa od LOC</b> – nezávislé od jazyka a dajú sa spočítať skoro (zo špecifikácie).',
    'Prečo: funkcionalita sa inak nedá zmerať; analógia s m² v stavebníctve.',
    'Použitie pri plánovaní: rozsah projektu, vyjednávanie rozsahu, odhad zdrojov, alokácia testovania, riziká, fázovanie.',
    'Počas vývoja: sledovanie „functional creep“ a priorít; po projekte: benchmarking, plán podpory, nové verzie, ocenenie SW aktív.',
    'Alternatíva k „expertným“ ad hoc odhadom, ktoré často vedú k prekročeniu rozpočtu a termínu.'
  ],
  speech: [
    'Analýza funkčných bodov vznikla koncom 70. rokov v <b>IBM</b>, autorom je <b>Allan Albrecht</b>. Pôvodne mala pomôcť IBM zdôvodniť zákazníkom cenu vývoja softvéru – ukázalo sa, že cena silne koreluje s počtom funkčných bodov.',
    'Princíp je, že meriame <b>funkčnú veľkosť softvéru z pohľadu používateľa</b> – teda čo systém robí: aké má vstupy, výstupy, dopyty, interné súbory a rozhrania na iné systémy. Nemeriame riadky kódu. Prednáška zdôrazňuje dve veci: funkčné body <b>nie sú úsilie</b> – s úsilím korelujú, ale je to iná veličina – a FPA vznikla hlavne preto, aby sme sa <b>odpútali od LOC</b>, ktoré závisia od jazyka a poznáme ich až na konci.',
    'Analógia z prednášky: stavebný architekt má metre štvorcové, softvérový architekt nemá nič – funkčné body sú takou „plochou“ softvéru. Preto sa dajú použiť <b>v ktorejkoľvek fáze</b>: pri plánovaní na odhad rozsahu, zdrojov a rizík a na vyjednávanie so zákazníkom, počas vývoja na sledovanie rastu funkcionality, a po projekte na benchmarking a plánovanie podpory. Je to oveľa spoľahlivejšie než ad hoc „expertný“ odhad.'
  ],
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
  lead: 'Postup: <b>1.</b> spočítaj <b>UFP</b> (5 typov funkcií × zložitosť), <b>2.</b> uprav cez <b>VAF</b> (14 charakteristík) na <b>AFP</b>, <b>3.</b> preveď na <b>LOC</b> podľa jazyka, <b>4.</b> vyber typ projektu v COCOMO, <b>5.</b> vypočítaj úsilie a trvanie.',
  analogy: 'recept: najprv odvážiš suroviny (UFP), dochutíš podľa náročnosti hostí (VAF), prepočítaš na porcie podľa typu kuchyne (LOC/FP) a nakoniec zistíš, koľko kuchárov a hodín treba (COCOMO).',
  outline: [
    '<b>UFP</b>: vstupy (3/4/6), výstupy (4/5/7), dopyty (3/4/6), interné súbory (7/10/15), externé rozhrania (5/7/10) – podľa zložitosti jednoduché/priemerné/zložité.',
    '<b>VAF = 0,65 + ΣF/100</b>, 14 všeobecných charakteristík systému, každá 0–5 → VAF 0,65 až 1,35.',
    '<b>AFP = UFP × VAF</b>.',
    '<b>LOC = AFP × LOC/FP</b> podľa jazyka (Assembler 320, C 128, COBOL 105, Ada 70, OO 30, 4GL 20…).',
    'Typ projektu v COCOMO (organický, polo-oddelený, vnorený) → <b>E = a·KLOC<sup>b</sup>, D = c·E<sup>d</sup>, P = E/D</b>.',
    'Skúsenostné pravidlá: 1 FP ≈ 100 LOC, strany dokumentácie ≈ FP<sup>1,15</sup>, testy ≈ FP<sup>1,12</sup>, čas ≈ FP<sup>0,4</sup>, vývojári ≈ FP/150, údržba ≈ FP/500, review nájde ~30 % chýb.'
  ],
  speech: [
    'Postup má podľa prednášky päť krokov. <b>Prvý</b> – spočítame <b>neupravené funkčné body, UFP</b>. Zo špecifikácie vyberieme funkcie piatich typov: vstupy, výstupy, dopyty, interné súbory a externé rozhrania. Každú ohodnotíme ako jednoduchú, priemernú alebo zložitú a vynásobíme váhou z tabuľky – napríklad jednoduchý vstup má váhu 3, zložitý interný súbor 15 – a sčítame.',
    '<b>Druhý krok</b> – faktor úpravy <b>VAF</b>. Ohodnotíme 14 všeobecných charakteristík systému, ako dátová komunikácia, výkon, online aktualizácia či znovupoužiteľnosť, každú od 0 do 5. Potom <b>VAF = 0,65 + súčet / 100</b>, takže je medzi 0,65 a 1,35, a <b>upravené funkčné body AFP = UFP × VAF</b>.',
    '<b>Tretí krok</b> – zvolíme jazyk a z tabuľky prevedieme AFP na <b>riadky kódu</b>: v C je to 128 riadkov na bod, v Ade 70, v objektových jazykoch 30. <b>Štvrtý</b> – vyberieme typ projektu v tabuľke COCOMO. A <b>piaty</b> – vypočítame <b>úsilie, trvanie a počet ľudí</b>. Tak sme to robili aj na cvičení. Na rýchle overenie slúžia skúsenostné pravidlá, napríklad čas vývoja v mesiacoch je približne FP na 0,4 a počet vývojárov FP lomeno 150.'
  ],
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
  lead: '<b>COnstructive COst MOdel</b> (Barry Boehm, 1981) – algoritmický model odhadu nákladov z veľkosti (KLOC) cez regresné vzorce z historických projektov. Má tri úrovne – <b>Basic, Intermediate, Detailed</b> – a tri typy projektov – <b>organický, polo-oddelený, vnorený</b>.',
  analogy: 'ako kalkulačka ceny maľovania: základná cena podľa m² (Basic), prirážky za vysoké stropy a nábytok (Intermediate) a samostatné ceny pre každú miestnosť a fázu prác (Detailed).',
  outline: [
    '<b>Barry W. Boehm, 1981</b>; regresné vzorce s parametrami z historických dát; určený pre <b>vodopádový</b> vývoj.',
    'Vzorce: <b>E = a·KLOC<sup>b</sup></b> [osobo-mesiace], <b>D = c·E<sup>d</sup></b> [mesiace], <b>P = E/D</b> [ľudia].',
    'Typy: <b>organický</b> (malý skúsený tím, voľné požiadavky), <b>polo-oddelený</b> (stredný tím, zmiešané), <b>vnorený</b> (tesné obmedzenia HW/SW/prevádzky).',
    '<b>Basic</b> – rýchly hrubý odhad len z veľkosti; chýbajú atribúty projektu.',
    '<b>Intermediate</b> – + 15 nákladových faktorov (produkt, HW, personál, projekt) → EAF.',
    '<b>Detailed</b> – + vplyv faktorov v jednotlivých fázach.',
    'Exponent b &gt; 1 → diseconomy of scale; nástupca COCOMO II pre moderné procesy.'
  ],
  speech: [
    'COCOMO je skratka pre <b>Constructive Cost Model</b>. Je to algoritmický model odhadu nákladov, ktorý vyvinul <b>Barry Boehm v roku 1981</b>. Používa regresné vzorce, ktorých parametre sú odvodené z dát historických projektov. Pôvodná verzia COCOMO 81 predpokladá <b>vodopádový</b> vývoj; pre moderné procesy existuje COCOMO II.',
    'Vstupom je veľkosť v <b>tisícoch riadkov kódu</b>. Úsilie je <b>E = a krát KLOC na b</b> v osobo-mesiacoch, trvanie <b>D = c krát E na d</b> v mesiacoch a počet ľudí <b>P = E lomeno D</b>. Koeficienty závisia od typu projektu. <b>Organický</b> projekt robí malý tím s dobrými skúsenosťami a menej rigidnými požiadavkami. <b>Polo-oddelený</b> je stredný tím so zmiešanými skúsenosťami a požiadavkami. <b>Vnorený</b> projekt sa vyvíja v tesných obmedzeniach hardvéru, softvéru a prevádzky.',
    'COCOMO 81 má tri čoraz presnejšie úrovne. <b>Basic</b> je na rýchly hrubý odhad, ale nezohľadňuje rozdiely medzi projektmi. <b>Intermediate</b> pridáva <b>15 nákladových faktorov</b>, ktorých súčin je EAF. A <b>Detailed</b> navyše zohľadňuje vplyv týchto faktorov v <b>jednotlivých fázach</b>. Keďže exponent je väčší ako jedna, dvakrát väčší projekt stojí viac ako dvakrát toľko úsilia.'
  ],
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
  lead: 'Nástupca COCOMO 81 pre <b>moderné procesy</b> (iteratívne, znovupoužitie, COTS). Tri modely podľa fázy: <b>Application Composition, Early Design, Post-architecture</b>; päť <b>faktorov škály</b> (PREC, FLEX, RESL, TEAM, PMAT), ktoré menia exponent.',
  analogy: 'mapa s rôznym priblížením: na začiatku cesty máš len hrubú mapu krajiny (Application Composition), potom mapu regiónu (Early Design) a keď poznáš architektúru, máš plán mesta (Post-architecture).',
  outline: [
    'Boehm a kol., 1995–2000; reaguje na moderné SW procesy (COCOMO 81 bol pre vodopád).',
    '<b>Application Composition</b> – prototypovanie, GUI nástroje, objektové body.',
    '<b>Early Design</b> – keď poznáme požiadavky (FP), menej faktorov.',
    '<b>Post-architecture</b> – keď je známa architektúra, najpresnejší (17 násobiteľov úsilia).',
    '<b>Faktory škály</b>: PREC precedentnosť, FLEX flexibilita vývoja, RESL architektúra/riešenie rizík, TEAM súdržnosť tímu, PMAT zrelosť procesu.',
    'PM = A · Veľkosť<sup>E</sup> · ΠEM, kde <b>E = B + 0,01·ΣSF</b> → faktory menia exponent (úspory/neúspory z rozsahu).',
    'Použitie: investičné rozhodnutia, rozpočty a harmonogramy, kompromisy cena/čas/funkcie, riziká, vyvíjať vs. kúpiť vs. znovupoužiť, legacy, zlepšovanie procesu (CMM).'
  ],
  speech: [
    'COCOMO II je nástupca COCOMO 81, ktorý reaguje na <b>moderné softvérové procesy</b> – iteratívny vývoj, znovupoužitie, hotové komponenty. Namiesto Basic, Intermediate a Detailed má tri modely podľa toho, <b>v ktorej fáze projektu sme a čo už vieme</b>.',
    '<b>Application Composition</b> sa používa na začiatku pri prototypovaní a nástrojoch na skladanie aplikácií. <b>Early Design</b> použijeme, keď poznáme požiadavky, ale ešte nie architektúru – vstupom môžu byť funkčné body. <b>Post-architecture</b> je najpresnejší, keď už je architektúra známa.',
    'Novinkou je päť <b>faktorov škály</b>: <b>PREC</b> – precedentnosť, či sme už podobný projekt robili; <b>FLEX</b> – flexibilita vývoja; <b>RESL</b> – vyriešenie architektúry a rizík; <b>TEAM</b> – súdržnosť tímu; a <b>PMAT</b> – zrelosť procesu, napríklad podľa CMM. Tieto faktory nevstupujú ako násobitele, ale menia <b>exponent</b>, takže určujú, ako rýchlo rastie úsilie s veľkosťou.',
    'Prednáška uvádza použitia: investičné a finančné rozhodnutia, stanovenie rozpočtu a harmonogramu, vyjednávanie kompromisov medzi cenou, časom a funkcionalitou, riadenie rizík, rozhodnutie čo vyvinúť, znovupoužiť alebo kúpiť, či plánovanie zlepšenia procesu.'
  ],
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
  lead: 'Najjednoduchšia úroveň COCOMO 81: úsilie počíta <b>iba z veľkosti programu</b>: <b>E = a<sub>b</sub>·KLOC<sup>b<sub>b</sub></sup></b>, <b>D = c<sub>b</sub>·E<sup>d<sub>b</sub></sup></b>, <b>P = E/D</b>, s koeficientmi podľa typu projektu.',
  analogy: 'odhad ceny bytu len podľa počtu m² – rýchle a na prvý pohľad užitočné, ale nevieš nič o lokalite a stave.',
  outline: [
    'Úsilie (a cena) ako funkcia <b>veľkosti</b> – vhodné na rýchly, skorý odhad rádovo.',
    'Organický: <b>a=2,4 b=1,05</b>; polo-oddelený: <b>3,0 1,12</b>; vnorený: <b>3,6 1,20</b>.',
    'Trvanie: c = 2,5 pre všetky; d = <b>0,38 / 0,35 / 0,32</b>.',
    'E [osobo-mesiace], D [mesiace], P = E/D [priemerný počet ľudí].',
    'Príklad: organický 32 KLOC → E ≈ 91 PM, D ≈ 14 mesiacov, P ≈ 6,5 ľudí.',
    'Slabina: <b>chýbajú nákladové faktory</b> (tím, nástroje, spoľahlivosť…) → obmedzená presnosť.'
  ],
  speech: [
    'Basic COCOMO je prvá a najjednoduchšia úroveň COCOMO 81. Počíta úsilie a tým aj cenu vývoja <b>iba ako funkciu veľkosti programu</b> v tisícoch riadkov kódu. Hodí sa na <b>rýchly, skorý a hrubý odhad</b> rádovo.',
    'Vzorce sú: <b>úsilie E = a<sub>b</sub> krát KLOC na b<sub>b</sub></b> v osobo-mesiacoch, <b>trvanie D = c<sub>b</sub> krát E na d<sub>b</sub></b> v mesiacoch a <b>počet ľudí P = E lomeno D</b>. Koeficienty závisia od typu projektu: pre <b>organický</b> projekt je a 2,4 a b 1,05, pre <b>polo-oddelený</b> 3,0 a 1,12, pre <b>vnorený</b> 3,6 a 1,20. Pri trvaní je c vždy 2,5 a d je 0,38, 0,35 a 0,32.',
    'Napríklad organický projekt s 32 tisíc riadkami vyjde zhruba na 91 osobo-mesiacov, 14 mesiacov a priemerne šesť a pol človeka. Slabinou Basic COCOMO je, že <b>nezohľadňuje atribúty projektu</b> – skúsenosti tímu, nástroje, požadovanú spoľahlivosť – a preto je jeho presnosť obmedzená. To rieši Intermediate COCOMO.'
  ],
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
  lead: 'Basic COCOMO + <b>15 nákladových faktorov</b> (cost drivers) v 4 skupinách: produkt, hardvér, personál, projekt. Každý ohodnotíme na 6-stupňovej škále, súčin násobiteľov je <b>EAF</b>: <b>E = a<sub>i</sub>·KLOC<sup>b<sub>i</sub></sup>·EAF</b>.',
  analogy: 'cena maľovania podľa m², ale s prirážkami a zľavami – vysoké stropy +20 %, skúsený maliar −15 %, súrny termín +10 %.',
  outline: [
    '4 skupiny faktorov: <b>produkt</b> (spoľahlivosť, veľkosť DB, zložitosť), <b>hardvér</b> (čas behu, pamäť, nestálosť VM, turnaround).',
    '<b>Personál</b> (schopnosti analytikov a programátorov, skúsenosti s aplikáciou, VM, jazykom), <b>projekt</b> (moderné metódy, nástroje, harmonogram).',
    'Každý zo 15 atribútov: <b>veľmi nízke … extra vysoké</b> → násobiteľ (nominálne = 1,00).',
    '<b>EAF</b> = súčin všetkých násobiteľov; typicky <b>0,9 – 1,4</b>.',
    '<b>E = a<sub>i</sub>·KLOC<sup>b<sub>i</sub></sup>·EAF</b>; a<sub>i</sub>/b<sub>i</sub>: organický 3,2/1,05; polo-oddelený 3,0/1,12; vnorený 2,8/1,20. D a P ako v Basic.',
    'Príklad: slabí analytici ACAP 1,46 (+46 %), zložitosť extra vysoká 1,65; skúsení programátori PCAP 0,70.'
  ],
  speech: [
    'Intermediate COCOMO berie vzorec z Basic COCOMO a pridáva <b>nákladové faktory</b>, teda cost drivers. Je ich <b>pätnásť</b> v štyroch skupinách. <b>Atribúty produktu</b>: požadovaná spoľahlivosť, veľkosť databázy a zložitosť produktu. <b>Atribúty hardvéru</b>: obmedzenia času behu, pamäte, nestálosť virtuálneho stroja a požadovaný čas odozvy. <b>Atribúty personálu</b>: schopnosti analytikov a programátorov a skúsenosti s aplikáciou, virtuálnym strojom a jazykom. A <b>atribúty projektu</b>: použitie moderných metód, nástrojov a požadovaný harmonogram.',
    'Každý faktor ohodnotíme na škále od <b>veľmi nízkeho po extra vysoký</b> a z tabuľky dostaneme násobiteľ – nominálna hodnota je jedna. Napríklad slabí analytici majú násobiteľ 1,46, teda o 46 percent viac úsilia, veľmi schopní programátori 0,70. <b>Súčin všetkých násobiteľov je EAF</b>, effort adjustment factor, typicky medzi 0,9 a 1,4.',
    'Úsilie potom je <b>E = a<sub>i</sub> krát KLOC na b<sub>i</sub> krát EAF</b>, pričom koeficienty a<sub>i</sub> sú iné ako v Basic: 3,2 pre organický, 3,0 pre polo-oddelený a 2,8 pre vnorený projekt. Trvanie a počet ľudí počítame rovnako ako v Basic.'
  ],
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
  lead: 'Obsahuje všetko z Intermediate, ale <b>vplyv nákladových faktorov hodnotí zvlášť pre každú fázu</b> procesu: plán a požiadavky, návrh systému, detailný návrh, kódovanie a test modulov, integrácia a test.',
  analogy: 'stavebný rozpočet nie pre celý dom naraz, ale zvlášť pre základy, hrubú stavbu, strechu a interiér – lebo skúsený murár ušetrí na hrubej stavbe, ale nie na elektrike.',
  outline: [
    'Najpresnejšia úroveň COCOMO 81: <b>Intermediate + fázovo citlivé násobitele</b>.',
    '5 fáz: <b>1. plán a požiadavky, 2. návrh systému, 3. detailný návrh, 4. kódovanie a test modulov, 5. integrácia a test</b>.',
    'Ten istý faktor má v rôznych fázach rôzny vplyv (napr. schopnosti analytikov hlavne v požiadavkách a návrhu).',
    'Úsilie sa rozdelí do fáz (orientačne organický: návrh 16 %, detailný návrh 26 %, kód 42 %, integrácia 16 % + plán 6 %).',
    'Odhad aj po úrovniach <b>modul → podsystém → systém</b>.',
    '„Detailný harmonogram nikdy nie je statický“ – treba ho priebežne aktualizovať.'
  ],
  speech: [
    'Detailed COCOMO je tretia, najpresnejšia úroveň COCOMO 81. Obsahuje všetky charakteristiky Intermediate verzie – teda veľkosť, typ projektu a pätnásť nákladových faktorov – ale navyše <b>hodnotí vplyv každého faktora na jednotlivé kroky procesu</b>, ako analýza či návrh.',
    'Prednáška uvádza <b>päť fáz</b>: <b>plánovanie a požiadavky</b>, <b>návrh systému</b>, <b>detailný návrh</b>, <b>kódovanie a testovanie modulov</b> a <b>integráciu a testovanie</b>. Myšlienka je, že ten istý faktor nepôsobí všade rovnako – napríklad schopnosti analytikov výrazne ovplyvnia fázu požiadaviek a návrhu, ale menej kódovanie, a skúsenosti s jazykom zas hlavne kódovanie. Celkové úsilie sa tak rozdelí do fáz a každá má vlastné násobitele. Okrem toho sa systém odhaduje po úrovniach – modul, podsystém, systém.',
    'Prednáška tiež zdôrazňuje, že <b>detailný harmonogram nikdy nie je statický</b> – keď sa projekt hýbe, treba odhad aktualizovať. Výhodou je presnosť a lepšie plánovanie po fázach, nevýhodou veľká náročnosť na vstupy a historické dáta.'
  ],
  widget: 'cocomo', wdata: { mode: 'detailed' },
  quiz: [
    { q: 'Čím sa Detailed COCOMO líši od Intermediate?', o: ['Hodnotí vplyv nákladových faktorov v každej fáze zvlášť', 'Nepoužíva KLOC', 'Má len 5 faktorov', 'Je určený pre agilné projekty'], c: 0 },
    { q: 'Ktorá NIE JE fáza Detailed COCOMO?', o: ['Retrospektíva', 'Plán a požiadavky', 'Detailný návrh', 'Integrácia a test'], c: 0 }
  ],
  follow: { q: 'Na ktorú fázu pripadá najviac úsilia?', a: 'Typicky na <b>kódovanie a testovanie modulov</b> (okolo 40 %), potom detailný návrh. Ale chyby vzniknuté v požiadavkách a návrhu sú najdrahšie – preto sa oplatí investovať do review v skorých fázach (vidno to aj v AMEISE).' },
  see: ['intermediate-cocomo', 'cocomo-81', 'ameise']
}
);
