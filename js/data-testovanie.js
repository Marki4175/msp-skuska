(function () {
var LEVELS = {
  prompt: 'Na ktorej úrovni testovania platí toto tvrdenie? (prednáška 8b)',
  cats: ['Test modulov', 'Integračný test', 'Systémový test', 'Akceptačný test'],
  items: [
    ['Ostatné moduly sa nahrádzajú mockmi, systémové volania stubmi', 0, 'izolovaný modul'], ['V centre pozornosti sú programové jednotky', 0], ['Generovanie unit testov, kontrola limitov modulu', 0],
    ['Bez mockov modulov, systémové volania ešte môžu byť stubované', 1], ['V centre pozornosti je interakcia modulov', 1], ['Verifikácia a validácia návrhu modulov a systému', 1],
    ['Bez mockov aj bez stubov, testuje sa interakcia s prostredím', 2], ['V centre pozornosti je systém v jeho prostredí', 2], ['Validácia návrhu systému', 2],
    ['Black box, reálne dáta v databáze', 3], ['V centre pozornosti je používateľ', 3], ['Výstupom sú správy o použiteľnosti a požiadavky na zmeny', 3]
  ]
};
var RR = {
  cats: ['Retest (konfirmačný)', 'Regresný test'],
  items: [
    ['Test TC-17 minule zlyhal, vývojár chybu opravil – spúšťaš TC-17 znova', 0], ['Overuješ, či oprava chyby #42 naozaj funguje', 0], ['Spúšťaš iba testy, ktoré pri poslednom behu zlyhali', 0],
    ['Po pridaní novej funkcie spúšťaš celú sadu testov aj pre staré funkcie', 1], ['Aktualizovala sa verzia databázy – overuješ, že nič neprestalo fungovať', 1], ['Po oprave chyby v module A testuješ aj nezmenené moduly B a C', 1], ['Nočný automatický beh všetkých testov po každom commite', 1]
  ]
};

QUESTIONS.push(
{
  id: 'manazment-testovania', n: 49, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Manažment testovania',
  lead: 'Manažér riadi <b>štyri úrovne testovania</b> – <b>moduly, integrácia, systém, akceptácia</b> – a k tomu <b>kvalitu, dokumentáciu a evolúciu</b> a zdroje (<b>ľudia, SW, HW, peniaze</b>). Testovanie má vlastný životný cyklus a stratégiu odvodenú od plánu vydaní.',
  analogy: 'kontrola auta vo fabrike: najprv každá súčiastka (moduly), potom zostavy – motor s prevodovkou (integrácia), celé auto na skúšobnej dráhe (systém) a nakoniec skúšobná jazda zákazníka (akceptácia).',
  outline: [
    'Činnosti: <b>test modulov → integračný → systémový → akceptačný</b>.',
    'Každá úroveň má iné zameranie: jednotka → interakcia modulov → systém v prostredí → používateľ.',
    'Životný cyklus testu: plánovanie a riadenie → analýza a návrh testov → implementácia a vykonanie → vyhodnotenie a reporting → uzavretie.',
    'Testy vychádzajú z požiadaviek (flowdown, V-model); kvalita sa hodnotí na každej úrovni.',
    'Dokumentácia: reporty podľa šablón, test evaluation report; zmeny: retest, regresia, back-to-back.',
    'Ľudia: reportér, detektív, vyšetrovateľ, diagnostik, hodnotiteľ, tester, kóder; SW/HW: administrácia, vývoj a beh testov, úložisko; financie ako v iných fázach.'
  ],
  speech: [
    'Manažment testovania má podľa prednášky rovnakú štruktúru ako špecifikácia a vývoj. Činnosti sú štyri úrovne testovania: <b>test modulov, integračný test, systémový test a akceptačný test</b>. Ku každej manažér rieši <b>kvalitu, dokumentáciu a evolúciu</b> a <b>zdroje</b>.',
    'Úrovne sa líšia zameraním: test modulov sa sústreďuje na <b>programové jednotky</b> izolované mockmi, integračný na <b>interakciu modulov</b>, systémový na <b>systém v jeho prostredí</b> bez mockov a stubov a akceptačný na <b>používateľa</b> – je to black box s reálnymi dátami. Testovanie má vlastný <b>životný cyklus</b>: plánovanie, analýza a návrh testov, implementácia a vykonanie, vyhodnotenie a reporting a uzavretie. Testy vychádzajú z požiadaviek – každej úrovni požiadaviek zodpovedá úroveň testov, ako vo V-modeli.',
    'K zdrojom: v tíme sú potrebné roly <b>reportér, detektív, vyšetrovateľ, diagnostik, hodnotiteľ, tester a kóder</b>. Zo SW a HW zdrojov administrácia, <b>vývoj a beh testov</b> a úložisko so správou verzií. A pri zmenách platí, že <b>plán vydaní určuje testovaciu stratégiu</b> – každé vydanie potrebuje retest a regresné testy.'
  ],
  widget: 'vmodel',
  quiz: [
    { q: 'Aké sú štyri úrovne testovania z prednášky 8b?', o: ['Moduly, integrácia, systém, akceptácia', 'Unit, smoke, load, security', 'Alfa, beta, gama, delta', 'Red, green, refactor, deploy'], c: 0 },
    { q: 'Ktoré roly prednáška uvádza pre testovanie?', o: ['Reportér, detektív, vyšetrovateľ, diagnostik, hodnotiteľ, tester, kóder', 'Product Owner a Scrum Master', 'Sponzor a audítor', 'Iba tester'], c: 0 }
  ],
  follow: { q: 'Prečo je tester „detektív“ a „diagnostik“?', a: 'Detektív odhaľuje fakty – kde a za akých podmienok chyba vzniká. Diagnostik na základe skúseností určí <b>príčinu</b>. Reportér ju potom objektívne opíše v správe o chybe, aby ju vývojár vedel zopakovať.' },
  see: ['testovanie-modulov', 'integracne-testovanie', 'testovanie-systemu', 'akceptacne-testovanie', 'v-model']
},
{
  id: 'testovanie-modulov', n: 50, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Testovanie modulov',
  lead: '<b>Samostatné testy každého podsystému/modulu</b>: kontrola mena, implementácie zodpovednosti a rozhraní na spolupracovníkov. Ostatné moduly sa <b>mockujú</b>, systémové volania <b>stubujú</b>. V centre sú <b>programové jednotky</b>.',
  analogy: 'skúška jedného motora na stolici – namiesto auta je pripojený len simulátor plynového pedála a záťaže, aby si vedel, že ak niečo zlyhá, je to motor.',
  outline: [
    'Samostatné testy pre každý modul; kontrola <b>mena</b>, <b>implementácie zodpovednosti</b>, <b>rozhraní k spolupracovníkom</b> (prepojenie na CRC).',
    'Viac komunikácie a zložité rozhrania → <b>mockovanie</b> ostatných modulov, <b>stubovanie</b> systémových volaní.',
    '<b>Generovanie unit testov</b>; v centre pozornosti <b>programové jednotky</b>.',
    '<b>Kontrola limitov</b> funkcionality a prevádzky modulu (hraničné hodnoty).',
    'Výstup: <b>správy z testov modulov</b>.',
    'QA: test modulov = <b>kvalita modulu a kódu</b>; pokrytie (CC → počet ciest), TDD.',
    'Robí ho typicky vývojár; biela skrinka.'
  ],
  speech: [
    'Testovanie modulov, alebo unit testovanie, je najnižšia úroveň. Každý podsystém či modul sa testuje <b>samostatne</b>. Prednáška hovorí, čo sa kontroluje: <b>meno</b>, či modul <b>implementuje svoju zodpovednosť</b> a či správne funguje voči <b>rozhraniam svojich spolupracovníkov</b> – teda presne to, čo sme mali na CRC karte.',
    'Keďže moduly spolu veľa komunikujú a majú zložité rozhrania, aby sme otestovali modul izolovane, <b>ostatné moduly nahradíme mockmi</b> a <b>systémové volania stubmi</b>. Vďaka tomu vieme, že keď test zlyhá, chyba je v testovanom module. Unit testy sa často <b>generujú</b> nástrojmi a v centre pozornosti sú <b>programové jednotky</b>. Kontrolujú sa aj <b>limity</b> modulu – hraničné hodnoty jeho funkcionality a prevádzky. Výstupom sú <b>správy z testov modulov</b>.',
    'Z pohľadu kvality test modulov hodnotí <b>kvalitu modulu a kódu</b>. Robí ho väčšinou sám vývojár ako testovanie bielej skrinky; cyklomatická zložitosť mu napovie, koľko testov potrebuje, a v agilnom prostredí to dobre podporuje TDD.'
  ],
  widget: 'sorter', wdata: LEVELS,
  quiz: [
    { q: 'Čo sa robí s ostatnými modulmi pri teste modulu?', o: ['Nahradia sa mockmi', 'Použijú sa reálne', 'Vypnú sa celé testy', 'Testujú sa súčasne'], c: 0 },
    { q: 'Akú kvalitu hodnotí test modulov?', o: ['Kvalitu modulu a kódu', 'Biznis hodnotu systému', 'Kvalitu konfigurácií prostredia', 'Spokojnosť používateľa'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi mockom a stubom?', a: '<b>Stub</b> len vracia pripravené odpovede (napr. systémové volanie vráti pevný čas). <b>Mock</b> navyše overuje, či a ako bol volaný (správne parametre, počet volaní) – nahrádza spolupracujúci modul a kontroluje interakciu.' },
  see: ['integracne-testovanie', 'tdd', 'cc-vseobecne', 'manazment-testovania']
},
{
  id: 'integracne-testovanie', n: 51, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Integračné testovanie',
  lead: 'Testuje <b>interakciu modulov</b>: <b>žiadne mocky modulov</b>, ale systémové volania ešte môžu byť <b>stubované</b>; testuje sa aj databáza. Cieľ: <b>verifikácia a validácia návrhu modulov a systému</b> – kvalita <b>rozhraní</b>.',
  analogy: 'motor už otestovaný na stolici pripojíš k reálnej prevodovke a skúsiš, či si „rozumejú“ – ale auto ešte nie je na ceste.',
  outline: [
    '<b>Bez mockov pre moduly</b> – spolupracujú skutočné moduly.',
    '<b>Systémové volania môžu byť stubované</b> (prostredie ešte nie je reálne).',
    '<b>Testovanie databázy</b>.',
    'V centre: <b>interakcia modulov</b> (rozhrania, dátové toky).',
    '<b>Verifikácia a validácia</b> návrhu modulov a systému (architektúra – V-model).',
    'Výstup: <b>správy z integračných testov</b>; QA = kvalita rozhraní a ich implementácií.',
    'Stratégie: zhora nadol, zdola nahor, sendvič, big bang.'
  ],
  speech: [
    'Integračné testovanie nasleduje po teste modulov. Rozdiel je, že teraz <b>nepoužívame mocky modulov</b> – skutočné moduly spolupracujú navzájom. <b>Systémové volania však ešte môžu byť stubované</b>, lebo ešte netestujeme systém v reálnom prostredí. Pridáva sa aj <b>testovanie databázy</b>.',
    'V centre pozornosti je <b>interakcia modulov</b> – či si moduly správne posielajú dáta, či sedia rozhrania, typy, poradie volaní a ošetrenie chýb. Prednáška hovorí, že ide o <b>verifikáciu a validáciu návrhu modulov a systému</b> – vo V-modeli je to pár k architektonickému návrhu. Z pohľadu kvality integračný test hodnotí <b>kvalitu rozhraní a ich implementácií</b>. Výstupom sú <b>správy z integračných testov</b>.',
    'V praxi sa integruje postupne, napríklad <b>zhora nadol</b> so stubmi nižších vrstiev, <b>zdola nahor</b> s ovládačmi, alebo kombináciou. Opakom je „big bang“, keď sa všetko spojí naraz – vtedy sa však veľmi ťažko hľadá, ktoré rozhranie chybu spôsobilo.'
  ],
  widget: 'sorter', wdata: LEVELS,
  quiz: [
    { q: 'Čo je v centre pozornosti integračného testu?', o: ['Interakcia modulov', 'Programové jednotky', 'Používateľ', 'Systém v prostredí'], c: 0 },
    { q: 'Ktoré tvrdenie platí pre integračný test?', o: ['Bez mockov modulov, systémové volania môžu byť stubované', 'Bez mockov aj stubov', 'Všetky moduly sú mockované', 'Black box s reálnymi dátami'], c: 0 }
  ],
  follow: { q: 'Prečo je „big bang“ integrácia riskantná?', a: 'Keď sa spoja všetky moduly naraz a niečo zlyhá, je ťažké lokalizovať, ktoré rozhranie je chybné. Postupná integrácia pridáva moduly po jednom, takže chyba je zvyčajne v poslednom pridanom rozhraní.' },
  see: ['testovanie-modulov', 'testovanie-systemu', 'v-model']
},
{
  id: 'testovanie-systemu', n: 52, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Testovanie systému',
  lead: 'Celý systém <b>v jeho prostredí</b>: <b>žiadne mocky ani stuby</b>, testuje sa databáza a <b>interakcia s prostredím</b>. Cieľ: <b>validácia návrhu systému</b> – kvalita <b>prispôsobenia prostrediu a konfigurácií</b>.',
  analogy: 'celé auto ide na skúšobnú dráhu – v daždi, v zime, s plnou záťažou – ešte bez zákazníka.',
  outline: [
    '<b>Bez mockov modulov a bez stubov systémových volaní</b>.',
    'Testovanie databázy a <b>interakcie s prostredím</b> (OS, sieť, iné systémy, HW).',
    'V centre: <b>systém v jeho prostredí</b>.',
    '<b>Validácia návrhu systému</b> (pár k systémovej špecifikácii vo V-modeli).',
    'Aj nefunkčné vlastnosti: výkon, záťaž, bezpečnosť, spoľahlivosť, inštalácia.',
    'Výstup: <b>správy zo systémových testov</b>; QA = kvalita prispôsobenia prostrediu, kvalita konfigurácií.',
    'Často nezávislý testovací tím.'
  ],
  speech: [
    'Systémové testovanie overuje <b>celý integrovaný systém v jeho prostredí</b>. Oproti integračnému testu už <b>nepoužívame ani mocky modulov, ani stuby systémových volaní</b> – všetko je skutočné. Testuje sa databáza a hlavne <b>interakcia s prostredím</b>: operačným systémom, sieťou, inými systémami a hardvérom.',
    'Prednáška hovorí, že v centre pozornosti je <b>systém v jeho prostredí</b> a cieľom je <b>validácia návrhu systému</b> – vo V-modeli je to pár k systémovej špecifikácii. Okrem funkčných požiadaviek sa tu typicky testujú aj <b>nefunkčné vlastnosti</b> – výkon a záťaž, bezpečnosť, spoľahlivosť, inštalácia a konfigurácia. Výstupom sú <b>správy zo systémových testov</b>.',
    'Z pohľadu kvality systémový test hodnotí <b>kvalitu prispôsobenia prostrediu a kvalitu konfigurácií</b>. Často ho robí nezávislý testovací tím, nie samotní vývojári, aby bol pohľad objektívny. Je to posledná úroveň, ktorú robí dodávateľ, predtým než systém otestuje zákazník v akceptačnom teste.'
  ],
  widget: 'sorter', wdata: LEVELS,
  quiz: [
    { q: 'Čo platí pre systémový test?', o: ['Žiadne mocky ani stuby, testuje sa interakcia s prostredím', 'Moduly sú mockované', 'Testuje ho výhradne zákazník', 'Testuje sa iba jedna trieda'], c: 0 },
    { q: 'Akú kvalitu hodnotí systémový test?', o: ['Prispôsobenie prostrediu a kvalitu konfigurácií', 'Kvalitu kódu modulu', 'Biznis hodnotu', 'Kvalitu rozhraní medzi dvoma triedami'], c: 0 }
  ],
  follow: { q: 'Aký je rozdiel medzi systémovým a akceptačným testom?', a: 'Systémový test robí <b>dodávateľ</b> a overuje systém voči <b>špecifikácii</b> v prostredí. Akceptačný test robí <b>zákazník/používateľ</b> ako black box s reálnymi dátami a overuje, či systém spĺňa jeho <b>potreby</b> – je to validácia celého systému.' },
  see: ['integracne-testovanie', 'akceptacne-testovanie', 'cleanroom']
},
{
  id: 'akceptacne-testovanie', n: 53, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Akceptačné testovanie',
  lead: '<b>Bez pohľadu dovnútra (black box)</b>, s <b>reálnymi dátami</b>, testuje sa <b>interakcia používateľa</b>. V centre je <b>používateľ</b>, cieľom <b>validácia systému</b> a <b>odhad biznis hodnoty</b>. Výstupom sú <b>správy o použiteľnosti a požiadavky na zmeny</b>.',
  analogy: 'preberanie bytu od developera – nezaujíma ťa, ako sú vedené rúrky, ale či tečie voda, zatvárajú sa okná a dá sa v byte bývať. Podľa toho ho prevezmeš, alebo nie.',
  outline: [
    '<b>Black box</b> – žiadny pohľad do vnútra.',
    '<b>Reálne dáta</b> v databáze.',
    'Testuje sa <b>interakcia používateľa</b>; v centre je <b>používateľ</b>.',
    '<b>Validácia systému</b> – „staviame správny produkt?“ (pár k požiadavkám zákazníka vo V-modeli).',
    'Výstup: <b>správy o použiteľnosti</b> a <b>požiadavky na zmeny</b> (change requests).',
    'QA: <b>kvalita systému, odhad a validácia biznis hodnoty</b>.',
    'Rozhoduje o prevzatí – AMEISE: zákazník produkt pre chybovosť odmietol; varianty alfa/beta testy.'
  ],
  speech: [
    'Akceptačné testovanie je posledná úroveň a robí ho <b>zákazník alebo používatelia</b>. Prednáška ho charakterizuje takto: <b>žiadny pohľad dovnútra</b>, teda čistý black box; <b>reálne dáta v databáze</b>; testuje sa <b>interakcia používateľa</b> so systémom a v centre pozornosti je <b>používateľ</b>.',
    'Cieľom je <b>validácia systému</b> – overenie, že sme postavili <b>správny produkt</b>, ktorý zákazník naozaj potrebuje, nielen produkt podľa špecifikácie. Vo V-modeli je to pár k požiadavkám zákazníka. Z pohľadu kvality akceptačný test hodnotí <b>kvalitu celého systému</b> a slúži na <b>odhad a validáciu biznis hodnoty</b>.',
    'Výstupom nie sú len prešlo / neprešlo, ale <b>správy o použiteľnosti</b> a <b>požiadavky na zmeny</b>, ktoré idú do ďalšej evolúcie systému. Akceptačný test zároveň rozhoduje o <b>prevzatí produktu</b>. V AMEISE to bolo vidieť jasne: zákazník urobil akceptačný test, zistil viac chýb na KLOC, ako dovoľovala zmluva, a produkt odmietol.'
  ],
  widget: 'sorter', wdata: LEVELS,
  quiz: [
    { q: 'Kto je v centre pozornosti akceptačného testu?', o: ['Používateľ', 'Programová jednotka', 'Rozhranie modulov', 'Operačný systém'], c: 0 },
    { q: 'Čo je výstupom akceptačného testu podľa prednášky?', o: ['Správy o použiteľnosti a požiadavky na zmeny', 'Unit test report', 'Diagram nasadenia', 'Odhad COCOMO'], c: 0 }
  ],
  follow: { q: 'Prečo sa v akceptačnom teste používajú reálne dáta?', a: 'Lebo testovacie dáta nikdy nepokryjú všetky zvláštnosti skutočnej prevádzky (objemy, nečakané hodnoty, historické záznamy). Zákazník potrebuje istotu, že systém funguje s jeho dátami.' },
  see: ['testovanie-systemu', 'zakaznik', 'ameise', 'poziadavky-pri-testovani']
},
{
  id: 'poziadavky-pri-testovani', n: 54, cat: 'testovanie', src: 'Prednáška 7, 8b',
  q: 'Využitie požiadaviek pri testovaní',
  lead: '<b>Flowdown of requirements</b>: požiadavky sa rozkladajú zhora nadol – <b>stakeholder → systém → subsystém → komponent</b> – a <b>každej úrovni zodpovedá test</b>, ktorý ju overuje. Požiadavky sú zdrojom testovacích prípadov a meradlom pokrytia.',
  analogy: 'nákupný zoznam ako kontrolný zoznam – každú položku, ktorú si si napísal, pri pokladni odškrtneš. Čo nie je na zozname, nevieš skontrolovať.',
  outline: [
    'Obrázok „flowdown of requirements“: <b>požiadavky stakeholderov ↔ test stakeholderov</b> (validácia systému).',
    '<b>Systémové požiadavky ↔ systémový test</b> (verifikácia aj validácia).',
    '<b>Subsystémové požiadavky ↔ subsystémový test</b>; <b>komponentové ↔ komponentový test</b>; požiadavky sa <b>alokujú komponentom</b>.',
    'Z požiadaviek → <b>testovacie prípady</b> (akceptačné kritériá, use case scenáre).',
    '<b>Sledovateľnosť</b> (traceability matrix): požiadavka ↔ návrh ↔ kód ↔ test → pokrytie požiadaviek testami.',
    'Testy sa plánujú už pri špecifikácii (V-model); TMM úroveň 2: testovacie prípady založené na požiadavkách.'
  ],
  speech: [
    'Požiadavky sú najdôležitejší vstup pre testovanie – test vlastne overuje, či systém spĺňa požiadavky. Prednáška to ukazuje na obrázku <b>„flowdown of requirements“</b>. Na ľavej strane sa požiadavky <b>rozkladajú zhora nadol</b>: požiadavky stakeholderov sa premietnu do systémových požiadaviek, tie do subsystémových a tie do požiadaviek na komponenty – <b>požiadavky sa alokujú komponentom</b>.',
    'Na pravej strane má každá úroveň svoj test. <b>Test stakeholderov validuje systém</b> voči požiadavkám stakeholderov. <b>Systémový test</b> systém <b>verifikuje aj validuje</b> voči systémovým požiadavkám. Ďalej subsystémové a komponentové testy. Je to v podstate V-model z pohľadu požiadaviek.',
    'Prakticky to znamená: z každej požiadavky odvodíme <b>testovacie prípady</b> – napríklad z akceptačných kritérií user story alebo zo scenárov prípadu použitia. Udržujeme <b>sledovateľnosť</b>, teda maticu, ktorá spája požiadavku s návrhom, kódom a testami, a vďaka nej meriame <b>pokrytie požiadaviek testami</b> a pri zmene požiadavky vieme, ktoré testy upraviť. Testy plánujeme už pri špecifikácii. V modeli TMM je práve testovanie založené na požiadavkách znakom úrovne 2.'
  ],
  widget: 'vmodel',
  quiz: [
    { q: 'Čo vyjadruje „flowdown of requirements“?', o: ['Rozklad požiadaviek z úrovne stakeholderov až na komponenty, s testom pre každú úroveň', 'Tok dát v databáze', 'Postupné rušenie požiadaviek', 'Poradie šprintov'], c: 0 },
    { q: 'Na čo slúži matica sledovateľnosti?', o: ['Spája požiadavky s návrhom, kódom a testami – meria pokrytie', 'Počíta COCOMO', 'Zobrazuje fan-in a fan-out', 'Plánuje dovolenky'], c: 0 }
  ],
  follow: { q: 'Čo sa stane, keď požiadavka nie je overiteľná (napr. „systém má byť rýchly“)?', a: 'Nedá sa k nej napísať test. Preto už pri validácii požiadaviek treba žiadať merateľné formulácie – „odozva do 2 s pri 1 000 používateľoch“ – inak sa v akceptačnom teste nedá rozhodnúť, či je splnená.' },
  see: ['v-model', 'akceptacne-testovanie', 'tmm', 'dokumentacia-poziadaviek']
},
{
  id: 'qa-testovanie', n: 55, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Zabezpečenie kvality vo fáze testovania',
  lead: 'Každá úroveň testu meria inú kvalitu: <b>test modulov → kvalita modulu a kódu</b>, <b>integračný → kvalita rozhraní a ich implementácií</b>, <b>systémový → kvalita prispôsobenia prostrediu a konfigurácií</b>, <b>akceptačný → kvalita systému a biznis hodnota</b>. Navyše treba <b>verifikovať a validovať samotné testy</b>.',
  analogy: 'kontrola kvality v pekárni: múka (modul), cesto (spojenie surovín), chlieb z pece v reálnych podmienkach (systém), chuť zákazníka (akceptácia) – a občas treba skontrolovať aj samotnú váhu, či váži správne (test testov).',
  outline: [
    '<b>Test modulov</b> = kvalita modulu a kódu.',
    '<b>Integračný test</b> = kvalita rozhraní a ich implementácií.',
    '<b>Systémový test</b> = kvalita prispôsobenia prostrediu, kvalita konfigurácií.',
    '<b>Akceptačný test</b> = kvalita systému, odhad a validácia biznis hodnoty.',
    '<b>Verifikácia a validácia testov</b> – sú testy správne napísané a testujú to, čo majú? (review testov, pokrytie, mutačné testy).',
    'Metriky: počet a závažnosť chýb, pokrytie, hustota chýb (chyby/KLOC), trend nájdených chýb; TMM hodnotí zrelosť testovania.'
  ],
  speech: [
    'Prednáška pri testovaní pekne priraďuje každej úrovni, <b>akú kvalitu meria</b>. <b>Test modulov</b> hodnotí <b>kvalitu modulu a kódu</b>. <b>Integračný test</b> hodnotí <b>kvalitu rozhraní a ich implementácií</b>. <b>Systémový test</b> hodnotí <b>kvalitu prispôsobenia prostrediu a kvalitu konfigurácií</b>. A <b>akceptačný test</b> hodnotí <b>kvalitu celého systému</b> a slúži na <b>odhad a validáciu biznis hodnoty</b>.',
    'Piaty bod je menej samozrejmý: <b>verifikácia a validácia samotných testov</b>. Testy sú tiež softvér a môžu byť chybné – môžu testovať niečo iné, než majú, alebo prechádzať aj pri chybnom kóde. Preto sa robí review testov, meria sa pokrytie a kontroluje sa, či testy pokrývajú požiadavky.',
    'Kvalitu vo fáze testovania vyjadrujeme metrikami: počet a závažnosť nájdených chýb, hustota chýb na KLOC – ako v AMEISE –, pokrytie kódu a požiadaviek a trend nájdených chýb v čase. A to, ako zrelý je celý testovací proces organizácie, hodnotí model <b>TMM</b>.'
  ],
  widget: 'mgmt', wdata: { hl: [[1, 2]] },
  quiz: [
    { q: 'Akú kvalitu hodnotí integračný test?', o: ['Kvalitu rozhraní a ich implementácií', 'Kvalitu kódu modulu', 'Biznis hodnotu', 'Kvalitu konfigurácií'], c: 0 },
    { q: 'Prečo treba verifikovať a validovať aj testy?', o: ['Testy môžu byť chybné alebo testovať niečo iné, než majú', 'Kvôli licencii', 'Lebo testy sa nedajú spustiť', 'Netreba'], c: 0 }
  ],
  follow: { q: 'Ako zistíš, či sú tvoje testy dobré?', a: 'Review testov, meranie pokrytia kódu a požiadaviek, a napr. <b>mutačné testovanie</b> – zámerne vložíš chybu do kódu a pozrieš, či ju testy odhalia. Ak nie, testy sú slabé.' },
  see: ['qa-navrh', 'qa-specifikacia', 'tmm', 'manazment-testovania']
},
{
  id: 'dokumentacia-testov', n: 56, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Dokumentácia k testovaniu',
  lead: '<b>Reporty podľa šablón</b>, vizuálna a textová dokumentácia „ako predtým, ale s predponou test“ (testovací plán, testovacie prípady, test CRC/UML…) a <b>test evaluation report</b>. Na rozdiel od návrhu je <b>dôležitá aj v agilných prístupoch</b> (TDD, XP).',
  analogy: 'lekárske vyšetrenie – plán vyšetrení, záznam každého merania a výsledná správa s diagnózou. Bez záznamov by nikto nevedel, čo sa už skontrolovalo.',
  outline: [
    '<b>Reporty podľa šablón</b> (napr. IEEE 829): testovací plán, špecifikácia návrhu testov, testovacie prípady, procedúry, log, správa o incidente.',
    'Vizuálna a textová: <b>„ako predtým, ale s predponou/príponou test“</b> – testovacie use cases, sekvenčné diagramy testov…',
    'Správy z každej úrovne: modulov, integračné, systémové, <b>správy o použiteľnosti a change requesty</b> z akceptácie.',
    '<b>Test evaluation report</b> – súhrnné vyhodnotenie (čo sa testovalo, výsledky, otvorené chyby, odporúčanie).',
    '<b>Dôležitá aj v agile</b>: v TDD a XP sú automatizované testy živou dokumentáciou.',
    'Slúži pre retest/regresiu, audit, hodnotenie kvality a zlepšovanie procesu.'
  ],
  speech: [
    'Pri testovaní sa dokumentujú hlavne <b>reporty podľa šablón</b>. Typická sada podľa štandardu IEEE 829 je: <b>testovací plán</b>, špecifikácia návrhu testov, <b>testovacie prípady</b> a procedúry, <b>log</b> z vykonania testov a <b>správy o incidentoch</b>, teda chybách.',
    'Prednáška hovorí, že vizuálna a textová dokumentácia je <b>„ako predtým, ale s predponou test“</b> – teda tie isté formy ako pri požiadavkách a návrhu, len zamerané na testy: testovacie scenáre, testovacie diagramy, tabuľky testovacích dát. Každá úroveň produkuje svoje správy – z testov modulov, integračné, systémové a z akceptácie správy o použiteľnosti a požiadavky na zmeny. Na konci vzniká <b>test evaluation report</b>, súhrnné vyhodnotenie testovania s odporúčaním, či je systém pripravený na nasadenie.',
    'Dôležitý rozdiel oproti dokumentácii požiadaviek a návrhu: dokumentácia testov je <b>dôležitá aj v agilných prístupoch</b>, ako TDD a XP. Tam sú automatizované testy samotné najlepšou, vždy aktuálnou dokumentáciou správania systému, a sú základom regresného testovania.'
  ],
  widget: 'mgmt', wdata: { hl: [[2, 2]] },
  quiz: [
    { q: 'Čím sa dokumentácia testov líši od dokumentácie návrhu z pohľadu agile?', o: ['Je dôležitá aj v agilných prístupoch (TDD, XP)', 'V agile sa vôbec nerobí', 'Robí ju len zákazník', 'Nie je žiadny rozdiel'], c: 0 },
    { q: 'Čo je test evaluation report?', o: ['Súhrnné vyhodnotenie testovania s výsledkami a odporúčaním', 'Zoznam testerov', 'Odhad počtu testov podľa FP', 'Unit test jednej metódy'], c: 0 }
  ],
  follow: { q: 'Čo by mala obsahovať dobrá správa o chybe?', a: 'Kroky na zopakovanie, očakávaný a skutočný výsledok, prostredie a verziu, závažnosť a prioritu, prílohy (log, screenshot). Tester tu hrá rolu <b>reportéra</b> – objektívne, bez interpretácií.' },
  see: ['dokumentacia-navrhu', 'tdd', 'manazment-testovania']
},
{
  id: 'retest', n: 57, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Retest',
  lead: '<b>Retest = konfirmačné testovanie</b>: znova sa spustia <b>testovacie prípady, ktoré naposledy zlyhali</b>, aby sa <b>overil úspech opravy</b>.',
  analogy: 'mechanik opravil brzdy – pri preberaní auta skúsiš znova práve brzdy, či už brzdia.',
  outline: [
    'Synonymum: <b>konfirmačné (confirmation) testovanie</b>.',
    'Spúšťajú sa <b>testy, ktoré pri poslednom behu zlyhali</b>.',
    'Cieľ: <b>overiť úspešnosť nápravného opatrenia</b> (opravy chyby).',
    'Rovnaké kroky, dáta a prostredie ako pri pôvodnom teste.',
    'Rozdiel od regresného testu: retest overuje <b>opravené miesto</b>, regresný test <b>nezmenené časti</b>.',
    'Po retestovaní zvyčajne nasleduje regresný test (oprava mohla pokaziť niečo iné).'
  ],
  speech: [
    'Retest sa inak nazýva <b>konfirmačné testovanie</b>. Prednáška ho definuje ako testovanie, ktoré spúšťa <b>testovacie prípady, ktoré pri poslednom spustení zlyhali</b>, aby sa <b>overil úspech nápravných opatrení</b>.',
    'Postup je jednoduchý: tester nájde chybu, zapíše ju, vývojár ju opraví a označí ako opravenú. Tester potom spustí <b>ten istý test</b> – s rovnakými krokmi, dátami a v rovnakom prostredí – a potvrdí, že teraz prechádza. Až vtedy sa chyba môže uzavrieť. Ak test znova zlyhá, chyba sa vracia vývojárovi a cyklus sa opakuje – a počet takýchto návratov je zároveň užitočná metrika kvality opráv.',
    'Dôležité je odlíšiť retest od <b>regresného testu</b>. Retest sa pozerá na <b>miesto, ktoré sme opravovali</b> – funguje oprava? Regresný test sa pozerá na <b>nezmenené časti</b> – nepokazila oprava niečo iné? Preto v praxi po úspešnom reteste spravidla nasleduje regresný test. Oba patria podľa prednášky k tomu, ako sa pri testovaní vysporiadať so zmenami.'
  ],
  widget: 'sorter', wdata: RR,
  quiz: [
    { q: 'Ktoré testy sa spúšťajú pri reteste?', o: ['Tie, ktoré pri poslednom behu zlyhali', 'Všetky testy celého systému', 'Iba nové testy', 'Iba akceptačné testy'], c: 0 },
    { q: 'Aký je cieľ retestu?', o: ['Overiť úspešnosť opravy', 'Nájsť chyby v nezmenených častiach', 'Zmerať výkon', 'Odhadnúť úsilie'], c: 0 }
  ],
  follow: { q: 'Stačí po oprave chyby len retest?', a: 'Nie. Retest potvrdí, že oprava funguje, ale oprava mohla zaviesť novú chybu inde. Preto treba aj <b>regresný test</b> – aspoň dotknutých oblastí, ideálne automatizovanú sadu.' },
  see: ['regresny-test', 'zmeny-evolucia', 'dokumentacia-testov']
},
{
  id: 'regresny-test', n: 58, cat: 'testovanie', src: 'Prednáška 8b',
  q: 'Regresný test',
  lead: '<b>Testovanie už predtým otestovaného programu po zmene</b>, aby sa overilo, že v <b>nezmenených častiach</b> neboli zmenou zavedené alebo odkryté chyby. Robí sa pri zmene <b>softvéru alebo jeho prostredia</b>.',
  analogy: 'v byte vymeníš rozvádzač – potom skontroluješ nielen nové ističe, ale aj to, či ešte svieti v kuchyni, ide práčka a chladnička.',
  outline: [
    'Testovanie <b>predtým otestovaného</b> programu po modifikácii.',
    'Cieľ: v <b>nezmenených oblastiach</b> neboli zavedené ani odkryté chyby v dôsledku zmeny.',
    'Spúšťa sa pri zmene <b>softvéru</b> aj jeho <b>prostredia</b> (OS, knižnice, databáza).',
    'Regresná sada sa <b>automatizuje</b> (TDD, CI – nočné behy); výber testov podľa rizika a dopadu.',
    'Rozdiel od retestu: retest = opravené miesto, regresia = zvyšok systému.',
    'Pri evolúcii: release plán určuje testovaciu stratégiu; back-to-back testy porovnávajú verzie.'
  ],
  speech: [
    'Regresný test je podľa prednášky <b>testovanie predtým otestovaného programu po jeho modifikácii</b>, aby sa zabezpečilo, že v <b>nezmenených oblastiach</b> softvéru neboli v dôsledku zmien <b>zavedené alebo odkryté chyby</b>. Robí sa vždy, keď sa zmení <b>softvér alebo jeho prostredie</b> – napríklad nová verzia operačného systému, knižnice alebo databázy.',
    'Prečo je potrebný? Softvér je previazaný – zmena v jednom module môže cez rozhrania ovplyvniť iné, alebo môže odkryť chybu, ktorá tam bola, ale doteraz sa neprejavila. „Regresia“ znamená, že sa niečo, čo fungovalo, vrátilo do horšieho stavu.',
    'Keďže sa regresné testy opakujú pri každej zmene, oplatí sa ich <b>automatizovať</b> – v agilnom vývoji ich prirodzene vytvára TDD a spúšťa kontinuálna integrácia, napríklad každú noc. Pri veľkých sadách vyberáme testy podľa rizika a dopadu zmeny. Treba ho odlíšiť od <b>retestu</b>: retest overuje opravené miesto, regresný test zvyšok systému. Prednáška tiež hovorí, že <b>plán vydaní určuje testovaciu stratégiu</b> – každé vydanie potrebuje regresný test.'
  ],
  widget: 'sorter', wdata: RR,
  quiz: [
    { q: 'Kedy sa robí regresný test?', o: ['Pri zmene softvéru alebo jeho prostredia', 'Iba pred prvým vydaním', 'Iba keď test zlyhal', 'Nikdy pri zmene prostredia'], c: 0 },
    { q: 'Na ktoré časti sa regresný test zameriava?', o: ['Na nezmenené časti systému', 'Iba na opravené miesto', 'Iba na dokumentáciu', 'Iba na nové funkcie'], c: 0 }
  ],
  follow: { q: 'Ako by si zvládol regresné testovanie pri veľkom systéme a malom čase?', a: 'Automatizovať (CI), priorizovať podľa rizika a podľa toho, čoho sa zmena dotýka (analýza dopadu, sledovateľnosť), a celú sadu spúšťať pravidelne (nočné behy), kritické testy pri každom commite.' },
  see: ['retest', 'tdd', 'zmeny-evolucia']
}
);
})();
