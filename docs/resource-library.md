# Data, Made Simple resource library

The portfolio is a single-page React/Vite site. The resource section is `#resources`. The first three resources display initially; View all reveals the remainder. Direct hashes such as `#kit-ai-evaluation-toolkit` reveal the associated card even when it is outside the initial three. No new dependencies or private API keys are required.

## Current verification status

- The ZIP extracted and passed `unzip -t`. The CSV, Excel workbook, prompts, and reference answers were opened and reviewed. No private or unrelated files were found.
- The public production deep link opens the toolkit card and supports keyboard expansion and theme switching. The production site still has no production Kit variables.
- Kit forms are published and the resource ZIP is present in the incentive settings. A live test subscriber, confirmation delivery, download checksum comparison, newsletter opt-in, and unsubscribe test are still pending owner-approved test addresses.
- The Preview environment values are configured on Vercel. A fresh Preview build using those values is required before claiming the embedded form works. Do not merge, set Production variables, or deploy to production without owner approval.

## First resource: Practical AI Evaluation Toolkit

Kit account setup is complete for the published forms. The account currently shows a 14-day trial banner. No paid plan, paid automation, broadcast, recommendation flow, or production Vercel variable was enabled. Creator: Tobi Oladimeji; newsletter: Data, Made Simple; positioning: Data. AI. Product.; site: https://tobioladimeji.com. The verified sender shown in Kit is `tobi@datafellowsai.com`. Kit displays its configured mailing address in confirmation-email footers. Review that address before sending commercial broadcasts.

1. Published inline form `Resource: AI Evaluation Toolkit` (Kit form ID `10295378`). Headline: Get the free AI Evaluation Toolkit. Description: Evaluate how AI tools handle business data, incomplete information, analytical errors and recommendations. Email only. Button: Get the free toolkit. Success message: Check your inbox for your confirmation and toolkit download email.
2. The form uses double opt-in, Kit's native Download incentive, and the exact approved `Data_Made_Simple_AI_Evaluation_Toolkit.zip`. The confirmation subject is `Your AI Evaluation Toolkit`, and the email includes Kit's confirmation button followed by the native download flow. The archive SHA-256 is `d84b38c8168d5bf5a87da872d132a8a4d4a7b6b350e978f04983068c0c224965`.
3. Published separate newsletter opt-in form `Newsletter: Data, Made Simple` (Kit form ID `10295389`). It uses double opt-in and consent wording that identifies the ongoing newsletter purpose. Resource confirmation does not subscribe someone to the newsletter.
4. Use confirmed form membership as the resource cohort. Kit's current free plan supports segmentation but not paid automation rules or sequences. Use a separate segment for confirmed newsletter-form members; tags may be manually applied where appropriate. Use form membership for website acquisition where accurate, and Kit attribution for LinkedIn/newsletter traffic. Send newsletter broadcasts only to an eligible confirmed, explicitly consenting, non-unsubscribed segment. Do not send to all subscribers, enroll resource-only subscribers in sequences, or enable unrelated recommendation flows without review. Preserve evidence of consent (form version, date, and source); honor withdrawals.
5. The exact public values are configured in Vercel Preview for `feature/resource-library` only:
   - `VITE_KIT_AI_EVALUATION_UID=66c2f5fa9c`
   - `VITE_KIT_AI_EVALUATION_SCRIPT=https://data-made-simple.kit.com/66c2f5fa9c/index.js`
   - `VITE_KIT_AI_EVALUATION_URL=https://data-made-simple.kit.com/66c2f5fa9c`
   - `VITE_KIT_NEWSLETTER_URL=https://data-made-simple.kit.com/65568a6f3b`
6. The embed requires the first three values and mounts only on expansion. A hosted fallback remains visible whenever the form URL is valid. Missing config displays a truthful setup message; failed or non-rendering embeds show a status after a timeout. The form stays mounted after its first opening to avoid repeat embed initialization on close/reopen. Production variables remain unset pending approval.

### Confirmation email

Subject: Your AI Evaluation Toolkit

Hi,

Thanks for your interest in the Practical AI Evaluation Toolkit.

The resource includes the synthetic sales dataset, evaluation prompts, reference answers and an editable Excel scorecard.

You can use it to run the same experiment with your preferred AI tools or adapt the framework to your own analytical workflows.

Confirm your subscription below. Kit then presents the native download configured for the form.

I hope you find it useful.

Tobi Oladimeji
Data. AI. Product.

Button: Confirm your subscription

The separate newsletter confirmation subject is `Confirm your Data, Made Simple subscription`. Its form URL is `https://data-made-simple.kit.com/65568a6f3b` and its JavaScript UID is `65568a6f3b`.

## Publishing another resource

Add one entry in `src/data/resources.ts` with a unique URL-safe slug, title, category, description, publication date, format, included materials, optional preview (image path and meaningful alt text), optional attribution, and a dedicated Kit form configuration. Create a separate Kit form and incentive per resource; reuse the separate newsletter opt-in form. Only list real, reviewed resources. The gallery is data-driven: no component redesign is needed. Because Vite compiles resource data and environment variables into the bundle, a normal rebuild/redeploy is necessary to add entries or change embed configuration; changing the file in an existing Kit form does not require rebuilding the website.

To replace a download, upload the revised archive to the existing Kit incentive, publish, and verify a fresh confirmation download in a signed-out browser. Keep the same resource slug and form where appropriate; record version/date and preserve prior copies privately. Check the behavior for previously confirmed subscribers separately.

## Campaign links and analytics

- LinkedIn: https://tobioladimeji.com/?utm_source=linkedin&utm_medium=social&utm_campaign=ai_evaluation_toolkit#kit-ai-evaluation-toolkit
- Newsletter: https://tobioladimeji.com/?utm_source=data_made_simple&utm_medium=email&utm_campaign=ai_evaluation_toolkit#kit-ai-evaluation-toolkit

Put query parameters before the fragment. Never put personal data in URLs or analytics events. Keep Kit's subscriber-data-to-thank-you-page option disabled. Use form reports and subscriber attribution (availability varies by plan) to review signups and confirmed subscribers; verify whether embedded and hosted fallback traffic retains UTMs. Website impressions, expansions and form clicks are interaction metrics, not confirmed conversions. A confirmation click is not proof that a file was saved or opened. Do not add an analytics SDK until the existing provider and privacy configuration have been verified; the inspected Vite entry point and package manifest do not contain an analytics SDK.

## Release and troubleshooting checklist

- Run the repository's package install, `yarn install --frozen-lockfile`, `yarn build` (TypeScript + Vite), and `yarn lint`; review the diff and preview before approving release.
- Test desktop/mobile, light/dark themes, keyboard focus/expansion, navigation, direct links including an item after the first three, and blocked/slow third-party scripts.
- Check published form, UID, script HTTPS URL, direct form URL, inline format and Vercel environment scope. If the form doesn't render, try the hosted fallback; inspect browser console/network for blocked requests and test with content blockers disabled. Verify form styling in both themes.
- With owner-approved test addresses, submit a resource-only request, then separately opt in to the newsletter, verify confirmation, download and archive integrity, verify no newsletter enrollment for resource-only recipients, test repeated requests and unsubscribe. Confirm that no live marketing emails are sent during testing. Test a separate existing confirmed subscriber where appropriate.
- Check for no secrets/private files and no unrelated changes. Review Kit recommendation settings, consent records and sender identification. Verify production after explicit approval, and revert the follow-up change if necessary.

Keep the Kit subscriber-data redirect option disabled; never pass email or subscriber ID to analytics. Check existing active subscribers can independently opt into the newsletter and request a kit. Verify the actual ZIP hash after download. Kit free plan and segment references: https://help.kit.com/en/articles/16627071-the-kit-free-plan ; https://help.kit.com/en/articles/2577659-how-to-create-a-segment .

References: https://help.kit.com/en/articles/2502655-the-confirmation-email ; https://help.kit.com/en/articles/3317488-adding-tag-dropdowns-checkboxes-to-kit-forms ; https://help.kit.com/en/articles/9904027-subscriber-attribution-how-subscribers-first-found-you ; https://crtc.gc.ca/eng/com500/faq500.htm .
