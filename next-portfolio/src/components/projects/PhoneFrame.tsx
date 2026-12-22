import Image from "next/image"

/** A phone bezel around a 720×1280 app screenshot (the screenshots already include the status bar). */
export default function PhoneFrame({
    src,
    alt,
    sizes,
    className = "",
}: {
    src: string
    alt: string
    sizes: string
    className?: string
}) {
    return (
        <div
            className={`rounded-[2rem] bg-slate-900 p-1.5 shadow-xl ring-1 shadow-slate-900/20 ring-slate-900/10 dark:bg-slate-800 dark:shadow-black/40 dark:ring-white/10 ${className}`}
        >
            <Image src={src} alt={alt} width={720} height={1280} sizes={sizes} className="h-auto w-full rounded-[1.6rem]" />
        </div>
    )
}
