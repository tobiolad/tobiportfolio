# Data, Made Simple resource library

The portfolio is a single-page React/Vite site. The new resource section is linked as `#resources`. Share an individual kit using `#kit-ai-evaluation-toolkit` (the card opens automatically). Future kits are entries in `src/data/resources.ts`; the UI shows the first three and expands to the full gallery.

## Connect the first Kit form

1. In Kit, create an **inline Form** (not a landing page) for this resource. Configure the confirmation email and upload the approved toolkit ZIP as its incentive download. Verify whether ZIP is accepted; if not, use a verified hosted file URL after confirmation.
2. Copy the form's JavaScript embed code from Embed and the direct Share URL. Configure these public Vite environment variables in the deployment environment (or a local .env.local):
   - VITE_KIT_AI_EVALUATION_UID = the embed script data-uid
   - VITE_KIT_AI_EVALUATION_SCRIPT = the embed script src URL
   - VITE_KIT_AI_EVALUATION_URL = the form's direct Share URL
3. Rebuild/deploy the site. Open the kit card, check light/dark mode and mobile layout, and test with a real opted-in test address: form submission, confirmation, delivery, and unsubscribe.
4. Clearly distinguish resource delivery from optional marketing/newsletter consent. Configure consent and tags in Kit and test that declining newsletter consent prevents newsletter sends. Do not treat an incentive confirmation as automatic marketing permission. Provide an appropriate privacy notice and sender information in the form.
5. Use the individual kit link in LinkedIn and the newsletter once delivery is tested. Use tagged campaign links if analytics are enabled. Do not include email addresses in URL parameters.

Do not put API keys in VITE_* variables. They are exposed to visitors. Until configuration exists the site displays an honest setup message and links to the existing LinkedIn newsletter; it does not collect addresses or simulate delivery. Kit is loaded only when a resource is expanded. New kits can use their own form configuration and incentive file.
