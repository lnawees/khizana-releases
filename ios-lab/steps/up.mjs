// The iPad put upright again.
export default (d) => [['upright', async () => [await d.turn('PORTRAIT'), await d.js('return [innerWidth, innerHeight]')]]];
