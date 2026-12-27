// The sources alone, from `saves`, with Khizana begun anew.
import saves from './saves.mjs';
export default (d) => saves(d).filter(([n]) => /^home|sources/.test(n));
