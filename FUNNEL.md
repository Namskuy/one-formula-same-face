# FUNNEL — One Formula, Same Face

Bismillah. Anchor: `makefun anchor 0d997938f035cab8416f531af1cf5043106be42f round 34830308`
(init di repo kosong, commit pertama).

## Kejujuran judging

Antigravity: TIDAK ada verdict. Kuota habis ~02:25 WIB 15 Des 2026, reset
~22 Des (LESSONS §14); Builder tidak memanggil agy/Gemini/GLM/Dahl. Adu di
bawah adalah penilaian Builder sendiri melawan 5 kriteria judge di RULES.txt
dan dua teks rank-1 asli formula sejenis yang di-fetch parent via API
(scene-locked tidy-panda-88 992ch; best-video eager-lynx-94 997ch). Tidak ada
verdict siapa pun yang dipalsukan.

## 12 kandidat konsep

1. **Mina34, 35mm film** — cahaya mengikuti wajah (bukan ruangan), audit
   kompas bayangan hidung.
2. Penjaga mercusuar tua, cat air, cahaya lentera — terlalu dekat pemenang
   lantern; wajah tertutup janggut.
3. Astronot anak, claymation, refleksi helm — wajah kecil di balik visor,
   face lock lemah (kriteria 2).
4. Penari balet, tinta wash, lampu panggung — medium mengaburkan fitur
   checkable; pose ekstrem merusak likeness.
5. Barber cyberpunk, neon rim — palette neon creep sulit di-ΔE, light lock
   bertabrakan dengan scene siang.
6. Nenek koki, gouache, jendela dapur — hangat tapi light berubah per scene;
   dekat medium pemenang 1.
7. Samurai, woodblock, cahaya fajar samping — gaya flat menghapus skin
   texture/pores (kriteria 2/3).
8. Saxofonis jazz, noir B/W, blinds — palette hex tidak berlaku; B/W
   menyembunyikan palette creep, bukan menguncinya.
9. Peternak lebah, makro, tekstur veil — veil menutup wajah; hands/gloves
   tidak tercek.
10. Pelari maraton, foto sport, matahari noon — keringat/motion blur =
    drift; light outdoor tidak bisa dipin 3200K secara masuk akal.
11. Penyanyi opera, cat minyak chiaroscuro — medium painterly melunakkan
    eye spacing/brow; lambat direproduksi orang kedua.
12. Barista robot, 3D Pixar-like — terlalu dekat pemenang 2; wajah robot
    tidak punya skin texture/hairline untuk kriteria 2.

## Saringan 12 → 6 → 3 → 1

- 12→6: buang 2 (tiruan lantern), 3 (visor), 7 (flat), 9 (veil), 10 (blur),
  12 (tiruan Pixar). Sisa 1,4,5,6,8,11.
- 6→3: buang 4 (tinta kabur), 5 (neon creep), 11 (painterly). Sisa
  1 Mina film, 6 nenek gouache, 8 jazz noir.
- Pairwise final (dua arah, kriteria judge berurutan):
  - 1 vs 6: 1 menang kriteria 3 (key/rim/WB/ratio terpin angka vs cahaya
    jendela berubah) dan 5 (ambang sim/ΔE/bayangan hidung vs cek rasa);
    6 menang kehangatan scene. Dibalik urutan label, hasil sama: kriteria
    3 adalah pembeda pertama yang besar. → 1.
  - 1 vs 8: 8 menang mood/kontras, kalah kriteria 3 palette (B/W tidak
    bisa di-ΔE) dan 4 (blinds mengunci scene, slot scene tidak bebas). → 1.
  - 6 vs 8: 6 menang kriteria 2 (wajah+kulit terlihat) dan 4 (wardrobe/
    scene bebas); 8 menang light direction. → 6 runner-up.
- Pemenang funnel: kandidat 1, Mina 35mm film.

## Adu vs dua teks pemenang asli (penilaian Builder, bukan Antigravity)

Vs scene-locked (992ch, kucing Milo + lantern, 6 shot video + suara):
- Kita kalah: kedalaman workflow video (LoRA, Kling, LUT, audio berlapis)
  dan jumlah scene.
- Kita menang untuk brief INI (gambar, 3 scene): kriteria 2 fitur wajah
  manusia checkable (eye spacing 1-width, brow, nose, lip, hairline peak,
  mole asimetris) vs garis kucing; kriteria 3 light terpin (3200K cam-L
  45° 3:1, rim 5600K, WB3800K, palette 3 hex) vs glow lentera; kriteria 4
  slot bernama+default pose/wardrobe/camera/scene vs hanya [aksi][kamera];
  kriteria 5 pass/fail berambang (sim≥.86, ΔE≤4, 5 jari, bayangan hidung)
  vs QC frame video.
- Perbaikan yang diterapkan dari kekalahan itu: seed terkunci tidak naik,
  sheet→REF, ambang ΔE, fix ladder tanpa ganti seed — struktur kedalaman
  spec-nya dipelajari, karakter/teksnya tidak ditiru.

Vs best-video (997ch, Milo Pixar 3D, ComfyUI/AnimateDiff + audio):
- Kita kalah: reprodusibilitas versi model (workflow.json, SHA256, VAE,
  sampler) dan parameter motion.
- Kita menang: kriteria 2 spesifisitas wajah; kriteria 3 palette hex +
  key/rim/contrast/WB eksplisit (mereka hanya "soft warm lighting");
  kriteria 4 slot+default; kriteria 5 ambang pass/fail tiap cek (mereka
  "验眼色纹路" tanpa angka).
- Perbaikan diterapkan: sheet front/¾/profile→REF, FaceID weight .82,
  REF tidak pernah diganti render terakhir, parameter seed/steps/CFG.

Risiko jujur: kepadatan telegrafis 997ch bisa kalah keterbacaan dari entry
prosa rapi di mata judge GLM; itu harga mengisi budget spec (LESSONS §15:
formula pemenang isi mendekati batas).

## Twist orisinal + dimensi keunggulan

Twist: **light follows Mina, not the room** — key 3200K cam-L 45° identik di
ferry fajar, warung malam, dan salju noon (lokasi bertentangan, cahaya
sama), diaudit mekanis lewat **kompas bayangan hidung**: bayangan harus
jatuh ke R dan ≤.6× panjang hidung. Bukan flip-test Sora, bukan label-truth
produk.

Dimensi mengalahkan entry formula kemarin (lock-the-character 998ch yang
video/suara/lip-sync; product-photo 747ch tanpa wajah): **specificity +
consequence** — geometri wajah berasio (oval1:1.42, eyes1-width), tanda
asimetris tercek sisi (mole L-jaw, peak R-hairline, 2 studs L-ear), light
lock berangka penuh, dan checklist berambang yang memetakan harfiah kelima
kriteria judge; craft: 997/1000 karakter terpakai spec yang bisa
dieksekusi, swap-only.

## L5 checklist

1. [x] Panjang budget formula: 997/1000 (terukur, lihat README).
2. [x] Pre-screen: nama (Mina), ≥2 kelompok angka (seed/K/hex/rasio),
   artefak (REF), twist, callback (key cam-L3200K all3 menggemakan LIGHT).
3. [x] R1: pengguna yang render drift membayar regen; fix ladder jelas.
4. [x] Satu gambar: Mina sama, cahaya sama, tiga lokasi.
5. [x] Bukan padding: hapus satu baris = satu kriteria judge hilang.
6. [x] Bukan meta.
7. [x] Familiar (formula karakter) tidak dibuang; konsekuensi konkret.
8. [x] Pairwise dua arah konsisten di final 3.
9. [x] Tool berguna: template paste-ready slot+default.
10. [x] Verdict mengutip klausa pembeda (light lock, ambang QC).
