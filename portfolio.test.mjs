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
  assert.match(html, /10,000\+ parents/i);
  assert.match(html, /20[- ]person/i);
  assert.match(html, /34 requests to 7/i);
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
