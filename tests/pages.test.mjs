import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, DESIGNS, loadDesign, routesFor } from './helpers.mjs';

for (const design of DESIGNS) {
  test(`${design}: every page renders without broken text`, () => {
    for (const route of routesFor(loadDesign(design).app)) {
      const { visit, screen } = loadDesign(design); // a fresh page, so nothing carries over
      assert.ok(visit(route).length > 200, `${route} rendered almost nothing`);
      const html = screen();
      const text = html.replace(/<[^>]+>/g, ' ');
      assert.doesNotMatch(text, /\bundefined\b|\bNaN\b|\[object /, `${route} shows broken text`);
    }
  });

  test(`${design}: every local image used on a page exists`, () => {
    const { app, visit } = loadDesign(design);
    for (const route of routesFor(app)) {
      const html = visit(route);
      for (const [, path] of html.matchAll(/(?:src|data-local)="(assets\/[^"]+)"/g)) {
        assert.ok(existsSync(join(SITE, design, path)), `${route} needs missing file ${path}`);
      }
    }
  });

  test(`${design}: links between pages point to real pages`, () => {
    const { app, visit } = loadDesign(design);
    const routes = routesFor(app);
    const known = new Set([...routes, 'causes/communities', ...Object.keys(app.CAUSES).map((k) => `donate/${k}`),
      'donate/general', 'donate/volunteers']);
    for (const route of routes) {
      for (const [, target] of visit(route).matchAll(/href="#\/([^"]*)"/g)) {
        assert.ok(known.has(target), `${route} links to unknown page "${target}"`);
      }
    }
  });
}
