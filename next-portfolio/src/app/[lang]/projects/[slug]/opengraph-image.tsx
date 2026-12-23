import { ImageResponse } from "next/og"
import { getDictionary } from "@/content"
import { profile } from "@/content/profile"
import { getProject, projectSlugs } from "@/content/projects"
import { isLocale, locales } from "@/lib/i18n"
import { ogSize, renderOgCard } from "@/lib/og"

export const alt = `Case study — ${profile.name}`
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
    return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })))
}

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
    const { lang, slug } = await params
    const project = isLocale(lang) ? getProject(lang, slug) : undefined
    const eyebrow = isLocale(lang) ? getDictionary(lang).projects.eyebrow : "Case study"
    const { element, fonts } = await renderOgCard({
        eyebrow: `${eyebrow} · ${profile.name}`,
        title: project?.title ?? profile.name,
        titleSize: 56,
        description: project?.summary ?? "",
    })
    return new ImageResponse(element, { ...size, fonts })
}
