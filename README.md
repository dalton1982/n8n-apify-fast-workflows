# Fast, No-Browser n8n Workflows & AI Agent Tools (Apify + MCP)

Ready-to-import **n8n workflow templates** and **256 MB no-browser data APIs** built for B2B lead enrichment, bulk email verification, unified iOS + Android app review intelligence, domain/RDAP/SSL audits, and RAG Markdown pipelines.

> **Why no-browser?** Most web scrapers spin up a heavy 4 GB headless Chrome instance for simple extraction tasks. Every Actor in this toolkit runs in **pure HTTP/DNS/API mode on 256 MB RAM** — ~10x faster, ultra-low cost, and transparent **Pay-Per-Event** pricing.

---

## Included n8n Templates (1-Click Import)

| Template | What It Automates | File |
| :--- | :--- | :--- |
| **1. B2B Lead Enrichment + Email Verifier** | Takes company domains → extracts emails, WhatsApp, socials, 65+ ad pixels/tech stack & MX provider → verifies every email (MX/SPF/DMARC/disposable/typos) → filters high-deliverability leads | [`01-b2b-lead-enrichment-email-verifier.json`](./n8n-templates/01-b2b-lead-enrichment-email-verifier.json) |
| **2. Daily iOS + Android Bug & Complaint Monitor** | Pulls 1–2 star reviews from **both Apple App Store and Google Play** in one unified schema, auto-tagged with `bug_crash`, `pricing_billing`, `login_auth`, `performance`, etc. | [`02-ios-android-reviews-bug-monitor.json`](./n8n-templates/02-ios-android-reviews-bug-monitor.json) |
| **3. Website / Sitemap to RAG Chunks** | Converts websites or `sitemap.xml` into clean LLM Markdown + overlapping vector-DB chunks + `llms.txt` index | [`03-website-sitemap-to-rag-chunks.json`](./n8n-templates/03-website-sitemap-to-rag-chunks.json) |
| **4. Clay-Alternative B2B Enrichment Waterfall** | All-in-one waterfall (`$0.01/company`): website contacts, 65+ pixels/tech, MX/SPF/DMARC, RDAP & SEO score → filters CRM-ready leads | [`04-clay-killer-b2b-waterfall.json`](./n8n-templates/04-clay-killer-b2b-waterfall.json) |
| **5. 30-Second Pre-Call Sales Battlecard** | Generates an instant pre-meeting sales brief (news, tech stack, signals & 3 icebreakers) formatted for Slack or CRM | [`05-pre-call-sales-battlecard.json`](./n8n-templates/05-pre-call-sales-battlecard.json) |

---

## Live Public Actors on Apify Store

| Actor | Use Case | Pricing (Pay-Per-Event) | Link |
| :--- | :--- | :--- | :--- |
| **Website Contact, Email, Social & Tech Stack Enricher** | B2B contacts, WhatsApp, 65+ tech & ad pixels, MX/SPF/DMARC | `$0.0025` / domain | [Open on Apify](https://apify.com/engnio/b2b-contact-tech-enricher) |
| **Fast Bulk Email Verifier & Validator** | Syntax, typos (`gmial.com`), 120+ disposable domains, MX/SPF/DMARC, optional SMTP | `$0.001` / email | [Open on Apify](https://apify.com/engnio/bulk-email-verifier-pro) |
| **App Store & Google Play Reviews Intelligence** | Unified iOS + Android reviews with automatic sentiment & topic tags | `$0.0005` / review | [Open on Apify](https://apify.com/engnio/appstore-googleplay-reviews) |
| **Bulk Domain Availability, RDAP WHOIS, SSL & DNS** | Official IANA RDAP (1,200+ TLDs), expiry dates, live SSL audit, SPF/DMARC | `$0.0015` / domain | [Open on Apify](https://apify.com/engnio/domain-whois-dns-ssl-intel) |
| **Website & Sitemap to Clean LLM Markdown + RAG** | Clean Markdown, token counts, RAG chunks & `llms.txt` | `$0.001` / page | [Open on Apify](https://apify.com/engnio/website-to-llm-markdown) |

---

## Quick Start in n8n

1. Download any `.json` file from [`/n8n-templates`](./n8n-templates).
2. In n8n, open **Workflows → Import from File**.
3. Replace `YOUR_APIFY_API_TOKEN` with your free Apify API token (free tier includes `$5/mo` in credits).
4. Click **Execute Workflow**.

## Quick Start via cURL

```bash
curl -X POST "https://api.apify.com/v2/acts/engnio~b2b-contact-tech-enricher/run-sync-get-dataset-items?memory=256" \
  -H "Authorization: Bearer YOUR_APIFY_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["apify.com", "stripe.com"], "maxPagesPerDomain": 2}'
```

## Use with AI Agents (MCP)

All 5 Actors work directly with **Claude Desktop, Cursor, and MCP-compatible agents** via the official Apify MCP server (`https://mcp.apify.com`) — just add any `engnio/*` Actor ID to your MCP tools list.

---

## License

MIT — free to copy, modify, and use these n8n workflows in personal or commercial projects.
