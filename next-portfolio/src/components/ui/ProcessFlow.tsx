import type { ProcessStep } from "@/content/types"

/**
 * Numbered process steps joined by a line that draws itself while scrolling (CSS .draw-x / .draw-y).
 * Horizontal from md up, vertical on phones; the line is fully drawn when motion is off.
 */
export default function ProcessFlow({ steps, label }: { steps: ProcessStep[]; label: string }) {
    return (
        <ol aria-label={label} className="relative grid gap-6 md:grid-cols-5 md:gap-4">
            <span
                aria-hidden
                className="draw-x absolute top-5 right-[10%] left-[10%] hidden h-px bg-linear-to-r from-blue-500 via-blue-400 to-amber-400 md:block"
            />
            <span
                aria-hidden
                className="draw-y absolute top-5 bottom-5 left-5 w-px bg-linear-to-b from-blue-500 via-blue-400 to-amber-400 md:hidden"
            />
            {steps.map((step, index) => (
                <li
                    key={step.title}
                    style={{ "--i": index } as React.CSSProperties}
                    className="reveal relative flex gap-4 md:flex-col md:items-center md:text-center"
                >
                    <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-blue-500/40 bg-white font-display text-lg font-bold text-blue-600 shadow-sm dark:bg-slate-950 dark:text-blue-400">
                        {index + 1}
                    </span>
                    <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.description}</p>
                    </div>
                </li>
            ))}
        </ol>
    )
}
