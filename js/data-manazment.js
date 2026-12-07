QUESTIONS.push(
{
  id: 'ameise', n: 35, cat: 'manazment', src: 'Cvičenia, Prednáška 1',
  q: 'AMEISE',
  lead: '<b>AMEISE</b> (A Media Education Initiative for Software Engineering) je <b>simulačné prostredie na výučbu manažmentu SW projektov</b>: študent ako projektový manažér riadi virtuálny tím príkazmi a na konci ho „zákazník“ ohodnotí podľa termínu, nákladov, funkcionality a chybovosti.',
  analogy: 'letecký simulátor pre projektových manažérov – môžeš „havarovať“ projekt bez toho, aby to niečo stálo, a poučiť sa.',
  outline: [
    'Vyvinutý na <b>Univerzite v Klagenfurte</b> (Bollin, Mittermeir) s partnermi (aj TUKE); jadro <b>SESAM</b> z Univerzity v Stuttgarte (Ludewig).',
    'Študent = <b>projektový manažér</b>: vyberá vývojárov, zadáva úlohy (špecifikácia, review, návrh, kód, testy, manuál), sleduje čas a rozpočet, nakoniec <b>deliver system</b>.',
    'Model QS200: ~<b>200 AFP</b>, Ada95 ≈ <b>9 800 LOC</b>, rozpočet <b>225 000 €</b>, termín <b>9 mesiacov</b>, kód ≥ 95 % funkcionality, ≤ <b>12 chýb/KLOC</b>, manuál.',
    'Hodnotenie zákazníkom: odchýlka termínu a nákladov, % dodaných AFP, chyby/KLOC, kvalita manuálu → prijatie / odmietnutie.',
    'Poučenia: <b>review v skorých fázach</b> sa oplatia, chyby sa šíria a neskoro sú drahé, viac ľudí ≠ rýchlejšie (Brooks), plánovanie podľa FPA/COCOMO.',
    'Po simulácii sa robí analýza a reflexia (retrospektíva) – prepája metriky, odhad aj modely procesu.'
  ],
  speech: [
    'AMEISE je skratka pre <b>A Media Education Initiative for Software Engineering</b>. Je to <b>simulačné prostredie na výučbu riadenia softvérových projektov</b>, ktoré vzniklo na Univerzite v Klagenfurte s partnermi vrátane našej univerzity, a jeho jadrom je simulátor <b>SESAM</b> zo Stuttgartu.',
    'Študent v ňom hrá <b>projektového manažéra</b>. Dostane zadanie – v našom modeli účtovný systém s približne <b>200 upravenými funkčnými bodmi</b>, čo v Ade zodpovedá asi 9 800 riadkom, rozpočet <b>225 tisíc eur</b> a termín <b>9 mesiacov</b>. Zákazník žiada aspoň 95 percent funkcionality a najviac <b>12 chýb na tisíc riadkov</b>. Manažér vyberá vývojárov a zadáva im príkazy – napísať špecifikáciu, urobiť review, návrh, kód, testy, používateľskú príručku – a nakoniec systém odovzdá.',
    'Zákazník potom vyhodnotí odchýlku od <b>termínu a rozpočtu</b>, <b>percento dodanej funkcionality</b> a <b>počet chýb na KLOC</b> a produkt prijme alebo odmietne. Hlavné poučenie je, že <b>review a testovanie v skorých fázach</b> sa oplatia, lebo chyby sa šíria do ďalších fáz a ich oprava je neskôr oveľa drahšia. Kto šetrí na kontrolách, môže dodať skôr a lacnejšie, ale s priveľa chybami – a zákazník produkt odmietne.'
  ],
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
  lead: 'V prvej fáze manažér riadi <b>analýzu, špecifikáciu a začiatok návrhu</b> a k tomu <b>kvalitu, dokumentáciu, zmeny</b> a <b>zdroje</b> – ľudí, SW, HW a peniaze. Výstup (požiadavky) je základom pre FPA a odhad nákladov.',
  analogy: 'pred stavbou domu: rozhovory s rodinou, čo potrebuje (analýza), presný projekt (špecifikácia), prvé náčrty (návrh) – a z projektu rozpočet.',
  outline: [
    'Čo sa riadi: <b>analýza, špecifikácia, systémový návrh, kvalita, dokumentácia a evolúcia, zdroje</b> (ľudia, SW, HW, peniaze).',
    '<b>Analýza domény a problému</b>: doménové inžinierstvo, doménoví experti, systémové inžinierstvo, opisy problému, získavanie požiadaviek.',
    '<b>Špecifikácia požiadaviek</b>: inžinierstvo požiadaviek, rozhovory so zákazníkom, vyjednávanie požiadaviek.',
    'Z výstupov RE → <b>analýza funkčných bodov</b> → odhad nákladov a zdrojov.',
    'Začiatok návrhu vždy na základe požiadaviek; prototypy na vyjasnenie.',
    'QA: validácia požiadaviek, review, inšpekcie, korekcie; dokumentácia (CRC, UML, user stories…).',
    'Zdroje: tím + zákazník, SW/HW, financie (platy, čas zákazníka, vedľajšie náklady).'
  ],
  speech: [
    'Siedma prednáška je o tom, čo vlastne manažér riadi v prvej fáze projektu – pri <b>špecifikácii a skorom návrhu</b>. Zoznam je: <b>analýza, špecifikácia, systémový návrh, kvalita, dokumentácia a evolúcia</b> a <b>zdroje</b> – ľudia, softvér, hardvér a peniaze.',
    'Na začiatku je <b>analýza domény a problému</b>: doménové inžinierstvo, rozhovory s doménovými expertmi, systémové inžinierstvo, opisy problému a získavanie požiadaviek. Potom <b>špecifikácia požiadaviek</b>: inžinierstvo požiadaviek, rozhovory so zákazníkom a vyjednávanie konkrétnych požiadaviek. Dôležité je, že <b>na výstupy inžinierstva požiadaviek nadväzuje analýza funkčných bodov</b>, z ktorej odhadneme náklady a potrebné zdroje.',
    'Paralelne začína <b>systémový návrh</b> – vždy na základe požiadaviek, s prototypmi tam, kde treba požiadavky vyjasniť. Manažér zároveň riadi <b>kvalitu</b> – validáciu požiadaviek, review a inšpekcie –, <b>dokumentáciu</b> a <b>zmeny</b>, a stará sa o zdroje: tím a zákazníka, softvér a hardvér a <b>financie</b>. Rovnakú schému potom prednášky opakujú pre vývoj aj testovanie.'
  ],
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
  lead: 'Zber (elicitácia) požiadaviek používa viac techník: <b>rozhovory, otázky bez kontextu, dotazníky, workshopy, pozorovanie, analýza dokumentov a existujúcich systémov, prototypovanie, scenáre a analýza cieľov</b>. Potom sa požiadavky analyzujú, vyjednajú, špecifikujú a validujú.',
  analogy: 'lekár pri diagnóze: pýta sa (rozhovor), dá vyplniť dotazník, pozoruje pacienta, pozrie staré správy a nakoniec spraví test – a až potom stanoví diagnózu.',
  outline: [
    'Najlepšie praktiky RE: <b>rozhovory</b>, <b>context-free otázky</b> (otvorené, nezávislé od riešenia), <b>dotazníky</b>, <b>workshopy</b>.',
    '<b>Pozorovanie</b> používateľov pri práci, <b>analýza dokumentov</b> a <b>existujúcich systémov</b>.',
    '<b>Prototypovanie</b>, <b>scenáre</b> (use cases, user stories), <b>analýza cieľov</b>.',
    'Spracovanie: analýza a modelovanie, <b>vyjednávanie</b> a priorizácia (napr. MoSCoW), špecifikácia, <b>validácia</b>, správa zmien a sledovateľnosť.',
    'Funkčné vs. nefunkčné požiadavky; zdroje: zákazník, doménoví experti, stakeholderi.',
    'Roly analytika (prednáška 11): reportér, konzultant, detektív, vyšetrovateľ, diagnostik, indiánsky skaut, skladač puzzle, zjednodušovateľ…'
  ],
  speech: [
    'Zber požiadaviek, odborne elicitácia, je súčasťou inžinierstva požiadaviek. Prednáška uvádza zoznam osvedčených techník a dobrý analytik ich kombinuje. Základom sú <b>rozhovory</b> so zákazníkom a používateľmi a tzv. <b>context-free otázky</b> – otvorené otázky, ktoré nepredpokladajú riešenie, napríklad „kto bude systém používať“ alebo „čo by ste považovali za úspech“. Na väčší počet ľudí sa hodia <b>dotazníky</b> a na zosúladenie rôznych pohľadov <b>workshopy</b>.',
    'Ďalej <b>pozorovanie</b> používateľov pri práci – ľudia často nevedia povedať, čo naozaj robia –, <b>analýza dokumentov</b> a <b>existujúcich systémov</b>, <b>prototypovanie</b>, <b>scenáre</b> ako prípady použitia a user stories, a <b>analýza cieľov</b>.',
    'Zozbierané požiadavky treba <b>spracovať</b>: analyzovať a modelovať, odhaliť konflikty a <b>vyjednať</b> ich so zákazníkom, <b>priorizovať</b>, <b>špecifikovať</b> a <b>validovať</b> – teda overiť, že sú to naozaj tie správne požiadavky. Rozlišujeme funkčné a nefunkčné požiadavky a celý čas riadime zmeny. Prednáška 11 dodáva, že analytik musí byť zároveň reportérom, detektívom, diagnostikom aj zjednodušovateľom.'
  ],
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
  lead: 'Návrh <b>vždy vychádza z požiadaviek</b>. Začína sa <b>prototypovaním</b> nejasných častí, <b>architektúrou podľa potrieb zákazníka</b>, návrhom <b>príručiek a rozhraní</b> a prípravou na <b>servis a údržbu</b>.',
  analogy: 'architekt najprv nakreslí rozvrhnutie izieb podľa toho, ako rodina žije (architektúra), urobí model kuchyne, o ktorej si nie sú istí (prototyp), a hneď myslí na to, kde budú revízne dvierka (údržba).',
  outline: [
    '<b>Vždy na základe požiadaviek</b> – sledovanie požiadaviek (requirements tracking).',
    '<b>Prototypovanie</b> konkrétnych častí, ktoré pomáha aj pri RE.',
    '<b>Architektúra</b> systému podľa potrieb zákazníka: systémové požiadavky + architektúra = moduly a ich zodpovednosti (CRC karty).',
    '<b>Návrh príručiek a rozhraní</b> (používateľské rozhranie, rozhrania na iné systémy).',
    '<b>Príprava na servis a údržbu</b> už od začiatku.',
    'Potom modulový návrh: modul = malý podsystém (meno, zodpovednosť, spolupracovníci), rozhrania, obmedzenia.'
  ],
  speech: [
    'Podľa prednášky platí jedno základné pravidlo: návrh <b>vždy vychádza z požiadaviek</b>. Preto sa počas návrhu požiadavky sledujú – každé rozhodnutie by malo byť späť dohľadateľné k nejakej požiadavke.',
    'Prvé kroky návrhu sú štyri. <b>Prototypovanie konkrétnych častí</b> – tých, kde si nie sme istí; prototyp zároveň pomáha pri získavaní požiadaviek, takže fázy sa prekrývajú. <b>Architektúra systému podľa potrieb zákazníka</b> – z požiadaviek na systém vytvoríme architektúru, teda rozdelíme systém na moduly a určíme ich zodpovednosti, napríklad pomocou CRC kariet: trieda, zodpovednosť, spolupracovníci. <b>Návrh príručiek a rozhraní</b> – používateľské rozhranie, rozhrania na okolité systémy aj štruktúra príručiek. A <b>príprava na servis a údržbu</b> – už pri návrhu treba myslieť na to, ako sa bude systém prevádzkovať a meniť.',
    'Na to nadväzuje v 8. prednáške <b>modulový návrh</b>: moduly sú malé podsystémy s menom, zodpovednosťou a spolupracovníkmi, s jasnými rozhraniami a stanovenými hranicami funkcionality.'
  ],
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
  lead: 'Kvalitu v tejto fáze zabezpečuje <b>validácia požiadaviek</b> cez <b>review, inšpekcie a korekcie</b> a stanovenie <b>limitov</b>. <b>Inšpekcia</b> kontroluje <b>proces</b>, <b>review</b> kontroluje <b>výstupy</b> a <b>korekcia</b> je zmena procesu alebo dokumentu.',
  analogy: 'inšpekcia je, keď kontrolór sleduje, či kuchár varí podľa hygienických pravidiel (proces); review je, keď ochutnáš hotové jedlo (výstup); korekcia je, keď sa recept alebo postup opraví.',
  outline: [
    '<b>Validácia požiadaviek</b> – sú to správne, úplné, konzistentné a overiteľné požiadavky?',
    '<b>Inšpekcia</b> = kontrola <b>procesu</b> – či sa všetko robí tak, ako sa má; zahŕňa aj priebežné a finálne verzie dokumentov.',
    '<b>Review</b> = kontrola <b>výstupov</b> procesu – finálnych dokumentov, napr. špecifikácie požiadaviek.',
    '<b>Korekcia</b> = zmena v procese alebo v dokumente na základe zistení z inšpekcie alebo review.',
    '<b>LIMITY</b> – stanovenie hraníc (rozsah, výkon, čo systém robiť nebude).',
    'Prečo skoro: chyby z požiadaviek sú neskôr najdrahšie (AMEISE, review nájde ~30 % chýb).'
  ],
  speech: [
    'Zabezpečenie kvality začína už pri požiadavkách. Prednáška uvádza: <b>validácia požiadaviek</b> a ako nástroje <b>review, inšpekcie, korekcie</b> a <b>limity</b>.',
    'Treba vedieť presne rozlíšiť tri pojmy. <b>Inšpekcia</b> je <b>kontrola procesu</b> – či sa všetko robí tak, ako sa robiť má; zahŕňa aj kontrolu pracovných a finálnych verzií dokumentov. <b>Review</b> je <b>kontrola výstupov procesu</b> – teda finálnych dokumentov, napríklad dokumentu špecifikácie požiadaviek. A <b>korekcia</b> je <b>zmena v procese alebo v dokumente</b> – podnety na ňu vychádzajú práve z inšpekcie alebo review.',
    '<b>Limity</b> znamenajú, že si jasne stanovíme hranice – čo systém robiť bude a čo nie, aký výkon a rozsah. Prečo to celé robiť tak skoro? Lebo chyba v požiadavkách sa prenesie do návrhu, kódu aj testov a jej oprava je na konci mnohonásobne drahšia. Experimentálne pravidlo hovorí, že review nájde približne 30 percent chýb – a v simulácii AMEISE bolo vidieť, že vynechanie review špecifikácie sa nakoniec vypomstilo.'
  ],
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
  lead: 'Požiadavky sa dokumentujú <b>príručkami podľa šablón</b> a rôznymi formami: <b>CRC karty, formálne metódy, voľný text, tabuľky, UML diagramy</b> (use case, sekvenčný, aktivít) a <b>user stories</b>. V agilných prístupoch je dokumentácia menej dôležitá.',
  analogy: 'recept sa dá zapísať ako príbeh babky (voľný text), ako tabuľka surovín, ako presný chemický postup (formálne) alebo ako obrázkový návod (UML) – každý sa hodí pre iné publikum.',
  outline: [
    'Príručky a špecifikácia podľa <b>šablón</b> (napr. IEEE 830 / SRS).',
    '<b>CRC karty</b> – Class, Responsibility, Collaborators.',
    '<b>Formálne metódy</b> (Z, VDM, B) – presné, dokazovateľné, ale náročné.',
    '<b>Voľný text</b> a <b>tabuľky</b> – zrozumiteľné, ale nejednoznačné / prehľadné.',
    '<b>UML</b>: diagram prípadov použitia, sekvenčný diagram, diagram aktivít.',
    '<b>User story</b>: „Ako &lt;rola&gt; chcem &lt;cieľ&gt;, aby &lt;prínos&gt;“ + akceptačné kritériá (story card).',
    'V agilných prístupoch menej dôležitá – „fungujúci softvér pred rozsiahlou dokumentáciou“.'
  ],
  speech: [
    'Požiadavky treba zachytiť tak, aby im rozumel zákazník aj vývojári. Prednáška uvádza, že sa píšu <b>príručky a dokumenty podľa konkrétnych šablón</b> a samotná špecifikácia môže mať viac foriem.',
    '<b>CRC karty</b> – trieda, jej zodpovednosť a spolupracovníci – sú jednoduché kartičky, ktoré prepájajú požiadavky s objektovým návrhom. <b>Formálne metódy</b> zapisujú požiadavky matematicky; sú presné a dajú sa dokazovať, ale sú náročné na čítanie. <b>Voľný text</b> je najzrozumiteľnejší, ale býva nejednoznačný, a <b>tabuľky</b> sú prehľadné napríklad pre pravidlá a podmienky. Z <b>UML</b> sa používajú hlavne <b>diagram prípadov použitia</b>, <b>sekvenčný diagram</b> a <b>diagram aktivít</b>. A v agilnom svete <b>user stories</b> na kartičkách: „Ako rola chcem cieľ, aby prínos“, doplnené o akceptačné kritériá.',
    'Prednáška zdôrazňuje, že v <b>agilných prístupoch je dokumentácia menej dôležitá</b> – podľa manifestu má fungujúci softvér prednosť pred rozsiahlou dokumentáciou. Úplne však nezmizne: user stories a akceptačné kritériá sú tiež dokumentácia a slúžia neskôr ako základ testov.'
  ],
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
  lead: 'Tím je <b>skupina jednotlivcov, ktorí spolupracujú</b>; manažér rieši <b>organizáciu tímu a motiváciu</b>. Dôležité sú <b>soft skills</b> (komunikácia, spolupráca, osobnosť) aj <b>hard skills</b> a roly: <b>reportér, konzultant, detektív, vyšetrovateľ, diagnostik, indiánsky skaut, skladač puzzle, zjednodušovateľ, umelec, sochár, organizátor, hodnotiteľ</b>.',
  analogy: 'kapela – nestačí mať dobrých hudobníkov (hard skills), musia sa počúvať a ladiť spolu (soft skills), a každý má svoju rolu: niekto drží rytmus, niekto melódiu.',
  outline: [
    'Tím = <b>skupina jednotlivcov</b> + <b>spolupráca</b> + <b>organizácia tímu</b> + <b>motivácia</b>; tím je platený, zákazník „zadarmo“.',
    '<b>Soft skills</b> („EQ“): komunikácia, medziľudské zručnosti, schopnosť spolupráce, osobnostné črty.',
    '<b>Hard skills</b>: zručnosti pre konkrétnu úlohu; <b>kvalifikácia</b> = absolvované odborné školenia; katalóg kompetencií <b>DISCO</b>.',
    'Roly v RE: reportér (objektívne zapisuje fakty), konzultant, detektív (odhaľuje fakty a zodpovednosť), vyšetrovateľ, diagnostik (príčina), indiánsky skaut (prvý na mieste, hľadá nebezpečenstvá), skladač puzzle, zjednodušovateľ, umelec, sochár, organizátor, hodnotiteľ.',
    'Vo vývoji pribudne <b>kóder</b>, v testovaní <b>tester</b>.',
    'Manažment ľudí (Lipman, 6 tipov): prijať, že je to ťažké; riešiť konflikty priamo; vidieť očami iných; požiadať o pomoc; jasné merateľné ciele; myslieť v aktívach a pasívach.',
    'Brooksov zákon, produktivita ~80 % času.'
  ],
  speech: [
    'Tím je podľa prednášky <b>skupina jednotlivcov, ktorí spolupracujú</b>, a manažér sa musí starať o <b>organizáciu tímu</b> a <b>motiváciu</b>. Pri ľuďoch rozlišujeme <b>soft skills</b> – emočnú inteligenciu, komunikáciu, medziľudské zručnosti, schopnosť spolupracovať a osobnostné črty – a <b>hard skills</b>, teda odborné zručnosti pre konkrétnu úlohu. Kvalifikácia sú potom formálne absolvované školenia; európsky katalóg zručností sa volá DISCO.',
    'Zaujímavá časť sú <b>roly</b>, ktoré musia ľudia v tíme zastávať, najmä pri požiadavkách. <b>Reportér</b> objektívne zapisuje fakty. <b>Konzultant</b> radí klientovi. <b>Detektív</b> odhaľuje fakty a zodpovednosť, <b>vyšetrovateľ</b> podobne, ale v užšom rozsahu. <b>Diagnostik</b> hľadá skutočnú príčinu problému. <b>Indiánsky skaut</b> je prvý na mieste, hľadá skryté nebezpečenstvá a schytá prvú ranu. <b>Skladač puzzle</b> skladá riešenie z indícií, <b>zjednodušovateľ</b> rozkladá zložité veci, <b>umelec</b> a <b>sochár</b> tvoria z nejasnej reality tvar, <b>organizátor</b> dáva veciam poradie a <b>hodnotiteľ</b> posudzuje správnosť. Vo vývoji pribudne <b>kóder</b>, v testovaní <b>tester</b>.',
    'Pri riadení ľudí prednáška cituje šesť tipov – napríklad riešiť konflikty priamo a spravodlivo a stanoviť <b>jasné merateľné ciele</b>, aby splnenie nebolo vecou debaty.'
  ],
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
  lead: 'Zákazník je <b>zdroj požiadaviek, platca, používateľ a ten, kto produkt akceptuje</b>. V projekte je „zadarmo“, ale <b>jeho čas je náklad</b>, a má „<b>apetít</b>“ – požiadavky mu rastú. DAD namiesto zákazníka hovorí o širšej skupine <b>stakeholderov</b>.',
  analogy: 'klient pri stavbe domu: platí, rozhoduje o dispozícii, bude v dome bývať, na konci dom preberá – a počas stavby stále dostáva nové nápady.',
  outline: [
    'Roly zákazníka: <b>zadávateľ/sponzor</b> (platí, definuje ciele), <b>zdroj požiadaviek</b> a doménový expert, <b>používateľ</b>, <b>akceptačný tester</b> (preberá produkt), zdroj <b>spätnej väzby</b>.',
    'Ľudské zdroje: tím je platený, <b>zákazník „zadarmo“</b> – ale <b>čas zákazníka</b> je položka vo financovaní.',
    '<b>Apetít zákazníka</b>: FP(m+1) ≈ FP(m) × 1,01 – rozsah rastie ~1 % mesačne → treba riadiť zmeny.',
    'Agilne: zákazník priamo v tíme (XP on-site customer), Product Owner v Scrume, priebežné demo.',
    'DAD: <b>stakeholderi</b> – aj prevádzka, podpora, architekti, audítori; „zákazník“ nemusí byť priamo dostupný.',
    'Zákazník meria úspech (AMEISE – prijatie/odmietnutie) a akceptačný test validuje systém z jeho pohľadu.'
  ],
  speech: [
    'Zákazník má v projekte viac rolí naraz. Je <b>zadávateľ a sponzor</b> – platí a definuje ciele. Je <b>zdroj požiadaviek</b> a často aj doménový expert. Je alebo zastupuje <b>používateľov</b>. A na konci je ten, kto <b>produkt akceptuje</b> – v akceptačnom teste validuje, či systém spĺňa jeho potreby, a podľa toho, ako sme videli v AMEISE, ho prijme alebo odmietne.',
    'V prednáškach o manažmente je zaujímavá poznámka: tím je platený, kým <b>zákazník je „zadarmo“</b> – no pri financovaní sa uvádza <b>čas zákazníka</b> ako náklad, lebo rozhovory, workshopy a testovanie berú jeho ľuďom čas. Prednáška hovorí aj o <b>apetíte zákazníka</b>: z experimentálnych pravidiel vyplýva, že počet funkčných bodov rastie približne o jedno percento mesačne, takže zmeny rozsahu treba vopred dohodnúť a riadiť.',
    'Agilné metódy chcú zákazníka čo najbližšie – v XP sedí s tímom, v Scrume ho zastupuje Product Owner. <b>DAD</b> ide ďalej a hovorí namiesto zákazníka o <b>stakeholderoch</b>, lebo v podniku záleží aj na prevádzke, podpore, architektoch či audítoroch, a koncový zákazník často nie je priamo dostupný.'
  ],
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
  lead: 'Financovanie projektu tvoria <b>platy, čas zákazníka, náklady na SW/HW zdroje</b> a <b>vedľajšie náklady</b> – v každej fáze. Rozpočet vychádza z <b>odhadu</b> (FPA → COCOMO, WBS, Delphi…) a priebežne sa sleduje skutočnosť oproti plánu.',
  analogy: 'rodinný rozpočet na rekonštrukciu: robotníci (platy), tvoj vlastný čas na dozor (čas zákazníka), náradie a materiál (SW/HW) a nečakané veci – odvoz sutiny, parkovanie (vedľajšie náklady).',
  outline: [
    'Položky: <b>platy</b>, <b>čas zákazníka</b>, <b>náklady na SW/HW</b> počas danej fázy, <b>vedľajšie náklady</b> (cestovné, licencie, kancelárie, réžia).',
    'Rozpočet z <b>odhadu</b>: FPA → LOC → COCOMO (osobo-mesiace × sadzba); ďalšie metódy: WBS, 3-bodový odhad, Wideband Delphi, analógia, parametrický odhad.',
    'Pravidlá z prednášky X: použi <b>aspoň dve techniky</b>, ľudia sú produktívni len <b>~80 %</b> času, započítaj <b>rezervu</b> a čas manažmentu, odhad opakuj.',
    'Sledovanie: plán vs. skutočnosť (AMEISE: plán 225 000 €, odchýlka).',
    'Chyby nájdené neskoro = drahé prepracovanie → investícia do QA šetrí peniaze.',
    'Hodnotenie po projekte: náklady vs. príjem (prednáška 10).'
  ],
  speech: [
    'Prednášky 7 a 8 uvádzajú pre každú fázu rovnakú štruktúru financovania: <b>platy</b> tímu, <b>čas zákazníka</b>, <b>náklady na softvérové a hardvérové zdroje</b> počas danej fázy a <b>vedľajšie náklady</b> – napríklad cestovné, licencie, priestory či réžiu.',
    'Rozpočet stojí na <b>odhade</b>. Klasická cesta z predmetu je: z požiadaviek spočítame <b>funkčné body</b>, prevedieme ich na <b>riadky kódu</b>, cez <b>COCOMO</b> dostaneme osobo-mesiace a vynásobíme sadzbou. Prednáška o odhadovaní dopĺňa ďalšie metódy – rozklad práce WBS, trojbodový odhad, Wideband Delphi, odhad analógiou či parametrický odhad – a praktické pravidlá: používať <b>aspoň dve techniky</b> a porovnať ich, počítať s tým, že ľudia sú produktívni len asi <b>80 percent</b> času, zahrnúť čas manažmentu a <b>rezervu</b> na nečakané veci a odhad počas projektu opakovať.',
    'Počas projektu manažér sleduje <b>skutočnosť oproti plánu</b> – v AMEISE sme mali rozpočet 225 tisíc eur a na konci sme videli odchýlku. A po projekte sa podľa 10. prednášky hodnotí <b>spotreba zdrojov a príjem</b>. Dôležitý poznatok: lacnejšie je investovať do kvality skoro, než platiť drahé opravy na konci.'
  ],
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
  lead: 'SW/HW zdroje sa riadia v štyroch oblastiach: <b>administrácia, vývoj, úložisko a servis/údržba</b>. Počas vývoja pribudne <b>správa verzií a databázy</b>, pri testovaní <b>prostredie na vývoj a beh testov</b>.',
  analogy: 'dielňa: musíš mať kancelárske veci (administrácia), náradie (vývoj), sklad (úložisko) a niekoho, kto náradie opravuje (servis).',
  outline: [
    'Zdroje = počítače, servery, siete, licencie, nástroje, priestory, zariadenia.',
    '<b>Administrácia</b> – nástroje na riadenie projektu, komunikáciu, dokumenty.',
    '<b>Vývoj</b> – vývojové stroje, IDE, CASE/MDA nástroje, licencie.',
    '<b>Úložisko</b> – pri vývoji <b>správa verzií</b> (Git…), <b>databázy</b>, zálohy.',
    '<b>Servis a údržba</b> – prevádzka a údržba prostredí.',
    'Pri testovaní: <b>vývoj a beh testov</b> (testovacie prostredia, dáta, automatizácia).',
    'Prepojené s financiami (náklady na SW/HW v každej fáze) a s plánom (zdroje musia byť pripravené včas – rezervy, 80 % využitie).'
  ],
  speech: [
    'Okrem ľudí a peňazí riadi manažér aj <b>hmotné zdroje</b> – hardvér a softvér: počítače, servery, siete, licencie, nástroje a priestory. Prednáška ich vo fáze špecifikácie delí do štyroch oblastí.',
    '<b>Administrácia</b> – zdroje na samotné riadenie projektu: nástroje na plánovanie, komunikáciu a správu dokumentov. <b>Vývoj</b> – stroje a nástroje, na ktorých tím pracuje, vývojové prostredia, CASE nástroje či generátory kódu, a ich licencie. <b>Úložisko</b> – kde sa ukladajú výsledky práce; vo fáze vývoja prednáška výslovne dopĺňa <b>správu verzií a databázy</b>. A <b>servis a údržba</b> – starostlivosť o prostredia, aby fungovali. Vo fáze testovania sa k tomu pridáva <b>prostredie na vývoj a beh testov</b> – testovacie servery, testovacie dáta a nástroje na automatizáciu.',
    'Manažment týchto zdrojov úzko súvisí s <b>financiami</b>, lebo náklady na SW a HW sú položkou rozpočtu v každej fáze, a s <b>plánom</b> – zdroje musia byť k dispozícii včas, inak tím čaká, čo je najdrahšie plytvanie.'
  ],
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
  lead: 'Vo fáze vývoja manažér riadi <b>systémový návrh, modulový návrh, kódovanie a integráciu</b> a k tomu <b>kvalitu, dokumentáciu a evolúciu</b> a zdroje – <b>ľudí, SW, HW a peniaze</b>.',
  analogy: 'stavba po schválení projektu: statik dokončí konštrukciu (systémový návrh), remeselníci dostanú plány svojich častí (moduly), stavajú (kódovanie) a nakoniec sa všetko prepojí – elektrina, voda (integrácia).',
  outline: [
    '<b>Systémový návrh</b> (pokračovanie): vždy podľa požiadaviek (<b>sledovanie</b>), prototypy, architektúra = moduly a zodpovednosti (CRC), rozhrania, príprava na údržbu.',
    '<b>Modulový návrh</b>: modul = malý podsystém (meno, zodpovednosť, spolupracovníci), viac komunikácie a zložité rozhrania, vybraná podmnožina funkcií, návody na integráciu, <b>limity</b>.',
    '<b>Kódovanie</b>: generovanie kódu (MDA, nástroje), písanie, ukladanie, <b>verzionovanie a tímová práca</b>, verifikácia.',
    '<b>Integrácia</b>: generovanie, písanie, <b>konfigurácie</b>, verifikácia.',
    'QA: verifikácia, review, inšpekcie, simulácia, korekcie; dokumentácia: CRC, UML, zdrojový kód.',
    'Zmeny: verzionovanie, release engineering; ľudia: platený tím + kóder.'
  ],
  speech: [
    'Ôsma prednáška aplikuje rovnakú schému na fázu vývoja. Manažér riadi <b>systémový návrh, modulový návrh, kódovanie a integráciu</b>, plus <b>kvalitu, dokumentáciu a evolúciu</b> a zdroje.',
    '<b>Systémový návrh</b> pokračuje z predchádzajúcej fázy: stále vychádza z požiadaviek a tie sa <b>sledujú</b>, systémové požiadavky a architektúra určujú moduly a ich zodpovednosti, napríklad cez CRC karty. <b>Modulový návrh</b>: moduly sú malé podsystémy s menom, zodpovednosťou a spolupracovníkmi. Je medzi nimi viac komunikácie a zložitejšie rozhrania, každý pokrýva vybranú časť funkcionality, píšu sa k nim návody na integráciu a použitie a stanovujú sa <b>hranice funkcionality</b>.',
    '<b>Kódovanie</b> zahŕňa generovanie kódu – napríklad MDA a nástroje –, ručné písanie, ukladanie, <b>verzionovanie a tímovú prácu</b> a verifikáciu. <b>Integrácia</b> znamená spojiť moduly, spravovať <b>konfigurácie</b> a overiť, že spolu fungujú. K tomu manažér riadi kvalitu – verifikáciu, review, inšpekcie a simuláciu –, dokumentáciu – diagramy a zdrojový kód –, zmeny cez verzionovanie a release engineering, a zdroje: platený tím, správu verzií a databázy a financie.'
  ],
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
  lead: 'Vo vývoji ide o <b>verifikovaný vývoj</b> a <b>limity</b>: <b>verifikácia</b> („Staviame produkt správne?“), <b>review</b> (výstupy), <b>inšpekcie</b> (proces), <b>simulácia</b> (testovanie programátorom) a <b>korekcie</b>. Dokumentácia slúži ako <b>vstup pre testovanie</b>.',
  analogy: 'stavbyvedúci počas stavby kontroluje, či sa stavia podľa projektu (verifikácia), či murári dodržiavajú postupy (inšpekcia), preberá hotové steny (review) a skúša, či vypínače svietia (simulácia).',
  outline: [
    '<b>Verifikovaný vývoj</b> a <b>LIMITY</b> (hranice funkcionality a prevádzky modulov).',
    '<b>Verifikácia</b> = „<b>Are we building the product right?</b>“ – zodpovedá výstup špecifikácii/návrhu?',
    '<b>Inšpekcia</b> = kontrola procesu; <b>review</b> = kontrola výstupov (návrh, kód – code review).',
    '<b>Simulácia</b> = simulovanie prevádzky systému v rôznych prostrediach, tzv. <b>testovanie programátorom</b>.',
    '<b>Korekcia</b> = zmena v procese alebo dokumente.',
    '<b>Dokumentácia = vstupy pre testovanie</b> (návrh → testovacie prípady).',
    'Podporné metriky: CC, fan-in/fan-out, statická analýza.'
  ],
  speech: [
    'Vo fáze návrhu a implementácie hovorí prednáška o <b>verifikovanom vývoji</b> a <b>limitoch</b>. Hlavné nástroje sú review, inšpekcie, simulácia a korekcie.',
    'Kľúčový pojem je <b>verifikácia</b>, ktorá odpovedá na otázku <b>„Staviame produkt správne?“</b> – teda zodpovedá návrh a kód špecifikácii? Na to slúži <b>inšpekcia</b>, ktorá kontroluje <b>proces</b> – či vývojári postupujú tak, ako majú –, a <b>review</b>, ktoré kontroluje <b>výstupy</b> – napríklad dokument návrhu alebo kód pri code review. Novým prvkom je <b>simulácia</b>: simulujeme prevádzku systému v rôznych prostrediach, čo prednáška nazýva aj <b>testovanie programátorom</b>. Nájdené problémy riešime <b>korekciou</b> – zmenou procesu alebo dokumentu.',
    'Dôležitá poznámka je, že <b>dokumentácia vývoja je vstupom pre testovanie</b> – z návrhu modulov a rozhraní vznikajú testovacie prípady. Pri kvalite kódu nám pomáhajú aj metriky z prvej prednášky: cyklomatická zložitosť, fan-in a fan-out a statická analýza. A <b>limity</b> znamenajú, že pre každý modul jasne stanovíme hranice jeho funkcionality a prevádzky, ktoré sa potom testujú.'
  ],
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
  lead: 'Príručky podľa <b>šablón</b> a <b>vizuálna a textová dokumentácia</b>: <b>CRC karty, formálne metódy, voľný text, tabuľky, UML</b> (sekvenčný, diagram tried, diagram nasadenia) a <b>zdrojový kód s komentármi</b> – generovaný aj ručne písaný. V agilných prístupoch menej dôležitá.',
  analogy: 'technická dokumentácia auta: výkresy súčiastok (diagram tried), schéma, ako spolu pracujú (sekvenčný), kde je čo namontované (nasadenie) a servisná knižka s poznámkami (komentáre v kóde).',
  outline: [
    'Príručky podľa <b>šablón</b> (návrhový dokument, programátorská príručka).',
    '<b>CRC karty</b> – moduly/triedy, zodpovednosti, spolupracovníci.',
    '<b>UML</b>: <b>sekvenčný diagram</b> (interakcia v čase), <b>diagram tried</b> (štruktúra), <b>diagram nasadenia</b> (HW uzly a artefakty).',
    'Formálne metódy, voľný text, tabuľky.',
    '<b>Zdrojový kód a komentáre</b> – <b>generovaný</b> (MDA, nástroje) aj <b>ručne písaný</b>.',
    'V agile menej dôležitá; slúži ako vstup pre testovanie a údržbu.'
  ],
  speech: [
    'Dokumentácia vo fáze vývoja nadväzuje na dokumentáciu požiadaviek, len sa posúva od „čo“ k „ako“. Aj tu sa píšu <b>príručky podľa šablón</b> – napríklad návrhový dokument a programátorská príručka – a používa sa <b>vizuálna aj textová dokumentácia</b>.',
    'Z foriem sú to opäť <b>CRC karty</b>, formálne metódy, voľný text a tabuľky, ale z UML pribúdajú hlavne návrhové diagramy. <b>Sekvenčný diagram</b> ukazuje, ako si objekty v čase posielajú správy. <b>Diagram tried</b> ukazuje statickú štruktúru – triedy, atribúty, metódy a vzťahy. <b>Diagram nasadenia</b> ukazuje, na akom hardvéri a v akých uzloch beží ktorá časť systému.',
    'Novou formou dokumentácie je <b>samotný zdrojový kód a komentáre</b> v ňom. Prednáška rozlišuje kód <b>generovaný</b> – napríklad z modelov pomocou MDA alebo nástrojov – a kód <b>písaný ručne</b>. Rovnako ako pri požiadavkách platí, že v <b>agilných prístupoch</b> je formálna dokumentácia menej dôležitá; dobrý kód, testy a jednoduché diagramy na tabuli ju čiastočne nahradia. Dokumentácia návrhu je zároveň <b>vstupom pre testovanie</b>.'
  ],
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
  lead: 'Zmeny prichádzajú ako <b>korekcie</b>, <b>evolúcia na základe sebahodnotenia</b> a <b>evolúcia na základe miery akceptácie a spätnej väzby zákazníka</b>. Riadia sa cez <b>verzionovanie, release engineering</b> a v testovaní <b>retest, regresné a back-to-back testy</b>.',
  analogy: 'aplikácia v mobile: opravy chýb (korekcie), vylepšenia, na ktoré prišli samotní vývojári (sebahodnotenie), a nové funkcie podľa recenzií používateľov (spätná väzba) – každé ako nová verzia v obchode.',
  outline: [
    'Zdroje zmien: <b>korekcie</b> (chyby), <b>evolúcia zo sebahodnotenia</b> (tím sám zistí, čo zlepšiť), <b>evolúcia z akceptácie a spätnej väzby zákazníka</b>.',
    'Vo vývoji: <b>verzionovanie</b> (správa verzií, konfigurácie) a <b>release engineering</b> (plánovanie a zostavovanie vydaní).',
    'V testovaní: <b>retest a regresné testy</b>, <b>back-to-back</b> testy komponentov, verzionovanie testovacích konfigurácií; <b>plán vydaní určuje testovaciu stratégiu</b>.',
    'Konfiguračný manažment cez celý cyklus (artefakty) – obrázok z prednášky 2.',
    'Základná otázka manažmentu: <b>tvorba alebo evolúcia?</b> – väčšina práce je evolúcia existujúceho systému.',
    'Proces zmien: požiadavka na zmenu → analýza dopadu a odhad → schválenie → implementácia → test → release.'
  ],
  speech: [
    'Zmeny sú v projekte nevyhnutné a prednášky opakujú tri ich zdroje. <b>Korekcie</b> – opravy chýb a nedostatkov. <b>Evolúcia na základe sebahodnotenia</b> – tím sám zistí, napríklad na retrospektíve alebo z metrík, čo treba zlepšiť. A <b>evolúcia na základe miery akceptácie a spätnej väzby zákazníka</b> – zákazník a používatelia hovoria, čo chcú inak.',
    'Vo fáze vývoja sa k tomu pridáva <b>verzionovanie</b> – každá zmena je v systéme správy verzií a konfigurácií – a <b>release engineering</b>, teda plánovanie a zostavovanie vydaní. V testovaní zmeny znamenajú <b>retest</b> opravených chýb a <b>regresné testy</b>, aby zmena nepokazila niečo iné, ďalej <b>back-to-back testovanie</b> komponentov, keď porovnávame výstupy starej a novej verzie, a verzionovanie testovacích konfigurácií. Prednáška to zhrnula pekne: <b>plán vydaní určuje testovaciu stratégiu</b>.',
    'Na úvodnom obrázku predmetu celý životný cyklus končí <b>evolúciou</b> a artefakty drží pokope konfiguračný manažment. Preto prednáška kladie otázku: je jadrom manažmentu <b>tvorba alebo evolúcia</b>? V praxi je väčšina práce evolúcia existujúcich systémov.'
  ],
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
