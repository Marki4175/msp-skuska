QUESTIONS.push(
{
  id: 'kto-meria-uspesnost', n: 1, cat: 'metriky', src: 'Prednáška 1',
  q: 'Kto meria úspešnosť projektu?',
  lead: 'Úspešnosť nemeria jeden človek – <b>každý stakeholder ju meria svojím metrom</b>: zákazník (dostal, čo potreboval?), manažment (čas a peniaze), tím (kvalita, proces) a používatelia (použiteľnosť). Aby to nebol len dojem, potrebujeme <b>metriky</b>.',
  analogy: 'svadba – nevesta hodnotí atmosféru, rodičia účet, hostia jedlo a fotograf svetlo. Každý povie „bola úspešná“ z iného dôvodu.',
  outline: [
    'Úspech = dodať <b>v termíne, v rozpočte, s požadovanou funkcionalitou a kvalitou</b>.',
    '<b>Zákazník / sponzor</b> – hodnota pre biznis, splnené požiadavky, overí to akceptačným testom.',
    '<b>Manažment dodávateľa</b> – dodržaný rozpočet a termín, zisk, efektivita procesu.',
    '<b>Tím</b> – kvalita kódu, chybovosť, poučenie (retrospektíva); <b>používatelia</b> – použiteľnosť, spoľahlivosť.',
    'Bez merania je to len dojem: „love-hate“ vzťah programátorov k metrikám; von Neumann – nemeraj bez predstavy, čo meriaš.',
    'Príklad <b>AMEISE</b>: zákazník na konci hodnotí termín, náklady, % funkcionality (AFP) a chyby/KLOC a podľa toho produkt prijme alebo odmietne.'
  ],
  speech: [
    'Na úvod predmetu padla otázka: kto vlastne meria úspech? Odpoveď je, že <b>každý zainteresovaný – stakeholder – ho meria inak</b>. Klasicky hovoríme, že projekt je úspešný, ak je dodaný <b>v termíne, v rozpočte, s požadovanou funkcionalitou a kvalitou</b>.',
    '<b>Zákazník</b> sa pozerá na to, či dostal hodnotu – či systém robí to, čo potreboval, a overí to akceptačným testom. <b>Manažment dodávateľa</b> sleduje náklady, termín a zisk. <b>Vývojový tím</b> sleduje kvalitu kódu, počet chýb a to, čo sa naučil. <b>Používatelia</b> hodnotia použiteľnosť a spoľahlivosť.',
    'Aby to nebol len subjektívny dojem, potrebujeme <b>metriky</b>. Prednáška hovorí o „love-hate“ vzťahu programátorov k meraniu – metriky nedôverujú, ale bez problémov tvrdia, ktorý jazyk je najlepší. Von Neumann pripomína, že nemá zmysel byť presný v niečom, čomu nerozumieme – najprv musíme vedieť, <b>čo a prečo meriame</b>.',
    'Pekne to bolo vidieť v simulácii <b>AMEISE</b>: zákazník na konci porovnal plánovaný a skutočný termín, náklady, percento dodanej funkcionality v AFP a počet chýb na tisíc riadkov – a podľa toho produkt prijal alebo odmietol.'
  ],
  quiz: [
    { q: 'Ktoré štyri veci sa typicky sledujú pri hodnotení úspechu projektu?', o: ['Termín, rozpočet, funkcionalita, kvalita', 'Počet commitov, ľudí, stretnutí a tried', 'Len spokojnosť programátorov', 'Len počet riadkov kódu'], c: 0, e: 'Projektový trojuholník (čas, náklady, rozsah) doplnený o kvalitu.' },
    { q: 'Prečo potrebujeme na hodnotenie úspechu metriky?', o: ['Aby hodnotenie nebolo len subjektívny dojem a dalo sa porovnávať', 'Lebo to vyžaduje každý programovací jazyk', 'Aby sa dal projekt certifikovať podľa CMMI', 'Nepotrebujeme, stačí názor manažéra'], c: 0 }
  ],
  follow: { q: 'Môže byť projekt úspešný pre jedného stakeholdera a neúspešný pre iného?', a: 'Áno. Napr. v AMEISE sa dalo dodať skôr a lacnejšie (manažment spokojný), ale s priveľa chybami na KLOC – zákazník produkt odmietol. Preto treba úspech definovať <b>vopred a merateľne</b>, ideálne spolu so zákazníkom.' },
  see: ['co-je-metrika', 'metriky-projektu', 'ameise', 'akceptacne-testovanie']
},
{
  id: 'co-je-metrika', n: 2, cat: 'metriky', src: 'Prednáška 1',
  q: 'Čo je metrika?',
  lead: 'Metrika je <b>pravidlo, ktoré priradí entite (program, proces, človek) číslo alebo symbol</b>, aby sme objektívne charakterizovali niektorú jej vlastnosť – napr. veľkosť, zložitosť, spoľahlivosť.',
  analogy: 'teplomer je „metrika“ pre teplotu – zoberie niečo nehmatateľné a zmení to na číslo, ktoré sa dá porovnávať.',
  outline: [
    'Definícia: zobrazenie z <b>empirického sveta</b> (reálne objekty) do <b>formálneho sveta</b> (čísla), ktoré charakterizuje <b>atribút</b> entity.',
    'Príklady: počet riadkov, komentárov, operátorov/operandov, tried, metód; či je názov metódy sloveso; správanie objektov v čase a pamäti.',
    'Prednáška: „metrika je akákoľvek myšlienka, ktorá ťa napadne pri pozeraní na text programu (a nielen naň)“.',
    'Skupiny: <b>veľkosť</b> (LOC), <b>efektivita</b> (čas behu), <b>spoľahlivosť</b> (MTTF), <b>skúsenosť programátora</b> (roky).',
    'Špeciálne: pamäť, časová zložitosť, garbage collection, energia a CO₂ na jeden klik, benchmarking.',
    'História: 60. roky LOC (produktivita, dierne štítky), 1970–1990 McCabe, Halstead, Henry–Kafura, funkčné body.',
    'Účel: pravidelne zbierať a reportovať hodnoty, zasiahnuť pri zhoršení, stanoviť ciele zlepšenia.'
  ],
  speech: [
    'Metrika je v softvérovom inžinierstve <b>miera</b> – pravidlo, ktoré priradí entite, napríklad programu, procesu alebo človeku, <b>číslo alebo symbol</b>, aby sme charakterizovali nejakú jej vlastnosť. Fenton to definuje ako zobrazenie z empirického sveta do formálneho, relačného sveta.',
    'Príklady sú jednoduché: <b>počet riadkov kódu, komentárov, operátorov a operandov, tried či metód</b>. Ale aj to, či je názov metódy v Jave podstatné meno alebo sloveso, alebo ako sa objekty správajú v čase a pamäti počas behu. Prednáška to zhrnula tak, že metrika je akákoľvek myšlienka, ktorá nás napadne pri pozeraní sa na program.',
    'Typické skupiny metrík sú <b>veľkosť</b> – riadky kódu, <b>efektivita</b> – čas behu, <b>spoľahlivosť</b> – stredný čas do poruchy a napríklad <b>skúsenosť programátora</b> v rokoch. Historicky sa začalo v 60. rokoch metrikou LOC na meranie produktivity, v 70. až 90. rokoch prišli McCabe, Halstead, Henry–Kafura a funkčné body.',
    'Metriky používame na to, aby sme <b>pravidelne zbierali dáta, zasiahli, keď sa hodnoty zhoršujú</b>, a aby sme si vedeli stanoviť konkrétne merateľné ciele zlepšenia.'
  ],
  quiz: [
    { q: 'Ktorá definícia metriky je najpresnejšia?', o: ['Zobrazenie z empirického sveta do formálneho (čísel), ktoré charakterizuje atribút entity', 'Ľubovoľný graf v dokumentácii', 'Programovací jazyk na meranie kódu', 'Počet chýb nájdených zákazníkom'], c: 0 },
    { q: 'Čo z toho je metrika spoľahlivosti?', o: ['MTTF – stredný čas do poruchy', 'LOC', 'Počet rokov praxe programátora', 'Čas kompilácie'], c: 0, e: 'LOC je veľkosť, roky praxe sú metrika ľudí, MTTF meria spoľahlivosť.' }
  ],
  follow: { q: 'Je metrika to isté ako meranie?', a: 'Nie úplne. <b>Meranie</b> je proces – starostlivé pozorovanie, pri ktorom priraďujeme hodnoty. <b>Metrika (miera)</b> je stupnica alebo pravidlo, podľa ktorého to robíme. Každé meranie potrebuje stupnicu alebo metriku.' },
  see: ['co-je-meranie', 'matematicka-notacia', 'dve-triedy-metrik', 'loc']
},
{
  id: 'dve-triedy-metrik', n: 3, cat: 'metriky', src: 'Prednáška 1',
  q: 'Dve triedy softvérových metrík',
  lead: 'Softvér je <b>produkt</b> (programy, dokumentácia, reporty) aj <b>proces</b>, ktorým vzniká (špecifikácia, návrh, implementácia, testovanie, údržba). Preto delíme metriky na <b>produktové</b> a <b>procesné</b> (Sommerville).',
  analogy: 'pri pečení koláča môžeš merať koláč (hmotnosť, chuť = produkt) alebo pečenie (ako dlho trvalo, koľko energie zjedla rúra = proces).',
  outline: [
    'Podľa <b>I. Sommervilla</b>: <b>produktové</b> metriky – vlastnosti produktov; <b>procesné</b> – vlastnosti procesu, ktorým produkty vznikajú.',
    'Produkt = programy, dokumentácia, reporty; proces = fázy životného cyklu (špecifikácia → údržba).',
    'Produktové sa delia na <b>externé</b> (vidí používateľ: spoľahlivosť, funkcionalita, výkon, použiteľnosť, cena) a <b>interné</b> (vidí tím: veľkosť, zložitosť, štýl).',
    'Procesné / projektové: <b>úsilie, produktivita, kvalita</b> (chyby), trvanie, náklady.',
    'Prečo rozlišovať: produkt hodnotí hlavne zákazník, proces zlepšuje organizácia (retrospektíva, CMMI).'
  ],
  speech: [
    'Softvér zahŕňa dve veci: <b>produkty</b> – programy, dokumentáciu, reporty – a <b>procesy</b>, ktorými tieto produkty vznikajú, teda fázy životného cyklu: špecifikáciu, návrh, implementáciu, testovanie a údržbu. Preto aj metriky delíme podľa Sommervilla do dvoch tried.',
    '<b>Produktové metriky</b> merajú vlastnosti samotného produktu. Delia sa ešte na <b>externé</b>, ktoré vidí používateľ – spoľahlivosť, funkcionalita, výkon, použiteľnosť a cena – a <b>interné</b>, ktoré vidí len vývojový tím – veľkosť, zložitosť a štýl, napríklad LOC alebo cyklomatická zložitosť.',
    '<b>Procesné metriky</b> merajú, ako prebieha vývoj: koľko úsilia sme minuli, aká je produktivita, koľko chýb sme v ktorej fáze našli, aké sú náklady a trvanie. Používame ich pri hodnotení projektu a pri zlepšovaní procesu, napríklad podľa CMMI, kde je na úrovni 4 proces riadený práve kvantitatívne.',
    'Rozlíšenie je dôležité, lebo <b>produkt hodnotí hlavne zákazník</b>, kým <b>proces zlepšuje hlavne organizácia</b> – a dobrý proces má zvyčajne za následok aj lepší produkt.'
  ],
  widget: 'sorter',
  wdata: {
    cats: ['Produktová – externá', 'Produktová – interná', 'Procesná'],
    items: [
      ['Počet zostávajúcich chýb, ktoré pocíti používateľ', 0], ['Rýchlosť odozvy aplikácie', 0], ['Ako ľahko sa používateľ naučí aplikáciu ovládať', 0], ['Cena licencie a prevádzky', 0],
      ['Počet riadkov kódu (LOC)', 1], ['Cyklomatická zložitosť modulu', 1], ['Dodržiavanie konvencií písania kódu', 1],
      ['Osobo-mesiace minuté na testovanie', 2], ['Počet úloh dokončených za deň (produktivita)', 2], ['Počet chýb nájdených v review počas projektu', 2]
    ]
  },
  quiz: [
    { q: 'Do ktorej triedy patrí „počet osobo-mesiacov minutých na návrh“?', o: ['Procesné metriky', 'Externé produktové', 'Interné produktové', 'Nie je to metrika'], c: 0 },
    { q: 'Ako sa delia produktové metriky podľa Sommervilla?', o: ['Na externé a interné', 'Na statické a dynamické', 'Na funkčné a objektové', 'Na lacné a drahé'], c: 0 }
  ],
  follow: { q: 'Je počet chýb produktová alebo procesná metrika?', a: 'Záleží na pohľade. Počet <b>zostávajúcich</b> chýb v dodanom produkte je externá produktová metrika (nespoľahlivosť). Počet chýb <b>nájdených v jednotlivých fázach</b> počas vývoja je procesná metrika kvality – hovorí o efektivite procesu.' },
  see: ['externe-metriky', 'interne-metriky', 'metriky-projektu']
},
{
  id: 'co-je-meranie', n: 4, cat: 'metriky', src: 'Prednáška 1',
  q: 'Čo je meranie?',
  lead: 'Meranie je <b>starostlivé pozorovanie</b>, pri ktorom objektom reálneho sveta priraďujeme čísla alebo symboly podľa jasného pravidla (stupnice / metriky). Fenton: <b>zobrazenie z empirického do formálneho, relačného sveta</b>.',
  analogy: 'keď meriaš výšku spolužiakov, vzťah „Jano je vyšší ako Fero“ (empirický svet) sa musí zachovať aj v číslach: 185 > 178 (formálny svet).',
  outline: [
    'Meranie = <b>starostlivo vykonané pozorovania</b>; každé meranie potrebuje <b>stupnicu alebo metriku</b>.',
    'Účely: <b>exploračné</b> meranie (objaviť nové javy), <b>testovanie hypotéz</b>, <b>riadenie inžinierstva</b> pri aplikovaní modelov (napr. odhad).',
    'Fenton: meranie je zobrazenie z empirického sveta do formálneho; miera = číslo/symbol priradené entite, aby charakterizovalo jej <b>atribút</b>.',
    'Entita (program, modul, proces) vs. atribút (veľkosť, zložitosť, trvanie) – meriame vždy atribút.',
    'Vzťahy medzi entitami sa musia zachovať v číslach.',
    'von Neumann: nemeraj bez predstavy; v praxi nástroje merajú veľkosť a štruktúru automaticky, hneď ako existuje kód.'
  ],
  speech: [
    'Meranie sú podľa prednášky <b>starostlivo vykonané pozorovania</b>. Používame ich na tri veci: na <b>objavovanie nových javov</b> – to je exploračné meranie –, na <b>overovanie hypotéz</b> a na <b>riadenie inžinierskej práce</b> pri používaní modelov, napríklad keď z veľkosti odhadujeme úsilie. Každé meranie pritom potrebuje <b>stupnicu alebo metriku</b>.',
    'Presnejšie to definuje Fenton: meranie je <b>zobrazenie z empirického sveta do formálneho, relačného sveta</b>. Miera je potom číslo alebo symbol, ktorý tým zobrazením priradíme <b>entite</b>, aby sme charakterizovali jej <b>atribút</b>. Entita je napríklad modul, atribút je jeho veľkosť alebo zložitosť.',
    'Dôležité je, aby sa zachovali vzťahy: ak je jeden modul v skutočnosti zložitejší než druhý, musí to platiť aj pre čísla. Preto platí citát von Neumanna – <b>nemeraj bez predstavy</b>, čo a prečo meriaš. V praxi dnes jednoduché miery veľkosti a štruktúry počítajú nástroje automaticky, hneď ako existuje kód, a ľahko sa aktualizujú.'
  ],
  quiz: [
    { q: 'Na ktoré tri účely sa podľa prednášky používa meranie?', o: ['Exploračné objavovanie javov, testovanie hypotéz, riadenie inžinierstva pri aplikácii modelov', 'Kompilácia, linkovanie, nasadenie', 'Nábor, hodnotenie a prepúšťanie ľudí', 'Len na fakturáciu zákazníkovi'], c: 0 },
    { q: 'Čo vo Fentonovej definícii meriame?', o: ['Atribút entity (napr. veľkosť modulu)', 'Entitu samotnú bez vlastností', 'Iba ľudí', 'Iba čas'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi entitou a atribútom?', a: '<b>Entita</b> je objekt, ktorý pozorujeme – program, modul, proces, človek. <b>Atribút</b> je jeho vlastnosť – veľkosť, zložitosť, trvanie, skúsenosť. Meriame vždy atribút; jedna entita má veľa atribútov a každý potrebuje vlastnú mieru.' },
  see: ['co-je-metrika', 'matematicka-notacia']
},
{
  id: 'matematicka-notacia', n: 5, cat: 'metriky', src: 'Prednáška 1',
  q: 'Matematická notácia pre metriky',
  lead: 'Metrika je <b>funkcia m: X → R</b>, ktorá objektu typu X priradí kladné racionálne číslo, pričom pre všetky x platí: m(x) je <b>definované</b>, <b>m(x) ≥ 0</b> a <b>m(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)</b>.',
  analogy: 'váha v obchode – zváži každý tovar (definovaná), nikdy neukáže zápornú hmotnosť a dve jablká spolu nevážia viac než súčet ich váh.',
  outline: [
    'V literatúre sa „metrika“ používa v zmysle <b>miery</b>: zobrazenie empirických objektov na formálne (zvyčajne racionálne čísla).',
    'Zápis <b>m: X → R</b>; X je ľubovoľný typ (programy, moduly…), R je množina kladných racionálnych čísel.',
    '1. <b>m(x) je definované</b> pre každé x z X.',
    '2. <b>m(x) ≥ 0</b> – nezápornosť.',
    '3. <b>m(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)</b> – miera zjednotenia nie je väčšia ako súčet (subaditivita); CC je dokonca aditívna.',
    'Navrhnutých bolo <b>niekoľko sto</b> metrík, nie všetky sú užitočné; veľkosť a štruktúru odvodia nástroje automaticky.'
  ],
  speech: [
    'V softvérovom inžinierstve sa slovo metrika používa v zmysle <b>miery</b>. Matematicky je to <b>zobrazenie empirických objektov na formálne objekty</b>, zvyčajne racionálne čísla. Zapisujeme to ako funkciu <b>m: X → R</b>, kde X je ľubovoľný typ – napríklad množina programov alebo modulov – a R je množina kladných racionálnych čísel.',
    'Aby to bola metrika, musia pre všetky x z X platiť tri podmienky. Po prvé, <b>m(x) je definované</b> – pre každý objekt vieme hodnotu jednoznačne určiť. Po druhé, <b>m(x) je väčšie alebo rovné nule</b> – napríklad počet riadkov nemôže byť záporný. Po tretie, <b>m(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)</b> – miera zjednotenia dvoch objektov nie je väčšia než súčet ich mier. Dva súbory so spoločnými riadkami majú spolu nanajvýš toľko riadkov ako súčet.',
    'Prednáška ešte pripomína, že navrhnutých bolo <b>niekoľko sto metrík</b>, no nie všetky sú užitočné. V praxi sa veľkosť a štruktúra odvodzujú automaticky nástrojmi hneď, ako existuje kód, a dajú sa ľahko aktualizovať.'
  ],
  widget: 'metricfn',
  quiz: [
    { q: 'Ktorá podmienka vyjadruje subaditivitu metriky?', o: ['m(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)', 'm(x) ≥ 0', 'm(x) je definované', 'm(x) = m(x)²'], c: 0 },
    { q: 'Prečo teplota v °C nespĺňa definíciu metriky z prednášky?', o: ['Môže byť záporná', 'Nie je to číslo', 'Je vždy nulová', 'Nedá sa zmerať'], c: 0 }
  ],
  follow: { q: 'Je cyklomatická zložitosť subaditívna?', a: 'Áno – dokonca <b>aditívna</b>. Prednáška hovorí, že zložitosť viacerých grafov uvažovaných spolu sa rovná súčtu ich zložitostí, takže nerovnosť platí ako rovnosť.' },
  see: ['co-je-meranie', 'co-je-metrika', 'cc-vseobecne']
},
{
  id: 'externe-metriky', n: 6, cat: 'metriky', src: 'Prednáška 1',
  q: 'Externé metriky produktu',
  lead: 'Externé metriky merajú vlastnosti produktu, <b>ktoré vidí používateľ</b>: <b>(ne)spoľahlivosť, funkcionalitu, výkon, použiteľnosť a cenu</b>.',
  analogy: 'pri aute je externé to, čo zažije vodič – spotreba, zrýchlenie, pohodlie a cena. Ako je navrhnutý motor, ho nezaujíma.',
  outline: [
    'Časť produktových metrík (Sommerville) – vlastnosti <b>viditeľné pre používateľov</b>.',
    '<b>Nespoľahlivosť</b> – počet zostávajúcich chýb (chyby/KLOC, MTTF).',
    '<b>Funkcionalita</b> – koľko užitočných funkcií produkt poskytuje (AMEISE: % požadovaných AFP nájdených v systéme).',
    '<b>Výkon</b> – využitie zdrojov: rýchlosť výpočtu, pamäť, obsadenosť.',
    '<b>Použiteľnosť</b> – ľahkosť naučenia a používania.',
    '<b>Cena</b> – nákup a používanie produktu.',
    'Merajú sa často až na hotovom produkte (systémový/akceptačný test); zákazník ich žiada v nefunkčných požiadavkách.'
  ],
  speech: [
    'Externé produktové metriky pokrývajú vlastnosti, ktoré <b>vidí používateľ</b> produktu. Sommerville ich uvádza päť.',
    'Prvé sú <b>metriky nespoľahlivosti</b> – hodnotia počet zostávajúcich chýb, napríklad chyby na tisíc riadkov alebo stredný čas medzi poruchami. Druhé sú <b>metriky funkcionality</b> – koľko užitočných funkcií produkt poskytuje. Typický príklad je AMEISE: zákazník zistil, koľko z požadovaných upravených funkčných bodov naozaj v systéme našiel. Tretie sú <b>metriky výkonu</b> – ako produkt využíva zdroje: rýchlosť výpočtu, pamäť, obsadenosť. Štvrté sú <b>metriky použiteľnosti</b> – ako ľahko sa produkt naučiť a používať. A piate sú <b>metriky ceny</b> – koľko stojí produkt kúpiť a používať.',
    'Tieto metriky sú dôležité, lebo podľa nich <b>hodnotí produkt zákazník</b> – v akceptačnom teste ich porovná s tým, čo požadoval, v AMEISE napríklad maximálne 12 chýb na KLOC. Vývojár ich nemôže ovládať priamo; ovplyvňuje ich nepriamo cez interné vlastnosti ako zložitosť a cez kvalitný proces.'
  ],
  widget: 'sorter',
  wdata: {
    cats: ['Externá', 'Interná'],
    items: [
      ['Počet chýb, ktoré zákazník nájde v akceptačnom teste', 0], ['Čas odozvy pri 1 000 používateľoch', 0], ['Čas, za ktorý sa nový používateľ naučí aplikáciu', 0], ['Mesačné náklady na prevádzku', 0], ['% požadovaných funkčných bodov dodaných v systéme', 0],
      ['Počet riadkov kódu', 1], ['Cyklomatická zložitosť metód', 1], ['Fan-in a fan-out modulov', 1], ['Dodržiavanie konvencií pomenovania', 1], ['Počet tried v balíku', 1]
    ]
  },
  quiz: [
    { q: 'Ktorá z týchto metrík je externá?', o: ['Použiteľnosť – ľahkosť naučenia', 'Cyklomatická zložitosť', 'Počet riadkov kódu', 'Dodržiavanie štábnej kultúry kódu'], c: 0 },
    { q: 'Čo meria metrika funkcionality?', o: ['Koľko užitočnej funkcionality produkt poskytuje', 'Koľko funkcií má zdrojový kód', 'Koľko trvá kompilácia', 'Koľko ľudí pracuje na projekte'], c: 0 }
  ],
  follow: { q: 'Ako súvisia externé a interné metriky?', a: 'Interné metriky (zložitosť, veľkosť) sa dajú zmerať <b>skoro a lacno</b>, externé (spoľahlivosť, použiteľnosť) až <b>neskoro</b>. Predpokladáme, že interné ovplyvňujú externé – vysoká CC → horšia testovateľnosť → viac zostávajúcich chýb → nižšia spoľahlivosť.' },
  see: ['interne-metriky', 'dve-triedy-metrik', 'akceptacne-testovanie', 'ameise']
},
{
  id: 'interne-metriky', n: 7, cat: 'metriky', src: 'Prednáška 1',
  q: 'Interné metriky produktu',
  lead: 'Interné metriky merajú vlastnosti produktu, <b>ktoré vidí len vývojový tím</b>: <b>veľkosť</b>, <b>zložitosť</b> a <b>štýl</b>.',
  analogy: 'pri aute je to to, čo vidí mechanik pod kapotou – koľko má motor súčiastok, ako sú pospájané a či je všetko poriadne zapojené.',
  outline: [
    'Druhá časť produktových metrík – vlastnosti <b>viditeľné len pre tím</b>.',
    '<b>Veľkosť</b> – ako veľký je produkt vnútorne: LOC, počet tried, metód.',
    '<b>Zložitosť</b> – úzko súvisí s veľkosťou: McCabe (CC), Halstead, Henry–Kafura, fan-in/fan-out.',
    '<b>Štýl</b> – dodržiavanie pravidiel písania programov a dokumentov.',
    'Statická analýza: nadbytočné deklarácie, prázdne cykly, nedosiahnuteľné príkazy.',
    'Merajú sa skoro a automaticky; predpovedajú externé vlastnosti (testovateľnosť, udržiavateľnosť).',
    'Účel: reportovať hodnoty, zasiahnuť pri prekročení cieľa, stanoviť ciele zlepšenia.'
  ],
  speech: [
    'Interné produktové metriky pokrývajú vlastnosti, ktoré sú <b>viditeľné iba pre vývojový tím</b>, nie pre používateľa. Sommerville ich delí do troch skupín.',
    '<b>Metriky veľkosti</b> hovoria, aký veľký je produkt vnútorne – typicky počet riadkov kódu, tried alebo metód. <b>Metriky zložitosti</b> s veľkosťou úzko súvisia a hodnotia, aký zložitý je produkt – sem patrí McCabeho cyklomatická zložitosť, Halsteadove metriky, fan-in a fan-out a z nich odvodená metrika Henry–Kafura. <b>Metriky štýlu</b> hodnotia dodržiavanie pravidiel písania programov a dokumentov – napríklad konvencie pomenovania alebo komentovanie.',
    'Sem patrí aj <b>statická analýza kódu</b>, ktorá hľadá nadbytočné deklarácie, prázdne cykly či nedosiahnuteľné príkazy. Veľká výhoda interných metrík je, že sa dajú <b>zmerať skoro a automaticky</b> nástrojmi. Používame ich na predpoveď vecí, na ktorých záleží zákazníkovi – zložitý kód sa horšie testuje a udržiava, a teda bude mať viac chýb.',
    'Produktové metriky podľa prednášky slúžia na to, aby sme <b>pravidelne zbierali a reportovali hodnoty</b>, <b>zasiahli</b>, keď sa zhoršia nad cieľ, a <b>stanovili konkrétne ciele zlepšenia</b>.'
  ],
  quiz: [
    { q: 'Ktoré tri skupiny tvoria interné produktové metriky?', o: ['Veľkosť, zložitosť, štýl', 'Výkon, cena, použiteľnosť', 'Úsilie, produktivita, kvalita', 'Fan-in, fan-out, LOC'], c: 0 },
    { q: 'Ktorá z „metrík pred OOD“ sa podľa prednášky v praxi nepoužíva?', o: ['Halsteadova teória', 'McCabe', 'LOC', 'Funkčné body'], c: 0 }
  ],
  follow: { q: 'Čo by si robil, keby metrika zložitosti prekročila cieľovú hodnotu?', a: 'Prijať <b>nápravné opatrenie</b> – refaktorovať modul s CC nad 10, rozdeliť modul s veľkým fan-in aj fan-out, zaviesť code review. A stanoviť konkrétny cieľ zlepšenia, ktorý sa bude pravidelne sledovať.' },
  see: ['externe-metriky', 'loc', 'cc-vseobecne', 'fan-in-fan-out']
},
{
  id: 'metriky-projektu', n: 8, cat: 'metriky', src: 'Prednáška 10',
  q: 'Metriky projektu',
  lead: 'Projekt hodnotíme <b>počas</b> neho (efektivita procesu) aj <b>po</b> ňom (efektivita projektu), so zameraním na <b>náklady / spotrebu zdrojov a príjem</b>. Základné metriky: <b>úsilie, produktivita, kvalita</b>.',
  analogy: 'tréning na maratón – sleduješ, koľko hodín si nabehal (úsilie), koľko km za hodinu (produktivita) a koľkokrát ťa niečo bolelo (chyby).',
  outline: [
    '<b>Počas projektu</b> → efektivita procesu; <b>po projekte</b> → efektivita projektu.',
    'V centre: <b>využitie zdrojov / náklady</b> a <b>príjem</b>.',
    '<b>Úsilie (effort)</b> – celkový čas na úlohu, ktorej výsledkom je pracovný produkt alebo služba (osobo-hodiny/mesiace).',
    '<b>Produktivita</b> – koľko „jednoduchých úloh“ sa dodá za deň; pre jednotlivca, profil, fázu alebo projekt.',
    '<b>Kvalita</b> – počet závažných, stredných a menej závažných chýb dodaných počas životnosti projektu.',
    'Plus odchýlky od plánu (termín, rozpočet), % funkcionality – presne tak hodnotil AMEISE.',
    'Sú to historické dáta pre ďalšie odhady a základ zlepšovania (retrospektíva, CMMI 4).'
  ],
  speech: [
    'Metriky projektu patria medzi procesné metriky. Prednáška hovorí, že projekt hodnotíme v dvoch momentoch: <b>počas projektu</b>, keď meriame <b>efektivitu procesu</b>, a <b>po projekte</b>, keď meriame <b>efektivitu projektu</b>. V centre pozornosti sú vždy <b>spotreba zdrojov, teda náklady, a príjem</b>.',
    'Tri základné metriky sú: <b>úsilie</b> – celkový čas potrebný na úlohu, ktorej výsledkom je pracovný produkt alebo služba, typicky v osobo-hodinách alebo osobo-mesiacoch. <b>Produktivita</b> – koľko jednoduchých úloh vieme dodať za deň; dá sa počítať pre jednotlivca, pre profil, pre fázu alebo pre celý projekt. A <b>kvalita</b> – počet závažných, stredných a menej závažných chýb dodaných počas životnosti projektu.',
    'K tomu pridávame odchýlky od plánu – o koľko dní sme posunuli termín, o koľko eur rozpočet. Presne tak nás hodnotil AMEISE. Tieto čísla sú zároveň <b>historické dáta</b>, z ktorých vieme presnejšie odhadovať ďalšie projekty, a sú základom zlepšovania procesu – na retrospektíve alebo na úrovni 4 CMMI, kde je proces riadený kvantitatívne.'
  ],
  quiz: [
    { q: 'Ktoré sú tri základné metriky projektu z 10. prednášky?', o: ['Úsilie, produktivita, kvalita', 'LOC, CC, fan-in', 'Inception, elaboration, construction', 'Strategy, design, operation'], c: 0 },
    { q: 'Čo meria hodnotenie projektu POČAS jeho behu?', o: ['Efektivitu procesu', 'Efektivitu projektu ako celku', 'Iba spokojnosť zákazníka', 'Iba príjem'], c: 0 }
  ],
  follow: { q: 'Prečo je produktivita meraná v riadkoch za deň zradná?', a: 'Odmeňuje ukecaný kód a závisí od jazyka a formátovania. Lepšie je merať produktivitu vo <b>funkčných bodoch</b> alebo dokončených úlohách a porovnávať ju v rovnakom kontexte (rovnaký typ úloh, rovnaká fáza).' },
  see: ['dve-triedy-metrik', 'retrospektiva', 'hodnotenie-timu', 'ameise']
},
{
  id: 'loc', n: 9, cat: 'metriky', src: 'Prednáška 1',
  q: 'LOC',
  lead: '<b>LOC (Lines of Code)</b> je najstaršia metrika veľkosti – počet riadkov kódu, zvyčajne vykonateľných príkazov. Existuje viac variantov: <b>fyzické, logické a riadky s komentárom</b>.',
  analogy: 'merať program v riadkoch je ako merať knihu v stranách – rýchle, ale závisí od veľkosti písma, a hrubšia kniha nemusí mať viac obsahu.',
  outline: [
    'LOC = počet riadkov kódu, zvyčajne <b>vykonateľných príkazov</b>; pôvod v assembleri (riadok = inštrukcia).',
    'Od polovice 60. rokov základ merania produktivity a úsilia (aj počet diernych štítkov).',
    'Varianty pre <code>for (i=0; i&lt;100; ++i) printf("hello"); /* … */</code>: <b>LOC-phy = 1, LOC-log = 2, LOC-com = 1</b>.',
    'Výhody: jednoduché, automatizovateľné, vstup do COCOMO (KLOC).',
    'Nevýhody: závisí od jazyka a formátovania, presne známe až po napísaní kódu, odmeňuje „ukecaný“ kód.',
    'Preto funkčné body: <b>1 FP ≈ 100 LOC</b>; prevod podľa jazyka (C 128, Ada 70, OO jazyky 30 LOC/FP).'
  ],
  speech: [
    'LOC, teda <b>Lines of Code</b>, je najstaršia metrika veľkosti. Počítajú sa zvyčajne <b>vykonateľné príkazy</b>. Zameniteľnosť pojmov riadok a príkaz pochádza z assemblera, kde jeden riadok bol jedna inštrukcia. Od polovice 60. rokov sa LOC používal na meranie produktivity a úsilia – vtedy doslova aj ako počet diernych štítkov.',
    'Problém je, že LOC má viac variantov. Na príklade z prednášky – cyklus <code>for</code> s <code>printf</code> a komentárom na jednom riadku – sú <b>fyzické riadky LOC-phy = 1</b>, <b>logické riadky LOC-log = 2</b>, lebo sú tam dva príkazy, a <b>riadky s komentárom LOC-com = 1</b>. Preto treba vždy povedať, ktorú variantu používame.',
    'Výhodou je, že LOC sa dá <b>ľahko a automaticky spočítať</b> a je vstupom do modelu COCOMO v podobe KLOC. Nevýhodou je, že <b>závisí od jazyka a štýlu formátovania</b>, presne ho poznáme až keď je kód napísaný, a odmeňuje zbytočne dlhý kód. Aj preto vznikli <b>funkčné body</b>; orientačne je jeden funkčný bod asi sto riadkov, a prevod závisí od jazyka – v C je to 128 riadkov, v objektových jazykoch asi 30.'
  ],
  widget: 'loc',
  quiz: [
    { q: 'Koľko je LOC-log pre: for (i=0; i<100; ++i) printf("hello");', o: ['2', '1', '3', '100'], c: 0, e: 'Dva logické príkazy: for a printf. Bodkočiarky v hlavičke for nie sú samostatné príkazy.' },
    { q: 'Prečo vznikli funkčné body ako alternatíva k LOC?', o: ['LOC závisí od jazyka a je známy až po napísaní kódu', 'LOC sa nedá automaticky spočítať', 'LOC meria iba komentáre', 'LOC je chránený patentom'], c: 0 }
  ],
  follow: { q: 'Prečo LOC nie je dobrá metrika produktivity programátora?', a: 'Lepší programátor často vyrieši ten istý problém <b>kratšie</b> (znovupoužitie, abstrakcie). Meranie LOC za deň by odmeňovalo kopírovanie a ukecaný kód. Navyše jazyky majú veľmi rozdielny počet LOC na funkčný bod.' },
  see: ['fpa-princip', 'basic-cocomo', 'interne-metriky']
},
{
  id: 'cc-vseobecne', n: 10, cat: 'metriky', src: 'Prednáška 1',
  q: 'Cyklomatická zložitosť (všeobecne)',
  lead: 'McCabeho cyklomatická zložitosť (1976) je <b>počet lineárne nezávislých ciest</b> grafom toku riadenia: <b>V(G) = e − n + 2p</b>. Hovorí, aký ťažký je program na <b>testovanie a pochopenie</b>.',
  analogy: 'počet rôznych trás cez mesto z A do B, ktoré sa líšia aspoň jednou ulicou. Ak ich chceš prejsť všetky, potrebuješ aspoň toľko jázd.',
  outline: [
    '<b>Thomas McCabe, 1976</b>; indikuje <b>testovateľnosť a zrozumiteľnosť (udržiavateľnosť)</b>.',
    'Cyklomatické číslo z teórie grafov = počet oblastí grafu; v SW = <b>počet lineárne nezávislých ciest</b> → úsilie na testovanie.',
    'Procedúra = silne súvislý graf s jedným vstupom a výstupom: <b>V(G) = e − n + 2p</b> (hrany, uzly, súvislé komponenty).',
    'Zjednodušene: <b>počet rozhodnutí + 1</b>. Sekvencia 1, if-then-else 2, while 2.',
    'Riziko: 1–4 jednoduchý, 5–10 dobre štruktúrovaný (nízke), 11–20 stredné, 21–50 vysoké, 51+ netestovateľný.',
    '<b>Aditívna</b>; McCabe odporúča max. <b>10</b> na modul.'
  ],
  speech: [
    'Cyklomatickú zložitosť navrhol <b>Thomas McCabe v roku 1976</b>. Je to klasické cyklomatické číslo z teórie grafov, ktoré udáva počet oblastí v grafe. Pre softvér znamená <b>počet lineárne nezávislých ciest</b>, z ktorých sa program skladá. Preto ukazuje <b>testovateľnosť a zrozumiteľnosť</b>, teda udržiavateľnosť programu, a dá sa použiť na odhad úsilia potrebného na testovanie.',
    'Procedúru reprezentujeme ako silne súvislý graf toku riadenia s jedným vstupom a jedným výstupom. Všeobecný vzorec je <b>V(G) = e − n + 2p</b>, kde <b>e je počet hrán</b>, <b>n počet uzlov</b> a <b>p počet súvislých komponentov</b>, pre jeden program jedna. V praxi sa často používa zjednodušenie: <b>počet rozhodovacích miest plus jedna</b>.',
    'Pre základné štruktúry vychádza: sekvencia 1, if-then-else 2, cyklus while 2. Hodnoty interpretujeme podľa tabuľky: <b>1 až 10 je nízke riziko</b>, 11 až 20 stredné, 21 až 50 vysoké a <b>nad 50 je komponent prakticky netestovateľný</b>. Metrika je <b>aditívna</b> – zložitosť viacerých grafov je súčet ich zložitostí – a McCabe odporúča, aby žiadny modul <b>neprekročil hodnotu 10</b>.'
  ],
  widget: 'cc', wdata: { tab: 'code' },
  quiz: [
    { q: 'Čo vyjadruje cyklomatická zložitosť?', o: ['Počet lineárne nezávislých ciest grafom toku riadenia', 'Počet riadkov kódu', 'Počet modulov, ktoré volajú daný modul', 'Čas behu programu'], c: 0 },
    { q: 'Aká je McCabeho odporúčaná maximálna CC pre jeden modul?', o: ['10', '4', '50', '100'], c: 0 },
    { q: 'Čo znamená p vo vzorci V(G) = e − n + 2p?', o: ['Počet súvislých komponentov grafu', 'Počet podmienok', 'Počet programátorov', 'Počet ciest'], c: 0 }
  ],
  follow: { q: 'Ako by si využil CC pri testovaní?', a: 'CC dáva <b>minimálny počet testovacích prípadov</b>, ktoré pokryjú všetky lineárne nezávislé cesty (basis path testing). Moduly s vysokou CC treba testovať dôkladnejšie alebo refaktorovať – rozdeliť na menšie funkcie.' },
  see: ['cc-sekvencia', 'cc-vetvenie', 'cc-cyklus', 'interne-metriky']
},
{
  id: 'cc-sekvencia', n: 11, cat: 'metriky', src: 'Prednáška 1',
  q: 'Cyklomatická zložitosť sekvencie',
  lead: 'Sekvencia príkazov bez rozhodnutí: <b>V(G) = 1 − 2 + 2 = 1</b> – dva uzly, jedna hrana, <b>jediná cesta</b>, stačí jeden test.',
  analogy: 'rovná chodba bez odbočiek – z jedného konca na druhý sa dá prejsť len jedným spôsobom.',
  outline: [
    'Sekvencia = príkazy idú za sebou, žiadna podmienka ani cyklus.',
    'Graf: <b>2 uzly</b>, <b>1 hrana</b>, p = 1.',
    'V(G) = e − n + 2p = <b>1 − 2 + 2 = 1</b>.',
    'Ľubovoľne dlhá sekvencia má CC = 1 (n uzlov, n − 1 hrán).',
    'Jedna nezávislá cesta → <b>1 testovací prípad</b>; najnižšie riziko.',
    'Kontrola: rozhodnutia + 1 = 0 + 1 = 1; sekvencia k zložitosti nič nepridáva (aditivita).'
  ],
  speech: [
    'Sekvencia je najjednoduchšia riadiaca štruktúra – príkazy sa vykonajú jeden za druhým, bez podmienok a cyklov. Ak ju nakreslíme ako graf toku riadenia, máme <b>dva uzly</b> – dva príkazy – a <b>jednu hranu</b>, ktorá ich spája. Graf je jeden súvislý komponent, takže p je jedna.',
    'Dosadíme do McCabeho vzorca: <b>V(G) = e − n + 2p = 1 − 2 + 2 = 1</b>. Cyklomatická zložitosť sekvencie je teda <b>jedna</b>. A je jedno, ako dlhá sekvencia je: ak má n uzlov, má n mínus jedna hrán a výsledok je stále jedna.',
    'Interpretácia: programom vedie <b>jediná nezávislá cesta</b>, takže na jej pokrytie stačí <b>jeden testovací prípad</b>. To isté dostaneme pravidlom „počet rozhodnutí plus jedna“ – rozhodnutí je nula. V tabuľke rizika je to jednoduchý komponent s nízkym rizikom. A dôležité: sekvencia <b>neprispieva k zložitosti</b> – tú pridávajú až vetvenia a cykly.'
  ],
  widget: 'cc', wdata: { tab: 'seq' },
  quiz: [
    { q: 'Aká je CC sekvencie 50 príkazov bez podmienok?', o: ['1', '50', '49', '2'], c: 0, e: 'n = 50, e = 49 → 49 − 50 + 2 = 1.' },
    { q: 'Koľko testov minimálne potrebuješ na pokrytie ciest sekvencie?', o: ['1', '0', '2', 'Toľko, koľko je príkazov'], c: 0 }
  ],
  follow: { q: 'Ak za sekvenciu pridáš if-then-else, aká bude CC?', a: '<b>2.</b> Sekvencia nepridáva rozhodnutie, if pridá jedno → 1 + 1 = 2. Vo vzorci sa uzly a hrany sekvencie pridajú v rovnakom počte, takže sa vyrušia.' },
  see: ['cc-vseobecne', 'cc-vetvenie', 'cc-cyklus']
},
{
  id: 'cc-vetvenie', n: 12, cat: 'metriky', src: 'Prednáška 1',
  q: 'Cyklomatická zložitosť vetvenia',
  lead: 'If-then-else: <b>V(G) = 4 − 4 + 2 = 2</b> – podmienka, dve vetvy a spojenie sú 4 uzly so 4 hranami → <b>dve nezávislé cesty</b>, teda aspoň dva testy.',
  analogy: 'cesta, ktorá sa rozdvojí a o kus ďalej znova spojí – môžeš ísť doľava alebo doprava, takže existujú dve rôzne trasy.',
  outline: [
    'Vetvenie = <b>if-then-else</b> (rozhodnutie s dvoma vetvami).',
    'Uzly: podmienka, then, else, spojenie = <b>4</b>; hrany if→then, if→else, then→spoj, else→spoj = <b>4</b>.',
    'V(G) = <b>4 − 4 + 2 = 2</b>.',
    '2 nezávislé cesty → min. <b>2 testy</b> (podmienka true / false).',
    'Každé ďalšie if +1; switch s k vetvami +(k − 1); pri prísnom počítaní aj && a || pridávajú.',
    'Kontrola: rozhodnutia + 1 = 1 + 1 = 2.'
  ],
  speech: [
    'Vetvenie je štruktúra if-then-else. V grafe toku riadenia máme <b>uzol podmienky</b>, z ktorého vedú dve hrany – do vetvy <b>then</b> a do vetvy <b>else</b> – a obe vetvy sa potom <b>spoja v jednom uzle</b>. Spolu sú to <b>štyri uzly a štyri hrany</b> a graf je jeden komponent.',
    'Podľa vzorca <b>V(G) = e − n + 2p = 4 − 4 + 2 = 2</b>. Programom teda vedú <b>dve lineárne nezávislé cesty</b> – raz je podmienka pravdivá, raz nepravdivá – a na ich pokrytie potrebujeme <b>minimálne dva testovacie prípady</b>. Rovnaký výsledok dáva pravidlo rozhodnutia plus jedna.',
    'Z toho vyplýva praktické pravidlo: <b>každé ďalšie if zvýši zložitosť o jedna</b>, príkaz switch s k vetvami o k mínus jedna, a pri prísnom počítaní aj každé && a || v podmienke, lebo je to skryté rozhodnutie. Preto metóda s veľa vnorenými podmienkami rýchlo prekročí hranicu desať, ktorú odporúča McCabe, a je kandidátom na rozdelenie.'
  ],
  widget: 'cc', wdata: { tab: 'if' },
  quiz: [
    { q: 'Aká je CC if-then-else?', o: ['2', '1', '4', '0'], c: 0 },
    { q: 'Aká je CC funkcie s tromi samostatnými if za sebou?', o: ['4', '3', '6', '8'], c: 0, e: '3 rozhodnutia + 1 = 4.' }
  ],
  follow: { q: 'Má if bez else inú CC ako if-then-else?', a: 'Nie, tiež <b>2</b>. Graf má 3 uzly (podmienka, then, spoj) a 3 hrany (if→then, then→spoj, if→spoj): 3 − 3 + 2 = 2. Stále sú dve cesty – s vykonaním vetvy a bez nej.' },
  see: ['cc-vseobecne', 'cc-sekvencia', 'cc-cyklus']
},
{
  id: 'cc-cyklus', n: 13, cat: 'metriky', src: 'Prednáška 1',
  q: 'Cyklomatická zložitosť cyklu',
  lead: 'Cyklus while: <b>V(G) = 3 − 3 + 2 = 2</b> – podmienka, telo a výstup; hrany do tela, späť na podmienku a von → <b>dve nezávislé cesty</b> (telo sa nevykoná / vykoná).',
  analogy: 'kruhový objazd – buď z neho hneď zídeš, alebo ideš dokola a potom zídeš. Bez ohľadu na počet kôl sú to dva typy trás.',
  outline: [
    'Cyklus <b>while</b>: podmienka, telo, uzol za cyklom = <b>3 uzly</b>.',
    'Hrany: podmienka→telo, telo→podmienka (<b>spätná</b>), podmienka→koniec = <b>3 hrany</b>.',
    'V(G) = <b>3 − 3 + 2 = 2</b> – rovnako ako jedno if (podmienka cyklu je rozhodnutie).',
    'Cesty: cyklus sa <b>nevykoná ani raz</b> / <b>vykoná sa</b>; ďalšie iterácie nové nezávislé cesty netvoria.',
    'for a do-while tiež +1; vnorené cykly sa sčítavajú (aditivita).',
    'Pri testovaní cyklov navyše hraničné hodnoty: 0, 1, viac a max. iterácií.'
  ],
  speech: [
    'Cyklus while má v grafe toku riadenia <b>tri uzly</b>: podmienku cyklu, telo cyklu a uzol za cyklom. Hrany sú tiež <b>tri</b>: z podmienky do tela, <b>spätná hrana</b> z tela späť na podmienku a hrana z podmienky von z cyklu.',
    'Dosadením dostaneme <b>V(G) = 3 − 3 + 2 = 2</b>. Cyklus má teda rovnakú zložitosť ako jedno vetvenie, čo dáva zmysel – podmienka cyklu je jedno rozhodnutie. Dve nezávislé cesty sú: <b>telo sa nevykoná ani raz</b>, alebo <b>sa vykoná</b>. Ďalšie opakovania už nové lineárne nezávislé cesty nevytvárajú, sú to kombinácie existujúcich.',
    'Pre testovanie to znamená minimálne <b>dva testy</b>. V praxi sa pri cykloch ešte testujú hraničné prípady – nula, jedna, viac a maximálny počet iterácií. Rovnako ako pri vetvení každý ďalší cyklus, aj for alebo do-while, pridá k zložitosti jednotku, a vďaka <b>aditivite</b> sa zložitosti jednotlivých štruktúr jednoducho sčítajú.'
  ],
  widget: 'cc', wdata: { tab: 'while' },
  quiz: [
    { q: 'Koľko hrán má graf cyklu while z prednášky?', o: ['3', '2', '4', '1'], c: 0 },
    { q: 'Aká je CC metódy s jedným for cyklom, v ktorom je jedno if?', o: ['3', '2', '4', '1'], c: 0, e: '2 rozhodnutia (for, if) + 1 = 3.' }
  ],
  follow: { q: 'Prečo počet iterácií neovplyvňuje CC?', a: 'CC počíta <b>štruktúru grafu</b>, nie počet behov. Cesta s piatimi iteráciami je lineárna kombinácia ciest, ktoré už sú v báze (s telom a bez tela). CC meria štrukturálnu, nie výpočtovú zložitosť.' },
  see: ['cc-vseobecne', 'cc-vetvenie', 'cc-sekvencia']
},
{
  id: 'fan-in-fan-out', n: 14, cat: 'metriky', src: 'Prednáška 1',
  q: 'Fan-in a Fan-out',
  lead: '<b>Fan-in</b> = koľko modulov <b>volá</b> daný modul; <b>fan-out</b> = koľko modulov daný modul <b>volá</b>. Veľký fan-in <b>aj</b> fan-out naznačuje zlý návrh. Henry–Kafura: <b>dĺžka × (fan-in × fan-out)²</b>.',
  analogy: 'fan-in je, koľko ľudí ti volá; fan-out, koľkým voláš ty. Kto prijíma hovory od všetkých a sám volá všetkým, je úzke hrdlo – keď ochorie, všetko stojí.',
  outline: [
    'Metriky <b>štruktúry návrhu</b>, založené na myšlienke <b>väzby (coupling)</b> – Yourdon & Constantine (1979), Myers (1978).',
    '<b>Fan-in</b>: počet modulov, ktoré volajú daný modul; <b>fan-out</b>: počet modulov, ktoré daný modul volá.',
    'Veľký fan-in → typicky malé, jednoduché moduly v <b>nižších vrstvách</b> (knižnice) – to je OK.',
    'Veľký fan-in <b>aj</b> fan-out → zle dekomponovaný modul, <b>kandidát na redizajn</b>.',
    'Chyby: fan-in negatívna/nevýznamná korelácia, <b>fan-out pozitívna</b> korelácia s počtom chýb.',
    '<b>Henry–Kafura</b>: dĺžka × (fan-in × fan-out)²; v príklade z prednášky má D fan-in 3 a fan-out 4.'
  ],
  speech: [
    'Fan-in a fan-out sú asi najbežnejšie metriky <b>štruktúry návrhu</b>. Vychádzajú z myšlienky <b>väzby medzi modulmi</b>, ktorú zaviedli Yourdon a Constantine a Myers koncom 70. rokov. <b>Fan-in</b> je počet modulov, ktoré <b>volajú</b> daný modul, a <b>fan-out</b> je počet modulov, ktoré daný modul <b>volá</b>.',
    'Moduly s veľkým fan-in sú zvyčajne <b>malé a jednoduché</b> a ležia v <b>nižších vrstvách</b> návrhu – napríklad pomocné knižnice. Veľké a zložité moduly naopak mávajú malý fan-in. Ak má modul <b>veľký fan-in aj veľký fan-out</b>, naznačuje to <b>zlý návrh</b> – modul pravdepodobne nebol správne dekomponovaný a je kandidátom na prepracovanie. Z pohľadu chýb sa očakáva, že fan-in s počtom chýb nekoreluje alebo negatívne, ale <b>fan-out koreluje pozitívne</b>.',
    'Z týchto hodnôt vychádza metrika <b>Henry–Kafura</b>: zložitosť modulu je jeho <b>dĺžka krát druhá mocnina súčinu fan-in a fan-out</b>. V príklade z prednášky mal modul D fan-in tri a fan-out štyri, takže vychádza ako najzložitejší a najrizikovejší.'
  ],
  widget: 'fan',
  quiz: [
    { q: 'Čo je fan-out modulu?', o: ['Počet modulov, ktoré daný modul volá', 'Počet modulov, ktoré volajú daný modul', 'Počet riadkov modulu', 'Počet výstupov na obrazovku'], c: 0 },
    { q: 'Čo naznačuje modul s veľkým fan-in aj fan-out?', o: ['Zlú dekompozíciu – kandidát na redizajn', 'Ideálnu knižnicu', 'Nulovú zložitosť', 'Nepoužívaný modul'], c: 0 },
    { q: 'Ako sa počíta zložitosť podľa Henry–Kafura?', o: ['dĺžka × (fan-in × fan-out)²', 'fan-in + fan-out', 'e − n + 2p', 'UFP × VAF'], c: 0 }
  ],
  follow: { q: 'Prečo je veľký fan-in pomocného modulu v poriadku?', a: 'Znamená, že modul je <b>znovupoužívaný</b> – logovanie, utility. Také moduly bývajú malé, jednoduché a dobre otestované. Problém nastáva až keď je modul zároveň veľký a sám veľa volá (fan-out) – vtedy je to centrálny uzol so silnou väzbou.' },
  see: ['interne-metriky', 'cc-vseobecne']
}
);
