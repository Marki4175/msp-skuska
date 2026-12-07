// Kategórie otázok. Poradie = poradie v prehľade.
window.CATEGORIES = [
  { id: 'metriky', name: 'Metriky a meranie', color: '#4f46e5',
    desc: 'Čo je metrika, ako metriky triedime, LOC, cyklomatická zložitosť, fan-in/fan-out. (Prednáška 1)' },
  { id: 'odhad', name: 'Odhad: FPA a COCOMO', color: '#0891b2',
    desc: 'Ako z požiadaviek dostať funkčné body, z nich riadky kódu a z nich úsilie, trvanie a počet ľudí. (Prednášky 1–2, X)' },
  { id: 'modely', name: 'Modely životného cyklu', color: '#b45309',
    desc: 'Od code-and-fix cez vodopád a V-model až po špirálu, RAD a DSDM. (Prednáška 2)' },
  { id: 'agilne', name: 'Agilné prístupy', color: '#15803d',
    desc: 'Scrum, XP, TDD, FDD, DAD a povedomie tímu. (Prednášky 2, 5)' },
  { id: 'manazment', name: 'Manažment projektu', color: '#be185d',
    desc: 'Manažment špecifikácie, návrhu a implementácie: kvalita, dokumentácia, zmeny, ľudia, hardvér a peniaze. AMEISE. (Prednášky 7, 8, 11)' },
  { id: 'testovanie', name: 'Testovanie', color: '#7c3aed',
    desc: 'Úrovne testovania, využitie požiadaviek, kvalita, dokumentácia, retest vs. regresný test. (Prednáška 8b)' },
  { id: 'zrelost', name: 'Hodnotenie a zrelosť procesov', color: '#dc2626',
    desc: 'Retrospektíva, hodnotenie tímu, CMMI, CIM, TMM. (Prednáška 10)' },
  { id: 'itil', name: 'ITIL', color: '#0f766e',
    desc: 'Správa IT služieb: ITIL V3 (životný cyklus služby) a ITIL 4 (systém hodnoty služby).' }
];

// Sem sa naplnia otázky z data-*.js
window.QUESTIONS = [];
