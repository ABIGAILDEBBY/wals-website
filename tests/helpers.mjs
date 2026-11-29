import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const SITE = join(ROOT, 'site');
export const DESIGNS = ['design-a', 'design-b'];
export const LIVE_URL = 'https://wals-foundation.github.io/wals-website/';

export const read = (...parts) => readFileSync(join(...parts), 'utf8');

export function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}
export const rel = (path) => relative(ROOT, path);

/* Runs a design in a minimal stand-in for the browser, so every page can be
   rendered and inspected without installing any packages. */
export function loadDesign(design) {
  const elements = new Map();
  const makeElement = () => ({
    innerHTML: '', textContent: '', value: '', hidden: false, open: false, href: '',
    dataset: {}, style: { setProperty() {} }, className: '',
    classList: { add() {}, remove() {}, toggle: () => false, contains: () => false },
    setAttribute() {}, removeAttribute() {}, getAttribute: () => null,
    addEventListener() {}, scrollIntoView() {}, focus() {}, close() {}, showModal() {},
    querySelectorAll: () => [],
  });
  const element = (selector) => {
    if (!elements.has(selector)) elements.set(selector, makeElement());
    return elements.get(selector);
  };
  const context = {
    document: {
      title: '', documentElement: makeElement(),
      querySelector: element, querySelectorAll: () => [],
      getElementById: element, addEventListener() {}, createElement: makeElement,
    },
    location: { hash: '', href: '' },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    navigator: {},
    matchMedia: () => ({ matches: false }),
    addEventListener() {}, scrollTo() {}, scrollY: 0,
    setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, clearTimeout() {},
    requestAnimationFrame: () => 0, performance: { now: () => 0 },
  };
  context.window = context;
  vm.createContext(context);
  const source = read(SITE, design, 'data.js') + '\n' + read(SITE, design, 'app.js') +
    '\n;globalThis.app = { render, CAUSES, NEWS, TX, TX_CATS, TX_RAW, SPEND };';
  vm.runInContext(source, context, { filename: `${design}/app.js` });
  const { app } = context;
  const visit = (route) => {
    context.location.hash = '#/' + route;
    app.render();
    return element('#main').innerHTML;
  };
  /* Everything a visitor would see, including areas filled in after the page loads. */
  const screen = () => ['#main', '#rows', '#sum', '#pager', '#pay', '#line', '#methods']
    .filter((selector) => elements.has(selector)).map((selector) => elements.get(selector).innerHTML).join(' ');
  return { app, element, visit, screen, context };
}

export function routesFor(app) {
  return [
    'home', 'about', 'causes', 'causes/programs', 'causes/projects',
    ...Object.keys(app.CAUSES).map((key) => `causes/${key}`),
    'financials', 'financials/transactions', 'donate', 'donate/excursion',
    'get-involved', 'volunteer', 'partner', 'contact', 'contact/membership',
    'news', 'gallery', 'faqs',
  ];
}
