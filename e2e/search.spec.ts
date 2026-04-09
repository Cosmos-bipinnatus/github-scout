import { test, expect } from '@playwright/test'

// This is our robot friend taking a test drive of our real website!
test('searches for a GitHub user and shows their photo', async ({ page }) => {
  // 1. The robot goes to our local website
  await page.goto('/')

  // 2. The robot finds the input box and types 'octocat' (the GitHub mascot!)
  await page.fill('input[type="text"]', 'octocat')

  // 3. The robot clicks the Search button
  await page.click('button')

  // 4. The robot waits for the photo to appear and checks if it's there!
  const photo = page.locator('.photo-box img')
  await expect(photo).toBeVisible()
})