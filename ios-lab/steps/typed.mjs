// PLAT-17: what one types in a box that looks for words stays as it was typed: «hgh» (الا with the English keyboard on, KBD-1) must not become «Ugh».
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const BOX = `const a = document.activeElement; return { in: a?.tagName + ' ' + (a?.dataset.in || a?.dataset.fq || a?.dataset.search || ''), says: a?.value ?? null, attrs: ['autocorrect', 'autocapitalize', 'spellcheck'].map((k) => a?.getAttribute(k)) };`;
const words = 'hgh teh adn recieve ';
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  // (the robot turns the keyboard's own help off as it starts: a reader's iPad has it on)
  ['the keyboard as a reader has it', () => d.ask('POST', `${d.s}/appium/settings`, { settings: { keyboardAutocorrection: true, keyboardPrediction: true } })],
  ['the search box', async () => { await d.tapOn('[data-act=findopen], .hsearch, input[type=search]'); await nap(1800); await d.type(words); await nap(1200); await d.shot('search'); const b = await d.js(BOX); if (b.says !== words && b.says !== words.trim()) throw new Error(JSON.stringify(b)); return b; }],
  ['a bare box, for comparison', async () => { await d.js(`document.activeElement?.blur(); const e = document.createElement('input'); e.id = 'bare'; e.style.cssText = 'position:fixed;z-index:9999;top:200px;left:100px;width:400px;height:60px;font-size:20px;background:#fff'; document.body.append(e); return 1`); await nap(900); await d.tapOn('#bare'); await nap(1200); await d.type(words); await nap(1200); await d.shot('bare'); const b = await d.js(BOX); await d.js(`document.getElementById('bare').remove(); return 1`); return b; }],
];
