import { expect, test, type Page } from "@playwright/test"
import { getProject, hiddenProjects, projectSlugs } from "../src/content/projects"
import { hiddenSections, isSectionShown } from "../src/content/sections"

const pages = [
    "/id",
    "/en",
    "/id/blog",
    "/en/blog",
    "/id/blog/rpa-menghemat-waktu",
    "/en/cv",
    "/id/projects/inrecap",
    "/en/projects/ar-aging",
]
// The skills section can be switched off in src/content/sections.ts
const skillsHidden = !isSectionShown("skills")

test.describe("routing", () => {
    test.describe("Indonesian browser", () => {
        test.use({ locale: "id-ID" })

        test("root redirects to /id", async ({ page }) => {
            await page.goto("/")
            await expect(page).toHaveURL(/\/id$/)
        })
    })

    test.describe("English browser", () => {
        test.use({ locale: "en-US" })

        test("root redirects to /en", async ({ page }) => {
            await page.goto("/")
            await expect(page).toHaveURL(/\/en$/)
        })
    })

    test("old blog URLs redirect to the Indonesian blog", async ({ page }) => {
        await page.goto("/blog/rpa-menghemat-waktu")
        await expect(page).toHaveURL(/\/id\/blog\/rpa-menghemat-waktu$/)
    })

    test("unknown pages return 404", async ({ page }) => {
        for (const path of ["/xyz", "/id/halaman-tidak-ada", "/en/blog/rpa-menghemat-waktu", "/id/projects/tidak-ada"]) {
            const response = await page.goto(path)
            expect(response?.status(), path).toBe(404)
        }
    })
})

test.describe("home page", () => {
    test("renders one h1 with the display font", async ({ page }) => {
        await page.goto("/id")
        await expect(page.locator("html")).toHaveAttribute("lang", "id")
        const h1 = page.locator("h1")
        await expect(h1).toHaveCount(1)
        await expect(h1).toHaveText("Wendy Alfando")
        expect(await h1.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/playfair/i)
        expect(await page.locator("body").evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/geist/i)
    })

    test("language switch opens the English page", async ({ page }) => {
        await page.goto("/id")
        await page.getByRole("group", { name: "Pilih bahasa" }).getByRole("link", { name: /^en$/i }).click()
        await expect(page).toHaveURL(/\/en$/)
        await expect(page.locator("html")).toHaveAttribute("lang", "en")
        await expect(page.getByRole("heading", { level: 2, name: "Bridging business needs and technical teams" })).toBeVisible()
    })

    test("theme toggle switches between dark and light", async ({ page }) => {
        await page.goto("/id")
        await expect(page.locator("html")).toHaveClass(/dark/)
        await page.getByRole("button", { name: "Ganti tema terang/gelap" }).click()
        await expect(page.locator("html")).not.toHaveClass(/dark/)
    })

    test("hero photo is sharp on high-density screens", async ({ page }) => {
        await page.goto("/id")
        const photo = page.getByRole("img", { name: "Foto Wendy Alfando" })
        await expect(photo).toBeVisible()
        await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.currentSrc)).toContain("w=")
        // naturalWidth is density-corrected for srcset images, so read the width the browser actually requested
        const { requested, needed } = await photo.evaluate((el: HTMLImageElement) => ({
            requested: Number(new URL(el.currentSrc).searchParams.get("w")),
            needed: Math.round(el.getBoundingClientRect().width * window.devicePixelRatio),
        }))
        expect(requested).toBeGreaterThanOrEqual(needed)
    })

    test("SEO tags point at the right URLs", async ({ page }) => {
        await page.goto("/id")
        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
        expect(canonical).toMatch(/\/id$/)
        expect(canonical).not.toContain("portofolio-website-pi")
        await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en$/)
        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/)
        const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}")
        expect(jsonLd["@type"]).toBe("Person")
    })
})

test.describe("every page", () => {
    test("has no horizontal overflow", async ({ page }) => {
        for (const path of pages) {
            await page.goto(path)
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
            )
            expect(overflow, path).toBeLessThanOrEqual(0)
        }
    })

    test("gives every link and button an accessible name", async ({ page }) => {
        for (const path of pages) {
            await page.goto(path)
            const unnamed = await page.locator("a, button").evaluateAll((elements) =>
                elements
                    .filter((el) => !(el.textContent?.trim() || el.getAttribute("aria-label") || el.getAttribute("title")))
                    .map((el) => el.outerHTML.slice(0, 120)),
            )
            expect(unnamed, path).toEqual([])
        }
    })
})

test.describe("navigation", () => {
    test("header links lead back to home sections from a blog post", async ({ page, isMobile }) => {
        await page.goto("/id/blog/rpa-menghemat-waktu")
        if (isMobile) await page.getByRole("button", { name: "Buka menu" }).click()
        await page.getByRole("navigation", { name: "Navigasi utama" }).getByRole("link", { name: "Kontak" }).click()
        await expect(page).toHaveURL(/\/id#contact$/)
        await expect(page.locator("#contact")).toBeInViewport()
    })
})

test.describe("blog", () => {
    test("post renders its markdown properly", async ({ page }) => {
        await page.goto("/id/blog/rpa-menghemat-waktu")
        await expect(page.locator("h1")).toHaveCount(1)
        await expect(page.locator(".prose ol > li")).toHaveCount(6)
        await expect(page.locator(".prose p:empty")).toHaveCount(0)
        await expect(page.locator('.prose a[href="/id#contact"]')).toHaveCount(1)
    })

    test("English blog index explains the article language", async ({ page }) => {
        await page.goto("/en/blog")
        await expect(page.getByText("Articles are currently written in Indonesian.")).toBeVisible()
        await page.getByRole("link", { name: /Bagaimana RPA/ }).click()
        await expect(page).toHaveURL(/\/id\/blog\/rpa-menghemat-waktu$/)
    })
})

test.describe("motion", () => {
    const featuredMetric = "#projects article dl.grid dd"
    // Any key skips the splash screen, which otherwise covers the page for about 1.8 s
    const skipSplash = (page: Page) => page.keyboard.press("Escape")

    test("metrics show their final value when motion is reduced", async ({ page }) => {
        await page.goto("/id")
        await expect(page.locator(featuredMetric).first()).toHaveText("10×")
    })

    test.describe("with animations on", () => {
        test.use({ reducedMotion: "no-preference" })

        test("metrics count up to their real value once scrolled into view", async ({ page }) => {
            await page.goto("/id")
            const metric = page.locator(featuredMetric).first()
            // Below the fold it waits at zero, then counts up when it comes into view
            await expect(metric).toHaveText("0×")
            await metric.scrollIntoViewIfNeeded()
            await expect(metric).toHaveText("10×")
        })

        test("theme toggle still switches the theme while animating", async ({ page }) => {
            await page.goto("/id")
            await skipSplash(page)
            await expect(page.locator("html")).toHaveClass(/dark/)
            await page.getByRole("button", { name: "Ganti tema terang/gelap" }).click()
            await expect(page.locator("html")).not.toHaveClass(/dark/)
            await page.reload()
            await expect(page.locator("html")).not.toHaveClass(/dark/)
        })

        test("splash screen plays once per session", async ({ page }) => {
            // Freeze page timers so the splash's 3 s safety timeout can't hide it before we look;
            // its CSS fade-out still runs in real time
            await page.clock.install({ time: new Date("2026-01-01T08:00:00") })
            await page.clock.pauseAt(new Date("2026-01-01T08:00:05"))
            await page.goto("/id", { waitUntil: "domcontentloaded" })
            const splash = page.locator(".splash")
            await expect(splash).toHaveCSS("display", "grid")
            await expect(splash).toBeHidden({ timeout: 5000 })
            await page.reload()
            await expect(page.locator("html")).toHaveAttribute("data-splash", "seen")
            await expect(splash).toHaveCSS("display", "none")
        })

        test("typing effect cycles through the roles", async ({ page }) => {
            await page.goto("/id")
            const typed = page.locator("#hero-title").locator("xpath=preceding-sibling::p[1]").locator("span[aria-hidden]").first()
            // The text keeps changing; compare against whatever it shows first
            await expect(typed).not.toHaveText("")
            const first = (await typed.textContent()) ?? ""
            await expect(typed).not.toHaveText(first, { timeout: 8000 })
        })

        test("skill bars fill up once scrolled into view", async ({ page }) => {
            test.skip(skillsHidden, "the skills section is hidden for now")
            await page.goto("/id")
            const card = page.locator("#skills [data-armed]").first()
            const bar = card.locator(".skill-fill").first()
            expect(await bar.evaluate((el) => el.getBoundingClientRect().width)).toBe(0)
            await card.scrollIntoViewIfNeeded()
            await expect(card).toHaveAttribute("data-in-view", "true")
            await expect
                .poll(() => bar.evaluate((el) => el.getBoundingClientRect().width / el.parentElement!.getBoundingClientRect().width))
                .toBeGreaterThan(0.85)
        })

        test("case study cards tilt toward the mouse", async ({ page, isMobile }) => {
            test.skip(isMobile, "tilt is mouse-only")
            await page.goto("/id")
            await skipSplash(page)
            const card = page.locator("#projects .tilt-card").first()
            await card.scrollIntoViewIfNeeded()
            const box = (await card.boundingBox())!
            await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.2)
            await expect(card).toHaveAttribute("data-tilting", "true")
            // Pointer near the top-right corner: tilts back (positive X) and to the right (positive Y)
            const angle = (name: string) => card.evaluate((el, prop) => parseFloat(el.style.getPropertyValue(prop)), name)
            await expect.poll(() => angle("--rx")).toBeGreaterThan(1)
            await expect.poll(() => angle("--ry")).toBeGreaterThan(1)
        })

        test("custom cursor follows the mouse on desktop", async ({ page, isMobile }) => {
            test.skip(isMobile, "the cursor dot is for a mouse only")
            await page.goto("/id")
            // Keep moving until hydration has attached the listener (slow under heavy load)
            const dot = page.locator('div[data-visible="true"].fixed')
            await expect
                .poll(async () => {
                    await page.mouse.move(400 + Math.random() * 40, 300 + Math.random() * 40)
                    return dot.count()
                })
                .toBe(1)
        })
    })
})

test.describe("floating actions", () => {
    test("WhatsApp button pops in and back-to-top returns to the top", async ({ page }) => {
        await page.goto("/id")
        const whatsapp = page.getByRole("link", { name: "Chat via WhatsApp" })
        await expect(whatsapp).toBeVisible({ timeout: 6000 })
        const backToTop = page.getByRole("button", { name: "Kembali ke atas" })
        await expect(backToTop).toBeHidden()
        await page.locator("#education").scrollIntoViewIfNeeded()
        await expect(backToTop).toBeVisible()
        await backToTop.click()
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50)
    })

    test("skill bars are full when motion is reduced", async ({ page }) => {
        test.skip(skillsHidden, "the skills section is hidden for now")
        await page.goto("/id")
        const bar = page.locator("#skills .skill-fill").first()
        const ratio = await bar.evaluate((el) => el.getBoundingClientRect().width / el.parentElement!.getBoundingClientRect().width)
        expect(ratio).toBeGreaterThan(0.85)
    })
})

test.describe("contact form", () => {
    test("shows a confirmation after sending", async ({ page }) => {
        // Never hit the real Formspree endpoint from tests
        await page.route("https://formspree.io/**", (route) =>
            route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }),
        )
        await page.goto("/id")
        const form = page.locator("form")
        await form.getByLabel("Nama").fill("Tes Otomatis")
        await form.getByLabel("Email").fill("tes@example.com")
        await form.getByLabel("Pesan").fill("Halo, ini pesan dari tes Playwright.")
        await form.getByRole("button", { name: "Kirim pesan" }).click()
        await expect(form.getByRole("status")).toHaveText("Terima kasih! Pesan Anda sudah terkirim.")
    })

    test("shows an error when sending fails", async ({ page }) => {
        await page.route("https://formspree.io/**", (route) => route.fulfill({ status: 500, body: "" }))
        await page.goto("/en")
        const form = page.locator("form")
        await form.getByLabel("Name").fill("Automated Test")
        await form.getByLabel("Email").fill("test@example.com")
        await form.getByLabel("Message").fill("Hello, this is a Playwright test message.")
        await form.getByRole("button", { name: "Send message" }).click()
        await expect(form.getByRole("status")).toHaveText(/couldn't be sent/)
    })
})

test.describe("splash screen", () => {
    test.use({ reducedMotion: "no-preference" })

    test("any key skips it", async ({ page }) => {
        await page.goto("/id")
        await page.keyboard.press("Escape")
        await expect(page.locator("html")).toHaveAttribute("data-splash", "seen")
        await expect(page.locator(".splash")).toBeHidden()
    })
})

test.describe("projects", () => {
    test("feature InRecap with its process", async ({ page }) => {
        await page.goto("/id")
        const projects = page.locator("#projects")
        await expect(projects.getByRole("heading", { level: 3, name: /InRecap/ })).toBeVisible()
        await expect(projects.getByRole("list", { name: "Alur kerja" }).getByRole("listitem")).toHaveCount(5)
    })

    test("every project page is linked from the home page", async ({ page }) => {
        await page.goto("/id")
        const hrefs = await page
            .locator("#projects")
            .getByRole("link", { name: "Lihat detail project" })
            .evaluateAll((links) => links.map((link) => link.getAttribute("href")))
        expect(new Set(hrefs)).toEqual(new Set(projectSlugs.map((slug) => `/id/projects/${slug}`)))
    })

    test("hidden projects have no page", async ({ request }) => {
        for (const slug of hiddenProjects) {
            expect(projectSlugs).not.toContain(slug)
            expect((await request.get(`/id/projects/${slug}`)).status(), slug).toBe(404)
        }
    })

    test("a project page explains the work and labels its dummy screens", async ({ page }) => {
        await page.goto("/id/projects/ar-aging")
        await expect(page.locator("h1")).toHaveText("Monitoring AR aging")
        for (const heading of ["Masalahnya", "Yang saya kerjakan", "Cara kerjanya", "Tampilan", "Keputusan penting", "Hasil"]) {
            await expect(page.getByRole("heading", { level: 2, name: heading })).toBeVisible()
        }
        const screens = page.locator("figure [role=img]")
        await expect(screens).toHaveCount(2)
        for (const label of await screens.evaluateAll((items) => items.map((item) => item.getAttribute("aria-label")))) {
            expect(label?.length).toBeGreaterThan(20)
        }
        await expect(page.getByText("Data dummy").first()).toBeVisible()
    })

    test("the Pondo page links to the live app and shows its diagrams", async ({ page }) => {
        for (const [lang, site, diagram] of [
            ["id", "https://pondo.urusin.com/", "Flowchart Pondo"],
            ["en", "https://pondo.urusin.com/en/", "Pondo flowchart"],
        ]) {
            await page.goto(`/${lang}/projects/pondo`)
            await expect(page.locator(`main a[href="${site}"]`)).toBeVisible()
            await expect(page.locator("figure [role=img] svg")).toHaveCount(2)
            await expect(page.getByRole("img", { name: new RegExp(diagram) })).toBeVisible()
        }
        await page.goto("/id")
        await expect(page.locator("#projects").getByRole("heading", { level: 4, name: /^Pondo/ })).toBeVisible()
    })

    test("the platform page shows all six rebuilt screens and the current commit count", async ({ page }) => {
        await page.goto("/id/projects/rpa-platform")
        await expect(page.locator("figure [role=img]")).toHaveCount(6)
        await expect(page.getByText("±600", { exact: true })).toBeVisible()
    })

    test("the selected modules are named on the home page and explained on the platform page", async ({ page }) => {
        const [groups, translated] = (["id", "en"] as const).map((lang) => getProject(lang, "rpa-platform")?.modules ?? [])
        const shape = (list: typeof groups) => list.map((group) => group.items.map((item) => item.detailSlug ?? ""))
        expect(shape(translated)).toEqual(shape(groups))
        const modules = groups.flatMap((group) => group.items)
        const names = modules.map((item) => item.name)
        expect(names.length).toBeGreaterThan(0)

        await page.goto("/id")
        const panel = page.getByRole("region", { name: "Modul RPA pilihan" })
        await expect(panel.locator("li li")).toHaveText(names)
        await panel.getByRole("link", { name: "Lihat penjelasan tiap modul" }).click()
        await expect(page).toHaveURL(/\/id\/projects\/rpa-platform#modules-title$/)

        const section = page.getByRole("region", { name: "Modul pilihan" })
        await expect(section.locator("dt")).toHaveText(names)
        await expect(section.locator("dt + dd")).toHaveText(modules.map((item) => item.description))
        const linked = modules.flatMap((item) => (item.detailSlug ? [item.detailSlug] : []))
        expect(linked.length).toBeGreaterThan(0)
        for (const slug of linked) {
            expect(projectSlugs).toContain(slug)
            await expect(section.locator(`a[href="/id/projects/${slug}"]`)).toBeVisible()
        }
    })

    test("the InRecap page shows the real app screenshots", async ({ page }) => {
        await page.goto("/en/projects/inrecap")
        const shots = page.locator("section[aria-labelledby=shots-title] img")
        await expect(shots).toHaveCount(5)
        await shots.first().scrollIntoViewIfNeeded()
        await expect.poll(() => shots.first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    })

    test("automation cards fill the grid without gaps", async ({ page, isMobile }) => {
        test.skip(isMobile, "phones show one column")
        await page.goto("/id")
        const grid = page.locator("#projects > div > ul").first()
        const widths = await grid.locator(":scope > li").evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().width))
        const full = await grid.evaluate((el) => el.getBoundingClientRect().width)
        expect(widths).toHaveLength(5)
        // The analysis card spans both columns; the four after it pair up
        expect(widths[0]).toBeCloseTo(full, 0)
        for (const width of widths.slice(1)) expect(width).toBeLessThan(full / 2)
    })

    test("InRecap links to the live site and both app stores", async ({ page }) => {
        const links: Record<string, string[]> = {
            id: ["https://inrecap.inti-ai.com/id/"],
            en: ["https://inrecap.inti-ai.com/"],
        }
        for (const [lang, sites] of Object.entries(links)) {
            for (const path of [`/${lang}`, `/${lang}/projects/inrecap`]) {
                await page.goto(path)
                for (const href of [
                    ...sites,
                    "https://apps.apple.com/app/id6837185598",
                    "https://play.google.com/store/apps/details?id=id.co.uniaircargo.inrecap",
                ]) {
                    await expect(page.locator(`main a[href="${href}"]`), `${path} → ${href}`).toBeVisible()
                }
            }
        }
    })

    test("the language switch keeps the same project", async ({ page }) => {
        await page.goto("/id/projects/inrecap")
        await page.getByRole("group", { name: "Pilih bahasa" }).getByRole("link", { name: /^en$/i }).click()
        await expect(page).toHaveURL(/\/en\/projects\/inrecap$/)
        await expect(page.locator("h1")).toHaveText(/AI-powered meeting minutes/)
    })
})

test.describe("hidden sections", () => {
    test("leave no gap in the section numbers and no link in the menu", async ({ page, isMobile }) => {
        await page.goto("/id")
        const numbers = await page.locator("[data-section-number]").allTextContents()
        expect(numbers).toEqual(numbers.map((_, i) => String(i + 1).padStart(2, "0")))
        if (isMobile) await page.getByRole("button", { name: "Buka menu" }).click()
        const menu = page.getByRole("navigation", { name: "Navigasi utama" })
        for (const id of hiddenSections) {
            await expect(page.locator(`#${id}`)).toHaveCount(0)
            await expect(menu.locator(`a[href$="#${id}"]`)).toHaveCount(0)
        }
    })
})

test.describe("CV", () => {
    test("the online CV prints without the site chrome", async ({ page }) => {
        await page.goto("/en/cv")
        await expect(page.getByRole("heading", { level: 1, name: "Wendy Alfando" })).toBeVisible()
        for (const section of ["Summary", "Experience", "Selected projects", "Education", "Skills"]) {
            await expect(page.getByRole("heading", { level: 2, name: section })).toBeVisible()
        }
        await page.emulateMedia({ media: "print" })
        await expect(page.locator("header.sticky")).toBeHidden()
        await expect(page.locator("footer").last()).toBeHidden()
    })

    test("PDF downloads exist and the old CV link redirects", async ({ page, request }) => {
        await page.goto("/id")
        const href = await page.getByRole("link", { name: "Unduh CV" }).first().getAttribute("href")
        expect(href).toBe("/cv/Wendy-Alfando-CV-ID.pdf")
        for (const path of ["/cv/Wendy-Alfando-CV-ID.pdf", "/cv/Wendy-Alfando-CV-EN.pdf", "/CV_Wendy_Alfando.pdf"]) {
            const response = await request.get(path)
            expect(response.status(), path).toBe(200)
            expect(response.headers()["content-type"], path).toContain("application/pdf")
        }
    })
})
