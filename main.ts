// One Formula, Same Face — writes the reusable face/style/light formula.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Paste FACE+LIGHT verbatim;swap slots only.
FACE='Mina34 oval1:1.42,eyes1-width apart almond#3B2416,low straight brows,short wide nose,full lower lip,skin#C68642 pores,3mm mole L-jaw,hair#14100E centre-part collarbone,peak R-hairline,L-ear2studs'
LIGHT='35mm film matte fine-grain #C68642/#274156/#E9D8A6 key3200K cam-L45°3:1 rim5600K-R WB3800K soft-contrast;light follows Mina not room'
TEMPLATE FACE+LIGHT+[POSE=stand¾ gaze][WARDROBE=indigo jacket][CAMERA=50mm eye-level4:5][SCENE=studio] NEG lookalike,filter,extra-fingers,text
PARAM Flux seed90210 fixed 28st CFG3.5 FaceID.82 style.65;sheet front/¾/profile#808080→REF,reuse REF never last.
SCENES FACE+LIGHT:1 dawn ferry yellow-coat rail35mm;2 night noodle-steam red-apron bowl85mm;3 noon snow teal-parka sled24mm-low;key cam-L3200K all3.
CHECK pass/fail sim≥.86REF;moleL/peakR/studs;eyes/brows/lip=sheet;5fingers;nose-shadow R≤.6nose;ΔE≤4 grain-even no-plastic;FAIL same-seed FaceID→.90 regen,never edit FACE/seed.
New face:swap FACE+REF only.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`gate: entry is ${chars} chars, must be 1-1000`);
}
for (const marker of ["FACE=", "LIGHT=", "[POSE=", "SCENES", "CHECK"]) {
  if (!ENTRY.includes(marker)) throw new Error(`missing marker ${marker}`);
}
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back differs from entry");
console.log(`entry.txt written: ${chars} chars`);
