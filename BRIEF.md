# BRIEF — Spot the Difference $100 (15 Des 2026)

## A. Bounty
- Slug: best-spot-the-difference-game-20261215-0400
- Judul: Make the best spot the difference game
- Hadiah total: $100, 50 paid places (1:$20 2:$11 3:$7 4:$5 5:$3 6-14:$2 15-50:$1)
- Buka: 15 Des 2026 11:00 WIB; tutup: 16 Des 2026 11:00 WIB (24 jam)
- Entry fee: null (terverifikasi API 15 Des ~11:08 WIB, status open, quota can_submit)
- Gate: game statis desktop browser keyboard+mouse, tanpa network; repo publik
  (atau source bundle) dibuat setelah buka, lisensi OSI, main.ts Node 22 di root,
  vendor/makefun-game.ts utuh dari kit, game/index.html + semua file di game/,
  3-4 screenshot PNG/JPEG render asli (sisi panjang <=1280, sisi pendek >=480,
  <=256 KiB), dossier via buildDossier.
- Jenis: game (program/v1, blind rounds, juri AI pairwise dari screenshot+outline)

## B. Benchmark — ronde sama sebelumnya + papan berjalan
Ronde 21 Nov 2026 (best-spot-the-difference-game-20261121-0451): 5.230 submission,
paid top-10 @ $5. Judul awal/terlihat didominasi Harbour/Lantern ("Harbour Lamp",
"DOUBLE HARBOUR 3 scenes 7 each", "Lantern Row", "Harbor Hunt", "Double Take
6 scenes 50 differences magnifier+keyboard", "Pasar Pagi", "Kembar Tak Sama").
Papan berjalan 15 Des 11:08 WIB: 47 submission, judul lagi-lagi Twin Lanterns /
Lantern Harbor / Lantern Market / Twin Tides (saturasi motif lantern-harbour),
satu menonjol mekanik: "DIMLIGHT MARKET 4 scenes, 34 differences, 5 light
levels, 3 hints", satu "Wizard's Tower Atelier".
Garis paid/top-10: skor juri tidak dipublikasikan (metricsWithheld); proksi yang
bisa diamati = kedalaman tertera di judul pemenang/penantang (3-6 scene,
34-50 perbedaan, magnifier, keyboard, hints). Untuk top-10 butuh >=4 scene,
>=34 perbedaan, mekanik khas yang TERLIHAT di screenshot, bukan cuma di kode.
Kalimat wajib: "Entry ini mengalahkan juara 1 di kejelasan screenshot + kedalaman
karena 4 scene padat berbeda tema (40 perbedaan), counter sisa besar, marker
bernomor, timer+hint+skor terlihat dalam satu frame, dan motif non-lantern."

## C. Motif dominan papan
- Dominan: lantern/harbour/twin (jenuh — hindari), scene tunggal sederhana.
- Yang menang (dari judul+aturan juri): banyak scene, perbedaan adil-tapi-tersembunyi,
  kesulitan naik, marker memuaskan, hint berperilaku, tekanan waktu terlihat,
  scene layak dipelajari, struktur file satu-tugas.
- Dihukum: bukan game playable, screenshot tanpa marker/counter, salinan komersial,
  perbedaan mustahil/terlalu jelas, satu scene tipis.
- Bukan pembeda: kata "Twin" di judul, jumlah file, klaim di README.

## D. Gap ke top-10 (K5)
- Garis top-10: tidak ada angka publik; proksi kedalaman di atas.
- Target kita: 4 scene x 10 perbedaan = 40, 3 tingkat kesulitan waktu,
  hint terbatas, penalti klik salah, streak, keyboard penuh, magnifier.
- Vonis: LAYAK — gratis, 50 paid places, build statis deterministik.

## E. Kandidat (K1)
Lihat CANDIDATES.md (10 kandidat, duel ke 3 finalis, bangun #1).
Pemenang: "The Clockmaker's Twins" — 4 ruang kerja berbeda (atelier jam,
greenhouse, kabin kereta malam, dek observatorium), tiap scene digambar
prosedural padat, 10 perbedaan adil per scene.

## F. Rencana eksekusi (game)
- Screenshot cover WAJIB: dua panel nyaris identik berdampingan, >=3 marker
  ditemukan, beberapa belum, counter "7 LEFT" besar, timer, skor, hint.
- 4 screenshot: cover mid-game scene1, scene2 mid, scene3 mid, scene4/end.
- Mekanik: klik salah -5 detik + guncang; hint lingkaran berdenyut (3/scene);
  streak x2; timer per scene menurun (150/135/120/105 dtk); skor + bintang;
  keyboard: panah gerakkan kursor bidik, Enter tandai, H hint, R restart,
  1-4 pilih scene (setelah terbuka), M mute. Suara WebAudio prosedural.
- Budget: game/ jauh di bawah 993 file/48MiB; screenshot <=256KiB.
- Loop uji: tes logika Node (perbedaan unik, hit-test, skor), render headless
  Chromium 4 shot, inspeksi visual, main.ts 2x byte-identik dossier.

## G. Verifikasi pra-submit
- [ ] Gate RULES terpenuhi (file, referensi lokal, screenshot, dossier)
- [ ] main.ts 2x byte-identik
- [ ] Revisi via edit (>=2 pesan write/edit)
- [ ] Kit check 0 failed
- [ ] git status bersih, tanpa file kit ter-commit
- [ ] BRIEF.md + CANDIDATES.md lengkap
- [ ] Tanpa secret di repo/bundle

## QC rubrik 100 (self-assessment, bukan prediksi)
- Relevansi 20: 19 (semua kriteria juri 1 terlihat di cover)
- Originalitas 20: 17 (motif clockmaker/greenhouse/kereta/observatorium vs lantern)
- Kualitas eksekusi 20: 18 (4 scene padat, 40 perbedaan, tes logika)
- Kreativitas 15: 12 (streak, penalti waktu, magnifier, bintang)
- Nilai komunitas 15: 12 (playable top-10 di makefun.gg, keyboard penuh)
- Presentasi 10: 9 (counter besar, marker bernomor, HUD satu frame)
- Total: 87/100 (>=85, lanjut submit)
