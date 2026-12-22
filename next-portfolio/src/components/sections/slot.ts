/** Where a home page section sits: the number in its heading and whether it gets the tinted background. */
export interface SectionSlot {
    index: number
    tinted: boolean
}

export function sectionClassName(tinted: boolean) {
    return tinted
        ? "scroll-mt-20 border-y border-slate-200 bg-slate-50 py-20 md:py-28 dark:border-white/10 dark:bg-slate-900/40"
        : "scroll-mt-20 py-20 md:py-28"
}
