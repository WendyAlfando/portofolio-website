// Exports the printable CV pages (/id/cv and /en/cv) to PDF in public/cv/, so the downloadable CV always
// matches the site content. Run after `npm run build`. Uses the Edge (or Chrome) already installed on the
// machine; set PW_CHANNEL=chrome to use Chrome instead.
import { spawn, execSync } from "node:child_process"
import { mkdirSync } from "node:fs"
import { chromium } from "@playwright/test"

const port = Number(process.env.PORT ?? 3150)
const base = `http://localhost:${port}`
const outDir = "public/cv"

const server = spawn("npx", ["next", "start", "-p", String(port)], { shell: true, stdio: "ignore" })
const stopServer = () => {
    if (process.platform === "win32") execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" })
    else server.kill()
}

async function waitForServer() {
    for (let attempt = 0; attempt < 60; attempt++) {
        try {
            const response = await fetch(`${base}/id/cv`)
            if (response.ok) return
        } catch {
            // not up yet
        }
        await new Promise((resolve) => setTimeout(resolve, 500))
    }
    throw new Error(`Server did not start on ${base}`)
}

try {
    await waitForServer()
    mkdirSync(outDir, { recursive: true })
    const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "msedge" })
    const page = await browser.newPage()
    await page.emulateMedia({ media: "print", reducedMotion: "reduce" })
    for (const lang of ["id", "en"]) {
        await page.goto(`${base}/${lang}/cv`, { waitUntil: "networkidle" })
        const file = `${outDir}/Wendy-Alfando-CV-${lang.toUpperCase()}.pdf`
        await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true })
        console.log(`saved ${file}`)
    }
    await browser.close()
} finally {
    stopServer()
}
