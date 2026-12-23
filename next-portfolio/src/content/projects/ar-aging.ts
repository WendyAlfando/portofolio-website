import type { ProjectEntry } from "."

export const arAging: ProjectEntry = {
    slug: "ar-aging",
    id: {
        category: "Dashboard keuangan · ERP",
        title: "Monitoring AR aging",
        summary:
            "Dashboard piutang untuk tim Collection dan Accounting: umur invoice, customer yang melewati credit limit, dan rasio AR terhadap revenue. Saya mengerjakannya dari pembaca data ERP, job snapshot, sampai halamannya.",
        facts: [
            { label: "Peran", value: "Full-stack: pembaca ERP, API, dan halaman" },
            { label: "Periode", value: "Oktober – Desember 2026" },
            { label: "Peminta", value: "Tim Collection dan Accounting" },
            { label: "Bahasa", value: "Indonesia dan Inggris" },
        ],
        metrics: [
            { value: "15 mnt", label: "jarak antar-pembaruan data, pukul 06.00–20.00 WIB" },
            { value: "14", label: "akhir bulan dicocokkan dengan berkas Accounting, sama sampai ke rupiah" },
            { value: "< 1 dtk", label: "untuk ekspor Excel; library biasa butuh ±10 detik" },
        ],
        problem: [
            "Umur piutang tersedia sebagai laporan di ERP, sedangkan rasio AR dihitung Accounting di berkas terpisah. Tim Collection meminta satu halaman yang sudah mengurutkannya: customer tanpa credit term lebih dulu, lalu yang overdue paling lama.",
            "Membaca semua piutang terbuka langsung dari ERP butuh ±40 detik, jadi halamannya tidak mungkin menjalankan query itu setiap kali dibuka.",
        ],
        role: [
            "Pembaca ERP: API yang mengikuti logika laporan AR aging di ERP dengan query baca saja, jadi tidak ada yang tertulis di sana.",
            "Job snapshot di Laravel: menghitung jatuh tempo dan kategori umur tiap invoice, lalu merangkumnya per customer.",
            "Halaman dengan kartu dan grafik yang menyaring daftar saat diklik, panel detail per customer dan invoice, serta kolom yang bisa diurutkan.",
            "Tab Over Limit: customer yang piutangnya di atas credit limit plus toleransi, dan berapa yang harus dilunasi.",
            "Panel AR Ratio per bulan: piutang lama dibanding revenue 12 bulan terakhir.",
            "Ekspor Excel tiga sheet yang mengikuti filter di layar.",
        ],
        flow: [
            { title: "Baca ERP", description: "Semua piutang terbuka diambil dengan query baca saja, tiap 15 menit selama jam kerja." },
            { title: "Hitung umur", description: "Jatuh tempo dan kategori umur dihitung per invoice, sesuai aturan termin dari Accounting." },
            { title: "Simpan snapshot", description: "Hasilnya disimpan sebagai satu snapshot utuh. Kalau gagal, snapshot sebelumnya tetap dipakai." },
            { title: "Tampilkan", description: "Halaman membaca snapshot terbaru, lalu mengecek yang baru tiap 5 menit tanpa menghapus filter yang dipakai." },
            { title: "Tindak lanjuti", description: "Klik satu kartu atau satu umur untuk menyaring daftar, buka rinciannya, lalu unduh ke Excel." },
        ],
        shotsNote: "Tampilan dibuat ulang dari halaman aslinya dengan data dummy. Customer, nominal, credit limit, dan toleransi di sini semuanya karangan.",
        shots: [
            {
                kind: "mockup",
                mockup: "ar-overview",
                alt: "Dashboard AR aging: total piutang dengan komposisi umur, kartu overdue, grafik umur piutang, over credit limit, dan AR ratio",
                caption: "Ringkasan: total piutang menurut umur, overdue per kelompok umur, customer di atas credit limit, dan rasio AR per bulan.",
            },
            {
                kind: "mockup",
                mockup: "ar-over-limit",
                alt: "Tab Over Limit: daftar customer dengan AR, credit limit, batas yang diizinkan, dan jumlah yang harus dilunasi",
                caption: "Tab Over Limit: berapa yang harus dilunasi tiap customer supaya kembali di bawah batas, dan kelebihannya setara berapa hari kredit.",
            },
        ],
        decisions: [
            {
                title: "Halaman membaca snapshot, bukan ERP",
                description:
                    "Dengan snapshot, halaman tidak menunggu query ±40 detik, semua orang melihat angka yang sama, dan beban ERP tetap ±56 query sehari berapa pun jumlah penggunanya.",
            },
            {
                title: "Gagal tidak boleh menghapus",
                description:
                    "Snapshot yang gagal ditandai dan tidak menimpa apa pun. Daftar piutang yang kosong juga dianggap gagal, karena piutang tidak pernah benar-benar nol.",
            },
            {
                title: "Aturannya milik Accounting",
                description:
                    "Kategori umur, termin, dan cara menghitung rasio mengikuti aturan dari Collection dan Accounting, lalu hasilnya dicocokkan dengan berkas mereka.",
            },
            {
                title: "Excel ditulis langsung",
                description:
                    "Library Excel yang umum butuh ±230 MB memori dan ±10 detik untuk daftar sebesar ini. Berkasnya saya susun langsung sebagai XML, selesai kurang dari satu detik.",
            },
        ],
        results: [
            "Umur piutang di 14 akhir bulan cocok sampai ke rupiah dengan berkas rasio milik Accounting.",
            "Umur piutang, credit limit, dan rasio AR kini ada di satu halaman yang terbuka tanpa menunggu ERP.",
            "Permintaan lanjutan dari Collection dan Accounting sudah masuk: tab Over Limit, overdue per umur, dan rasio AR per bulan.",
        ],
        stack: ["Laravel", "PHP", "MySQL", "Next.js", "TypeScript", "SQL Server", "JavaScript", "Blade"],
        note: "Halaman internal perusahaan. Kode tidak dipublikasikan, dan tidak ada angka asli di sini.",
    },
    en: {
        category: "Finance dashboard · ERP",
        title: "AR aging dashboard",
        summary:
            "A receivables dashboard for the collection and accounting teams: invoice age, customers over their credit limit, and the ratio of AR to revenue. I built it from the ERP reader and snapshot job through to the page itself.",
        facts: [
            { label: "Role", value: "Full-stack: ERP reader, API, and page" },
            { label: "Period", value: "October – December 2026" },
            { label: "Requested by", value: "The collection and accounting teams" },
            { label: "Languages", value: "Indonesian and English" },
        ],
        metrics: [
            { value: "15 min", label: "between data refreshes, 06:00–20:00 Jakarta time" },
            { value: "14", label: "month-ends checked against Accounting's file, equal to the rupiah" },
            { value: "< 1 s", label: "for the Excel export; a standard library took about 10 s" },
        ],
        problem: [
            "Receivables age was available as an ERP report, while Accounting worked out the AR ratio in a separate file. The collection team asked for one page that puts it in order: customers without a credit term first, then the longest overdue.",
            "Reading every open receivable straight from the ERP takes about 40 seconds, so the page could not run that query each time someone opened it.",
        ],
        role: [
            "The ERP reader: an API that follows the logic of the ERP's own AR aging report with read-only queries, so nothing is ever written there.",
            "A snapshot job in Laravel that works out each invoice's due date and age category, then sums them up per customer.",
            "A page whose cards and chart filter the list when clicked, with detail panels per customer and invoice, and sortable columns.",
            "An Over Limit tab: customers whose receivables exceed their credit limit plus tolerance, and how much has to be settled.",
            "A monthly AR Ratio panel: old receivables against the last 12 months of revenue.",
            "A three-sheet Excel export that follows the filters on screen.",
        ],
        flow: [
            { title: "Read the ERP", description: "Every open receivable is fetched with read-only queries, every 15 minutes through the working day." },
            { title: "Work out ages", description: "Due dates and age categories are set per invoice, following Accounting's credit-term rules." },
            { title: "Save a snapshot", description: "The result is stored as one complete snapshot. If a run fails, the previous one stays in use." },
            { title: "Show it", description: "The page reads the latest snapshot, then looks for a new one every 5 minutes without clearing the filters in use." },
            { title: "Follow up", description: "Click a card or an age to filter the list, open the details, then download it to Excel." },
        ],
        shotsNote: "Screens rebuilt from the real page with dummy data. The customers, amounts, credit limits, and tolerance here are all made up.",
        shots: [
            {
                kind: "mockup",
                mockup: "ar-overview",
                alt: "AR aging dashboard: total receivable by age, overdue cards, the aging chart, over credit limit, and the AR ratio",
                caption: "The overview: total receivable by age, overdue per age group, customers over their credit limit, and the monthly AR ratio.",
            },
            {
                kind: "mockup",
                mockup: "ar-over-limit",
                alt: "Over Limit tab: customers with their AR, credit limit, allowed credit, and the amount to be settled",
                caption: "The Over Limit tab: how much each customer has to settle to get back under the limit, and how many days of credit the excess equals.",
            },
        ],
        decisions: [
            {
                title: "The page reads a snapshot, not the ERP",
                description:
                    "With a snapshot, nobody waits for a 40-second query, everyone sees the same figures, and the ERP handles about 56 queries a day however many people use the page.",
            },
            {
                title: "A failure must not erase anything",
                description:
                    "A failed snapshot is marked and overwrites nothing. An empty list of receivables also counts as a failure, because receivables are never really zero.",
            },
            {
                title: "Accounting owns the rules",
                description:
                    "Age categories, credit terms, and the ratio follow the rules set by Collection and Accounting, and the results were checked against their own file.",
            },
            {
                title: "Excel is written directly",
                description:
                    "A standard Excel library needed about 230 MB of memory and 10 seconds for a list this size. I assemble the file directly as XML, which takes under a second.",
            },
        ],
        results: [
            "Receivables age at 14 month-ends equals Accounting's own ratio file, to the rupiah.",
            "Receivables age, credit limits, and the AR ratio now sit on one page that opens without waiting for the ERP.",
            "Follow-up requests from Collection and Accounting are in: the Over Limit tab, overdue by age, and a monthly AR ratio.",
        ],
        stack: ["Laravel", "PHP", "MySQL", "Next.js", "TypeScript", "SQL Server", "JavaScript", "Blade"],
        note: "An internal company page. The code is not public, and none of the figures here are real.",
    },
}
