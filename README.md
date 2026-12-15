# One Formula, Same Face

[![Make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![Rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/Namskuy/one-formula-same-face/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![Reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/Namskuy/one-formula-same-face/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

Bounty: https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631

A reusable AI image formula that locks one face, one style and one light
across three scenes: paste the FACE and LIGHT blocks verbatim, swap only the
named slots. The light follows the character, not the room, and a
nose-shadow compass check audits light direction mechanically.

## Run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Node 22+. The program self-checks the 1–1000 character gate and read-back.

## Entry (997 characters, measured)

```text
Paste FACE+LIGHT verbatim;swap slots only.
FACE='Mina34 oval1:1.42,eyes1-width apart almond#3B2416,low straight brows,short wide nose,full lower lip,skin#C68642 pores,3mm mole L-jaw,hair#14100E centre-part collarbone,peak R-hairline,L-ear2studs'
LIGHT='35mm film matte fine-grain #C68642/#274156/#E9D8A6 key3200K cam-L45°3:1 rim5600K-R WB3800K soft-contrast;light follows Mina not room'
TEMPLATE FACE+LIGHT+[POSE=stand¾ gaze][WARDROBE=indigo jacket][CAMERA=50mm eye-level4:5][SCENE=studio] NEG lookalike,filter,extra-fingers,text
PARAM Flux seed90210 fixed 28st CFG3.5 FaceID.82 style.65;sheet front/¾/profile#808080→REF,reuse REF never last.
SCENES FACE+LIGHT:1 dawn ferry yellow-coat rail35mm;2 night noodle-steam red-apron bowl85mm;3 noon snow teal-parka sled24mm-low;key cam-L3200K all3.
CHECK pass/fail sim≥.86REF;moleL/peakR/studs;eyes/brows/lip=sheet;5fingers;nose-shadow R≤.6nose;ΔE≤4 grain-even no-plastic;FAIL same-seed FaceID→.90 regen,never edit FACE/seed.
New face:swap FACE+REF only.
```

See FUNNEL.md for the 12→6→3→1 funnel and the honest judging notes
(no Antigravity verdict — quota exhausted).
