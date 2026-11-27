// Checks that this week's bulletins and the newest sermon video are actually new.
// Exits with an error (so the GitHub workflow fails and emails the owner) when either is stale.
//   node scripts/check-freshness.mjs
import { church } from '../src/data/church.ts';

const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS ?? 8);
const now = Date.now();
const ageDays = (date) => (now - date.getTime()) / 86_400_000;
const problems = [];

async function lastModified(url) {
  const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const lm = res.headers.get('last-modified');
  if (!lm) throw new Error('no Last-Modified header');
  return new Date(lm);
}

for (const [lang, url] of Object.entries(church.links.bulletin)) {
  const label = `Bulletin (${lang})`;
  try {
    const date = await lastModified(url);
    const age = ageDays(date);
    console.log(`${label}: updated ${date.toISOString().slice(0, 10)} (${age.toFixed(1)} days ago)`);
    if (age > MAX_AGE_DAYS) problems.push(`${label} has not been updated for ${Math.floor(age)} days: ${url}`);
  } catch (e) {
    problems.push(`${label} could not be checked (${e.message}): ${url}`);
  }
}

try {
  const xml = await (await fetch(church.links.youtubeFeed)).text();
  const m = xml.match(/<entry>[\s\S]*?<title>([^<]*)<\/title>[\s\S]*?<published>([^<]+)<\/published>/);
  if (!m) throw new Error('no videos in feed');
  const date = new Date(m[2]);
  const age = ageDays(date);
  console.log(`Newest sermon video: "${m[1]}" published ${m[2].slice(0, 10)} (${age.toFixed(1)} days ago)`);
  if (age > MAX_AGE_DAYS) problems.push(`No new YouTube video for ${Math.floor(age)} days (newest: "${m[1]}")`);
} catch (e) {
  problems.push(`YouTube feed could not be checked (${e.message})`);
}

if (problems.length) {
  console.error('\nStale content:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('\nAll fresh.');
