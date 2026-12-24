import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pages = globSync('build/**/*.html');
const exists = (path) => path === '/' || ['', '.html'].some((ext) => existsSync(`build${path}${ext}`));

test('public URLs are built', () => {
  for (const path of ['/index', '/404', '/valentine', '/cv.pdf']) assert.ok(exists(path), path);
});

test('pages have content', () => {
  // /valentine is rendered in the browser
  for (const page of pages.filter((path) => path !== 'build/valentine.html')) {
    assert.match(readFileSync(page, 'utf8'), /<h1/, page);
  }
});

test('internal links and assets resolve', () => {
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    for (const [, path] of html.matchAll(/(?:href|src|component-url|renderer-url)="(\/[^"#?]*)/g)) {
      assert.ok(exists(path), `${page} links to missing ${path}`);
    }
  }
});
