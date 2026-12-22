import { Bell, CalendarDays, ChevronDown, ChevronsLeft, Grip, LayoutGrid, Search, Users } from "lucide-react"
import { BrowserWindow } from "./frames"
import { card, ink, muted, PortalShell, soft } from "./platform"

// The portal layout I built (navy variant, apps drawer closed, people search open) and the vessel schedule
// card on the Ocean Export dashboard. Logo mark, people, lots, vessels and liners are made up.

const people = [
    { initials: "DP", before: "", match: "Dia", after: "n Permata", department: "Finance", extension: "214" },
    { initials: "DA", before: "", match: "Dia", after: "na Ayu", department: "Operations", extension: "187" },
]

export function SemestaLayout() {
    return (
        <BrowserWindow address="portal.demo/hris">
            <div className="flex h-16 items-center gap-3 border-b border-[#e0e0e0] bg-white px-4">
                <span className="grid size-9 place-items-center rounded-full bg-[#f5f5f5] text-[#002d71]">
                    <Grip className="size-5" />
                </span>
                <span className="grid size-7 place-items-center rounded-lg bg-[#002d71] text-xs font-bold text-white">P</span>
                <span className={`text-sm font-bold ${ink}`}>Portal Internal</span>
                <span className="h-6 w-px bg-[#e0e0e0]" />
                <span className="text-xs font-semibold tracking-wide text-[#757575] uppercase">HRIS</span>
                <span className="mx-auto flex h-10 w-90 items-center gap-2 rounded-md border border-[#005ae2] bg-white px-3 text-sm text-[#181c32]">
                    <Search className="size-4 text-[#757575]" /> dia
                    <span className="ml-auto rounded border border-[#e0e0e0] px-1.5 text-2xs text-[#757575]">Ctrl K</span>
                </span>
                <span className="relative text-[#757575]">
                    <Bell className="size-5" />
                    <span className="absolute -top-1.5 -right-1.5 grid size-4 place-items-center rounded-full bg-[#f14c41] text-[length:calc(var(--u)*9)] font-bold text-white">
                        3
                    </span>
                </span>
                <span className="grid size-8 place-items-center rounded-full bg-[#e0ebfc] text-2xs font-bold text-[#005ae2]">DU</span>
            </div>

            <div className="flex bg-[#f5f5f5]">
                <aside className="w-54 shrink-0 bg-[#002d71] px-3 py-4 text-white">
                    <div className="flex items-center gap-2.5 px-1">
                        <span className="grid size-10 place-items-center rounded-[calc(var(--u)*10)] bg-white text-[#002d71]">
                            <Users className="size-5" />
                        </span>
                        <span className="flex-1 leading-tight">
                            <span className="block text-sm font-bold">HRIS</span>
                            <span className="block text-2xs text-white/60">12 menu</span>
                        </span>
                        <ChevronsLeft className="size-4 text-white/60" />
                    </div>
                    <div className="mt-3 border-t border-white/15 pt-3 text-sm">
                        {["Beranda", "Kehadiran", "Cuti", "Lembur", "Izin"].map((menu, i) => (
                            <span
                                key={menu}
                                className={`flex h-9 items-center rounded-lg px-3 ${i === 0 ? "bg-white font-semibold text-[#002d71]" : "text-white/85"}`}
                            >
                                {menu}
                            </span>
                        ))}
                        <span className="mt-3 flex items-center justify-between px-3 text-2xs font-semibold tracking-wide text-white/50 uppercase">
                            Laporan <ChevronDown className="size-3" />
                        </span>
                        <span className="mt-1 ml-3 flex h-9 items-center border-l border-white/20 px-3 text-white/85">Rekap bulanan</span>
                    </div>
                </aside>

                <main className="relative flex-1 px-6 py-5">
                    <p className={`text-lg font-bold ${ink}`}>Selamat pagi, Demo.</p>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                        {(
                            [
                                [CalendarDays, "Sisa cuti", "8 hari", "bg-[#e0ebfc] text-[#005ae2]"],
                                [LayoutGrid, "Hadir bulan ini", "17 / 18", "bg-[#e5f2e4] text-[#20741b]"],
                                [Users, "Lembur", "6 jam", "bg-[#fbf1d7] text-[#b88806]"],
                            ] as const
                        ).map(([Icon, label, value, tone]) => (
                            <div key={label} className="rounded-xl border border-[#e0e0e0] bg-white p-3.5">
                                <span className={`grid size-9 place-items-center rounded-[calc(var(--u)*10)] ${tone}`}>
                                    <Icon className="size-4.5" />
                                </span>
                                <p className={`mt-2 text-2xs ${soft}`}>{label}</p>
                                <p className={`text-lg font-bold ${ink}`}>{value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-3 rounded-xl border border-[#e0e0e0] bg-white">
                        <p className={`border-b border-[#eeeeee] px-4 py-2.5 text-sm font-bold ${ink}`}>Pengumuman</p>
                        {["Jadwal libur akhir tahun", "Pembaruan formulir lembur", "Foto bersama kantor"].map((item, i) => (
                            <p key={item} className={`flex justify-between px-4 py-2.5 text-xs ${soft} ${i ? "border-t border-[#f5f5f5]" : ""}`}>
                                {item} <span className={muted}>{7 + i} Des 2026</span>
                            </p>
                        ))}
                    </div>

                    {/* The search dropdown hangs from the navbar, over the page */}
                    <div className="absolute top-2 left-[22%] w-105 overflow-hidden rounded-xl border border-[#e0e0e0] bg-white shadow-2xl">
                        <p className={`px-4 pt-3 pb-1 text-2xs font-semibold ${muted}`}>Orang</p>
                        {people.map((person) => (
                            <div key={person.initials} className="flex items-center gap-3 px-4 py-2 text-sm">
                                <span className="grid size-7 place-items-center rounded-md bg-[#efe7fa] text-2xs font-bold text-[#7833d8]">
                                    {person.initials}
                                </span>
                                <span>
                                    <span className={`block leading-tight ${ink}`}>
                                        {person.before}
                                        <mark className="rounded-xs bg-[#fef8e6] font-semibold text-inherit">{person.match}</mark>
                                        {person.after}
                                    </span>
                                    <span className={`block text-2xs ${muted}`}>{person.department}</span>
                                </span>
                                <span className="ml-auto rounded-full bg-[#f5f5f5] px-2 py-0.5 text-2xs text-[#757575]">Ext. {person.extension}</span>
                            </div>
                        ))}
                        <p className={`border-t border-[#f5f5f5] px-4 pt-2.5 pb-1 text-2xs font-semibold ${muted}`}>HRIS</p>
                        <p className={`px-4 py-1.5 text-sm ${ink}`}>
                            Cuti <span className={`block text-2xs ${muted}`}>HRIS › Permintaan</span>
                        </p>
                        <p className={`border-t border-[#f5f5f5] px-4 pt-2.5 pb-1 text-2xs font-semibold ${muted}`}>Tindakan</p>
                        <p className={`px-4 pt-1 pb-2.5 text-sm ${ink}`}>Buat permintaan cuti</p>
                        <p className="border-t border-[#e0e0e0] bg-[#fafafa] px-4 py-2 text-xs font-semibold text-[#002d71]">Semua Aplikasi →</p>
                    </div>
                </main>
            </div>
        </BrowserWindow>
    )
}

const changes: { pic: string; lot: string; route: string; liner: string; detail: string; tag: string; tone: string; eta: string }[] = [
    {
        pic: "RN",
        lot: "LOT-DEMO-2210",
        route: "Jakarta → Singapura",
        liner: "Liner A · MBL-DEMO-5512",
        detail: "ETA 9 Des → 12 Des · Kapal MV Demo Star → MV Contoh Raya · Transit Port Klang 7 Des → 8 Des",
        tag: "ETA +3 hari",
        tone: "bg-[#faebeb] text-[#b42318]",
        eta: "ETA liner 12 Des",
    },
    {
        pic: "BS",
        lot: "LOT-DEMO-2217",
        route: "Surabaya → Kaohsiung",
        liner: "Liner B · MBL-DEMO-5530",
        detail: "ETA 15 Des → 14 Des · Kapal MV Sampel Jaya",
        tag: "ETA -1 hari",
        tone: "bg-[#fef3da] text-[#8a5a00]",
        eta: "ETA liner 14 Des",
    },
    {
        pic: "SA",
        lot: "LOT-DEMO-2224",
        route: "Jakarta → Busan",
        liner: "Liner C · MBL-DEMO-5541",
        detail: "Kapal MV Contoh Raya → MV Demo Laut",
        tag: "Jadwal beda",
        tone: "bg-[#fef3da] text-[#8a5a00]",
        eta: "ETA liner 18 Des",
    },
]

export function VesselChanges() {
    return (
        <PortalShell path="rpa/ocean-export" crumb="Ocean Export / Dashboard">
            <div className="rounded-xl bg-linear-to-r from-[#021430] via-[#002d71] to-[#0b5cb8] px-5 py-3.5 text-white">
                <p className="text-2xs tracking-widest text-sky-200/80 uppercase">Dashboard Departemen</p>
                <p className="text-lg font-bold">Ocean Export</p>
            </div>

            <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-4">
                <div className={card}>
                    <p className={`px-5 pt-3.5 pb-2 text-sm font-bold ${ink}`}>Perubahan jadwal dari liner</p>
                    {changes.map((change) => (
                        <div key={change.lot} className="flex gap-3 border-t border-[#eff2f5] px-5 py-3">
                            <span className="grid size-8.5 shrink-0 place-items-center rounded-full bg-[#e1ecf9] text-2xs font-bold text-[#2a78d6]">
                                {change.pic}
                            </span>
                            <div className="min-w-0 flex-1 text-xs">
                                <p className="flex flex-wrap gap-x-2">
                                    <b className={ink}>{change.lot}</b>
                                    <span className="font-semibold text-[#2a78d6]">{change.route}</span>
                                    <span className={muted}>{change.liner}</span>
                                </p>
                                <p className={`mt-0.5 text-2xs leading-snug ${soft}`}>{change.detail}</p>
                            </div>
                            <div className="shrink-0 text-right">
                                <span className={`rounded-full px-2 py-0.5 text-2xs font-semibold ${change.tone}`}>{change.tag}</span>
                                <p className={`mt-1 text-2xs ${muted}`}>{change.eta}</p>
                            </div>
                        </div>
                    ))}
                    <div className="space-y-1 border-t border-[#e4e6ef] bg-[#f9fafc] px-5 py-2.5 text-2xs">
                        {["Robot: tiap 30 menit di jam kerja, terakhir 14.10", "Email: terkirim 11.42, 4 lot", "Liner A: 18 lot terbaca 13.10"].map((line) => (
                            <p key={line} className={`flex items-center gap-1.5 ${soft}`}>
                                <span className="size-1.5 rounded-full bg-[#067a06]" /> {line}
                            </p>
                        ))}
                    </div>
                </div>

                <div className={`${card} overflow-hidden`}>
                    <p className={`px-4 pt-3.5 pb-2 text-sm font-bold ${ink}`}>Jadwal 7 hari ke depan</p>
                    <div className="mx-4 flex gap-1 rounded-lg bg-[#f5f8fa] p-1 text-2xs font-semibold">
                        {["Berangkat", "Tiba", "Transshipment"].map((tab, i) => (
                            <span key={tab} className={`flex-1 rounded-md py-1 text-center ${i === 2 ? "bg-white text-[#0b5cb8] shadow-sm" : soft}`}>
                                {tab}
                            </span>
                        ))}
                    </div>
                    <div className="mt-3 grid grid-cols-7 gap-1 px-4 text-center text-2xs">
                        {(
                            [
                                ["Sel", 8, 1],
                                ["Rab", 9, 3],
                                ["Kam", 10, 0],
                                ["Jum", 11, 2],
                                ["Sab", 12, 1],
                                ["Min", 13, 0],
                                ["Sen", 14, 2],
                            ] as const
                        ).map(([day, date, count]) => (
                            <span key={date} className={`rounded-md py-1.5 ring-1 ring-[#e4e6ef] ${date === 9 ? "bg-[#e1ecf9]" : ""}`}>
                                <span className={muted}>{day}</span>
                                <b className={`block text-xs ${ink}`}>{date}</b>
                                <span className={count ? "font-semibold text-[#2a78d6]" : muted}>{count || "–"}</span>
                            </span>
                        ))}
                    </div>
                    <div className="mt-3 text-xs">
                        {(
                            [
                                ["LOT-DEMO-2210", "Besok tiba di Port Klang", "bg-[#fef3da] text-[#8a5a00]", "Lanjut MV Contoh Raya · ETD 10 Des"],
                                ["LOT-DEMO-2219", "Tiba di Singapura 3 hari lagi", "bg-[#e1ecf9] text-[#2a78d6]", "Lanjut MV Demo Laut · ETD 13 Des"],
                                ["LOT-DEMO-2203", "Seharusnya sudah tiba di Kaohsiung", "bg-[#faebeb] text-[#b42318]", "Dicek ulang di putaran berikutnya"],
                            ] as const
                        ).map(([lot, tag, tone, note]) => (
                            <div key={lot} className="border-t border-[#eff2f5] px-4 py-2.5">
                                <p className="flex items-center justify-between gap-2">
                                    <b className={ink}>{lot}</b>
                                    <span className={`rounded-full px-2 py-0.5 text-[length:calc(var(--u)*10)] font-semibold ${tone}`}>{tag}</span>
                                </p>
                                <p className={`mt-0.5 text-2xs ${muted}`}>{note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </PortalShell>
    )
}
