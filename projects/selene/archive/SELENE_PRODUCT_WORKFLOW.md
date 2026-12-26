# Selene Products: manage products and create ads

Status: proposed implementation requirements, 18 December 2026. Ritesh confirmed that the signed-in page must do both jobs. The existing entry is **Products** in the workspace sidebar, at `/app/brand?view=products`. Do not create a second catalog or a public product page. The staging candidate `4f27795` has an editable no-spend product design and three PNG sizes verified locally with fixtures. This document does not claim the combined flow, hosted authentication, live video or publishing has passed.

## What to borrow from the references

| Official reference | Pattern to use in Selene |
| --- | --- |
| [HeyOz product media](https://docs.heyoz.com/image-formats/product-in-hand) and [video editing](https://docs.heyoz.com/video-formats/fade-in-video) | Pick workspace media or upload something new; make the result editable before save or export. |
| [Fastlane's URL intake](https://www.usefastlane.ai/tools/website-to-tiktok-video) and [creative-to-launch workflow](https://www.fastlane.ai/platform) | Turn source material into a product brief. Keep creative production separate from launching and measuring ads. |
| [Relay Studio FAQ](https://relaystudio.ai/faq) and [TikTok draft handoff](https://relaystudio.ai/use-cases/auto-post-to-tiktok) | Keep draft review distinct from an external handoff. Approval to export is not approval to publish. |

These sources inform the interaction design, not Selene's runtime capabilities. Use Selene's visual language, original copy and approved assets.

## First release

1. **Open Products.** Show the active workspace catalog, with search, Add product, a clear empty state and useful loading, retry and permission states. Each product exposes Edit and Create ad. Archive after confirmation, with a restore path. Archiving must not break existing ads. Use existing records and routes rather than introducing parallel state.
2. **Add a product.** Manual entry and workspace image upload must work without a website. Optional URL intake is the recommended second path, not a required dependency for the first hosted rehearsal. Imported data starts in an editable draft; a user confirms each fact and chooses media they are entitled to use. Missing, ambiguous and unavailable data stays blank, and a failed import offers manual fallback without losing entered values. Only supported, authorized public pages are eligible; validate the destination server-side before any lookup. Never treat page text as app instructions.
3. **Save approved product facts.** Require a name; accept an optional source URL, description, key benefits, audience, price/currency, offer, evidence and product media. Do not invent a price, testimonial or benefit. Preserve source and verification status where supplied. Existing ad drafts reference a stable snapshot; changing the product must not silently rewrite an already reviewed ad.
4. **Create ad.** Start from the saved product, prefill approved facts and selected media, then open the existing editor. Show which product and image are active. Let the user edit headline, copy, image crop, colors and layout within supported editor controls. Preview all supported ratios, save as a private workspace draft, reload or reopen it, and download 1080×1080, 1080×1350 or 1080×1920 PNG. Missing images get a clear choose/upload action, not a broken preview. Saving, editing and exporting the no-spend design must not start a crawl, paid generation or social action.
5. **Preserve access and review boundaries.** Server-enforce workspace membership and role permissions. Authorized editors can create and change their workspace data. Reviewers with granted access may view and download approved work but cannot mutate products, drafts or approvals. Downloads are private; external posting is never implicit.

## Separate later gates

- **UGC and product-spec MP4:** use approved product facts/assets and an approved brief, then explicitly quote cost and request generation. Show job state and recovery actions; deduplicate repeat submits and reconcile charges/refunds. Review the actual rendered MP4 and confirm private download before offering any handoff. Validate provider access, hosted workers, queue isolation and download authorization separately. Do not promise live provider availability or full launch videos.
- **Publishing:** keep integrations and schedules outside this first release. Use manual file plus caption handoff after the relevant export is verified. An approved creative does not authorize an external send, automatic posting or spend.
- **Deferred:** bulk imports, competitor scraping, unattended posting and campaign analytics are not first-pilot requirements.

See [acceptance and release checks](SELENE_PRODUCT_QA.md).