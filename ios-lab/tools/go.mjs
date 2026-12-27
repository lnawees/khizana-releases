// node go.mjs <phone|pad> <steps.mjs>
import path from 'node:path';
import { Device, steps } from './drive.mjs';

const d = new Device(process.argv[2]);
const m = await import(path.resolve(process.argv[3]));
try { await d.session(); } catch (e) { console.log(`no session: ${e.message}`); }
process.exit((await steps(d, m.default(d))) ? 1 : 0);
