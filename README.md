# Paleo Ekspedicije

**Otvori stranicu: https://mpejk.github.io/paleo-ekspedicije/**

Stranica za djecu koju zanima paleontologija. Četiri ekspedicije u 3D-u, laboratorij, atlas, karte, brzi izazovi, terenski dnevnik i istraživanja izvan ekrana. Na hrvatskom, uz engleske stručne nazive.

- Bez prijave, oglasa i praćenja. Svako dijete ima svoje ime i životinju, pa više djece igra na istom uređaju.
- Isto ime i ista životinja otvaraju isti dnevnik na mobitelu, tabletu i računalu. Na mrežu odlazi samo šifriran dnevnik.
- Radi na mobitelu, tabletu i računalu, a može se spremiti za rad bez interneta.
- Nalazišta, mjere i metode su stvarne. Što je rekonstrukcija, piše na stranici „Za roditelje”.

## Pokretanje na računalu

```
cd site
python3 -m http.server 8123
```

Zatim otvori http://localhost:8123.

## Novi sadržaj

Nove teme dodaju se bez programiranja. Upute su u [KAKO-DODATI.md](KAKO-DODATI.md).

## Mape

| Mapa | Sadržaj |
| --- | --- |
| `site` | cijela stranica, to se objavljuje |
| `site/data/paketi` | tematski paketi |
| `alati` | provjera sadržaja i popis datoteka |
| `spremiste` | malo spremište dnevnika (Cloudflare Worker), postavlja se samo pri svakoj objavi |
| `testovi` | automatske probe u pregledniku (Playwright) |
| `tools` | skripte kojima su izrađeni 3D modeli i karte |

Knjižnica three.js ima licencu MIT. Pisma National Park i Atkinson Hyperlegible Next imaju licencu SIL OFL.
