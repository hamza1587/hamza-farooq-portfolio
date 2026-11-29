import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const html = await readFile(join(here, 'index.html'), 'utf8');
let css = '';
try { css = await readFile(join(here, 'styles.css'), 'utf8'); } catch {}
let js = '';
try { js = await readFile(join(here, 'app.js'), 'utf8'); } catch {}

test('the page presents Hamza with verified senior-engineering proof', () => {
  assert.match(html, /I build the systems people rely on/i);
  assert.match(html, /7\+ years/i);
  assert.match(html, /30% faster/i);
  assert.match(html, /20[- ]person/i);
  assert.match(html, /Gym Management System/i);
});

test('the document exposes scannable semantic destinations', () => {
  for (const id of ['work', 'about', 'experience', 'contact']) {
    assert.match(html, new RegExp(`<section[^>]+id=["']${id}["']`, 'i'));
  }
  assert.match(html, /<main[^>]+id=["']main-content["']/i);
  assert.match(html, /<nav[^>]+aria-label=["']Primary["']/i);
});

test('local portrait and resume assets resolve', async () => {
  await access(join(here, 'images', 'hamza-portrait.jpg'));
  await access(join(here, 'Hamza-Farooq-CV.pdf'));
  assert.match(html, /images\/hamza-portrait\.jpg/);
  assert.match(html, /Hamza-Farooq-CV\.pdf/);
});

test('metadata describes the portfolio and its portrait', () => {
  assert.match(html, /<meta name=["']description["'][^>]+content=["'][^"']*Senior Full Stack Developer/i);
  assert.match(html, /property=["']og:image["'][^>]+images\/hamza-portrait\.jpg/i);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"@type"\s*:\s*"Person"/);
});

test('the experience avoids generic developer-portfolio gimmicks', () => {
  assert.doesNotMatch(html, /class=["'][^"']*cursor/i);
  assert.doesNotMatch(html, /theme-toggle|theme-btn/i);
  assert.doesNotMatch(html, /class=["'][^"']*intro(?:\s|["'])/i);
});

test('the editorial visual system is responsive and motion-safe', () => {
  assert.match(html, /<link rel=["']stylesheet["'] href=["']styles\.css["']/i);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\s*\([^)]*max-width/i);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/i);
  assert.match(css, /--cobalt\s*:/i);
});

test('progressive interaction keeps accessible state in sync', () => {
  assert.match(html, /<script src=["']app\.js["'] defer><\/script>/i);
  assert.match(html, /aria-expanded=["']false["']/i);
  assert.match(js, /setAttribute\(['"]aria-expanded['"]/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /prefers-reduced-motion/);
});

test('mobile navigation keeps a visible fallback without JavaScript', () => {
  assert.match(css, /html:not\(\.js\)\s+\.menu-button\s*\{[^}]*display:\s*none/i);
  assert.match(css, /html:not\(\.js\)\s+\.site-header\s+nav\s*\{[^}]*position:\s*static/i);
});

test('mobile navigation opens as a clean vertical overlay instead of a right drawer', () => {
  assert.match(css, /@media\s*\(max-width:\s*700px\)[^{]*\{[\s\S]*?\.js \.site-header nav\s*\{[^}]*position:\s*absolute[^}]*top:\s*100%[^}]*left:\s*0[^}]*width:\s*100%[^}]*max-width:\s*100%[^}]*min-height:\s*calc\(100dvh - 68px\)[^}]*justify-content:\s*flex-start[^}]*opacity:\s*0[^}]*transform:\s*translateY\(-12px\)/i);
  assert.match(css, /\.js \.site-header nav \.nav-contact:last-child\s*\{[^}]*border:\s*1px solid var\(--ink\)/i);
  assert.match(css, /\.nav-contact:last-child\s*\{[^}]*align-self:\s*flex-start[^}]*width:\s*calc\(100% - 1px\)/i);
  assert.match(css, /\.js \.site-header\.menu-open nav\s*\{[^}]*opacity:\s*1[^}]*visibility:\s*visible[^}]*transform:\s*none/i);
  assert.doesNotMatch(js, /document\.body\.style\.overflow\s*=/i);
});

test('illustrative project art and public copy do not invent evidence', () => {
  assert.doesNotMatch(html, /\$48,290|12 available|Product owner/i);
  assert.doesNotMatch(html, /<dt>4<\/dt><dd>accounting integrations/i);
  assert.match(html, /300\+<\/dt><dd>automated tests/i);
  assert.match(html, /30% faster/i);
});

test('the visual palette uses a cohesive warm-neutral and blue system', () => {
  assert.match(css, /--paper:#f5f2eb/i);
  assert.match(css, /--ink:#152033/i);
  assert.match(css, /--cobalt:#1f4dd8/i);
  assert.match(css, /--coral:#d96c4f/i);
  assert.doesNotMatch(css, /#dfff45|--acid:#dfff45/i);
});

test('the public portfolio omits Oykos and features the gym platform instead', () => {
  assert.doesNotMatch(html, /Oykos|Oykomed/i);
  assert.match(html, /Gym Management System/i);
  assert.match(html, /biometric check-in/i);
});

test('the portrait is naturally sized and unfiltered', () => {
  assert.match(css, /\.portrait-wrap\s*\{[^}]*max-width:\s*420px/i);
  assert.match(css, /\.portrait-wrap img\s*\{[^}]*object-fit:\s*contain/i);
  assert.match(css, /\.portrait-wrap img\s*\{[^}]*filter:\s*none/i);
});

test('the desktop hero starts closer to the header', () => {
  assert.match(css, /@media\s*\(min-width:\s*1001px\)\s*\{\.hero\s*\{[^}]*align-items:\s*start[^}]*padding-top:\s*clamp\(42px,4vw,64px\)/i);
});

test('section rhythm stays compact on wide screens', () => {
  assert.match(css, /\.section-pad\s*\{padding:\s*clamp\(56px,5vw,84px\)/i);
  assert.match(css, /\.section-head\s*\{[^}]*margin-bottom:\s*clamp\(28px,3vw,44px\)/i);
  assert.match(css, /\.case\s*\{[^}]*margin-bottom:\s*clamp\(28px,4vw,52px\)/i);
  assert.match(css, /\.work \.section-head\s*\{[^}]*margin-bottom:\s*clamp\(56px,5vw,84px\)/i);
  assert.match(css, /\.section-head h2\s*\{[^}]*margin-bottom:\s*0/i);
});

test('adjacent work and about sections do not stack vertical gaps', () => {
  assert.match(css, /\.work\s*\{[^}]*padding-bottom:\s*0/i);
  assert.match(css, /\.work \.case:last-child\s*\{[^}]*margin-bottom:\s*0/i);
});

test('about title is visually centered against the principles list', () => {
  assert.match(css, /@media\s*\(min-width:\s*1001px\)\s*\{\.about-title\s*\{[^}]*align-self:\s*center/i);
  assert.match(css, /\.about-title h2\s*\{[^}]*margin-top:\s*24px/i);
});

test('contact section uses the same compact vertical rhythm', () => {
  assert.match(css, /\.contact\s*\{[^}]*padding:\s*clamp\(56px,5vw,84px\) var\(--pad\)/i);
});

test('desktop hero title leaves room for its calls to action', () => {
  assert.match(css, /@media\s*\(min-width:\s*1001px\)\s*\{\.hero h1\s*\{[^}]*font-size:\s*clamp\(66px,7vw,104px\)/i);
});

test('desktop contact typography stays balanced across both columns', () => {
  assert.match(css, /@media\s*\(min-width:\s*1001px\)\s*\{\.contact\s*\{[^}]*align-items:\s*center/i);
  assert.doesNotMatch(css, /\.contact\s*\{[^}]*min-height:\s*calc\(100vh - 76px\)/i);
  assert.match(css, /\.contact h2\s*\{[^}]*font-size:\s*clamp\(48px,5\.6vw,84px\)[^}]*line-height:\s*\.98[^}]*margin-bottom:\s*0/i);
  assert.match(css, /\.contact h2 em\s*\{[^}]*display:\s*inline-block[^}]*margin-top:\s*\.08em/i);
  assert.match(css, /\.contact \.kicker\s*\{[^}]*margin-bottom:\s*24px/i);
  assert.match(css, /\.contact-copy>p:last-child\s*\{[^}]*margin:\s*22px 0 0/i);
  assert.match(css, /\.contact-card>a\s*\{[^}]*font:\s*500 clamp\(23px,2\.6vw,38px\)\/1\.05 var\(--serif\)/i);
});
