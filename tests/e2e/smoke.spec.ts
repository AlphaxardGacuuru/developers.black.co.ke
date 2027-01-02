import { expect, test } from "@playwright/test"
import type { Page } from "@playwright/test"

const PAGES = [
	"/dashboard",
	"/clients",
	"/invoices",
	"/recurring-invoices",
	"/recurring-invoices/create",
	"/payments",
	"/credit-notes",
	"/deductions",
	"/settings/profile",
	"/settings/security",
	"/settings/appearance",
]

/** Collects uncaught errors and console errors while a page is open. */
function watchErrors(page: Page): string[] {
	const errors: string[] = []

	page.on("pageerror", (error) => errors.push(error.message))
	page.on("console", (message) => {
		if (message.type() === "error") {
			errors.push(message.text())
		}
	})

	return errors
}

/** The signed-in layout mounted, so the screen isn't blank or stuck loading. */
async function expectAppRendered(page: Page) {
	await expect(page.locator("main").first()).toBeVisible({ timeout: 30_000 })
}

for (const path of PAGES) {
	test(`${path} opens without errors and fits the phone screen`, async ({ page }) => {
		const errors = watchErrors(page)

		await page.goto(path)
		await expectAppRendered(page)
		await expect(page).toHaveURL(new RegExp(`${path}$`))
		await expect(page.locator("nav.max-w-md")).toBeVisible()
		await page.waitForLoadState("networkidle")

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth
		)

		expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(0)
		expect(errors).toEqual([])
	})
}

test("the bottom nav moves between pages", async ({ page }) => {
	await page.goto("/dashboard")
	await expectAppRendered(page)

	const bottomNav = page.locator("nav.max-w-md")

	await bottomNav
		.getByRole("link", { name: "Invoices" })
		.click()
	await expect(page).toHaveURL(/\/invoices$/)

	await bottomNav
		.getByRole("link", { name: "Clients" })
		.click()
	await expect(page).toHaveURL(/\/clients$/)
})

test("signed out visitors are sent to the login page", async ({ browser }) => {
	const context = await browser.newContext({ storageState: { cookies: [], origins: [] } })
	const page = await context.newPage()

	await page.goto("/dashboard")
	await expect(page).toHaveURL(/\/login/, { timeout: 30_000 })

	await context.close()
})

test("the app still opens offline once the service worker has it", async ({ page, context }) => {
	await page.goto("/dashboard")
	await expectAppRendered(page)

	// next-pwa only builds the service worker for `next build`, so there's
	// nothing to test against `npm run dev`.
	const hasServiceWorker = await page.evaluate(() =>
		navigator.serviceWorker
			.getRegistration()
			.then((registration) => !!registration)
	)

	test.skip(!hasServiceWorker, "needs `next build && next start`, not `npm run dev`")

	await page.evaluate(() => navigator.serviceWorker.ready)
	// Load once under the service worker's control so it caches the page.
	await page.reload()
	await expectAppRendered(page)

	await context.setOffline(true)
	await page.reload()
	await expectAppRendered(page)
	await context.setOffline(false)
})
