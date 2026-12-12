// Náčrty k otázkam – kreslí ich js/nacrt.js. Každá otázka = pole častí.
(function () {
var G = '#16a34a', R = '#dc2626', O = '#d97706', B = '#2563eb', P = '#7c3aed', T = '#0891b2', Y = '#ca8a04';

var LEVELS_HEAD = ['', 'Moduly', 'Integrácia', 'Systém', 'Akceptácia'];
var LEVELS_ROWS = [
  ['Ostatné moduly', 'mock', 'skutočné', 'skutočné', 'skutočné'],
  ['Systémové volania', 'stub', 'stub', 'reálne', 'reálne'],
  ['Dáta', 'testovacie', 'test. DB', 'test. DB', 'reálne'],
  ['V centre', 'jednotka', 'interakcia', 'prostredie', 'používateľ'],
  ['Kto / ako', 'vývojár, biela skr.', 'vývojári', 'nezávislý tím', 'zákazník, black box']
];
var V_PAIRS = [
  ['Požiadavky zákazníka', 'Akceptačný test', 'validácia'],
  ['Systémová špecifikácia', 'Systémový test'],
  ['Architektúra', 'Integračný test'],
  ['Návrh modulov', 'Test modulov', 'verifikácia']
];

window.NACRTY = {

// ===== METRIKY =====
'kto-meria-uspesnost': [
  { t: 'hub', center: 'Úspech projektu', items: [['Zákazník', 'hodnota, akceptačný test'], ['Manažment', 'termín, rozpočet, zisk'], ['Tím', 'kvalita, chyby, poučenie'], ['Používatelia', 'použiteľnosť, spoľahlivosť']],
    cap: 'Každý meria iným metrom → treba <b>metriky</b>' },
  { t: 'cards', title: 'Klasická definícia úspechu', items: [['Termín'], ['Rozpočet'], ['Funkcionalita'], ['Kvalita']] }
],
'co-je-metrika': [
  { t: 'flow', items: [['Entita', 'program, proces, človek'], ['Atribút', 'veľkosť, zložitosť…'], ['Metrika', 'pravidlo m: X → R'], ['Číslo', 'napr. 1 200 LOC']],
    cap: 'empirický svet → formálny svet (čísla)' },
  { t: 'cards', title: 'Skupiny', items: [['Veľkosť', 'LOC'], ['Efektivita', 'čas behu'], ['Spoľahlivosť', 'MTTF'], ['Ľudia', 'roky praxe']] }
],
'dve-triedy-metrik': [
  { t: 'tree', root: 'SW metriky', rootNote: 'Sommerville', kids: [
    ['Produktové', ['<b>externé</b> – vidí používateľ', '<b>interné</b> – vidí tím'], 'čo sme vyrobili', B],
    ['Procesné', ['úsilie', 'produktivita', 'kvalita (chyby)', 'čas, náklady'], 'ako sme to robili', O]
  ] }
],
'co-je-meranie': [
  { t: 'flow', items: [['Reálny svet', 'entita + atribút'], ['Meranie', 'pozorovanie + stupnica'], ['Čísla', 'vzťahy zachované']],
    cap: 'Fenton: zobrazenie empirického sveta do formálneho' },
  { t: 'cards', title: 'Prečo meriame', items: [['Exploračne', 'objaviť nové javy'], ['Hypotézy', 'overiť ich'], ['Riadenie', 'aplikovať modely, odhad']] }
],
'matematicka-notacia': [
  { t: 'formula', f: 'm : X → R⁺', parts: [['X', 'programy, moduly…'], ['R⁺', 'kladné racionálne čísla']] },
  { t: 'cards', items: [['1. Definovaná', 'pre každé x ∈ X'], ['2. Nezáporná', 'm(x) ≥ 0'], ['3. Subaditívna', 'm(x₁ ∪ x₂) ≤ m(x₁) + m(x₂)']],
    cap: 'CC je dokonca aditívna: m(x₁ ∪ x₂) = m(x₁) + m(x₂)' }
],
'externe-metriky': [
  { t: 'hub', center: 'Vidí používateľ', items: [['Nespoľahlivosť', 'chyby/KLOC, MTTF'], ['Funkcionalita', '% AFP'], ['Výkon', 'rýchlosť, pamäť'], ['Použiteľnosť', 'ľahko sa naučiť'], ['Cena', 'nákup, prevádzka']],
    cap: 'merajú sa až na <b>hotovom</b> produkte' }
],
'interne-metriky': [
  { t: 'hub', center: 'Vidí len tím', items: [['Veľkosť', 'LOC, triedy, metódy'], ['Zložitosť', 'CC, Halstead, fan-in/out'], ['Štýl', 'konvencie kódu']] },
  { t: 'flow', items: [['Interné', 'skoro, automaticky', B], ['predpovedajú'], ['Externé', 'neskoro, na hotovom', O]], arrows: ['', ''] }
],
'metriky-projektu': [
  { t: 'cards', items: [['Úsilie', 'osobo-mesiace'], ['Produktivita', 'úlohy za deň'], ['Kvalita', 'chyby podľa závažnosti'], ['Odchýlky', 'termín, rozpočet']] },
  { t: 'flow', items: [['Projekt', 'zbierame metriky'], ['Historické dáta'], ['Lepší odhad', 'ďalšieho projektu']], cap: 'počas projektu → proces, po projekte → projekt' }
],
'loc': [
  { t: 'code', code: 'for (i = 0; i &lt; 100; ++i) printf("hello"); /* komentár */' },
  { t: 'cards', items: [['LOC-phy = 1', 'fyzické riadky'], ['LOC-log = 2', 'príkazy (for, printf)'], ['LOC-com = 1', 'komentáre']] },
  { t: 'vs', a: ['+ Výhody', ['jednoduché', 'automatické', 'vstup do COCOMO'], G], b: ['− Nevýhody', ['závisí od jazyka', 'až po napísaní kódu', 'odmeňuje ukecaný kód'], R], mid: '' }
],
'cc-vseobecne': [
  { t: 'formula', f: 'V(G) = e − n + 2p', parts: [['e', 'hrany'], ['n', 'uzly'], ['p', 'súvislé komponenty']], cap: 'skratka: <b>počet rozhodnutí + 1</b> = počet nezávislých ciest = min. počet testov' },
  { t: 'scale', items: [['1–10', 'nízke riziko', G, 2], ['11–20', 'stredné', Y, 2], ['21–50', 'vysoké', O, 3], ['50+', 'netestovateľné', R, 2]], cap: 'McCabe 1976 – odporúča max. <b>10</b> na modul' }
],
'cc-sekvencia': [
  { t: 'graph', w: 400, h: 160, max: 380, nodes: { a: [200, 28, '1'], b: [200, 128, '2'] }, edges: [['a', 'b']],
    labels: [[230, 33, 'príkaz A'], [230, 133, 'príkaz B']] },
  { t: 'formula', f: 'V = 1 − 2 + 2 = 1', parts: [['e', '1'], ['n', '2'], ['p', '1']], cap: '1 cesta → 1 test, akokoľvek dlhá sekvencia' }
],
'cc-vetvenie': [
  { t: 'graph', w: 400, h: 230, max: 420, nodes: { c: [200, 28, '1'], t: [110, 115, '2'], e: [290, 115, '3'], j: [200, 202, '4'] },
    edges: [['c', 't'], ['c', 'e'], ['t', 'j'], ['e', 'j']],
    labels: [[228, 24, 'if (podmienka)'], [82, 120, 'then', '', 'end'], [318, 120, 'else'], [228, 207, 'spojenie'], [140, 62, 'true', 'acc', 'end'], [262, 62, 'false', 'acc']] },
  { t: 'formula', f: 'V = 4 − 4 + 2 = 2', cap: '2 cesty → 2 testy (true / false)' }
],
'cc-cyklus': [
  { t: 'graph', w: 400, h: 210, max: 420, nodes: { c: [170, 40, '1'], b: [170, 160, '2'], x: [310, 40, '3'] },
    edges: [['c', 'b'], ['b', 'c', -55, 'back'], ['c', 'x']],
    labels: [[170, 12, 'while (podmienka)', '', 'middle'], [196, 165, 'telo cyklu'], [310, 78, 'za cyklom', '', 'middle'], [92, 104, 'späť', 'acc', 'end']] },
  { t: 'formula', f: 'V = 3 − 3 + 2 = 2', cap: 'rovnako ako if – podmienka cyklu je rozhodnutie' }
],
'fan-in-fan-out': [
  { t: 'graph', w: 460, h: 240, max: 480, nodes: { a: [90, 35, 'A'], b: [210, 35, 'B'], c: [330, 35, 'C'], m: [210, 125, 'M', null, 'hl'], x: [140, 210, 'X'], y: [280, 210, 'Y'] },
    edges: [['a', 'm'], ['b', 'm'], ['c', 'm'], ['m', 'x'], ['m', 'y']],
    labels: [[300, 112, 'fan-in(M) = 3', 'acc'], [300, 132, 'volajú ma A, B, C'], [300, 160, 'fan-out(M) = 2', 'acc'], [300, 180, 'volám X, Y']] },
  { t: 'formula', f: 'HK = dĺžka × (fan-in × fan-out)²', cap: 'veľký fan-in aj fan-out → zlá dekompozícia' }
],

// ===== ODHAD =====
'fpa-princip': [
  { t: 'flow', items: [['Špecifikácia', 'požiadavky'], ['Funkčné body', 'funkčná veľkosť'], ['Odhad', 'úsilie, cena, LOC']],
    cap: 'ako <b>m²</b> pri dome – nezávislé od jazyka, známe <b>skoro</b>' },
  { t: 'cards', title: 'Kedy pomôže', items: [['Pred projektom', 'rozsah, zdroje, riziká'], ['Počas', 'functional creep'], ['Po', 'benchmarking, údržba']] }
],
'fpa-postup': [
  { t: 'flow', items: [['UFP', '5 typov × váha'], ['VAF', '0,65 + ΣF/100'], ['AFP', 'UFP × VAF'], ['LOC', 'AFP × LOC/FP'], ['COCOMO', 'E, D, P']] },
  { t: 'table', head: ['', 'jednoduché', 'priemerné', 'zložité'], rows: [['Vstupy', 3, 4, 6], ['Výstupy', 4, 5, 7], ['Dopyty', 3, 4, 6], ['Interné súbory', 7, 10, 15], ['Externé rozhrania', 5, 7, 10]],
    cap: '14 charakteristík × 0–5 → VAF od 0,65 do 1,35' }
],
'cocomo-81': [
  { t: 'formula', f: ['E = a · KLOC<sup>b</sup>', 'D = c · E<sup>d</sup>', 'P = E / D'], parts: [['E', 'osobo-mesiace'], ['D', 'mesiace'], ['P', 'ľudia']] },
  { t: 'steps', items: [['Basic', 'len veľkosť'], ['Intermediate', '+ 15 faktorov'], ['Detailed', '+ po fázach']], cap: 'vyššie = presnejšie' },
  { t: 'cards', items: [['Organický', 'malý skúsený tím', G], ['Polo-oddelený', 'stredný, zmiešaný', O], ['Vnorený', 'tesné obmedzenia', R]] }
],
'cocomo-ii': [
  { t: 'flow', items: [['Application Composition', 'prototypy, objektové body'], ['Early Design', 'FP, málo faktorov'], ['Post-architecture', '17 násobiteľov']], cap: 'čím ďalej v projekte, tým presnejší model' },
  { t: 'formula', f: ['PM = A · Size<sup>E</sup> · ΠEM', 'E = B + 0,01 · ΣSF'] },
  { t: 'cards', title: '5 faktorov škály (menia exponent)', items: [['PREC', 'precedentnosť'], ['FLEX', 'flexibilita'], ['RESL', 'riziká'], ['TEAM', 'tím'], ['PMAT', 'zrelosť']] }
],

// ===== MODELY =====
'code-and-fix': [
  { t: 'cycle', center: 'kým to „funguje“', items: [['Napíš kód'], ['Otestuj / použi'], ['Oprav']], cap: 'žiadne požiadavky ani návrh → štruktúra sa každou opravou <b>zhoršuje</b>' }
],
'vodopad': [
  { t: 'cascade', items: [['Požiadavky'], ['Analýza'], ['Návrh'], ['Kódovanie'], ['Testovanie'], ['Prevádzka']], cap: 'výstup fázy = dokument = vstup ďalšej · zákazník vidí produkt až na konci' }
],
'vylepseny-vodopad': [
  { t: 'cascade', back: true, items: [['Predbežný návrh', 'nové – pred analýzou', O], ['Analýza'], ['Návrh'], ['Kódovanie'], ['Testovanie'], ['Prevádzka']], cap: '↩ = spätná väzba medzi fázami' },
  { t: 'cards', items: [['Do it twice', 'pilotná verzia'], ['Review', 'predbežné, kritické, akceptačné'], ['Dokumentácia'], ['Zákazník', 'zapojený']] }
],
'up': [
  { t: 'table', heat: true, head: ['', 'Inception', 'Elaboration', 'Construction', 'Transition'], rows: [
    ['Biznis modelovanie', 3, 2, 1, 0], ['Požiadavky', 2, 3, 1, 0], ['Analýza a návrh', 1, 3, 2, 0], ['Implementácia', 0, 1, 3, 1], ['Test', 0, 1, 3, 2], ['Nasadenie', 0, 0, 1, 3]],
    cap: '„hump chart“ – disciplíny bežia súčasne, mení sa len intenzita' },
  { t: 'flow', items: [['Inception', 'vízia'], ['Elaboration', 'architektúra'], ['Construction', 'budovanie'], ['Transition', 'nasadenie']], cap: 'každá fáza = iterácie + míľnik' }
],
'cleanroom': [
  { t: 'flow', dir: 'v', items: [['Formálna špecifikácia', '+ prevádzkový profil'], ['Inkrement', 'štruktúrovaný program'], ['Formálna verifikácia', 'dôkaz, žiadne unit testy', B], ['Štatistický test', 'nezávislý tím, podľa profilu', O], ['Certifikácia', 'spoľahlivosť (MTTF)', G]],
    cap: 'chyby nepredchádzame hľadaním, ale <b>prevenciou</b>' }
],
'v-model': [
  { t: 'vshape', pairs: V_PAIRS, bottom: 'Kód', cap: 'každá úroveň vľavo má svoj test vpravo · testy sa <b>plánujú už vľavo</b>' }
],
'spiralovy-model': [
  { t: 'quad', items: [['1. Ciele', 'alternatívy, obmedzenia'], ['2. Riziká', 'prototypy, simulácie', R], ['4. Plán', 'ďalšie kolo, review'], ['3. Vývoj', 'a overenie produktu']], center: '↻ každé kolo väčšie',
    cap: 'polomer = náklady, uhol = postup · riadený <b>rizikami</b>' }
],

// ===== AGILNÉ =====
'scrum': [
  { t: 'flow', items: [['Product backlog', 'PO priorizuje'], ['Sprint planning'], ['Sprint', '1–4 týždne, daily 15 min'], ['Inkrement'], ['Review + Retro']], loop: 'ďalší sprint' },
  { t: 'cards', title: 'Roly', items: [['Product Owner', 'čo a v akom poradí'], ['Scrum Master', 'proces, prekážky'], ['Tím', '3–9, samoorganizovaný']] }
],
'rad': [
  { t: 'flow', items: [['Plánovanie požiadaviek', 'workshopy'], ['User design ⇄ Konštrukcia', 'prototypy, používateľ hodnotí'], ['Cutover', 'test, dáta, školenie']], cap: 'Martin 1991 – rýchlo, malé tímy, timeboxing → z neho DSDM' }
],
'dsdm': [
  { t: 'flow', items: [['Štúdie', 'uskutočniteľnosť + biznis'], ['Funkčný model ↻'], ['Návrh a budovanie ↻'], ['Implementácia']] },
  { t: 'vs', a: ['Tradične', ['funkcie <b>pevné</b>', 'čas a cena sa menia'], O], b: ['DSDM', ['čas a cena <b>pevné</b>', 'funkcie sa menia'], G], mid: '→' },
  { t: 'cards', title: 'MoSCoW', items: [['Must', '', R], ['Should', '', O], ['Could', '', B], ['Won’t', '', '#64748b']] }
],
'xp': [
  { t: 'vs', a: ['Driver', ['píše kód', 'drží klávesnicu']], b: ['Navigator', ['kontroluje', 'premýšľa o smere']], mid: '⇄', cap: 'párové programovanie – role sa striedajú' },
  { t: 'cards', title: 'Praktiky XP', items: [['TDD'], ['CI'], ['Malé releasy'], ['Refaktoring'], ['Kolektívny kód'], ['40 h týždeň'], ['Zákazník na mieste']] }
],
'tdd': [
  { t: 'cycle', center: 'test-first', items: [['Red', 'test zlyhá', R], ['Green', 'najjednoduchší kód', G], ['Refactor', 'vylepši, testy prechádzajú', B]] }
],
'fdd': [
  { t: 'flow', items: [['1. Celkový model'], ['2. Zoznam funkcií'], ['3. Plán', 'podľa funkcií'], ['4. Návrh', 'podľa funkcie', O], ['5. Budovanie', 'podľa funkcie', O]], loop: 'kroky 4–5 pre každú funkciu',
    cap: 'feature: „vypočítaj súčet predaja“ – max ~2 týždne' }
],
'prototypovanie': [
  { t: 'cards', items: [['Throwaway', 'postav, pouč sa, zahoď'], ['Evolučné', 'dorastie na systém'], ['Inkrementálne', 'kúsky sa spoja'], ['Extrémne', 'web: statické → simul. → reálne']] },
  { t: 'vs', a: ['Horizontálny', ['celé UI', 'bez logiky', 'široký a plytký']], b: ['Vertikálny', ['jedna funkcia', 'cez všetky vrstvy', 'úzky a hlboký']] }
],
'dad': [
  { t: 'flow', items: [['Inception', 'začiatok'], ['Construction', 'tu je Scrum', O], ['Transition', 'nasadenie']], cap: 'DAD pokrýva <b>celý</b> cyklus – Scrum len stred' },
  { t: 'hub', center: 'DAD = hybrid', items: [['Scrum'], ['XP'], ['UP'], ['Kanban'], ['Lean'], ['Agile Modeling']] }
],
'povedomie-timu': [
  { t: 'rings', items: [['Komunita', 'ako prispieť komunite?'], ['Podnik', 'ako pomôcť organizácii?'], ['Tím', 'ako pomôcť tímu?'], ['Ja', 'ako byť najlepším ja?']] }
],

// ===== MANAŽMENT =====
'ameise': [
  { t: 'flow', items: [['Plán', 'FPA, COCOMO'], ['Najmi ľudí'], ['Zadávaj úlohy', 'špec., review, návrh, kód, test'], ['Deliver'], ['Zákazník hodnotí']] },
  { t: 'cards', title: 'Ciele QS200', items: [['225 000 €'], ['9 mesiacov'], ['≥ 95 % AFP'], ['≤ 12 chýb/KLOC']] }
],
'manazment-specifikacie': [
  { t: 'flow', items: [['Analýza', 'doména, problém'], ['Špecifikácia', 'RE, vyjednávanie'], ['FPA → odhad'], ['Začiatok návrhu', 'prototypy']] },
  { t: 'cards', title: 'Popri tom stále', items: [['QA', 'validácia, review'], ['Dokumentácia', 'CRC, UML, stories'], ['Zdroje', 'ľudia, HW, peniaze']] }
],
'zber-poziadaviek': [
  { t: 'vs', a: ['Zber', ['rozhovory', 'dotazníky, workshopy', 'pozorovanie', 'prototypy, scenáre']], b: ['Spracovanie', ['analýza, modely', 'priorizácia (MoSCoW)', 'špecifikácia', 'validácia, zmeny']], mid: '→' }
],
'zaciatok-navrhu': [
  { t: 'flow', items: [['Požiadavky'], ['Prototypy'], ['Architektúra', 'moduly + zodpovednosti'], ['Rozhrania', 'a príručky'], ['Modulový návrh']], cap: 'na údržbu myslieť od začiatku' },
  { t: 'crc', name: 'Objednávka', resp: ['spočíta sumu', 'overí sklad'], collab: ['Zákazník', 'Sklad'] }
],
'qa-specifikacia': [
  { t: 'vs', a: ['Inšpekcia', ['kontroluje <b>PROCES</b>', 'robí sa to správne?']], b: ['Review', ['kontroluje <b>VÝSTUP</b>', 'napr. špecifikácia']] },
  { t: 'flow', items: [['Validácia požiadaviek', 'úplné, konzistentné?'], ['Nález'], ['Korekcia', 'zmena procesu / dokumentu']], cap: 'chyba z požiadaviek nájdená neskoro = najdrahšia' }
],
'dokumentacia-poziadaviek': [
  { t: 'code', code: 'Ako <b>študent</b> chcem <b>vidieť rozvrh</b>, aby som <b>stihol prednášku</b>.\n✓ akceptačné kritérium: rozvrh sa načíta do 2 s' },
  { t: 'cards', items: [['SRS', 'šablóny IEEE 830'], ['CRC karty'], ['Formálne', 'Z, VDM, B'], ['UML', 'use case, aktivity'], ['Text, tabuľky']] }
],
'vyvojovy-tim': [
  { t: 'vs', a: ['Soft skills', ['komunikácia', 'spolupráca', 'osobnosť (EQ)']], b: ['Hard skills', ['odborné zručnosti', 'kvalifikácia', 'katalóg DISCO']], mid: '+' },
  { t: 'cards', title: 'Roly', items: [['Reportér'], ['Detektív'], ['Diagnostik'], ['Skaut'], ['Skladač puzzle'], ['Kóder'], ['Tester']] }
],
'zakaznik': [
  { t: 'hub', center: 'Zákazník', items: [['Sponzor', 'platí'], ['Zdroj požiadaviek'], ['Používateľ'], ['Akceptačný tester'], ['Spätná väzba']] },
  { t: 'formula', f: 'FP(m+1) ≈ FP(m) × 1,01', cap: 'apetít zákazníka – rozsah rastie ~1 % mesačne' }
],
'manazment-financii': [
  { t: 'flow', items: [['FPA'], ['LOC'], ['COCOMO', 'osobo-mesiace'], ['× sadzba'], ['Rozpočet']], cap: 'potom sledovať <b>plán vs. skutočnosť</b>' },
  { t: 'cards', items: [['Platy'], ['Čas zákazníka'], ['SW / HW'], ['Vedľajšie', 'cesty, licencie']] }
],
'manazment-hw': [
  { t: 'hub', center: 'Hmotné zdroje', items: [['Administrácia', 'riadenie, komunikácia'], ['Vývoj', 'IDE, CASE'], ['Úložisko', 'Git, DB, zálohy'], ['Servis', 'údržba prostredí'], ['Testovanie', 'prostredia, dáta']], cap: 'musia byť pripravené <b>včas</b> a stoja peniaze' }
],
'manazment-navrhu': [
  { t: 'flow', items: [['Systémový návrh', 'architektúra'], ['Modulový návrh', 'rozhrania'], ['Kódovanie', 'verzie'], ['Integrácia', 'konfigurácie']] },
  { t: 'cards', title: 'Popri tom', items: [['QA'], ['Dokumentácia'], ['Zmeny'], ['Ľudia', '+ kóder']] }
],
'qa-navrh': [
  { t: 'vs', a: ['Verifikácia', ['„building the product <b>right</b>?“', 'zodpovedá návrhu?'], B], b: ['Validácia', ['„building the <b>right</b> product?“', 'zodpovedá potrebám?'], G] },
  { t: 'cards', items: [['Inšpekcia', 'proces'], ['Review', 'kód, návrh'], ['Simulácia', 'rôzne prostredia'], ['Korekcia']] }
],
'dokumentacia-navrhu': [
  { t: 'crc', name: 'Modul Platba', resp: ['overí kartu', 'zaúčtuje sumu'], collab: ['Banka', 'Objednávka'] },
  { t: 'cards', title: 'UML', items: [['Sekvenčný', 'v čase'], ['Diagram tried', 'štruktúra'], ['Nasadenie', 'HW']], cap: '+ zdrojový kód a komentáre → vstup pre testy a údržbu' }
],
'zmeny-evolucia': [
  { t: 'flow', items: [['Požiadavka na zmenu'], ['Analýza dopadu'], ['Schválenie'], ['Implementácia'], ['Retest + regresia'], ['Release']] },
  { t: 'cards', title: 'Odkiaľ zmeny', items: [['Korekcie chýb'], ['Sebahodnotenie tímu'], ['Spätná väzba zákazníka']] }
],

// ===== TESTOVANIE =====
'manazment-testovania': [
  { t: 'flow', items: [['Moduly', 'jednotka'], ['Integrácia', 'interakcia'], ['Systém', 'prostredie'], ['Akceptácia', 'používateľ']] },
  { t: 'cycle', center: 'životný cyklus testu', items: [['Plán a riadenie'], ['Analýza a návrh'], ['Vykonanie'], ['Vyhodnotenie'], ['Uzavretie']] }
],
'testovanie-modulov': [
  { t: 'hub', center: 'Testovaný modul', items: [['Mock', 'modul B'], ['Mock', 'modul C'], ['Stub', 'systémové volania'], ['Unit testy', 'hraničné hodnoty']] },
  { t: 'table', head: LEVELS_HEAD, rows: LEVELS_ROWS, hi: 1 }
],
'integracne-testovanie': [
  { t: 'graph', w: 420, h: 150, max: 460, nodes: { a: [70, 60, 'A'], b: [210, 60, 'B'], c: [350, 60, 'C'], s: [210, 130, 'stub', 'box', 'alt'] },
    edges: [['a', 'b'], ['b', 'c'], ['b', 's', 0, 'dash']], labels: [[140, 50, 'rozhranie', 'acc', 'middle'], [280, 50, 'rozhranie', 'acc', 'middle']] },
  { t: 'table', head: LEVELS_HEAD, rows: LEVELS_ROWS, hi: 2, cap: 'stratégie: zhora nadol · zdola nahor · sendvič · big bang' }
],
'testovanie-systemu': [
  { t: 'hub', center: 'Celý systém', items: [['OS'], ['Sieť'], ['Databáza'], ['Iné systémy'], ['HW']], cap: '+ nefunkčné: výkon, záťaž, bezpečnosť, inštalácia' },
  { t: 'table', head: LEVELS_HEAD, rows: LEVELS_ROWS, hi: 3 }
],
'akceptacne-testovanie': [
  { t: 'flow', items: [['Používateľ', 'reálne dáta'], ['Black box', 'systém'], ['Prijať?', 'alebo change requests']], cap: 'validácia: „staviame <b>správny</b> produkt?“' },
  { t: 'table', head: LEVELS_HEAD, rows: LEVELS_ROWS, hi: 4 }
],
'poziadavky-pri-testovani': [
  { t: 'vshape', pairs: [['Požiadavky stakeholderov', 'Test stakeholderov'], ['Systémové požiadavky', 'Systémový test'], ['Subsystémové', 'Subsystémový test'], ['Komponentové', 'Komponentový test']], bottom: 'Komponenty', left: 'Požiadavky ↓', right: 'Testy ↑' },
  { t: 'flow', items: [['Požiadavka'], ['Návrh'], ['Kód'], ['Test']], arrows: ['↔', '↔', '↔'], cap: 'traceability matrix → každá požiadavka má test' }
],
'qa-testovanie': [
  { t: 'table', head: ['Úroveň', 'zaručuje kvalitu…'], rows: [['Moduly', 'modulu a kódu'], ['Integrácia', 'rozhraní'], ['Systém', 'prostredia, konfigurácií'], ['Akceptácia', 'systému, biznis hodnoty']] },
  { t: 'cards', title: 'A testujú testy to, čo majú?', items: [['Review testov'], ['Pokrytie'], ['Mutačné testy'], ['Chyby/KLOC, trend']] }
],
'dokumentacia-testov': [
  { t: 'flow', items: [['Plán'], ['Návrh testov'], ['Testovacie prípady'], ['Procedúry'], ['Log'], ['Incidenty'], ['Evaluation report', '', G]], cap: 'šablóny IEEE 829 · v agile = automatizované testy' }
],
'retest': [
  { t: 'modgrid', show: 'retest', cap: '🔧 = opravená chyba. Retest najprv, potom regresia.' }
],
'regresny-test': [
  { t: 'modgrid', show: 'regres', cap: 'pri zmene SW aj prostredia · automatizovať (CI, nočné behy)' }
],

// ===== ZRELOSŤ =====
'retrospektiva': [
  { t: 'cycle', center: 'po každej iterácii', items: [['Priprav prostredie'], ['Zbieraj dáta'], ['Nájdi príčiny'], ['Rozhodni akcie'], ['Uzavri']] },
  { t: 'cards', items: [['Start', '', G], ['Stop', '', R], ['Continue', '', B]], cap: 'hľadáme príčiny v procese, <b>nie vinníkov</b>' }
],
'hodnotenie-timu': [
  { t: 'radar', axes: ['Osobný rast', 'Povedomie o tíme', 'Tímová práca'], series: [['Jednotlivec', [0.85, 0.45, 0.6]], ['Priemer tímu', [0.6, 0.75, 0.8]]] },
  { t: 'vs', a: ['Soft skills', ['komunikácia', 'spolupráca']], b: ['Hard skills', ['odbornosť', 'kvalifikácia']], mid: '+', cap: 'Lipman: jasné <b>merateľné</b> ciele' }
],
'cmmi': [
  { t: 'tree', root: 'CMMI', rootNote: 'SEI', kids: [['DEV', [], 'vývoj'], ['SVC', [], 'služby'], ['ACQ', [], 'akvizícia']] },
  { t: 'flow', items: [['Procesná oblasť', 'napr. REQM'], ['Ciele'], ['Praktiky']], cap: 'oblasti zoskupené do 5 úrovní · <b>appraisal SCAMPI</b> A/B/C, nie certifikácia' }
],
'cmmi-urovne': [
  { t: 'steps', items: [['1 Initial', 'chaos, hrdinovia', R], ['2 Managed', 'opakovateľný', O], ['3 Defined', 'štandard firmy', Y], ['4 Quantitatively Managed', 'metriky', B], ['5 Optimizing', 'zlepšovanie', G]], cap: 'úrovne sa nedajú preskočiť' }
],
'cmmi-agilny': [
  { t: 'table', head: ['Agilná praktika', 'CMMI oblasť'], rows: [['Sprint planning', 'PP'], ['Daily, burndown', 'PMC'], ['Backlog', 'REQM'], ['Retrospektíva', 'OPF / CAR'], ['Definition of Done', 'PPQA']] },
  { t: 'vs', a: ['Ide to', ['Scrum', 'FDD', 'DAD'], G], b: ['Problém', ['XP – REQM', 'ústne požiadavky', 'slabá sledovateľnosť'], R], mid: '', cap: 'CMMI hovorí <b>čo</b>, nie <b>ako</b>' }
],
'cim': [
  { t: 'steps', down: true, items: [['1 Initial', 'dno CMMI', '#64748b'], ['0 Negligent', 'proces je formalita', Y], ['−1 Obstructive', 'zlé procesy nasilu', O], ['−2 Contemptuous', 'pohŕda praxou', R], ['−3 Undermining', 'sabotuje úspešných', '#7f1d1d']],
    cap: 'Schorsch 1996 (Finkelstein: foolish, stupid, lunatic) – manažment môže proces aj <b>zhoršovať</b>' }
],
'tmm': [
  { t: 'steps', items: [['1 Initial', 'ad hoc', R], ['2 Definition', 'plány, testy z požiadaviek', O], ['3 Integration', 'v cykle (V-model)', Y], ['4 Management', 'meranie, review', B], ['5 Optimization', 'prevencia chýb', G]], cap: 'TMM = CMM pre testovanie (Burnstein 1996)' }
],
'itil-v3': [
  { t: 'rings', items: [['Continual Service Improvement', 'zlepšovanie'], ['Design · Transition · Operation', 'navrhni → nasaď → prevádzkuj'], ['Service Strategy', 'aké služby?']] }
],
'itil-4': [
  { t: 'quad', items: [['Organizácie a ľudia'], ['Informácie a technológie'], ['Partneri a dodávatelia'], ['Hodnotové toky a procesy']], center: 'SVS', cap: '4 dimenzie okolo Service Value System' },
  { t: 'cards', title: 'SVS', items: [['Princípy'], ['Governance'], ['Hodnotový reťazec'], ['Zlepšovanie'], ['34 praktík', '14 + 17 + 3']] }
],
'basic-cocomo': [
  { t: 'formula', f: ['E = a · KLOC<sup>b</sup>', 'D = 2,5 · E<sup>d</sup>', 'P = E / D'] },
  { t: 'table', head: ['', 'a', 'b', 'd'], rows: [['Organický', '2,4', '1,05', '0,38'], ['Polo-oddelený', '3,0', '1,12', '0,35'], ['Vnorený', '3,6', '1,20', '0,32']],
    cap: '32 KLOC organický → E ≈ 91 PM, D ≈ 14 mes., P ≈ 6,5 ľudí' }
],
'intermediate-cocomo': [
  { t: 'flow', items: [['15 faktorov'], ['Ohodnoť', 'veľmi nízke … extra vysoké'], ['Násobitele', 'nominál = 1,00'], ['EAF', 'súčin']] },
  { t: 'formula', f: 'E = a · KLOC<sup>b</sup> · EAF', parts: [['a', '3,2 / 3,0 / 2,8']] },
  { t: 'cards', items: [['Produkt', 'spoľahlivosť, zložitosť'], ['HW', 'čas, pamäť'], ['Personál', 'analytici, programátori'], ['Projekt', 'nástroje, harmonogram']] }
],
'detailed-cocomo': [
  { t: 'flow', items: [['Plán a požiadavky'], ['Návrh systému'], ['Detailný návrh'], ['Kód a test modulov'], ['Integrácia a test']], cap: 'ten istý faktor má v každej fáze <b>iný</b> násobiteľ' },
  { t: 'steps', items: [['Modul'], ['Podsystém'], ['Systém']], cap: 'odhad sa skladá zdola nahor' }
]
};
})();
