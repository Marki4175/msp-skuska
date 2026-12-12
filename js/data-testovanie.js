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
