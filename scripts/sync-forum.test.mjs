import test from 'node:test';
import assert from 'node:assert/strict';
import { collectForumSnapshot, fetchForumJson, selectTopics, topicImage } from './sync-forum.mjs';

const categories = [
  { id: 6, name: 'LEGO', slug: 'lego', read_restricted: false },
  { id: 11, parent_category_id: 6, name: 'Créations', slug: 'creations', read_restricted: false },
  { id: 8, name: 'Privé', slug: 'prive', read_restricted: true }
];
const categoryMap = new Map(categories.map(category => [category.id, category]));
const topic = (id, values = {}) => ({
  id, title: `Sujet ${id}`, created_at: `2026-11-${String(id).padStart(2, '0')}T12:00:00Z`,
  category_id: 11, archetype: 'regular', visible: true, pinned: false,
  tags: [{ name: 'trains' }], image_url: 'https://forum.freelug.org/uploads/photo.png',
  ...values
});

test('forum cards select four newest distinct public topics, including child categories and matching tags', () => {
  const topics = [
    topic(1), topic(2), topic(3), topic(4), topic(5), topic(5),
    topic(6, { category_id: 8 }), topic(7, { visible: false }),
    topic(8, { archetype: 'private_message' }), topic(9, { pinned: true }),
    topic(10, { pinned_globally: true }), topic(11, { category_id: 99 })
  ];
  assert.deepEqual(selectTopics(topics, categoryMap, { categories: [6] }, 4).map(t => t.id), [5, 4, 3, 2]);
  assert.deepEqual(selectTopics([...topics, topic(12, { tags: ['city'] })], categoryMap, { tags: ['trains'] }, 2).map(t => t.id), [5, 4]);
});

test('forum snapshots reuse feeds and topic details, preserving literal titles and absent images for logo fallback', async () => {
  const topics = [
    topic(1, { image_url: null, title: '<script>Texte & titre</script>' }),
    topic(2, { image_url: null }),
    topic(3), topic(4), topic(5, { category_id: 8 })
  ];
  const calls = [];
  const snapshot = await collectForumSnapshot({
    count: 4,
    sections: { '/themes/': { categories: [6] }, '/themes/moc/': { categories: [6] } }
  }, async endpoint => {
    calls.push(endpoint);
    if (endpoint === '/site.json') return { categories };
    if (endpoint === '/c/6.json?order=created') return { topic_list: { topics } };
    if (endpoint === '/t/1.json') return { id: 1, post_stream: { posts: [{ post_number: 1, cooked: '<p>Sans image</p>' }] } };
    if (endpoint === '/t/2.json') return { id: 2, post_stream: { posts: [{ post_number: 1, cooked: '<img class="emoji" src="/emoji.png"><img src="/uploads/train.png">' }] } };
    assert.fail(endpoint);
  }, new Date('2026-12-01T12:00:00Z'));
  const cards = snapshot.sections['/themes/'].topics;
  assert.equal(cards.length, 4);
  assert.equal(cards[3].title, '<script>Texte & titre</script>');
  assert.equal(cards[3].image, null);
  assert.equal(cards[2].image, 'https://forum.freelug.org/uploads/train.png');
  assert.equal(calls.filter(endpoint => endpoint.startsWith('/c/')).length, 1);
  assert.equal(calls.filter(endpoint => endpoint.startsWith('/t/')).length, 2);
  assert.equal(snapshot.updated_at, '2026-12-01T12:00:00.000Z');
});

test('forum pagination fills the requested count and keeps creation-date ordering', async () => {
  const calls = [];
  const result = await collectForumSnapshot({ count: 2, sections: { '/': {} } }, async endpoint => {
    calls.push(endpoint);
    if (endpoint === '/site.json') return { categories };
    if (endpoint === '/latest.json?order=created') return {
      topic_list: { topics: [topic(4, { pinned: true }), topic(3)], more_topics_url: '/latest?page=1' }
    };
    if (endpoint === '/latest.json?page=1&order=created') return { topic_list: { topics: [topic(2), topic(1)] } };
    assert.fail(endpoint);
  });
  assert.deepEqual(result.sections['/'].topics.map(t => t.id), [3, 2]);
  assert.equal(calls.length, 3);
});

test('forum refresh rejects private mappings, malformed responses and failed requests instead of publishing empty success', async () => {
  await assert.rejects(collectForumSnapshot({ count: 4, sections: { '/': { categories: [8] } } },
    async () => ({ categories })), /private forum category/);
  await assert.rejects(collectForumSnapshot({ count: 4, sections: { '/': {} } },
    async endpoint => endpoint === '/site.json' ? { categories } : {}), /missing topic list/);
  const calls = [];
  await assert.rejects(collectForumSnapshot({ count: 4, sections: { '/': {}, '/themes/': { categories: [6] } } },
    async endpoint => {
      calls.push(endpoint);
      if (endpoint === '/site.json') return { categories };
      throw new Error('HTTP 429');
    }), /HTTP 429/);
  assert.deepEqual(calls, ['/site.json', '/latest.json?order=created']);
});

test('forum images ignore avatars, emoji and onebox icons, and never output non-HTTPS sources', () => {
  const detail = { post_stream: { posts: [{ post_number: 1, cooked: `
    <img class="avatar" src="/avatar.png"><img class="emoji" src="/emoji.png">
    <img class="site-icon" src="/favicon.png"><img width="16" src="/tiny.png">
    <img src="javascript:alert(1)"><img src="https://images.example.org/train.webp">`
  }] } };
  assert.equal(topicImage({ image_url: 'javascript:alert(1)' }, detail), 'https://images.example.org/train.webp');
  assert.equal(topicImage({}, { post_stream: { posts: [{ post_number: 2, cooked: '<img src="/reply.png">' }] } }), null);
});

test('public forum requests follow only same-origin canonical redirects and surface HTTP errors', async () => {
  const calls = [];
  assert.deepEqual(await fetchForumJson('/tag/trains.json', async url => {
    calls.push(url);
    return calls.length === 1
      ? new Response(null, { status: 301, headers: { Location: '/tag/trains/90.json' } })
      : Response.json({ topic_list: { topics: [] } });
  }), { topic_list: { topics: [] } });
  assert.deepEqual(calls, ['https://forum.freelug.org/tag/trains.json', 'https://forum.freelug.org/tag/trains/90.json']);
  await assert.rejects(fetchForumJson('/latest.json', async () =>
    new Response(null, { status: 302, headers: { Location: 'https://elsewhere.example/' } })), /left the public forum/);
  await assert.rejects(fetchForumJson('/latest.json', async () =>
    new Response(null, { status: 429 })), /latest.json.*HTTP 429/);
});
