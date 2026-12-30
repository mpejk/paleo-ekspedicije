# Paleo Ekspedicije

**Otvori stranicu: https://mpejk.github.io/paleo-ekspedicije/**

Stranica za djecu koju zanima paleontologija. Četiri ekspedicije u 3D-u, laboratorij, atlas, karte, brzi izazovi, terenski dnevnik i istraživanja izvan ekrana. Na hrvatskom, uz engleske stručne nazive.

- Bez prijave, oglasa i praćenja. Sve što dijete napravi ostaje na njegovu uređaju.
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
| `testovi` | automatske probe u pregledniku (Playwright) |
| `tools` | skripte kojima su izrađeni 3D modeli i karte |

Knjižnica three.js ima licencu MIT. Pisma National Park i Atkinson Hyperlegible Next imaju licencu SIL OFL.
