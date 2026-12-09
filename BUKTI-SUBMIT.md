# BUKTI-SUBMIT — Funniest "I'm Not a Robot" Proof v3

- **Bounty:** https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8 ($2, top 3, final 10 Des 2026 07:00 WIB)
- **Repo reuse:** Junior-Coding-ID/robot-proof-one-line-v2 (tidak dibuat repo baru)
- **Build dir:** `~/workspace/bounty-00h30-10des/robot-proof-v3-build/` (clean-room, fresh write — tidak membaca/menyalin file build lama)

## FINAL LOCK v3 (FASE 2 ChatGPT-2 REPLACE atas FASE 1)

```text
A pigeon stole the chip from my hand; I apologized for startling it when I reached for the rest.
```

- 19 kata, 96 karakter, 1 kalimat, ASCII, tanpa trailing newline.
- Jawaban lama v-next TIDAK dipakai: "I held a grudge against my microwave for two years because its beep sounded sarcastic the morning I got dumped." (111 kar, 20 kata — NULL R2 karena main.ts-nya tidak menulis /output/entry.txt).
- Cadangan (tidak dipakai): Lemon 14 kata/74 kar; Conductor FASE 1 22 kata/133 kar.
- Pigeon = final lock sesi Rebuild lama (E04) yang TIDAK PERNAH di-submit (R1 = parkir $14, R2 = microwave) — sah dipakai sebagai v3.

## Percakapan AI

- **FASE 1 (ChatGPT, share):** https://chatgpt.com/share/6b1998f6-4858-83ec-aeac-18678c5b9b4e
- **FASE 2 (ChatGPT-2, share):** https://chatgpt.com/share/6b199fe5-c1c8-83ec-8d04-40f3f7df5528

## Hasil tes (10 Des 2026, Node v24.22.1, perintah `node main.ts`)

Program dijalankan 2x dari keadaan bersih (`rm -rf /output` sebelum tiap run).
Kedua run menulis `/output/entry.txt` yang byte-identik satu sama lain DAN
sama persis dengan `entry.txt`.

| Artefak | sha256 |
| --- | --- |
| `entry.txt` | `37e6fa3dc30790599f15e9512685c6195213787db1f497d739f8f090019024e6` |
| `/output/entry.txt` run 1 | `37e6fa3dc30790599f15e9512685c6195213787db1f497d739f8f090019024e6` |
| `/output/entry.txt` run 2 | `37e6fa3dc30790599f15e9512685c6195213787db1f497d739f8f090019024e6` |
| `main.ts` | `ca7dd2ed3fcc4e50a82ad1fd6482a48693b1a4cc26af19fd4a139773085f5cd6` |
| `README.md` | `27bdbb4f14ecbf53481184633a784421c4594f4b6fa6ec27c2120ad564282ece` |
| `LICENSE` | `f08b88d6768f63f0bb23457f4b2d9b39d74bfa9bd9babfa042c377fac9e942e1` |

- `entry.txt`: 96 byte, 0 newline (1 baris), tanpa trailing newline, ASCII only,
  19 kata, 1 kalimat, cocok persis (byte-for-byte) dengan FINAL LOCK di atas.
- `entry.txt` TIDAK berubah selama proses build (sha256 sama sebelum/sesudah tes).
- `main.ts` ditulis dalam 2 pesan terpisah: tulis penuh → tes run 1 → edit
  perbaikan nyata (validasi 1 kalimat + cek ulang word count file output) → tes run 2.
- Gerbang kritis TERPENUHI: `main.ts` MENULIS `/output/entry.txt` (bukan cuma
  print ke stdout), lalu baca kembali dan bandingkan byte-for-byte + sha256;
  mismatch → exit 1.
- README.md memuat 3 badge live make.fun (kompetisi + rank + reward) sebagai
  image link Markdown di bagian atas, URL verbatim — syarat lolos 422 repo_readme.

## Status submit

BELUM di-commit / di-push / di-upload / di-submit — upload + push dilakukan
parent sesudah verifikasi (sesuai tugas build lokal ini).
