# Catch duplicate review alerts in n8n

[Guia em português](./GUIA-PT.md) · [Step-by-step tutorial](./tutorials/review-alerts.md) · [All offline examples](./offline/)

**Try it without an API key.** Download [the review demo](./offline/02-app-review-triage.json), import the JSON in n8n, execute once and open the final node. Five fictional reviews become two rows. The repeated review is removed, the matching ID from a different app survives, and unrelated or high-rated reviews are skipped. No HTTP calls, account or paid Actor runs are needed for the example in your own n8n instance.

## Four workflows for five public Actors

Use these templates to check public contact data, triage app reviews or prepare static documentation for a retrieval pipeline. Maintained by Engnio, the publisher of the paid Actors below. The templates are MIT licensed. Executing a workflow can start paid Apify runs. No template sends messages.

### Live examples and costs

| Template | What reaches the final node | Base price per 1,000 events |
| --- | --- | --- |
| [01 · Contact screening](./n8n-templates/01-b2b-lead-enrichment-email-verifier.json) | Deduplicated company-domain emails scored valid and at least 75. The example checks at most 100 addresses from the company domain. DNS cannot guarantee delivery. | [USD 2.50 per 1,000 domains](https://apify.com/engnio/b2b-contact-tech-enricher) plus [USD 1 per 1,000 checks](https://apify.com/engnio/bulk-email-verifier-pro) |
| [02 · iOS and Android complaints](./n8n-templates/02-ios-android-reviews-bug-monitor.json) | One- and two-star reviews tagged for bugs or billing. Repeated alerts are filtered after retrieval. | [USD 0.50 per 1,000 reviews](https://apify.com/engnio/appstore-googleplay-reviews) |
| [03 · Website to RAG chunks](./n8n-templates/03-website-sitemap-to-rag-chunks.json) | URL, title, index and nonempty Markdown text. The example reads one URL. Use a sitemap XML URL to expand it. | [USD 1 per 1,000 pages](https://apify.com/engnio/website-to-llm-markdown) |

For [07 · registration and TLS checks](./n8n-templates/07-domain-tls-expiry-monitor.json), the [domain Actor](https://apify.com/engnio/domain-whois-dns-ssl-intel) is also public. Its base price is USD 1.50 per 1,000 checks.

## Connect live data

1. Import the JSON file into n8n. Leave the workflow inactive while testing.
2. Create an HTTP Header Auth credential. Use Authorization as the header name and Bearer followed by a space and your token as the value. Select this credential on every HTTP Request node. Keep secrets out of exports.
3. Replace the sample inputs with a small authorized sample. Check the latest Store price. Each HTTP request sets maxTotalChargeUsd to USD 0.10. Template 01 makes up to two requests. A schedule can repeat those costs.
4. Inspect the last node. A filter may legitimately emit zero items. Connect a destination only after reviewing the data. The review workflow uses the most recent 5,000 matching keys in [workflow static data](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/). Persistence requires successful, active triggered runs. Manual tests do not retain this history.
5. Before sharing a workflow, export a fresh copy without credentials or execution data. Check the reimport in a separate workspace.

## Try the filters with fictional data

| Example | Inspect the final node |
| --- | --- |
| [01 · Company contacts](./offline/01-company-email-screening.json) | One normalized company address with a simulated score. The generic and failed-page lists are excluded. |
| [02 · Review triage](./offline/02-app-review-triage.json) | Two separate apps, one row per matching review per app. |
| [03 · Markdown chunks](./offline/03-prepare-text-for-retrieval.json) | Three chunks from two pages. Whitespace and a failed page are ignored. |
| [04 · Contact ranking](./offline/04-rank-contact-candidates.json) | One same-domain candidate passes a simulated MX check. |
| [05 · Meeting notes](./offline/05-format-a-meeting-brief.json) | One brief. No Slack message is sent. |
| [07 · Domain deadlines](./offline/07-tls-and-registration-deadlines.json) | Compare certificate and registration dates on four fictional domains. An unknown date requires review. |

The older 04 and 05 links now open offline examples because the original services require private access. The numbering is retained for existing users. Always check permission to process the source data. A live HTTP node can retain raw records in n8n execution history even when the final node only returns selected fields.

The six offline examples ran in an isolated n8n 3.6.5 instance with networking disabled. Their final nodes returned 1, 2, 3, 1, 1 and 4 items respectively. The live workflows were import-tested separately. The offline examples simulate data and do not measure the performance of a live API.

## Reproduce a result or report an issue

Run `node --test tests/examples.test.mjs` with Node.js 22 or later. No npm install is needed. If a filter behaves unexpectedly, [open an issue](https://github.com/dalton1982/n8n-apify-fast-workflows/issues/new) with the workflow number, n8n version, a fictional input and expected result. Leave out credentials, private URLs and real customer records.

[MIT license](./LICENSE)
