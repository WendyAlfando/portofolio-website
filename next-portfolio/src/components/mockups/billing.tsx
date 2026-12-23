import {
    BookOpen,
    Check,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Eye,
    FileSpreadsheet,
    Lock,
    LogOut,
    Plus,
    RefreshCw,
    RotateCw,
    Search,
    Ship,
    Trash2,
    X,
    Zap,
} from "lucide-react"
import { BrowserWindow } from "./frames"

// Rebuilt from the billing robot's dashboard (Tailwind + Alpine.js). All HBL numbers, amounts and names are dummy data.

const address = "rpa-billing.demo"

type Tone = "emerald" | "rose" | "amber" | "sky" | "violet" | "slate" | "teal"

const pillTone: Record<Tone, [pill: string, dot: string]> = {
    emerald: ["bg-emerald-50 text-emerald-700", "bg-emerald-500"],
    rose: ["bg-rose-50 text-rose-700", "bg-rose-500"],
    amber: ["bg-amber-50 text-amber-700", "bg-amber-500"],
    sky: ["bg-sky-50 text-sky-700", "bg-sky-500"],
    violet: ["bg-violet-50 text-violet-700", "bg-violet-500"],
    slate: ["bg-slate-100 text-slate-600", "bg-slate-400"],
    teal: ["bg-teal-50 text-teal-700", "bg-teal-500"],
}

function StatusPill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
    const [pill, dot] = pillTone[tone]
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-2xs font-bold whitespace-nowrap ${pill}`}>
            <span className={`size-1.5 rounded-full ${dot}`} />
            {children}
        </span>
    )
}

function Chip({ children }: { children: React.ReactNode }) {
    return <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">{children}</span>
}

const stats: [label: string, value: number, tone: string][] = [
    ["Total HBL", 48, "text-[#254deb]"],
    ["Not Filled", 9, "text-slate-500"],
    ["Valid", 26, "text-emerald-600"],
    ["Invalid", 5, "text-rose-600"],
    ["Running", 2, "text-amber-600"],
    ["Confirmation", 3, "text-violet-600"],
    ["Invoiced", 3, "text-sky-600"],
]

const rows: { hbl: string; updated: string; status: [Tone, string]; action: React.ReactNode; selected?: boolean }[] = [
    {
        hbl: "HBL-DEMO-0001",
        updated: "just now",
        status: ["emerald", "VALID"],
        selected: true,
        action: (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#254deb] px-2.5 py-1 text-2xs font-semibold text-white">
                <Zap className="size-3" /> Generate Inv
            </span>
        ),
    },
    {
        hbl: "HBL-DEMO-0002",
        updated: "2 min ago",
        status: ["rose", "INVALID"],
        selected: true,
        action: <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-2xs font-semibold text-white">Fill in ERP</span>,
    },
    {
        hbl: "HBL-DEMO-0003",
        updated: "5 min ago",
        status: ["slate", "NOT FILLED"],
        selected: true,
        action: <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-2xs font-semibold text-white">Fill in ERP</span>,
    },
    {
        hbl: "HBL-DEMO-0004",
        updated: "18 min ago",
        status: ["amber", "PROCESSING"],
        action: (
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-200 px-2.5 py-1 text-2xs font-semibold text-slate-600">
                <RefreshCw className="size-3" /> Filling…
            </span>
        ),
    },
    {
        hbl: "HBL-DEMO-0005",
        updated: "1 hr ago",
        status: ["violet", "NEEDS CONFIRMATION"],
        action: (
            <span className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-2xs font-bold text-violet-700">
                    <span className="flex h-3.5 w-6 items-center rounded-full bg-violet-600 p-0.5">
                        <span className="ml-auto size-2.5 rounded-full bg-white" />
                    </span>
                    WITH ADMIN
                </span>
                <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-2xs font-semibold text-white">INPUT</span>
            </span>
        ),
    },
    { hbl: "HBL-DEMO-0006", updated: "3 hr ago", status: ["sky", "QUEUED"], action: null },
    {
        hbl: "HBL-DEMO-0007",
        updated: "20 Oct, 14:05",
        status: ["emerald", "VALID · FCL"],
        action: (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-2xs font-semibold text-emerald-700">
                <Check className="size-3" /> Generated
            </span>
        ),
    },
]

export function BillingDashboard() {
    return (
        <BrowserWindow address={address}>
            <div className="bg-slate-100">
                <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-6 py-3">
                    <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#3b6df6] to-[#1e31ae] text-white">
                        <Ship className="size-5" />
                    </span>
                    <div>
                        <p className="text-base leading-tight font-bold text-slate-900">RPA Billing</p>
                        <p className="text-2xs text-slate-500">Ocean Import</p>
                    </div>
                    <div className="ml-auto flex items-center gap-2 text-2xs font-semibold">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                            <span className="size-1.5 rounded-full bg-emerald-500" /> LIVE
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">Queue 3 · Running 1</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                            <RefreshCw className="size-3" /> 12s
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-slate-600 ring-1 ring-slate-200">
                            <BookOpen className="size-3" /> Guide
                        </span>
                        <span className="ml-1 grid size-7 place-items-center rounded-full bg-[#254deb] text-white">DU</span>
                        <span className="text-slate-700">Demo User</span>
                        <LogOut className="size-3.5 text-slate-400" />
                    </div>
                </header>

                <div className="space-y-3 px-6 py-4">
                    <div className="grid grid-cols-7 gap-2">
                        {stats.map(([label, value, tone]) => (
                            <div
                                key={label}
                                className={`rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-slate-200 ${label === "Invalid" ? "ring-2 ring-rose-400" : ""}`}
                            >
                                <p className="text-[length:calc(var(--u)*10)] font-semibold text-slate-500 uppercase">{label}</p>
                                <p className={`text-xl font-bold ${tone}`}>{value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                        <span className="w-36 rounded-lg bg-white px-3 py-1.5 text-slate-400 ring-1 ring-slate-200">HBL number…</span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#254deb] px-3 py-1.5 font-semibold text-white">
                            <Plus className="size-3.5" /> Add
                        </span>
                        <span className="ml-2 w-32 rounded-lg bg-white px-3 py-1.5 text-slate-400 ring-1 ring-slate-200">Lot number…</span>
                        <span className="rounded-lg bg-slate-700 px-3 py-1.5 font-semibold text-white">Load Lot</span>
                        <span className="ml-2 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white">
                            <FileSpreadsheet className="size-3.5" /> Upload Excel
                        </span>
                        <span className="ml-auto inline-flex w-44 items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-slate-700 ring-1 ring-slate-200">
                            <Search className="size-3.5 text-slate-400" /> HBL-DEMO
                        </span>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-2.5 text-xs text-white">
                        <span className="font-bold">3 HBL selected</span>
                        <span className="text-slate-400">2 to fill · 1 already filled (skipped) · 0 not eligible</span>
                        <span className="ml-auto rounded-lg bg-sky-500 px-2.5 py-1 font-semibold">Re-validate (3)</span>
                        <span className="rounded-lg bg-violet-500 px-2.5 py-1 font-semibold">Fill in ERP (2)</span>
                        <span className="rounded-lg bg-rose-500 px-2.5 py-1 font-semibold">Delete (3)</span>
                        <span className="text-slate-400">Clear</span>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                        <div className="grid grid-cols-[--spacing(6)_--spacing(8)_1fr_--spacing(26)_--spacing(40)_--spacing(64)] items-center gap-2 bg-slate-50 px-4 py-2 text-2xs font-semibold tracking-wide text-slate-500 uppercase">
                            <span className="size-3.5 rounded-xs ring-1 ring-slate-300" />
                            <span>No</span>
                            <span>HBL</span>
                            <span>Updated</span>
                            <span>Status</span>
                            <span className="text-right">Actions</span>
                        </div>
                        {rows.map((row, index) => (
                            <div
                                key={row.hbl}
                                className={`grid grid-cols-[--spacing(6)_--spacing(8)_1fr_--spacing(26)_--spacing(40)_--spacing(64)] items-center gap-2 border-t border-slate-100 px-4 py-2 text-xs ${row.selected ? "bg-blue-50/70" : ""}`}
                            >
                                <span
                                    className={`grid size-3.5 place-items-center rounded-xs ${row.selected ? "bg-[#254deb] text-white" : "ring-1 ring-slate-300"}`}
                                >
                                    {row.selected && <Check className="size-2.5" strokeWidth={3} />}
                                </span>
                                <span className="text-slate-500">{index + 1}</span>
                                <span className="font-mono font-semibold text-slate-800">{row.hbl}</span>
                                <span className="text-slate-500">{row.updated}</span>
                                <span>
                                    <StatusPill tone={row.status[0]}>{row.status[1]}</StatusPill>
                                </span>
                                <span className="flex items-center justify-end gap-1.5 text-slate-400">
                                    <Eye className="size-3.5" />
                                    <RotateCw className="size-3.5" />
                                    <Trash2 className="size-3.5" />
                                    {row.action}
                                </span>
                            </div>
                        ))}
                        <div className="flex items-center gap-3 border-t border-slate-200 bg-slate-50 px-4 py-2 text-2xs text-slate-500">
                            <span>Showing 1–7 of 7 (filtered from 48) HBL</span>
                            <span className="ml-4">
                                Per page <span className="ml-1 rounded-md bg-white px-1.5 py-0.5 ring-1 ring-slate-200">10</span>
                            </span>
                            <span className="ml-auto flex items-center gap-1 text-slate-600">
                                {[ChevronsLeft, ChevronLeft].map((Icon, i) => (
                                    <span key={i} className="grid size-5 place-items-center rounded-md bg-white ring-1 ring-slate-200">
                                        <Icon className="size-3" />
                                    </span>
                                ))}
                                <span className="px-1.5">1 / 1</span>
                                {[ChevronRight, ChevronsRight].map((Icon, i) => (
                                    <span key={i} className="grid size-5 place-items-center rounded-md bg-white ring-1 ring-slate-200">
                                        <Icon className="size-3" />
                                    </span>
                                ))}
                            </span>
                            <span className="ml-4">Auto-refreshes every 12 seconds</span>
                        </div>
                    </div>
                </div>
            </div>
        </BrowserWindow>
    )
}

/** A dialog over the dimmed dashboard. */
function Dialog({ title, hbl, status, children }: { title: string; hbl: string; status?: React.ReactNode; children: React.ReactNode }) {
    return (
        <BrowserWindow address={address}>
            <div className="bg-slate-900/55 px-16 py-8">
                <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-3.5">
                        <p className="text-base font-bold text-slate-900">{title}</p>
                        <Chip>{hbl}</Chip>
                        {status}
                        <X className="ml-auto size-4 text-slate-400" />
                    </div>
                    <div className="space-y-4 px-5 py-4">{children}</div>
                </div>
            </div>
        </BrowserWindow>
    )
}

const auditCells: [label: string, main: string, sub: string][] = [
    ["Added manually", "Demo User", "20 October 2026, 09:12"],
    ["Validated", "Read from ERP", "20 October 2026, 09:13"],
    ["Filled in ERP", "Never filled", "—"],
]

type Money = [amount: string, vat: string, total: string]
const charges: {
    code: string
    note?: string
    invoice?: string
    erp: Money
    expected: Money
    wrong?: [boolean, boolean, boolean]
    status: [Tone, string]
}[] = [
    {
        code: "THC",
        note: "VAT is missing — should be 269,500",
        erp: ["2,450,000.00", "—", "2,450,000.00"],
        expected: ["2,450,000.00", "269,500.00", "2,719,500.00"],
        wrong: [false, true, true],
        status: ["rose", "INVALID"],
    },
    {
        code: "DOC FEE",
        erp: ["350,000.00", "38,500.00", "388,500.00"],
        expected: ["350,000.00", "38,500.00", "388,500.00"],
        status: ["emerald", "VALID"],
    },
    {
        code: "D/O FEE",
        note: "Not in ERP yet",
        erp: ["—", "—", "—"],
        expected: ["1,200,000.00", "132,000.00", "1,332,000.00"],
        status: ["slate", "NOT FILLED"],
    },
    {
        code: "CLEANING",
        note: "Amount differs by -15,000",
        erp: ["1,560,000.00", "171,600.00", "1,731,600.00"],
        expected: ["1,575,000.00", "173,250.00", "1,748,250.00"],
        wrong: [true, true, true],
        status: ["rose", "INVALID"],
    },
    {
        code: "STORAGE",
        invoice: "INV-DEMO-0042",
        erp: ["820,000.00", "90,200.00", "910,200.00"],
        expected: ["760,000.00", "83,600.00", "843,600.00"],
        wrong: [true, true, true],
        status: ["rose", "INVALID"],
    },
]

export function BillingDetail() {
    return (
        <Dialog title="Detail Costing" hbl="HBL-DEMO-0002" status={<StatusPill tone="rose">INVALID</StatusPill>}>
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-slate-50 ring-1 ring-slate-200">
                {auditCells.map(([label, main, sub]) => (
                    <div key={label} className="px-4 py-2.5">
                        <p className="text-[length:calc(var(--u)*10)] font-semibold tracking-wide text-slate-500 uppercase">{label}</p>
                        <p className={`mt-0.5 text-xs font-semibold ${main === "Never filled" ? "text-slate-400" : "text-slate-800"}`}>{main}</p>
                        <p className="text-2xs text-slate-500">{sub}</p>
                    </div>
                ))}
            </div>

            <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
                <div className="grid grid-cols-[--spacing(36)_--spacing(32)_1fr_1fr_1fr_--spacing(24)] gap-2 bg-slate-50 px-4 py-2 text-2xs font-semibold tracking-wide text-slate-500 uppercase">
                    <span>Charge Code</span>
                    <span>Source</span>
                    <span className="text-right">Amount</span>
                    <span className="text-right">VAT</span>
                    <span className="text-right">Total</span>
                    <span className="text-center">Status</span>
                </div>
                {charges.map((charge) => (
                    <div key={charge.code} className="grid grid-cols-[--spacing(36)_1fr_--spacing(24)] gap-2 border-t border-slate-200 px-4 text-xs">
                        <div className="py-2">
                            <p className="font-semibold text-slate-800">{charge.code}</p>
                            {charge.invoice && (
                                <p className="mt-0.5 flex items-center gap-1">
                                    <span className="rounded-sm bg-sky-100 px-1 text-[length:calc(var(--u)*9)] font-bold text-sky-700">INVOICED</span>
                                    <span className="font-mono text-2xs text-slate-500">{charge.invoice}</span>
                                </p>
                            )}
                            {charge.note && <p className="mt-0.5 text-2xs leading-snug text-slate-500">{charge.note}</p>}
                        </div>
                        <div>
                            {(
                                [
                                    ["ERP", charge.erp, true],
                                    ["Expected (quotation)", charge.expected, false],
                                ] as const
                            ).map(([source, money, isErp]) => (
                                <div
                                    key={source}
                                    className={`grid grid-cols-[--spacing(32)_1fr_1fr_1fr] gap-2 py-1.5 tabular-nums ${isErp ? "" : "bg-slate-50 text-slate-500"}`}
                                >
                                    <span className="text-2xs text-slate-500">{source}</span>
                                    {money.map((value, i) => (
                                        <span
                                            key={i}
                                            className={`text-right ${isErp && charge.wrong?.[i] ? "font-bold text-rose-600" : isErp ? "text-slate-800" : ""}`}
                                        >
                                            {value}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-center">
                            <StatusPill tone={charge.status[0]}>{charge.status[1]}</StatusPill>
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-2xs text-slate-500">
                ERP shows what is in the ERP now; Expected is worked out from the quotation. Red figures do not match.
            </p>
        </Dialog>
    )
}

export function BillingFill() {
    return (
        <Dialog title="Fill in ERP" hbl="HBL-DEMO-0002">
            <p className="text-xs text-slate-600">
                <b className="text-slate-900">1 item</b> below will be written to ERP, and <b className="text-slate-900">2 wrong rows</b> will be
                replaced.
            </p>

            <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
                <p className="bg-slate-50 px-4 py-1.5 text-2xs font-semibold tracking-wide text-slate-500 uppercase">Items to add</p>
                <div className="grid grid-cols-[1fr_--spacing(24)_1fr_--spacing(20)] gap-2 border-t border-slate-200 px-4 py-1.5 text-2xs font-semibold text-slate-500 uppercase">
                    <span>Charge Code</span>
                    <span>ChgID</span>
                    <span className="text-right">Amount</span>
                    <span className="text-right">VAT</span>
                </div>
                <div className="grid grid-cols-[1fr_--spacing(24)_1fr_--spacing(20)] gap-2 border-t border-slate-100 px-4 py-2 text-xs tabular-nums">
                    <span className="font-semibold text-slate-800">D/O FEE</span>
                    <span className="font-mono text-slate-500">4103</span>
                    <span className="text-right">
                        <span className="mr-1 text-2xs text-slate-400">IDR</span>
                        <b className="text-slate-900">1,200,000.00</b>
                    </span>
                    <span className="text-right text-slate-700">11%</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 bg-slate-50 px-4 py-1.5 text-2xs font-bold text-slate-700 tabular-nums">
                    <span>TOTAL (IDR EQUIVALENT)</span>
                    <span>1,332,000.00</span>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-amber-50/60 ring-1 ring-amber-200">
                <p className="px-4 py-1.5 text-2xs font-semibold tracking-wide text-amber-800 uppercase">Corrections · wrong rows will be replaced</p>
                <div className="grid grid-cols-[1.3fr_--spacing(20)_1fr_1fr_1.6fr] gap-2 border-t border-amber-200 px-4 py-1.5 text-2xs font-semibold text-amber-800/80 uppercase">
                    <span>Charge Code</span>
                    <span>ChgID</span>
                    <span className="text-right">Now in ERP</span>
                    <span className="text-right">Will become</span>
                    <span>Note</span>
                </div>
                {(
                    [
                        ["THC", true, "4101", "0.00", "269,500.00", "VAT only — amount 2,450,000 unchanged"],
                        ["CLEANING", false, "4107", "1,560,000.00", "1,575,000.00", "+15,000"],
                    ] as const
                ).map(([code, vatOnly, id, now, next, note]) => (
                    <div key={code} className="grid grid-cols-[1.3fr_--spacing(20)_1fr_1fr_1.6fr] items-center gap-2 border-t border-amber-100 px-4 py-2 text-xs tabular-nums">
                        <span className="font-semibold text-slate-800">
                            {code}
                            {vatOnly && <span className="ml-1.5 rounded-sm bg-amber-200 px-1 text-[length:calc(var(--u)*9)] font-bold text-amber-900">VAT</span>}
                        </span>
                        <span className="font-mono text-slate-500">{id}</span>
                        <span className="text-right text-rose-600 line-through">{now}</span>
                        <span className="text-right font-semibold text-emerald-700">{next}</span>
                        <span className="text-2xs text-slate-600">{note}</span>
                    </div>
                ))}
            </div>

            <div className="rounded-xl bg-slate-50 px-4 py-2.5 text-xs ring-1 ring-slate-200">
                <p className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <Lock className="size-3.5" /> 1 wrong row will NOT be touched
                </p>
                <p className="mt-1 font-mono text-2xs text-slate-600">STORAGE (ChgID 4110): 820,000 vs 760,000 — already on invoice INV-DEMO-0042</p>
                <p className="mt-1 text-2xs text-slate-500">These stay red on purpose, so someone checks them by hand.</p>
            </div>

            <div className="flex justify-end gap-2 pt-1 text-xs font-semibold">
                <span className="rounded-lg px-4 py-2 text-slate-700 ring-1 ring-slate-200">Cancel</span>
                <span className="rounded-lg bg-violet-600 px-4 py-2 text-white">Yes, write 1 item &amp; replace 2</span>
            </div>
        </Dialog>
    )
}
