import { execSync } from "node:child_process"
import { expect, test as setup } from "@playwright/test"

export const E2E_EMAIL = process.env.E2E_EMAIL ?? "e2e@example.test"
export const E2E_PASSWORD = process.env.E2E_PASSWORD ?? "e2e-smoke-password"

// Users live in the API, so artisan runs there. Locally it runs through Sail;
// CI sets E2E_API_DIR and E2E_ARTISAN="php artisan".
const API_DIR = process.env.E2E_API_DIR ?? "../api.developers.black.co.ke"
const ARTISAN = process.env.E2E_ARTISAN ?? "./vendor/bin/sail artisan"

setup("signs in the smoke test user", async ({ page }) => {
	// Creates the user, or resets its password, so a fresh database works too.
	execSync(
		`${ARTISAN} tinker --execute '${[
			"App\\Models\\User::query()",
			`->updateOrCreate(["email" => "${E2E_EMAIL}"], [`,
			'"name" => "E2E Smoke Test",',
			'"email_verified_at" => now(),',
			`"password" => Illuminate\\Support\\Facades\\Hash::make("${E2E_PASSWORD}"),`,
			"]);",
		].join(" ")}'`,
		{ cwd: API_DIR, stdio: "inherit" }
	)

	await page.goto("/login")
	await page
		.locator('input[name="email"]')
		.fill(E2E_EMAIL)
	await page
		.locator('input[name="password"]')
		.fill(E2E_PASSWORD)
	await page
		.getByRole("button", { name: /log in/i })
		.click()

	await expect(page).toHaveURL(/\/dashboard/, { timeout: 30_000 })

	await page
		.context()
		.storageState({ path: "tests/e2e/.auth/user.json" })
})
