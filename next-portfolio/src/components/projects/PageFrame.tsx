import Image from "next/image"

/** A real 1440×900 screenshot of a live page, in a small browser window. */
export default function PageFrame({ src, address, alt, sizes }: { src: string; address: string; alt: string; sizes: string }) {
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-xl ring-1 shadow-slate-900/10 ring-slate-900/10 dark:ring-white/10">
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-0.5 text-xs text-slate-500 ring-1 ring-slate-200">{address}</span>
                <span className="w-10" />
            </div>
            <Image src={src} alt={alt} width={1440} height={900} sizes={sizes} className="h-auto w-full" />
        </div>
    )
}
