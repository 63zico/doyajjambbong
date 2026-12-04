# DOYA daily SEO publishing

Workspace: `/Users/jangjinwoo/Documents/ChatGPT/doyajjambbong 2`.
Source branch: `codex/seo-autopublish` at `63zico/doyajjambbong`.
Production domain: https://doyajjambbong.com . Its Cloudflare Worker proxy points to the **cloudflare-migration-preview** branch alias of Pages project **doya-jjambbong-website**. Despite its name, publishing to this alias changes the live domain. Do not switch the proxy, DNS or Pages branch.

## Daily process (09:00 Asia/Ho_Chi_Minh)

1. Read this file and git status. Do not overwrite other work. Inventory with `npm run seo:inventory`. Read the relevant existing blog articles AND menu/landing pages, not only titles.
2. Compare the live menu/location pages with `lib/site.ts`, `data/menu-details.ts` and current menu data. Facts in old source may be stale. Unresolved conflicts mean omit the claim or skip publishing. Never invent prices, reviews, portions, distances, discounts, stock, vegan/allergen safety, health benefits or ranking data.
3. Prefer improving an existing article for the same intent. At most ONE new article per day and THREE in any trailing seven local dates (including initial setup). Vietnamese first; Korean/English when a distinct audience need warrants it. No automatic five-language multiplication. Skip a new article when no useful, sourced gap exists. Do not change original publication dates to suggest freshness.
4. Use Search Console only when authenticated access/export is actually available. It is NOT connected in this initial setup. Without it, identify ideas as editorial hypotheses and do not claim search volume, impressions, clicks or rankings. Never scrape Google results for rank tracking.
5. New articles are JSON objects in `content/seo/published.json` matching BlogPost in `data/blog.ts`. Use approved existing local images. Include useful internal `relatedLinks` to the actual menu/order pages. No HTML/JS. Keep original blog array and URLs intact. Any legacy article improvement belongs in `data/blog.ts` with a reason recorded in the run log.
6. Add a record to `content/seo/evidence.json` for each new article: key (`locale/slug`), distinct intent, novelty against all existing content, exact sources, verifiedAt, status `verified`, limitations. Re-read source evidence before marking verified. Automated structural checks do NOT prove factual accuracy or semantic uniqueness; perform an editorial review.
7. Run `node scripts/seo/publish.cjs` for validation, tests, complete build, route/sitemap/internal link checks. If anything fails, fix it or leave a draft unintegrated. For deployment use `node scripts/seo/publish.cjs --deploy`; this repeats gates, publishes to the EXISTING live alias and checks public article URLs. Do not deploy if no publishable change. Do not delete or redirect legacy pages without a specific migration plan.
8. Record local date, action, evidence, validation and deployed URL in `content/seo/runs.md`. Check live article, blog index, sitemap, canonical, and image. If deployment status is uncertain, inspect it before retrying. Commit only task files and push the source branch to origin after verification. Never force push. Report factual outcome and unresolved issues in Korean.

## Runtime requirements

This is a Codex local heartbeat, not a hosted always-on content service. It needs the local computer/app and workspace available plus valid GitHub/Cloudflare login. No separate generative AI API key is required: the scheduled Codex run writes and reviews the article. Cloudflare OAuth expiry, network issues or unavailable local execution may prevent a run; report failures without claiming publication. A future server-only scheduler needs separate runtime and credentials; none are fabricated here.

Use `npm ci --ignore-scripts` to restore project dependencies. Deployment uses pinned `npx wrangler@4.127.0` and the user's existing OAuth session. Never copy credentials into source, automation prompts or logs.

## Rollback

The initial prior deployment was `4688bb2c-5d47-4541-89e5-4267e9cb3632` (source c3fcca4). Keep current and previous verified deployment URLs in runs.md. Revert the relevant source change, rebuild and deploy the same branch alias to roll back; do not alter DNS. Do not retry a failed upload blindly.
