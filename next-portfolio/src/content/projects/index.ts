import type { Locale } from "@/lib/i18n"
import type { ProjectDetail } from "../types"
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
const entries: ProjectEntry[] = [inrecap, pondo, rpaPlatform, lotDocuments, arAging, adoptionBots, ebupotUploader, billingCheck]

export const projectSlugs = entries.map((entry) => entry.slug)

export function getProject(lang: Locale, slug: string): ProjectDetail | undefined {
    const entry = entries.find((candidate) => candidate.slug === slug)
    return entry && { slug: entry.slug, ...entry[lang] }
}

export function getProjects(lang: Locale): ProjectDetail[] {
    return entries.map((entry) => ({ slug: entry.slug, ...entry[lang] }))
}
