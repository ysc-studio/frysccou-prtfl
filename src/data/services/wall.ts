import { SAMPLES } from "./samples";
import { WORK } from "./work";

const [consentido, tokenit, investor, tiktts, zatobox, laizy] = WORK.map((work) => work.img);
const [mossa, parla, meridian, tide] = SAMPLES.map((sample) => sample.img);

export const WALL = [
  [consentido, meridian, tiktts, parla],
  [mossa, tokenit, tide, zatobox],
  [laizy, investor, consentido, mossa],
];
