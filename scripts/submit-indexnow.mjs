/**
 * @file scripts/submit-indexnow.mjs
 * @description Submits canonical URLs of Shree Keshar Fabrication Works to IndexNow
 * (Microsoft Bing, Yandex, Seznam.cz, Naver, Yep — also feeds Microsoft Copilot & Bing-powered AI search).
 * Run AFTER deploying the updated dist/ so https://www.shreekesharfabrication.in/<key>.txt is live!
 *
 * Usage:
 *   npm run indexnow
 *   node scripts/submit-indexnow.mjs /services /gallery
 */

import { SITE_HOST, SITE_URL, INDEXNOW_KEY, ROUTES } from "../src/data/seoData.js"

const cliPaths = process.argv.slice(2).filter(Boolean)
const urlList =
  cliPaths.length > 0
    ? cliPaths.map((p) => {
        if (p.startsWith("http://") || p.startsWith("https://")) return p
        return `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`
      })
    : ROUTES.map((r) => (r.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${r.path}`))

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList,
}

console.log("Submitting URLs to IndexNow:", payload.urlList)

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
})

const text = await res.text()
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`)
if (text) console.log("Body:", text)

if (res.status === 200 || res.status === 202) {
  console.log("SUCCESS: URLs accepted by IndexNow (shared with Bing & participating search engines).")
} else {
  console.error(
    "FAILED: Check that " +
      payload.keyLocation +
      " is deployed live and returns HTTP 200 with exact key text."
  )
  process.exitCode = 1
}
