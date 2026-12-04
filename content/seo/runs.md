# SEO run log

## 2026-12-04 — Initial setup

- Baseline: GitHub c3fcca4, 117 existing posts; source copied to isolated `codex/seo-autopublish` branch. Original sibling working tree left untouched.
- Existing Cloudflare static-export adaptations retained so the existing live Pages deployment remains compatible.
- Added Vietnamese comparison guide for tangsuyuk versus kkanpunggi. Claims checked against both source menu descriptions and live menu pages (HTTP 200 via curl). No ranking/volume/price claim.
- New article: https://doyajjambbong.com/vi/blog/tangsuyuk-va-kkanpunggi-khac-nhau-the-nao
- Checks: content validation, five gate tests, ESLint, production build (266 pages), all 118 blog routes in sitemap, article internal links resolve to built pages.
- Daily local heartbeat `seo`: active, 09:00 Asia/Ho_Chi_Minh; first scheduled daily run 2026-12-05. Maximum one new article/day and three/seven days. Updates/skips on other days.
- Search Console: not connected. Search performance selection remains unavailable.
- Deployment: succeeded, https://fd2e7e2f.doya-jjambbong-website.pages.dev . Live custom-domain article, canonical, blog index, sitemap, robots.txt and article image all verified. Previous deployment: https://4688bb2c.doya-jjambbong-website.pages.dev .
