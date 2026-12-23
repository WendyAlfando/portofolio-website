import Link from "next/link"
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react"
import ProjectLinks from "@/components/projects/ProjectLinks"
import CountUp from "@/components/ui/CountUp"
import TiltCard from "@/components/ui/TiltCard"
import type { ProjectCard as ProjectCardData, ProjectLink } from "@/content/types"

interface ProjectCardProps {
    project: ProjectCardData
    /** Link to the longer write-up on the blog */
    story?: { href: string; lang: string; label: string }
    /** Link to the project's own page */
    detail?: { href: string; label: string }
    /** Where to try the project, shown above the page link */
    links?: ProjectLink[]
    /** A rebuilt screen: a thumbnail across the top, or beside the text on a wide card */
    preview?: React.ReactNode
    /** Spans two columns: the before/after panel or the preview sits beside the text */
    wide?: boolean
    labels: { before: string; after: string }
}

const labelClass = "text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"

/** Case-study card for the automation projects. */
export default function ProjectCard({ project, story, detail, links, preview, wide = false, labels }: ProjectCardProps) {
    return (
        <TiltCard
            className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-blue-500/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-blue-400/30 dark:hover:shadow-black/30 ${
                wide ? "flex flex-col md:grid md:grid-cols-[1.25fr_1fr]" : "flex flex-col"
            }`}
        >
            {preview && (
                <div
                    aria-hidden
                    className={`relative h-44 shrink-0 overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-100 to-blue-50 sm:h-52 dark:border-white/10 dark:from-slate-900 dark:to-blue-950/50 ${
                        wide ? "md:order-last md:flex md:h-auto md:items-center md:border-b-0 md:border-l md:p-8" : ""
                    }`}
                >
                    <div
                        className={`absolute inset-x-6 top-6 transition-transform duration-500 group-hover:-translate-y-2 md:inset-x-8 ${wide ? "md:static md:w-full" : ""}`}
                    >
                        {preview}
                    </div>
                    <div
                        className={`absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-white to-transparent dark:from-slate-950 ${wide ? "md:hidden" : ""}`}
                    />
                </div>
            )}

            <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300">
                        {project.category}
                    </span>
                    {project.metric && (
                        <p className="text-right">
                            <span className="block font-display text-3xl leading-none font-bold text-blue-600 dark:text-blue-400">
                                <CountUp value={project.metric.value} />
                            </span>
                            <span className="mt-1 block max-w-[11rem] text-xs text-slate-600 dark:text-slate-400">{project.metric.label}</span>
                        </p>
                    )}
                </div>

                <h4 className="mt-4 text-lg font-semibold text-balance text-slate-900 dark:text-white">{project.title}</h4>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{project.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm dark:border-white/10">
                    {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 leading-relaxed text-slate-700 dark:text-slate-300">
                            <CircleCheck className="mt-0.5 size-4 shrink-0 text-blue-500" aria-hidden />
                            {highlight}
                        </li>
                    ))}
                </ul>

                {project.stack && project.stack.length > 0 && (
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {project.stack.map((tech) => (
                            <li
                                key={tech}
                                className="rounded-md border border-slate-200 px-2 py-0.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>
                )}

                {links && <ProjectLinks links={links} className="mt-6" />}

                {(detail || story) && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {detail && (
                            <Link
                                href={detail.href}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                            >
                                {detail.label}
                                <ArrowRight className="size-4" aria-hidden />
                            </Link>
                        )}
                        {story && (
                            <Link
                                href={story.href}
                                hrefLang={story.lang}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                            >
                                {story.label}
                                <ArrowUpRight className="size-4" aria-hidden />
                            </Link>
                        )}
                    </div>
                )}
            </div>

            {project.comparison && (
                <div
                    className={`border-t border-slate-200 bg-slate-50/80 p-6 md:p-8 dark:border-white/10 dark:bg-white/[0.02] ${wide ? "md:border-t-0 md:border-l" : ""}`}
                >
                    <p className={labelClass}>{project.comparison.title}</p>
                    <table className="mt-5 w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                                <td />
                                <th scope="col" className="pb-2 font-semibold">
                                    {labels.before}
                                </th>
                                <th scope="col" className="pb-2 font-semibold">
                                    {labels.after}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {project.comparison.rows.map((row) => (
                                <tr key={row.label} className="border-t border-slate-200 dark:border-white/10">
                                    <th scope="row" className="py-3 pr-3 text-left font-medium text-slate-700 dark:text-slate-300">
                                        {row.label}
                                    </th>
                                    <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{row.before}</td>
                                    <td className="py-3 font-semibold text-emerald-700 dark:text-emerald-400">{row.after}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </TiltCard>
    )
}
