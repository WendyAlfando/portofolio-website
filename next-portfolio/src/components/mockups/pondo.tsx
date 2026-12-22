import type { Locale } from "@/lib/i18n"

// Pondo's flowchart and ERD, redrawn as overviews: plain names instead of table names, and no admin or preview addresses.
// Drawn in SVG units (960 wide), so they scale with the frame like the other screens.

type Tone = "plain" | "green" | "violet" | "slate" | "focus"

const tones: Record<Tone, { fill: string; stroke: string; title: string }> = {
    plain: { fill: "#ffffff", stroke: "#c7d2fe", title: "#0f172a" },
    green: { fill: "#f0fdf4", stroke: "#86efac", title: "#166534" },
    violet: { fill: "#f5f3ff", stroke: "#c4b5fd", title: "#4c1d95" },
    slate: { fill: "#f1f5f9", stroke: "#cbd5e1", title: "#0f172a" },
    focus: { fill: "#eef2ff", stroke: "#4f46e5", title: "#312e81" },
}

function Node({
    x,
    y,
    w,
    h,
    title,
    lines = [],
    tone = "plain",
}: {
    x: number
    y: number
    w: number
    h: number
    title: string
    lines?: string[]
    tone?: Tone
}) {
    const { fill, stroke, title: color } = tones[tone]
    const block = 18 + lines.length * 17
    const top = y + (h - block) / 2 + 14
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={stroke} strokeWidth={tone === "focus" ? 2 : 1.5} />
            <text x={x + 18} y={top} fontSize={15} fontWeight={700} fill={color}>
                {title}
            </text>
            {lines.map((line, i) => (
                <text key={line} x={x + 18} y={top + 19 + i * 17} fontSize={12.5} fill="#64748b">
                    {line}
                </text>
            ))}
        </g>
    )
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
    const width = children.length * 6.6 + 22
    return (
        <g>
            <rect x={x - width / 2} y={y - 12} width={width} height={24} rx={12} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.2} />
            <text x={x} y={y + 4} fontSize={12} textAnchor="middle" fill="#475569">
                {children}
            </text>
        </g>
    )
}

const arrow = { stroke: "#94a3b8", strokeWidth: 2.2, fill: "none" }

function Heads({ id }: { id: string }) {
    return (
        <defs>
            <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
            </marker>
        </defs>
    )
}

const flowText = {
    id: {
        visitor: "Pengunjung",
        landing: ["Landing page", "Indonesia & Inggris"],
        demo: ["Coba demo", "data contoh"],
        signup: ["Buat akun", "email atau Google"],
        login: ["Masuk", "email atau Google"],
        app: ["Aplikasi pemilik", "Dashboard · Jatuh tempo", "Properti · Kamar · Penyewa", "Tagihan · Kwitansi · Laporan"],
        save: "simpan & ambil data",
        server: ["Server", "Cloudflare Workers + Postgres"],
        team: ["Tim Pondo", "mengatur data master"],
        daily: ["Tiap pagi", "jam 09.00"],
        bills: "tagihan & pengingat",
        tenant: ["WhatsApp penyewa", "sesuai jatuh temponya"],
    },
    en: {
        visitor: "Visitor",
        landing: ["Landing page", "Indonesian & English"],
        demo: ["Try the demo", "sample data"],
        signup: ["Sign up", "email or Google"],
        login: ["Sign in", "email or Google"],
        app: ["Owner's app", "Dashboard · Due dates", "Properties · Rooms · Tenants", "Bills · Receipts · Reports"],
        save: "save & load data",
        server: ["Server", "Cloudflare Workers + Postgres"],
        team: ["Pondo team", "manages master data"],
        daily: ["Every morning", "at 09:00"],
        bills: "bills & reminders",
        tenant: ["Tenant's WhatsApp", "around each due date"],
    },
}

export function PondoFlow({ lang }: { lang: Locale }) {
    const t = flowText[lang]
    const line = { ...arrow, markerEnd: "url(#pondo-flow-head)" }
    return (
        <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-900/10">
            <svg viewBox="0 0 960 470" className="block w-full" fontFamily="inherit">
                <Heads id="pondo-flow-head" />
                <rect x={24} y={104} width={120} height={44} rx={22} fill={tones.green.fill} stroke={tones.green.stroke} strokeWidth={1.5} />
                <text x={84} y={131} fontSize={15} fontWeight={700} textAnchor="middle" fill={tones.green.title}>
                    {t.visitor}
                </text>
                <path d="M144,126 H184" {...line} />
                <Node x={190} y={92} w={166} h={68} title={t.landing[0]} lines={[t.landing[1]]} />
                <path d="M356,126 H396" {...line} />
                {[t.demo, t.signup, t.login].map(([title, note], i) => (
                    <Node key={title} x={402} y={16 + i * 76} w={186} h={64} title={title} lines={[note]} />
                ))}
                <path d="M588,126 H640" {...line} />
                <Node x={648} y={24} w={288} h={204} title={t.app[0]} lines={t.app.slice(1)} tone="focus" />

                <path d="M792,234 V286" {...arrow} markerStart="url(#pondo-flow-head)" markerEnd="url(#pondo-flow-head)" />
                <Label x={792} y={260}>{t.save}</Label>
                <Node x={648} y={294} w={288} h={68} title={t.server[0]} lines={[t.server[1]]} tone="slate" />
                <Node x={190} y={294} w={210} h={68} title={t.team[0]} lines={[t.team[1]]} tone="violet" />
                <path d="M400,328 H640" {...line} />

                <Node x={402} y={394} w={186} h={60} title={t.daily[0]} lines={[t.daily[1]]} tone="green" />
                <path d="M588,424 H616 V348 H640" {...line} />
                <path d="M850,362 V400" {...line} />
                <text x={838} y={386} fontSize={12.5} textAnchor="end" fill="#475569">
                    {t.bills}
                </text>
                <Node x={742} y={408} w={194} h={56} title={t.tenant[0]} lines={[t.tenant[1]]} tone="green" />
            </svg>
        </div>
    )
}

const erdText = {
    id: {
        tables: (n: number) => `${n} tabel`,
        funnel: ["Landing & funnel", "Calon pengguna", "Sesi demo", "Kunjungan", "Masukan"],
        access: ["Akun & akses", "Pemilik", "Sesi pemilik", "Kode verifikasi", "Aktivitas", "Admin", "Sesi admin"],
        settings: ["Pengaturan & audit", "Pengaturan", "Jejak audit", "Batas percobaan", "Migrasi"],
        reminders: ["Pengingat WhatsApp", "Log pengingat: satu baris per pesan"],
        workspace: ["Data pemilik", "Properti · Kamar · Penyewa · Tagihan · Pembayaran", "Satu dokumen per pemilik, plus salinan offline di browser"],
        foreign: "foreign key",
        soft: "lewat id atau email",
    },
    en: {
        tables: (n: number) => (n === 1 ? "1 table" : `${n} tables`),
        funnel: ["Landing & funnel", "Leads", "Demo sessions", "Visits", "Feedback"],
        access: ["Accounts & access", "Owners", "Owner sessions", "Verification codes", "Activity", "Admins", "Admin sessions"],
        settings: ["Settings & audit", "Settings", "Audit log", "Rate limits", "Migrations"],
        reminders: ["WhatsApp reminders", "Reminder log: one row per message"],
        workspace: ["Owner data", "Properties · Rooms · Tenants · Bills · Payments", "One document per owner, plus an offline copy in the browser"],
        foreign: "foreign key",
        soft: "by id or email",
    },
}

function Group({ x, y, w, h, title, count, tint, ink, items, columns = 1 }: { x: number; y: number; w: number; h: number; title: string; count: string; tint: string; ink: string; items: string[]; columns?: number }) {
    const cell = (w - 32 - (columns - 1) * 10) / columns
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={16} fill={tint} stroke={ink} strokeOpacity={0.25} strokeWidth={1.5} />
            <text x={x + 18} y={y + 28} fontSize={15} fontWeight={700} fill="#0f172a">
                {title}
            </text>
            <text x={x + w - 18} y={y + 28} fontSize={12} textAnchor="end" fill="#64748b">
                {count}
            </text>
            {items.map((item, i) => {
                const cx = x + 16 + (i % columns) * (cell + 10)
                const cy = y + 44 + Math.floor(i / columns) * 40
                return (
                    <g key={item}>
                        <rect x={cx} y={cy} width={cell} height={32} rx={9} fill="#ffffff" stroke={ink} strokeOpacity={0.35} />
                        <text x={cx + 12} y={cy + 20.5} fontSize={12.5} fontWeight={600} fill={ink}>
                            {item}
                        </text>
                    </g>
                )
            })}
        </g>
    )
}

export function PondoErd({ lang }: { lang: Locale }) {
    const t = erdText[lang]
    const solid = { stroke: "#334155", strokeWidth: 2.2, fill: "none" }
    const dashed = { stroke: "#f59e0b", strokeWidth: 2.2, strokeDasharray: "7 6", fill: "none" }
    return (
        <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-900/10">
            <svg viewBox="0 0 960 482" className="block w-full" fontFamily="inherit">
                <Group x={16} y={16} w={220} h={216} title={t.funnel[0]} count={t.tables(4)} tint="#f0f9ff" ink="#0369a1" items={t.funnel.slice(1)} />
                <Group x={286} y={16} w={388} h={176} title={t.access[0]} count={t.tables(6)} tint="#eef2ff" ink="#4338ca" items={t.access.slice(1)} columns={2} />
                <Group x={724} y={16} w={220} h={216} title={t.settings[0]} count={t.tables(4)} tint="#f8fafc" ink="#334155" items={t.settings.slice(1)} />
                <path d="M236,104 H286" {...dashed} />
                <path d="M674,104 H724" {...dashed} />

                <path d="M400,192 V300" {...solid} />
                <path d="M590,192 V300" {...solid} />
                <Label x={400} y={246}>{t.foreign}</Label>
                <Label x={590} y={246}>{t.foreign}</Label>

                <Group x={16} y={300} w={410} h={96} title={t.reminders[0]} count={t.tables(1)} tint="#f0fdf4" ink="#15803d" items={[t.reminders[1]]} />
                <Group x={476} y={300} w={468} h={96} title={t.workspace[0]} count={t.tables(1)} tint="#eff6ff" ink="#1d4ed8" items={[t.workspace[1]]} />
                <path d="M426,360 H476" {...dashed} />
                <text x={494} y={424} fontSize={12.5} fill="#64748b">
                    {t.workspace[2]}
                </text>

                <path d="M24,462 H64" {...solid} />
                <text x={74} y={466} fontSize={12.5} fill="#64748b">
                    {t.foreign}
                </text>
                <path d="M190,462 H230" {...dashed} />
                <text x={240} y={466} fontSize={12.5} fill="#64748b">
                    {t.soft}
                </text>
            </svg>
        </div>
    )
}
