QUESTIONS.push(
{
  id: 'code-and-fix', n: 19, cat: 'modely', src: 'Prednáška 2',
  q: 'Code-and-fix model',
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
