// test-n8n-webhook.js
import fetch from "node-fetch";

const url = "https://hanismplcom.app.n8n.cloud/webhook/pipeline-mvp-ingest";

async function main() {
  const payload = {
    source: "antigravity-mvp",
    event: "test_ping",
    timestamp: new Date().toISOString(),
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log("Status:", res.status);
  console.log("Body:", text);
}

main().catch(console.error);
