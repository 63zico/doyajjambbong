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

## 2026-12-04 — Multilingual operating policy

- User delegated the optimal language/cadence choice. Daily 09:00 local heartbeat retained; new content now limited to one topic/day and two topics/trailing seven days, with Monday/Thursday as the planning default and no bulk catch-up.
- Shared practical topics target vi/ko/en/zh/ja; audience-specific subsets require an explicit reason. Five translations count as one topic. New groups require complete targetLocales and recorded translation review. Existing first Vietnamese comparison is prioritized for a future translation pass; no translations were generated in this configuration change.
- Corrected x-default fallback to use a real alternate URL when Vietnamese is unavailable.
- Validation: seven tests, lint, production build, and all 1,110 sitemap language links resolve to built pages.

## 2026-12-05 — Scheduled technical check

- Non-publication day: performed technical maintenance; no new topic or translation published and no deployment triggered.
- Content validation: 118 posts, zero errors. All seven validation tests passed.
- Live HTTP checks passed for the existing comparison article, Vietnamese/Korean blog indexes, sitemap, robots.txt and article image. Article self-canonical and sitemap inclusion confirmed.
- Search Console remains unconnected; no ranking or indexing-status claims made. Five-language expansion remains pending, with the existing comparison the first priority for a content pass.

## 2026-12-05 — User-requested Korean restaurant keyword update

- Improved existing Korean article ho-chi-minh-korean-restaurant-doya-jjambbong for 호치민 한식당; retained URL, original date and language group. No new topic created.
- Replaced SEO-facing copy with practical menu selection/location/order guidance, removed unverified free-delivery radius, added Korean menu/contact/delivery links. Live Korean menu and location pages returned 200 and confirmed address/phone.
- Seven tests, lint and 266-page build passed. Deployment https://3cdb71b4.doya-jjambbong-website.pages.dev succeeded; updated title and menu link verified on public domain. Search Console not connected; no ranking claim.

## 2026-12-06 — Scheduled multilingual technical audit

- Content validation passed: 118 posts, no structural errors. No content edits or deployment today.
- Attempted public fetch/canonical/reciprocal hreflang audit across all 118 blog URLs. Successfully fetched pages showed no canonical or alternate-link mismatch; a substantial subset of concurrent requests failed at transport level. This is an incomplete audit, not evidence of missing pages or Google indexing failure.
- Sequential recheck of /ko/blog/ho-chi-minh-jjambbong-district-1 returned HTTP 200 after its initial fetch failure. Direct Pages alias probe timed out. Avoided further bulk requests and did not modify routing or deploy on this evidence.
- Five-language comparison expansion remains pending. Search Console remains unconnected. No search performance claim or user action required from this transient observation.

## 2026-12-07 — Completed five-language comparison

- Rechecked live Vietnamese tangsuyuk/kkanpunggi menu pages against source descriptions: pork/sweet-and-sour versus chicken/spicy garlic confirmed.
- Expanded existing comparison into Korean, English, Simplified Chinese and Japanese; preserved Vietnamese URL and 2026-12-04 date. New translations dated 2026-12-07. One topic, no new competing subject.
- Reviewed localized meaning, meat/sauce facts, ordering cautions and links; complete vi/ko/en/zh/ja group and evidence recorded. No prices, portions, availability or search metrics invented.
- Seven tests, lint, 270-page build and route/link gates passed. Deployed https://c6aa0fde.doya-jjambbong-website.pages.dev . All five public pages/self-canonicals, reciprocal language links, blog indexes, sitemap inclusion and image verified.
- Search Console remains unconnected; no indexing or ranking claim.

## 2026-12-08 — Localized comparison labels

- User confirmed proceeding. Refined Korean, English, Simplified Chinese and Japanese comparison keywords from generic labels to specific localized dish/comparison phrases. Vietnamese unchanged. No new article, publication-date change or factual menu claim.
- These labels appear in the sidebar and metadata; no search-ranking benefit or keyword volume is claimed. Search Console remains unavailable.
- Seven tests, lint and 270-page build passed. Deployment https://9eb23922.doya-jjambbong-website.pages.dev succeeded. All five public article URLs/self-canonicals verified by publisher; localized phrases and menu link presence independently checked.

## 2026-12-09 — Post-publication multilingual verification

- No duplicate run found; clean working tree at start. Non-publication day: no new factual evidence or content change warranted a deployment.
- Content validation passed for 122 posts. Sequential live checks passed for all five comparison pages, their self-canonicals, reciprocal language alternates, locale blog-index inclusion, sitemap inclusion and JPEG image.
- Preserved original dates and URLs; no artificial freshness update. Search Console remains unconnected, so indexing and search performance were not measured.

## 2026-12-10 — Existing English delivery guides improved

- Reviewed overlapping English delivery articles; chose improvement instead of a competing new topic. Replaced search-keyword commentary in both with practical address, delivery-fee/timing confirmation and hotel handoff guidance. Added English menu/order/location links. Original dates, routes and existing alternate groups preserved.
- Existing official English delivery page fetched successfully and contact number confirmed. No new delivery service, fee, timing or hotel-room delivery promise added. Existing delivery policy text outside these paragraphs was not independently revalidated.
- Seven tests, lint, 270-page build passed. Deployment https://573b6251.doya-jjambbong-website.pages.dev succeeded. Both changed public pages, canonical URLs and new paragraph/link presence verified. Search Console remains unconnected; no ranking claim.

## 2026-12-12 — Delivery-guide post-publication checks

- Clean working tree; no duplicate run for today. Content validation passed for 122 posts.
- Both English delivery articles return successfully, preserve self-canonical URLs, display the December 10 practical-ordering update, and appear in the live blog index and sitemap. Their menu, delivery and location destination pages also return successfully.
- No content changes, new topic, translation or deployment performed. No fresh source material was established for a new article. Search Console remains unconnected; availability checks do not establish Google indexing or ranking.

## 2026-12-13 — Sitemap and multilingual discovery checks

- Clean working tree; no earlier entry for today. Content validation passed for all 122 posts.
- Live sitemap parsed successfully: 263 unique URLs, all on the expected domain. robots.txt references the correct sitemap. All five language blog indexes returned successfully and contain the comparison article.
- No new article, translation, content edit or deployment. This was a discovery/availability check only, not an indexing or rankings measurement; Search Console remains unconnected.

## 2026-12-14 — Korean spicy-noodle guide cleanup

- Reviewed existing Korean topic inventory and spicy-noodle article. Improved that URL rather than adding an overlapping subject; no new topic published.
- Replaced SEO-facing introduction and search-keyword paragraphs with practical food-choice/location guidance, removed speculative free-delivery wording, and added Korean menu/seafood-noodle/contact links. Original date and alternate group preserved.
- Current Korean menu fetched successfully. No new price, hours, availability or ranking claims introduced; unchanged menu descriptions were not a full ingredient audit.
- Seven tests, lint, 270-page build passed. Deployment https://525af567.doya-jjambbong-website.pages.dev succeeded. Public updated title and menu-link presence verified; publisher verified existing automated articles. Search Console remains unconnected.

## 2026-12-15 — Korean guide post-publication verification

- Clean working tree; no duplicate run. Content validation passed for 122 posts.
- Verified December 14 Korean spicy-noodle guide update on public domain, self-canonical, Korean blog index and sitemap inclusion. All three linked destinations (menu, seafood jjambbong and location) returned successfully.
- No new content, translations, date changes or deployment today. Search Console remains unconnected; no ranking or indexing conclusion follows from these HTTP checks.

## 2026-12-17 — New rice-dish comparison in five languages

- Clean working tree and no duplicate run. Thursday publication: one new topic, five language pages (vi/ko/en/zh/ja); one new topic within the last seven local dates, within both limits.
- Reviewed the 122-post inventory, existing mentions in tourist/delivery/restaurant guides and menu/landing content. Chose a distinct comparison of shrimp fried rice with bulgogi japchae rice: fried rice with shrimp/egg/vegetables and jajang sauce versus rice with beef bulgogi/glass noodles/vegetables. Existing articles only mention these as options; no dedicated comparison existed.
- Reconfirmed descriptions on live English and Vietnamese menus against data/menu.ts. Reviewed all five versions for matching ingredients, natural wording, local links and ordering caveats. No price, portion count, availability, ingredient-adjustment guarantee or ranking claim added. Original articles and dates retained.
- Content validation passed for 127 posts, seven tests and lint passed, 275 static pages built. Deployment: https://be1e9139.doya-jjambbong-website.pages.dev . Previous verified deployment: https://525af567.doya-jjambbong-website.pages.dev . Existing project/branch alias retained; no DNS, proxy or cloud-runtime changes.
- All five public /{locale}/blog/shrimp-fried-rice-vs-bulgogi-japchae-rice pages verified with self-canonical, reciprocal five-language alternates, live Vietnamese x-default, locale blog-index inclusion, sitemap inclusion and both menu/contact link destinations. JPEG verified; sitemap contains 268 unique URLs.
- Search Console remains unconnected; Google indexing, impressions, clicks and rankings were not measured. Public menu evidence is not a kitchen ingredient audit.

## 2026-12-18 — Rice comparison post-publication verification

- Clean working tree and no duplicate run. Friday maintenance check after yesterday's one-topic, five-language publication; no new content or deployment warranted by this check.
- Content validation passed for 127 posts. All five live rice-comparison pages passed self-canonical, reciprocal language alternates, Vietnamese x-default, localized blog-index and sitemap inclusion checks. Both menu/contact destinations in each language returned successfully; article JPEG verified. Sitemap remains at 268 unique URLs.
- No new topic, translation, content edit or publication-date change. Search Console remains unconnected; these availability checks do not establish Google indexing or ranking.

## 2026-12-19 — 방문 가이드 공개 상태 점검

- 당일 중복 기록과 작업 트리 변경 없음. 게시물 127개 검사 통과. 5개 언어 방문 가이드의 8개 항목, 월요일 마감 표기, 자기 canonical, 상호 hreflang, 베트남어 x-default, 사이트맵 수록을 확인했다. 메뉴 사진 5개와 언어별 블로그 목록의 밥 메뉴 비교 글 링크도 정상이다.
- 기존 배포 https://44a8c3a6.doya-jjambbong-website.pages.dev 유지. 직전 가이드 배포 https://b8dbd280.doya-jjambbong-website.pages.dev . 신규 발행 및 재배포 없음. Search Console 미연결로 색인과 순위는 확인하지 않았다.

### 2026-12-19 — 영업시간 검색 정보 보완

- 12월 18일에 실제 본문이 변경된 글 16개의 원 발행일을 유지하고 수정일과 사이트맵을 교정했다. 5개 언어 FAQ와 구조화 데이터에 현지 영업시간을 추가했다. 배포 https://8868ef41.doya-jjambbong-website.pages.dev 후 공개 글 16개와 FAQ 5개 검증 완료.
- 외부 검색 결과 /ko/branches 및 /en 에서 전날 수집된 03:30 표기가 남아 있었다. 공개 사이트에서는 종전 시간 미검출. 매일 운영 절차에 검색 문구 대조 추가. 이 기록 시점에 서치콘솔 제출 미확인.

### 2026-12-19 — Search Console 수동 제출 확인

- 로그인된 도메인 속성에서 https://doyajjambbong.com/sitemap.xml 재제출 성공. /, /vi, /ko, /en, /ko/branches, /ko/korean-chinese-food-ho-chi-minh, /ko/faq 총 7개 URL의 우선 수집 대기열 등록을 각각 확인했다. 동일 URL 재요청은 생략한다.
- /ko의 9월 2일 수집 기록에는 X-Robots-Tag noindex가 있었으나 현재 7개 URL 직접 요청은 모두 HTTP 200이고 응답 헤더와 본문에서 noindex가 검출되지 않았다. /vi는 검사 시 이미 색인 상태였다. 새 색인 및 검색 문구 갱신은 미확인이다. 이번 브라우저 로그인은 상시 API 연결을 의미하지 않는다.

## 2026-12-20 — 영업시간 검색 결과 대조

- 127개 글 검사 통과. 외부 검색에서 /en/visit-guide(당일 수집)는 현재 시간표가 보이지만 /ko(3일 전 수집), /ko/korean-chinese-food-ho-chi-minh(2일 전 수집)는 03:30 표기가 남아 있다. 검색 결과 전체 갱신 및 구글 재색인 완료 여부는 미확인.
- 공개 한국어·영어 7개 페이지에서 현재 시간표, 자기 canonical, 사이트맵 수록 확인. 한국어 홈 언어 링크와 x-default, 양 언어 FAQ 구조화 데이터, 한국어 블로그 목록 및 볶음밥 JPEG 확인. 일시적 연결 지연 후 재시도 성공. 중복 색인 요청, 신규 글, 재배포 없음.

## 2026-12-21 — 만두 비교 글 배포 인증 실패 (예약 실행일 기준)

- 127개 글과 기존 짜장면 조합 글, 5개 언어 공개 메뉴를 대조해 물만두 20개와 군만두 4·8개를 나누는 방법을 작성했다. 7개 테스트, 린트 및 285페이지 빌드 통과 후 업로드 전 Wrangler OAuth 만료 및 갱신 실패를 확인했다. 신규 한국어 URL 404, 블로그·사이트맵·이미지 200. 새 글의 공개 언어 링크 검증은 불가했다.
- 공개 목록을 복구하고 content/seo/drafts/mandu.json에만 5개 언어 원고와 근거를 보관했다. 인증 복구 후 실제 발행일로 교정하고 메뉴·발행 한도 재확인 후 배포할 것. 기존 127개 글 검사 정상. 기기 날짜는 12월 22일로 예약일과 달랐다.
- /ko 검색 문구(5일 전 수집)에는 03:30 잔존, /en/visit-guide(2일 전 수집)는 새 시간표 표시. 두 공개 페이지와 한·영 FAQ는 새 시간표 정상. 재색인 완료 미확인.

## 2026-12-22 — 인증 및 공개 페이지 재점검

- 직전 예약분이 오늘 실행된 기록을 확인했다. Wrangler 인증 만료가 계속되어 만두 글은 초안으로 유지했고 배포를 반복하지 않았다. 기존 127개 글 검사 정상.
- 검색 문구는 /ko(5일 전 수집)에 03:30 잔존, /en/visit-guide(2일 전 수집)는 새 시간표로 변화 없음. 공개 두 페이지와 한·영 FAQ의 영업시간은 정상이다. 한국어 밥 비교 글의 canonical, 언어 태그, 블로그와 사이트맵 수록 및 JPEG 확인. 재색인 완료 미확인.

## 2026-12-23 — 물만두·군만두 비교 글 보충 발행

- Wrangler 로그인 복구 확인. 5개 공개 메뉴에서 물만두 20개와 군만두 4개·8개를 재확인하고 월요일 보류 원고를 오늘 날짜로 발행했다. 오늘 1주제, 최근 7일 2주제. 기존 짜장면 조합 글과 달리 개수 표기와 나눠 먹는 계산을 안내한다.
- 테스트·린트·빌드 통과. https://4d31ce7f.doya-jjambbong-website.pages.dev 배포 후 5개 언어 boiled-vs-fried-mandu 글, 블로그, 사이트맵, 자기 canonical, 상호 언어 링크, 베트남어 x-default, 메뉴·위치 링크 및 JPEG 확인. 직전 배포 https://8868ef41.doya-jjambbong-website.pages.dev .
- /zh/signature-jjambbong 검색 문구(5일 전 수집)는 03:30 잔존, /en/visit-guide(3일 전 수집)는 새 시간표. 실제 두 페이지와 한국어 홈 및 한·영 FAQ에는 새 시간표가 표시된다. 검색 색인 갱신 완료 여부는 미확인.

## 2026-12-24 — 칠리새우와 크림새우 비교

- 기존 132개 글 중 새우볶음밥 비교 및 여행객 메뉴 소개와 구별되는 소스 선택과 공통 고명 안내를 5개 언어로 발행했다. 오늘 1주제, 12월 18~24일 2주제. 공개 메뉴 5종과 data/menu.ts, 현지화 자료를 확인했고 참깨와 아몬드는 영어와 베트남어 메뉴에서 교차 확인했다.
- 검사·테스트·린트·빌드 통과. https://98213de1.doya-jjambbong-website.pages.dev 배포 후 공개 글 5개, 블로그 목록, 사이트맵, 자기 canonical, 상호 hreflang, 베트남어 x-default, 메뉴·위치 링크와 사진 확인. 직전 배포 https://4d31ce7f.doya-jjambbong-website.pages.dev .
- 검색 문구 /zh/signature-jjambbong(6일 전 수집)는 03:30 잔존, /en/visit-guide(전날 수집)는 현재 시간표. 실제 두 페이지와 한·영 FAQ는 현재 시간표. 신규 글의 구글 색인과 순위는 미확인.

## 2026-12-25 — 새우 비교 글 발행 후 점검

- 중복 실행 없음. 12월 19~25일 신규 2주제로 한도 도달. 137개 글 검사 통과. 새우 비교 글 5개 언어의 실제 URL, 자기 canonical, 상호 hreflang, 베트남어 x-default, 블로그 목록과 사이트맵 수록, JPEG 확인. 신규 발행과 재배포 없음.
- 외부 검색에서 /zh/signature-jjambbong(지난주 수집)은 03:30 잔존, /en/visit-guide(전날 수집)는 새 시간표. 공개 두 페이지와 한·영 FAQ의 구조화 데이터는 현재 시간표로 일치했다. 구글 재색인 완료 여부는 미확인.

## 2026-12-26 — 최근 두 주제와 영업시간 확인

- 12월 20~26일 만두와 새우 비교 2주제로 발행 한도 도달. 전체 137개 글 검사 통과. 최근 10개 공개 페이지의 자기 canonical, 상호 언어 링크, 베트남어 x-default, 블로그·사이트맵 수록과 사진 2장을 확인했다. 신규 발행이나 배포 없음.
- /zh/signature-jjambbong 검색 문구(지난주 수집)에는 03:30이 남아 있고 /en/visit-guide(오늘 수집)는 현재 시간표다. 실제 두 페이지와 한·영 FAQ는 현재 시간표와 일치했다. 구글 재색인 완료 여부는 확인하지 못했다.

## 2026-12-27 — 일요일 공개 페이지 확인

- 12월 21~27일 신규 주제 2개로 한도 도달. 신규 글과 재배포 없음. 137개 글 검사 통과. 한 차례 응답 지연 후 재시도해 최근 10개 글의 canonical, 상호 언어 링크, x-default, 블로그·사이트맵 수록 및 JPEG 2개를 확인했다.
- 검색 문구는 /zh/signature-jjambbong(지난주 수집)에 03:30 잔존, /en/visit-guide(전날 수집)는 현재 시간표다. 공개 두 페이지와 한·영 FAQ의 영업시간은 정상이다. 구글 재색인 완료 여부는 미확인.

## 2026-12-28 — 월요일 발행 한도 확인

- 12월 22~28일에 만두(23일)와 새우(24일) 두 주제를 발행해 오늘은 추가 배포하지 않았다. 30일부터 보충 발행 가능. 137개 글 검사 통과. 일시적 전송 지연 후 재시도하여 최근 10개 글의 canonical, 상호 언어 링크, x-default, 블로그·사이트맵 수록과 사진 2장을 확인했다.
- /zh/signature-jjambbong 검색 문구(지난주 수집)에 03:30 잔존. /en/visit-guide(오늘 수집)는 현재 시간표. 실제 두 페이지와 한·영 FAQ의 영업시간 정보 정상. 검색 색인 갱신 완료 여부 미확인.

## 2026-12-29 — 주간 한도 및 공개 정보 점검

- 12월 23~29일 만두와 새우 2주제로 한도 도달. 오늘 신규 발행·배포 없음. 137개 글 검사 통과. 전송 지연 2건은 재시도 후 정상 응답. 최근 10개 글의 자기 canonical, 상호 언어 링크, x-default, 블로그·사이트맵 수록과 사진 2장 확인.
- /zh/signature-jjambbong 검색 문구(지난주 수집)는 여전히 03:30, /en/visit-guide(오늘 수집)는 현재 시간표. 두 실제 페이지와 한·영 FAQ의 영업시간은 정상이다. 구글 재색인 완료 여부 미확인.

## 2026-12-30 — 간짜장 주문과 소스 비비는 법

- 월요일 보충 발행 1주제, 12월 24~30일 합계 2주제. 기존 137개 글과 짜장면 소개·조합 안내를 대조했다. 5개 언어 메뉴와 data/menu.ts에서 간짜장 별도 소스 및 메뉴명을 확인하고 베트남어 주문 문장과 비비는 요령을 추가했다.
- 테스트·린트·빌드 통과. https://cf2d3973.doya-jjambbong-website.pages.dev 배포 후 5개 언어 공개 글과 자기 canonical, 상호 hreflang, 베트남어 x-default, 블로그·사이트맵, 메뉴·위치 링크와 JPEG 확인. 직전 배포 https://98213de1.doya-jjambbong-website.pages.dev .
- /zh/signature-jjambbong 검색 문구(지난주 수집)에 03:30 잔존, /en/visit-guide(당일 수집)는 현재 시간표. 두 실제 페이지와 한·영 FAQ 정상. 신규 글의 구글 색인 여부 미확인.

## 2026-12-31 — 수제비짬뽕과 순두부짬뽕

- 목요일 1주제, 12월 25~31일 간짜장 포함 2주제. 142개 글과 메뉴·대표 짬뽕 안내 대조. 탕수육/깐풍기 5개 언어 이미 완료. data/menu.ts, data/menu-localization.ts와 공개 메뉴에서 두 메뉴의 이름과 매운맛 표시를 확인하고 식감 비교 및 베트남어 주문 문구를 5개 언어로 발행.
- 검사 147개, 테스트·린트·빌드 통과. 직전 https://b31174f6.doya-jjambbong-website.pages.dev → https://db195496.doya-jjambbong-website.pages.dev . 최초 반영 중 404 및 목록 불일치 후 재배포 없이 재확인. https://doyajjambbong.com/ko/blog/sujebi-vs-soft-tofu-jjambbong 등 5개 글 자기 canonical, 상호 hreflang, vi x-default, 목록·사이트맵·메뉴·주문 링크와 JPEG·WebP 확인. 기존 운영 리디자인은 로컬 미커밋 상태로 유지하고 이번 커밋은 SEO 3개 파일로 한정.
- 검색 문구 /zh/signature-jjambbong(지난주 수집), /vi/best-champong-district-1-ho-chi-minh(2주 전)에 03:30 잔존. /ko(오늘), /en/visit-guide(어제)는 현행 시간표. 해당 실페이지·한영 FAQ 및 Restaurant 구조화 데이터는 lib/site.ts와 일치. 구글 색인 및 순위 미확인.

## 2027-01-01 — 정기 점검
- 12월 26일~1월 1일 간짜장과 수제비·순두부 비교 2주제로 한도 도달. 신규 발행·재배포 없음. 147개 글 검사, 테스트, 린트 및 빌드 통과. 최근 두 주제 10개 공개 글의 자기 canonical, 상호 hreflang, x-default, 블로그·사이트맵 수록, 내부 링크와 WebP 확인. 5개 언어 메뉴·위치 확인.
- 2주 전 수집된 /zh/signature-jjambbong 및 /vi/mi-tuong-den-quan-1-gan-bui-vien 검색 문구에 03:30 잔존. 당일 수집된 /ko, /en 및 양 언어 방문 가이드는 현행 시간표. 해당 공개 페이지와 한영 FAQ에서 과거 시간 미검출, 구조화 데이터는 lib/site.ts와 일치. 구글 재색인·순위 미확인.

## 2027-01-02 — 정기 점검
- 12월 27일~1월 2일 간짜장과 수제비·순두부 비교로 2주제 한도 도달. 새 근거가 없어 발행·재배포 생략. 기존 https://db195496.doya-jjambbong-website.pages.dev 유지.
- publish.cjs 검사·빌드 통과. https://doyajjambbong.com/ko/blog/sujebi-vs-soft-tofu-jjambbong 등 최근 10개 글의 자기 canonical, 상호 hreflang, vi x-default, 블로그·사이트맵 수록, 내부 링크와 JPEG 원본 확인. 5개 언어 위치 페이지의 21:30·10:30 및 한국어 메뉴명 확인. 검색 문구 갱신·색인·순위 미확인.
