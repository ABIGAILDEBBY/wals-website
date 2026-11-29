import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { SITE, LIVE_URL, read, walk, rel } from './helpers.mjs';

const pages = walk(SITE).filter((f) => f.endsWith('.html'));

test('there are three entry pages', () => assert.equal(pages.length, 3));

for (const page of pages) {
  const html = read(page);

  test(`${rel(page)}: is clearly marked as a preview and not listed in search`, () => {
    assert.match(html, /class="preview"[\s\S]{0,300}not the official website/);
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  });

  test(`${rel(page)}: has the basics every page needs`, () => {
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<meta name="viewport"/);
    assert.match(html, /<title>[^<]+<\/title>/);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\balt="/, `image without alt text: ${tag}`);
  });

  test(`${rel(page)}: local files it refers to exist`, () => {
    for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:|#|data:)/.test(url)) continue;
      const target = join(dirname(page), url.split(/[?#]/)[0]);
      assert.ok(existsSync(target), `missing ${url}`);
    }
  });

  test(`${rel(page)}: link preview is complete`, () => {
    for (const property of ['og:title', 'og:description', 'og:image', 'og:url']) {
      assert.match(html, new RegExp(`<meta property="${property}" content="[^"]+">`), `missing ${property}`);
    }
    const [, image] = html.match(/<meta property="og:image" content="([^"]+)">/);
    assert.ok(image.startsWith(LIVE_URL), 'preview image must be hosted on this site');
    assert.ok(existsSync(join(SITE, image.slice(LIVE_URL.length))), 'preview image file is missing');
  });
}
