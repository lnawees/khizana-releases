// The sources and the long book alone, from `saves`, with Khizana begun anew (its books are there already).
import saves from './saves.mjs';
export default (d) => saves(d).filter(([n]) => /^home|^added|^a long book|sources/.test(n));
