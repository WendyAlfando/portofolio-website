import { CalendarDays, Check, Copy, FileSpreadsheet, Info, Package, Pencil, Plus, Search, User, X } from "lucide-react"
import { card, ink, muted, PortalShell, soft } from "./platform"

// The page I built to compare the new bill of lading reader with the live Create Lot screen (Laravel Blade, Bootstrap 5).
// It only reads: nothing is written to the database or the ERP. Files, B/L numbers, customers and people are made up.

const tiny = "text-[length:calc(var(--u)*10)]"

const tags = {
    ok: ["Terbaca", "border-[#279122] bg-[#e2f8e1] text-[#279122]"],
    check: ["Perlu Dicek", "border-[#856404] bg-[#fff3cd] text-[#856404]"],
    refused: ["Ditolak", "border-[#dc3545] bg-[#ffe1e1] text-[#dc3545]"],
    edited: ["Diedit", "border-[#0d6efd] bg-[#e7f1ff] text-[#0d6efd]"],
    text: ["Teks", "border-[#c4dbff] bg-[#e3eeff] text-[#002d71]"],
    image: ["Gambar", "border-[#6f42c1] bg-[#f0e6ff] text-[#6f42c1]"],
} as const

function Tag({ kind }: { kind: keyof typeof tags }) {
    const [label, tone] = tags[kind]
    return <span className={`inline-block rounded-full border px-2 py-px ${tiny} font-bold whitespace-nowrap ${tone}`}>{label}</span>
}

type ReaderRow =
    | { bl: string; liner: string; source: "text" | "image"; customer: string; cs: string; status: "ok" | "check"; edited?: boolean }
    | { file: string; reason: string }

const readerRows: ReaderRow[] = [
    { bl: "DEMOJKT2610081", liner: "Liner A · JKT", source: "text", customer: "PT Contoh Elektronik", cs: "Rina", status: "ok" },
    { bl: "DEMOJKT2610094", liner: "Liner B · JKT", source: "image", customer: "CV Sampel Maju", cs: "Budi", status: "ok" },
    { file: "release-order-demo.pdf", reason: "Container release order, bukan bill of lading." },
    { bl: "DEMOSUB2610017", liner: "Liner C · SUB", source: "image", customer: "PT Uji Coba Sejahtera", cs: "Sari", status: "check" },
    { bl: "DEMOJKT2610102", liner: "Liner A · JKT", source: "text", customer: "PT Ilustrasi Abadi", cs: "Rina", status: "ok", edited: true },
    { file: "booking-demo.pdf", reason: "Booking confirmation, bukan bill of lading." },
]

const readerColumns = "grid grid-cols-[--spacing(6)_1.55fr_1.3fr_0.8fr_0.6fr_0.65fr_1.2fr_0.55fr] items-center gap-3 px-4"

export function LotReader() {
    return (
        <PortalShell path="rpa/uji-parser" crumb="Uji Parser B/L">
            <div className="flex items-start gap-3 rounded-lg border-l-4 border-[#0d6efd] bg-[#e7f1ff] px-4 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-[#0d6efd]" />
                <div>
                    <p className={`text-sm font-bold ${ink}`}>Uji Parser B/L — Create Lot</p>
                    <p className={`text-xs ${soft}`}>
                        Tiruan halaman Create Lot yang berjalan di atas parser baru, untuk dicocokkan berdampingan. Tidak ada yang ditulis ke database atau ERP.
                    </p>
                </div>
            </div>

            <div className={`${card} mt-3 flex items-center gap-6 px-4 text-xs`}>
                {(
                    [
                        ["Semua", 12],
                        ["Terbaca", 8],
                        ["Perlu Dicek", 2],
                        ["Ditolak", 2],
                        ["Diedit", 1],
                    ] as const
                ).map(([label, count], i) => (
                    <span key={label} className={`flex items-center gap-2 border-b-2 py-3 ${i === 0 ? `border-[#0d6efd] font-semibold ${ink}` : `border-transparent ${soft}`}`}>
                        {label}
                        <span className={`rounded-full border border-[#d2d6db] bg-[#e9ecef] px-2 ${tiny} font-bold text-[#495057]`}>{count}</span>
                    </span>
                ))}
                <span className={`ml-auto text-2xs ${muted}`}>12 berkas dibaca</span>
            </div>

            <div className={`${card} mt-3 overflow-hidden`}>
                <div className="flex items-center gap-3 px-4 py-3">
                    <span className={`flex w-90 items-center justify-between rounded-md px-3 py-2 text-xs ring-1 ring-[#dee2e6] ${muted}`}>
                        No. BL, Customer, Berkas, atau CS Name... <Search className="size-3.5" />
                    </span>
                    <span className="ml-auto flex items-center gap-1.5 rounded-lg bg-[#e3eeff] px-3 py-2 text-xs font-semibold text-[#002d71]">
                        <FileSpreadsheet className="size-4 text-[#1d6f42]" /> Export Excel
                    </span>
                    <span className="flex items-center gap-1.5 rounded-md bg-[#002d71] px-3 py-2 text-xs font-semibold text-white">
                        <Plus className="size-3.5" /> Add Files
                    </span>
                </div>
                <div className={`${readerColumns} bg-[#f5f5f5] py-2.5 text-2xs font-bold ${ink}`}>
                    {["No", "No. BL", "Customer", "Issue Date", "CS Name", "Sumber", "Status", "Action"].map((column) => (
                        <span key={column}>{column}</span>
                    ))}
                </div>
                {readerRows.map((row, i) =>
                    "file" in row ? (
                        <div key={row.file} className={`${readerColumns} border-b border-[#dee2e6] bg-[#fffafa] py-3 text-xs`}>
                            <span className={soft}>{i + 1}</span>
                            <span className={`font-semibold ${ink}`}>{row.file}</span>
                            <span className={`col-span-4 ${soft}`}>{row.reason}</span>
                            <span>
                                <Tag kind="refused" />
                            </span>
                            <span className={muted}>—</span>
                        </div>
                    ) : (
                        <div key={row.bl} className={`${readerColumns} border-b border-[#dee2e6] py-2.5 text-xs`}>
                            <span className={soft}>{i + 1}</span>
                            <span>
                                <span className={`block font-mono font-semibold ${ink}`}>{row.bl}</span>
                                <span className={`block text-2xs ${muted}`}>{row.liner}</span>
                            </span>
                            <span className={ink}>{row.customer}</span>
                            <span className={soft}>20 Okt 2026</span>
                            <span className={soft}>{row.cs}</span>
                            <span>
                                <Tag kind={row.source} />
                            </span>
                            <span className="flex gap-1">
                                <Tag kind={row.status} />
                                {row.edited && <Tag kind="edited" />}
                            </span>
                            <span className="font-semibold text-[#0d6efd]">Detail</span>
                        </div>
                    ),
                )}
                <p className={`px-4 py-2.5 text-2xs ${muted}`}>Menampilkan 6 dari 12 berkas</p>
            </div>
        </PortalShell>
    )
}

const steps = [
    ["Halaman dirender jadi gambar", "2 halaman, 200 DPI"],
    ["Jenis dokumen: Bill of Lading", "lolos pemeriksaan jenis dokumen"],
    ["No. BL dibaca dari gambar", "bentuknya dicocokkan ke baku liner, lalu dibaca ulang sekali lagi"],
    ["Field diisi oleh AI", "7.812 ms"],
    ["Field turunan dihitung", "sales, tujuan, remark, dan kode sudah terisi"],
]

const fields: [label: string, value: string, source: "dokumen" | "turunan"][] = [
    ["Weight", "18.420 KGS", "dokumen"],
    ["P. Dept", "DEMO1", "turunan"],
    ["Nature of Goods", "Peralatan kantor", "turunan"],
    ["Pcs", "640", "dokumen"],
    ["P. Dest", "JKT", "turunan"],
    ["Ocean Vessel", "MV CONTOH JAYA", "dokumen"],
    ["Move Type", "CY/CY", "dokumen"],
    ["P. Discharge", "JKT", "turunan"],
    ["Ocean Voyage", "042S", "dokumen"],
]

function Source({ kind }: { kind: "dokumen" | "turunan" }) {
    return (
        <span
            className={`rounded-sm px-1.5 py-px text-[length:calc(var(--u)*9)] font-bold ${
                kind === "dokumen" ? "bg-[#e3eeff] text-[#002d71]" : "bg-[#fff1e0] text-[#8a5a00]"
            }`}
        >
            {kind}
        </span>
    )
}

export function LotDetail() {
    return (
        <PortalShell path="rpa/uji-parser" crumb="Uji Parser B/L">
            {/* The popup over a dimmed page */}
            <div className="-mx-6 -my-5 bg-[#3a3f4a] px-6 py-5">
                <div className="grid grid-cols-[1fr_1.9fr] gap-4 rounded-2xl bg-[#f8f9fa] p-4">
                    <div>
                        <p className={`px-1 py-2 text-sm font-bold ${ink}`}>Detail Proses</p>
                        <ol className="relative space-y-4 rounded-xl bg-white p-4">
                            {steps.map(([title, detail]) => (
                                <li key={title} className="flex items-start gap-3">
                                    <span className="grid size-5.5 shrink-0 place-items-center rounded-full border-2 border-[#002d71] text-[#002d71]">
                                        <Check className="size-3" strokeWidth={3} />
                                    </span>
                                    <span className="leading-snug">
                                        <span className={`block text-xs font-semibold ${ink}`}>{title}</span>
                                        <span className={`block text-2xs ${soft}`}>{detail}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="rounded-xl bg-white p-5">
                        <div className="flex items-center gap-2 text-sm">
                            <span className={soft}>No BL:</span>
                            <span className={`font-mono font-bold ${ink}`}>DEMOJKT2610094</span>
                            <Tag kind="ok" />
                            <span className={muted}>·</span>
                            <Tag kind="image" />
                            <X className={`ml-auto size-4 ${muted}`} />
                        </div>

                        <div className="mt-3 rounded-xl border border-[#dbdbdb] text-xs">
                            <div className={`flex justify-between px-4 py-2 ${soft}`}>
                                <span>
                                    Liner: <span className={ink}>Liner B</span>
                                </span>
                                <span>
                                    Station: <span className={ink}>JKT</span>
                                </span>
                            </div>
                            <div className="grid grid-cols-3 items-center gap-3 border-t border-[#dbdbdb] px-4 py-2.5">
                                <span className="flex items-center gap-2.5">
                                    <span className="grid size-9 place-items-center rounded-full bg-[#0f2a6d] text-sm font-semibold text-white">B</span>
                                    <span>
                                        <span className={`block text-2xs ${muted}`}>CS Name</span>
                                        <span className={ink}>Budi</span>
                                    </span>
                                </span>
                                {["Customer", "Consignee"].map((label) => (
                                    <span key={label}>
                                        <span className={`block text-2xs ${muted}`}>{label}</span>
                                        <span className={ink}>CV Sampel Maju</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                            {(
                                [
                                    [User, "Sales", "Dimas"],
                                    [CalendarDays, "Issue Date", "20 Okt 2026"],
                                    [Package, "Kemasan", "CTNS"],
                                ] as const
                            ).map(([Icon, label, value]) => (
                                <span key={label} className="flex items-center gap-2.5">
                                    <span className="grid size-7.5 place-items-center rounded-md bg-[#e3eeff] text-[#002d71]">
                                        <Icon className="size-4" />
                                    </span>
                                    <span className="leading-tight">
                                        <span className={`block text-2xs ${muted}`}>{label}</span>
                                        <span className={ink}>{value}</span>
                                    </span>
                                </span>
                            ))}
                        </div>

                        <div className="mt-4 border-t border-[#dee2e6] pt-3">
                            <p className={`text-xs font-bold ${ink}`}>Others Info</p>
                            <p className={`mt-0.5 text-2xs ${soft}`}>
                                <Source kind="dokumen" /> dibaca dari B/L · <Source kind="turunan" /> dihitung sistem sesudahnya
                            </p>
                            <div className="mt-3 grid grid-cols-3 gap-x-3 gap-y-2.5 text-xs">
                                {fields.map(([label, value, source]) => (
                                    <span key={label}>
                                        <span className={`flex items-center gap-1.5 text-2xs ${muted}`}>
                                            {label} <Source kind={source} />
                                        </span>
                                        <span className={ink}>{value}</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 overflow-hidden rounded-md border border-[#dee2e6] text-xs">
                            <div className={`grid grid-cols-[--spacing(10)_1.6fr_1fr_1fr] bg-[#f8f9fa] px-3 py-2 font-bold ${ink}`}>
                                <span>No</span>
                                <span>Container Number</span>
                                <span>CBM</span>
                                <span>Type</span>
                            </div>
                            {["DEMU1234565", "DEMU7654321"].map((container, i) => (
                                <div key={container} className={`grid grid-cols-[--spacing(10)_1.6fr_1fr_1fr] border-t border-[#dee2e6] px-3 py-2 ${soft}`}>
                                    <span>{i + 1}</span>
                                    <span className={`font-mono ${ink}`}>{container}</span>
                                    <span className={`font-semibold ${ink}`}>40,00</span>
                                    <span>40 CNT</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#dee2e6] pt-3 text-xs">
                            {(
                                [
                                    [Pencil, "Edit"],
                                    [Copy, "Salin JSON"],
                                ] as const
                            ).map(([Icon, label]) => (
                                <span key={label} className={`flex items-center justify-center gap-1.5 rounded-md border border-[#cccccc] py-1.5 ${ink}`}>
                                    <Icon className="size-3" /> {label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </PortalShell>
    )
}
