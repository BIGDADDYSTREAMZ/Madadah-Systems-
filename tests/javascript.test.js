const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');

function loadPageWithScripts(relPath) {
  const filePath = path.join(ROOT, relPath);
  const html = fs.readFileSync(filePath, 'utf-8');
  const dom = new JSDOM(html, {
    url: `file://${filePath}`,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
  });
  return dom;
}

describe('JavaScript — IntersectionObserver reveal pattern', () => {
  test('index.html adds "js" class to <html> synchronously', () => {
    const dom = loadPageWithScripts('index.html');
    const doc = dom.window.document;
    expect(doc.documentElement.classList.contains('js')).toBe(true);
    dom.window.close();
  });

  test('about page adds "js" class to <html>', () => {
    const dom = loadPageWithScripts('about/index.html');
    expect(dom.window.document.documentElement.classList.contains('js')).toBe(true);
    dom.window.close();
  });

  test('architecture page adds "js" class to <html>', () => {
    const dom = loadPageWithScripts('architecture/index.html');
    expect(dom.window.document.documentElement.classList.contains('js')).toBe(true);
    dom.window.close();
  });

  test('evidence page adds "js" class to <html>', () => {
    const dom = loadPageWithScripts('evidence/index.html');
    expect(dom.window.document.documentElement.classList.contains('js')).toBe(true);
    dom.window.close();
  });
});

describe('JavaScript — reveal elements on each page', () => {
  test('index.html has .reveal elements', () => {
    const dom = loadPageWithScripts('index.html');
    const reveals = dom.window.document.querySelectorAll('.reveal');
    expect(reveals.length).toBeGreaterThan(0);
    dom.window.close();
  });

  test('about page has .reveal elements', () => {
    const dom = loadPageWithScripts('about/index.html');
    const reveals = dom.window.document.querySelectorAll('.reveal');
    expect(reveals.length).toBeGreaterThan(0);
    dom.window.close();
  });

  test('architecture page has .reveal elements', () => {
    const dom = loadPageWithScripts('architecture/index.html');
    const reveals = dom.window.document.querySelectorAll('.reveal');
    expect(reveals.length).toBeGreaterThan(0);
    dom.window.close();
  });

  test('evidence page has .reveal elements', () => {
    const dom = loadPageWithScripts('evidence/index.html');
    const reveals = dom.window.document.querySelectorAll('.reveal');
    expect(reveals.length).toBeGreaterThan(0);
    dom.window.close();
  });
});

describe('JavaScript — home page SVG accessibility script', () => {
  test('sets aria-hidden on verified-item SVGs', () => {
    const dom = loadPageWithScripts('index.html');
    const doc = dom.window.document;
    const svgs = doc.querySelectorAll('.verified-item svg');
    svgs.forEach((svg) => {
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.getAttribute('focusable')).toBe('false');
    });
    dom.window.close();
  });

  test('sets aria-hidden on cta-section SVGs', () => {
    const dom = loadPageWithScripts('index.html');
    const doc = dom.window.document;
    const svgs = doc.querySelectorAll('.cta-section svg');
    svgs.forEach((svg) => {
      expect(svg.getAttribute('aria-hidden')).toBe('true');
    });
    dom.window.close();
  });
});

describe('JavaScript — smooth scroll contact link', () => {
  test('home page has a contact link with onclick preventing default', () => {
    const dom = loadPageWithScripts('index.html');
    const doc = dom.window.document;
    const contactLink = doc.querySelector('nav .nav-contact');
    expect(contactLink).not.toBeNull();
    const onclick = contactLink.getAttribute('onclick');
    expect(onclick).toContain('preventDefault');
    expect(onclick).toContain('scrollIntoView');
    dom.window.close();
  });

  test('home page has a #contact section as scroll target', () => {
    const dom = loadPageWithScripts('index.html');
    const doc = dom.window.document;
    const contactSection = doc.getElementById('contact');
    expect(contactSection).not.toBeNull();
    dom.window.close();
  });
});
