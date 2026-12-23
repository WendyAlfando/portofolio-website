import { Globe, Smartphone } from "lucide-react"
import type { ProjectLink } from "@/content/types"

const icons = { site: Globe, "app-store": Smartphone, "google-play": Smartphone }

/** Buttons for trying a project yourself: its live site and app store listings. */
export default function ProjectLinks({ links, className = "" }: { links: ProjectLink[]; className?: string }) {
    return (
        <ul className={`flex flex-wrap gap-2.5 ${className}`}>
            {links.map(({ kind, label, href }) => {
                const Icon = icons[kind]
                return (
                    <li key={kind}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:text-blue-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
                        >
                            <Icon className="size-4 text-blue-600 dark:text-blue-400" aria-hidden />
                            {label}
                        </a>
                    </li>
                )
            })}
        </ul>
    )
}
