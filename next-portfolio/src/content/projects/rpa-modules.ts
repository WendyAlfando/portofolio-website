import type { Locale } from "@/lib/i18n"
import type { ModuleGroup } from "../types"

/**
 * The strongest modules I worked on in the RPA platform, by department. The names say what a module does: some real
 * menu names contain customer or system names, so those stay out of this public repository.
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
                    name: "Pelacak jadwal kapal",
                    description: "Membandingkan ETA dan nama kapal dari situs pelayaran dengan data di ERP, lalu mengirim email kalau ada yang berubah.",
                },
                {
                    name: "Dashboard Ocean Export",
                    description:
                        "Shipment bulan berjalan, lot yang perlu ditindaklanjuti, dan jadwal tujuh hari ke depan, lengkap dengan mode TV untuk layar kantor.",
                },
            ],
        },
        {
            title: "Keuangan",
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
                    name: "Tutup Bon kasir",
                    description: "Mutasi bank diunggah per batch, diperiksa di pratinjau, lalu diterbitkan jadi voucher. Menggantikan bot desktop lama.",
                },
                {
                    name: "Uploader massal bukti potong",
                    description: "Mengunggah ±2.400 PDF bukti potong per bulan ke sistem RPA, dengan duplikat yang terdeteksi otomatis.",
                    detailSlug: "ebupot-uploader",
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
                    name: "Tata letak portal Semesta",
                    description: "Laci aplikasi, sidebar per modul, pencarian menu dan orang, mode gelap, serta tampilan untuk HP dan tablet.",
                },
                {
                    name: "User manual dan video tutorial",
                    description: "Halaman manual di dalam portal, ditambah 33 video tutorial yang direkam otomatis dari satu naskah.",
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
                    name: "Vessel schedule tracker",
                    description: "Compares ETAs and vessel names on carrier websites with the ERP, and emails the team when something changes.",
                },
                {
                    name: "Ocean Export dashboard",
                    description: "Shipments this month, lots that need follow-up, and the next seven days' schedule, with a TV mode for office screens.",
                },
            ],
        },
        {
            title: "Finance",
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
                    name: "Cashier Tutup Bon",
                    description: "Bank statements are uploaded in batches, checked in a preview, then issued as vouchers. Replaced an old desktop bot.",
                },
                {
                    name: "Bulk tax-slip uploader",
                    description: "Uploads about 2,400 tax-slip PDFs a month to the RPA system and catches duplicates on its own.",
                    detailSlug: "ebupot-uploader",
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
                    name: "Semesta portal layout",
                    description: "An apps drawer, a sidebar per module, search across menus and people, dark mode, and phone and tablet versions.",
                },
                {
                    name: "User manuals and tutorial videos",
                    description: "Manual pages inside the portal, plus 33 tutorial videos recorded automatically from a single script each.",
                },
            ],
        },
    ],
}
