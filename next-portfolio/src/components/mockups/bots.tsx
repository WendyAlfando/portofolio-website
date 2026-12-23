import { Fragment } from "react"
import { MailWindow, SpreadsheetWindow, TerminalWindow } from "./frames"

// Rebuilt from the messages, sheets and emails the bots produce. Names, stations, user IDs, paths and
// addresses are dummy data; the e-Bupot run uses the totals of the real local test (2,360 files, 4 m 37 s).

type Segment = string | [text: string, className: string]

const dim = "text-slate-500"
const ok = "text-emerald-400"
const head = "text-sky-300"
const warn = "text-amber-300"
const bad = "text-rose-400"

function Lines({ lines }: { lines: Segment[][] }) {
    return lines.map((line, i) => (
        <div key={i}>
            {line.length === 0
                ? " "
                : line.map((segment, j) =>
                      typeof segment === "string" ? (
                          <Fragment key={j}>{segment}</Fragment>
                      ) : (
                          <span key={j} className={segment[1]}>
                              {segment[0]}
                          </span>
                      ),
                  )}
        </div>
    ))
}

const rule = "------------------------------------------------------"

export function EbupotRun() {
    const t = (time: string): Segment => [`[${time}] `, dim]
    const batch = (time: string, done: string, i: number, n: number, ms: number): Segment[][] => [
        [t(time), [`> Batch ${i}/95 - ${n} file`, head]],
        [t(done), "  ", ["[OK]", ok], ` batch ${i}: baru=${n} sudah-ada=0 salinan=0 gagal=0 (${ms} ms, ditandai ${n})`],
    ]
    return (
        <TerminalWindow title="upload.bat">
            <Lines
                lines={[
                    [["==================================================", dim]],
                    [["  Upload Bukti Potong 2025", head]],
                    [["==================================================", dim]],
                    ["  Folder PDF : D:\\Pajak\\Bukti Potong\\2025-09"],
                    ["  Tujuan     : http://localhost:8000"],
                    [],
                    [t("02:14:05.118"), [rule, dim]],
                    [t("02:14:05.118"), [" Upload Bukti Potong 2025 -> API RPA", head]],
                    [t("02:14:05.119"), "   folder      : D:\\Pajak\\Bukti Potong\\2025-09"],
                    [t("02:14:05.119"), "   endpoint    : http://localhost:8000/api/upload"],
                    [t("02:14:05.119"), "   rpa-key     : demo***(32 karakter)"],
                    [t("02:14:05.119"), "   kunci lacak : hash isi file (SHA-256)"],
                    [t("02:14:05.119"), "   batch       : 25 file/request"],
                    [t("02:14:05.119"), "   retry       : 3x per batch | quarantine setelah 3x gagal"],
                    [t("02:14:05.120"), [rule, dim]],
                    [t("02:14:06.402"), "Folder: 2360 PDF | 0 sudah diproses | 0 quarantine | 2360 akan dikirim"],
                    [t("02:14:06.403"), "Rencana: 2360 file (318.42 MB) -> 95 batch @ maks 25"],
                    ...batch("02:14:06.404", "02:14:09.251", 1, 25, 2847),
                    ...batch("02:14:09.252", "02:14:12.006", 2, 25, 2754),
                    [["               ⋮", dim]],
                    ...batch("02:18:39.877", "02:18:41.120", 95, 10, 1243),
                    [t("02:18:42.115"), [rule, dim]],
                    [t("02:18:42.115"), "Batch selesai : 95/95"],
                    [t("02:18:42.115"), "Tersimpan baru: ", ["2360", ok]],
                    [t("02:18:42.115"), "Sudah ada     : 0"],
                    [t("02:18:42.115"), "Salinan (n)   : 0"],
                    [t("02:18:42.115"), "Gagal         : ", ["0", ok]],
                    [t("02:18:42.115"), "Durasi        : 277.0 detik"],
                    [t("02:18:42.115"), [rule, dim]],
                ]}
            />
        </TerminalWindow>
    )
}

export function ReminderConsole() {
    return (
        <TerminalWindow title="Reminder Login">
            <Lines
                lines={[
                    [["📊 RINGKASAN LOGIN PORTAL", head]],
                    ["SUDAH login : 41 dari 72 user (56.9%)"],
                    ["BELUM login : 31 user"],
                    ["Target 60%  : 44 user  ->  ", ["❌ BELUM TERCAPAI (kurang 3 user)", bad]],
                    ["Per station : CAB-A 18/30, CAB-B 14/24, CAB-C 9/18"],
                    [],
                    ["Pilih opsi pengiriman:"],
                    ["1. Kirim Murni ke Semua User di atas (Production)"],
                    ["2. Kirim TEST ke rpa.test@example.com"],
                    ["3. Kirim ke Alamat Email Custom (Ketik Manual)"],
                    ["4. Batal"],
                    ["Pilih opsi (1/2/3/4): ", ["2", warn]],
                    [["🛠️ MODE TESTING: Email hanya akan dikirim ke rpa.test@example.com", warn]],
                    [],
                    [["==================================================", dim]],
                    [["📋 PREVIEW PENGIRIMAN EMAIL", head]],
                    [["==================================================", dim]],
                    ["To      : rpa.test@example.com"],
                    ["CC      : (Tidak Ada)"],
                    ["Subject : Reminder Oktober 2026: Login ke Aplikasi Portal"],
                    ["Lampiran: tutorial_image.png, logo.png"],
                    ['Ketik "KIRIM" lalu Enter untuk memproses pengiriman secara final, atau tombol apa saja untuk BATAL: ', ["KIRIM", warn]],
                    [["✅ Proses Transmisi Selesai! Message ID: <demo-4f2a@example.com>", ok]],
                    [["🟢 SUKSES DIKIRIM KE:", ok]],
                    ["   ✔️ rpa.test@example.com"],
                ]}
            />
        </TerminalWindow>
    )
}

// Dummy staff, all with "Belum" (not logged in yet) — the email only lists people who still have to log in
const pending: [station: string, id: string, name: string][] = [
    ["CAB-A", "DEMO014", "Andi Saputra"],
    ["CAB-A", "DEMO027", "Budi Hartono"],
    ["CAB-B", "DEMO031", "Citra Lestari"],
    ["CAB-B", "DEMO046", "Dewi Anggraini"],
    ["CAB-C", "DEMO052", "Eko Prasetyo"],
]

export function ReminderEmail() {
    return (
        <MailWindow
            subject="Reminder Oktober 2026: Login ke Aplikasi Portal"
            from="Tim RPA <rpa@example.com>"
            to="Kepada: andi.saputra@example.com dan 30 lainnya · CC: 2"
        >
            <div className="max-w-[--spacing(170)] space-y-3 font-[family-name:Arial,sans-serif] text-[length:calc(var(--u)*13)] leading-relaxed text-slate-800">
                <p>
                    Yth. Bapak/Ibu,
                    <br />
                    <b>Pemilik ID Portal</b>
                </p>
                <p>
                    Kindly remind, sampai hari ini di bulan <b>Oktober</b> Bapak/Ibu belum login ke Aplikasi <b>Portal</b>. Berikut adalah list
                    user yang belum login hingga hari ini :
                </p>
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="bg-[#004a8f] text-white">
                            {["No", "Station", "User ID", "Fullname", "Status"].map((heading) => (
                                <th key={heading} className="border border-[#dddddd] px-2 py-1 font-semibold">
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {pending.map(([station, id, name], i) => (
                            <tr key={id} className={i % 2 ? "bg-white" : "bg-[#f9fbfd]"}>
                                <td className="border border-[#dddddd] px-2 py-1">{i + 1}</td>
                                <td className="border border-[#dddddd] px-2 py-1">{station}</td>
                                <td className="border border-[#dddddd] px-2 py-1">{id}</td>
                                <td className="border border-[#dddddd] px-2 py-1">{name}</td>
                                <td className="border border-[#dddddd] px-2 py-1 font-bold text-[#d9534f]">Belum</td>
                            </tr>
                        ))}
                        <tr>
                            <td colSpan={5} className="border border-[#dddddd] px-2 py-1 text-center text-slate-400">
                                … 26 user lainnya
                            </td>
                        </tr>
                    </tbody>
                </table>
                <p>Dalam rangka meningkatkan Station Performance, mohon login ke aplikasi minimal 1 kali setiap hari kerja.</p>
                <div className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
                    <span className="grid h-12 w-20 place-items-center rounded-md bg-slate-200 text-2xs text-slate-500">tutorial</span>
                    <span className="text-xs text-slate-600">Panduan login, tautan unduh Android dan iPhone, serta versi web.</span>
                </div>
                <p>
                    Warm Regards,
                    <br />
                    <b>Tim RPA</b>
                </p>
            </div>
        </MailWindow>
    )
}

// The monthly usage sheet the second bot writes with ExcelJS: a coloured status column and a summary panel
const sheetRows: [station: string, id: string, name: string, done: boolean][] = [
    ["CAB-A", "DEMO003", "Agus Setiawan", true],
    ["CAB-A", "DEMO014", "Andi Saputra", false],
    ["CAB-A", "DEMO019", "Bayu Nugroho", true],
    ["CAB-A", "DEMO027", "Budi Hartono", false],
    ["CAB-B", "DEMO031", "Citra Lestari", false],
    ["CAB-B", "DEMO038", "Dian Permata", true],
    ["CAB-B", "DEMO046", "Dewi Anggraini", false],
    ["CAB-C", "DEMO050", "Eka Putri", true],
    ["CAB-C", "DEMO052", "Eko Prasetyo", false],
    ["CAB-C", "DEMO058", "Fajar Ramadhan", true],
]

const sheetColumns = "grid-cols-[--spacing(7)_--spacing(9)_--spacing(19)_--spacing(22)_--spacing(46)_--spacing(19)_--spacing(5)_repeat(5,--spacing(21))]"
const cell = "h-6 truncate px-1.5 leading-6"
const rowNumber = "h-6 bg-[#f3f3f3] text-center leading-6 text-slate-500 border-r border-slate-300"
const tableCell = `${cell} border-r border-b border-slate-400`

function SheetRow({ n, children }: { n: number; children: React.ReactNode }) {
    return (
        <div className={`grid ${sheetColumns} border-b border-slate-100 text-xs`}>
            <span className={rowNumber}>{n}</span>
            {children}
        </div>
    )
}

export function AdoptionWorkbook() {
    const summary: (React.ReactNode | null)[] = [
        <span key="usage" className={`${cell} col-span-5 font-bold text-[#c00000]`}>
            USAGE
        </span>,
        <span key="done" className={`${cell} col-span-5 bg-[#c00000] font-semibold text-white`}>
            52 dari 82 user sudah akses menu (63,4%)
        </span>,
        <span key="target" className={`${cell} col-span-5 bg-[#c00000] font-semibold text-white`}>
            Target 60% = 50 user
        </span>,
        <span key="short" className={`${cell} col-span-5 bg-[#c00000] font-semibold text-white`}>
            Target 60% di Oktober 2026 sudah tercapai!
        </span>,
        null,
        <span key="notes" className={`${cell} col-span-2 bg-[#ffff00] font-semibold`}>
            Notes
        </span>,
        <span key="rule" className={`${cell} col-span-5 bg-[#ffff00]`}>
            Per user cukup login 1 kali per bulan
        </span>,
    ]
    // Summary cells start at row 2; rows without one get an empty G:K span
    const right = (row: number) => {
        const item = summary[row - 2]
        if (!item) return <span className="col-span-5" />
        return row === 7 ? (
            <>
                {item}
                <span className="col-span-3" />
            </>
        ) : (
            item
        )
    }

    return (
        <SpreadsheetWindow
            file="Menu Usage Detail Oktober 2026.xlsx"
            sheet="Reminder"
            cell="G3"
            formula="52 dari 82 user sudah akses menu (63,4%)"
        >
            <div className="bg-white">
                <div className={`grid ${sheetColumns} border-b border-slate-300 bg-[#f3f3f3] text-center text-2xs text-slate-500`}>
                    <span className="border-r border-slate-300" />
                    {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"].map((column) => (
                        <span key={column} className={`py-0.5 ${column === "G" ? "bg-[#d3f0e0] font-semibold text-[#107c41]" : ""}`}>
                            {column}
                        </span>
                    ))}
                </div>
                <SheetRow n={1}>
                    <span className={`${cell} col-span-5 text-sm font-bold text-slate-900`}>Menu Usage Detail Oktober 2026</span>
                    <span />
                    <span className="col-span-5" />
                </SheetRow>
                <SheetRow n={2}>
                    <span className={`${cell} col-span-5 text-[#808080] italic`}>Last Updated: 20-10-2026 08:00:12</span>
                    <span />
                    {right(2)}
                </SheetRow>
                <SheetRow n={3}>
                    <span className="col-span-5" />
                    <span />
                    {right(3)}
                </SheetRow>
                <SheetRow n={4}>
                    {["No", "Station", "User ID", "Fullname", "Status"].map((heading, i) => (
                        <span key={heading} className={`${tableCell} flex items-center justify-between border-t bg-[#bfbfbf] font-bold ${i === 0 ? "border-l" : ""}`}>
                            {heading}
                            <span className="text-[length:calc(var(--u)*8)] text-slate-600">▼</span>
                        </span>
                    ))}
                    <span />
                    {right(4)}
                </SheetRow>
                {sheetRows.map(([station, id, name, done], i) => (
                    <SheetRow key={id} n={i + 5}>
                        <span className={`${tableCell} border-l text-right`}>{i + 1}</span>
                        <span className={tableCell}>{station}</span>
                        <span className={tableCell}>{id}</span>
                        <span className={tableCell}>{name}</span>
                        <span className={`${tableCell} ${done ? "bg-[#c6efce]" : "bg-[#ffc7ce]"}`}>{done ? "Sudah" : "Belum"}</span>
                        <span />
                        {right(i + 5)}
                    </SheetRow>
                ))}
                <SheetRow n={15}>
                    <span className="col-span-11" />
                </SheetRow>
            </div>
        </SpreadsheetWindow>
    )
}
