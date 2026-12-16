const { loadPage, PAGES } = require('./helpers');

describe.each(PAGES)('Accessibility — $name ($path)', ({ path: pagePath }) => {
  let doc;

  beforeAll(() => {
    doc = loadPage(pagePath);
  });

  test('header contains a logo link with aria-label or text content', () => {
    const logo = doc.querySelector('header .logo');
    expect(logo).not.toBeNull();
    const accessible =
      logo.getAttribute('aria-label') ||
      logo.textContent.trim().length > 0;
    expect(accessible).toBeTruthy();
  });

  test('nav links have visible text', () => {
    const links = doc.querySelectorAll('nav a');
    expect(links.length).toBeGreaterThan(0);
    links.forEach((a) => {
      expect(a.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('decorative SVGs have aria-hidden="true"', () => {
    const svgs = doc.querySelectorAll('svg');
    svgs.forEach((svg) => {
      const parent = svg.parentElement;
      const isInsideLink =
        parent && (parent.tagName === 'A' || parent.tagName === 'BUTTON');
      if (isInsideLink || svg.classList.contains('check-icon')) {
        expect(svg.getAttribute('aria-hidden')).toBe('true');
      }
    });
  });

  test('all <a> elements have an href attribute', () => {
    const links = doc.querySelectorAll('a');
    links.forEach((a) => {
      expect(a.hasAttribute('href')).toBe(true);
    });
  });

  test('footer exists', () => {
    const footer = doc.querySelector('footer');
    expect(footer).not.toBeNull();
  });

  test('footer contains navigation links', () => {
    const footerLinks = doc.querySelectorAll('footer a');
    expect(footerLinks.length).toBeGreaterThanOrEqual(4);
  });

  test('page has a header element', () => {
    expect(doc.querySelector('header')).not.toBeNull();
  });
});

describe('Home page — additional accessibility', () => {
  let doc;

  beforeAll(() => {
    doc = loadPage('index.html');
  });

  test('hero section has an h1', () => {
    const h1 = doc.querySelector('.hero h1, .hero-title');
    expect(h1).not.toBeNull();
    expect(h1.textContent.trim().length).toBeGreaterThan(0);
  });

  test('has only one h1 element', () => {
    const h1s = doc.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('contact section has a mailto link', () => {
    const mailto = doc.querySelector('a[href^="mailto:"]');
    expect(mailto).not.toBeNull();
    expect(mailto.getAttribute('href')).toContain('madadh.systems');
  });
});
