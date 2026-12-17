const test = require('node:test');
const assert = require('node:assert/strict');
const Blog = require('../model/Blog');
const { createBlog, updateBlog, getBlogs, getBlogById } = require('../controllers/blogController');

async function request(handler, req) {
  const res = {
    code: 200,
    status(code) { this.code = code; return this; },
    json(data) { this.body = data; },
  };
  await handler(req, res);
  return res;
}

test('a title-only draft stays private until all publication fields are supplied', async (t) => {
  // Exercise Mongoose validation without opening a database connection.
  let stored;
  t.mock.method(Blog.prototype, 'save', async function () {
    await this.validate();
    stored = this.toObject();
    return this;
  });
  t.mock.method(Blog, 'findById', async () => Blog.hydrate(stored));
  const unpin = t.mock.method(Blog, 'updateMany', async () => {});
  const draft = await request(createBlog, {
    body: { title: 'Test draft', isPublished: false, featured: true },
  });
  assert.equal(draft.code, 201);
  assert.equal(stored.isPublished, false);
  assert.equal(stored.featured, false);
  assert.equal(unpin.mock.callCount(), 0);

  const slug = stored.slug;
  const edit = body => request(updateBlog, { params: { id: stored._id }, body });
  assert.equal((await edit({ isPublished: true })).code, 400);
  assert.equal((await edit({ isPublished: 'false' })).code, 400);
  assert.equal(stored.isPublished, false);

  const fields = { description: 'Summary', content: 'First paragraph.\n\nSecond paragraph.', publishedDate: '2026-12-17' };
  assert.equal((await edit({ ...fields, isPublished: true })).code, 400);
  const published = await edit({ ...fields, images: ['/uploads/cover.jpg'], isPublished: true, featured: true });
  assert.equal(published.code, 200);
  assert.equal(stored.isPublished, true);
  assert.equal(unpin.mock.callCount(), 1);
  assert.equal((await edit({ content: ' ' })).code, 400);
  assert.equal((await edit({ isPublished: false })).code, 200);
  assert.equal(stored.isPublished, false);
  assert.equal(stored.featured, false);
  assert.equal(stored.content, fields.content);
  assert.equal(stored.slug, slug);
});

test('public list and direct article lookups exclude drafts and keep an empty database empty', async (t) => {
  const list = t.mock.method(Blog, 'find', () => ({
    select() { return this; },
    sort() { return this; },
    async lean() { return []; },
  }));
  const detail = t.mock.method(Blog, 'findOne', () => ({
    select() { return this; },
    async lean() { return null; },
  }));
  const result = await request(getBlogs, { query: {} });
  assert.deepEqual(result.body, { success: true, count: 0, data: [] });
  assert.deepEqual(list.mock.calls[0].arguments[0].isPublished, { $ne: false });
  const missing = await request(getBlogById, { params: { id: 'hidden-post' } });
  assert.equal(missing.code, 404);
  assert.deepEqual(detail.mock.calls[0].arguments[0], { slug: 'hidden-post', isPublished: { $ne: false } });
});
