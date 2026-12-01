import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import domino from '@mixmark-io/domino';
import { parse } from 'yaml';
import { markdownFiles } from './article-collections.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const snapshot = JSON.parse(await readFile(path.join(root, '_data/forum.json'), 'utf8'));
const config = parse(await readFile(path.join(root, '_config.yml'), 'utf8'));
const mapping = parse(await readFile(path.join(root, '_data/forum_sections.yml'), 'utf8'));
const baseurl = (config.baseurl || '').replace(/\/$/, '');
const sections = new Map([['/', {}]]);
for (const file of await markdownFiles(path.join(root, '_sections'))) {
  const text = await readFile(file, 'utf8');
  const section = parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  sections.set(section.permalink, section);
}
assert.deepEqual(Object.keys(snapshot.sections).sort(), Object.keys(mapping.sections).sort(), 'Forum snapshot mappings are stale');
assert.equal(snapshot.count, mapping.count);
let cards = 0;
let blocks = 0;
for (const [url, section] of sections) {
  const document = domino.createWindow(await readFile(path.join(root, '_site', url, 'index.html'), 'utf8')).document;
  const topics = snapshot.sections[url]?.topics || [];
  assert.ok(topics.length <= mapping.count, `${url}: too many forum topics`);
  const block = document.querySelector('.forum-topics');
  assert.equal(Boolean(block), topics.length > 0, `${url}: incorrect forum block visibility`);
  if (!topics.length) continue;
  blocks++;
  const entries = Array.from(block.querySelectorAll('.archive-entry'));
  assert.equal(entries.length, topics.length, `${url}: incorrect forum card count`);
  assert.equal(block.querySelectorAll('script').length, 0, `${url}: forum cards must be static`);
  for (const [index, topic] of topics.entries()) {
    const entry = entries[index];
    const link = entry.querySelector('h3 a');
    assert.equal(link.textContent, topic.title, `${url}: changed topic title`);
    assert.equal(link.getAttribute('href'), topic.url, `${url}: incorrect topic URL`);
    const image = entry.querySelector('img');
    assert.equal(image.getAttribute('src'), topic.image || `${baseurl}${section.image || '/media/freelug-logo.png'}`, `${url}: incorrect forum image or logo fallback`);
    assert.equal(image.getAttribute('alt'), '');
    assert.equal(image.getAttribute('loading'), 'lazy');
    cards++;
  }
}
assert.ok(cards > 0, 'No public forum cards were checked');
console.log(JSON.stringify({ blocks, cards, failures: 0 }));
