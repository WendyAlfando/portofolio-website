import type { MockupId } from "@/content/types"
import type { Locale } from "@/lib/i18n"
import { BillingDashboard, BillingDetail, BillingFill } from "./billing"
import { AdoptionWorkbook, EbupotRun, ReminderConsole, ReminderEmail } from "./bots"
import { ArOverLimit, ArOverview } from "./finance"
import { LotDetail, LotReader } from "./lots"
import { AdoptionCard, HealthBoard, OeTv, RpaLauncher, TutupBon } from "./platform"
import { SemestaLayout, VesselChanges } from "./portal"
import { PondoErd, PondoFlow } from "./pondo"
import { VideoTutorial } from "./video"

// Rebuilt app screens keep the app's own language; only the diagrams are translated
const screens: Record<MockupId, (props: { lang: Locale }) => React.ReactNode> = {
    "billing-dashboard": BillingDashboard,
    "billing-detail": BillingDetail,
    "billing-fill": BillingFill,
    "health-board": HealthBoard,
    "rpa-launcher": RpaLauncher,
    "video-tutorial": VideoTutorial,
    "tutup-bon": TutupBon,
    "oe-tv": OeTv,
    "semesta-layout": SemestaLayout,
    "vessel-changes": VesselChanges,
    "lot-reader": LotReader,
    "lot-detail": LotDetail,
    "ar-overview": ArOverview,
    "ar-over-limit": ArOverLimit,
    "adoption-card": AdoptionCard,
    "adoption-workbook": AdoptionWorkbook,
    "reminder-console": ReminderConsole,
    "reminder-email": ReminderEmail,
    "ebupot-run": EbupotRun,
    "pondo-flow": PondoFlow,
    "pondo-erd": PondoErd,
}

/**
 * A screen rebuilt in code, drawn at a 960px design width and scaled to the width it is given (see .mock in
 * globals.css). It is a picture: the caller labels it with role="img", so the dummy text is hidden from screen readers.
 */
export default function Mockup({ id, lang }: { id: MockupId; lang: Locale }) {
    const Screen = screens[id]
    return (
        <div className="mock" aria-hidden>
            <div className="mock-canvas">
                <Screen lang={lang} />
            </div>
        </div>
    )
}
