/*
 * Window chrome for the rebuilt screens. These render inside .mock-canvas, so every Tailwind size here
 * scales with the frame's width (see globals.css). They are pictures: no links or buttons inside.
 */

function TrafficLights() {
    return (
        <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
    )
}

/** A desktop browser window; `address` is a made-up host, never the real one. */
export function BrowserWindow({ address, children }: { address: string; children: React.ReactNode }) {
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-slate-900/15 ring-slate-900/10">
            <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
                <TrafficLights />
                <div className="mx-auto flex w-1/2 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    {address}
                </div>
                <div className="w-13" />
            </div>
            {children}
        </div>
    )
}

/** A Windows Terminal window running one of the .bat launchers. */
export function TerminalWindow({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="overflow-hidden rounded-xl bg-[#0c0c0c] shadow-2xl ring-1 shadow-slate-900/25 ring-white/10">
            <div className="flex items-center border-b border-white/10 bg-[#1f1f1f]">
                <div className="flex items-center gap-2 border-r border-white/10 bg-[#0c0c0c] px-4 py-2 text-xs text-slate-200">
                    <span className="grid size-3.5 place-items-center rounded-xs bg-slate-600 font-mono text-[length:calc(var(--u)*8)] leading-none">
                        &gt;_
                    </span>
                    {title}
                    <span className="ml-3 text-slate-500">✕</span>
                </div>
                <span className="px-3 text-sm text-slate-500">+</span>
                <div className="ml-auto flex text-xs text-slate-400">
                    <span className="px-4 py-2">—</span>
                    <span className="px-4 py-2">▢</span>
                    <span className="px-4 py-2">✕</span>
                </div>
            </div>
            <div className="px-5 py-4 font-mono text-xs leading-[1.65] whitespace-pre text-[#cccccc]">{children}</div>
        </div>
    )
}

/** An Excel window: title bar, a slim ribbon, the formula bar and the sheet grid around `children`. */
export function SpreadsheetWindow({
    file,
    sheet,
    cell,
    formula,
    children,
}: {
    file: string
    sheet: string
    cell: string
    formula: string
    children: React.ReactNode
}) {
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-slate-900/15 ring-slate-900/10">
            <div className="flex items-center gap-3 bg-[#107c41] px-4 py-2 text-xs text-white">
                <span className="grid size-4.5 place-items-center rounded-xs bg-white font-bold text-[#107c41]">X</span>
                <span className="mx-auto">{file} · Excel</span>
                <span className="opacity-80">—&nbsp;&nbsp;▢&nbsp;&nbsp;✕</span>
            </div>
            <div className="flex gap-5 border-b border-slate-200 bg-[#f3f3f3] px-4 py-1.5 text-xs text-slate-600">
                {["File", "Home", "Insert", "Page Layout", "Formulas", "Data", "Review", "View"].map((tab) => (
                    <span key={tab} className={tab === "Home" ? "border-b-2 border-[#107c41] font-semibold text-[#107c41]" : ""}>
                        {tab}
                    </span>
                ))}
            </div>
            <div className="flex items-center gap-3 border-b border-slate-200 px-3 py-1 text-xs text-slate-700">
                <span className="w-14 border-r border-slate-200 pr-2">{cell}</span>
                <span className="text-slate-400 italic">fx</span>
                <span className="truncate">{formula}</span>
            </div>
            {children}
            <div className="flex items-center gap-1 border-t border-slate-200 bg-[#f3f3f3] px-3 text-xs text-slate-600">
                <span className="border-b-2 border-[#107c41] bg-white px-4 py-1.5 font-semibold text-[#107c41]">{sheet}</span>
                <span className="px-2 py-1.5 text-slate-400">+</span>
            </div>
        </div>
    )
}

/** An email being read in a mail client. */
export function MailWindow({
    subject,
    from,
    to,
    children,
}: {
    subject: string
    from: string
    to: string
    children: React.ReactNode
}) {
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-slate-900/15 ring-slate-900/10">
            <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
                <TrafficLights />
                <span className="text-xs text-slate-500">Inbox</span>
            </div>
            <div className="border-b border-slate-200 px-6 py-4">
                <p className="text-lg font-semibold text-slate-900">{subject}</p>
                <div className="mt-3 flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-[#004a8f] text-xs font-bold text-white">RPA</span>
                    <div className="text-xs leading-snug">
                        <p className="font-semibold text-slate-800">{from}</p>
                        <p className="text-slate-500">{to}</p>
                    </div>
                </div>
            </div>
            <div className="px-6 py-5">{children}</div>
        </div>
    )
}
