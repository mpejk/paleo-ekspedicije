# Spremište dnevnika

Mali Cloudflare Worker s bazom D1. Zahvaljujući njemu isti igrač nastavlja igru na mobitelu, tabletu i računalu.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mpejk/paleo-ekspedicije/tree/main/spremiste)

1. Klikni gumb, prijavi se (besplatan račun) i potvrdi. Baza se otvori sama.
2. Na kraju dobiješ adresu oblika `https://paleo-spremiste.<ime>.workers.dev`.
3. Upiši je u `site/data/spremiste.json` u polje `adresa`.

Što se sprema: šifriran dnevnik pod ključem izračunatim iz imena igrača i njegove životinje. Ključ i šifra nastaju na uređaju, a spremište ne zna ni ime ni sadržaj.

Provjera na vlastitom računalu: `npm install`, `npm run dev`, zatim `node ../testovi/spremiste.cjs http://localhost:8787`.
