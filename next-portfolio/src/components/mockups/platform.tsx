import {
    Bell,
    Check,
    ChevronDown,
    Clock,
    Crown,
    Expand,
    Hourglass,
    Info,
    Moon,
    Plane,
    Receipt,
    Search,
    Ship,
    Smartphone,
    Trophy,
    Upload,
    Volume2,
    Wallet,
    X,
} from "lucide-react"
import { BrowserWindow } from "./frames"

// Rebuilt from pages I built in the internal portal (Laravel Blade, Bootstrap 5 / Metronic). Robot, branch, bank,
// customer and people names are dummy data; the real system and module names are left out.

const navy = "#002d71"
export const card = "rounded-xl bg-white shadow-sm ring-1 ring-[#e4e6ef]"
export const ink = "text-[#181c32]"
export const muted = "text-[#a1a5b7]"
export const soft = "text-[#7e8299]"

export function PortalShell({ path, section = "RPA", crumb, children }: { path: string; section?: string; crumb: string; children: React.ReactNode }) {
    return (
        <BrowserWindow address={`portal.demo/${path}`}>
            <div className="flex items-center gap-3 border-b border-[#e4e6ef] bg-white px-6 py-2.5">
                <span className="grid size-7 place-items-center rounded-lg text-xs font-bold text-white" style={{ background: navy }}>
                    P
                </span>
                <span className={`text-sm font-bold ${ink}`}>Portal Internal</span>
                <span className={`ml-4 text-xs ${muted}`}>
                    {section} <span className="mx-1">/</span> <span className={soft}>{crumb}</span>
                </span>
                <span className={`ml-auto flex items-center gap-3 ${soft}`}>
                    <Moon className="size-4" />
                    <Bell className="size-4" />
                    <span className="grid size-7 place-items-center rounded-full bg-[#e8f1ff] text-2xs font-bold text-[#0b5cb8]">DU</span>
                </span>
            </div>
            <div className="bg-[#f5f8fa] px-6 py-5">{children}</div>
        </BrowserWindow>
    )
}

const healthTiles: [name: string, state: "ok" | "stopped" | "unused", status: string, count: string][] = [
    ["Robot Costing Laut", "ok", "Aktif · 3 jam lalu", "1.204 data Okt"],
    ["Robot Upload Bukti Potong", "ok", "Aktif · 1 hari lalu", "2.360 data Okt"],
    ["Robot Reminder Login", "ok", "Aktif · 5 menit lalu", "8.640 data Okt"],
    ["Robot Tutup Bon Kasir", "ok", "Aktif · 2 jam lalu", "412 data Okt"],
    ["Robot Lot Udara", "stopped", "Berhenti · 7 hari lalu", "— tanpa jejak"],
    ["Robot Rekap Gudang", "unused", "Belum dipakai", "— tanpa jejak"],
]

const stateDot = { ok: "bg-[#50cd89]", stopped: "bg-[#f14c41]", unused: "bg-[#a1a5b7]" }

export function RpaLauncher() {
    return (
        <PortalShell path="rpa" crumb="Beranda RPA">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#002d71] via-[#0a3f8f] to-[#0b5cb8] px-6 py-5 text-white">
                <div className="absolute -top-16 -right-10 size-56 rounded-full bg-white/5" />
                <div className="relative flex items-start gap-6">
                    <div className="flex-1">
                        <p className="text-2xl font-bold">Selamat pagi, Demo.</p>
                        <p className="mt-1.5 text-sm text-white/80">
                            Robot mengerjakan <b className="text-white">1.284</b> pekerjaan dalam 7 hari terakhir lewat <b className="text-white">23</b>{" "}
                            robot — tidak ada yang perlu lembur.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1">
                                <span className="size-2 rounded-full bg-[#50cd89] shadow-[0_0_0_3px_rgb(80_205_137/0.3)]" /> Hari ini 214 pekerjaan
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1">
                                <Crown className="size-3.5 text-[#f6b100]" /> Tersibuk bulan ini: Robot Costing Laut
                            </span>
                            <span className="rounded-full bg-white/10 px-3 py-1">🤖 31 RPA di 6 departemen</span>
                        </div>
                        <div className="mt-3 flex gap-1.5 text-2xs text-white/85">
                            {["Ocean", "Air", "Gudang", "Accounting", "Kasir", "Billing"].map((department) => (
                                <span key={department} className="rounded-full px-2.5 py-0.5 ring-1 ring-white/30">
                                    {department}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="text-right">
                        <p className={`text-[length:calc(var(--u)*40)] leading-none font-bold`}>5.432</p>
                        <p className="mt-1 text-xs text-white/70">pekerjaan bulan Oktober</p>
                    </div>
                </div>
                <p className="relative mt-4 border-t border-white/15 pt-3 text-xs text-white/70 italic">
                    “Robot tidak pernah minta cuti, tapi tetap senang dicek kabarnya.”
                </p>
            </div>

            <div className="mt-4 flex gap-3">
                <div className={`${card} flex flex-1 items-center gap-2 px-3 py-2 text-xs ${muted}`}>
                    <Search className="size-3.5" /> Cari RPA... (31 RPA, 58 halaman)
                </div>
                <div className={`${card} flex items-center gap-2 border-l-4 border-[#f14c41] px-3 py-2 text-xs ${soft}`}>
                    31 RPA dipantau, <b className="text-[#f14c41]">1 berhenti</b>
                    <span className="ml-2 inline-flex items-center gap-0.5 font-semibold text-[#0b5cb8]">
                        Lihat <ChevronDown className="size-3" />
                    </span>
                </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
                {healthTiles.map(([name, state, status, count]) => (
                    <div key={name} className={`${card} flex items-center gap-2 px-3 py-2 text-2xs ${state === "stopped" ? "bg-[#fff5f8]" : ""}`}>
                        <span className={`size-2 shrink-0 rounded-full ${stateDot[state]}`} />
                        <div className="min-w-0 flex-1">
                            <p className={`truncate font-semibold ${ink}`}>{name}</p>
                            <p className={state === "stopped" ? "text-[#f14c41]" : soft}>{status}</p>
                        </div>
                        <span className={muted}>{count}</span>
                    </div>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-[1.25fr_1fr] gap-4">
                <div className="grid grid-cols-2 gap-3">
                    {(
                        [
                            [Ship, "Ocean", "Costing, pembuatan lot, dan dashboard ekspor", "6 halaman"],
                            [Plane, "Air", "Pembuatan lot dan dokumen kiriman udara", "4 halaman"],
                            [Wallet, "Kasir", "Tutup bon dan voucher kasir", "2 halaman"],
                            [Receipt, "Billing", "Pengecekan billing dan invoice", "3 halaman"],
                        ] as const
                    ).map(([Icon, name, description, pages]) => (
                        <div key={name} className={`${card} p-3.5`}>
                            <span className="grid size-8 place-items-center rounded-lg bg-[#e8f1ff] text-[#0b5cb8]">
                                <Icon className="size-4" />
                            </span>
                            <p className={`mt-2 text-sm font-bold ${ink}`}>{name}</p>
                            <p className={`text-2xs ${soft}`}>{description}</p>
                            <p className={`mt-2 border-t border-dashed border-[#e4e6ef] pt-1.5 text-2xs ${muted}`}>{pages} · …</p>
                        </div>
                    ))}
                </div>

                <div className={`${card} px-4 py-3.5`}>
                    <p className={`flex items-center gap-1.5 text-sm font-bold ${ink}`}>
                        <Trophy className="size-4 text-[#f6b100]" /> Pengguna RPA teratas
                    </p>
                    <p className={`mt-0.5 text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>Bulan ini · Oktober 2026</p>
                    <div className="mt-2 grid grid-cols-3 items-end gap-1.5 text-center">
                        {(
                            [
                                ["RN", "Rina", "412", "#9aa5b1", "h-10", 2],
                                ["BS", "Budi", "538", "#f6b100", "h-15", 1],
                                ["SA", "Sari", "377", "#c7772e", "h-7", 3],
                            ] as const
                        ).map(([initials, name, jobs, medal, step, rank]) => (
                            <div key={name}>
                                {rank === 1 && <Crown className="mx-auto size-4 text-[#f6b100]" />}
                                <span
                                    className={`mx-auto grid place-items-center rounded-full bg-[#f1f3f8] font-bold ${ink} ${rank === 1 ? "size-11 text-sm" : "size-9 text-xs"}`}
                                    style={{ boxShadow: `0 0 0 calc(var(--u) * 3) ${medal}` }}
                                >
                                    {initials}
                                </span>
                                <p className={`mt-1.5 text-xs font-semibold ${ink}`}>{name}</p>
                                <p className={`text-[length:calc(var(--u)*10)] ${soft}`}>{jobs} pekerjaan</p>
                                <div
                                    className={`mt-1 ${step} rounded-t-md pt-0.5 text-xs font-bold text-white`}
                                    style={{ background: medal }}
                                >
                                    {rank}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-2 space-y-1 text-2xs">
                        <p className={`flex items-center gap-2 rounded-md px-2 py-1 ${soft}`}>
                            <b className={ink}>4</b> Dimas · 301 pekerjaan <span className={`ml-auto ${muted}`}>terbanyak di Robot Lot Udara</span>
                        </p>
                        <p className="flex items-center gap-2 rounded-md bg-[#e8f1ff] px-2 py-1 text-[#0b5cb8]">
                            <b>5</b> Demo
                            <span className="rounded-full px-1.5 text-[length:calc(var(--u)*9)] font-bold text-white" style={{ background: navy }}>
                                Kamu
                            </span>
                            · 268 pekerjaan
                        </p>
                    </div>
                    <p className={`mt-2 text-[length:calc(var(--u)*10)] ${muted}`}>1.896 dari 2.104 pekerjaan tercatat atas nama 14 orang.</p>
                </div>
            </div>
        </PortalShell>
    )
}

const boardRows: { department: string; modules: [name: string, table: string, state: "ok" | "stopped" | "unused", idle: string, rows: string, month: string, signal: string][] }[] = [
    {
        department: "Ocean",
        modules: [
            ["Costing Laut", "demo.costing_laut", "ok", "3 jam / 2 hari", "48.210", "1.204", "ROBOT 20 Okt 26 05:02"],
            ["Pembuatan Lot Laut", "demo.lot_laut", "ok", "6 jam / 2 hari", "19.877", "538", "DATA 20 Okt 26 02:15"],
        ],
    },
    {
        department: "Air",
        modules: [["Pembuatan Lot Udara", "demo.lot_udara", "stopped", "7 hari / 3 hari", "12.873", "312", "ROBOT 13 Okt 26 16:40"]],
    },
    {
        department: "Kasir",
        modules: [["Tutup Bon Kasir", "demo.tutup_bon", "ok", "2 jam / 1 hari", "3.106", "412", "ROBOT 20 Okt 26 06:10"]],
    },
    {
        department: "Accounting",
        modules: [
            ["Upload Bukti Potong", "demo.bukti_potong", "ok", "1 hari / 31 hari", "28.330", "2.360", "DATA 19 Okt 26 09:12"],
            ["Rekap Gudang", "demo.rekap_gudang", "unused", "—", "0", "0", "—"],
        ],
    },
]

const stateLabel = {
    ok: ["Aktif", "text-[#50cd89]", "bg-[#50cd89]"],
    stopped: ["Berhenti", "text-[#f14c41]", "bg-[#f14c41]"],
    unused: ["Belum dipakai", muted, "bg-[#a1a5b7]"],
} as const

export function HealthBoard() {
    const columns = "grid grid-cols-[1.6fr_1fr_1.1fr_0.8fr_0.8fr_1.4fr] items-center gap-3"
    return (
        <PortalShell path="rpa/kesehatan-modul" crumb="Kesehatan Modul">
            <div className="flex items-end justify-between">
                <div>
                    <p className={`text-xl font-bold ${ink}`}>Kesehatan Modul</p>
                    <p className={`text-xs ${muted}`}>Diperiksa 20 Okt 2026 08.05 · jendela Oktober 2026</p>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-[0.9fr_1.6fr] gap-4">
                <div className={`${card} flex items-center gap-5 px-5 py-4`}>
                    <div>
                        <p className={`text-[length:calc(var(--u)*44)] leading-none font-bold text-[#f14c41]`}>1</p>
                        <p className={`mt-1 text-xs font-semibold ${ink}`}>Modul berhenti</p>
                    </div>
                    <div className="ml-auto space-y-1 text-xs">
                        <p className={soft}>
                            <span className="mr-1.5 inline-block size-2 rounded-full bg-[#50cd89]" />
                            Aktif <b className={ink}>26</b>
                        </p>
                        <p className={soft}>
                            <span className="mr-1.5 inline-block size-2 rounded-full bg-[#f14c41]" />
                            Berhenti <b className={ink}>1</b>
                        </p>
                        <p className={soft}>
                            <span className="mr-1.5 inline-block size-2 rounded-full bg-[#a1a5b7]" />
                            Tidak dinilai <b className={ink}>4</b>
                        </p>
                    </div>
                </div>
                <div className={`${card} border-l-4 border-[#f14c41] px-5 py-3.5`}>
                    <p className={`text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>Perlu perhatian</p>
                    <div className="mt-1 flex items-center gap-3">
                        <p className={`text-sm font-bold ${ink}`}>Pembuatan Lot Udara</p>
                        <span className="rounded-full bg-[#fff8dd] px-2 py-0.5 text-[length:calc(var(--u)*10)] font-semibold text-[#b58105]">dugaan</span>
                        <span className={`ml-auto text-xs ${soft}`}>Diam 7 hari 4 jam</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f1f3f8]">
                        <div className="h-full w-full rounded-full bg-linear-to-r from-[#ffc700] to-[#f14c41]" />
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[#f14c41]">2,4× ambang 3 hari</p>
                </div>
            </div>

            <div className={`${card} mt-4 overflow-hidden`}>
                <p className={`px-5 pt-3.5 pb-2 text-sm font-bold ${ink}`}>Semua Modul</p>
                <div className={`${columns} border-y border-[#e4e6ef] bg-[#f9fafc] px-5 py-2 text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>
                    <span>Modul</span>
                    <span>Status</span>
                    <span>Diam / ambang</span>
                    <span className="text-right">Baris</span>
                    <span className="text-right">Hasil Okt</span>
                    <span>Sinyal terakhir</span>
                </div>
                {boardRows.map(({ department, modules }) => (
                    <div key={department}>
                        <p className={`border-b border-[#eff2f5] bg-[#fcfcfd] px-5 py-1 text-2xs font-bold ${soft}`}>{department}</p>
                        {modules.map(([name, table, state, idle, rows, month, signal]) => {
                            const [label, color, dot] = stateLabel[state]
                            return (
                                <div key={name} className={`${columns} border-b border-[#eff2f5] px-5 py-2 text-xs ${state === "stopped" ? "bg-[#fff5f8]" : ""}`}>
                                    <span>
                                        <span className={`block font-semibold ${ink}`}>{name}</span>
                                        <span className={`block font-mono text-[length:calc(var(--u)*10)] ${muted}`}>{table}</span>
                                    </span>
                                    <span className={`flex items-center gap-1.5 font-semibold ${color}`}>
                                        <span className={`size-2 rounded-full ${dot}`} /> {label}
                                    </span>
                                    <span className={state === "stopped" ? "font-semibold text-[#f14c41]" : soft}>{idle}</span>
                                    <span className={`text-right tabular-nums ${soft}`}>{rows}</span>
                                    <span className={`text-right font-semibold tabular-nums ${ink}`}>{month}</span>
                                    <span className={`font-mono text-[length:calc(var(--u)*10)] ${soft}`}>{signal}</span>
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>
        </PortalShell>
    )
}

const vouchers: { bank: string; from: string; note: string; amount: string; status: keyof typeof voucherStatus; action: string }[] = [
    { bank: "Bank A · 20 Okt", from: "PT Demo Logistik", note: "Pembayaran INV-DEMO-0912", amount: "Rp12.500.000", status: "terbit", action: "Lihat" },
    { bank: "Bank A · 20 Okt", from: "CV Contoh Makmur", note: "Pelunasan INV-DEMO-0915", amount: "Rp4.875.000", status: "konfirmasi", action: "Konfirmasi" },
    { bank: "Bank B · 19 Okt", from: "PT Sampel Jaya", note: "Transfer masuk", amount: "Rp27.000.000", status: "diproses", action: "Lihat" },
    { bank: "Bank B · 19 Okt", from: "PT Uji Coba Abadi", note: "Pembayaran INV-DEMO-0901", amount: "Rp8.250.000", status: "gagal", action: "Coba lagi" },
    { bank: "Bank C · 18 Okt", from: "Koperasi Demo", note: "Titipan, menunggu dokumen", amount: "Rp1.500.000", status: "pend", action: "Lihat" },
]

const voucherStatus = {
    terbit: ["Terbit", "bg-[#e8fff3] text-[#2e9e66]", Check],
    konfirmasi: ["Perlu konfirmasi", "bg-[#f8f5ff] text-[#7239ea]", Info],
    diproses: ["Diproses", "bg-[#fff8dd] text-[#b58105]", Hourglass],
    gagal: ["Gagal", "bg-[#fff5f8] text-[#f14c41]", X],
    pend: ["PEND", "border border-dashed border-[#ffc700] bg-white text-[#b58105]", Clock],
} as const

export function TutupBon() {
    return (
        <PortalShell path="rpa/kasir/tutup-bon" crumb="Kasir / Tutup Bon">
            <div className="flex items-center gap-2">
                <p className={`text-xl font-bold ${ink}`}>RPA Tutup Bon Kasir</p>
                <Info className={`size-4 ${muted}`} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
                <div className={`${card} px-4 py-3`}>
                    <p className={`flex items-center justify-between text-sm font-bold ${ink}`}>
                        Unggah Mutasi <span className={`text-[length:calc(var(--u)*10)] font-semibold tracking-wide ${muted}`}>MAKS 10 MB PER BERKAS</span>
                    </p>
                    <div className={`mt-2 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#c9d6ea] bg-[#f8fbff] py-3 text-xs ${soft}`}>
                        <Upload className="size-4 text-[#0b5cb8]" /> Seret semua berkas mutasi ke sini
                    </div>
                </div>
                <div className={`${card} px-4 py-3`}>
                    <p className={`text-sm font-bold ${ink}`}>Batch Aktif</p>
                    <div className="mt-2 flex items-center gap-2">
                        <span className={`flex flex-1 items-center justify-between rounded-lg px-3 py-2 text-xs ring-1 ring-[#e4e6ef] ${ink}`}>
                            Sel, 20 Okt 14.05 · Bank A · 48 mutasi <ChevronDown className={`size-3.5 ${muted}`} />
                        </span>
                        <span className="rounded-lg px-3 py-2 text-xs font-semibold text-white" style={{ background: navy }}>
                            Unduh Rekap
                        </span>
                    </div>
                </div>
            </div>

            <div className="mt-3 grid grid-cols-6 gap-2">
                {(
                    [
                        ["Total mutasi", "48", ink],
                        ["Total nominal", "Rp312,4 jt", ink],
                        ["Terbit", "31", "text-[#2e9e66]"],
                        ["Perlu konfirmasi", "6", "text-[#7239ea]"],
                        ["Siap dikirim", "8", "text-[#b58105]"],
                        ["Gagal", "3", "text-[#f14c41]"],
                    ] as const
                ).map(([label, value, tone]) => (
                    <div key={label} className={`${card} px-3 py-2`}>
                        <p className={`text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>{label}</p>
                        <p className={`text-lg font-bold ${tone}`}>{value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-3 grid grid-cols-[1.7fr_1fr] gap-3">
                <div className={`${card} overflow-hidden`}>
                    <div className="flex items-center justify-between px-4 py-2.5">
                        <p className={`text-sm font-bold ${ink}`}>Mutasi batch ini</p>
                        <span className="rounded-lg bg-[#0b5cb8] px-3 py-1.5 text-xs font-semibold text-white">Terbitkan Voucher (8)</span>
                    </div>
                    <div className={`grid grid-cols-[1.1fr_1.9fr_1fr_1.2fr] gap-2 border-y border-[#e4e6ef] bg-[#f9fafc] px-4 py-1.5 text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>
                        <span>Bank · Tgl</span>
                        <span>Diterima dari · Deskripsi</span>
                        <span className="text-right">Nominal</span>
                        <span>Status</span>
                    </div>
                    {vouchers.map((voucher) => {
                        const [label, tone, Icon] = voucherStatus[voucher.status]
                        return (
                            <div key={voucher.note} className="grid grid-cols-[1.1fr_1.9fr_1fr_1.2fr] items-center gap-2 border-b border-[#eff2f5] px-4 py-2 text-xs">
                                <span className={soft}>{voucher.bank}</span>
                                <span>
                                    <span className={`block font-semibold ${ink}`}>{voucher.from}</span>
                                    <span className={`block text-2xs ${muted}`}>{voucher.note}</span>
                                </span>
                                <span className={`text-right font-semibold tabular-nums ${ink}`}>{voucher.amount}</span>
                                <span>
                                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs font-semibold ${tone}`}>
                                        <Icon className="size-3" /> {label}
                                    </span>
                                </span>
                            </div>
                        )
                    })}
                </div>

                <div className={`${card} px-4 py-3`}>
                    <p className={`text-sm font-bold ${ink}`}>Voucher Pertanggungjawaban</p>
                    <span className="mt-1 inline-block rounded-full bg-[#fff8dd] px-2 py-0.5 text-2xs font-semibold text-[#b58105]">Menunggu Controller</span>
                    <ol className="mt-3 space-y-2.5">
                        {(
                            [
                                ["HOD", "done", "05 Okt 2026, 09.12"],
                                ["Finance", "done", "05 Okt 2026, 11.40"],
                                ["Kasir", "done", "Otomatis disetujui (RPA) · 05 Okt 2026, 14.30"],
                                ["Controller", "current", "Sedang menunggu"],
                                ["Accounting", "todo", ""],
                            ] as const
                        ).map(([step, state, note], i) => (
                            <li key={step} className="flex items-start gap-2.5 text-xs">
                                <span
                                    className={`grid size-5 shrink-0 place-items-center rounded-full text-2xs font-bold ${
                                        state === "done"
                                            ? "bg-[#50cd89] text-white"
                                            : state === "current"
                                              ? "text-[#b58105] ring-2 ring-[#ffc700]"
                                              : "bg-[#f1f3f8] text-[#a1a5b7]"
                                    }`}
                                >
                                    {state === "done" ? <Check className="size-3" strokeWidth={3} /> : state === "current" ? <Clock className="size-3" /> : i + 1}
                                </span>
                                <span>
                                    <span className={`block font-semibold ${state === "todo" ? muted : ink}`}>{step}</span>
                                    {note && <span className={`block text-2xs ${step === "Kasir" ? "text-[#0b5cb8]" : soft}`}>{note}</span>}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </PortalShell>
    )
}

// The Ocean Export department dashboard in TV mode: a fixed 1920×1080 canvas, here drawn at half size
export function OeTv() {
    const chart = [12, 18, 15, 24, 22, 31, 29, 38, 35, 44, 41, 52]
    const lastMonth = [10, 14, 16, 19, 21, 23, 26, 27, 30, 33, 34, 37]
    const path = (values: number[]) =>
        values.map((value, i) => `${i === 0 ? "M" : "L"}${(i / (values.length - 1)) * 300},${100 - value * 1.6}`).join(" ")
    const panel = "min-h-0 overflow-hidden rounded-xl bg-white/[0.06] p-3 ring-1 ring-white/10"
    const panelTitle = "text-2xs font-semibold text-sky-200/80"

    return (
        <div className="relative aspect-video overflow-hidden rounded-xl bg-linear-to-br from-[#001a45] via-[#002d71] to-[#003c8f] text-white shadow-2xl ring-1 shadow-slate-900/30 ring-white/10">
            <div className="bg-grid absolute inset-0 opacity-30 [--grid-line:rgb(255_255_255/0.05)] [background-size:calc(var(--u)*28)_calc(var(--u)*28)]" />
            <Ship className="absolute top-3 left-[46%] size-9 text-white/10" />
            <div className="relative flex h-full flex-col px-6 py-4">
                <div className="flex items-center gap-4">
                    <div>
                        <p className="text-2xs tracking-widest text-sky-200/70 uppercase">Dashboard Departemen</p>
                        <p className="text-lg font-bold">Ocean Export</p>
                    </div>
                    <span className="ml-4 inline-flex items-center gap-1.5 rounded-full bg-[#f14c41]/20 px-2.5 py-0.5 text-2xs font-bold text-[#ff8a80]">
                        <span className="size-1.5 rounded-full bg-[#f14c41]" /> LIVE
                    </span>
                    <p className={`ml-auto text-[length:calc(var(--u)*30)] font-bold tabular-nums`}>14:32</p>
                    <span className="flex gap-2 text-white/60">
                        <Bell className="size-4" />
                        <Volume2 className="size-4" />
                        <Expand className="size-4" />
                        <X className="size-4" />
                    </span>
                </div>

                <div className="mt-3 grid grid-cols-6 gap-2">
                    {(
                        [
                            ["Shipment ETD bulan ini", "128", "+12,5%"],
                            ["Lot / job", "342", ""],
                            ["FCL · LCL", "96 · 32", ""],
                            ["Ekspor · Domestik", "101 · 27", ""],
                            ["Customer aktif", "58", ""],
                            ["Lewat ETA", "4", "!"],
                        ] as const
                    ).map(([label, value, note]) => (
                        <div key={label} className={`rounded-lg px-3 py-2 ring-1 ${note === "!" ? "bg-[#f14c41]/15 ring-[#f14c41]/40" : "bg-white/[0.07] ring-white/10"}`}>
                            <p className="truncate text-[length:calc(var(--u)*10)] text-sky-100/70">{label}</p>
                            <p className="text-xl font-bold tabular-nums">
                                {value}
                                {note && note !== "!" && <span className="ml-1.5 text-2xs font-semibold text-[#50cd89]">{note}</span>}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-2">
                    <div className={`${panel} col-span-2`}>
                        <p className={panelTitle}>Laju shipment bulan ini vs bulan lalu</p>
                        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-1 h-[calc(100%-var(--u)*18)] w-full">
                            <defs>
                                <linearGradient id="oe-area" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0" stopColor="#2a78d6" stopOpacity="0.55" />
                                    <stop offset="1" stopColor="#2a78d6" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path d={`${path(chart)} L300,100 L0,100 Z`} fill="url(#oe-area)" />
                            <path d={path(lastMonth)} fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
                            <path d={path(chart)} fill="none" stroke="#5ea3ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                        </svg>
                    </div>
                    <div className={panel}>
                        <p className={panelTitle}>5 customer dengan shipment terbanyak</p>
                        <div className="mt-2 space-y-1.5">
                            {(
                                [
                                    ["Customer A", 31],
                                    ["Customer B", 24],
                                    ["Customer C", 19],
                                    ["Customer D", 14],
                                    ["Customer E", 9],
                                ] as const
                            ).map(([name, count]) => (
                                <div key={name} className="flex items-center gap-2 text-[length:calc(var(--u)*10)]">
                                    <span className="w-16 truncate text-white/80">{name}</span>
                                    <span className="h-1.5 rounded-full bg-[#5ea3ff]" style={{ width: `${(count / 31) * 55}%` }} />
                                    <span className="text-white/60 tabular-nums">{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={panel}>
                        <p className={panelTitle}>Perlu ditindaklanjuti</p>
                        <div className="mt-2 space-y-1.5 text-[length:calc(var(--u)*10)]">
                            {(
                                [
                                    ["LOT-DEMO-2210", "Lewat ETA 3 hari", "bg-[#f14c41]/25 text-[#ff8a80]"],
                                    ["LOT-DEMO-2214", "ETD lewat 1 hari", "bg-[#ffc700]/20 text-[#ffd75e]"],
                                    ["LOT-DEMO-2231", "Tepat", "bg-[#50cd89]/20 text-[#7ee2ae]"],
                                ] as const
                            ).map(([lot, tag, tone]) => (
                                <p key={lot} className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-white/80">{lot}</span>
                                    <span className={`rounded-full px-1.5 font-semibold ${tone}`}>{tag}</span>
                                </p>
                            ))}
                        </div>
                    </div>
                    <div className={panel}>
                        <p className={panelTitle}>Jadwal 7 hari ke depan</p>
                        <div className="mt-2 grid grid-cols-7 items-end gap-1">
                            {[3, 5, 2, 6, 4, 1, 3].map((count, i) => (
                                <div key={i} className="text-center text-[length:calc(var(--u)*9)] text-white/60">
                                    <div className="mx-auto w-3 rounded-t-sm bg-sky-300/70" style={{ height: `calc(var(--u) * ${count * 7})` }} />
                                    {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i]}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={panel}>
                        <p className={panelTitle}>Lot dibuat robot RPA</p>
                        <p className="mt-1 text-2xl font-bold">
                            214 <span className="text-2xs font-normal text-white/60">dari 342 lot bulan ini</span>
                        </p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-[63%] rounded-full bg-[#50cd89]" />
                        </div>
                    </div>
                </div>

                <p className="mt-2 text-center text-[length:calc(var(--u)*10)] text-white/45">Realtime: dicek tiap 20 detik · Esc untuk keluar</p>
            </div>
        </div>
    )
}

const loginRows: [station: string, id: string, name: string, done: boolean, first: string, last: string][] = [
    ["CAB-A", "DEMO003", "Agus Setiawan", true, "1 Okt 2026, 08.02", "20 Okt 2026, 07.55"],
    ["CAB-A", "DEMO014", "Andi Saputra", false, "—", "—"],
    ["CAB-B", "DEMO038", "Dian Permata", true, "2 Okt 2026, 09.15", "19 Okt 2026, 16.40"],
    ["CAB-B", "DEMO046", "Dewi Anggraini", false, "—", "—"],
    ["CAB-C", "DEMO058", "Fajar Ramadhan", true, "5 Okt 2026, 14.30", "18 Okt 2026, 10.05"],
]

function AdoptionSummary({
    icon: Icon,
    title,
    percent,
    width,
    reached,
    badge,
    detail,
}: {
    icon: typeof Smartphone
    title: string
    percent: string
    width: string
    reached: boolean
    badge: string
    detail: string
}) {
    return (
        <div className={`${card} px-5 py-4`}>
            <div className="flex items-start gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-[#e8f1ff] text-[#0b5cb8]">
                    <Icon className="size-4.5" />
                </span>
                <div className="flex-1">
                    <p className={`text-sm font-bold ${ink}`}>{title}</p>
                    <p className={`text-2xs ${muted}`}>CAB-A, CAB-B, CAB-C · diperbarui 5 menit lalu</p>
                </div>
                <span className="rounded-lg px-2.5 py-1 text-2xs font-semibold text-white" style={{ background: navy }}>
                    Lihat detail →
                </span>
            </div>
            <div className="mt-3 flex items-end gap-3">
                <p className={`text-[length:calc(var(--u)*32)] leading-none font-bold ${reached ? "text-[#2e9e66]" : ink}`}>{percent}</p>
                <span
                    className={`mb-0.5 rounded-full px-2 py-0.5 text-2xs font-semibold ${reached ? "bg-[#e8fff3] text-[#2e9e66]" : "bg-[#fff8dd] text-[#b58105]"}`}
                >
                    {badge}
                </span>
            </div>
            <div className="relative mt-3 h-2.5 rounded-full bg-[#f1f3f8]">
                <div className="h-full rounded-full bg-linear-to-r from-[#3e97ff] to-[#002d71]" style={{ width }} />
                <span className="absolute -top-1 left-[60%] h-4.5 w-0.5 bg-[#181c32]" />
            </div>
            <p className={`mt-2 text-2xs ${soft}`}>{detail}</p>
        </div>
    )
}

export function AdoptionCard() {
    return (
        <PortalShell path="rpa/dashboard" crumb="Dashboard">
            <div className="grid grid-cols-2 gap-4">
                <AdoptionSummary
                    icon={Smartphone}
                    title="Login Aplikasi Portal · Oktober 2026 (berjalan)"
                    percent="56,9%"
                    width="56.9%"
                    reached={false}
                    badge="Kurang 3 user dari target 60%"
                    detail="41 dari 72 user sudah login · target 44 user"
                />
                <AdoptionSummary
                    icon={Bell}
                    title="Home Reminder ERP · Oktober 2026 (berjalan)"
                    percent="63,4%"
                    width="63.4%"
                    reached
                    badge="✓ Target 60% tercapai"
                    detail="52 dari 82 user sudah membuka menu · target 50 user"
                />
            </div>

            <div className={`${card} mt-4 overflow-hidden`}>
                <div className="flex items-center gap-3 px-5 py-3">
                    <p className={`text-sm font-bold ${ink}`}>Login Aplikasi Portal</p>
                    <span className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-2xs ring-1 ring-[#e4e6ef] ${ink}`}>
                        Oktober 2026 (berjalan) <ChevronDown className={`size-3 ${muted}`} />
                    </span>
                    <span className="ml-auto flex overflow-hidden rounded-lg text-2xs font-semibold ring-1 ring-[#e4e6ef]">
                        <span className="px-2.5 py-1 text-white" style={{ background: navy }}>
                            Semua
                        </span>
                        <span className="px-2.5 py-1 text-[#f14c41]">✗ Belum login</span>
                        <span className="px-2.5 py-1 text-[#2e9e66]">✓ Sudah login</span>
                    </span>
                    <span className={`flex w-44 items-center gap-1.5 rounded-lg px-2.5 py-1 text-2xs ring-1 ring-[#e4e6ef] ${muted}`}>
                        <Search className="size-3" /> Cari nama atau User ID...
                    </span>
                </div>
                <div className={`grid grid-cols-[0.4fr_0.8fr_0.9fr_1.6fr_0.9fr_1.5fr_1.5fr] gap-2 border-y border-[#e4e6ef] bg-[#f9fafc] px-5 py-1.5 text-[length:calc(var(--u)*10)] font-semibold tracking-wide uppercase ${muted}`}>
                    <span>No</span>
                    <span>Station</span>
                    <span>User ID</span>
                    <span>Nama</span>
                    <span>Status</span>
                    <span>Login pertama</span>
                    <span>Login terakhir</span>
                </div>
                {loginRows.map(([station, id, name, done, first, last], i) => (
                    <div key={id} className="grid grid-cols-[0.4fr_0.8fr_0.9fr_1.6fr_0.9fr_1.5fr_1.5fr] items-center gap-2 border-b border-[#eff2f5] px-5 py-2 text-xs">
                        <span className={muted}>{i + 1}</span>
                        <span className={soft}>{station}</span>
                        <span className={`font-mono ${soft}`}>{id}</span>
                        <span className={`font-semibold ${ink}`}>{name}</span>
                        <span>
                            <span
                                className={`rounded-full px-2 py-0.5 text-2xs font-semibold ${done ? "bg-[#e8fff3] text-[#2e9e66]" : "bg-[#fff5f8] text-[#f14c41]"}`}
                            >
                                {done ? "✓ Sudah" : "✗ Belum"}
                            </span>
                        </span>
                        <span className={soft}>{first}</span>
                        <span className={soft}>{last}</span>
                    </div>
                ))}
                <p className={`px-5 py-2 text-2xs ${muted}`}>
                    Showing <span className="rounded-md px-1.5 py-0.5 ring-1 ring-[#e4e6ef]">25 ▾</span> Data
                </p>
            </div>
        </PortalShell>
    )
}
