const { loadPage, PAGES } = require('./helpers');

describe.each(PAGES)('HTML structure — $name ($path)', ({ path: pagePath }) => {
  let doc;

  beforeAll(() => {
    doc = loadPage(pagePath);
  });

  test('has <!DOCTYPE html> (document is HTML5)', () => {
    expect(doc.doctype).not.toBeNull();
    expect(doc.doctype.name).toBe('html');
  });

  test('html element has lang="en"', () => {
    expect(doc.documentElement.getAttribute('lang')).toBe('en');
  });

  test('has <meta charset="UTF-8">', () => {
    const meta = doc.querySelector('meta[charset]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('charset').toUpperCase()).toBe('UTF-8');
  });

  test('has viewport meta tag', () => {
    const meta = doc.querySelector('meta[name="viewport"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toContain('width=device-width');
  });

  test('has a <title> element with content', () => {
    const title = doc.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.trim().length).toBeGreaterThan(0);
  });

  test('title contains MADADH', () => {
    const title = doc.querySelector('title');
    expect(title.textContent).toMatch(/MADADH/i);
  });

  test('has a meta description', () => {
    const meta = doc.querySelector('meta[name="description"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content').length).toBeGreaterThan(20);
  });

  test('has color-scheme meta set to dark', () => {
    const meta = doc.querySelector('meta[name="color-scheme"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toBe('dark');
  });

  test('links the shared stylesheet', () => {
    const link = doc.querySelector('link[rel="stylesheet"]');
    expect(link).not.toBeNull();
    const href = link.getAttribute('href');
    expect(href).toMatch(/style\.css$/);
  });
});
