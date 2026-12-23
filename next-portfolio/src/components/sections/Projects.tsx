import Link from "next/link"
import { ArrowRight, Bot, CircleCheck, ShieldCheck, Sparkles } from "lucide-react"
import Mockup from "@/components/mockups"
import ModuleName from "@/components/projects/ModuleName"
import PageFrame from "@/components/projects/PageFrame"
import PhoneFrame from "@/components/projects/PhoneFrame"
import ProjectLinks from "@/components/projects/ProjectLinks"
import CountUp from "@/components/ui/CountUp"
import ProcessFlow from "@/components/ui/ProcessFlow"
import ProjectCard from "@/components/ui/ProjectCard"
import SectionHeading from "@/components/ui/SectionHeading"
import { getProject, getProjects } from "@/content/projects"
import type { Dictionary } from "@/content/types"
import { getAllPosts } from "@/lib/blog"
import { localePath, type Locale } from "@/lib/i18n"
import { sectionClassName, type SectionSlot } from "./slot"

const labelClass = "text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"

export default function Projects({ lang, dict, index, tinted }: { lang: Locale; dict: Dictionary } & SectionSlot) {
    const { projects } = dict
    const { featured, labels } = projects
    const posts = getAllPosts()
    // Link a longer write-up in whichever language the post was written in
    const storyFor = (slug?: string) => {
        const post = slug ? posts.find((candidate) => candidate.slug === slug) : undefined
        return post ? { href: localePath(post.lang, `/blog/${post.slug}`), lang: post.lang, label: projects.storyLink } : undefined
    }
    const detailFor = (slug?: string) => (slug ? { href: localePath(lang, `/projects/${slug}`), label: projects.detailLink } : undefined)
    // A project's first live page or rebuilt screen doubles as the thumbnail on its card
    const previewFor = (slug?: string) => {
        const shot = slug ? getProject(lang, slug)?.shots.find((candidate) => candidate.kind === "page" || candidate.kind === "mockup") : undefined
        if (shot?.kind === "page") return <PageFrame src={shot.src} address={shot.address} alt={shot.alt} sizes="(min-width: 768px) 440px, 90vw" />
        return shot?.kind === "mockup" ? <Mockup id={shot.mockup} lang={lang} /> : undefined
    }
    const featuredDetail = getProject(lang, featured.detailSlug)
    // Real InRecap screenshots (demo data): minutes, action items and transcript
    const [decisions, actions, transcript] = (featuredDetail?.shots ?? []).flatMap((shot) =>
        shot.kind === "phone" ? [shot] : [],
    )
    // The before/after card spans both columns; so does the last card when the rest would leave a gap
    const cards = projects.automation
    const wideFirst = Boolean(cards[0].comparison)
    const wideLast = (cards.length - Number(wideFirst)) % 2 === 1
    const platform = getProjects(lang).find((project) => project.modules)

    return (
        <section id="projects" aria-labelledby="projects-title" className={sectionClassName(tinted)}>
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading
                    index={index}
                    eyebrow={projects.eyebrow}
                    title={projects.title}
                    subtitle={projects.subtitle}
                    titleId="projects-title"
                    className="reveal"
                />
                <p className="reveal mt-4 flex max-w-2xl items-start gap-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
                    {projects.aiNote}
                </p>

                <article className="reveal mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-br from-blue-50 via-white to-amber-50/70 p-6 sm:p-8 md:p-10 dark:border-white/10 dark:from-blue-500/10 dark:via-slate-950 dark:to-amber-400/5">
                    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
                        <div>
                            <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                                <Sparkles className="size-3.5" aria-hidden />
                                {featured.badge}
                            </p>
                            <h3 className="mt-4 font-display text-2xl font-bold text-balance text-slate-900 md:text-3xl dark:text-white">
                                {featured.title}
                            </h3>
                            <p className="mt-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300">{featured.tagline}</p>

                            <dl className="mt-6 space-y-5 leading-relaxed text-slate-700 dark:text-slate-300">
                                <div>
                                    <dt className={labelClass}>{labels.context}</dt>
                                    <dd className="mt-1">{featured.context}</dd>
                                </div>
                                <div>
                                    <dt className={labelClass}>{labels.role}</dt>
                                    <dd className="mt-1">{featured.role}</dd>
                                </div>
                            </dl>

                            {/* Compact rows on phones, three cards side by side from tablets up */}
                            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                                {featured.metrics.map((metric) => (
                                    <div
                                        key={metric.label}
                                        className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 sm:flex-col sm:items-start sm:gap-1 sm:p-4 dark:border-white/10 dark:bg-slate-950/60"
                                    >
                                        <dt className="text-sm leading-snug text-slate-600 dark:text-slate-400">{metric.label}</dt>
                                        <dd className="order-first min-w-16 shrink-0 font-display text-3xl font-bold text-blue-600 dark:text-blue-400">
                                            <CountUp value={metric.value} />
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        {decisions && actions && transcript && (
                            <figure>
                                <div className="flex items-center justify-center px-2">
                                    <PhoneFrame
                                        src={transcript.src}
                                        alt={transcript.alt}
                                        sizes="(min-width: 1024px) 170px, 34vw"
                                        className="relative -mr-[9%] w-[36%] translate-y-6 -rotate-6"
                                    />
                                    <PhoneFrame
                                        src={decisions.src}
                                        alt={decisions.alt}
                                        sizes="(min-width: 1024px) 200px, 42vw"
                                        className="relative z-10 w-[42%]"
                                    />
                                    <PhoneFrame
                                        src={actions.src}
                                        alt={actions.alt}
                                        sizes="(min-width: 1024px) 170px, 34vw"
                                        className="relative -ml-[9%] w-[36%] translate-y-6 rotate-6"
                                    />
                                </div>
                                <figcaption className="mt-10 text-center text-xs text-slate-500 dark:text-slate-400">{projects.demoNote}</figcaption>
                                {featuredDetail?.links && <ProjectLinks links={featuredDetail.links} className="mt-5 justify-center" />}
                            </figure>
                        )}
                    </div>

                    <div className="mt-10 border-t border-slate-200 pt-8 dark:border-white/10">
                        <h4 className={labelClass}>{labels.pipeline}</h4>
                        <div className="mt-6">
                            <ProcessFlow steps={featured.pipeline} label={labels.pipeline} />
                        </div>
                    </div>

                    <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[1.35fr_1fr] dark:border-white/10">
                        <div>
                            <h4 className={labelClass}>{labels.features}</h4>
                            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                                {featured.features.map((feature) => (
                                    <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-blue-500" aria-hidden />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-col gap-5">
                            <div>
                                <p className={labelClass}>{labels.stack}</p>
                                <ul className="mt-2 flex flex-wrap gap-1.5">
                                    {featured.stack.map((tech) => (
                                        <li
                                            key={tech}
                                            className="rounded-md border border-slate-200 bg-white/70 px-2 py-0.5 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                                        >
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {featured.note && <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{featured.note}</p>}
                            <Link
                                href={localePath(lang, `/projects/${featured.detailSlug}`)}
                                className="group inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                            >
                                {projects.detailLink}
                                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                            </Link>
                        </div>
                    </div>
                </article>

                <div className="reveal mt-6">
                    <ProjectCard
                        project={projects.product}
                        links={getProject(lang, projects.product.detailSlug ?? "")?.links}
                        detail={detailFor(projects.product.detailSlug)}
                        preview={previewFor(projects.product.detailSlug)}
                        wide
                        labels={labels}
                    />
                </div>

                <h3 className="reveal mt-16 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
                    <Bot className="size-5 text-blue-500" aria-hidden />
                    {projects.automationTitle}
                </h3>
                <ul className="mt-6 grid gap-6 md:grid-cols-2">
                    {cards.map((project, cardIndex) => {
                        const wide = (wideFirst && cardIndex === 0) || (wideLast && cardIndex === cards.length - 1)
                        return (
                            <li
                                key={project.title}
                                style={{ "--i": wide ? 0 : (cardIndex - Number(wideFirst)) % 2 } as React.CSSProperties}
                                className={`reveal ${wide ? "md:col-span-2" : ""}`}
                            >
                                <ProjectCard
                                    project={project}
                                    story={storyFor(project.storySlug)}
                                    detail={detailFor(project.detailSlug)}
                                    preview={project.previewMockup ? <Mockup id={project.previewMockup} lang={lang} /> : previewFor(project.detailSlug)}
                                    wide={wide}
                                    labels={labels}
                                />
                            </li>
                        )
                    })}
                </ul>

                {platform?.modules && (
                    <section
                        aria-labelledby="modules-title"
                        className="reveal mt-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                            <h4 id="modules-title" className="text-lg font-semibold text-balance text-slate-900 dark:text-white">
                                {projects.modulesTitle}
                            </h4>
                            <Link
                                href={localePath(lang, `/projects/${platform.slug}#modules-title`)}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                            >
                                {projects.modulesLink}
                                <ArrowRight className="size-4" aria-hidden />
                            </Link>
                        </div>
                        <ul className="mt-6 gap-x-8 border-t border-slate-200 pt-6 sm:columns-2 lg:columns-3 dark:border-white/10">
                            {platform.modules.map((group) => (
                                <li key={group.title} className="mb-6 break-inside-avoid">
                                    <p className={labelClass}>{group.title}</p>
                                    <ul className="mt-2.5 space-y-1.5 text-sm leading-snug text-slate-700 dark:text-slate-300">
                                        {group.items.map((item) => (
                                            <li key={item.name} className="flex gap-2">
                                                <span className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden />
                                                <span>
                                                    <ModuleName item={item} unreleasedLabel={dict.projectPage.unreleased} />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <h3 className="reveal mt-16 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
                    <ShieldCheck className="size-5 text-blue-500" aria-hidden />
                    {projects.qaTitle}
                </h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {projects.qa.map((item, qaIndex) => (
                        <li
                            key={item.title}
                            style={{ "--i": qaIndex % 4 } as React.CSSProperties}
                            className="reveal flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-blue-400/30"
                        >
                            <span className="w-fit rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300">
                                {item.category}
                            </span>
                            <h4 className="mt-3 font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.result}</p>
                            {item.metric && (
                                <p className="mt-auto pt-4">
                                    <span className="font-display text-2xl font-bold text-blue-600 dark:text-blue-400">
                                        <CountUp value={item.metric.value} />
                                    </span>
                                    <span className="ml-2 text-xs text-slate-600 dark:text-slate-400">{item.metric.label}</span>
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
