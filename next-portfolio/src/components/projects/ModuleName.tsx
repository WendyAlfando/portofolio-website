import type { PlatformModule } from "@/content/types"

/** A module's name, followed by a label when it is not open to its users yet */
export default function ModuleName({ item, unreleasedLabel }: { item: PlatformModule; unreleasedLabel: string }) {
    if (!item.unreleased) return item.name
    return (
        <span className="inline-flex flex-wrap items-center gap-x-2">
            {item.name}{" "}
            <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                {unreleasedLabel}
            </span>
        </span>
    )
}
