# MSP – príprava na ústnu skúšku

Statická interaktívna stránka so 70 otázkami na ústnu skúšku z MSP.
Bez build kroku, bez závislostí – čisté HTML, CSS a JavaScript.

Ku každej otázke: jadro v jednej vete, prirovnanie, osnova na postupné odkrývanie,
odpoveď na ~1 minútu so stopkami, interaktívna ukážka (kalkulačky CC, FPA, COCOMO,
diagramy modelov, triediace hry…), mini-kvíz a doplňujúca otázka.
Režimy: **Skúška nanečisto** (3 náhodné otázky, stopky, bodovanie /10), **Kartičky**, **Kvíz**.
Pokrok („viem / opakovať / neviem“) sa ukladá v prehliadači (localStorage).

## Spustenie lokálne

Stačí otvoriť cez ľubovoľný statický server, napr.:

```bash
python3 -m http.server 8000
```

a otvoriť http://localhost:8000

## Nasadenie na GitHub Pages

```bash
git init && git add . && git commit -m "MSP skuska"
git branch -M main
git remote add origin https://github.com/<tvoj-ucet>/msp-skuska.git
git push -u origin main
```

Na GitHube: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
vetva `main`, priečinok `/ (root)`. Stránka bude na `https://<tvoj-ucet>.github.io/msp-skuska/`.
(Súbor `.nojekyll` je pripravený, aby GitHub nič neprekladal.)

## Nasadenie na Vercel

Buď importuj GitHub repozitár na vercel.com (Framework preset: **Other**, bez build príkazu,
output directory prázdne / `.`), alebo z tohto priečinka:

```bash
npx vercel --prod
```

## Štruktúra

```
index.html          kostra stránky
css/style.css       vzhľad (svetlý/tmavý režim, mobil)
js/categories.js    kategórie otázok
js/data-*.js        obsah otázok (po témach)
js/widgets.js       interaktívne ukážky
js/app.js           navigácia, režimy, ukladanie pokroku
```

Obsah otázky sa upravuje v príslušnom `js/data-*.js` (pole `speech` = odpoveď na 1 minútu,
`outline` = osnova, `quiz` = kvízové otázky, `follow` = doplňujúca otázka).
