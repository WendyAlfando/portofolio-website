import type { Locale } from "@/lib/i18n"
import type { ModuleGroup } from "../types"

/**
 * Every module I worked on in the RPA platform, by department. The names say what a module does: some real menu names
 * contain customer or system names, so those stay out of this public repository.
 */
export const rpaModules: Record<Locale, ModuleGroup[]> = {
    id: [
        {
            title: "Ocean",
            items: [
                {
                    name: "Lot dari dokumen B/L",
                    description:
                        "Membaca bill of lading, termasuk hasil scan, jadi data lot yang tinggal diperiksa. Modulnya milik tim, pembaca dokumennya saya bangun ulang.",
                    detailSlug: "lot-documents",
                },
                {
                    name: "Pengiriman biaya ke ERP",
                    description:
                        "Biaya clearance dan impor laut diisi sekali di form, atau dari Excel untuk clearance, lalu dikirim ke ERP. Kiriman ulang mengoreksi baris lama, bukan menambah baris baru.",
                },
                {
                    name: "Log book job sheet",
                    description:
                        "Satu job sheet elektronik per pengiriman laut di tampilan mirip spreadsheet. Saya membuat modul domestiknya dan membangun ulang daftar ekspornya, yang dulu log book Excel.",
                },
                {
                    name: "Pindah lot ekspor",
                    description:
                        "Memindahkan kontainer dan biaya satu job ke lot bulan baru. Lot lama baru ditutup setelah setiap salinannya dibaca ulang dari ERP.",
                },
                {
                    name: "Tutup lot",
                    description:
                        "Menampilkan lot yang masih terbuka per departemen, menandai yang siap, lalu menutup yang dicentang. Statusnya dicek tepat sebelum dan sesudahnya.",
                },
                {
                    name: "Laporan bulanan clearance",
                    description:
                        "Daftar lot clearance beserta pendapatan dan biayanya, menggantikan rekap yang dulu disusun ulang secara manual.",
                },
                {
                    name: "Robot portal pelanggan",
                    description:
                        "Robot Playwright yang mengisi konfirmasi penerimaan dan biaya pengiriman domestik di portal milik pelanggan, langsung dari log book.",
                },
                {
                    name: "Pelacak jadwal kapal",
                    description: "Membandingkan ETA dan nama kapal dari situs pelayaran dengan data di ERP, lalu mengirim email kalau ada yang berubah.",
                },
                {
                    name: "Pelacakan Master B/L",
                    description:
                        "Mencari lot dari nomor MBL, lot, HBL, atau kontainer, menampilkan posisi kapalnya di peta, lalu membuka halaman pelacakan di situs pelayarannya.",
                },
                {
                    name: "Status filing ekspor",
                    description:
                        "Robot Playwright yang membaca status laporan bea cukai negara tujuan (AMS dan ENS) dari portalnya, lalu menandai yang ditolak atau belum terkirim menjelang kapal berangkat.",
                },
                {
                    name: "Dashboard Ocean Export",
                    description:
                        "Shipment bulan berjalan, lot yang perlu ditindaklanjuti, dan jadwal tujuh hari ke depan, lengkap dengan mode TV untuk layar kantor.",
                },
                {
                    name: "Daftar pelanggan baru",
                    description:
                        "Menandai pelanggan yang baru bertransaksi di tahun berjalan, lengkap dengan daftar lot di balik angkanya dan unduhan Excel.",
                },
            ],
        },
        {
            title: "Air",
            items: [
                {
                    name: "Ekstraksi manifes udara",
                    description:
                        "Mengambil nama barang, kode HS, dan nama maskapai dari manifes. Menggantikan workflow n8n, dengan hasil identik di 9 dari 9 contoh uji.",
                },
                {
                    name: "Konfirmasi kiriman perangkat jaringan",
                    description:
                        "Menggabungkan invoice dan packing list dari pengirim jadi satu lembar konfirmasi per item, dengan nomor sertifikat POSTEL yang terisi dari daftar milik pengguna.",
                },
            ],
        },
        {
            title: "Billing & accounting",
            items: [
                {
                    name: "Monitoring AR aging",
                    description:
                        "Umur piutang, customer yang melewati credit limit, dan rasio AR di satu halaman yang diperbarui dari ERP tiap 15 menit.",
                    detailSlug: "ar-aging",
                },
                {
                    name: "Robot billing pelanggan utama",
                    description:
                        "Mengubah rekap Excel bulanan jadi lot, biaya, invoice, dan PDF, menggantikan robot klik lama. Baris yang hasilnya belum pasti dikunci sampai dicek. Dikembangkan bersama tim.",
                },
                {
                    name: "Penggabung berkas invoice",
                    description:
                        "Mencocokkan invoice dengan faktur pajak dan berkas pendukungnya, lalu menyatukannya jadi satu PDF sesuai urutan yang diminta pelanggan.",
                },
                {
                    name: "Pengecekan billing pengiriman",
                    description: "Mencocokkan biaya pengiriman dengan kuotasi resmi, lalu melengkapi biaya yang kurang lewat robot browser.",
                    detailSlug: "billing-check",
                },
                {
                    name: "Uploader massal bukti potong",
                    description: "Mengunggah ±2.400 PDF bukti potong per bulan ke sistem RPA, dengan duplikat yang terdeteksi otomatis.",
                    detailSlug: "ebupot-uploader",
                },
                {
                    name: "Laporan tonase bulanan",
                    description: "Menyusun workbook tonase 16 sheet langsung dari data ERP, tanpa macro Excel.",
                    unreleased: true,
                },
            ],
        },
        {
            title: "Kasir & MIS",
            items: [
                {
                    name: "Tutup Bon kasir",
                    description: "Mutasi bank diunggah per batch, diperiksa di pratinjau, lalu diterbitkan jadi voucher. Menggantikan bot desktop lama.",
                },
                {
                    name: "Kasbon dari PDF pembelian",
                    description:
                        "Membaca PDF pembelian lalu menyiapkan draf kasbon atau tutup bon, menggantikan isian manual untuk tagihan kartu. Untuk saat ini khusus departemen IT.",
                },
                {
                    name: "Voucher perusahaan kedua",
                    description: "Mengubah satu Excel dan satu ZIP bukti transfer jadi voucher kasir untuk perusahaan kedua.",
                },
            ],
        },
        {
            title: "Platform & monitoring",
            items: [
                {
                    name: "Kesehatan Modul",
                    description: "Papan yang menunjukkan modul mana yang aktif, berhenti, atau belum dipakai, dan berapa lama diamnya dibanding ambang.",
                },
                {
                    name: "Event log dan heartbeat",
                    description: "Mencatat langkah semua robot di satu tempat, ditambah sinyal berkala supaya robot yang macet ketahuan.",
                },
                {
                    name: "Beranda RPA",
                    description: "Halaman depan dengan statistik pekerjaan robot, pencarian halaman, dan podium pengguna teratas.",
                },
                {
                    name: "Tata letak portal Semesta",
                    description: "Laci aplikasi, sidebar per modul, pencarian menu dan orang, mode gelap, serta tampilan untuk HP dan tablet.",
                },
                {
                    name: "Bot pemantau adopsi sistem",
                    description: "Merekap siapa saja yang sudah memakai sistem setiap bulan, lalu mengirim email pengingat ke yang belum.",
                    detailSlug: "adoption-bots",
                },
                {
                    name: "User manual dan video tutorial",
                    description: "Halaman manual di dalam portal, ditambah 33 video tutorial yang direkam otomatis dari satu naskah.",
                },
                {
                    name: "Knowledge base chatbot RPA",
                    description: "Versi pertama penjelasan bisnis untuk ±30 modul, jadi rujukan utama saat chatbot RPA menjawab.",
                },
            ],
        },
        {
            title: "Halaman untuk robot buatan tim",
            note: "Robotnya dibuat rekan tim. Bagian saya membangun halamannya di portal internal.",
            items: [
                {
                    name: "Bukti potong dan faktur pajak",
                    description: "Unggah satu folder sekaligus, tabel dengan filter, unduhan ZIP, cetak massal, dan alasan gagal per berkas.",
                },
                {
                    name: "Konverter PPN dan laporan IATA",
                    description:
                        "Mengubah PDF faktur pajak dan laporan IATA jadi Excel. Halaman IATA yang sempat tidak bisa memuat data juga saya perbaiki.",
                },
                {
                    name: "Rekonsiliasi bank",
                    description:
                        "Mencocokkan mutasi bank dengan voucher. Selain halamannya, saya memperketat pembacaan mutasinya dan membuat ekspor Excel-nya.",
                    unreleased: true,
                },
                {
                    name: "Dokumen kawasan bebas (PPFTZ)",
                    description: "Daftar, unggahan, dan log dokumen PPFTZ, dengan ekspor CSV sesuai periode yang tampil di layar.",
                },
                {
                    name: "Booking transportasi dari job sheet",
                    description:
                        "Mengirim booking ke sistem transportasi (TMS) langsung dari job sheet. Data yang kurang terlihat sebelum dikirim, dan bukti bookingnya tersimpan di sana.",
                    unreleased: true,
                },
                {
                    name: "Tarif dan transport gudang",
                    description: "Master tarif, CBM, dan transport laut, udara, serta darat untuk billing gudang. Tiap moda punya cara hitung sendiri.",
                },
                {
                    name: "Laporan operasional gudang",
                    description:
                        "Pergerakan stok yang dikumpulkan robot, digabung dengan detail yang diisi staf.",
                },
                {
                    name: "Status login sistem gudang",
                    description: "Menunjukkan sesi robot mana yang terputus, dan cara menyambungkannya lagi.",
                },
                {
                    name: "Master data robot",
                    description: "Kode biaya dan vendor yang dipakai robot, dipindahkan ke pengaturan RPA di portal.",
                },
            ],
        },
    ],
    en: [
        {
            title: "Ocean",
            items: [
                {
                    name: "Lots from bill of lading documents",
                    description:
                        "Reads bills of lading, scans included, into lot data that only needs checking. The module is the team's; I rebuilt its document reader.",
                    detailSlug: "lot-documents",
                },
                {
                    name: "Sending costs to the ERP",
                    description:
                        "Clearance and ocean import costs are entered once in a form, or uploaded from Excel for clearance, then sent to the ERP. Resending amends the old row instead of adding another.",
                },
                {
                    name: "Job sheet log book",
                    description:
                        "One electronic job sheet per sea shipment in a spreadsheet-style grid. I created the domestic module and rebuilt the export list, which used to be an Excel log book.",
                },
                {
                    name: "Moving export lots",
                    description:
                        "Moves a job's containers and costs to a new month's lot. The old lot closes only after every copy has been read back from the ERP.",
                },
                {
                    name: "Closing lots",
                    description:
                        "Lists each department's open lots, marks the ones that are ready, and closes the ticked ones. Status is checked right before and right after.",
                },
                {
                    name: "Monthly clearance report",
                    description:
                        "Clearance lots with their revenue and cost, replacing a summary that used to be rebuilt by hand.",
                },
                {
                    name: "Customer portal robot",
                    description:
                        "A Playwright robot that files receipt confirmations and expenses for domestic shipments in the customer's own portal, straight from the log book.",
                },
                {
                    name: "Vessel schedule tracker",
                    description: "Compares ETAs and vessel names on carrier websites with the ERP, and emails the team when something changes.",
                },
                {
                    name: "Master B/L tracking",
                    description:
                        "Finds a lot by MBL, lot, HBL, or container number, shows the vessel's position on a map, and opens tracking on the carrier's own website.",
                },
                {
                    name: "Export filing status",
                    description:
                        "A Playwright robot that reads destination customs filings (AMS and ENS) from their portals and flags the rejected or unsent ones before the vessel departs.",
                },
                {
                    name: "Ocean Export dashboard",
                    description: "Shipments this month, lots that need follow-up, and the next seven days' schedule, with a TV mode for office screens.",
                },
                {
                    name: "New customer list",
                    description: "Flags customers who first traded this year, with the lots behind each number and an Excel download.",
                },
            ],
        },
        {
            title: "Air",
            items: [
                {
                    name: "Air manifest extraction",
                    description:
                        "Pulls goods names, HS codes, and airline names out of manifests. It replaced an n8n workflow, with identical results on 9 of 9 worked examples.",
                },
                {
                    name: "Network device shipment confirmation",
                    description:
                        "Merges the shipper's invoices and packing lists into one confirmation sheet per item, with POSTEL certificate numbers filled in from a list the users maintain.",
                },
            ],
        },
        {
            title: "Billing & accounting",
            items: [
                {
                    name: "AR aging dashboard",
                    description:
                        "Receivables age, customers over their credit limit, and the AR ratio on one page, refreshed from the ERP every 15 minutes.",
                    detailSlug: "ar-aging",
                },
                {
                    name: "Billing robot for a key customer",
                    description:
                        "Turns a monthly Excel recap into lots, costs, invoices, and PDFs, replacing an older click-based robot. A row with an uncertain result stays locked until someone checks it. Developed with teammates.",
                },
                {
                    name: "Invoice file bundler",
                    description:
                        "Matches each invoice with its tax invoice and supporting files, then merges them into one PDF in the order the customer asks for.",
                },
                {
                    name: "Shipment billing check",
                    description: "Matches shipment charges against the official quotation, then fills in missing charges with a browser robot.",
                    detailSlug: "billing-check",
                },
                {
                    name: "Bulk tax-slip uploader",
                    description: "Uploads about 2,400 tax-slip PDFs a month to the RPA system and catches duplicates on its own.",
                    detailSlug: "ebupot-uploader",
                },
                {
                    name: "Monthly tonnage report",
                    description: "Builds the 16-sheet tonnage workbook straight from ERP data, with no Excel macros.",
                    unreleased: true,
                },
            ],
        },
        {
            title: "Cashier & MIS",
            items: [
                {
                    name: "Cashier Tutup Bon",
                    description: "Bank statements are uploaded in batches, checked in a preview, then issued as vouchers. Replaced an old desktop bot.",
                },
                {
                    name: "Cash advances from purchase PDFs",
                    description:
                        "Reads purchase PDFs and drafts the cash-advance or settlement voucher, replacing forms filled in by hand for card statements. IT department only for now.",
                },
                {
                    name: "Vouchers for a second company",
                    description: "Turns one Excel file and one ZIP of transfer proofs into cashier vouchers for a second company.",
                },
            ],
        },
        {
            title: "Platform & monitoring",
            items: [
                {
                    name: "Module Health",
                    description: "A board that shows which modules are active, stopped, or not yet used, and how long each has been idle against its threshold.",
                },
                {
                    name: "Event log and heartbeats",
                    description: "Records every robot's steps in one place, plus a regular signal that exposes stuck robots.",
                },
                {
                    name: "RPA home page",
                    description: "A landing page with robot workload, page search, and a podium of the top users.",
                },
                {
                    name: "Semesta portal layout",
                    description: "An apps drawer, a sidebar per module, search across menus and people, dark mode, and phone and tablet versions.",
                },
                {
                    name: "System adoption bots",
                    description: "Record who has used the systems each month, then email a reminder to those who haven't.",
                    detailSlug: "adoption-bots",
                },
                {
                    name: "User manuals and tutorial videos",
                    description: "Manual pages inside the portal, plus 33 tutorial videos recorded automatically from a single script each.",
                },
                {
                    name: "RPA chatbot knowledge base",
                    description: "The first version of the business notes for about 30 modules, the chatbot's main reference when it answers.",
                },
            ],
        },
        {
            title: "Pages for the team's robots",
            note: "Teammates built these robots. My part was building their pages in the internal portal.",
            items: [
                {
                    name: "Tax slips and tax invoices",
                    description: "Whole-folder uploads, filterable tables, ZIP downloads, bulk printing, and a failure reason for every file.",
                },
                {
                    name: "VAT converter and IATA report",
                    description:
                        "Turns tax-invoice PDFs and IATA statements into Excel. I also repaired the IATA page, which had stopped loading its data.",
                },
                {
                    name: "Bank reconciliation",
                    description:
                        "Matches bank statement lines with vouchers. Besides the page, I tightened how statements are read and added the Excel export.",
                    unreleased: true,
                },
                {
                    name: "Free-trade-zone documents (PPFTZ)",
                    description: "Lists, uploads, and logs for PPFTZ customs documents, with a CSV export that follows the period on screen.",
                },
                {
                    name: "Transport booking from the job sheet",
                    description:
                        "Sends bookings to the transport system (TMS) straight from the job sheet. Missing details show up before anything is sent, and booking receipts are kept with it.",
                    unreleased: true,
                },
                {
                    name: "Warehouse rates and transport",
                    description: "Master rates, CBM, and sea, air, and land transport for warehouse billing. Each mode is priced its own way.",
                },
                {
                    name: "Warehouse operational report",
                    description:
                        "Stock movements collected by the robot, combined with the details staff fill in.",
                },
                {
                    name: "Warehouse system login status",
                    description: "Shows which robot sessions have dropped, and how to reconnect them.",
                },
                {
                    name: "Robot master data",
                    description: "The charge and vendor codes the robots rely on, moved into the portal's RPA settings.",
                },
            ],
        },
    ],
}
