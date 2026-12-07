QUESTIONS.push(
{
  id: 'code-and-fix', n: 19, cat: 'modely', src: 'Prednáška 2',
  q: 'Code-and-fix model',
  lead: '„Cowboy coding“: <b>napíš kód → oprav ho → opakuj</b>, bez plánu, špecifikácie a návrhu. Najstarší „model“ (cca 1955), použiteľný len pre malé jednorazové programy.',
  analogy: 'staviaš kôlňu bez nákresu – priklincuješ dosku, pozrieš, či drží, a keď nie, pribiješ ďalšiu. Na kôlňu to stačí, na dom nie.',
  outline: [
    'Najstarší prístup (časová os prednášky: ~1955); prezývka <b>cowboy coding</b>.',
    'Cyklus: <b>napíš kód → otestuj/použi → oprav</b> → opakuj, až kým to „funguje“.',
    'Žiadna fáza požiadaviek, návrhu, plánovania ani riadeného testovania.',
    'Výhody: žiadna réžia, rýchly začiatok, vhodné pre malé jednorazové skripty, prototypy, jedného programátora.',
    'Nevýhody: štruktúra sa každou opravou zhoršuje, údržba je čoraz drahšia, chýba dokumentácia, výsledok nemusí zodpovedať potrebám zákazníka.',
    'Nedá sa riadiť ani merať (nič na odhad, žiadne míľniky) → odpoveď boli plánované modely (stagewise 1956, vodopád 1970).'
  ],
  speech: [
    'Code-and-fix, prezývaný aj <b>cowboy coding</b>, je najstarší a najjednoduchší spôsob vývoja – na časovej osi z prednášky okolo roku 1955. Vlastne to ani nie je poriadny model: programátor <b>napíše kód, vyskúša ho, opraví chyby a opakuje</b>, až kým program nerobí, čo má.',
    'Chýba tu fáza požiadaviek, návrhu, plánovania aj riadeného testovania. <b>Výhodou</b> je, že nemá žiadnu réžiu, začne sa hneď a pre malý jednorazový program jedného človeka to môže stačiť.',
    '<b>Nevýhody</b> sú však zásadné. Každou opravou sa <b>štruktúra kódu zhoršuje</b>, takže ďalšie zmeny sú čoraz drahšie a údržba je nočná mora. Neexistuje dokumentácia ani špecifikácia, takže výsledok často <b>nezodpovedá tomu, čo zákazník potreboval</b>. A z pohľadu nášho predmetu: <b>nedá sa riadiť ani merať</b> – nie sú míľniky, nie je z čoho odhadovať, nevieme, kde sme. Práve to viedlo k vzniku plánovaných modelov – najprv stagewise a potom vodopádového modelu.'
  ],
  widget: 'flow',
  wdata: { layout: 'cycle', center: 'cowboy coding', steps: [['Napíš kód', 'Bez špecifikácie a návrhu – rovno programuješ podľa toho, čo si myslíš, že treba.'], ['Spusti / použi', 'Vyskúšaš to sám alebo to dáš používateľovi.'], ['Oprav', 'Opravíš, čo nefunguje alebo čo sa nepáči. Každá oprava zhoršuje štruktúru kódu.']], loop: 'Opakuje sa, kým „to funguje“. Žiadne míľniky → nedá sa merať ani plánovať.' },
  quiz: [
    { q: 'Ktorá vlastnosť je typická pre code-and-fix?', o: ['Žiadna fáza požiadaviek ani návrhu', 'Formálna verifikácia kódu', 'Riadenie rizík v každom kole', 'Časové boxy a MoSCoW'], c: 0 },
    { q: 'Kedy môže byť code-and-fix akceptovateľný?', o: ['Malý jednorazový program jedného programátora', 'Riadiaci systém lietadla', 'Veľký bankový systém', 'Projekt so 100 vývojármi'], c: 0 }
  ],
  follow: { q: 'Prečo sa pri code-and-fix zhoršuje udržiavateľnosť?', a: 'Opravy sa robia lokálne bez návrhu → pribúdajú výnimky a duplicity, rastie cyklomatická zložitosť aj väzby medzi modulmi (fan-out). Bez dokumentácie nikto nevie, prečo je kód taký, aký je.' },
  see: ['vodopad', 'prototypovanie']
},
{
  id: 'vodopad', n: 20, cat: 'modely', src: 'Prednáška 2',
  q: 'Vodopádový model',
  lead: 'Sekvenčný model (Royce, 1970): <b>požiadavky → návrh → implementácia → testovanie → prevádzka/údržba</b>. Každá fáza končí dokumentom a ďalšia začne až po dokončení predchádzajúcej.',
  analogy: 'stavba domu: najprv projekt, potom základy, múry, strecha. Keď je strecha hotová, presunúť kúpeľňu je veľmi drahé.',
  outline: [
    '<b>Winston Royce, 1970</b> (vychádza zo stagewise, Benington 1956); časová os prednášky.',
    'Fázy: <b>systémové a SW požiadavky → analýza → návrh → kódovanie → testovanie → prevádzka</b>.',
    'Sekvenčne; výstupom fázy je <b>dokument</b>, ktorý je vstupom ďalšej (míľniky, kontrolné body).',
    'Výhody: jednoduchý, ľahko riaditeľný a merateľný, jasné míľniky, dokumentácia; vhodný pri <b>stabilných požiadavkách</b>, regulovaných doménach.',
    'Nevýhody: zákazník vidí produkt až na konci, testovanie neskoro, <b>zmeny a chyby z požiadaviek sú drahé</b>, nereálny predpoklad úplných požiadaviek na začiatku.',
    'COCOMO 81 predpokladá vodopád; vylepšenie: Royceho vylepšený vodopád, V-model.'
  ],
  speech: [
    'Vodopádový model opísal <b>Winston Royce v roku 1970</b>, nadväzoval na skorší stagewise model. Vývoj prebieha <b>v sekvencii fáz</b>: systémové a softvérové požiadavky, analýza, návrh programu, kódovanie, testovanie a prevádzka. Každá fáza končí <b>dokumentom</b>, ktorý je vstupom do ďalšej, a ďalšia fáza sa začína až po dokončení predchádzajúcej – voda tečie len dolu.',
    '<b>Výhody</b>: model je jednoduchý a zrozumiteľný, má jasné míľniky, dobre sa <b>plánuje, riadi a meria</b> a vzniká kompletná dokumentácia. Hodí sa pre projekty so <b>stabilnými, dobre známymi požiadavkami</b> alebo tam, kde to vyžaduje regulácia. Aj COCOMO 81 bol navrhnutý pre vodopádový proces.',
    '<b>Nevýhody</b>: predpokladá, že všetky požiadavky poznáme na začiatku, čo zriedka platí. Zákazník vidí fungujúci produkt <b>až na konci</b>, testuje sa neskoro, a chyba v požiadavkách sa objaví až pri testovaní, keď je jej <b>oprava najdrahšia</b>. Zaujímavé je, že sám Royce upozorňoval na tieto riziká a navrhol vylepšenú verziu so spätnými väzbami a prototypom.'
  ],
  widget: 'flow',
  wdata: { layout: 'vertical', steps: [['Systémové požiadavky', 'Čo má systém ako celok robiť (HW + SW).'], ['Softvérové požiadavky', 'Špecifikácia požiadaviek na softvér – dokument je zmluvou so zákazníkom.'], ['Analýza', 'Analýza problému a požiadaviek, modelovanie domény.'], ['Návrh programu', 'Architektúra, moduly, rozhrania, dátové štruktúry.'], ['Kódovanie', 'Implementácia podľa návrhu.'], ['Testovanie', 'Overenie voči požiadavkám – až teraz sa zistí, či sme pochopili zákazníka.'], ['Prevádzka', 'Nasadenie, používanie a údržba.']], loop: 'Spätné väzby sú len medzi susednými fázami – vrátiť sa o viac krokov je veľmi drahé.' },
  quiz: [
    { q: 'Kto opísal vodopádový model?', o: ['Winston Royce, 1970', 'Barry Boehm, 1986', 'Kent Beck, 1999', 'James Martin, 1991'], c: 0 },
    { q: 'Kedy je vodopád vhodný?', o: ['Pri stabilných a dobre známych požiadavkách', 'Keď zákazník nevie, čo chce', 'Pri veľmi rizikovom výskumnom projekte', 'Keď treba release každé 2 týždne'], c: 0 },
    { q: 'Hlavná nevýhoda vodopádu?', o: ['Zákazník vidí produkt a chyby v požiadavkách sa zistia až neskoro', 'Nemá dokumentáciu', 'Nedá sa plánovať', 'Vyžaduje párové programovanie'], c: 0 }
  ],
  follow: { q: 'Prečo je oprava chyby z požiadaviek v neskorej fáze taká drahá?', a: 'Chyba sa už „rozšírila“ do návrhu, kódu, testov aj dokumentácie – všetko treba zmeniť a znova otestovať. Preto sa do vodopádu pridávajú review po každej fáze (vylepšený vodopád) a testy sa plánujú už pri požiadavkách (V-model).' },
  see: ['vylepseny-vodopad', 'v-model', 'code-and-fix', 'cocomo-81']
},
{
  id: 'vylepseny-vodopad', n: 21, cat: 'modely', src: 'Prednáška 2',
  q: 'Vylepšený vodopádový model',
  lead: 'Royce sám navrhol vodopád vylepšiť: <b>predbežný návrh pred analýzou</b>, <b>„urob to dvakrát“</b> (pilotná verzia / prototyp celého cyklu), <b>review po fázach</b> (predbežné, kritické, záverečné akceptačné), dokumentovanie návrhu a zapojenie zákazníka.',
  analogy: 'pred stavbou skutočného mosta postavíš malý model a vyskúšaš ho; navyše po každej etape príde inšpektor, ktorý stavbu skontroluje.',
  outline: [
    'Royce (1970) poukázal na riziko, že testovanie až na konci odhalí chyby návrhu → navrhol vylepšenia.',
    '<b>Predbežný návrh programu</b> ešte pred analýzou (návrhár určí obmedzenia, pamäť, čas).',
    '<b>„Do it twice“</b>: miniatúrny prechod celým cyklom (predbežný návrh → analýza → návrh → kód → test → použitie) = pilotná verzia / prototyp.',
    '<b>Review</b>: predbežné SW review, kritické SW review (opakovane), záverečné akceptačné review pred prevádzkou.',
    'Spätné väzby medzi fázami; dôkladná <b>dokumentácia návrhu</b>; plánovanie a riadenie testov; <b>zapojenie zákazníka</b>.',
    'Výsledok: chyby sa nájdu skôr a lacnejšie – myšlienky vedú k iteratívnym modelom a prototypovaniu.'
  ],
  speech: [
    'Zaujímavosť je, že už <b>Royce v roku 1970</b>, v tom istom článku, kde je vodopád, upozornil, že čistý vodopád je rizikový – testovanie až na konci môže odhaliť chyby, ktoré vyžadujú prerobiť návrh. Preto navrhol vylepšenú verziu, ktorú vidíme na diagrame z prednášky.',
    'Kľúčové vylepšenia sú: po prvé, <b>predbežný návrh programu ešte pred analýzou</b>, aby návrhár včas určil obmedzenia. Po druhé, princíp <b>„urob to dvakrát“</b> – najprv sa v malom prejde celý cyklus: predbežný návrh, analýza, návrh, kódovanie, testovanie a použitie. Je to vlastne <b>pilotná verzia alebo prototyp</b>, z ktorého sa poučíme pre ostrú verziu.',
    'Po tretie, <b>review</b>: predbežné softvérové review po predbežnom návrhu, opakované <b>kritické review</b> návrhu pred kódovaním a <b>záverečné akceptačné review</b> pred prevádzkou. Ďalej odporúčal dôkladne <b>dokumentovať návrh</b>, plánovať testovanie a <b>zapojiť zákazníka</b>. Výsledkom je, že chyby sa nájdu skôr, keď je ich oprava lacnejšia – a tieto myšlienky vedú k prototypovaniu a iteratívnym modelom.'
  ],
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Systémové a SW požiadavky', 'Rovnako ako vo vodopáde.'], ['Predbežný návrh', 'Návrhár ešte pred analýzou určí obmedzenia (pamäť, čas, rozhrania). Nasleduje <b>predbežné SW review</b>.', '+ review'], ['Pilotná verzia („urob to dvakrát“)', 'Malý prechod celým cyklom: predbežný návrh → analýza → návrh → kód → test → použitie. Učíme sa na ňom.', 'prototyp'], ['Analýza', 'Analýza už s poznatkami z pilotu.'], ['Návrh programu', 'Opakované <b>kritické SW review</b> návrhu pred kódovaním.', '+ kritické review'], ['Kódovanie', 'Implementácia.'], ['Testovanie', 'Plánované a riadené testovanie.'], ['Akceptačné review', '<b>Záverečné akceptačné SW review</b> so zákazníkom.', '+ review'], ['Prevádzka', 'Nasadenie.']], loop: 'Výsledky pilotnej verzie sa vracajú do analýzy, návrhu, kódovania aj testovania.' },
  quiz: [
    { q: 'Čo znamená Royceho princíp „do it twice“?', o: ['Najprv postaviť pilotnú verziu (prototyp) celého cyklu', 'Každý kód napíšu dvaja programátori', 'Testovať dvakrát po sebe', 'Dvakrát odhadnúť cenu'], c: 0 },
    { q: 'Ktoré review sú vo vylepšenom vodopáde?', o: ['Predbežné, kritické a záverečné akceptačné', 'Sprint review a retrospektíva', 'Iba code review', 'Žiadne'], c: 0 }
  ],
  follow: { q: 'Ako súvisí vylepšený vodopád s prototypovaním?', a: 'Pilotná verzia „urob to dvakrát“ je v podstate <b>throwaway prototyp</b> – vznikne, aby sme sa poučili, a ostrá verzia sa robí nanovo. To je základ neskorších prístupov – prototypovania, špirály a iteratívnych modelov.' },
  see: ['vodopad', 'prototypovanie', 'spiralovy-model']
},
{
  id: 'up', n: 22, cat: 'modely', src: 'Prednáška 2',
  q: 'UP',
  lead: '<b>Unified Process</b> je iteratívny a inkrementálny proces, <b>riadený prípadmi použitia</b> a <b>sústredený na architektúru</b>. Má 4 fázy – <b>Inception, Elaboration, Construction, Transition</b> – a cez ne prebiehajú disciplíny (požiadavky, návrh, implementácia, test…).',
  analogy: 'stavba nákupného centra po etapách: v každej etape sa trochu projektuje, stavia aj kontroluje, len na začiatku viac projektovania a na konci viac dokončovania.',
  outline: [
    'Jacobson, Booch, Rumbaugh (Rational), koniec 90. rokov; používa <b>UML</b>.',
    'Charakteristiky: <b>iteratívny a inkrementálny</b>, <b>riadený use-case</b>, <b>architektúra v strede</b>, riadený rizikami.',
    'Fázy: <b>Inception</b> (vízia, biznis prípad), <b>Elaboration</b> (architektúra, riziká), <b>Construction</b> (budovanie), <b>Transition</b> (nasadenie).',
    'Každá fáza končí míľnikom a skladá sa z iterácií; v každej iterácii prebehnú všetky disciplíny.',
    'Disciplíny: biznis modelovanie, požiadavky, analýza a návrh, implementácia, test, nasadenie + konfigurácia, projektový manažment, prostredie („hump chart“).',
    'Varianty: Rational UP, Agile UP, Basic, Enterprise, Essential, Open UP, Oracle Unified Method…'
  ],
  speech: [
    'Unified Process vznikol koncom 90. rokov v Rational Software – autori sú <b>Jacobson, Booch a Rumbaugh</b>, tí istí, čo stoja za UML. Má tri kľúčové vlastnosti: je <b>iteratívny a inkrementálny</b>, je <b>riadený prípadmi použitia</b> a je <b>sústredený na architektúru</b>.',
    'Projekt má štyri fázy. <b>Inception</b> – začatie: vízia, biznis prípad, hlavné prípady použitia a rozhodnutie, či sa projekt oplatí. <b>Elaboration</b> – rozpracovanie: väčšina požiadaviek a hlavne overená, spustiteľná <b>architektúra</b> a vyriešenie najväčších rizík. <b>Construction</b> – konštrukcia: postupné dobudovanie funkcionality v iteráciách. A <b>Transition</b> – odovzdanie používateľom, beta testy, školenia. Každá fáza končí míľnikom.',
    'Zároveň cez všetky fázy prebiehajú <b>disciplíny</b> – biznis modelovanie, požiadavky, analýza a návrh, implementácia, testovanie, nasadenie a podporné disciplíny ako konfiguračný a projektový manažment. Na známom „hump chart“ vidno, že napríklad požiadavky vrcholia v Elaboration a implementácia v Construction. Prednáška uvádza aj mnoho variantov – Rational, Agile, Enterprise, Essential či Open UP.'
  ],
  widget: 'up',
  quiz: [
    { q: 'Aké sú štyri fázy UP v správnom poradí?', o: ['Inception, Elaboration, Construction, Transition', 'Plan, Do, Check, Act', 'Analysis, Design, Code, Test', 'Feasibility, Business study, Functional model, Implementation'], c: 0 },
    { q: 'V ktorej fáze UP sa stabilizuje architektúra?', o: ['Elaboration', 'Inception', 'Construction', 'Transition'], c: 0 },
    { q: 'Čím je UP „riadený“?', o: ['Prípadmi použitia (use cases)', 'Testami', 'Feature listom', 'Iba rozpočtom'], c: 0 }
  ],
  follow: { q: 'V čom sa UP líši od vodopádu, keď tiež má fázy?', a: 'Fázy UP nie sú činnosti, ale <b>časové obdobia</b> s cieľom (míľnikom). V každej iterácii každej fázy prebehnú <b>všetky disciplíny</b> – trochu požiadaviek, návrhu, kódu aj testov – len v inom pomere. Vo vodopáde je fáza = jedna činnosť.' },
  see: ['dad', 'vodopad', 'spiralovy-model']
},
{
  id: 'cleanroom', n: 23, cat: 'modely', src: 'Prednáška 2',
  q: 'Cleanroom',
  lead: 'Cleanroom (Harlan Mills, IBM, 80. roky) je o <b>predchádzaní chybám namiesto ich odstraňovania</b>: formálna špecifikácia, inkrementálny vývoj, štruktúrované programovanie, <b>formálna verifikácia</b> kódu a <b>štatistické testovanie</b> podľa prevádzkového profilu.',
  analogy: '„čistá miestnosť“ pri výrobe čipov – namiesto toho, aby si prach z čipov neskôr odstraňoval, nepustíš ho dnu vôbec.',
  outline: [
    'Názov z výroby polovodičov – <b>prevencia defektov</b>, nie ich hľadanie a odstraňovanie.',
    '<b>Formálna špecifikácia</b> systému + <b>prevádzkový profil</b> (ako často používatelia čo robia).',
    'Vývoj v <b>inkrementoch</b>; každý inkrement: štruktúrovaný program → <b>formálna verifikácia</b> (dôkaz správnosti, tímové review) → integrácia.',
    'Vývojári kód nevykonávajú na hľadanie chýb (žiadne unit testovanie) – správnosť sa dokazuje.',
    'Nezávislý tím navrhne <b>štatistické testy</b> podľa prevádzkového profilu → odhad spoľahlivosti (MTTF), certifikácia.',
    'Chyby nájdené pri teste idú späť do vývoja (error rework). Vhodné pre kritické systémy; náročné na formálne zručnosti.'
  ],
  speech: [
    'Cleanroom vznikol v 80. rokoch v IBM, autorom je <b>Harlan Mills</b>. Názov je prevzatý z čistých miestností pri výrobe čipov – hlavná myšlienka je <b>predchádzať chybám, a nie ich neskôr hľadať a odstraňovať</b>.',
    'Postup podľa diagramu z prednášky: najprv sa systém <b>formálne špecifikuje</b> a vytvorí sa <b>prevádzkový profil</b> – ako často budú používatelia ktoré funkcie používať. Potom sa definujú <b>softvérové inkrementy</b>. Pre každý inkrement sa skonštruuje štruktúrovaný program a jeho kód sa <b>formálne verifikuje</b> – dôkazom správnosti a tímovými kontrolami, nie spúšťaním. Overený inkrement sa integruje.',
    'Paralelne nezávislý tím navrhne <b>štatistické testy</b> na základe prevádzkového profilu a otestuje integrovaný systém. Výsledkom nie je len zoznam chýb, ale <b>odhad spoľahlivosti</b>, napríklad stredného času do poruchy. Nájdené chyby sa vracajú na prepracovanie. Cleanroom dosahuje veľmi nízku chybovosť, hodí sa pre kritické systémy, no vyžaduje ľudí so zručnosťami vo formálnych metódach.'
  ],
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Formálna špecifikácia', 'Systém sa špecifikuje formálne (matematicky), aby sa dal neskôr dokazovať.'], ['Prevádzkový profil', 'Ako často budú používatelia ktoré funkcie používať – podklad pre štatistické testy.'], ['Definovanie inkrementov', 'Systém sa rozdelí na malé inkrementy, ktoré sa postupne pridávajú.'], ['Štruktúrovaný program', 'Konštrukcia kódu iba štruktúrovanými konštrukciami (sekvencia, vetvenie, cyklus).'], ['Formálna verifikácia', 'Správnosť kódu sa dokazuje voči špecifikácii (tímové review, dôkazy). Vývojári kód nespúšťajú na hľadanie chýb.'], ['Integrácia inkrementu', 'Overený inkrement sa pridá do systému.'], ['Štatistické testy', 'Nezávislý tím testuje integrovaný systém podľa prevádzkového profilu → odhad spoľahlivosti (MTTF). Chyby → error rework.']], loop: 'Chyby nájdené v teste integrovaného systému sa vracajú do konštrukcie (error rework).' },
  quiz: [
    { q: 'Aký je hlavný princíp Cleanroom?', o: ['Predchádzanie chybám namiesto ich odstraňovania', 'Čo najviac unit testov', 'Žiadna dokumentácia', 'Code-and-fix v malom tíme'], c: 0 },
    { q: 'Na čom sú založené štatistické testy v Cleanroom?', o: ['Na prevádzkovom profile používania', 'Na náhodnom výbere zdrojákov', 'Na počte LOC', 'Na fan-in a fan-out'], c: 0 }
  ],
  follow: { q: 'Prečo v Cleanroom vývojári nerobia unit testy?', a: 'Lebo správnosť sa má <b>dokázať</b> verifikáciou, nie „vyskúšať“. Testovanie robí nezávislý tím štatisticky, aby výsledok vypovedal o spoľahlivosti tak, ako ju zažije používateľ.' },
  see: ['vodopad', 'testovanie-systemu']
},
{
  id: 'v-model', n: 24, cat: 'modely', src: 'Prednáška 2, 8b',
  q: 'V-model',
  lead: 'Rozšírenie vodopádu do tvaru V: ľavá strana je <b>dekompozícia</b> (požiadavky → architektúra → návrh modulov), dno je <b>implementácia</b> a pravá strana <b>testovanie</b>. <b>Každej úrovni špecifikácie zodpovedá úroveň testovania</b>, ktorá ju overuje.',
  analogy: 'zrkadlo – čo si na ľavej strane vymyslel (požiadavky zákazníka, návrh systému, moduly), to na pravej strane presne v opačnom poradí skontroluješ.',
  outline: [
    '80. roky (nemecký V-Modell pre štátne projekty, Forsberg & Mooz); časová os prednášky ~1983–84.',
    'Ľavá strana: <b>požiadavky zákazníka → systémová špecifikácia → architektúra → návrh modulov</b>; dno: <b>kód</b>.',
    'Pravá strana: <b>test modulov → integračný → systémový → akceptačný</b>.',
    'Páry: požiadavky ↔ akceptačný test, systém ↔ systémový test, architektúra ↔ integračný test, modul ↔ unit test.',
    '<b>Testy sa plánujú už pri špecifikácii</b>; „flowdown of requirements“; verifikácia vs. validácia.',
    'Výhody: kvalita a testovanie od začiatku, sledovateľnosť; nevýhody: stále sekvenčný, málo flexibilný pri zmenách.',
    'TMM úroveň 3: testovanie integrované do životného cyklu, napr. V-modelu.'
  ],
  speech: [
    'V-model je rozšírenie vodopádu, ktoré vzniklo v 80. rokoch, známy je napríklad nemecký štátny V-Modell. Fázy sú usporiadané do písmena <b>V</b>. <b>Ľavá strana</b> ide zhora nadol – to je <b>dekompozícia</b>: požiadavky zákazníka, systémová špecifikácia, architektonický návrh a detailný návrh modulov. Na <b>dne</b> je implementácia. <b>Pravá strana</b> ide zdola nahor – to je <b>integrácia a testovanie</b>: testovanie modulov, integračné, systémové a akceptačné testovanie.',
    'Podstatné je, že <b>každá úroveň vľavo má svoj pár vpravo</b>: návrh modulov overujú unit testy, architektúru integračné testy, systémovú špecifikáciu systémový test a požiadavky zákazníka akceptačný test. A testy pre danú úroveň sa <b>plánujú už vtedy, keď vzniká špecifikácia</b>. To súvisí s obrázkom „flowdown of requirements“ – požiadavky sa rozkladajú na systémové, subsystémové a komponentové a každú úroveň overuje zodpovedajúci test.',
    '<b>Výhodou</b> je, že kvalita a testovanie sú prítomné od začiatku a máme sledovateľnosť od požiadavky po test. <b>Nevýhodou</b> zostáva sekvenčnosť – zmeny požiadaviek sú stále drahé. V modeli zrelosti testovania TMM je V-model príkladom úrovne 3.'
  ],
  widget: 'vmodel',
  quiz: [
    { q: 'Ktorá testovacia úroveň overuje architektonický návrh?', o: ['Integračné testovanie', 'Akceptačné testovanie', 'Testovanie modulov', 'Regresný test'], c: 0 },
    { q: 'Kedy sa vo V-modeli plánujú testy?', o: ['Už počas zodpovedajúcej fázy špecifikácie', 'Až po dokončení kódu', 'Len pred nasadením', 'Vôbec, testuje zákazník'], c: 0 },
    { q: 'Čo je na „dne“ písmena V?', o: ['Implementácia (kódovanie)', 'Akceptačné testovanie', 'Požiadavky', 'Údržba'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi verifikáciou a validáciou?', a: '<b>Verifikácia</b>: „Staviame produkt správne?“ – zodpovedá výstup špecifikácii (unit, integračný test, review). <b>Validácia</b>: „Staviame správny produkt?“ – zodpovedá potrebám zákazníka (akceptačný test). Vo V-modeli sa validuje hlavne v hornej časti.' },
  see: ['vodopad', 'poziadavky-pri-testovani', 'manazment-testovania', 'tmm']
},
{
  id: 'spiralovy-model', n: 25, cat: 'modely', src: 'Prednáška 2',
  q: 'Špirálový model',
  lead: 'Boehmov (1986/88) model <b>riadený rizikami</b>: vývoj prebieha v kolách špirály, každé kolo prejde 4 kvadrantmi – <b>ciele a alternatívy → analýza a riešenie rizík (prototypy) → vývoj a overenie → plán ďalšieho kola</b>.',
  analogy: 'výstup na neznámu horu: pred každým úsekom si stanovíš cieľ, preskúmaš nebezpečenstvá (pošleš prieskumníka), prejdeš úsek a naplánuješ ďalší.',
  outline: [
    '<b>Barry Boehm, 1986</b> (článok 1988); <b>meta-model</b> – kombinuje vodopád a prototypovanie.',
    'Kvadrant 1: <b>ciele, alternatívy, obmedzenia</b>.',
    'Kvadrant 2: <b>vyhodnotenie alternatív, identifikácia a riešenie rizík</b> – prototypy, simulácie, benchmarky.',
    'Kvadrant 3: <b>vývoj a overenie</b> produktu ďalšej úrovne (koncept → požiadavky → návrh → kód a test).',
    'Kvadrant 4: <b>plánovanie</b> ďalšieho kola, review so stakeholdermi, rozhodnutie pokračovať.',
    'Polomer = kumulatívne náklady, uhol = postup.',
    'Vhodný pre <b>veľké, rizikové</b> projekty; náročný na skúsenosť s analýzou rizík, pre malé projekty drahý.'
  ],
  speech: [
    'Špirálový model navrhol <b>Barry Boehm v roku 1986</b>, ten istý autor ako COCOMO. Je to model <b>riadený rizikami</b>: vývoj neprebieha v jednej línii, ale v <b>kolách špirály</b>, a v každom kole sa najprv rieši to, čo projekt najviac ohrozuje.',
    'Každé kolo prechádza štyrmi kvadrantmi. <b>Prvý</b>: určíme <b>ciele</b> kola, možné <b>alternatívy</b> riešenia a <b>obmedzenia</b>. <b>Druhý</b>, najdôležitejší: <b>vyhodnotíme alternatívy, identifikujeme riziká a riešime ich</b> – typicky prototypom, simuláciou alebo benchmarkom. <b>Tretí</b>: <b>vyvinieme a overíme</b> produkt ďalšej úrovne – v prvých kolách koncept a požiadavky, neskôr návrh a v poslednom kole kód, testy a nasadenie, čo vyzerá ako malý vodopád. <b>Štvrtý</b>: revízia so zákazníkom a <b>plán ďalšieho kola</b>.',
    'Polomer špirály vyjadruje <b>kumulatívne náklady</b> a uhol <b>postup</b>. Špirála je vlastne meta-model, ktorý v sebe kombinuje vodopád a prototypovanie. Hodí sa pre <b>veľké a rizikové projekty</b>; nevýhodou je, že vyžaduje skúsenosti s analýzou rizík a pre malé projekty je zbytočne drahý.'
  ],
  widget: 'spiral',
  quiz: [
    { q: 'Čím je špirálový model riadený?', o: ['Rizikami', 'Prípadmi použitia', 'Testami', 'Feature listom'], c: 0 },
    { q: 'Čo vyjadruje polomer špirály?', o: ['Kumulatívne náklady', 'Počet ľudí', 'Kvalitu kódu', 'Počet požiadaviek'], c: 0 },
    { q: 'Ako sa v špirále typicky riešia riziká?', o: ['Prototypmi, simuláciami, benchmarkmi', 'Ignorujú sa do konca', 'Párovým programovaním', 'Iba poistením'], c: 0 }
  ],
  follow: { q: 'Prečo sa špirála nazýva meta-model?', a: 'Lebo podľa rizík sa v kolách dá použiť iný prístup – pri nejasných požiadavkách prototypovanie, pri stabilných krok vodopádu. Vodopád je vlastne špirála s jedným kolom.' },
  see: ['prototypovanie', 'vodopad', 'up', 'cocomo-81']
},
{
  id: 'rad', n: 27, cat: 'modely', src: 'Prednáška 2',
  q: 'RAD',
  lead: '<b>Rapid Application Development</b> (James Martin, 1991): rýchly vývoj cez <b>prototypy, časové boxy, CASE nástroje a intenzívne zapojenie používateľov</b>. Fázy: <b>plánovanie požiadaviek → návrh s používateľmi ⇄ konštrukcia → prechod (cutover)</b>.',
  analogy: 'krajčír, ktorý ti šije oblek priamo na tebe – stále skúšaš, on upravuje, a o pár dní je hotovo, namiesto mesiacov podľa nákresu.',
  outline: [
    '<b>James Martin, 1991</b>; reakcia na pomalý vodopád.',
    '<b>Plánovanie požiadaviek</b> – biznis potreby, rozsah, obmedzenia (workshopy so zákazníkom).',
    '<b>Návrh s používateľmi</b> (User Design) a <b>konštrukcia</b> v opakovanom cykle – prototypy, ktoré používateľ priebežne hodnotí.',
    '<b>Cutover</b> – testovanie, konverzia dát, školenie, prechod na nový systém.',
    'Techniky: prototypovanie, <b>timeboxing</b>, CASE/generátory kódu, znovupoužitie, malé skúsené tímy.',
    'Výhody: rýchlosť, spätná väzba, menej nedorozumení; nevýhody: horšia škálovateľnosť, riziko nízkej kvality/architektúry, závislosť od dostupnosti používateľov.',
    'Z RAD vychádza DSDM.'
  ],
  speech: [
    'RAD, <b>Rapid Application Development</b>, predstavil <b>James Martin v roku 1991</b> ako reakciu na pomalé vodopádové projekty. Cieľom je dodať použiteľnú aplikáciu rýchlo – v mesiacoch, nie rokoch.',
    'Podľa diagramu z prednášky má RAD štyri fázy. <b>Plánovanie požiadaviek</b> – spolu so zákazníkom sa určia biznis potreby, rozsah a obmedzenia. Potom nasledujú dve fázy, ktoré sa <b>opakovane striedajú</b>: <b>návrh s používateľmi</b>, kde používatelia priamo pracujú s prototypmi, a <b>konštrukcia</b>, kde vývojári prototyp dopracujú. Tento cyklus beží, kým používatelia nie sú spokojní. Nakoniec je <b>cutover</b> – testovanie, konverzia dát, školenie a prechod na nový systém.',
    'Typické techniky sú <b>prototypovanie, časové boxy</b>, CASE nástroje a generátory kódu, znovupoužitie komponentov a malé skúsené tímy. <b>Výhodou</b> je rýchlosť a neustála spätná väzba. <b>Nevýhodou</b> je horšia škálovateľnosť na veľké systémy, riziko slabej architektúry a kvality, a nutnosť, aby boli používatelia naozaj k dispozícii. Na RAD neskôr nadviazal rámec DSDM.'
  ],
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Plánovanie požiadaviek', 'Workshopy so zákazníkom: biznis potreby, rozsah, obmedzenia, hrubé požiadavky.'], ['Návrh s používateľmi', 'Používatelia pracujú s prototypmi a hovoria, čo zmeniť. Opakuje sa spolu s konštrukciou.', 'cyklus ⇄'], ['Konštrukcia', 'Vývojári prototyp dopracujú (CASE nástroje, generátory, znovupoužitie) a vrátia ho používateľom.', 'cyklus ⇄'], ['Cutover', 'Testovanie, konverzia dát, školenie používateľov a prechod na nový systém.']], loop: 'Návrh s používateľmi a konštrukcia sa opakujú, kým používatelia nie sú spokojní.' },
  quiz: [
    { q: 'Kto predstavil RAD?', o: ['James Martin, 1991', 'Kent Beck, 1999', 'Harlan Mills, 1980', 'Ken Schwaber, 1995'], c: 0 },
    { q: 'Ktoré fázy RAD sa opakujú v cykle?', o: ['Návrh s používateľmi a konštrukcia', 'Plánovanie požiadaviek a cutover', 'Inception a transition', 'Formálna verifikácia a integrácia'], c: 0 },
    { q: 'Čo je cutover?', o: ['Prechod na nový systém – testy, konverzia dát, školenie', 'Zrušenie projektu', 'Rozdelenie tímu', 'Fáza analýzy rizík'], c: 0 }
  ],
  follow: { q: 'Kedy by si RAD nepoužil?', a: 'Pri veľkých, kritických systémoch s vysokými nárokmi na výkon a spoľahlivosť, pri systémoch, ktoré sa nedajú dobre rozdeliť na moduly, alebo keď používatelia nemajú čas sa zapájať. Vtedy hrozí rýchly, ale nekvalitný výsledok.' },
  see: ['dsdm', 'prototypovanie', 'scrum']
},
{
  id: 'dsdm', n: 28, cat: 'modely', src: 'Prednáška 2',
  q: 'DSDM',
  lead: '<b>Dynamic Systems Development Method</b> (konzorcium vo Veľkej Británii, 1994) – agilný rámec postavený na RAD: <b>pevný čas a náklady, premenlivá funkcionalita</b>, timeboxing, priorizácia <b>MoSCoW</b>, aktívne zapojenie používateľov.',
  analogy: 'ideš na víkend na výlet s pevným rozpočtom a časom. Čo stihneš, prispôsobíš: „must“ – hrad, „should“ – múzeum, „could“ – zmrzlina, „won’t“ – aquapark nabudúce.',
  outline: [
    'Konzorcium firiem vo VB, <b>1994</b>; vychádza z RAD, neskôr člen agilnej rodiny.',
    'Fázy z diagramu: <b>štúdia uskutočniteľnosti a biznis štúdia → iterácia funkčného modelu → iterácia návrhu a budovania → implementácia</b>.',
    'Každá iterácia: identifikuj prototyp → dohodni harmonogram → vytvor prototyp → zreviduj.',
    'Implementácia: schválenie používateľmi a príručky, školenie, nasadenie, revízia biznisu.',
    'Princíp: <b>čas a cena pevné, rozsah sa mení</b>; <b>timeboxy</b>; priorizácia <b>MoSCoW</b> (Must, Should, Could, Won’t).',
    'Ďalšie princípy: aktívni používatelia, splnomocnený tím, častá dodávka, vhodnosť pre biznis, vratné zmeny, testovanie integrované v celom cykle.'
  ],
  speech: [
    'DSDM, <b>Dynamic Systems Development Method</b>, vytvorilo v roku <b>1994 konzorcium firiem vo Veľkej Británii</b>. Vychádza z RAD a pridáva mu disciplínu a pravidlá, neskôr sa zaradil medzi agilné metódy.',
    'Podľa diagramu z prednášky začína <b>štúdiou uskutočniteľnosti</b> a <b>biznis štúdiou</b> – zistíme, či má projekt zmysel a aké sú biznis procesy. Potom nasleduje <b>iterácia funkčného modelu</b>, kde vznikajú funkčné prototypy, a <b>iterácia návrhu a budovania</b>, kde sa z nich stáva produkčný systém. Každá iterácia má rovnaký vnútorný cyklus: identifikuj prototyp, dohodni harmonogram, vytvor prototyp a zreviduj ho. Na konci je <b>implementácia</b>: schválenie používateľmi, príručky, školenie a revízia biznisu – odkiaľ sa dá vrátiť do ďalších iterácií.',
    'Kľúčový princíp DSDM je, že <b>čas a náklady sú pevné a mení sa rozsah funkcionality</b>. Práca beží v <b>časových boxoch</b> a požiadavky sa priorizujú metódou <b>MoSCoW</b> – Must have, Should have, Could have, Won’t have this time. Ak sa nestíha, vypadnú najprv „could“. K tomu patrí aktívne zapojenie používateľov a testovanie počas celého cyklu.'
  ],
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Štúdia uskutočniteľnosti', 'Oplatí sa projekt? Dá sa urobiť v DSDM?'], ['Biznis štúdia', 'Biznis procesy, používatelia, hrubá architektúra, priority MoSCoW.'], ['Iterácia funkčného modelu', 'Identifikuj funkčný prototyp → dohodni harmonogram → vytvor ho → zreviduj s používateľmi.', 'prototypy'], ['Iterácia návrhu a budovania', 'Identifikuj návrhový prototyp → harmonogram → vytvor → zreviduj. Z prototypov vzniká produkčný systém.', 'timeboxy'], ['Implementácia', 'Schválenie používateľmi a používateľské príručky, školenie, nasadenie, revízia biznisu.']], loop: 'Z implementácie sa dá vrátiť do ktorejkoľvek iterácie. Čas a cena sú pevné – mení sa rozsah podľa MoSCoW.' },
  quiz: [
    { q: 'Čo je v DSDM pevné a čo premenlivé?', o: ['Pevný čas a náklady, premenlivá funkcionalita', 'Pevná funkcionalita, premenlivý čas', 'Všetko pevné', 'Všetko premenlivé'], c: 0 },
    { q: 'Čo znamená MoSCoW?', o: ['Must, Should, Could, Won’t – priorizácia požiadaviek', 'Model of Software Cost Weights', 'Metóda odhadu podľa Moskvy', 'Module Specification Compiler Workflow'], c: 0 },
    { q: 'Z ktorého modelu DSDM vychádza?', o: ['RAD', 'Cleanroom', 'Vodopád', 'Špirála'], c: 0 }
  ],
  follow: { q: 'Prečo má zmysel fixovať čas a cenu namiesto rozsahu?', a: 'Lebo rozsah sa na začiatku odhaduje najhoršie a zákazník aj tak nepotrebuje všetko naraz. Vďaka MoSCoW dostane v termíne to najdôležitejšie (Must) a menej dôležité sa dodá neskôr – projekt neprekročí rozpočet ani termín.' },
  see: ['rad', 'scrum', 'prototypovanie']
},
{
  id: 'prototypovanie', n: 32, cat: 'modely', src: 'Prednáška 2, 7',
  q: 'Prototypovanie',
  lead: 'Prototyp je <b>čiastočná, rýchlo vytvorená verzia systému</b>, na ktorej sa overujú požiadavky, návrh alebo riziká. Prednáška uvádza typy: <b>throwaway, evolučné, inkrementálne, extrémne, horizontálne a vertikálne</b>.',
  analogy: 'architekt ukáže klientovi model domu z papiera skôr, než sa začne stavať – klient hneď povie, že chce kuchyňu inde.',
  outline: [
    'Účel: <b>vyjasniť požiadavky</b> (RE best practice), overiť návrh, znížiť riziko (špirála), získať spätnú väzbu.',
    '<b>Throwaway (rýchly)</b> – postaví sa, poučíme sa, zahodí sa; ostrá verzia sa robí nanovo.',
    '<b>Evolučné</b> – prototyp sa postupne zdokonaľuje až na finálny systém.',
    '<b>Inkrementálne</b> – systém vzniká ako viac samostatných prototypov, ktoré sa nakoniec spoja.',
    '<b>Extrémne</b> – pre webové aplikácie: statické stránky → simulované služby → skutočné služby.',
    '<b>Horizontálne</b> (široké, plytké – celé UI bez logiky) vs. <b>vertikálne</b> (úzke, hlboké – jedna funkcia cez všetky vrstvy).',
    'Riziká: zákazník považuje prototyp za hotový produkt, zlá architektúra „prerastie“ do produkcie.'
  ],
  speech: [
    'Prototyp je <b>čiastočná, rýchlo vytvorená verzia systému</b>, ktorá slúži na overenie niečoho skôr, než to postavíme naostro. Používa sa hlavne na <b>vyjasnenie požiadaviek</b> – v 7. prednáške je medzi najlepšími praktikami zberu požiadaviek –, na overenie častí návrhu a na <b>znižovanie rizík</b>, napríklad v špirálovom modeli.',
    'Prednáška uvádza viac typov. <b>Throwaway</b> prototyp sa postaví rýchlo, poučíme sa z neho a <b>zahodíme</b> ho. <b>Evolučný</b> prototyp sa naopak postupne <b>zdokonaľuje až na finálny systém</b>. Pri <b>inkrementálnom</b> prototypovaní vzniká systém z viacerých samostatných prototypov, ktoré sa nakoniec spoja. <b>Extrémne</b> prototypovanie sa používa pri webových aplikáciách: najprv statické stránky, potom simulované služby a nakoniec skutočné.',
    'Podľa rozsahu rozlišujeme <b>horizontálny</b> prototyp – široký a plytký, napríklad celé používateľské rozhranie bez logiky, vhodný na požiadavky – a <b>vertikálny</b> – úzky a hlboký, jedna funkcia cez všetky vrstvy, vhodný na overenie technického rizika. Pozor treba dať na to, aby zákazník nepovažoval prototyp za hotový produkt a aby sa narýchlo spravený kód nedostal do produkcie.'
  ],
  widget: 'sorter',
  wdata: {
    cats: ['Throwaway', 'Evolučné', 'Horizontálne', 'Vertikálne'],
    items: [
      ['Papierové makety obrazoviek, ktoré po workshope skončia v koši', 0], ['Rýchly skript na overenie, či zákazník myslí tento výpočet – potom sa napíše nanovo', 0],
      ['Prvá verzia appky sa každý mesiac vylepšuje, až z nej je produkčný systém', 1], ['Prototyp sa po spätnej väzbe nezahadzuje, ale ďalej rozvíja', 1],
      ['Všetky obrazovky aplikácie klikateľné, ale bez databázy a logiky', 2], ['Široký pohľad na celé UI, plytký do hĺbky', 2],
      ['Jedna funkcia „platba kartou“ cez UI, logiku aj databázu', 3], ['Overenie, či zvládne databáza požadovaný výkon pri jednej kritickej operácii', 3]
    ]
  },
  quiz: [
    { q: 'Ktorý prototyp sa po použití zahodí?', o: ['Throwaway', 'Evolučný', 'Inkrementálny', 'Vertikálny vždy'], c: 0 },
    { q: 'Aký je horizontálny prototyp?', o: ['Široký a plytký – napr. celé UI bez logiky', 'Úzky a hlboký – jedna funkcia cez všetky vrstvy', 'Prototyp hardvéru', 'Prototyp iba databázy'], c: 0 }
  ],
  follow: { q: 'Aké je najväčšie riziko prototypovania?', a: 'Že zákazník uvidí funkčne vyzerajúci prototyp a bude chcieť „to už len nasadiť“, hoci je narýchlo spravený, bez architektúry a testov. Pri throwaway treba vopred jasne povedať, že sa zahodí.' },
  see: ['zber-poziadaviek', 'spiralovy-model', 'rad', 'vylepseny-vodopad']
}
);
