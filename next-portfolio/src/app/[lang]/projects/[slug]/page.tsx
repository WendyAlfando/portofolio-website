import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CircleCheck, Info, Sparkles } from "lucide-react"
import ModuleName from "@/components/projects/ModuleName"
import ProjectLinks from "@/components/projects/ProjectLinks"
import ShotGallery from "@/components/projects/ShotGallery"
import CountUp from "@/components/ui/CountUp"
import ProcessFlow from "@/components/ui/ProcessFlow"
import { getDictionary } from "@/content"
import { profile } from "@/content/profile"
import { getProject, getProjects, projectSlugs } from "@/content/projects"
import { isLocale, localePath, locales } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { absoluteUrl } from "@/lib/site"

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang, slug } = await params
    const project = isLocale(lang) ? getProject(lang, slug) : undefined
    if (!isLocale(lang) || !project) return {}
    return pageMetadata({ lang, path: `/projects/${slug}`, title: project.title, description: project.summary })
}

const labelClass = "text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
    return (
        <h2 id={id} className="scroll-mt-24 font-display text-2xl font-bold tracking-tight text-balance text-slate-900 md:text-3xl dark:text-white">
            {children}
        </h2>
    )
}

function CheckList({ items }: { items: string[] }) {
    return (
        <ul className="mt-6 space-y-3">
            {items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-slate-700 dark:text-slate-300">
                    <CircleCheck className="mt-1 size-4 shrink-0 text-blue-500" aria-hidden />
                    {item}
                </li>
            ))}
        </ul>
    )
}

export default async function ProjectPage({ params }: Props) {
    const { lang, slug } = await params
    if (!isLocale(lang)) notFound()
    const project = getProject(lang, slug)
    if (!project) notFound()
    const dict = getDictionary(lang)
    const labels = dict.projectPage
    // The next three projects, wrapping around at the end of the list
    const projects = getProjects(lang)
    const current = projects.findIndex((candidate) => candidate.slug === slug)
    const others = [1, 2, 3].map((step) => projects[(current + step) % projects.length])

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        inLanguage: lang,
        url: absoluteUrl(localePath(lang, `/projects/${slug}`)),
        keywords: project.stack.join(", "),
        sameAs: project.links?.map((link) => link.href),
        author: { "@type": "Person", name: profile.name, url: absoluteUrl(localePath(lang)) },
    }

    return (
        <article>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />

            <header className="relative isolate overflow-hidden border-b border-slate-200 dark:border-white/10">
                <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
                <div aria-hidden className="absolute -top-32 -left-24 -z-10 size-[28rem] rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20" />
                <div aria-hidden className="absolute -right-24 -bottom-40 -z-10 size-[24rem] rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-400/10" />

                <div className="mx-auto max-w-6xl px-6 pt-10 pb-14 md:pt-14 md:pb-20">
                    <Link
                        href={localePath(lang, "#projects")}
                        className="flex w-fit items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                        <ArrowLeft className="size-4" aria-hidden />
                        {labels.back}
                    </Link>

                    <p className="enter mt-8 flex w-fit rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                        {project.category}
                    </p>
                    <h1
                        style={{ "--delay": "80ms" } as React.CSSProperties}
                        className="enter mt-4 max-w-4xl font-display text-4xl leading-tight font-bold tracking-tight text-balance text-slate-900 md:text-5xl dark:text-white"
                    >
                        {project.title}
                    </h1>
                    <p
                        style={{ "--delay": "160ms" } as React.CSSProperties}
                        className="enter mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl dark:text-slate-400"
                    >
                        {project.summary}
                    </p>
                    {project.links && (
                        <div style={{ "--delay": "200ms" } as React.CSSProperties} className="enter mt-7">
                            <ProjectLinks links={project.links} />
                        </div>
                    )}

                    <dl
                        style={{ "--delay": "240ms" } as React.CSSProperties}
                        className="enter mt-8 grid gap-x-8 gap-y-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/10"
                    >
                        {project.facts.map((fact) => (
                            <div key={fact.label}>
                                <dt className={labelClass}>{fact.label}</dt>
                                <dd className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <dl
                        style={{ "--delay": "320ms" } as React.CSSProperties}
                        className={`enter mt-10 grid gap-3 sm:grid-cols-2 ${project.metrics.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
                    >
                        {project.metrics.map((metric) => (
                            <div
                                key={metric.label}
                                className="flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur dark:border-white/10 dark:bg-slate-950/60"
                            >
                                <dt className="text-sm leading-snug text-slate-600 dark:text-slate-400">{metric.label}</dt>
                                <dd className="order-first font-display text-3xl font-bold text-blue-600 md:text-4xl dark:text-blue-400">
                                    <CountUp value={metric.value} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </header>

            <div className="mx-auto max-w-6xl space-y-20 px-6 py-16 md:space-y-28 md:py-24">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <section aria-labelledby="problem-title" className="reveal">
                        <Heading id="problem-title">{labels.problem}</Heading>
                        <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                            {project.problem.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                    <section aria-labelledby="role-title" style={{ "--i": 1 } as React.CSSProperties} className="reveal">
                        <Heading id="role-title">{labels.role}</Heading>
                        <CheckList items={project.role} />
                    </section>
                </div>

                {project.modules && (
                    <section aria-labelledby="modules-title">
                        <Heading id="modules-title">{labels.modules}</Heading>
                        {/* Columns, not a grid: departments differ a lot in length */}
                        <div className="mt-8 gap-5 md:columns-2">
                            {project.modules.map((group) => (
                                <div
                                    key={group.title}
                                    className="reveal mb-5 break-inside-avoid rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]"
                                >
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{group.title}</h3>
                                    {group.note && <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{group.note}</p>}
                                    <dl className="mt-3 divide-y divide-slate-200 dark:divide-white/10">
                                        {group.items.map((item) => (
                                            <div key={item.name} className="py-3 last:pb-0">
                                                <dt className="font-medium text-slate-900 dark:text-white">
                                                    <ModuleName item={item} unreleasedLabel={labels.unreleased} />
                                                </dt>
                                                <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</dd>
                                                {item.detailSlug && (
                                                    <dd className="mt-2">
                                                        <Link
                                                            href={localePath(lang, `/projects/${item.detailSlug}`)}
                                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                                                        >
                                                            {dict.projects.detailLink}
                                                            <span className="sr-only">: {item.name}</span>
                                                            <ArrowRight className="size-4" aria-hidden />
                                                        </Link>
                                                    </dd>
                                                )}
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <section aria-labelledby="flow-title">
                    <Heading id="flow-title">{labels.flow}</Heading>
                    <div className="mt-10">
                        <ProcessFlow steps={project.flow} label={labels.flow} />
                    </div>
                </section>

                <section aria-labelledby="shots-title">
                    <Heading id="shots-title">{labels.shots}</Heading>
                    <p className="mt-4 flex max-w-3xl items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        <Info className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
                        {project.shotsNote}
                    </p>
                    <div className="mt-10">
                        <ShotGallery lang={lang} shots={project.shots} dummyBadge={labels.dummyBadge} swipeHint={labels.swipeHint} />
                    </div>
                </section>

                <section aria-labelledby="decisions-title">
                    <Heading id="decisions-title">{labels.decisions}</Heading>
                    <ul className="mt-8 grid gap-5 md:grid-cols-2">
                        {project.decisions.map((decision, index) => (
                            <li
                                key={decision.title}
                                style={{ "--i": index % 2 } as React.CSSProperties}
                                className="reveal rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]"
                            >
                                <h3 className="font-semibold text-slate-900 dark:text-white">{decision.title}</h3>
                                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{decision.description}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
                    <section aria-labelledby="results-title" className="reveal">
                        <Heading id="results-title">{labels.results}</Heading>
                        <CheckList items={project.results} />
                    </section>
                    <section aria-labelledby="stack-title" style={{ "--i": 1 } as React.CSSProperties} className="reveal">
                        <Heading id="stack-title">{labels.stack}</Heading>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <li
                                    key={tech}
                                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                                >
                                    {tech}
                                </li>
                            ))}
                        </ul>
                        {project.note && (
                            <p className="mt-8 border-l-2 border-amber-400 pl-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {project.note}
                            </p>
                        )}
                        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                            <Sparkles className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
                            {dict.projects.aiNote}
                        </p>
                    </section>
                </div>
            </div>

            <nav aria-labelledby="more-title" className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900/40">
                <div className="mx-auto max-w-6xl px-6 py-16">
                    <Heading id="more-title">{labels.more}</Heading>
                    <ul className="mt-8 grid gap-4 md:grid-cols-3">
                        {others.map((other) => (
                            <li key={other.slug}>
                                <Link
                                    href={localePath(lang, `/projects/${other.slug}`)}
                                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg dark:border-white/10 dark:bg-slate-950 dark:hover:border-blue-400/30"
                                >
                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{other.category}</span>
                                    <span className="mt-2 font-semibold text-balance text-slate-900 dark:text-white">{other.title}</span>
                                    <span className="mt-auto pt-4">
                                        <ArrowRight
                                            className="size-4 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-400"
                                            aria-hidden
                                        />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </article>
    )
}
