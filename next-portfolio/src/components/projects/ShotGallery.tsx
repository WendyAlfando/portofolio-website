import Image from "next/image"
import Mockup from "@/components/mockups"
import type { ProjectShot } from "@/content/types"
import type { Locale } from "@/lib/i18n"
import PageFrame from "./PageFrame"
import PhoneFrame from "./PhoneFrame"

interface ShotGalleryProps {
    lang: Locale
    shots: ProjectShot[]
    dummyBadge: string
    swipeHint: string
}

const captionClass = "text-sm leading-relaxed text-slate-600 dark:text-slate-400"

function DummyBadge({ label }: { label: string }) {
    return (
        <span className="absolute -top-3 right-4 z-10 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-semibold text-amber-950 shadow-md">
            {label}
        </span>
    )
}

/** Live pages first, then phone screenshots in a row (swipeable on small screens), app close-ups, and rebuilt screens. */
export default function ShotGallery({ lang, shots, dummyBadge, swipeHint }: ShotGalleryProps) {
    const pages = shots.filter((shot) => shot.kind === "page")
    const phones = shots.filter((shot) => shot.kind === "phone")
    const crops = shots.filter((shot) => shot.kind === "crop")
    const mockups = shots.filter((shot) => shot.kind === "mockup")

    return (
        <div className="space-y-14">
            {pages.map((shot) => (
                <figure key={shot.src} className="reveal">
                    <PageFrame src={shot.src} address={shot.address} alt={shot.alt} sizes="(min-width: 1152px) 1104px, 100vw" />
                    <figcaption className={`mx-auto mt-5 max-w-3xl text-center ${captionClass}`}>{shot.caption}</figcaption>
                </figure>
            ))}

            {phones.length > 0 && (
                // Revealed as a whole: scroll-driven reveals inside the horizontal scroller would follow the wrong axis
                <div className="reveal relative">
                    <DummyBadge label={dummyBadge} />
                    <ul className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pt-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
                        {phones.map((shot) => (
                            <li key={shot.src} className="w-52 shrink-0 snap-center sm:w-56 lg:w-auto">
                                <figure>
                                    <PhoneFrame src={shot.src} alt={shot.alt} sizes="(min-width: 1024px) 200px, 224px" />
                                    <figcaption className={`mt-4 ${captionClass}`}>{shot.caption}</figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                    <p aria-hidden className="mt-1 text-center text-xs text-slate-500 lg:hidden">
                        {swipeHint} →
                    </p>
                </div>
            )}

            {crops.length > 0 && (
                <div className="reveal relative">
                    <DummyBadge label={dummyBadge} />
                    <ul className="grid gap-6 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                        {crops.map((shot) => (
                            <li key={shot.src}>
                                <figure>
                                    <Image
                                        src={shot.src}
                                        alt={shot.alt}
                                        width={shot.width}
                                        height={shot.height}
                                        sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
                                        className="aspect-square w-full rounded-2xl border border-slate-200 bg-white object-cover object-top dark:border-white/10"
                                    />
                                    <figcaption className={`mt-4 ${captionClass}`}>{shot.caption}</figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {mockups.map((shot) => (
                <figure key={shot.mockup} className="reveal">
                    <div role="img" aria-label={shot.alt} className="relative">
                        {!shot.diagram && <DummyBadge label={dummyBadge} />}
                        <Mockup id={shot.mockup} lang={lang} />
                    </div>
                    <figcaption className={`mx-auto mt-5 max-w-3xl text-center ${captionClass}`}>{shot.caption}</figcaption>
                </figure>
            ))}
        </div>
    )
}
