QUESTIONS.push(
{
  id: 'ameise', n: 35, cat: 'manazment', src: 'Cvičenia, Prednáška 1',
  q: 'AMEISE',
  widget: 'ameise',
  quiz: [
    { q: 'Akú rolu má študent v AMEISE?', o: ['Projektový manažér', 'Programátor', 'Zákazník', 'Tester'], c: 0 },
    { q: 'Podľa čoho zákazník v AMEISE hodnotí projekt?', o: ['Termín, náklady, % funkcionality (AFP), chyby/KLOC, kvalita manuálu', 'Len počet riadkov kódu', 'Počet stretnutí', 'Cyklomatická zložitosť'], c: 0 },
    { q: 'Ktorý simulátor je jadrom AMEISE?', o: ['SESAM', 'COCOMO', 'SCAMPI', 'DISCO'], c: 0 }
  ],
  follow: { q: 'Čo by si v AMEISE urobil inak, aby zákazník produkt prijal?', a: 'Zaradiť <b>review špecifikácie, návrhu aj kódu</b> a poriadne otestovať moduly a systém – chyby nájdené skoro sú lacné. Plánovať podľa odhadu (FPA → COCOMO), nepridávať ľudí neskoro a sledovať chybovosť priebežne, nie až pri odovzdaní.' },
  see: ['kto-meria-uspesnost', 'externe-metriky', 'qa-specifikacia', 'fpa-postup']
},
{
  id: 'manazment-specifikacie', n: 36, cat: 'manazment', src: 'Prednáška 7',
  q: 'Manažment špecifikácie a skorého návrhu',
  widget: 'mgmt', wdata: { hl: [[0, 0]] },
  quiz: [
    { q: 'Čo nadväzuje na výstupy inžinierstva požiadaviek podľa prednášky 7?', o: ['Analýza funkčných bodov → odhad nákladov a zdrojov', 'Akceptačný test', 'Release engineering', 'Regresný test'], c: 0 },
    { q: 'Ktoré štyri druhy zdrojov manažér riadi?', o: ['Ľudia, softvér, hardvér, peniaze', 'Kód, testy, dokumenty, nástroje', 'Čas, rozsah, kvalita, riziko', 'Zákazník, tím, šéf, audítor'], c: 0 }
  ],
  follow: { q: 'Prečo je fáza špecifikácie kritická z pohľadu nákladov?', a: 'Chyby v požiadavkách sa šíria do všetkých ďalších fáz a ich oprava je neskôr najdrahšia. Navyše zo špecifikácie počítame FP, a teda celý odhad rozpočtu a harmonogramu.' },
  see: ['zber-poziadaviek', 'zaciatok-navrhu', 'qa-specifikacia', 'fpa-princip']
},
{
  id: 'zber-poziadaviek', n: 37, cat: 'manazment', src: 'Prednáška 7',
  q: 'Ako na zber a spracovanie požiadaviek?',
  widget: 'sorter',
  wdata: {
    prompt: 'Ktorá technika zberu požiadaviek je opísaná?',
    cats: ['Rozhovor / otázky', 'Pozorovanie', 'Analýza dokumentov / systémov', 'Prototypovanie', 'Workshop'],
    items: [
      ['Analytik sedí deň vedľa účtovníčky a zapisuje si, čo robí', 1], ['Spýtaš sa vedúceho: „Čo by ste považovali za úspech projektu?“', 0], ['Prečítaš si internú smernicu o fakturácii', 2],
      ['Ukážeš klikateľný návrh obrazoviek a sleduješ reakcie', 3], ['Pol dňa so zástupcami všetkých oddelení pri jednom stole, zosúladenie požiadaviek', 4], ['Preskúmaš, čo vie starý systém, ktorý sa má nahradiť', 2], ['Hodinový osobný rozhovor s kľúčovým používateľom', 0]
    ]
  },
  quiz: [
    { q: 'Čo sú „context-free“ otázky?', o: ['Otvorené otázky nezávislé od konkrétneho riešenia', 'Otázky bez odpovede', 'Otázky na programovací jazyk', 'Otázky v dotazníku s áno/nie'], c: 0 },
    { q: 'Prečo je dôležité pozorovanie používateľov?', o: ['Ľudia často nevedia presne opísať, ako naozaj pracujú', 'Je najlacnejšie', 'Nahrádza všetky ostatné techniky', 'Vyžaduje ho ISO 9001'], c: 0 }
  ],
  follow: { q: 'Čo je validácia požiadaviek?', a: 'Overenie, že požiadavky naozaj vyjadrujú potreby zákazníka a sú úplné, konzistentné, jednoznačné a overiteľné – napr. review špecifikácie so zákazníkom alebo prototyp. Je to prvý krok zabezpečenia kvality v projekte.' },
  see: ['manazment-specifikacie', 'dokumentacia-poziadaviek', 'qa-specifikacia', 'prototypovanie', 'vyvojovy-tim']
},
{
  id: 'zaciatok-navrhu', n: 38, cat: 'manazment', src: 'Prednáška 7, 8',
  q: 'Ako začíname s návrhom?',
  widget: 'flow',
  wdata: { layout: 'chain', steps: [['Požiadavky', 'Východisko každého návrhového rozhodnutia; sledujeme ich (requirements tracking).'], ['Prototyp nejasných častí', 'Overí riziko alebo vyjasní požiadavku – pomáha aj RE.'], ['Architektúra', 'Moduly a ich zodpovednosti podľa potrieb zákazníka (CRC: Class – Responsibility – Collaborators).'], ['Príručky a rozhrania', 'Návrh UI, rozhraní na okolité systémy a štruktúry používateľských príručiek.'], ['Servis a údržba', 'Ako sa bude systém nasadzovať, monitorovať, opravovať a meniť.'], ['Modulový návrh', 'Detailný návrh modulov: meno, zodpovednosť, spolupracovníci, rozhrania, limity (prednáška 8).']] },
  quiz: [
    { q: 'Na čom musí návrh vždy stáť?', o: ['Na požiadavkách', 'Na zvolenom frameworku', 'Na počte vývojárov', 'Na odhade LOC'], c: 0 },
    { q: 'Čo obsahuje CRC karta?', o: ['Triedu, zodpovednosť a spolupracovníkov', 'Cenu, riziko, čas', 'Kód, revíziu, commit', 'Customer, Requirement, Contract'], c: 0 }
  ],
  follow: { q: 'Prečo myslieť na údržbu už pri návrhu?', a: 'Údržba je najdlhšia a často najdrahšia fáza životného cyklu. Rozhodnutia v architektúre (modularita, rozhrania, nízka väzba) určujú, koľko budú stáť budúce zmeny.' },
  see: ['manazment-specifikacie', 'manazment-navrhu', 'dokumentacia-poziadaviek']
},
{
  id: 'qa-specifikacia', n: 39, cat: 'manazment', src: 'Prednáška 7',
  q: 'Zabezpečenie kvality vo fázach špecifikácie a skorého návrhu',
  widget: 'sorter',
  wdata: {
    cats: ['Inšpekcia (proces)', 'Review (výstup)', 'Korekcia (zmena)'],
    items: [
      ['Kontrola, či analytik dodržal postup a šablónu pri písaní špecifikácie', 0], ['Kontrola, či sa na workshope vypočuli všetci stakeholderi, ako stanovuje proces', 0], ['Kontrola rozpracovanej verzie dokumentu počas práce', 0],
      ['Tím a zákazník spolu prejdú hotový dokument špecifikácie požiadaviek', 1], ['Posúdenie finálneho zoznamu use cases pred odovzdaním', 1],
      ['Doplnenie chýbajúcej požiadavky do dokumentu po review', 2], ['Zmena postupu zberu požiadaviek, lebo inšpekcia zistila, že sa vynechal jeden útvar', 2]
    ]
  },
  quiz: [
    { q: 'Čo kontroluje inšpekcia podľa prednášky?', o: ['Proces – či sa všetko robí tak, ako má', 'Iba finálny kód', 'Iba výstupné dokumenty', 'Spokojnosť zákazníka'], c: 0 },
    { q: 'Čo je korekcia?', o: ['Zmena v procese alebo dokumente na základe inšpekcie či review', 'Test opravenej chyby', 'Odhad nákladov', 'Odovzdanie systému'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi verifikáciou a validáciou požiadaviek?', a: '<b>Validácia</b>: sú to tie správne požiadavky, ktoré zákazník potrebuje? <b>Verifikácia</b>: je dokument požiadaviek správne napísaný – konzistentný, úplný, podľa šablóny? Pri špecifikácii je dôležitejšia validácia, pri návrhu verifikácia.' },
  see: ['manazment-specifikacie', 'qa-navrh', 'qa-testovanie', 'ameise']
},
{
  id: 'dokumentacia-poziadaviek', n: 40, cat: 'manazment', src: 'Prednáška 7',
  q: 'Dokumentácia požiadaviek',
  widget: 'mgmt', wdata: { hl: [[2, 0]] },
  quiz: [
    { q: 'Aká je šablóna user story?', o: ['Ako <rola> chcem <cieľ>, aby <prínos>', 'Trieda – Zodpovednosť – Spolupracovníci', 'Ak – Potom – Inak', 'Vstup – Spracovanie – Výstup'], c: 0 },
    { q: 'Ktoré UML diagramy prednáška uvádza pri požiadavkách?', o: ['Use case, sekvenčný, aktivít', 'Nasadenia a komponentov', 'Iba diagram tried', 'Ganttov diagram'], c: 0 },
    { q: 'Výhoda formálnych metód?', o: ['Presnosť a možnosť dokazovať správnosť', 'Ľahko im rozumie každý zákazník', 'Sú najrýchlejšie na napísanie', 'Netreba ich udržiavať'], c: 0 }
  ],
  follow: { q: 'Ktorú formu by si zvolil pre bankový systém a ktorú pre startup?', a: 'Banka: šablónová špecifikácia, use case diagramy, tabuľky pravidiel, pri kritických častiach aj formálne metódy – kvôli audítorom a zmluvám. Startup: user stories s akceptačnými kritériami a prototypy – rýchla zmena je dôležitejšia ako úplná dokumentácia.' },
  see: ['zber-poziadaviek', 'dokumentacia-navrhu', 'dokumentacia-testov']
},
{
  id: 'vyvojovy-tim', n: 41, cat: 'manazment', src: 'Prednáška 7, 8, 11',
  q: 'Vývojový tím',
  widget: 'sorter',
  wdata: {
    prompt: 'Ktorú rolu (prednáška 11) člen tímu práve zastáva?',
    cats: ['Reportér', 'Detektív', 'Diagnostik', 'Indiánsky skaut', 'Zjednodušovateľ', 'Organizátor'],
    items: [
      ['Na stretnutí objektívne zapisuje, čo zákazník povedal, bez vlastných interpretácií', 0], ['Zisťuje, kto a prečo zmenil požiadavku bez schválenia', 1], ['Z chybových hlásení určí, že skutočnou príčinou je zlý formát dátumu', 2],
      ['Ako prvý ide do nového oddelenia zákazníka a hľadá, kde sú politické mínové polia', 3], ['Rozloží zložitý účtovný proces na päť jednoduchých krokov a vysvetlí ich tímu', 4], ['Naplánuje poradie workshopov a zodpovedá za to, že prebehnú', 5]
    ]
  },
  quiz: [
    { q: 'Čo sú soft skills?', o: ['Komunikácia, medziľudské zručnosti, spolupráca, osobnostné črty („EQ“)', 'Znalosť programovacích jazykov', 'Absolvované certifikáty', 'Rýchlosť písania na klávesnici'], c: 0 },
    { q: 'Ktorá rola hľadá skutočnú príčinu problému na základe skúseností?', o: ['Diagnostik', 'Reportér', 'Sochár', 'Organizátor'], c: 0 }
  ],
  follow: { q: 'Ako by si motivoval tím a hodnotil výkon?', a: 'Podľa Lipmana: stanoviť <b>jasné, merateľné ciele</b>, aby hodnotenie bolo fakt, nie debata; riešiť konflikty priamo; vidieť veci očami ostatných. Hodnotenie napr. radarovým grafom (odborný rast, povedomie o tíme, tímová práca) a retrospektívy.' },
  see: ['zakaznik', 'hodnotenie-timu', 'povedomie-timu', 'zber-poziadaviek']
},
{
  id: 'zakaznik', n: 42, cat: 'manazment', src: 'Prednáška 1, 5, 7, 8',
  q: 'Zákazník a jeho roly',
  widget: 'mgmt', wdata: { hl: [[4, 0], [4, 1]] },
  quiz: [
    { q: 'Prečo sa „čas zákazníka“ uvádza vo financovaní projektu?', o: ['Lebo účasť na rozhovoroch, workshopoch a testoch stojí jeho ľudí čas', 'Lebo zákazník platí hodinovú mzdu tímu', 'Nie je to náklad', 'Kvôli DPH'], c: 0 },
    { q: 'Čo vyjadruje „apetít zákazníka“ FP(m+1) ≈ FP(m) × 1,01?', o: ['Rozsah požiadaviek rastie približne o 1 % mesačne', 'Zákazník platí o 1 % viac', 'Chybovosť klesá o 1 %', 'Tím rastie o 1 %'], c: 0 },
    { q: 'Ako nazýva DAD širšiu skupinu „zákazníkov“?', o: ['Stakeholderi', 'Product Owneri', 'Sponzori', 'Používatelia'], c: 0 }
  ],
  follow: { q: 'Ako by si zvládol zákazníka, ktorý neustále pridáva požiadavky?', a: 'Dohodnúť <b>proces zmien</b> (change requests, ich odhad a schválenie), priorizovať (MoSCoW), pri pevnom termíne vymeniť niečo za niečo, a zmeny premietnuť do odhadu (FPA/COCOMO). Prednáška X: dohodnite sa so zákazníkom, ako sa bude riešiť scope creep.' },
  see: ['vyvojovy-tim', 'akceptacne-testovanie', 'dad', 'kto-meria-uspesnost']
},
{
  id: 'manazment-financii', n: 43, cat: 'manazment', src: 'Prednáška 7, 8, X',
  q: 'Manažment financií',
  widget: 'mgmt', wdata: { hl: [[6, 0], [6, 1], [6, 2]] },
  quiz: [
    { q: 'Ktoré štyri položky financovania uvádza prednáška?', o: ['Platy, čas zákazníka, SW/HW náklady, vedľajšie náklady', 'Dane, odvody, poistenie, nájom', 'Iba platy', 'Licencie, servery, káva, školenia'], c: 0 },
    { q: 'Koľko percent času sú podľa prednášky X ľudia reálne produktívni?', o: ['Približne 80 %', '100 %', '50 %', '95 %'], c: 0 }
  ],
  follow: { q: 'Ako z COCOMO dostaneš peniaze?', a: 'COCOMO dá úsilie v <b>osobo-mesiacoch</b>. Vynásobíš ho priemernou mesačnou cenou človeka (mzda + odvody + réžia) a pripočítaš SW/HW, vedľajšie náklady a rezervu. Napr. 91 PM × 5 000 € ≈ 455 000 € + ostatné.' },
  see: ['manazment-hw', 'basic-cocomo', 'fpa-postup', 'ameise']
},
{
  id: 'manazment-hw', n: 44, cat: 'manazment', src: 'Prednáška 7, 8, 8b',
  q: 'Manažment hardvéru a iných hmotných zdrojov',
  widget: 'mgmt', wdata: { hl: [[5, 0], [5, 1], [5, 2]] },
  quiz: [
    { q: 'Ktoré štyri oblasti SW/HW zdrojov uvádza prednáška 7?', o: ['Administrácia, vývoj, úložisko, servis a údržba', 'Procesor, pamäť, disk, sieť', 'Analýza, návrh, kód, test', 'Nákup, predaj, prenájom, leasing'], c: 0 },
    { q: 'Čo pribudne k úložisku vo fáze vývoja?', o: ['Správa verzií a databázy', 'Akceptačné testy', 'Zber požiadaviek', 'Retrospektíva'], c: 0 }
  ],
  follow: { q: 'Prečo je správa verzií hmotný zdroj, ktorý treba riadiť?', a: 'Je to infraštruktúra (server, licencie, zálohy, prístupové práva), bez ktorej tím nemôže spolupracovať ani robiť release engineering. Výpadok alebo strata dát zastaví celý projekt.' },
  see: ['manazment-financii', 'manazment-navrhu', 'manazment-testovania']
},
{
  id: 'manazment-navrhu', n: 45, cat: 'manazment', src: 'Prednáška 8',
  q: 'Manažment návrhu a implementácie',
  widget: 'mgmt', wdata: { hl: [[0, 1]] },
  quiz: [
    { q: 'Ktoré činnosti riadi manažér vo fáze vývoja podľa prednášky 8?', o: ['Systémový návrh, modulový návrh, kódovanie, integrácia', 'Zber požiadaviek a akceptačný test', 'Iba kódovanie', 'Strategy, design, transition'], c: 0 },
    { q: 'Čo patrí ku kódovaniu podľa prednášky?', o: ['Generovanie kódu (MDA), písanie, ukladanie, verzionovanie a tímová práca, verifikácia', 'Workshopy so zákazníkom', 'Formálna verifikácia celého systému', 'Radarové grafy'], c: 0 }
  ],
  follow: { q: 'Prečo je pri návrhu dôležité sledovanie požiadaviek (requirements tracking)?', a: 'Aby každá požiadavka mala v návrhu a kóde svoje miesto (nič nechýba) a každý kus návrhu mal dôvod v požiadavke (nič navyše). Pri zmene požiadavky hneď vidíme, ktoré moduly a testy treba upraviť.' },
  see: ['zaciatok-navrhu', 'qa-navrh', 'dokumentacia-navrhu', 'zmeny-evolucia']
},
{
  id: 'qa-navrh', n: 46, cat: 'manazment', src: 'Prednáška 8',
  q: 'Zabezpečenie kvality vo fázach návrhu a implementácie',
  widget: 'mgmt', wdata: { hl: [[1, 1]] },
  quiz: [
    { q: 'Akú otázku kladie verifikácia?', o: ['Are we building the product right?', 'Are we building the right product?', 'Is the customer happy?', 'Is the project on budget?'], c: 0, e: '„Building the right product“ je validácia.' },
    { q: 'Čo je „simulácia“ v zmysle prednášky 8?', o: ['Simulovanie prevádzky systému v rôznych prostrediach – testovanie programátorom', 'Hra AMEISE', 'Výpočet COCOMO', 'Formálny dôkaz'], c: 0 },
    { q: 'Na čo slúži dokumentácia vývoja z pohľadu QA?', o: ['Ako vstup pre testovanie', 'Len pre zákazníka', 'Na nič, v agile sa nerobí', 'Na výpočet FP'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi QA vo fáze špecifikácie a vo fáze vývoja?', a: 'Pri špecifikácii dominuje <b>validácia</b> (sú to správne požiadavky?), pri vývoji <b>verifikácia</b> (zodpovedá návrh/kód požiadavkám?) a pribúda <b>simulácia</b> – testovanie programátorom. Review, inšpekcie a korekcie sú v oboch.' },
  see: ['qa-specifikacia', 'qa-testovanie', 'cc-vseobecne', 'manazment-navrhu']
},
{
  id: 'dokumentacia-navrhu', n: 47, cat: 'manazment', src: 'Prednáška 8',
  q: 'Dokumentácia návrhu a implementácie',
  widget: 'mgmt', wdata: { hl: [[2, 1]] },
  quiz: [
    { q: 'Ktorý UML diagram ukazuje, na akom hardvéri beží ktorá časť systému?', o: ['Diagram nasadenia', 'Diagram tried', 'Use case diagram', 'Diagram aktivít'], c: 0 },
    { q: 'Aké dva druhy zdrojového kódu prednáška uvádza?', o: ['Generovaný a ručne písaný', 'Kompilovaný a interpretovaný', 'Otvorený a zatvorený', 'Testovací a produkčný'], c: 0 }
  ],
  follow: { q: 'Je zdrojový kód dostatočná dokumentácia?', a: 'Pre detaily áno (čistý kód, komentáre, testy), ale nepovie <b>prečo</b> bolo zvolené dané riešenie ani ako systém vyzerá ako celok. Na to treba architektonické diagramy a rozhodnutia.' },
  see: ['dokumentacia-poziadaviek', 'dokumentacia-testov', 'manazment-navrhu']
},
{
  id: 'zmeny-evolucia', n: 48, cat: 'manazment', src: 'Prednáška 2, 7, 8, 8b',
  q: 'Ako na zmeny a evolúciu?',
  widget: 'mgmt', wdata: { hl: [[3, 0], [3, 1], [3, 2]] },
  quiz: [
    { q: 'Ktoré tri zdroje zmien uvádzajú prednášky?', o: ['Korekcie, evolúcia zo sebahodnotenia, evolúcia zo spätnej väzby zákazníka', 'Bugy, featury, refaktoring', 'Zákazník, šéf, tester', 'Strategy, design, transition'], c: 0 },
    { q: 'Čo podľa prednášky určuje testovaciu stratégiu?', o: ['Plán vydaní (release plan)', 'Počet LOC', 'Farba UI', 'CMMI úroveň'], c: 0 },
    { q: 'Čo je back-to-back testovanie?', o: ['Porovnanie výstupov dvoch verzií komponentu pri rovnakých vstupoch', 'Testovanie dvoch testerov naraz', 'Opakovanie toho istého testu dvakrát', 'Test zálohy'], c: 0 }
  ],
  follow: { q: 'Prečo je pri evolúcii dôležitý regresný test?', a: 'Každá zmena môže neúmyselne pokaziť nezmenené časti systému. Regresné testy (ideálne automatizované, napr. z TDD) overia, že všetko, čo fungovalo predtým, funguje aj po zmene.' },
  see: ['regresny-test', 'retest', 'retrospektiva', 'manazment-navrhu']
}
);
