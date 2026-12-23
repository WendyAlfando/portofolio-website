import type { ProjectEntry } from "."

// Screenshots: Pondo's public landing page and the demo captures it already shows there
const image = (name: string, lang: "id" | "en") => `/projects/pondo/${name}-${lang}.webp`

export const pondo: ProjectEntry = {
    slug: "pondo",
    id: {
        category: "Produk pribadi · Web app",
        title: "Pondo — tagihan dan pengingat sewa kost",
        summary:
            "Aplikasi web untuk pemilik kost, kontrakan, apartemen, dan cluster: tagihan sewa dibuat otomatis tiap bulan, pengingat WhatsApp disiapkan, dan yang telat langsung kelihatan. Saya bangun bersama satu rekan, dan sudah bisa dipakai siapa saja.",
        links: [{ kind: "site", label: "Buka pondo.urusin.com", href: "https://pondo.urusin.com/" }],
        facts: [
            { label: "Peran", value: "Analis sekaligus developer, bersama satu rekan" },
            { label: "Periode", value: "November 2026 – sekarang" },
            { label: "Pengguna", value: "Pemilik kost, kontrakan, apartemen, dan cluster" },
            { label: "Status", value: "Live, tahap awal" },
        ],
        metrics: [
            { value: "4", label: "jenis properti: kost, kontrakan, apartemen, dan cluster" },
            { value: "16", label: "tabel database, didokumentasikan jadi ERD" },
            { value: "2", label: "bahasa: Indonesia dan Inggris" },
        ],
        problem: [
            "Banyak pemilik kost masih menagih satu-satu lewat WhatsApp, dengan catatan tersebar di buku tulis, Excel, dan screenshot transfer. Susah tahu siapa yang sudah bayar, dan rasa sungkan menagih bikin tunggakan makin panjang.",
            "Pondo merapikannya jadi satu alur: tagihan bulanan dibuat otomatis, pesan pengingat disiapkan sesuai jatuh tempo, dan pembayaran tercatat di satu tempat.",
        ],
        role: [
            "Merancang alur tagihan: status Lunas, Menunggu, dan Telat, tagihan otomatis sebelum jatuh tempo, draf yang bisa dicek dulu, sampai kwitansi.",
            "Menambahkan pendaftaran dengan Google, versi bahasa Inggris, riwayat penyewa, dan perpanjangan kontrak.",
            "Menulis aturan data penyewa di kebijakan privasi, lalu menerapkannya di aplikasi.",
            "Menguji seluruh alur dan memperbaiki temuannya sebelum tiap rilis.",
            "Membuat flowchart dan ERD sebagai dokumentasi, plus dua video promo dengan Remotion.",
        ],
        flow: [
            { title: "Daftar", description: "Pemilik mencoba demo atau langsung membuat akun, lalu mengisi properti pertamanya." },
            { title: "Isi data", description: "Kamar, penyewa, kontrak, dan tanggal jatuh tempo dicatat sekali saja." },
            { title: "Tagihan otomatis", description: "Tiap bulan tagihan dibuat sebelum jatuh tempo, dan bisa dicek dulu sebagai draf." },
            { title: "Pengingat WhatsApp", description: "Pesan disiapkan untuk sebelum, saat, dan sesudah jatuh tempo." },
            { title: "Lunas & laporan", description: "Pembayaran ditandai lunas lengkap dengan kwitansi, lalu masuk laporan bulanan." },
        ],
        shotsNote:
            "Landing page asli dan layar dari demo Pondo, jadi nama dan angkanya contoh. Flowchart dan ERD digambar ulang versi ringkasnya.",
        shots: [
            {
                kind: "page",
                src: image("landing", "id"),
                address: "pondo.urusin.com",
                alt: "Landing page Pondo dengan tombol Buat Akun Gratis dan tampilan aplikasi di HP",
                caption: "Landing page Pondo, tersedia dalam bahasa Indonesia dan Inggris.",
            },
            {
                kind: "crop",
                src: image("billing", "id"),
                width: 960,
                height: 938,
                alt: "Ringkasan tagihan: 81 persen sewa sudah masuk, dengan status Lunas, Menunggu, dan Telat",
                caption: "Tagihan: siapa yang lunas, menunggu, dan telat, kelihatan sekilas.",
            },
            {
                kind: "crop",
                src: image("calendar", "id"),
                width: 960,
                height: 938,
                alt: "Kalender jatuh tempo dengan tanggal telat, menunggu, dan lunas berwarna",
                caption: "Kalender jatuh tempo menandai hari yang perlu ditagih.",
            },
            {
                kind: "crop",
                src: image("report", "id"),
                width: 960,
                height: 938,
                alt: "Laporan yang menampilkan kerugian dari kamar kosong dan penyewa yang sering telat",
                caption: "Laporan yang bilang harus ngapain, bukan cuma angka.",
            },
            {
                kind: "mockup",
                mockup: "pondo-flow",
                diagram: true,
                alt: "Flowchart Pondo: pengunjung ke landing page, mendaftar, memakai aplikasi, dan pengingat harian ke WhatsApp penyewa",
                caption: "Flowchart: dari pengunjung pertama sampai pengingat harian ke penyewa.",
            },
            {
                kind: "mockup",
                mockup: "pondo-erd",
                diagram: true,
                alt: "ERD Pondo: lima kelompok data dan hubungan antar kelompoknya",
                caption: "ERD: 16 tabel dalam lima kelompok, dan bagaimana kelompok itu saling terhubung.",
            },
        ],
        decisions: [
            {
                title: "Draf dulu, baru terkirim",
                description: "Di paket gratis, tagihan dibuat sebagai draf supaya pemilik bisa mengeceknya. Setelah terkirim ke penyewa, tagihan tidak bisa diubah diam-diam.",
            },
            {
                title: "Status bayar dari satu sumber",
                description: "Halaman Penyewa, Kamar, dan Dashboard selalu mengikuti tagihannya, jadi tidak ada layar yang bilang lunas sementara layar lain bilang telat.",
            },
            {
                title: "Data penyewa punya batas waktu",
                description: "Penyewa yang dihapus langsung hilang dari semua layar, lalu dihapus permanen setelah tiga bulan. Aturannya tertulis di kebijakan privasi.",
            },
            {
                title: "Demo yang aman dibagikan",
                description: "Demo memakai data contoh yang dibuat di server, dan dibuka lewat formulir singkat dengan batas percobaan.",
            },
        ],
        results: [
            "Live di pondo.urusin.com, dengan akun gratis untuk satu properti kecil.",
            "Bisa dipakai dari HP, dalam bahasa Indonesia atau Inggris, dengan mode terang dan gelap.",
            "Alurnya terdokumentasi di flowchart dan ERD, jadi bisa dipahami tanpa membaca kode.",
        ],
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Workers", "Neon Postgres", "Google Sign-In", "Remotion"],
        note: "Pondo dibangun berdua; halaman ini menjelaskan bagian yang saya kerjakan.",
    },
    en: {
        category: "Personal product · Web app",
        title: "Pondo — rent billing and reminders for landlords",
        summary:
            "A web app for owners of boarding houses, rental houses, apartments, and housing clusters: rent bills are created every month, WhatsApp reminders are prepared, and late payers stand out right away. I built it with one partner, and anyone can use it today.",
        links: [{ kind: "site", label: "Visit pondo.urusin.com", href: "https://pondo.urusin.com/en/" }],
        facts: [
            { label: "Role", value: "Analyst and developer, with one partner" },
            { label: "Period", value: "November 2026 – present" },
            { label: "Users", value: "Owners of boarding houses, rentals, apartments, and clusters" },
            { label: "Status", value: "Live, early stage" },
        ],
        metrics: [
            { value: "4", label: "property types: boarding houses, rental houses, apartments, and clusters" },
            { value: "16", label: "database tables, documented as an ERD" },
            { value: "2", label: "languages: Indonesian and English" },
        ],
        problem: [
            "Many owners still chase rent one tenant at a time over WhatsApp, with records spread across notebooks, Excel, and transfer screenshots. It is hard to tell who has paid, and the awkwardness of asking lets late rent pile up.",
            "Pondo turns that into one flow: monthly bills are created automatically, reminder messages are prepared around each due date, and payments are recorded in one place.",
        ],
        role: [
            "Designed the billing flow: Paid, Waiting, and Late statuses, bills created before the due date, drafts to check first, and receipts.",
            "Added Google sign-up, the English version, tenant history, and contract extensions.",
            "Wrote the tenant data rules into the privacy policy, then built them into the app.",
            "Tested the whole flow and fixed what it turned up before each release.",
            "Documented it with a flowchart and an ERD, and made two promo videos in Remotion.",
        ],
        flow: [
            { title: "Sign up", description: "Owners try the demo or create an account right away, then add their first property." },
            { title: "Add the data", description: "Rooms, tenants, contracts, and due dates are entered just once." },
            { title: "Automatic bills", description: "Each month's bills are created before the due date, and can be checked as drafts first." },
            { title: "WhatsApp reminders", description: "Messages are prepared for before, on, and after the due date." },
            { title: "Paid & reports", description: "Payments are marked paid with a receipt, then roll into the monthly report." },
        ],
        shotsNote: "The real landing page and screens from Pondo's demo, so the names and numbers are samples. The flowchart and ERD are redrawn as overviews.",
        shots: [
            {
                kind: "page",
                src: image("landing", "en"),
                address: "pondo.urusin.com/en",
                alt: "Pondo's landing page with a Create a free account button and the app on a phone",
                caption: "Pondo's landing page, available in Indonesian and English.",
            },
            {
                kind: "crop",
                src: image("billing", "en"),
                width: 960,
                height: 1077,
                alt: "Billing summary: 81 percent of rent collected, with Paid, Waiting, and Late totals",
                caption: "Billing: who has paid, who is waiting, and who is late, at a glance.",
            },
            {
                kind: "crop",
                src: image("calendar", "en"),
                width: 960,
                height: 992,
                alt: "Due-date calendar with late, waiting, and paid days coloured",
                caption: "The due-date calendar marks the days that need a follow-up.",
            },
            {
                kind: "crop",
                src: image("report", "en"),
                width: 960,
                height: 798,
                alt: "Report showing income lost to empty rooms and tenants who often pay late",
                caption: "Reports that say what to do next, not just numbers.",
            },
            {
                kind: "mockup",
                mockup: "pondo-flow",
                diagram: true,
                alt: "Pondo flowchart: from visitor to landing page, sign-up, the app, and daily reminders to tenants on WhatsApp",
                caption: "The flowchart: from a first visit to daily reminders for tenants.",
            },
            {
                kind: "mockup",
                mockup: "pondo-erd",
                diagram: true,
                alt: "Pondo ERD: five groups of data and how the groups relate",
                caption: "The ERD: 16 tables in five groups, and how those groups connect.",
            },
        ],
        decisions: [
            {
                title: "Draft first, then send",
                description: "On the free plan, bills start as drafts so owners can check them. Once a bill reaches the tenant, it can't be changed quietly.",
            },
            {
                title: "One source for payment status",
                description: "Tenants, Rooms, and the Dashboard always follow the bill itself, so no screen says paid while another says late.",
            },
            {
                title: "Tenant data has an end date",
                description: "Deleted tenants vanish from every screen at once and are removed for good after three months. The rule is written in the privacy policy.",
            },
            {
                title: "A demo that is safe to share",
                description: "The demo uses sample data generated on the server, and opens from a short form with rate limits.",
            },
        ],
        results: [
            "Live at pondo.urusin.com, with a free account for one small property.",
            "Works on a phone, in Indonesian or English, in light and dark mode.",
            "The flow is documented in a flowchart and an ERD, so it can be understood without reading code.",
        ],
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Workers", "Neon Postgres", "Google Sign-In", "Remotion"],
        note: "Pondo is built by two people; this page covers the parts I worked on.",
    },
}
