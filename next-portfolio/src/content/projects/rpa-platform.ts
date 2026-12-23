import type { ProjectEntry } from "."
import { rpaModules } from "./rpa-modules"

export const rpaPlatform: ProjectEntry = {
    slug: "rpa-platform",
    id: {
        category: "Kontribusi tim · Platform RPA",
        title: "Platform RPA internal: robot, dashboard, dan monitoring",
        summary:
            "Platform RPA yang dikembangkan tim sejak 2024. Sejak Agustus saya sudah menyumbang ±600 commit di backend dan portal internalnya: tata letak portal baru, integrasi ke ERP, modul kasir, pelacak jadwal kapal, dashboard, dan pemantauan kesehatan semua robot.",
        facts: [
            { label: "Peran", value: "Kontributor backend dan frontend" },
            { label: "Periode", value: "Agustus 2026 – sekarang" },
            { label: "Tim", value: "Platform dikembangkan tim sejak 2024" },
            { label: "Bagian saya", value: "±37% commit backend RPA sejak Agustus" },
        ],
        metrics: [
            { value: "±600", label: "commit di backend dan portal, Agustus–Desember 2026" },
            { value: "±37%", label: "commit backend RPA di periode yang sama" },
            { value: "±30", label: "modul tercakup di knowledge base chatbot yang saya tulis" },
        ],
        problem: [
            "Tim RPA menjalankan puluhan robot untuk departemen ocean, air, gudang, accounting, kasir, dan billing. Sebagian proses masih bergantung pada bot desktop lama dan workflow n8n, dan tim butuh satu tempat untuk melihat robot mana yang masih jalan dan mana yang berhenti.",
            "Halaman-halaman RPA lama juga tersebar di luar portal internal, jadi pengguna harus berpindah-pindah aplikasi.",
        ],
        role: [
            "Monitoring: API kesegaran data per modul, event log bersama untuk semua RPA, heartbeat, dan papan Kesehatan Modul di portal.",
            "Halaman depan RPA dan tata letak baru portal (Semesta): laci aplikasi, sidebar per modul, pencarian menu dan orang, lima varian warna, serta tampilan khusus HP dan tablet.",
            "Modul kasir: Tutup Bon dengan unggah mutasi per batch dan pratinjau persetujuan, plus voucher perusahaan kedua dari satu Excel dan ZIP bukti transfer.",
            "Dashboard Ocean Export dengan mode TV dan pelacak jadwal kapal, serta dashboard AR aging untuk tim Collection dan Accounting: umur invoice, credit limit, dan ekspor Excel.",
            "Backend: integrasi biaya ke ERP, modul voucher kasir yang menggantikan bot desktop lama, pembacaan dokumen dengan AI yang mengambil alih tugas workflow n8n, dan robot browser dengan Playwright.",
            "Memindahkan halaman-halaman RPA lama ke portal, dan menulis versi pertama knowledge base chatbot RPA (±60 file untuk ±30 modul).",
        ],
        modules: rpaModules.id,
        flow: [
            { title: "Robot bekerja", description: "Robot berjalan lewat antrean dan jadwal, lalu menulis hasilnya ke tabel data masing-masing." },
            { title: "Catat ke event log", description: "Setiap langkah robot dicatat di satu event log bersama, berdampingan dengan log lama." },
            { title: "Kirim heartbeat", description: "Robot yang hidup mengirim sinyal berkala, jadi robot yang macet ketahuan walau tidak ada data baru." },
            {
                title: "Hitung kesegaran",
                description: "API membandingkan sinyal terakhir dengan ambang tiap modul, lalu menandainya aktif, berhenti, atau belum dipakai.",
            },
            { title: "Tampil di portal", description: "Status semua modul muncul di papan Kesehatan Modul dan di panel halaman depan RPA." },
        ],
        shotsNote:
            "Tampilan dibuat ulang dari halaman yang saya bangun di portal internal, dengan data dummy. Nama sistem, modul internal, pelanggan, bank, dan karyawan tidak ditampilkan.",
        shots: [
            {
                kind: "mockup",
                mockup: "rpa-launcher",
                alt: "Halaman depan RPA: sapaan dengan statistik robot, panel kesehatan, kartu departemen, dan podium pengguna teratas",
                caption: "Halaman depan RPA: statistik pekerjaan robot, panel kesehatan semua modul, dan podium pengguna RPA teratas.",
            },
            {
                kind: "mockup",
                mockup: "health-board",
                alt: "Papan Kesehatan Modul: jumlah modul berhenti, modul yang perlu perhatian, dan tabel semua modul",
                caption: "Papan Kesehatan Modul: berapa lama tiap modul diam dibanding ambangnya, dan dari mana status itu diputuskan.",
            },
            {
                kind: "mockup",
                mockup: "semesta-layout",
                alt: "Tata letak portal Semesta: navbar dengan pencarian terbuka, sidebar modul berwarna navy, dan hasil pencarian orang serta menu",
                caption: "Tata letak baru portal: sidebar per modul, dan pencarian yang menemukan menu, orang, sampai tindakan. Tersedia lima varian warna.",
            },
            {
                kind: "mockup",
                mockup: "vessel-changes",
                alt: "Kartu perubahan jadwal kapal dengan ETA lama dan baru, serta jadwal tujuh hari ke depan",
                caption: "Pelacak jadwal kapal: ETA dan kapal dari situs pelayaran dibandingkan dengan ERP, dan yang berubah langsung ditandai.",
            },
            {
                kind: "mockup",
                mockup: "tutup-bon",
                alt: "Halaman Tutup Bon kasir: unggah mutasi, ringkasan batch, tabel mutasi, dan alur persetujuan voucher",
                caption: "Tutup Bon: mutasi bank diunggah per batch, statusnya dipantau, dan alur persetujuan voucher terlihat sampai langkah yang disetujui RPA.",
            },
            {
                kind: "mockup",
                mockup: "oe-tv",
                alt: "Dashboard Ocean Export dalam mode TV: KPI shipment, grafik, dan daftar tindak lanjut",
                caption: "Mode TV dashboard Ocean Export: kanvas 1920×1080 untuk layar kantor, diperbarui tiap 20 detik.",
            },
        ],
        decisions: [
            {
                title: "Status harus bisa dijelaskan",
                description:
                    "API tidak hanya mengirim warna, tapi juga dasar keputusannya (log robot atau tabel data) dan ambang yang dipakai. Ambang yang masih tebakan diberi label “dugaan”.",
            },
            {
                title: "Aman diulang",
                description:
                    "Pengiriman ulang ke ERP mengoreksi baris yang sudah ada alih-alih menambah baris baru, dengan pencegah duplikasi dan recovery lock.",
            },
            {
                title: "Proses berat masuk antrean",
                description: "Unggahan besar dipindah dari request ke queue, supaya pengguna tidak menunggu dan permintaan tidak timeout.",
            },
            {
                title: "Log baru tanpa merusak yang lama",
                description: "Event log bersama ditambahkan berdampingan dengan log lama, jadi modul-modul lama tetap berjalan seperti biasa.",
            },
            {
                title: "Perubahan dikabari, bukan dicari",
                description:
                    "Pelacak jadwal kapal cuma mengirim email kalau ada perbedaan baru. Email yang gagal dicoba lagi di putaran berikutnya, dan jadwal terakhir yang terbaca tetap ditampilkan.",
            },
        ],
        results: [
            "Robot yang berhenti terlihat di satu papan, lengkap dengan berapa lama diamnya dibanding ambang.",
            "Satu bot desktop lama digantikan modul di dalam platform, dan pembacaan dokumen tidak lagi bergantung pada n8n; untuk B/L, workflow lamanya tinggal jadi cadangan.",
            "Perubahan jadwal kapal sampai ke tim lewat dashboard dan email, tanpa mengecek situs pelayaran satu per satu.",
            "Halaman-halaman RPA lama kini ada di portal internal yang sama, dengan mode gelap dan tata letak yang juga nyaman di HP.",
            "Knowledge base yang saya tulis jadi rujukan utama chatbot RPA untuk arti bisnis setiap modul.",
        ],
        stack: ["Laravel", "PHP", "MySQL", "Laravel Queue", "Blade", "Bootstrap 5", "jQuery", "ApexCharts", "Next.js", "Playwright", "OpenAI API"],
        note: "Platform ini dibangun tim sejak 2024; halaman ini hanya menjelaskan kontribusi saya. Kode tidak dipublikasikan.",
    },
    en: {
        category: "Team contribution · RPA platform",
        title: "Internal RPA platform: robots, dashboards, and monitoring",
        summary:
            "An RPA platform the team has been building since 2024. Since August I have contributed about 600 commits across its backend and the internal portal: a new portal layout, ERP integrations, cashier modules, vessel schedule tracking, dashboards, and health monitoring for every robot.",
        facts: [
            { label: "Role", value: "Backend and frontend contributor" },
            { label: "Period", value: "August 2026 – present" },
            { label: "Team", value: "A team platform, in development since 2024" },
            { label: "My share", value: "About 37% of RPA backend commits since August" },
        ],
        metrics: [
            { value: "~600", label: "commits across the backend and portal, August–December 2026" },
            { value: "~37%", label: "of RPA backend commits over the same period" },
            { value: "~30", label: "modules covered by the chatbot knowledge base I wrote" },
        ],
        problem: [
            "The RPA team runs dozens of robots for the ocean, air, warehouse, accounting, cashier, and billing departments. Some processes still depended on an old desktop bot and n8n workflows, and the team needed one place to see which robots were still running and which had stopped.",
            "Older RPA pages were also scattered outside the internal portal, so people had to jump between apps.",
        ],
        role: [
            "Monitoring: a per-module data-freshness API, one shared event log for every RPA, heartbeats, and a Module Health board in the portal.",
            "The RPA home page and a new portal layout (Semesta): an apps drawer, per-module sidebar, search across menus and people, five colour variants, and phone and tablet versions.",
            "Cashier modules: the Tutup Bon page with batched statement uploads and an approval preview, plus vouchers for a second company from one Excel file and a ZIP of transfer proofs.",
            "An Ocean Export dashboard with a TV mode and vessel schedule tracking, and an AR aging dashboard for the collection and accounting teams: invoice age, credit limits, and Excel export.",
            "Backend: cost integrations with the ERP, a cashier voucher module that replaced an old desktop bot, AI document reading that took over from n8n workflows, and Playwright browser robots.",
            "Moved older RPA pages into the portal, and wrote the first version of the RPA chatbot's knowledge base (about 60 files for about 30 modules).",
        ],
        modules: rpaModules.en,
        flow: [
            { title: "Robots work", description: "Robots run from queues and schedules, then write their results to their own data tables." },
            { title: "Event log", description: "Every robot step goes into one shared event log, alongside the legacy log." },
            { title: "Heartbeats", description: "Running robots send a regular signal, so a stuck robot shows up even when no new data arrives." },
            {
                title: "Freshness",
                description: "An API compares each module's last signal with its threshold and marks it active, stopped, or not yet used.",
            },
            { title: "Portal", description: "Every module's status appears on the Module Health board and in the RPA home page panel." },
        ],
        shotsNote:
            "Screens rebuilt from pages I built in the internal portal, with dummy data. System and internal module names, customers, banks, and staff are not shown.",
        shots: [
            {
                kind: "mockup",
                mockup: "rpa-launcher",
                alt: "RPA home page: a greeting with robot stats, the health panel, department cards, and the top-users podium",
                caption: "The RPA home page: robot workload, a health panel for every module, and a podium of the top RPA users.",
            },
            {
                kind: "mockup",
                mockup: "health-board",
                alt: "Module Health board: the number of stopped modules, modules that need attention, and a table of all modules",
                caption: "The Module Health board: how long each module has been idle against its threshold, and what the status was based on.",
            },
            {
                kind: "mockup",
                mockup: "semesta-layout",
                alt: "The portal's Semesta layout: a navbar with search open, a navy module sidebar, and results for people and menus",
                caption: "The new portal layout: a sidebar per module, and search that finds menus, people, and actions. It comes in five colour variants.",
            },
            {
                kind: "mockup",
                mockup: "vessel-changes",
                alt: "Vessel schedule changes with the old and new ETA, next to the schedule for the next seven days",
                caption: "Vessel schedule tracking: ETAs and vessels from carrier websites are compared with the ERP, and anything that changed is flagged.",
            },
            {
                kind: "mockup",
                mockup: "tutup-bon",
                alt: "Cashier Tutup Bon page: statement upload, batch summary, the statement table, and the voucher approval chain",
                caption: "Tutup Bon: bank statements are uploaded in batches, tracked by status, and the voucher approval chain shows the step approved by RPA.",
            },
            {
                kind: "mockup",
                mockup: "oe-tv",
                alt: "Ocean Export dashboard in TV mode: shipment KPIs, a chart, and a follow-up list",
                caption: "The Ocean Export dashboard's TV mode: a 1920×1080 canvas for office screens, refreshed every 20 seconds.",
            },
        ],
        decisions: [
            {
                title: "Every status explains itself",
                description:
                    "The API sends more than a colour: it says what the verdict was based on (the robot log or the data table) and which threshold applied. Guessed thresholds are labelled as estimates.",
            },
            {
                title: "Safe to resend",
                description: "Resending to the ERP amends the existing row instead of adding another, with duplicate guards and recovery locks.",
            },
            {
                title: "Heavy work goes on a queue",
                description: "Large uploads moved off the request and onto a queue, so people don't wait and requests don't time out.",
            },
            {
                title: "A new log without breaking the old one",
                description: "The shared event log was added alongside the legacy log, so older modules kept working as before.",
            },
            {
                title: "Changes come to you",
                description:
                    "The vessel tracker only emails when something new changes. Failed emails are retried on the next run, and the last schedule it read stays on screen.",
            },
        ],
        results: [
            "Stopped robots show up on one board, with how long they have been idle against their threshold.",
            "An old desktop bot was replaced by a module inside the platform, and document reading no longer depends on n8n; for bills of lading, the old workflow is only a fallback.",
            "Vessel schedule changes reach the team through the dashboard and email, without checking carrier websites one by one.",
            "Older RPA pages now live in the same internal portal, with a dark mode and a layout that also works on phones.",
            "The knowledge base I wrote is the RPA chatbot's main reference for what each module means to the business.",
        ],
        stack: ["Laravel", "PHP", "MySQL", "Laravel Queue", "Blade", "Bootstrap 5", "jQuery", "ApexCharts", "Next.js", "Playwright", "OpenAI API"],
        note: "The platform was built by a team since 2024; this page only covers my contributions. The code is not public.",
    },
}
