const { loadCSS } = require('./helpers');

describe('CSS custom properties (style.css)', () => {
  let css;

  beforeAll(() => {
    css = loadCSS('style.css');
  });

  const requiredVars = [
    '--black',
    '--off',
    '--border',
    '--dim',
    '--muted',
    '--mid',
    '--light',
    '--white',
    '--amber',
    '--amber2',
    '--red',
    '--redglow',
  ];

  test.each(requiredVars)('defines custom property %s', (varName) => {
    expect(css).toContain(`${varName}:`);
  });

  test('--black is #080808', () => {
    expect(css).toMatch(/--black:\s*#080808/);
  });

  test('--amber is #c8a05a', () => {
    expect(css).toMatch(/--amber:\s*#c8a05a/);
  });

  test('--white is #f0ede8', () => {
    expect(css).toMatch(/--white:\s*#f0ede8/);
  });

  test('body uses Syne font family', () => {
    expect(css).toMatch(/font-family:.*'Syne'/);
  });

  test('imports JetBrains Mono and Syne from Google Fonts', () => {
    expect(css).toMatch(/@import url\(.*fonts\.googleapis\.com.*JetBrains\+Mono/);
    expect(css).toMatch(/@import url\(.*fonts\.googleapis\.com.*Syne/);
  });

  test('body sets overflow-x: hidden', () => {
    expect(css).toMatch(/overflow-x:\s*hidden/);
  });

  test('header is position: fixed', () => {
    expect(css).toMatch(/header\s*\{[^}]*position:\s*fixed/);
  });

  test('header has backdrop-filter: blur', () => {
    expect(css).toMatch(/backdrop-filter:\s*blur/);
  });

  test('defines fadeUp keyframes', () => {
    expect(css).toMatch(/@keyframes\s+fadeUp/);
  });

  test('.reveal class has opacity and transform transition', () => {
    expect(css).toMatch(/\.reveal\b/);
    expect(css).toMatch(/transition:.*opacity/);
  });

  test('supports prefers-reduced-motion media query', () => {
    expect(css).toContain('prefers-reduced-motion');
  });

  test('has mobile breakpoint at 900px', () => {
    expect(css).toContain('max-width: 900px');
  });

  test('.status-dot has green background by default', () => {
    expect(css).toMatch(/\.status-dot\s*\{[^}]*background:\s*#2d8a4e/);
  });

  test('.status-dot.amber has amber background', () => {
    expect(css).toMatch(/\.status-dot\.amber\s*\{[^}]*background:\s*var\(--amber\)/);
  });
});
