import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pages = globSync('build/**/*.html');
// /valentine is rendered in the browser; google*.html proves to Search Console that the site is ours
const contentPages = pages.filter((path) => !/valentine|google/.test(path));
const exists = (path) => path === '/' || ['', '.html'].some((ext) => existsSync(`build${path}${ext}`));

test('public URLs are built', () => {
  for (const path of ['/index', '/404', '/valentine', '/cv.pdf']) assert.ok(exists(path), path);
});

test('pages have content', () => {
  for (const page of contentPages) {
    assert.match(readFileSync(page, 'utf8'), /<h1/, page);
  }
});

test('shared pages have a preview image', () => {
  for (const page of contentPages) {
    const [, path] = readFileSync(page, 'utf8').match(/og:image" content="https:\/\/[^/]+([^"]+)/) ?? [];
    assert.ok(path && exists(path), page);
  }
});

test('/valentine stays out of search engines', () => {
  assert.match(readFileSync('build/valentine.html', 'utf8'), /name="robots" content="noindex"/);
  assert.doesNotMatch(readFileSync('build/sitemap.xml', 'utf8'), /valentine/);
});

test('internal links and assets resolve', () => {
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    for (const [, path] of html.matchAll(/(?:href|src|component-url|renderer-url)="(\/[^"#?]*)/g)) {
      assert.ok(exists(path), `${page} links to missing ${path}`);
    }
  }
});
