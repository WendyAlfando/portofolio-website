import { Captions, MousePointer2, Pause, Plus, Settings, Volume2 } from "lucide-react"

// A frame from an auto-recorded RPA tutorial: the highlighted button, drawn cursor, blurred rows and subtitle
// follow the recorder's real output. The page, the numbers and the names in it are dummy data.

const rows: [number: string, date: string, status: string, blurred: boolean][] = [
    ["TUTORIAL-001", "19 Nov 2026", "Draft", false],
    ["DEMO-20931", "18 Nov 2026", "Terkirim", true],
    ["DEMO-20927", "18 Nov 2026", "Terkirim", true],
    ["DEMO-20918", "17 Nov 2026", "Terkirim", true],
]

export function VideoTutorial() {
    return (
        <div className="overflow-hidden rounded-xl bg-slate-950 shadow-2xl ring-1 shadow-slate-900/25 ring-white/10">
            <div className="relative bg-[#f5f8fa] px-8 pt-7 pb-20">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xl font-bold text-[#181c32]">Unggah Dokumen</p>
                        <p className="text-xs text-[#a1a5b7]">Portal Internal · RPA</p>
                    </div>
                    <span className="relative rounded-lg bg-[#0b5cb8] px-5 py-2.5 text-sm font-semibold text-white ring-4 ring-[#ffc700]/80">
                        <span className="flex items-center gap-1.5">
                            <Plus className="size-4" /> Tambah data
                        </span>
                        <MousePointer2 className="absolute -right-3 -bottom-6 size-8 fill-white text-slate-900" strokeWidth={1.5} />
                    </span>
                </div>
                <div className="mt-6 overflow-hidden rounded-xl bg-white ring-1 ring-[#e4e6ef]">
                    <div className="grid grid-cols-3 bg-[#f9fafc] px-5 py-2.5 text-2xs font-semibold tracking-wide text-[#a1a5b7] uppercase">
                        <span>Nomor</span>
                        <span>Tanggal</span>
                        <span>Status</span>
                    </div>
                    {rows.map(([number, date, status, blurred]) => (
                        <div
                            key={number}
                            className={`grid grid-cols-3 border-t border-[#eff2f5] px-5 py-3 text-sm text-[#181c32] ${blurred ? "blur-[calc(var(--u)*4)]" : ""}`}
                        >
                            <span className="font-semibold">{number}</span>
                            <span className="text-[#7e8299]">{date}</span>
                            <span>
                                <span
                                    className={`rounded-full px-2.5 py-0.5 text-2xs font-semibold ${status === "Draft" ? "bg-[#fff8dd] text-[#b58105]" : "bg-[#e8fff3] text-[#2e9e66]"}`}
                                >
                                    {status}
                                </span>
                            </span>
                        </div>
                    ))}
                </div>
                <p className="absolute inset-x-0 bottom-6 text-center">
                    <span className="rounded-md bg-black/80 px-4 py-2 text-base text-white">Klik Tambah data, lalu isi nomor dan tanggalnya.</span>
                </p>
            </div>
            <div className="flex items-center gap-4 px-5 py-3.5 text-xs text-slate-300">
                <Pause className="size-4 fill-current" />
                <span className="tabular-nums">0:42 / 3:15</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full w-[22%] rounded-full bg-rose-500" />
                </span>
                <Captions className="size-4 text-white" />
                <Volume2 className="size-4" />
                <Settings className="size-4" />
            </div>
        </div>
    )
}
