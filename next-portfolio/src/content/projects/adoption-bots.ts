import type { ProjectEntry } from "."

export const adoptionBots: ProjectEntry = {
    slug: "adoption-bots",
    id: {
        category: "Bot RPA · Dashboard",
        title: "Bot pemantau adopsi sistem & reminder otomatis",
        summary:
            "Dua bot dan sepasang kartu dashboard yang menggantikan rekap manual bulanan: menarik log pemakaian, menghitung status tiap pengguna terhadap target 60%, memperbarui dashboard dan workbook, lalu mengirim email pengingat.",
        facts: [
            { label: "Peran", value: "Dikerjakan sendiri: bot, API, dan kartu dashboard" },
            { label: "Periode", value: "April 2025 – Oktober 2026" },
            { label: "Cakupan", value: "2 sistem internal, 3 cabang, target 60%" },
            { label: "Jadwal", value: "Otomatis tiap 5 menit lewat Task Scheduler" },
        ],
        metrics: [
            { value: "±25 dtk", label: "untuk menarik ±30 ribu baris log bulanan" },
            { value: "135/138", label: "pengguna cocok dengan hitungan manual" },
            { value: "279", label: "rumus di workbook bersama tetap utuh" },
        ],
        problem: [
            "Perusahaan menargetkan minimal 60% pengguna aktif memakai dua sistem internal setiap bulan, dipantau per cabang.",
            "Rekapnya dikerjakan manual: unduh log, salin-tempel ke workbook, jaga daftar pengguna dan statusnya, hitung capaian target, lalu kirim email ke yang belum login.",
        ],
        role: [
            "Bot pertama: login sekali (ada CAPTCHA), menarik log pemakaian aplikasi, menghitung status tiap pengguna, mengirim status ke API dashboard, dan memperbarui workbook bersama.",
            "Bot kedua: laporan bulanan pemakaian satu menu di ERP dalam bentuk Excel berwarna, plus email pengingat.",
            "API ringkasan dan daftar pengguna, serta dua kartu dashboard dan halaman detailnya di portal internal.",
            "Alur email yang aman: ringkasan di konsol, pilihan mode produksi, tes, atau custom, pratinjau, dan konfirmasi ketik sebelum terkirim.",
        ],
        flow: [
            {
                title: "Login & tarik log",
                description: "Login sekali, dengan CAPTCHA diisi manusia; sesinya dipakai ulang untuk menarik log pemakaian bulanan.",
            },
            { title: "Daftar pengguna", description: "Daftar pengguna aktif diambil dari database, bukan dari daftar yang dirawat manual." },
            { title: "Hitung status", description: "Setiap pengguna ditandai sudah atau belum login, lalu capaiannya dihitung terhadap target 60%." },
            {
                title: "Perbarui dashboard",
                description: "Status dikirim ke API dashboard (hanya hari yang baru) dan workbook bersama diperbarui lewat Excel.",
            },
            { title: "Kirim pengingat", description: "Email pengingat disusun, dipratinjau, dan baru terkirim setelah konfirmasi yang diketik." },
        ],
        shotsNote:
            "Tampilan dibuat ulang dari kartu dashboard, file Excel, konsol, dan email yang dihasilkan bot, dengan data dummy. Nama sistem, cabang, dan karyawan tidak ditampilkan.",
        shots: [
            {
                kind: "mockup",
                mockup: "adoption-card",
                alt: "Dua kartu adopsi di dashboard dengan persentase, target 60%, dan tabel detail per pengguna",
                caption: "Dua kartu adopsi di dashboard, diperbarui tiap 5 menit, dengan halaman detail per pengguna.",
            },
            {
                kind: "mockup",
                mockup: "adoption-workbook",
                alt: "Workbook Excel berisi status Sudah dan Belum per pengguna serta ringkasan capaian target",
                caption: "Laporan bulanan dari bot kedua: status berwarna per pengguna dan panel ringkasan terhadap target 60%.",
            },
            {
                kind: "mockup",
                mockup: "reminder-console",
                alt: "Konsol bot reminder: ringkasan login, pilihan mode kirim, pratinjau, dan konfirmasi KIRIM",
                caption: "Sebelum email terkirim: ringkasan di konsol, mode tes, pratinjau, lalu konfirmasi dengan mengetik KIRIM.",
            },
            {
                kind: "mockup",
                mockup: "reminder-email",
                alt: "Email pengingat berisi tabel pengguna yang belum login",
                caption: "Email pengingat hanya berisi pengguna yang belum login bulan ini.",
            },
        ],
        decisions: [
            {
                title: "Excel lewat aplikasi desktop",
                description: "Workbook bersama ditulis lewat Excel desktop (COM), bukan library spreadsheet, supaya 279 rumus di dalamnya tetap utuh.",
            },
            {
                title: "Manusia tetap memegang tombol kirim",
                description: "Email baru terkirim setelah pratinjau dan konfirmasi yang diketik, dengan pilihan kirim ke produksi, alamat tes, atau penerima tertentu.",
            },
            {
                title: "Hanya kirim data baru",
                description: "Setiap kali jalan, hanya hari yang belum terkirim yang dikirim ke dashboard, sehingga bot aman berjalan tiap 5 menit.",
            },
            {
                title: "Divalidasi dulu sebelum dipakai",
                description:
                    "Hasil bot dibandingkan dengan rekap manual: status 135 dari 138 pengguna cocok, dan log yang ditarik identik dengan ekspor manual.",
            },
        ],
        results: [
            "Log bulanan ±30 ribu baris ditarik dalam ±25 detik, identik dengan ekspor manual, dengan 46 penerima email yang sama.",
            "Dashboard diperbarui tiap 5 menit dan workbook tiap 30 menit, tanpa salin-tempel.",
            "Status yang dihitung dari database cocok dengan rekap manual untuk 135 dari 138 pengguna.",
        ],
        stack: ["Node.js", "Puppeteer", "SQL Server", "SheetJS", "ExcelJS", "Excel COM", "Nodemailer", "Laravel", "Task Scheduler"],
        note: "Kode tidak dipublikasikan.",
    },
    en: {
        category: "RPA bots · Dashboard",
        title: "System adoption tracking & automatic reminders",
        summary:
            "Two bots and a pair of dashboard cards that replaced a monthly manual routine: pulling usage logs, checking each user against a 60% target, updating the dashboard and workbook, and emailing reminders.",
        facts: [
            { label: "Role", value: "Solo: the bots, the API, and the dashboard cards" },
            { label: "Period", value: "April 2025 – October 2026" },
            { label: "Scope", value: "2 internal systems, 3 branches, a 60% target" },
            { label: "Schedule", value: "Runs every 5 minutes from Task Scheduler" },
        ],
        metrics: [
            { value: "~25 s", label: "to pull a ~30k-row monthly usage log" },
            { value: "135/138", label: "users matched the manual count" },
            { value: "279", label: "formulas in the shared workbook stay intact" },
        ],
        problem: [
            "The company aims for at least 60% of users to be active on two internal systems every month, tracked per branch.",
            "The recap was manual: download the log, paste it into the workbook, keep the user list and statuses up to date, work out the target, then email whoever hadn't logged in.",
        ],
        role: [
            "Bot one: logs in once (there's a CAPTCHA), pulls the app's usage log, works out each user's status, sends it to the dashboard API, and updates the shared workbook.",
            "Bot two: a monthly report of one ERP menu's usage as a colour-coded Excel file, plus a reminder email.",
            "Summary and user-list APIs, and the two dashboard cards with their detail pages in the internal portal.",
            "A safe email flow: a summary in the console, production, test, or custom mode, a preview, and a typed confirmation before anything is sent.",
        ],
        flow: [
            { title: "Log in & pull", description: "Log in once, with a person solving the CAPTCHA; the session is reused to pull the monthly usage log." },
            { title: "User list", description: "Active users come from the database, not from a list kept by hand." },
            { title: "Work out status", description: "Each user is marked logged in or not, then progress is measured against the 60% target." },
            { title: "Update dashboard", description: "Status goes to the dashboard API (new days only) and the shared workbook is updated through Excel." },
            { title: "Send reminders", description: "The reminder email is drafted, previewed, and only sent after a typed confirmation." },
        ],
        shotsNote:
            "Screens rebuilt from the dashboard cards, Excel file, console, and email the bots produce, with dummy data. System, branch, and staff names are not shown.",
        shots: [
            {
                kind: "mockup",
                mockup: "adoption-card",
                alt: "Two adoption cards on the dashboard with percentages, the 60% target, and a per-user detail table",
                caption: "Two adoption cards on the dashboard, refreshed every 5 minutes, with a per-user detail page.",
            },
            {
                kind: "mockup",
                mockup: "adoption-workbook",
                alt: "Excel workbook with each user's done or not-yet status and a summary against the target",
                caption: "The second bot's monthly report: colour-coded status per user and a summary panel against the 60% target.",
            },
            {
                kind: "mockup",
                mockup: "reminder-console",
                alt: "Reminder bot console: login summary, send modes, preview, and the KIRIM confirmation",
                caption: "Before any email goes out: a console summary, test mode, a preview, then a confirmation typed as KIRIM (send).",
            },
            {
                kind: "mockup",
                mockup: "reminder-email",
                alt: "Reminder email with a table of users who haven't logged in yet",
                caption: "The reminder email only lists people who haven't logged in this month.",
            },
        ],
        decisions: [
            {
                title: "Excel through the desktop app",
                description: "The shared workbook is written through desktop Excel (COM) rather than a spreadsheet library, so its 279 formulas survive.",
            },
            {
                title: "A person still presses send",
                description: "Email only goes out after a preview and a typed confirmation, with a choice of production, a test address, or specific recipients.",
            },
            {
                title: "Only new data is sent",
                description: "Each run only sends days the dashboard doesn't have yet, so the bot is safe to run every 5 minutes.",
            },
            {
                title: "Validated before use",
                description: "The bot's output was checked against the manual recap: 135 of 138 users matched, and the pulled log was identical to the manual export.",
            },
        ],
        results: [
            "The ~30k-row monthly log is pulled in about 25 seconds, identical to the manual export, with the same 46 email recipients.",
            "The dashboard updates every 5 minutes and the workbook every 30, with no copy-pasting.",
            "Status computed from the database matched the manual recap for 135 of 138 users.",
        ],
        stack: ["Node.js", "Puppeteer", "SQL Server", "SheetJS", "ExcelJS", "Excel COM", "Nodemailer", "Laravel", "Task Scheduler"],
        note: "The code is not public.",
    },
}
