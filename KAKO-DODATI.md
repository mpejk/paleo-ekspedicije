# Kako dodati novi sadržaj

Stranica raste pomoću **paketa**. Paket je jedna tekstualna datoteka s novom temom: članak, riječi, pitanja, zadaci, istraživanja, teme za Iskru, datumi i mjesta. Programiranje nije potrebno.

## Najlakši način

Zamoli Claudea, na primjer:

> Napravi novi paket o jantaru za razinu 3. Drži se uputa u KAKO-DODATI.md, provjeri svaku činjenicu i navedi izvore.

Zatim provjeri tekst i dodaj ga prema koracima u nastavku.

## Koraci na GitHubu

1. Otvori mapu `site/data/paketi`.
2. Odaberi **Add file**, pa **Create new file**.
3. Upiši ime, na primjer `jantar.json`. Samo mala slova bez kvačica i crtice.
4. Zalijepi sadržaj paketa i spremi (**Commit changes**).
5. Otvori `site/data/paketi.json` i dodaj `"jantar"` na popis.

Za minutu ili dvije GitHub će provjeriti sadržaj i objaviti stranicu. Ako u paketu postoji pogreška, objava se zaustavi, a stara stranica i dalje radi. Što nije u redu, piše na kartici **Actions**.

## Primjer paketa

```json
{
  "id": "jantar",
  "naslov": "Zarobljeni u jantaru",
  "razina": 3,
  "datum": "2027-02-01",
  "kratko": "Kako smola drveta sačuva kukca milijunima godina.",
  "clanak": [
    { "n": "Od smole do kamena", "t": ["Kad drvo ozlijedi koru, iz rane curi ljepljiva smola. Ponekad se u nju zalijepi kukac.", "Milijunima godina poslije zatrpana smola stvrdne se u jantar, a kukac ostane sačuvan."], "pokus": "Potraži u parku bor kojem curi smola i pogledaj što se na nju zalijepilo." }
  ],
  "rijeci": [["jantar", "amber", "EM-ber", "Okamenjena smola drveta.", "znanost"]],
  "pitanja": [
    { "i": "ja1", "k": "zakljucivanje", "r": 2, "t": "Što je jantar?",
      "o": ["Okamenjena smola", "Vrsta stakla", "Okamenjeni med"], "z": "Smola se s vremenom stvrdnula." }
  ],
  "izvori": [["Ime izvora", "https://adresa-izvora"]]
}
```

Datum za kalendar „Na današnji dan” dodaje se ovako, a svaki dan u godini može imati samo jedan zapis:

```
"datumi": [[12, 8, 2016, "Rep u jantaru", "Što se dogodilo, u dvije ili tri rečenice.", "#novo-jantar", "Čitaj o jantaru"]]
```

## Što znači koje polje

| Polje | Značenje |
| --- | --- |
| `id` | jednako imenu datoteke, bez `.json` |
| `razina` | od koje se razine istraživača tema otključava, 0 je odmah |
| `pitanja` → `o` | prvi je odgovor točan, stranica ih sama miješa |
| `pitanja` → `r` | težina od 1 do 5 |
| `pitanja` → `k` | vještina: vidi popis `VJESTINE` u `site/js/podaci.js` |
| `rijeci` | hrvatski, engleski, izgovor, objašnjenje, skupina |
| `datumi` | mjesec, dan, godina, naslov, tekst, poveznica, natpis poveznice |
| `izvori` | obavezno, barem jedan |

Mogu se dodati i `zadaci`, `istrazivanja`, `teme` i `mjesta`. `teme` su pitanja za Iskru: polje `tm` kaže u koju temu idu (popis je na vrhu `site/js/iskra-teme.js`). Najlakše je kopirati postojeći paket, na primjer `ledeno-doba.json`, i zamijeniti tekst.

## Pravila za sadržaj

- Svaka činjenica mora imati izvor. Ako se znanstvenici ne slažu, to napišite.
- Kratke rečenice. Stručnu riječ objasnite pri prvom spominjanju.
- Svaki paket neka ima barem jednu stvar koja se radi izvan ekrana.
- Ne upisujte ime, adresu ni školu djeteta. Stranica je javna.

## Provjera na računalu

```
node alati/provjeri.mjs
```

## Brzi izazovi

- Tvrdnje za igru „Munja” i parovi za „Tko je stariji?” i „Tko je dulji?” su u `site/js/izazovi-podaci.js`.
- Pitanja za „Bijeg pred T. rexom” dolaze iz `site/js/pitanja.js`. Neka pitanje stane u jednu rečenicu, a objašnjenje u jednu do dvije.
- Glazba nastaje na uređaju, bez datoteka: teme su u `site/js/glazba.js`.
- Nasumični robot koji traži zastoje: `node testovi/majmun.cjs istra 390x700 45`.
- Cijela igra s jednim dnevnikom: `node testovi/cijela.cjs <izlaz> 440x956 2300 <profil>` prolazi prve četiri ekspedicije do muzeja (s petim argumentom `nastavi` ide dalje gdje je stao), a `bash testovi/redom.sh <profil> <izlaz>` zatim svih osam krajeva, svaki put iz muzeja na poziv s radija.
- Isti robot kao u Safariju na iPhoneu (igra ide ispod sata i adrese, gumbi ostaju u vidljivom dijelu): `IPHONE=1 node testovi/majmun.cjs istra 390x844 45`. Novi elementi sučelja zato koriste `var(--gore)` i `var(--dolje)` umjesto `env(safe-area-inset-…)`.

## Igrači i spremište dnevnika

Svako dijete upiše ime i odabere životinju. Isto ime i ista životinja otvaraju isti dnevnik na svakom uređaju.

- Adrese spremišta su u `site/data/spremiste.json`. Stranica se sama spoji s prvom koja se javi. Dok se nijedna ne javlja, igra radi, a dnevnici ostaju na uređaju.
- Spremište je Cloudflare Worker u mapi `spremiste`. Postavlja se samo pri svakoj promjeni grane `main`.
- Spremište čuva i zadnje stanje svakog dana u kojem se igralo, za zadnjih 7 takvih dana. Nakon brisanja dnevnika kopije nestaju za tjedan dana. Gumb **Vrati iz kopije** na stranici „Za roditelje” dodaje u dnevnik sve što u njemu nedostaje.
- Stanje veze i gumb **Provjeri** nalaze se na stranici „Za roditelje”.
- Probe kopija: `node testovi/kopije.mjs` (dvanaest dana igranja, brisanje i čišćenje) i `node testovi/kopije-stranica.cjs <izlaz>` (obriši dnevnik, pa ga vrati na stranici „Za roditelje”).
- Probe: `testovi/spoj.cjs` (četvero djece), `testovi/rub.cjs` (prekidi i istodobno igranje), `testovi/zivo.cjs` (objavljena stranica), `testovi/webkit.cjs` (pogon Safarija).

## Otvaranje i zaključavanje igre

`site/js/izdanje.js`: `otvoreno:true` pušta svakoga, `otvoreno:false` traži lozinku. Uz veći broj `epoha` svi igrači počinju ispočetka na svim uređajima. To radi alat, u dva koraka: `node alati/ispocetka.mjs 1 otvori` (novo, prazno spremište i igra otvorena svima; bez riječi `otvori` ostaje zaključana), objava, pa `node alati/ispocetka.mjs 2` (stari dnevnici trajno se brišu) i još jedna objava.
