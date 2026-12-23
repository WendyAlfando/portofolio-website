export interface Metric {
    value: string
    label: string
}

export type FocusIcon = "requirements" | "automation" | "quality"

export interface ExperienceItem {
    role: string
    company: string
    /** "YYYY-MM" */
    start: string
    /** "YYYY-MM", omitted for the current role */
    end?: string
    points: string[]
    tags: string[]
}

export interface ProcessStep {
    title: string
    description: string
}

export interface FeaturedProject {
    badge: string
    title: string
    tagline: string
    context: string
    role: string
    pipeline: ProcessStep[]
    features: string[]
    metrics: Metric[]
    stack: string[]
    /** Small print, e.g. where data lives or why the code is not public */
    note?: string
    /** Slug of the project's own page (src/content/projects) */
    detailSlug: string
}

export interface ProjectCard {
    category: string
    title: string
    summary: string
    highlights: string[]
    metric?: Metric
    stack?: string[]
    /** Slug of a blog post that tells the longer story */
    storySlug?: string
    /** Slug of the project's own page (src/content/projects) */
    detailSlug?: string
    /** Thumbnail for a card without its own project page */
    previewMockup?: MockupId
    /** A before/after panel for cards without screenshots */
    comparison?: { title: string; rows: { label: string; before: string; after: string }[] }
}

/** Screens rebuilt in code with dummy data, see src/components/mockups */
export type MockupId =
    | "billing-dashboard"
    | "billing-detail"
    | "billing-fill"
    | "rpa-launcher"
    | "video-tutorial"
    | "health-board"
    | "tutup-bon"
    | "oe-tv"
    | "semesta-layout"
    | "vessel-changes"
    | "lot-reader"
    | "lot-detail"
    | "ar-overview"
    | "ar-over-limit"
    | "adoption-card"
    | "adoption-workbook"
    | "reminder-console"
    | "reminder-email"
    | "ebupot-run"
    | "pondo-flow"
    | "pondo-erd"

/** A picture on a project page */
export type ProjectShot =
    /** A real phone screenshot of the app filled with its demo data */
    | { kind: "phone"; src: string; alt: string; caption: string }
    /** A real 1440×900 page of a live product, shown in a browser frame */
    | { kind: "page"; src: string; address: string; alt: string; caption: string }
    /** A close-up of the real app, filled with its demo data */
    | { kind: "crop"; src: string; width: number; height: number; alt: string; caption: string }
    /** A screen rebuilt in code from the real layout, filled with dummy data */
    | { kind: "mockup"; mockup: MockupId; diagram?: boolean; alt: string; caption: string }

/** Somewhere the reader can try the project: its live site or an app store listing */
export interface ProjectLink {
    kind: "site" | "app-store" | "google-play"
    label: string
    href: string
}

/** A robot or page inside a larger platform */
export interface PlatformModule {
    name: string
    description: string
    /** Slug of the module's own project page */
    detailSlug?: string
    /** Built, but not open to its users yet: labelled wherever the module is listed */
    unreleased?: boolean
}

/** One department's modules: listed by name on the home page, explained on the platform's project page */
export interface ModuleGroup {
    title: string
    /** Whose work it is, when the group is not entirely mine */
    note?: string
    items: PlatformModule[]
}

export interface ProjectDetail {
    slug: string
    category: string
    title: string
    /** Shown under the title, and used as the page description for search engines */
    summary: string
    links?: ProjectLink[]
    /** Short labelled facts beside the summary: role, period, team, users */
    facts: Metric[]
    metrics: Metric[]
    /** Why the project exists, one paragraph per entry */
    problem: string[]
    /** What I did */
    role: string[]
    /** Every module I worked on, for a project that is a platform of many */
    modules?: ModuleGroup[]
    flow: ProcessStep[]
    /** How the pictures were made, shown above them */
    shotsNote: string
    shots: ProjectShot[]
    /** Design decisions and the reasoning behind them */
    decisions: ProcessStep[]
    results: string[]
    stack: string[]
    /** Small print: where data lives, who owns the code, what is left out */
    note?: string
}

export interface CaseStudy {
    category: string
    title: string
    summary: string
    approach: string
    result: string
    metric?: Metric
}

export interface MentoringItem {
    role: string
    organization: string
    start: string
    end: string
    description: string
}

export interface CommitteeItem {
    role: string
    event: string
    start: string
    end: string
}

export interface ContactFormLabels {
    title: string
    name: string
    email: string
    message: string
    submit: string
    sending: string
    success: string
    error: string
}

export interface Dictionary {
    meta: {
        title: string
        description: string
        blogTitle: string
        blogDescription: string
    }
    nav: {
        home: string
        about: string
        experience: string
        projects: string
        skills: string
        blog: string
        contact: string
        primary: string
        menuOpen: string
        menuClose: string
        theme: string
        language: string
        skipToContent: string
    }
    hero: {
        kicker: string
        /** Roles cycled by the typing effect */
        typing: string[]
        headline: { before: string; highlight: string; after: string }
        summary: string
        ctaPrimary: string
        ctaCv: string
        photoAlt: string
        socialLabel: string
    }
    /** "{years}" in a value is replaced with the years since profile.careerStart */
    highlights: Metric[]
    about: {
        eyebrow: string
        title: string
        paragraphs: string[]
        focusTitle: string
        focus: { icon: FocusIcon; title: string; description: string }[]
    }
    experience: {
        eyebrow: string
        title: string
        present: string
        items: ExperienceItem[]
    }
    projects: {
        eyebrow: string
        title: string
        subtitle: string
        /** How the code was built (AI-assisted), shown under the subtitle */
        aiNote: string
        labels: {
            context: string
            role: string
            approach: string
            result: string
            pipeline: string
            features: string
            stack: string
            before: string
            after: string
        }
        storyLink: string
        detailLink: string
        /** Under the phone screenshots on the home page */
        demoNote: string
        featured: FeaturedProject
        /** Personal products, shown under the featured project */
        product: ProjectCard
        automationTitle: string
        automation: ProjectCard[]
        /** Panel under the automation cards that names every platform module */
        modulesTitle: string
        modulesLink: string
        qaTitle: string
        qa: CaseStudy[]
    }
    skills: {
        eyebrow: string
        title: string
        subtitle: string
        /** level is a self-assessed percentage (0–100) */
        groups: { title: string; skills: { name: string; level: number }[] }[]
        toolsTitle: string
        tools: string[]
        techTitle: string
        tech: string[]
    }
    education: {
        eyebrow: string
        title: string
        degree: string
        school: string
        period: string
        location: string
        description: string
        gpaLabel: string
        gpa: string
        honorLabel: string
        honor: string
        certificationsTitle: string
    }
    organization: {
        eyebrow: string
        title: string
        subtitle: string
        mentoringTitle: string
        committeeTitle: string
        mentoring: MentoringItem[]
        committee: CommitteeItem[]
    }
    contact: {
        eyebrow: string
        title: string
        subtitle: string
        channels: { email: string; whatsapp: string; linkedin: string; github: string; location: string }
        locationValue: string
        whatsappGreeting: string
        form: ContactFormLabels
    }
    blog: {
        title: string
        subtitle: string
        back: string
        minutes: string
        empty: string
        writtenBy: string
        /** Shown when the posts are written in another language */
        languageNote?: string
    }
    footer: {
        tagline: string
        navTitle: string
        linksTitle: string
        cv: string
        source: string
        builtWith: string
        backToTop: string
    }
    notFound: {
        title: string
        description: string
        home: string
        blog: string
    }
    floating: {
        whatsapp: string
        tooltip: string
        closeTooltip: string
        backToTop: string
    }
    splash: {
        label: string
    }
    /** Labels for the project pages (/[lang]/projects/[slug]) */
    projectPage: {
        back: string
        problem: string
        role: string
        modules: string
        /** Label beside a module that is not open to its users yet */
        unreleased: string
        flow: string
        shots: string
        decisions: string
        results: string
        stack: string
        more: string
        /** Badge on every picture made with demo or dummy data */
        dummyBadge: string
        /** Hint under a scrollable row of phone screenshots */
        swipeHint: string
    }
    cv: {
        title: string
        description: string
        summary: string
        sections: {
            summary: string
            experience: string
            projects: string
            education: string
            certifications: string
            skills: string
            organizations: string
        }
        download: string
        print: string
        viewOnline: string
    }
}
