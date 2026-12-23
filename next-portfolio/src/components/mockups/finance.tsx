import {
    CalendarClock,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    CircleAlert,
    Coins,
    FileSpreadsheet,
    HandCoins,
    Info,
    MapPin,
    Search,
    Wallet,
    type LucideIcon,
} from "lucide-react"
import { intlLocale, type Locale } from "@/lib/i18n"
import { card, ink, muted, PortalShell, soft } from "./platform"

// The AR aging dashboard I built in the internal portal, in the two languages it ships with. Customers, amounts,
// credit limits and the tolerance are made up; the totals are computed from the rows, so the screens agree.

const ages = [
    { color: "#2a78d6", amount: 27.1, invoices: 412 },
    { color: "#fe9c48", amount: 10.45, invoices: 168 },
    { color: "#f47606", amount: 5.2, invoices: 84 },
    { color: "#dc5802", amount: 2.63, invoices: 41 },
    { color: "#c43802", amount: 1.72, invoices: 27 },
    { color: "#ac0000", amount: 1.04, invoices: 19 },
    { color: "#85021a", amount: 0.48, invoices: 12 },
]
const total = ages.reduce((sum, age) => sum + age.amount, 0)
const invoiceTotal = ages.reduce((sum, age) => sum + age.invoices, 0)
const customerTotal = 126
const yearlyRevenue = 386.4

const overdue = [
    { color: "#2a78d6", amount: 1.84, customers: 14 },
    { color: "#fe9c48", amount: 4.12, customers: 31 },
    { color: "#f47606", amount: 3.86, customers: 22 },
    { color: "#85021a", amount: 5.61, customers: 17 },
]

/** Amounts in millions of rupiah. Allowed credit = limit / tenor × (tenor + tolerance). */
const tolerance = 12
const overLimit = [
    { name: "PT Contoh Logistik Nusantara", tenor: 30, limit: 1305, excess: 522, sales: "Rina" },
    { name: "PT Demo Elektronik Indonesia", tenor: 30, limit: 327, excess: 436, sales: "Budi" },
    { name: "CV Sampel Maju", tenor: 14, limit: 70, excess: 330, sales: "Sari" },
    { name: "PT Uji Coba Sejahtera", tenor: 30, limit: 465, excess: 310, sales: "Rina" },
    { name: "PT Ilustrasi Abadi", tenor: 30, limit: 228.75, excess: 244, sales: "Dimas" },
    { name: "PT Percobaan Sentosa", tenor: 60, limit: 1410, excess: 188, sales: "Budi" },
    { name: "CV Dummy Makmur", tenor: 14, limit: 25.2, excess: 180, sales: "Sari" },
    { name: "PT Fiktif Bersama", tenor: 45, limit: 900, excess: 100, sales: "Dimas" },
].map((row) => {
    const allowed = (row.limit / row.tenor) * (row.tenor + tolerance)
    const days = Math.round((row.excess * row.tenor) / row.limit)
    return { ...row, allowed, days, group: days > 90 ? 3 : Math.ceil(days / 30) - 1 }
})
const groups = ["#fe9c48", "#f47606", "#c43802", "#85021a"].map((color, group) => {
    const rows = overLimit.filter((row) => row.group === group)
    return { color, customers: rows.length, amount: rows.reduce((sum, row) => sum + row.excess, 0) / 1000 }
})

const text = {
    id: {
        snapshot: "Data per 20 Okt 2026, 14.15 WIB",
        currencies: "Semua mata uang",
        stations: "Semua station",
        total: "Total piutang",
        customer: "Customer",
        invoice: "Invoice",
        count: "customer",
        invoiceCount: "invoice",
        older: "> 30 hari",
        ages: ["Current (0–30 hari)", "31–60 hari", "61–90 hari", "91–120 hari", "121–180 hari", "181–365 hari", "> 365 hari"],
        overdue: ["0–30 hari", "31–60 hari", "61–90 hari", "> 90 hari"],
        dueSoon: ["Jatuh tempo ≤ 7 hari", "24 customer · 7 hari ke depan"],
        noCredit: ["Tanpa credit term", "9 customer · langsung dihitung overdue"],
        aging: ["Umur sejak tanggal invoice", "Klik untuk filter"],
        note: "Umur = jumlah hari sejak tanggal invoice, bukan sejak jatuh tempo.",
        limit: "AR di atas credit limit + toleransi, menurut Over Limit Tenor",
        groups: ["1–30 hari", "31–60 hari", "61–90 hari", "> 90 hari"],
        groupCount: (count: number) => `${count} customer`,
        limitTotal: "Total over limit",
        ratio: "AR dibanding revenue 12 bulan",
        month: "Oktober 2026",
        ratios: [
            ["> 60 hari", "AR 61–90 hari"],
            ["> 90 hari", "AR 91–120 hari"],
        ],
        arAsOf: ["AR per", "20 Okt 2026"],
        search: "Cari customer atau no. invoice",
        listNote: "AR semua mata uang (IDR) dibanding credit limit + toleransi. Kelebihan terbesar di urutan atas.",
        all: "Semua",
        columns: ["AR Amount", "Current Credit Limit", "Allowed Over Credit", "Over Limit Need To Be Settled", "Over Limit Tenor (hari)"],
        showing: "Menampilkan 1–8 dari 8 customer over limit",
    },
    en: {
        snapshot: "Data as of 20 Oct 2026, 14:15 WIB",
        currencies: "All currencies",
        stations: "All stations",
        total: "Total receivable",
        customer: "Customers",
        invoice: "Invoices",
        count: "customers",
        invoiceCount: "invoices",
        older: "> 30 days",
        ages: ["Current (0–30 days)", "31–60 days", "61–90 days", "91–120 days", "121–180 days", "181–365 days", "> 365 days"],
        overdue: ["0–30 days", "31–60 days", "61–90 days", "> 90 days"],
        dueSoon: ["Due within 7 days", "24 customers · next 7 days"],
        noCredit: ["No credit term", "9 customers · all counted as overdue"],
        aging: ["Age since the invoice date", "Click to filter"],
        note: "Age = days since the invoice date, not since the due date.",
        limit: "AR above the credit limit + tolerance, by Over Limit Tenor",
        groups: ["1–30 days", "31–60 days", "61–90 days", "> 90 days"],
        groupCount: (count: number) => `${count} ${count === 1 ? "customer" : "customers"}`,
        limitTotal: "Total over limit",
        ratio: "AR against 12 months of revenue",
        month: "October 2026",
        ratios: [
            ["> 60 days", "AR 61–90 days"],
            ["> 90 days", "AR 91–120 days"],
        ],
        arAsOf: ["AR as of", "20 Oct 2026"],
        search: "Search customer or invoice number",
        listNote: "AR in all currencies (IDR) against the credit limit + tolerance. Largest excess first.",
        all: "All",
        columns: ["AR Amount", "Current Credit Limit", "Allowed Over Credit", "Over Limit Need To Be Settled", "Over Limit Tenor (days)"],
        showing: "Showing 1–8 of 8 over-limit customers",
    },
} satisfies Record<Locale, unknown>

const fixed = (value: number, digits: number, lang: Locale) =>
    value.toLocaleString(intlLocale[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits })
/** Billions of rupiah: "Rp27,10 M" (miliar) in Indonesian, "IDR 27.10 B" in English */
const billions = (value: number, lang: Locale) => (lang === "id" ? `Rp${fixed(value, 2, lang)} M` : `IDR ${fixed(value, 2, lang)} B`)
/** Millions of rupiah written out in full, as the tables do */
const rupiah = (value: number, lang: Locale) => Math.round(value * 1_000_000).toLocaleString(intlLocale[lang])

const pill = `inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-2xs font-semibold ring-1 ring-[#e0e0e0] ${ink}`
const tiny = "text-[length:calc(var(--u)*10)]"

function Dot({ color }: { color: string }) {
    return <span className="size-2 shrink-0 rounded-xs" style={{ background: color }} />
}

function Toolbar({ lang }: { lang: Locale }) {
    const t = text[lang]
    return (
        <div className="flex items-center gap-2">
            <span className={pill}>
                <span className="size-2 rounded-full bg-[#50cd89] shadow-[0_0_0_calc(var(--u)*3)_rgb(80_205_137/0.2)]" /> {t.snapshot}
            </span>
            <span className={`${pill} ml-auto`}>
                <Coins className="size-3 text-[#054bb5]" /> {t.currencies} <ChevronDown className={`size-3 ${muted}`} />
            </span>
            <span className={pill}>
                <MapPin className="size-3 text-[#054bb5]" /> {t.stations} <ChevronDown className={`size-3 ${muted}`} />
            </span>
            <span className={pill}>
                <FileSpreadsheet className="size-3 text-[#054bb5]" /> Export
            </span>
        </div>
    )
}

function FilterCard({ icon: Icon, tone, title, children, value, foot }: {
    icon: LucideIcon
    tone: string
    title: string
    children?: React.ReactNode
    value: string
    foot: string
}) {
    return (
        <div className={`${card} px-3 py-3`}>
            <div className="flex items-center gap-2">
                <span className={`grid size-6 shrink-0 place-items-center rounded-md ${tone}`}>
                    <Icon className="size-3.5" />
                </span>
                <span className={`text-2xs leading-tight font-semibold ${soft}`}>
                    {title}
                    {children}
                </span>
            </div>
            <p className={`mt-2 text-base leading-tight font-bold ${ink}`}>{value}</p>
            <p className={`mt-1 ${tiny} ${soft}`}>{foot}</p>
        </div>
    )
}

export function ArOverview({ lang }: { lang: Locale }) {
    const t = text[lang]
    const share = (value: number) => `${fixed((value / total) * 100, 1, lang)}%`
    const older = total - ages[0].amount

    return (
        <PortalShell section="Monitoring" path="monitoring/ar-aging" crumb="AR Aging">
            <Toolbar lang={lang} />

            <div className="mt-3 grid grid-cols-[3fr_2fr] gap-3">
                <div className="flex min-w-0 flex-col gap-3">
                    <div className={`${card} flex-1 px-5 py-4`} style={{ backgroundImage: "radial-gradient(70% 130% at 100% 0%, rgb(5 75 181 / 0.1), transparent 70%)" }}>
                        <div className="flex items-end justify-between">
                            <div>
                                <p className={`flex items-center gap-2 text-xs font-semibold ${soft}`}>
                                    <span className="grid size-6 place-items-center rounded-md bg-[#e3eeff] text-[#054bb5]">
                                        <Wallet className="size-3.5" />
                                    </span>
                                    {t.total}
                                    <span className={`rounded-full bg-[#e3eeff] px-2 py-0.5 ${tiny} font-bold text-[#054bb5]`}>IDR</span>
                                </p>
                                <p className={`mt-2 text-[length:calc(var(--u)*34)] leading-none font-bold ${ink}`}>{billions(total, lang)}</p>
                            </div>
                            <dl className="flex text-right">
                                {[
                                    [t.customer, customerTotal],
                                    [t.invoice, invoiceTotal],
                                ].map(([label, value], i) => (
                                    <div key={label} className={i ? "border-l border-[#e0e0e0] pl-5" : "pr-5"}>
                                        <dt className={`${tiny} font-semibold tracking-wide uppercase ${muted}`}>{label}</dt>
                                        <dd className={`text-xl font-bold ${ink}`}>{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="mt-4 flex h-3.5 gap-[calc(var(--u)*2)] overflow-hidden rounded-full">
                            {ages.map((age) => (
                                <span key={age.color} className="min-w-[calc(var(--u)*3)]" style={{ flex: `${age.amount} 1 0`, background: age.color }} />
                            ))}
                        </div>
                        <div className={`mt-3 flex gap-6 text-xs ${soft}`}>
                            <span className="flex items-center gap-1.5">
                                <Dot color={ages[0].color} /> {t.ages[0]} <b className={ink}>{billions(ages[0].amount, lang)}</b>
                                <span className={muted}>{share(ages[0].amount)}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span
                                    className="h-2 w-5 rounded-xs"
                                    style={{ background: `linear-gradient(90deg, ${ages.slice(1).map((age) => age.color).join(", ")})` }}
                                />
                                {t.older} <b className={ink}>{billions(older, lang)}</b>
                                <span className={muted}>{share(older)}</span>
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5">
                        {overdue.map((item, i) => (
                            <FilterCard
                                key={item.color}
                                icon={CircleAlert}
                                tone="bg-[#ffe1e1] text-[#d70000]"
                                title="Overdue"
                                value={billions(item.amount, lang)}
                                foot={`${item.customers} ${t.count}`}
                            >
                                <span className={`mt-0.5 flex items-center gap-1 ${tiny} whitespace-nowrap ${muted}`}>
                                    <Dot color={item.color} /> {t.overdue[i]}
                                </span>
                            </FilterCard>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                        <FilterCard
                            icon={CalendarClock}
                            tone="bg-[#fef8e6] text-[#b88806]"
                            title={t.dueSoon[0]}
                            value={billions(3.27, lang)}
                            foot={t.dueSoon[1]}
                        />
                        <FilterCard
                            icon={HandCoins}
                            tone="bg-[#f5f5f5] text-[#616161]"
                            title={t.noCredit[0]}
                            value={billions(0.92, lang)}
                            foot={t.noCredit[1]}
                        />
                    </div>
                </div>

                <div className={`${card} flex flex-col px-4 py-4`}>
                    <div className="flex items-start justify-between">
                        <div>
                            <p className={`text-sm font-bold ${ink}`}>AR Aging</p>
                            <p className={`${tiny} ${muted}`}>{t.aging[0]}</p>
                        </div>
                        <span className={`rounded-full bg-[#f5f5f5] px-2 py-0.5 ${tiny} font-semibold ${soft}`}>{t.aging[1]}</span>
                    </div>
                    <div className="mt-2 flex flex-1 flex-col justify-evenly">
                        {ages.map((age, i) => (
                            <div key={age.color} className="grid grid-cols-[--spacing(30)_1fr_--spacing(17)_--spacing(9)] items-center gap-2">
                                <span className="flex items-start gap-1.5">
                                    <span className="mt-1 flex">
                                        <Dot color={age.color} />
                                    </span>
                                    <span className="leading-tight">
                                        <span className={`block text-2xs font-semibold whitespace-nowrap ${ink}`}>{t.ages[i]}</span>
                                        <span className={`block ${tiny} ${muted}`}>
                                            {age.invoices} {t.invoiceCount}
                                        </span>
                                    </span>
                                </span>
                                <span className="h-2.5 rounded-full bg-[#f1f3f6]">
                                    <span className="block h-full rounded-full" style={{ width: `${(age.amount / ages[0].amount) * 100}%`, background: age.color }} />
                                </span>
                                <span className={`text-right text-2xs font-semibold whitespace-nowrap tabular-nums ${ink}`}>{billions(age.amount, lang)}</span>
                                <span className={`text-right ${tiny} tabular-nums ${muted}`}>{share(age.amount)}</span>
                            </div>
                        ))}
                    </div>
                    <p className={`mt-2 flex items-start gap-1.5 rounded-lg bg-[#f5f5f5] px-2.5 py-2 ${tiny} leading-snug ${soft}`}>
                        <Info className={`mt-px size-3 shrink-0 ${muted}`} /> {t.note}
                    </p>
                </div>
            </div>

            <div className="mt-3 grid grid-cols-[3fr_2fr] gap-3">
                <div className={`${card} px-5 py-4`}>
                    <div className="flex items-start justify-between">
                        <div>
                            <p className={`text-sm font-bold ${ink}`}>Over Credit Limit</p>
                            <p className={`${tiny} ${muted}`}>{t.limit}</p>
                        </div>
                        <p className={`text-right ${tiny} ${muted}`}>
                            {t.limitTotal}
                            <b className={`block text-sm ${ink}`}>{billions(groups.reduce((sum, group) => sum + group.amount, 0), lang)}</b>
                        </p>
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-2.5">
                        {groups.map((group, i) => (
                            <div key={group.color} className="rounded-lg bg-[#f5f5f5] px-3 py-2.5">
                                <p className={`flex items-center gap-1.5 ${tiny} font-semibold whitespace-nowrap ${soft}`}>
                                    <Dot color={group.color} /> {t.groups[i]}
                                </p>
                                <p className={`mt-1 text-sm font-bold whitespace-nowrap ${ink}`}>{billions(group.amount, lang)}</p>
                                <p className={`${tiny} ${muted}`}>{t.groupCount(group.customers)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`${card} px-4 py-4`}>
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <p className={`text-sm font-bold ${ink}`}>AR Ratio</p>
                            <p className={`${tiny} ${muted}`}>{t.ratio}</p>
                        </div>
                        <span className={`flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-2xs font-semibold whitespace-nowrap ring-1 ring-[#e0e0e0] ${ink}`}>
                            <ChevronLeft className={`size-3 ${muted}`} /> {t.month}
                            <ChevronDown className={`size-2.5 ${muted}`} />
                            <ChevronRight className="size-3 text-[#d5d7dd]" />
                        </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                        {t.ratios.map(([label, range], i) => {
                            const age = ages[i + 2]
                            return (
                                <div key={label} className="rounded-lg bg-[#f5f5f5] px-3 py-2.5">
                                    <p className={`flex items-center gap-1.5 ${tiny} font-semibold ${soft}`}>
                                        <Dot color={age.color} /> {label}
                                    </p>
                                    <p className={`mt-1 text-sm font-bold ${ink}`}>{fixed((age.amount / yearlyRevenue) * 100, 2, lang)}%</p>
                                    <p className={`${tiny} whitespace-nowrap ${muted}`}>{range}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </PortalShell>
    )
}

const listColumns = "grid grid-cols-[--spacing(5)_1.75fr_0.5fr_1.15fr_1.1fr_1.1fr_1.2fr_0.75fr_0.5fr] items-center gap-3 px-5"

export function ArOverLimit({ lang }: { lang: Locale }) {
    const t = text[lang]
    const tabs = [
        [t.customer, customerTotal],
        [t.invoice, invoiceTotal],
        ["Over Limit", overLimit.length],
    ] as const

    return (
        <PortalShell section="Monitoring" path="monitoring/ar-aging" crumb="AR Aging">
            <Toolbar lang={lang} />
            <div className={`${card} mt-3 overflow-hidden`}>
                <div className="flex items-center justify-between px-5 pt-4">
                    <div className="flex gap-1 rounded-xl p-1 ring-1 ring-[#e0e0e0]">
                        {tabs.map(([label, count], i) => (
                            <span
                                key={label}
                                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${i === 2 ? "bg-[#054bb5] text-white" : soft}`}
                            >
                                {label} <span className={`${tiny} font-semibold ${i === 2 ? "text-white/75" : muted}`}>{count}</span>
                            </span>
                        ))}
                    </div>
                    <span className={`flex w-60 items-center gap-2 rounded-full px-3 py-1.5 text-2xs ring-1 ring-[#e0e0e0] ${muted}`}>
                        <Search className="size-3" /> {t.search}
                    </span>
                </div>

                <div className="flex items-center gap-2 px-5 pt-3">
                    <span className={`rounded-full bg-[#e3eeff] px-3 py-1 text-2xs font-semibold text-[#054bb5]`}>
                        {t.all} {overLimit.length}
                    </span>
                    {groups.map((group, i) => (
                        <span key={group.color} className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-2xs font-semibold ring-1 ring-[#e0e0e0] ${soft}`}>
                            <Dot color={group.color} /> {t.groups[i]} <span className={muted}>{group.customers}</span>
                        </span>
                    ))}
                </div>
                <p className={`px-5 pt-2.5 pb-3 text-2xs ${muted}`}>{t.listNote}</p>

                <div className={`${listColumns} items-end border-y border-[#e0e0e0] bg-[#fafafa] py-2 ${tiny} leading-tight font-semibold tracking-wide uppercase ${soft}`}>
                    <span>#</span>
                    <span>Customer</span>
                    <span className="text-right">Tenor</span>
                    {t.columns.map((column) => (
                        <span key={column} className="text-right">
                            {column}
                        </span>
                    ))}
                    <span>Sales</span>
                </div>
                {overLimit.map((row, i) => (
                    <div key={row.name} className={`${listColumns} border-b border-[#eeeeee] py-2.5 text-2xs tabular-nums ${soft}`}>
                        <span className={muted}>{i + 1}</span>
                        <span className={`text-xs font-semibold ${ink}`}>{row.name}</span>
                        <span className="text-right">{row.tenor}</span>
                        <span className={`text-right font-semibold ${ink}`}>{rupiah(row.allowed + row.excess, lang)}</span>
                        <span className="text-right">{rupiah(row.limit, lang)}</span>
                        <span className="text-right">{rupiah(row.allowed, lang)}</span>
                        <span className="text-right text-xs font-bold text-[#b70000]">{rupiah(row.excess, lang)}</span>
                        <span className={`flex items-center justify-end gap-1.5 font-semibold ${ink}`}>
                            <Dot color={groups[row.group].color} /> {row.days}
                        </span>
                        <span>{row.sales}</span>
                    </div>
                ))}
                <p className={`px-5 py-3 text-2xs ${muted}`}>{t.showing}</p>
            </div>
        </PortalShell>
    )
}
