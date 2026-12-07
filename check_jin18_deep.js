// check_jin18_deep.js
// Deep availability check for jin18.json sources:
//   API list -> detail of a recent item -> first play URL -> m3u8 playlist -> first segment.
// Classifies each source as OK / API_FAIL / NO_PLAY_URL / PLAY_FAIL / PLAY_PAGE.
// Writes jin18-report.md. Node 20+, no dependencies.
const fs = require("fs");

const CONFIG = "jin18.json";
const REPORT = "jin18-report.md";
const TIMEOUT_MS = 12000;
const CONCURRENCY = 6;
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" };

async function fetchText(url, ms = TIMEOUT_MS) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: UA, signal: ctl.signal, redirect: "follow" });
    const text = await r.text();
    return { status: r.status, text };
  } finally {
    clearTimeout(t);
  }
}

async function fetchHead(url, ms = TIMEOUT_MS) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: UA, signal: ctl.signal, redirect: "follow", method: "GET" });
    // consume a small slice only
    const reader = r.body.getReader();
    let got = 0;
    while (got < 65536) {
      const { done, value } = await reader.read();
      if (done) break;
      got += value.byteLength;
    }
    reader.cancel().catch(() => {});
    return { status: r.status, bytes: got };
  } finally {
    clearTimeout(t);
  }
}

function firstPlayUrl(detail) {
  const item = detail && detail.list && detail.list[0];
  if (!item || !item.vod_play_url) return null;
  const lines = String(item.vod_play_url).split("$$$");
  for (const line of lines) {
    const eps = line.split("#");
    for (const ep of eps) {
      const parts = ep.split("$");
      const url = (parts[1] || parts[0] || "").trim();
      if (/^https?:\/\//.test(url)) return url;
    }
  }
  return null;
}

async function checkOne(entry) {
  const { name, api } = entry;
  const sep = api.includes("?") ? "&" : "?";
  // 1) API list
  let listJson;
  try {
    const { status, text } = await fetchText(`${api}${sep}ac=list&pg=1`);
    if (status !== 200) return { name, api, verdict: "API_FAIL", detail: `list HTTP ${status}` };
    listJson = JSON.parse(text);
    if (!listJson.list || !listJson.list.length) return { name, api, verdict: "API_FAIL", detail: "list empty" };
  } catch (e) {
    return { name, api, verdict: "API_FAIL", detail: `list error: ${e.message.slice(0, 80)}` };
  }
  // 2) detail of first item
  const vodId = listJson.list[0].vod_id;
  let playUrl;
  try {
    const { status, text } = await fetchText(`${api}${sep}ac=detail&ids=${vodId}`);
    if (status !== 200) return { name, api, verdict: "API_FAIL", detail: `detail HTTP ${status}` };
    const dj = JSON.parse(text);
    playUrl = firstPlayUrl(dj);
    if (!playUrl) return { name, api, verdict: "NO_PLAY_URL", detail: `no play url for vod_id ${vodId}` };
  } catch (e) {
    return { name, api, verdict: "API_FAIL", detail: `detail error: ${e.message.slice(0, 80)}` };
  }
  // 3) play URL must be an m3u8 playlist
  if (!/\.m3u8(\?|$)/i.test(playUrl)) {
    return { name, api, verdict: "PLAY_PAGE", detail: `play url not m3u8: ${playUrl.slice(0, 80)}` };
  }
  try {
    const { status, text } = await fetchText(playUrl);
    if (status !== 200) return { name, api, verdict: "PLAY_FAIL", detail: `m3u8 HTTP ${status}` };
    if (!text.includes("#EXTM3U")) return { name, api, verdict: "PLAY_FAIL", detail: "m3u8 missing #EXTM3U" };
    // resolve first variant or segment
    const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const next = lines.find(l => !l.startsWith("#"));
    if (!next) return { name, api, verdict: "PLAY_FAIL", detail: "m3u8 has no entries" };
    const nextUrl = new URL(next, playUrl).toString();
    if (/\.m3u8(\?|$)/i.test(nextUrl)) {
      const sub = await fetchText(nextUrl);
      if (sub.status !== 200 || !sub.text.includes("#EXT")) return { name, api, verdict: "PLAY_FAIL", detail: `sub m3u8 HTTP ${sub.status}` };
      const segLine = sub.text.split(/\r?\n/).map(s => s.trim()).find(l => l && !l.startsWith("#"));
      if (!segLine) return { name, api, verdict: "PLAY_FAIL", detail: "sub m3u8 empty" };
      const segUrl = new URL(segLine, nextUrl).toString();
      const seg = await fetchHead(segUrl);
      if (![200, 206].includes(seg.status) || seg.bytes === 0) return { name, api, verdict: "PLAY_FAIL", detail: `segment HTTP ${seg.status}` };
    } else {
      const seg = await fetchHead(nextUrl);
      if (![200, 206].includes(seg.status) || seg.bytes === 0) return { name, api, verdict: "PLAY_FAIL", detail: `segment HTTP ${seg.status}` };
    }
  } catch (e) {
    return { name, api, verdict: "PLAY_FAIL", detail: `play error: ${e.message.slice(0, 80)}` };
  }
  return { name, api, verdict: "OK", detail: "list+detail+m3u8+segment ok" };
}

(async () => {
  const cfg = JSON.parse(fs.readFileSync(CONFIG, "utf-8"));
  const entries = Object.values(cfg.api_site).map(s => ({ name: s.name, api: s.api }));
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < entries.length) {
      const cur = entries[idx++];
      results.push(await checkOne(cur));
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  results.sort((a, b) => a.name.localeCompare(b.name, "zh"));
  const now = new Date(Date.now() + 8 * 3600 * 1000).toISOString().replace("T", " ").slice(0, 16) + " CST";
  const counts = {};
  for (const r of results) counts[r.verdict] = (counts[r.verdict] || 0) + 1;
  const icon = v => ({ OK: "✅", API_FAIL: "❌", PLAY_FAIL: "❌", NO_PLAY_URL: "⚠️", PLAY_PAGE: "⚠️" }[v] || "❔");
  let md = `# jin18 深度检测报告（接口 + 播放）\n\n- 时间：${now}\n- 总数：${results.length}，结果：${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(" / ")}\n- 判定：OK = 列表、详情、m3u8、分片全通；API_FAIL = 接口层失败；PLAY_FAIL = 接口活但播不了；PLAY_PAGE = 播放地址是网页链接（非直链 m3u8），靠客户端解析播放，不算故障，仅提示；NO_PLAY_URL = 详情里没有播放地址。\n\n| 源 | 结论 | 说明 |\n|---|---|---|\n`;
  for (const r of results) md += `| ${r.name} | ${icon(r.verdict)} ${r.verdict} | ${r.detail} |\n`;
  fs.writeFileSync(REPORT, md);
  console.log(md);
})();
