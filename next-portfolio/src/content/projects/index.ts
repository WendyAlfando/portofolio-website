import type { Locale } from "@/lib/i18n"
import type { ProjectCard, ProjectDetail } from "../types"
import { adoptionBots } from "./adoption-bots"
import { arAging } from "./ar-aging"
import { billingCheck } from "./billing-check"
import { ebupotUploader } from "./ebupot-uploader"
import { inrecap } from "./inrecap"
import { lotDocuments } from "./lot-documents"
import { pondo } from "./pondo"
import { rpaPlatform } from "./rpa-platform"

/** One project page in both languages; the slug is shared so the language switch keeps the same URL. */
export type ProjectEntry = { slug: string } & Record<Locale, Omit<ProjectDetail, "slug">>

// Same order as the cards on the home page
const allEntries: ProjectEntry[] = [inrecap, pondo, rpaPlatform, lotDocuments, arAging, adoptionBots, ebupotUploader, billingCheck]

/**
 * Projects kept off the site so that only the strongest ones show. Their content stays in the repository, so taking a
 * slug off this list brings back the card, the project page and the CV entry. A card without a page of its own goes by
 * the screen it shows.
 */
export const hiddenProjects: readonly string[] = ["adoption-bots", "billing-check", "video-tutorial"]

export function isCardShown({ detailSlug, previewMockup }: ProjectCard) {
    return !hiddenProjects.includes(detailSlug ?? previewMockup ?? "")
}

const entries = allEntries.filter(({ slug }) => !hiddenProjects.includes(slug))

export const projectSlugs = entries.map((entry) => entry.slug)

export function getProject(lang: Locale, slug: string): ProjectDetail | undefined {
    const entry = entries.find((candidate) => candidate.slug === slug)
    return entry && { slug: entry.slug, ...entry[lang] }
}

export function getProjects(lang: Locale): ProjectDetail[] {
    return entries.map((entry) => ({ slug: entry.slug, ...entry[lang] }))
}
