import { Fragment } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import About from "@/components/sections/About"
import Contact from "@/components/sections/Contact"
import Education from "@/components/sections/Education"
import Experience from "@/components/sections/Experience"
import Hero from "@/components/sections/Hero"
import Organization from "@/components/sections/Organization"
import Projects from "@/components/sections/Projects"
import Skills from "@/components/sections/Skills"
import type { SectionSlot } from "@/components/sections/slot"
import { getDictionary } from "@/content"
import { profile } from "@/content/profile"
import { isSectionShown } from "@/content/sections"
import { isLocale, localePath, type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { absoluteUrl } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params
    if (!isLocale(lang)) return {}
    const dict = getDictionary(lang)
    return pageMetadata({ lang, title: dict.meta.title, description: dict.meta.description, absoluteTitle: true })
}

function personJsonLd(lang: Locale) {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        url: absoluteUrl(localePath(lang)),
        image: absoluteUrl(profile.photo),
        jobTitle: profile.jobTitle,
        worksFor: { "@type": "Organization", name: profile.company },
        alumniOf: { "@type": "CollegeOrUniversity", name: profile.university },
        address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
        email: `mailto:${profile.email}`,
        sameAs: [profile.linkedin, profile.github],
        knowsAbout: ["Business analysis", "Requirements engineering", "Robotic process automation", "Quality assurance"],
    }
}

export default async function HomePage({ params }: Props) {
    const { lang } = await params
    if (!isLocale(lang)) notFound()
    const dict = getDictionary(lang)

    // Numbers and tinted backgrounds follow the sections that are shown, so hiding one leaves no gap
    const sections: [id: string, render: (slot: SectionSlot) => React.ReactNode][] = [
        ["about", (slot) => <About dict={dict} {...slot} />],
        ["experience", (slot) => <Experience lang={lang} dict={dict} {...slot} />],
        ["projects", (slot) => <Projects lang={lang} dict={dict} {...slot} />],
        ["skills", (slot) => <Skills dict={dict} {...slot} />],
        ["education", (slot) => <Education lang={lang} dict={dict} {...slot} />],
        ["organizations", (slot) => <Organization lang={lang} dict={dict} {...slot} />],
        ["contact", (slot) => <Contact dict={dict} {...slot} />],
    ]

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)).replace(/</g, "\\u003c") }}
            />
            <Hero lang={lang} dict={dict} />
            {sections
                .filter(([id]) => isSectionShown(id))
                .map(([id, render], position) => (
                    <Fragment key={id}>{render({ index: position + 1, tinted: position % 2 === 1 })}</Fragment>
                ))}
        </>
    )
}
