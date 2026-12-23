import type { ProjectEntry } from "."

export const lotDocuments: ProjectEntry = {
    slug: "lot-documents",
    id: {
        category: "Kontribusi tim · AI dokumen",
        title: "Pembaca bill of lading untuk pembuatan lot",
        summary:
            "Modul tim yang mengubah bill of lading jadi lot di ERP. Saya membangun ulang bagian yang membaca dokumennya: PDF biasa maupun hasil scan, berkas yang salah ditolak dengan alasannya, dan hasilnya diperiksa orang sebelum robot bekerja.",
        facts: [
            { label: "Peran", value: "Kontributor: pembaca dokumen di modul milik tim" },
            { label: "Periode", value: "Agustus – November 2026" },
            { label: "Pengguna", value: "Tim ocean clearance" },
            { label: "Lingkup", value: "Bill of lading PDF dan scan, plus satu format Excel" },
        ],
        metrics: [
            { value: "92–100%", label: "akurasi per kolom pada 50 dokumen yang sudah divalidasi orang" },
            { value: "±3,4 dtk", label: "per PDF biasa; hasil scan ±7,8 detik" },
            { value: "6 dari 125", label: "berkas contoh ditolak, dan semuanya memang bukan B/L" },
        ],
        problem: [
            "Setiap bill of lading yang masuk harus jadi lot di ERP: nomor B/L, customer, kapal, kemasan, pelabuhan, sampai daftar kontainernya. Modul tim sudah mengotomasi pembuatan lotnya, tapi dokumennya dibaca lewat workflow n8n.",
            "Workflow itu hanya bisa mengambil teks, jadi hasil scan menjadi baris yang hampir kosong. CBM per kontainer juga bisa salah: dua kontainer berisi 40 CBM terbaca 80 di keduanya. Berkas yang bukan B/L pun tetap menjadi baris kosong tanpa penjelasan.",
        ],
        role: [
            "Membangun pembaca dokumen di backend platform. Ia memilih sendiri antara lapisan teks dan gambar halaman, dan mengembalikan bentuk data yang sama seperti sebelumnya supaya modul di sekitarnya tidak perlu berubah.",
            "Dukungan hasil scan: halaman dirender jadi gambar, dibaca model vision, lalu nomor B/L-nya dicek ulang.",
            "Halaman uji di portal untuk membandingkan pembaca baru dengan layar yang sedang dipakai, tanpa menulis apa pun.",
            "Mode unggah Excel untuk satu pelanggan yang mengirim rekap billing, bukan B/L.",
            "Tombol tambah kontainer di layar pemeriksaan, dan alasan gagal untuk setiap berkas.",
            "Pola yang sama untuk manifes udara: mengambil nama barang, kode HS, dan nama maskapai.",
        ],
        flow: [
            { title: "Unggah dokumen", description: "Satu atau beberapa PDF sekaligus, dengan station, pelayaran, dan tanggal terbitnya." },
            {
                title: "Teks atau gambar",
                description: "Lapisan teks dipakai kalau ada. Kalau kosong atau rusak, halamannya dirender jadi gambar untuk model vision.",
            },
            { title: "Cek jenisnya", description: "Booking confirmation, release order, shipping instruction, dan invoice ditolak dengan alasannya." },
            {
                title: "Isi kolomnya",
                description: "Aturan per pelayaran mencari nomor B/L, AI mengisi sisanya, lalu kode kemasan dan pelabuhan dilengkapi dari ERP.",
            },
            { title: "Periksa, lalu buat", description: "Hasilnya menunggu pemeriksaan orang. Setelah itu robot membuat lot di ERP dan mengisi kontainernya." },
        ],
        shotsNote:
            "Tampilan dibuat ulang dari halaman uji yang saya bangun, dengan data dummy. Nama pelayaran, pelanggan, karyawan, dan nomor B/L asli tidak ditampilkan.",
        shots: [
            {
                kind: "mockup",
                mockup: "lot-reader",
                alt: "Halaman uji pembaca B/L: filter status, tabel berkas dengan sumber teks atau gambar, dan alasan berkas yang ditolak",
                caption: "Halaman uji: hasil baca tiap berkas, sumbernya teks atau gambar, dan alasan berkas yang ditolak.",
            },
            {
                kind: "mockup",
                mockup: "lot-detail",
                alt: "Detail satu B/L: langkah pembacaan di kiri, lalu kolom hasil baca dengan asalnya dan daftar kontainer di kanan",
                caption: "Detail satu B/L: langkah yang dilewati, dan setiap kolom ditandai apakah dibaca dari dokumen atau dihitung sistem.",
            },
        ],
        decisions: [
            {
                title: "Aturan pasti dulu, baru AI",
                description:
                    "Nomor B/L paling mahal kalau salah, jadi di PDF biasa dicari dulu dengan aturan per pelayaran. AI baru dipakai untuk nomor ini kalau pelayarannya belum punya aturan, dan halaman uji menandainya.",
            },
            {
                title: "Nomor dari scan dibaca dua kali",
                description:
                    "Gambar tidak punya teks untuk dicocokkan. Nomornya diperiksa terhadap format pelayaran, lalu dibaca sekali lagi secara terpisah. Yang hasilnya berbeda ditandai untuk diperiksa.",
            },
            {
                title: "Satu perubahan dalam satu waktu",
                description:
                    "Pembaca baru mengembalikan bentuk data yang sama persis dengan yang lama, jadi cara membaca dan cara menyimpan tidak pernah berubah bersamaan.",
            },
            {
                title: "Jalur lama tinggal satu sakelar",
                description:
                    "Workflow lama tidak dihapus, tapi dijadikan cadangan. Satu pengaturan mengembalikan semuanya ke jalur itu tanpa rollback kode.",
            },
        ],
        results: [
            "Pada 50 dokumen yang sudah divalidasi orang, kontainer cocok 100%, tipe pengiriman serta pcs dan berat 98%, kapal dan voyage 96%, nomor B/L dan consignee 92%.",
            "Dari 125 berkas contoh, 6 ditolak, dan keenamnya memang bukan B/L.",
            "Hasil scan kini terbaca, dan CBM tiap kontainer diambil dari barisnya sendiri.",
            "Untuk manifes udara, 9 dari 9 contoh uji memberi hasil yang identik dengan workflow n8n yang digantikan.",
        ],
        stack: ["Laravel", "PHP", "OpenAI API", "Poppler", "MySQL", "Blade", "Bootstrap 5"],
        note: "Modul ini dibangun tim: daftar lot, layar detail, dan robot pembuat lotnya dikerjakan rekan saya. Halaman ini hanya menjelaskan bagian yang saya kerjakan. Kode tidak dipublikasikan.",
    },
    en: {
        category: "Team contribution · Document AI",
        title: "Bill of lading reader for lot creation",
        summary:
            "A team module that turns bills of lading into lots in the ERP. I rebuilt the part that reads the documents: native PDFs and scans alike, wrong files refused with a reason, and results a person checks before the robot starts.",
        facts: [
            { label: "Role", value: "Contributor: the document reader in a team-owned module" },
            { label: "Period", value: "August – November 2026" },
            { label: "Users", value: "The ocean clearance team" },
            { label: "Scope", value: "Bill of lading PDFs and scans, plus one Excel format" },
        ],
        metrics: [
            { value: "92–100%", label: "accuracy per field on 50 documents already validated by people" },
            { value: "~3.4 s", label: "per native PDF; about 7.8 s for a scan" },
            { value: "6 of 125", label: "sample files refused, and none of them was a B/L" },
        ],
        problem: [
            "Every incoming bill of lading has to become a lot in the ERP: the B/L number, customer, vessel, packaging, ports, and the list of containers. The team's module already automated creating the lot, but an n8n workflow read the documents.",
            "That workflow could only extract text, so scans turned into nearly empty rows. CBM per container could also be wrong: two containers of 40 CBM each came back as 80 for both. Files that weren't bills of lading still became empty rows, with no explanation.",
        ],
        role: [
            "Built the document reader in the platform's backend. It chooses between the text layer and page images on its own, and returns the same data shape as before so the module around it didn't have to change.",
            "Scan support: pages are rendered to images, read by a vision model, and the B/L number is then checked again.",
            "A comparison page in the portal, to check the new reader against the live screen without writing anything.",
            "An Excel upload mode for one customer that sends a billing summary instead of a B/L.",
            "An add-container button on the review screen, and a failure reason for every file.",
            "The same pattern for air manifests: extracting goods names, HS codes, and airline names.",
        ],
        flow: [
            { title: "Upload", description: "One or more PDFs at a time, with their station, carrier, and issue date." },
            {
                title: "Text or image",
                description: "The text layer is used when there is one. If it is missing or garbled, pages are rendered to images for a vision model.",
            },
            { title: "Check the type", description: "Booking confirmations, release orders, shipping instructions, and invoices are refused with a reason." },
            {
                title: "Fill the fields",
                description: "A rule per carrier finds the B/L number, AI fills in the rest, and package and port codes are looked up in the ERP.",
            },
            { title: "Review, then create", description: "Results wait for a person to check them. Then the robot creates the lot in the ERP and adds its containers." },
        ],
        shotsNote:
            "Screens rebuilt from the comparison page I built, with dummy data. Real carriers, customers, staff, and B/L numbers are not shown. The interface is in Indonesian.",
        shots: [
            {
                kind: "mockup",
                mockup: "lot-reader",
                alt: "B/L reader comparison page: status filters, a file table with text or image sources, and the reasons files were refused",
                caption: "The comparison page: what was read from each file, whether it came from text or an image, and why a file was refused.",
            },
            {
                kind: "mockup",
                mockup: "lot-detail",
                alt: "Detail of one B/L: the reading steps on the left, then the extracted fields with their origin and the container list on the right",
                caption: "One B/L in detail: the steps it went through, and every field marked as read from the document or worked out by the system.",
            },
        ],
        decisions: [
            {
                title: "Fixed rules first, then AI",
                description:
                    "A wrong B/L number is the costliest mistake, so on native PDFs a rule per carrier looks for it first. AI only handles the number when a carrier has no rule yet, and the comparison page flags it.",
            },
            {
                title: "Numbers on scans are read twice",
                description:
                    "An image has no text to match against. The number is checked against the carrier's format, then read once more on its own. If the two disagree, the row is flagged for review.",
            },
            {
                title: "One change at a time",
                description: "The new reader returns exactly the same data shape as the old one, so reading and saving never changed in the same step.",
            },
            {
                title: "The old path is one switch away",
                description: "The old workflow wasn't deleted; it became the fallback. One setting sends everything back to it without a code rollback.",
            },
        ],
        results: [
            "On 50 documents already validated by people, containers matched 100%, move type and pieces and weight 98%, vessel and voyage 96%, and B/L number and consignee 92%.",
            "Of 125 sample files, 6 were refused, and none of the six was a B/L.",
            "Scans are now readable, and each container's CBM comes from its own line.",
            "For air manifests, 9 of 9 worked examples gave results identical to the n8n workflow it replaced.",
        ],
        stack: ["Laravel", "PHP", "OpenAI API", "Poppler", "MySQL", "Blade", "Bootstrap 5"],
        note: "The module was built by a team: the lot list, the detail screens, and the robot that creates the lots are my teammates' work. This page only covers the parts I worked on. The code is not public.",
    },
}
