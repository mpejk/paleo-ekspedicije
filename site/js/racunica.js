// Formule koje koriste i 3D svijet i obične stranice.
export const G9=9.81;
/** brzina (m/s) iz dvostrukog koraka i visine kuka, u metrima; Alexander 1976. */
export const brzinaIzKoraka=(SL,h)=>.25*Math.sqrt(G9)*Math.pow(SL,1.67)*Math.pow(h,-1.17);
/** masa (kg) dvonošca iz opsega bedrene kosti (mm); Campione i sur. 2014. */
export const masaIzOpsega=c=>10**(2.754*Math.log10(c)-.683)/1000;
