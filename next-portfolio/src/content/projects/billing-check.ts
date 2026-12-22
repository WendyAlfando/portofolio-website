import type { ProjectEntry } from "."

export const billingCheck: ProjectEntry = {
    slug: "billing-check",
    id: {
        category: "Kontribusi tim · QA & otomasi",
        title: "Robot pengecekan billing pengiriman",
        summary:
            "Aplikasi tim untuk mencocokkan biaya pengiriman impor laut dengan kuotasi resmi, melengkapi biaya yang kurang lewat robot browser, lalu membuat invoice. Kontribusi saya ada di akurasi pencocokan biaya, aksi massal, dan jejak audit.",
        facts: [
            { label: "Peran", value: "Kontributor: 7 commit di aplikasi milik tim" },
            { label: "Periode", value: "Agustus 2026" },
            { label: "Pengguna", value: "Tim billing" },
            { label: "Lingkup", value: "Pengiriman impor laut untuk satu pelanggan utama" },
        ],
        metrics: [
            { value: "49", label: "dari 96 test otomatis di proyek ini saya yang menulis" },
            { value: "7", label: "commit, 12–20 Agustus 2026" },
            { value: "3", label: "migrasi database" },
        ],
        problem: [
            "Sebelum invoice dibuat, tim billing harus memastikan setiap biaya pengiriman impor laut sesuai kuotasi resmi pelanggan. Aplikasi tim mengotomasi pengecekan itu: membaca data dari ERP, menghitung biaya yang seharusnya, membandingkannya, lalu robot browser melengkapi biaya yang kurang.",
            "Beberapa kasus belum tertangani dengan benar: biaya yang berbagi satu ID, PPN 11% pada THC, koreksi yang hanya menyangkut PPN, dan PPN dari biaya dalam USD. Ada juga pengiriman yang tersangkut di tahap konfirmasi tanpa jalan keluar.",
        ],
        role: [
            "Memperbaiki mesin pencocokan biaya: dibandingkan item per item alih-alih mengejar total, plus penanganan biaya yang berbagi satu ID, PPN 11% pada THC, koreksi khusus PPN, dan konversi PPN dari USD.",
            "Membuat koreksi lebih aman: baris yang benar ditulis dulu, baru baris yang salah dihapus.",
            "Menambahkan aksi massal (validasi ulang, isi ke ERP, hapus), pagination, status antrean yang akurat, dan jejak audit per pengiriman.",
            "Memperbaiki pengiriman yang tersangkut di tahap konfirmasi dan menambahkan tombol Re-validate.",
            "Menulis 49 dari 96 test otomatis proyek ini, plus 3 migrasi database.",
        ],
        flow: [
            { title: "Tambah pengiriman", description: "Nomor HBL ditambahkan satu per satu, per lot, atau dari file Excel." },
            { title: "Hitung biaya seharusnya", description: "Job di antrean membaca data dari ERP dan menghitung biaya sesuai kuotasi resmi." },
            { title: "Bandingkan", description: "Biaya di ERP dibandingkan item per item, lalu pengiriman ditandai valid atau tidak valid." },
            { title: "Isi lewat robot", description: "Pengguna menyetujui pratinjau, lalu robot Playwright menambah atau mengoreksi biaya di ERP dan mengecek ulang." },
            { title: "Buat invoice", description: "Setelah semuanya valid, pengguna membuat invoice langsung dari aplikasi." },
        ],
        shotsNote:
            "Tampilan dibuat ulang dari layout aplikasinya dengan data dummy. Nama pelanggan, nama ERP, nomor HBL, dan nominal asli tidak ditampilkan.",
        shots: [
            {
                kind: "mockup",
                mockup: "billing-dashboard",
                alt: "Dashboard robot billing: kotak status, tabel pengiriman, dan bilah aksi massal",
                caption: "Dashboard dengan status setiap pengiriman, antrean, dan bilah aksi massal untuk banyak HBL sekaligus.",
            },
            {
                kind: "mockup",
                mockup: "billing-detail",
                alt: "Detail costing: jejak audit dan perbandingan biaya ERP dengan kuotasi per item",
                caption: "Detail costing: jejak audit di atas, lalu setiap biaya dibandingkan dengan kuotasi. Angka merah berarti tidak cocok.",
            },
            {
                kind: "mockup",
                mockup: "billing-fill",
                alt: "Pratinjau sebelum robot menulis ke ERP: item yang ditambah, dikoreksi, dan yang tidak disentuh",
                caption: "Pratinjau sebelum robot menulis ke ERP: item baru, koreksi (nilai lama dicoret), dan baris yang sengaja tidak disentuh.",
            },
        ],
        decisions: [
            {
                title: "Cocokkan per item, bukan per total",
                description:
                    "Total yang sama bisa menyembunyikan dua selisih yang saling menutupi. Mesin pencocokan saya ubah supaya membandingkan setiap item biaya.",
            },
            {
                title: "Tulis dulu, baru hapus",
                description:
                    "Saat mengoreksi nominal yang salah, baris yang benar ditulis lebih dulu sebelum baris lama dihapus, jadi ERP tidak pernah kehilangan biaya kalau robot berhenti di tengah jalan.",
            },
            {
                title: "Tidak ada yang ditulis tanpa konfirmasi",
                description:
                    "Robot hanya menulis ke ERP lewat tombol yang dikonfirmasi pengguna, setelah pratinjau item yang akan ditambah, dikoreksi, dan yang sengaja dibiarkan.",
            },
            {
                title: "Batas aksi massal dijaga server",
                description:
                    "Aksi massal dibatasi 200 pengiriman per permintaan, dan pengiriman yang sudah selesai dilewati di sisi server, bukan hanya di tampilan.",
            },
        ],
        results: [
            "Setiap perbaikan dicek terhadap data ERP sungguhan sebelum di-commit, lalu dikunci dengan test otomatis.",
            "Tim billing bisa memproses banyak pengiriman sekaligus dan melihat siapa yang menambah, memvalidasi, dan mengisi setiap pengiriman.",
            "Pengiriman yang tersangkut di tahap konfirmasi kini bisa divalidasi ulang.",
        ],
        stack: ["Laravel", "PHP", "PHPUnit", "SQL Server", "Playwright", "Alpine.js", "Tailwind CSS"],
        note: "Aplikasi ini dibangun tim; halaman ini hanya menjelaskan bagian yang saya kerjakan. Kode tidak dipublikasikan.",
    },
    en: {
        category: "Team contribution · QA & automation",
        title: "Shipment billing check robot",
        summary:
            "A team app that checks ocean-import shipment charges against the official quotation, fills in missing charges with a browser robot, and generates the invoice. My part was charge-matching accuracy, bulk actions, and the audit trail.",
        facts: [
            { label: "Role", value: "Contributor: 7 commits to a team-owned app" },
            { label: "Period", value: "August 2026" },
            { label: "Users", value: "The billing team" },
            { label: "Scope", value: "Ocean-import shipments for one key customer" },
        ],
        metrics: [
            { value: "49", label: "of the project's 96 automated tests are mine" },
            { value: "7", label: "commits, August 12–20, 2026" },
            { value: "3", label: "database migrations" },
        ],
        problem: [
            "Before an invoice goes out, the billing team has to make sure every ocean-import charge matches the customer's official quotation. The team's app automates that check: it reads the ERP, works out the expected charges, compares them, and a browser robot fills in what is missing.",
            "Some cases were not handled correctly: charges sharing one ID, 11% VAT on terminal handling charges, corrections that only touch the VAT, and VAT on charges billed in USD. Some shipments also got stuck at the confirmation step with no way out.",
        ],
        role: [
            "Fixed the charge-matching engine: it compares item by item instead of chasing totals, and handles charges sharing one ID, 11% VAT on terminal handling, VAT-only corrections, and VAT conversion from USD.",
            "Made corrections safer: the right line is written first, then the wrong one is deleted.",
            "Added bulk actions (re-validate, fill in the ERP, delete), pagination, accurate queue status, and a per-shipment audit trail.",
            "Fixed shipments stuck at the confirmation step and added a Re-validate button.",
            "Wrote 49 of the project's 96 automated tests, plus 3 database migrations.",
        ],
        flow: [
            { title: "Add shipments", description: "HBL numbers are added one by one, by lot, or from an Excel file." },
            { title: "Expected charges", description: "A queued job reads the ERP and works out the charges the quotation calls for." },
            { title: "Compare", description: "The ERP's charges are compared item by item, and each shipment is marked valid or invalid." },
            { title: "Robot fills in", description: "The user approves a preview, then a Playwright robot adds or corrects charges in the ERP and re-checks." },
            { title: "Invoice", description: "Once everything is valid, the user generates the invoice from the app." },
        ],
        shotsNote:
            "Screens rebuilt from the app's layout with dummy data. The customer, the ERP's name, real HBL numbers, and real amounts are not shown.",
        shots: [
            {
                kind: "mockup",
                mockup: "billing-dashboard",
                alt: "Billing robot dashboard: status tiles, the shipment table, and the bulk-action bar",
                caption: "The dashboard shows every shipment's status, the queue, and a bulk-action bar for many HBLs at once.",
            },
            {
                kind: "mockup",
                mockup: "billing-detail",
                alt: "Costing detail: audit trail and ERP charges compared with the quotation, item by item",
                caption: "Costing detail: the audit trail on top, then each charge against the quotation. Red figures don't match.",
            },
            {
                kind: "mockup",
                mockup: "billing-fill",
                alt: "Preview before the robot writes to the ERP: items to add, corrections, and rows left alone",
                caption: "The preview before the robot writes to the ERP: new items, corrections (old value struck through), and rows deliberately left alone.",
            },
        ],
        decisions: [
            {
                title: "Match items, not totals",
                description: "Matching totals can hide two differences that cancel each other out. I changed the engine to compare every charge item.",
            },
            {
                title: "Write first, then delete",
                description:
                    "When an amount is wrong, the correct line is written before the old one is deleted, so the ERP never loses a charge if the robot stops halfway.",
            },
            {
                title: "Nothing is written unconfirmed",
                description:
                    "The robot only writes to the ERP through buttons the user confirms, after a preview of what will be added, corrected, and deliberately left alone.",
            },
            {
                title: "Bulk limits live on the server",
                description: "Bulk actions are capped at 200 shipments per request, and finished shipments are skipped on the server, not just in the UI.",
            },
        ],
        results: [
            "Every fix was checked against real ERP data before it was committed, then locked in with automated tests.",
            "The billing team can process many shipments at once and see who added, validated, and filled in each one.",
            "Shipments stuck at the confirmation step can now be re-validated.",
        ],
        stack: ["Laravel", "PHP", "PHPUnit", "SQL Server", "Playwright", "Alpine.js", "Tailwind CSS"],
        note: "The app was built by a team; this page only covers the parts I worked on. The code is not public.",
    },
}
