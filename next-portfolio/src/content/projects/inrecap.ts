import type { ProjectEntry } from "."

// Screenshots: the app's own store listing set, made with its demo data (made-up people and meetings)
const shot = (name: string, lang: "id" | "en") => `/projects/inrecap/${name}-${lang}.webp`

const appStore = "https://apps.apple.com/app/id6837185598"
const googlePlay = "https://play.google.com/store/apps/details?id=id.co.uniaircargo.inrecap"

export const inrecap: ProjectEntry = {
    slug: "inrecap",
    id: {
        category: "Produk AI · Web & mobile",
        title: "InRecap — notulen rapat otomatis berbasis AI",
        summary:
            "Berawal dari alat notulen internal kantor, InRecap sekarang jadi produk yang bisa dipakai perusahaan mana pun: di web, App Store, dan Google Play. Rekaman rapat masuk, lalu keluar transkrip per pembicara dan notulen yang tiap poinnya bisa diputar ulang.",
        links: [
            { kind: "site", label: "Buka situsnya", href: "https://inrecap.inti-ai.com/id/" },
            { kind: "app-store", label: "App Store", href: appStore },
            { kind: "google-play", label: "Google Play", href: googlePlay },
        ],
        facts: [
            { label: "Peran", value: "Analis dan developer utama, dari kebutuhan sampai rilis" },
            { label: "Periode", value: "2026 – sekarang" },
            { label: "Platform", value: "Web, Android, iOS, dan bot rapat online" },
            { label: "Status", value: "Produk publik dengan paket untuk perusahaan" },
        ],
        metrics: [
            { value: "10×", label: "lebih hemat biaya per jam rekaman dibanding layanan yang digantikannya" },
            { value: "3,5–6 mnt", label: "untuk memproses rapat 48–71 menit" },
            { value: "3", label: "platform dari satu produk: web, Android, dan iOS" },
            { value: "115", label: "suite tes otomatis" },
        ],
        problem: [
            "Notulen rapat di kantor dulu diketik manual ke template Word. Setelah itu dipindah ke layanan notulen AI yang ditagih per jam rekaman, dengan rekaman yang tersimpan di server vendor.",
            "Yang dibutuhkan orang sebenarnya bukan transkrip, tapi jawaban: siapa memutuskan apa, siapa mengerjakan apa dan kapan, dan di menit berapa itu dibahas. Saya membangun InRecap untuk menjawab itu, dengan biaya jauh lebih murah dan hasil yang paham istilah kargo sehari-hari.",
            "Setelah dipakai di kantor, InRecap dikembangkan jadi layanan multi-perusahaan dan dirilis untuk publik.",
        ],
        role: [
            "Memetakan cara notulen dibuat selama ini, lalu menurunkannya menjadi kebutuhan dan roadmap fitur.",
            "Membangun aplikasi web (Next.js), pipeline audio dan AI, bot yang ikut rapat online, serta aplikasi Android dan iOS (Flutter).",
            "Mengubahnya dari satu kantor jadi layanan multi-perusahaan: data tiap perusahaan terpisah, paket langganan, dan masa coba.",
            "Menulis 115 suite tes dan pemindai kebocoran data yang berjalan sebelum setiap push.",
            "Menyiapkan rilis ke App Store dan Google Play. Sejak akhir Oktober 2026, satu rekan developer ikut mengerjakannya.",
        ],
        flow: [
            {
                title: "Rekam",
                description: "Bot ikut rapat Zoom, Meet, atau Teams lewat tautan atau undangan kalender. Rapat tatap muka direkam langsung dari HP, atau file rekaman diunggah.",
            },
            { title: "Transkrip", description: "ffmpeg menormalkan audio dan mengecek bagian hening, lalu audio ditranskrip lengkap dengan pemisahan pembicara." },
            { title: "Koreksi", description: "Glosarium istilah kantor dan direktori orang merapikan ejaan istilah serta nama pembicara." },
            {
                title: "Notulen",
                description: "AI menyusun keputusan beserta alasannya, action item dengan PIC dan tenggat, serta pertanyaan terbuka. Setiap timestamp dicek ke transkrip.",
            },
            { title: "Bagikan", description: "Notulen dikirim ke peserta, diekspor ke Word, Excel, atau PowerPoint, dan dicari lintas rapat." },
        ],
        shotsNote: "Screenshot resmi dari listing toko aplikasinya, diisi data demo. Nama peserta dan isi rapatnya fiktif.",
        shots: [
            {
                kind: "phone",
                src: shot("decisions", "id"),
                alt: "Halaman rapat InRecap: video rapat dengan subtitle dan daftar keputusan bertimestamp",
                caption: "Notulen: setiap keputusan punya alasan dan timestamp. Klik timestamp untuk memutar ulang momennya.",
            },
            {
                kind: "phone",
                src: shot("actions", "id"),
                alt: "Daftar tindakan InRecap dengan PIC dan tenggat",
                caption: "Daftar tindakan dengan PIC dan tenggat. Kalau tenggat tidak disebut di rapat, aplikasi bilang begitu, bukan mengarang.",
            },
            {
                kind: "phone",
                src: shot("transcript", "id"),
                alt: "Transkrip InRecap per pembicara dengan timestamp",
                caption: "Transkrip per pembicara. Baris yang sedang diputar ikut tersorot.",
            },
            {
                kind: "phone",
                src: shot("record", "id"),
                alt: "Layar rekam rapat tatap muka di aplikasi InRecap",
                caption: "Rekam rapat tatap muka langsung dari HP. Rekaman tetap jalan walau layar dikunci.",
            },
            {
                kind: "phone",
                src: shot("search", "id"),
                alt: "Pencarian lintas rapat di InRecap yang menunjuk menit tertentu",
                caption: "Pencarian lintas rapat langsung menunjuk menit tertentu, bukan sekadar daftar rapat.",
            },
        ],
        decisions: [
            {
                title: "Data tiap perusahaan dipisah total",
                description:
                    "Setiap perusahaan punya basis data SQLite dan folder rekaman sendiri. Kueri yang salah paling jauh salah di data perusahaannya sendiri, dan backup per perusahaan jadi sederhana.",
            },
            {
                title: "Notulen harus bisa diperiksa",
                description:
                    "AI bisa saja menulis timestamp yang meleset. Setiap timestamp dicocokkan dengan transkrip asli sebelum ditampilkan, jadi siapa pun bisa memutar ulang dan memastikan isinya benar.",
            },
            {
                title: "Penyedia AI bisa diganti",
                description:
                    "Transkripsi memakai adapter untuk beberapa penyedia. Pada uji rapat 17,8 menit dengan 4 pembicara, dua penyedia sama-sama memisahkan pembicaranya, tapi satu selesai 13 kali lebih cepat.",
            },
            {
                title: "Privasi dirancang sejak awal",
                description: "Peran pengguna, rapat privat, jejak audit, dan retensi otomatis dirancang mengikuti UU PDP.",
            },
            {
                title: "Fitur yang tidak dipakai dibuang",
                description: "Fitur yang nol pemakaian setelah 10 rapat sungguhan dihapus, supaya aplikasi tetap sederhana untuk staf non-teknis.",
            },
        ],
        results: [
            "Tersedia untuk publik di web, App Store, dan Google Play, dengan paket langganan untuk perusahaan dan masa coba 14 hari.",
            "Di kantor, biaya per jam rekaman ±10× lebih hemat dibanding layanan yang digantikannya.",
            "Rapat 48–71 menit selesai diproses dalam 3,5–6 menit.",
            "Setiap poin notulen bisa diputar ulang ke detik rekamannya, jadi notulen dari AI bisa diperiksa, bukan dipercaya begitu saja.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Zod", "SQLite (libSQL) + FTS5", "ffmpeg", "Gemini API", "Playwright", "Flutter"],
        note: "Halaman ini menjelaskan bagian yang saya kerjakan. Transkripsi dan ringkasan memakai API AI pihak ketiga. Kode tidak dipublikasikan.",
    },
    en: {
        category: "AI product · Web & mobile",
        title: "InRecap — AI-powered meeting minutes",
        summary:
            "InRecap started as my office's internal minutes tool and is now a product any company can use, on the web, the App Store, and Google Play. A recording goes in; a speaker-labelled transcript and minutes you can replay point by point come out.",
        links: [
            { kind: "site", label: "Visit the site", href: "https://inrecap.inti-ai.com/" },
            { kind: "app-store", label: "App Store", href: appStore },
            { kind: "google-play", label: "Google Play", href: googlePlay },
        ],
        facts: [
            { label: "Role", value: "Analyst and lead developer, from requirements to release" },
            { label: "Period", value: "2026 – present" },
            { label: "Platform", value: "Web, Android, iOS, and an online meeting bot" },
            { label: "Status", value: "Live product with company plans" },
        ],
        metrics: [
            { value: "10×", label: "cheaper per recorded hour than the service it replaced" },
            { value: "3.5–6 min", label: "to process a 48–71 minute meeting" },
            { value: "3", label: "platforms from one product: web, Android, and iOS" },
            { value: "115", label: "automated test suites" },
        ],
        problem: [
            "Meeting minutes at the office used to be typed by hand into a Word template. They then moved to an AI minutes service billed per recorded hour, with the recordings stored on the vendor's servers.",
            "People didn't need a transcript, they needed answers: who decided what, who does what by when, and at which minute it was said. I built InRecap to answer that, at a fraction of the cost and with an ear for everyday cargo vocabulary.",
            "Once the office was using it, InRecap grew into a multi-company service and was released to the public.",
        ],
        role: [
            "Mapped how minutes were being made and turned that into requirements and a feature roadmap.",
            "Built the web app (Next.js), the audio and AI pipeline, a bot that joins online meetings, and the Android and iOS apps (Flutter).",
            "Took it from one office to a multi-company service: separate data per company, subscription plans, and a free trial.",
            "Wrote 115 test suites and a data-leak scanner that run before every push.",
            "Prepared the App Store and Google Play releases. Since late October 2026 one other developer has joined the work.",
        ],
        flow: [
            {
                title: "Record",
                description: "A bot joins Zoom, Meet, or Teams meetings from a link or calendar invite. In-person meetings are recorded on a phone, or a recording is uploaded.",
            },
            { title: "Transcribe", description: "ffmpeg normalizes the audio and checks for silence, then it is transcribed with each speaker separated." },
            { title: "Correct", description: "A glossary of office terms and a people directory fix the spelling of jargon and speaker names." },
            {
                title: "Summarize",
                description: "AI drafts decisions with their reasons, action items with owner and deadline, and open questions. Every timestamp is checked against the transcript.",
            },
            { title: "Share", description: "Minutes are emailed to attendees, exported to Word, Excel, or PowerPoint, and searched across meetings." },
        ],
        shotsNote: "Official screenshots from the app store listing, filled with demo data. The people and the meeting are made up.",
        shots: [
            {
                kind: "phone",
                src: shot("decisions", "en"),
                alt: "InRecap meeting page: the meeting video with subtitles and a list of timestamped decisions",
                caption: "Minutes: every decision has a reason and a timestamp. Tap the timestamp to replay that moment.",
            },
            {
                kind: "phone",
                src: shot("actions", "en"),
                alt: "InRecap action items with owners and deadlines",
                caption: "Action items with owners and deadlines. When no deadline was mentioned, the app says so instead of inventing one.",
            },
            {
                kind: "phone",
                src: shot("transcript", "en"),
                alt: "InRecap transcript by speaker with timestamps",
                caption: "The transcript, by speaker. The line being played is highlighted.",
            },
            {
                kind: "phone",
                src: shot("record", "en"),
                alt: "Recording an in-person meeting in the InRecap app",
                caption: "Record an in-person meeting straight from a phone. It keeps recording with the screen locked.",
            },
            {
                kind: "phone",
                src: shot("search", "en"),
                alt: "InRecap search across meetings pointing to specific minutes",
                caption: "Search across meetings points to the exact minute, not just a list of meetings.",
            },
        ],
        decisions: [
            {
                title: "Every company's data stays separate",
                description:
                    "Each company has its own SQLite database and recordings folder. A bad query can at worst go wrong inside that company's data, and per-company backups stay simple.",
            },
            {
                title: "Minutes have to be checkable",
                description:
                    "AI can get timestamps wrong. Every timestamp is matched against the real transcript before it is shown, so anyone can replay the moment and confirm it.",
            },
            {
                title: "Swappable AI providers",
                description:
                    "Transcription goes through adapters for several providers. On a 17.8-minute test meeting with 4 speakers, two providers separated the speakers equally well, but one finished 13 times faster.",
            },
            {
                title: "Privacy by design",
                description: "User roles, private meetings, an audit trail, and automatic retention were designed around Indonesia's data protection law.",
            },
            {
                title: "Unused features get cut",
                description: "Features with zero use after 10 real meetings were removed, to keep the app simple for non-technical staff.",
            },
        ],
        results: [
            "Publicly available on the web, the App Store, and Google Play, with company plans and a 14-day free trial.",
            "At the office, about 10× cheaper per recorded hour than the service it replaced.",
            "A 48–71 minute meeting is fully processed in 3.5–6 minutes.",
            "Every point in the minutes can be replayed at the second it was said, so AI minutes can be checked rather than taken on faith.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Zod", "SQLite (libSQL) + FTS5", "ffmpeg", "Gemini API", "Playwright", "Flutter"],
        note: "This page covers the parts I worked on. Transcription and summaries use third-party AI APIs. The code is not public.",
    },
}
