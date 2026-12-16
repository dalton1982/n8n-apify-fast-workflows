# How to avoid repeat app-review alerts in n8n

A daily review feed can return the same complaint every morning. If a support team routes each row directly into a ticketing system, one bug can create a week of duplicate tickets.

I maintain the Engnio review Actor. It can fetch both stores, but the filter below also works with a feed that supplies store, appId, country, reviewId, rating and topics. The Actor is paid per extracted review. Filtering later prevents repeated alerts while the upstream download can still incur charges.

Start with two records carrying the same review ID. Give both a rating of two and the topic bug_crash. In an n8n Code node set to run once for all items, use the following logic.

~~~js
const cache = $getWorkflowStaticData('node');
const seen = new Set(cache.ids || []);
const out = [];
for (const item of $input.all()) {
  const r = item.json;
  if (!r.reviewId || !(r.rating >= 1 && r.rating <= 2)) continue;
  if (!r.topics?.some(t => ['bug_crash', 'pricing_billing'].includes(t))) continue;
  const key = JSON.stringify([r.store, r.appId, r.country, r.reviewId]);
  if (seen.has(key)) continue;
  seen.add(key);
  out.push({json:{store:r.store,appId:r.appId,country:r.country,reviewId:r.reviewId,rating:r.rating,topics:r.topics}});
}
cache.ids = [...seen].slice(-5000);
return out;
~~~

Expect one row. In a fresh manual test change the app ID on the second record and expect two. Change the rating to five and expect that record to disappear. A missing review ID should go to a separate inspection step if you need complete coverage.

Manual tests do not save n8n static data between executions. For a persistence test, use a scheduled workflow with a small fixture and check two successful runs. If two workers can run concurrently, use a persistent table with a unique key. To track edits to existing reviews, include a version or content hash in the key. Keep personal information out of the keys and screenshots.

## Try it without a live feed

[Download the standalone example](../offline/02-app-review-triage.json). The Sample records node replaces the HTTP call. The last node emits only the app, store, country, review ID, rating and topic labels. The original HTTP node of a live integration may still retain more data in execution history.

Use a stable ID from your source. A key combining app, store, country and review ID treats each country separately. When the same review is syndicated across countries, remove country only if the source guarantees that IDs are stable across those feeds. Test a pair of records before changing the key.

To reproduce the scheduled test locally, work on a copy of the offline example. Replace the manual trigger with a schedule and feed the same two identical fictional records each time. Activate only that isolated copy for two successful runs. Check for one output and then zero, and disable the copy. See [n8n workflow static data](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/) for limitations.
