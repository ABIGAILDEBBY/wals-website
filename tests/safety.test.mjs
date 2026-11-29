/* This public copy is a design preview. These rules stop it from ever taking
   money, sending messages or publishing private material by mistake. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { basename } from 'node:path';
import { ROOT, SITE, DESIGNS, read, walk, rel, loadDesign, routesFor } from './helpers.mjs';

const textFiles = walk(SITE).filter((f) => /\.(html|js|css|svg|md)$/.test(f));

/* Only photographs that have been reviewed for the public copy. Adding one means
   adding it here, which a reviewer will see in the pull request. */
const APPROVED_PHOTOS = new Set(['community-meeting.webp', 'field-farmer.webp',
  'kofi-pare-land.webp', 'onakwase-road.webp', 'river-ayensu.webp']);
const APPROVED_EMAILS = new Set(['info@walsfoundation.org']);

test('no phone numbers or dial codes that could receive money', () => {
  for (const file of textFiles) {
    const source = read(file);
    assert.doesNotMatch(source, /(?<![\w.%])(?:\+?233[\s-]?\d{2}|0[235]\d)[\s-]?\d{3}[\s-]?\d{4}(?!\w)/, `phone number in ${rel(file)}`);
    assert.doesNotMatch(source, /\*\d{3}\*\d+#/, `dial code in ${rel(file)}`);
  }
});

test('no unexpected email addresses', () => {
  for (const file of textFiles) {
    for (const [email] of read(file).matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
      assert.ok(APPROVED_EMAILS.has(email), `unexpected email address in ${rel(file)}`);
    }
  }
});

test('only reviewed photographs are published', () => {
  for (const file of walk(SITE).filter((f) => f.includes('/assets/photos/'))) {
    assert.ok(APPROVED_PHOTOS.has(basename(file)), `unreviewed photograph: ${rel(file)}`);
  }
});

test('images stay under 1.5 MB', () => {
  for (const file of walk(SITE).filter((f) => /\.(png|jpe?g|webp|gif)$/.test(f))) {
    assert.ok(statSync(file).size < 1.5 * 1024 * 1024, `${rel(file)} is too large`);
  }
});

for (const design of DESIGNS) {
  test(`${design}: payments are switched off`, () => {
    const { visit, element } = loadDesign(design);
    visit('donate');
    assert.match(element('#pay').innerHTML, /Payments are switched off/);
  });

  test(`${design}: the app cannot send what visitors type`, () => {
    const source = read(SITE, design, 'app.js');
    assert.match(source, /Design preview: nothing was sent\./);
    assert.doesNotMatch(source, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|location\.href\s*=\s*'mailto:/);
  });

  test(`${design}: photographs only load from this site or the foundation's storage`, () => {
    const { app, visit } = loadDesign(design);
    for (const route of routesFor(app)) {
      for (const [, url] of visit(route).matchAll(/<img[^>]+src="(https?:[^"]+)"/g)) {
        assert.ok(url.startsWith('https://storage.googleapis.com/wals_admins_test/'), `${route} loads ${url}`);
      }
    }
  });
}

test('house style: no em dashes', () => {
  const docs = walk(ROOT).filter((f) => !f.includes('/.git/') && /\.(html|js|mjs|css|md|yml|json)$/.test(f));
  for (const file of docs) assert.ok(!read(file).includes(String.fromCharCode(0x2014)), `em dash in ${rel(file)}`);
});
