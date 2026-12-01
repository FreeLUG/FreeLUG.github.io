import assert from 'node:assert/strict';
import { readFile, writeFile, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';
import domino from '@mixmark-io/domino';
import { parse } from 'yaml';
import { markdownFiles } from './article-collections.mjs';

export const forumOrigin = 'https://forum.freelug.org';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function fetchForumJson(endpoint, fetcher = fetch) {
  let url = new URL(endpoint, forumOrigin);
  for (let redirects = 0; redirects <= 3; redirects++) {
    assert.equal(url.origin, forumOrigin, `Forum request left the public forum: ${endpoint}`);
    const response = await fetcher(url.href, {
      headers: { Accept: 'application/json' },
      redirect: 'manual',
      signal: AbortSignal.timeout(30000)
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      assert.ok(location, `Forum redirect without a destination: ${endpoint}`);
      url = new URL(location, url);
      continue;
    }
    assert.ok(response.ok, `Public forum request failed: ${endpoint} (HTTP ${response.status})`);
    return response.json();
  }
  throw new Error(`Too many public forum redirects: ${endpoint}`);
}

export function topicImage(topic, detail = {}) {
  const document = domino.createWindow(detail.post_stream?.posts
    ?.find(post => post.post_number === 1)?.cooked || '').document;
  const images = Array.from(document.querySelectorAll('img')).filter(image =>
    !image.matches('.emoji, .avatar, .site-icon') &&
    !(image.hasAttribute('width') && Number(image.getAttribute('width')) <= 32));
  for (const candidate of [topic.image_url, detail.image_url, ...images.map(image => image.getAttribute('src'))]) {
    if (!candidate) continue;
    const url = new URL(candidate, forumOrigin);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  }
  return null;
}

function categoryIds(categories, roots) {
  const ids = new Set(roots);
  for (let step = 0; step < categories.size; step++) {
    for (const category of categories.values()) {
      if (ids.has(category.parent_category_id)) ids.add(category.id);
    }
  }
  return ids;
}

export function selectTopics(topics, categories, selection, count) {
  const allowed = selection.categories ? categoryIds(categories, selection.categories) : null;
  const unique = new Map();
  for (const topic of topics) {
    const category = categories.get(topic.category_id);
    if (!category || category.read_restricted !== false || topic.visible !== true ||
        topic.archetype !== 'regular' || topic.pinned || topic.pinned_globally ||
        topic.id === category.topic_id || topic.title?.startsWith('About the ')) continue;
    if (allowed && !allowed.has(topic.category_id)) continue;
    if (selection.tags && !topic.tags?.some(tag => selection.tags.includes(typeof tag === 'string' ? tag : tag.name))) continue;
    assert.ok(Number.isSafeInteger(topic.id) && topic.id > 0, 'Invalid public topic ID');
    assert.ok(typeof topic.title === 'string' && topic.title.trim(), `Missing title for topic ${topic.id}`);
    assert.ok(Number.isFinite(Date.parse(topic.created_at)), `Invalid date for topic ${topic.id}`);
    unique.set(topic.id, topic);
  }
  return [...unique.values()].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id).slice(0, count);
}

export async function collectForumSnapshot(config, request, now = new Date()) {
  assert.ok([2, 4].includes(config.count), 'Forum card count must be 2 or 4');
  assert.ok(config.sections && Object.keys(config.sections).length, 'Missing forum section mapping');
  const site = await request('/site.json');
  assert.ok(Array.isArray(site.categories), 'Missing public forum categories');
  const categories = new Map(site.categories.map(category => [category.id, category]));
  const feeds = new Map();
  const details = new Map();
  const sections = {};
  const json = async endpoint => {
    if (!feeds.has(endpoint)) feeds.set(endpoint, await request(endpoint));
    return feeds.get(endpoint);
  };
  for (const [section, selection] of Object.entries(config.sections)) {
    const categoriesSelected = selection.categories || [];
    const tagsSelected = selection.tags || [];
    assert.ok(!(categoriesSelected.length && tagsSelected.length), `${section}: use categories or tags, not both`);
    const sources = [];
    for (const id of categoriesSelected) {
      const category = categories.get(id);
      assert.ok(category?.read_restricted === false, `${section}: unknown or private forum category ${id}`);
      sources.push({ endpoint: `/c/${id}.json?order=created`, url: `${forumOrigin}/c/${category.slug}/${id}` });
    }
    for (const tag of tagsSelected) {
      assert.ok(typeof tag === 'string' && tag.length, `${section}: missing tag`);
      sources.push({ endpoint: `/tag/${encodeURIComponent(tag)}.json?order=created`, url: `${forumOrigin}/tag/${encodeURIComponent(tag)}` });
    }
    if (!sources.length) {
      assert.equal(section, '/', `${section}: no forum category or tag`);
      sources.push({ endpoint: '/latest.json?order=created', url: `${forumOrigin}/latest?order=created` });
    }
    const topics = [];
    for (const source of sources) {
      let endpoint = source.endpoint;
      const visited = new Set();
      while (endpoint) {
        assert.ok(!visited.has(endpoint), `Repeated forum feed page: ${endpoint}`);
        visited.add(endpoint);
        const data = await json(endpoint);
        assert.ok(Array.isArray(data.topic_list?.topics), `${endpoint}: missing topic list`);
        topics.push(...data.topic_list.topics);
        if (selectTopics(topics, categories, selection, config.count).length >= config.count) break;
        const more = data.topic_list.more_topics_url;
        if (!more) break;
        const next = new URL(more, forumOrigin);
        assert.equal(next.origin, forumOrigin, 'Forum pagination left the public forum');
        next.pathname = next.pathname.replace(/(?:\.json)?$/, '.json');
        next.searchParams.set('order', 'created');
        endpoint = next.pathname + next.search;
      }
    }
    const selected = selectTopics(topics, categories, selection, config.count);
    const cards = [];
    for (const topic of selected) {
      let image = topicImage(topic);
      if (!image) {
        if (!details.has(topic.id)) details.set(topic.id, await request(`/t/${topic.id}.json`));
        const detail = details.get(topic.id);
        assert.equal(detail.id, topic.id, 'Mismatched public topic detail');
        image = topicImage(topic, detail);
      }
      cards.push({
        id: topic.id,
        title: topic.title,
        url: `${forumOrigin}/t/${topic.id}`,
        category: categories.get(topic.category_id).name,
        published_at: topic.created_at,
        image
      });
    }
    sections[section] = {
      url: sources.length === 1 ? sources[0].url : forumOrigin + '/categories',
      topics: cards
    };
  }
  return { updated_at: now.toISOString(), count: config.count, sections };
}

async function syncForum() {
  const config = parse(await readFile(path.join(root, '_data/forum_sections.yml'), 'utf8'));
  const knownSections = new Set(['/']);
  for (const file of await markdownFiles(path.join(root, '_sections'))) {
    const text = await readFile(file, 'utf8');
    knownSections.add(parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).permalink);
  }
  for (const section of Object.keys(config.sections)) assert.ok(knownSections.has(section), `Unknown mapped site section: ${section}`);
  let previousRequest = 0;
  let requests = 0;
  const request = async endpoint => {
    assert.ok(endpoint.startsWith('/') && !endpoint.startsWith('//'), 'Invalid forum endpoint');
    await setTimeout(Math.max(0, 1100 - (Date.now() - previousRequest)));
    previousRequest = Date.now();
    const data = await fetchForumJson(endpoint);
    requests++;
    return data;
  };
  const snapshot = await collectForumSnapshot(config, request);
  const target = path.join(root, '_data/forum.json');
  const temporary = `${target}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
  try {
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
  console.log(JSON.stringify({
    sections: Object.keys(snapshot.sections).length,
    cards: Object.values(snapshot.sections).reduce((sum, section) => sum + section.topics.length, 0),
    requests,
    updated_at: snapshot.updated_at
  }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await syncForum();
