import type { ProjectEntry } from "."

export const ebupotUploader: ProjectEntry = {
    slug: "ebupot-uploader",
    id: {
        category: "Bot RPA · Pajak",
        title: "Uploader massal bukti potong e-Bupot",
        summary:
            "Bot yang mengunggah ±2.400 PDF bukti potong per bulan ke sistem RPA internal secara bertahap, dan aman dijalankan ulang tanpa membuat data ganda.",
        facts: [
            { label: "Peran", value: "Dikerjakan sendiri" },
            { label: "Periode", value: "Agustus 2026" },
            { label: "Dijalankan", value: "Dobel-klik file .bat, plus mode dry-run dan ulang yang gagal" },
            { label: "Volume", value: "±2.400 PDF per bulan" },
        ],
        metrics: [
            { value: "112 ms", label: "per file pada uji lokal" },
            { value: "2.360", label: "file tersimpan dalam satu kali jalan, tanpa gagal" },
            { value: "49", label: "putaran unggah manual per bulan yang digantikan" },
        ],
        problem: [
            "Setiap bulan ada ±2.400 PDF bukti potong pajak yang harus masuk ke sistem RPA. Unggahannya manual: 50 file per putaran, tunggu, lalu ulangi sampai 49 putaran.",
            "Cara manual ini sempat meninggalkan 48 baris data ganda di produksi, karena tidak ada cara mudah untuk tahu file mana yang sudah masuk dan mana yang belum.",
        ],
        role: [
            "Membangun uploader dengan Node.js 18 memakai fitur bawaannya (fetch, FormData, crypto), tanpa library tambahan selain dotenv.",
            "Merancang deteksi duplikat bertingkat, batch dengan retry, karantina, dan progres yang bisa dilanjutkan.",
            "Membuat launcher .bat untuk mode normal, dry-run, dan ulang yang gagal, supaya bisa dijalankan staf non-teknis.",
            "Pendekatannya mengadaptasi uploader serupa yang sudah dipakai tim untuk e-Faktur; kodenya saya tulis sendiri.",
        ],
        flow: [
            { title: "Cek awal", description: "Launcher memastikan Node 18+, konfigurasi, dan folder sumber siap, dan memberi peringatan kalau targetnya server." },
            { title: "Pindai & saring", description: "Semua PDF dipindai. File yang sudah pernah diproses dilewati lewat nama dan ukuran, lalu hash SHA-256." },
            { title: "Kirim per batch", description: "File dikirim per batch (default 25, tidak melebihi batas unggah server) dengan timeout dan 3 kali retry." },
            { title: "Verifikasi", description: "Hanya file yang dikonfirmasi server yang ditandai selesai, jadi file yang diam-diam tidak tersimpan ikut ketahuan." },
            { title: "Simpan progres", description: "Progres disimpan setelah setiap batch sehingga bisa dilanjutkan. File yang gagal 3 kali dikarantina." },
        ],
        shotsNote:
            "Jendela terminal dibuat ulang dari pesan yang dicetak uploader. Nama file dan alamat server diganti data dummy; angka ringkasannya dari uji lokal satu bulan penuh.",
        shots: [
            {
                kind: "mockup",
                mockup: "ebupot-run",
                alt: "Jendela terminal uploader e-Bupot: cek awal, pemindaian, progres per batch, dan ringkasan akhir",
                caption: "Satu kali jalan: cek awal, pemindaian dan penyaringan duplikat, progres per batch, lalu ringkasan akhir.",
            },
        ],
        decisions: [
            {
                title: "Aman dijalankan ulang",
                description:
                    "Cek nama dan ukuran file dulu karena cepat, baru hash SHA-256 kalau perlu. Menjalankan ulang uploader tidak akan pernah membuat data ganda.",
            },
            {
                title: "Percaya konfirmasi server",
                description:
                    "File baru dianggap selesai kalau server mengonfirmasinya, bukan sekadar karena permintaannya sukses. File yang diam-diam tidak tersimpan tetap ketahuan.",
            },
            {
                title: "Progres disimpan secara atomik",
                description: "State ditulis ulang secara atomik setelah setiap batch, jadi listrik mati atau jendela yang tertutup tidak merusak progres.",
            },
            {
                title: "Karantina, bukan berhenti",
                description: "File yang gagal 3 kali dipisahkan, supaya satu file bermasalah tidak menghentikan ribuan file lainnya.",
            },
        ],
        results: [
            "Uji lokal satu bulan penuh: 2.360 file tersimpan dalam 4 menit 37 detik (112 ms per file), tanpa ada yang gagal.",
            "49 putaran unggah manual per bulan diganti satu kali jalan yang bisa dilanjutkan kapan saja.",
            "Data ganda seperti 48 baris yang dulu tertinggal di produksi dicegah sejak awal.",
        ],
        stack: ["Node.js 18", "Fetch API", "FormData", "SHA-256 (crypto)", "Batch script"],
        note: "Angka kecepatan diukur di lingkungan lokal. Alamat server, nama tabel, dan cara penanganan kunci API tidak ditampilkan. Kode tidak dipublikasikan.",
    },
    en: {
        category: "RPA bot · Tax",
        title: "Bulk uploader for e-Bupot tax slips",
        summary:
            "A bot that uploads about 2,400 tax-slip PDFs a month to the internal RPA system in batches, and is safe to re-run without creating duplicates.",
        facts: [
            { label: "Role", value: "Solo" },
            { label: "Period", value: "August 2026" },
            { label: "How it runs", value: "Double-click a .bat file, plus dry-run and retry-failed modes" },
            { label: "Volume", value: "About 2,400 PDFs a month" },
        ],
        metrics: [
            { value: "112 ms", label: "per file in a local test" },
            { value: "2,360", label: "files saved in a single run, none failed" },
            { value: "49", label: "manual upload rounds a month replaced" },
        ],
        problem: [
            "Every month about 2,400 tax-slip PDFs have to go into the RPA system. Uploading was manual: 50 files per round, wait, and repeat for 49 rounds.",
            "Doing it by hand had left 48 duplicate rows in production, because there was no easy way to tell which files were already in and which were not.",
        ],
        role: [
            "Built the uploader on Node.js 18's built-in fetch, FormData, and crypto, with no extra libraries besides dotenv.",
            "Designed the layered duplicate check, batches with retries, quarantine, and progress that can resume.",
            "Made .bat launchers for normal, dry-run, and retry-failed runs, so non-technical staff can use it.",
            "The approach follows a similar uploader the team already used for e-Faktur; I wrote the code myself.",
        ],
        flow: [
            { title: "Pre-checks", description: "The launcher checks for Node 18+, the configuration, and the source folder, and warns when the target is a server." },
            { title: "Scan & filter", description: "Every PDF is scanned. Files already processed are skipped by name and size, then by SHA-256 hash." },
            { title: "Send in batches", description: "Files go out in batches (25 by default, never above the server's upload limit) with a timeout and 3 retries." },
            { title: "Verify", description: "Only files the server confirms are marked done, so files it silently dropped are caught." },
            { title: "Save progress", description: "Progress is saved after every batch so a run can resume. A file that fails 3 times is quarantined." },
        ],
        shotsNote:
            "The terminal window is rebuilt from the messages the uploader prints. File names and the server address are dummy data; the summary figures come from a local test on a full month.",
        shots: [
            {
                kind: "mockup",
                mockup: "ebupot-run",
                alt: "e-Bupot uploader terminal: pre-checks, scan, per-batch progress, and the final summary",
                caption: "One run: pre-checks, scanning and duplicate filtering, progress per batch, then the final summary.",
            },
        ],
        decisions: [
            {
                title: "Safe to re-run",
                description: "Name and size are checked first because they are fast, then a SHA-256 hash when needed. Re-running the uploader never creates duplicates.",
            },
            {
                title: "Trust the server's confirmation",
                description:
                    "A file only counts as done when the server confirms it, not just because the request succeeded. Files the server silently dropped are still caught.",
            },
            {
                title: "Atomic progress",
                description: "The state file is rewritten atomically after every batch, so a power cut or a closed window can't corrupt progress.",
            },
            {
                title: "Quarantine, don't stop",
                description: "A file that fails 3 times is set aside, so one bad file can't hold up thousands of others.",
            },
        ],
        results: [
            "A local test on a full month: 2,360 files saved in 4 minutes 37 seconds (112 ms per file), with no failures.",
            "49 manual upload rounds a month became one run that can resume at any time.",
            "Duplicates like the 48 rows once left in production are prevented from the start.",
        ],
        stack: ["Node.js 18", "Fetch API", "FormData", "SHA-256 (crypto)", "Batch script"],
        note: "Speeds were measured locally. The server address, table names, and how the API key is handled are left out. The code is not public.",
    },
}
