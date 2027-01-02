// Starost riječima: milijuni godina, a za ledeno doba tisuće.
import {br} from './ui.js';
/** broj u milijunima godina → „150 milijuna godina” ili „40 000 godina” */
export const godina=ma=>ma<.5?`${br(Math.round(ma*1e6))} godina`:`${ma} milijuna godina`;
/** zapis starosti nalaza: brojke bez riječi su milijuni, a zapis koji već kaže „godina” ostaje kakav jest */
export const starostN=s=>!s?'':/godin/.test(s)?s:/\d/.test(s)?`${s} milijuna godina`:s;
