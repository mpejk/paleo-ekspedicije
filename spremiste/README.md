# Spremište dnevnika

Mali Cloudflare Worker zahvaljujući kojem isti igrač nastavlja igru na mobitelu, tabletu i računalu. Postavke su u `wrangler.jsonc` u korijenu repozitorija, a Cloudflare ga sam postavi pri svakom slanju na granu `main`. Svaki igrač ima svoju malu bazu (Durable Object sa SQLiteom).

Adresa spremišta upisana je u `site/data/spremiste.json`. Ako je polje prazno, igra radi samo na jednom uređaju.

Što se sprema: šifriran dnevnik pod ključem izračunatim iz imena igrača i njegove životinje. Ključ i šifra nastaju na uređaju, a spremište ne zna ni ime ni sadržaj.

Provjera na vlastitom računalu: u korijenu `npx wrangler dev --port 8787`, zatim `node testovi/spremiste.cjs http://localhost:8787`. Cijeli put s dva uređaja: `node testovi/igraci.cjs /tmp/igraci http://localhost:8787`.

## Prijave grešaka

Stanka, pa „Prijavi grešku” šalje `PUT /prijave`. Poruka je već na uređaju šifrirana javnim ključem iz `site/data/prijave.json`, pa je spremište ne može pročitati. Popis i čitanje traže kod urednika (`#prijave` na stranici ili `alati/prijave.mjs`). Kod nije u repozitoriju. Provjera: `node testovi/prijava.cjs /tmp/prij <kod> http://localhost:8787`.
