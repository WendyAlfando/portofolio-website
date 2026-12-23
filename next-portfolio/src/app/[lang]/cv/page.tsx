import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Download } from "lucide-react"
import PrintButton from "@/components/ui/PrintButton"
import { getDictionary } from "@/content"
import { certifications, profile } from "@/content/profile"
import { isCardShown } from "@/content/projects"
import { formatMonthYear, formatPeriod, isLocale, yearsSince } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { siteUrl } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params
    if (!isLocale(lang)) return {}
    const dict = getDictionary(lang)
    return pageMetadata({ lang, path: "/cv", title: dict.cv.title, description: dict.cv.description })
}

// The CV is a printable A4 "paper" built from the same content as the site; `npm run cv:export`
// prints it to the PDFs linked from the hero. It stays light in dark mode, like a real sheet of paper.
function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mt-5">
            {/* No letter-spacing: applicant tracking systems split spaced-out capitals into separate words */}
            <h2 className="border-b border-slate-300 pb-1 text-[10pt] font-bold text-blue-800 uppercase">{title}</h2>
            <div className="mt-2.5">{children}</div>
        </section>
    )
}

export default async function CvPage({ params }: Props) {
    const { lang } = await params
    if (!isLocale(lang)) notFound()
    const dict = getDictionary(lang)
    const { cv, experience, projects, education, skills, organization } = dict
    const years = String(yearsSince(profile.careerStart))
    const { featured } = projects

    const contact = [
        dict.contact.locationValue,
        profile.email,
        profile.phone,
        profile.linkedin.replace(/^https:\/\/(www\.)?/, ""),
        profile.github.replace(/^https:\/\//, ""),
        new URL(siteUrl).host,
    ]

    // InRecap and Pondo first, then the hands-on automation work (the RPA analysis card is already covered under Experience)
    const selectedProjects = [
        {
            title: featured.title,
            summary: featured.tagline,
            detail: featured.metrics.map((metric) => `${metric.value} ${metric.label}`).join(" · "),
        },
        ...[projects.product, ...projects.automation.slice(1).filter(isCardShown)].map((project) => ({
            title: project.title,
            summary: project.summary,
            detail: project.metric ? `${project.metric.value} ${project.metric.label}` : "",
        })),
    ]

    return (
        <div className="mx-auto max-w-[230mm] px-4 py-10 print:max-w-none print:p-0">
            <div className="mb-6 flex flex-wrap items-center justify-end gap-3 print:hidden">
                <a
                    href={profile.cvFiles[lang]}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                    <Download className="size-4" aria-hidden />
                    {cv.download}
                </a>
                <PrintButton label={cv.print} />
            </div>

            <article className="mx-auto w-full max-w-[210mm] bg-white p-[14mm] text-[9.5pt] leading-snug text-slate-800 shadow-2xl ring-1 ring-slate-200 print:max-w-none print:p-0 print:shadow-none print:ring-0">
                <header>
                    {/* Sans-serif here: the tight Playfair kerning made PDF text extraction read the name as one word */}
                    <h1 className="text-[22pt] leading-tight font-bold tracking-tight text-slate-900">{profile.name}</h1>
                    <p className="mt-0.5 text-[11pt] font-medium text-blue-800">{dict.hero.kicker}</p>
                    <p className="mt-2 text-[8.5pt] text-slate-600">{contact.join("  ·  ")}</p>
                </header>

                <CvSection title={cv.sections.summary}>
                    <p>{cv.summary.replace("{years}", years)}</p>
                </CvSection>

                <CvSection title={cv.sections.experience}>
                    <div className="space-y-3">
                        {experience.items.map((item) => (
                            <div key={`${item.role}-${item.start}`} className="break-inside-avoid">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                    <p className="font-bold text-slate-900">
                                        {item.role} <span className="font-normal text-slate-600">· {item.company}</span>
                                    </p>
                                    <p className="text-[8.5pt] text-slate-600">
                                        {formatPeriod(item.start, item.end, lang, experience.present)}
                                    </p>
                                </div>
                                <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-slate-400">
                                    {item.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </CvSection>

                <CvSection title={cv.sections.projects}>
                    <div className="space-y-2">
                        {selectedProjects.map((project) => (
                            <div key={project.title} className="break-inside-avoid">
                                <p className="font-bold text-slate-900">{project.title}</p>
                                <p>{project.summary}</p>
                                {project.detail && <p className="text-[8.5pt] text-blue-800">{project.detail}</p>}
                            </div>
                        ))}
                    </div>
                </CvSection>

                <CvSection title={cv.sections.education}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 break-inside-avoid">
                        <p>
                            <span className="font-bold text-slate-900">{education.degree}</span> · {education.school}
                        </p>
                        <p className="text-[8.5pt] text-slate-600">{education.period}</p>
                    </div>
                    <p className="mt-0.5">
                        {education.gpaLabel} {education.gpa} · {education.honor}
                    </p>
                </CvSection>

                <CvSection title={cv.sections.certifications}>
                    <ul className="space-y-0.5">
                        {certifications.map((cert) => (
                            <li key={cert.title} className="flex flex-wrap justify-between gap-x-4">
                                <span>
                                    <span className="font-medium text-slate-900">{cert.title}</span> · {cert.issuer}
                                </span>
                                <span className="text-[8.5pt] text-slate-600">{formatMonthYear(cert.date, lang)}</span>
                            </li>
                        ))}
                    </ul>
                </CvSection>

                <CvSection title={cv.sections.skills}>
                    <dl className="space-y-1">
                        {skills.groups.map((group) => (
                            <div key={group.title} className="flex gap-2">
                                <dt className="w-32 shrink-0 font-semibold text-slate-900">{group.title}</dt>
                                <dd>{group.skills.map((skill) => skill.name).join(", ")}</dd>
                            </div>
                        ))}
                        <div className="flex gap-2">
                            <dt className="w-32 shrink-0 font-semibold text-slate-900">{skills.toolsTitle}</dt>
                            <dd>{skills.tools.join(", ")}</dd>
                        </div>
                        <div className="flex gap-2">
                            <dt className="w-32 shrink-0 font-semibold text-slate-900">{skills.techTitle}</dt>
                            <dd>{skills.tech.join(", ")}</dd>
                        </div>
                    </dl>
                </CvSection>

                <CvSection title={cv.sections.organizations}>
                    <ul className="space-y-0.5">
                        {organization.mentoring.map((item) => (
                            <li key={item.role} className="flex flex-wrap justify-between gap-x-4">
                                <span>
                                    <span className="font-medium text-slate-900">{item.role}</span> · {item.organization}
                                </span>
                                <span className="text-[8.5pt] text-slate-600">{formatPeriod(item.start, item.end, lang, "")}</span>
                            </li>
                        ))}
                        {organization.committee.map((item) => (
                            <li key={item.event} className="flex flex-wrap justify-between gap-x-4">
                                <span>
                                    <span className="font-medium text-slate-900">{item.role}</span> · {item.event}, HIMSISFO BINUS
                                </span>
                                <span className="text-[8.5pt] text-slate-600">{formatPeriod(item.start, item.end, lang, "")}</span>
                            </li>
                        ))}
                    </ul>
                </CvSection>
            </article>
        </div>
    )
}
