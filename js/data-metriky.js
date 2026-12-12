QUESTIONS.push(
{
  id: 'kto-meria-uspesnost', n: 1, cat: 'metriky', src: 'Prednáška 1',
  q: 'Kto meria úspešnosť projektu?',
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
