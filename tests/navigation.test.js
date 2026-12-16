const path = require('path');
const { loadPage, fileExists, PAGES } = require('./helpers');

describe('Navigation link integrity', () => {
  describe.each(PAGES)('$name ($path)', ({ path: pagePath }) => {
    let doc;
    let pageDir;

    beforeAll(() => {
      doc = loadPage(pagePath);
      pageDir = path.dirname(pagePath);
    });

    test('all internal href links point to existing files', () => {
      const links = doc.querySelectorAll('a[href]');
      links.forEach((a) => {
        const href = a.getAttribute('href');
        if (
          href.startsWith('mailto:') ||
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('#')
        ) {
          return;
        }
        const cleanHref = href.split('#')[0];
        if (!cleanHref) return;
        const resolved = path.join(pageDir, cleanHref);
        expect(fileExists(resolved)).toBe(true);
      });
    });

    test('logo links to index.html', () => {
      const logo = doc.querySelector('.logo');
      expect(logo).not.toBeNull();
      const href = logo.getAttribute('href');
      expect(href).toMatch(/index\.html$/);
    });
  });

  test('home page nav links cover all main sections', () => {
    const doc = loadPage('index.html');
    const navLinks = Array.from(doc.querySelectorAll('nav a'));
    const hrefs = navLinks.map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('index.html');
    expect(hrefs.some((h) => h.includes('architecture'))).toBe(true);
    expect(hrefs.some((h) => h.includes('evidence'))).toBe(true);
    expect(hrefs.some((h) => h.includes('about'))).toBe(true);
  });

  test('footer links match nav links on home page', () => {
    const doc = loadPage('index.html');
    const footerLinks = Array.from(doc.querySelectorAll('.footer-nav a'));
    const footerHrefs = footerLinks.map((a) => a.getAttribute('href')).sort();
    expect(footerHrefs).toContain('index.html');
    expect(footerHrefs.some((h) => h.includes('architecture'))).toBe(true);
    expect(footerHrefs.some((h) => h.includes('evidence'))).toBe(true);
    expect(footerHrefs.some((h) => h.includes('about'))).toBe(true);
  });

  test('each sub-page nav has an active link matching current page', () => {
    const subPages = PAGES.filter((p) => p.path !== 'index.html');
    subPages.forEach(({ path: pagePath, name }) => {
      const doc = loadPage(pagePath);
      const active = doc.querySelector('nav a.active');
      expect(active).not.toBeNull();
      expect(active.textContent.trim()).toBe(name);
    });
  });

  test('home page nav marks Home as active', () => {
    const doc = loadPage('index.html');
    const active = doc.querySelector('nav a.active');
    expect(active).not.toBeNull();
    expect(active.textContent.trim()).toBe('Home');
  });

  test('evidence page download links point to existing zip files', () => {
    const doc = loadPage('evidence/index.html');
    const downloadLinks = doc.querySelectorAll('a[download]');
    expect(downloadLinks.length).toBeGreaterThan(0);
    downloadLinks.forEach((a) => {
      const href = a.getAttribute('href');
      const resolved = path.join('evidence', href);
      expect(fileExists(resolved)).toBe(true);
    });
  });
});
