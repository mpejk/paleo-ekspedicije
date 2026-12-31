// Izvori za krajeve i metode iz Priručnika: [naslov, adresa, za što]. Stranica za roditelje pokazuje samo one do kojih je igrač došao.
export const IZVORI_K={
 metode:[['Behrensmeyer, A. K. (1978): Taphonomic and ecologic information from bone weathering. Paleobiology 4','https://www.cambridge.org/core/product/identifier/S0094837300005820/type/journal_article','Trošenje kostiju na suncu.'],
  ['Jefremov, I. A. (1940): Taphonomy: New Branch of Paleontology','https://serc.carleton.edu/resources/19358.html','Početak tafonomije.'],
  ['When the levee breaks: bone transport in unsteady flows. Paleobiology','https://www.cambridge.org/core/journals/paleobiology/article/when-the-levee-breaks-experimentally-testing-dinosaur-and-mammal-bone-transport-in-unsteady-flows/7EABD0EB713023FA7F9B2194F58E89D6','Pokusi s kostima u vodi.']],
 k_gobi:[['Dashzeveg, D. i suradnici (2005): New stratigraphic subdivision of the Djadokhta Formation. American Museum Novitates 3498','https://digitalcommons.unl.edu/geosciencefacpub/209','Starost i magnetski zapis.'],
  ['Loope, D. B., Dingus, L. i suradnici: dine i odroni pijeska u Ukhaa Tolgodu','https://digitalcommons.unl.edu/geosciencefacpub/217','Kosi slojevi i zatrpane životinje.'],
  ['American Museum of Natural History: Fighting Dinosaurs','https://amnh.org/exhibitions/fighting-dinos','Velociraptor i Protoceratops u borbi.'],
  ['Turner, A. H., Makovicky, P. J., Norell, M. A. (2007): Feather quill knobs in the dinosaur Velociraptor. Science 317','https://phys.org/news109516799.html','Kvržice za pera.'],
  ['Manning, P. L. i suradnici: Dinosaur killer claws or climbing crampons? Biology Letters 2','https://pmc.ncbi.nlm.nih.gov/articles/PMC1617199','Pokus s robotskom nogom.'],
  ['Wiemann, J. i suradnici (2017): Dinosaur origin of egg color. PeerJ 5','https://peerj.com/articles/3706','Plavozelena jaja.'],
  ['Arizona State University: Oviraptor philoceratops','https://embryo.asu.edu/pages/oviraptor-philoceratops-dinosaurs','Čija su jaja.'],
  ['Otisak sastava kostiju iz Nemegta','https://rune.une.edu.au/web/handle/1959.11/30820','Kako se prepoznaje nalazište ukradene kosti.'],
  ['The Scientist: Mongolian Dinosaurs and the Poaching Problem','https://www.the-scientist.com/mongolian-dinosaurs-and-the-poaching-problem-30946','Povratak tarbosaura u Mongoliju.'],
  ['Fowler, D. W. i suradnici (2011): The predatory ecology of Deinonychus and the origin of flapping in birds. PLoS ONE 6','https://pmc.ncbi.nlm.nih.gov/articles/PMC3237572','Pandža drži plijen, krila drže ravnotežu.'],
  ['Schmitz, L., Motani, R. (2011): očni prsten i lov noću, UC Davis','https://www.ucdavis.edu/news/eyes-have-it-some-dinosaurs-were-nocturnal','Zašto velociraptor vjerojatno lovi u sumrak.'],
  ['University of Calgary: Dinosaur olfaction','https://www.ucalgary.ca/dinosaur-paleontology/research/dino-olfaction','Njuh dromeosaurida.'],
  ['University of Rhode Island: gnijezdo s 15 mladih protoceratopsa','https://www.uri.edu/news/?p=62526','Briga za mladunce.'],
  ['Yang, T.-R. i suradnici (2019): Reconstruction of oviraptorid clutches. Acta Palaeontologica Polonica 64','https://www.app.pan.pl/archive/published/app64/app004972018.pdf','Jaja u krugu i roditelj na gnijezdu.']]};
/** izvori za ono što je igrač dosad upoznao */
export const izvoriKrajeva=d=>{const K=Object.keys(IZVORI_K).filter(k=>d.koraci?.[k]?.uvod);return K.length?[...K.flatMap(k=>IZVORI_K[k]),...IZVORI_K.metode]:null;};
