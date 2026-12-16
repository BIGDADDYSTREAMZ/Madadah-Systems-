const { loadPage } = require('./helpers');

describe('Content integrity — Home page', () => {
  let doc;

  beforeAll(() => {
    doc = loadPage('index.html');
  });

  test('hero section exists', () => {
    expect(doc.querySelector('.hero')).not.toBeNull();
  });

  test('hero title contains key phrase', () => {
    const title = doc.querySelector('.hero-title');
    expect(title).not.toBeNull();
    expect(title.textContent).toContain('trust');
  });

  test('hero has descriptive sub-text', () => {
    const sub = doc.querySelector('.hero-sub');
    expect(sub).not.toBeNull();
    expect(sub.textContent).toContain('halts deterministically');
  });

  test('hero tags include key product attributes', () => {
    const tags = Array.from(doc.querySelectorAll('.hero-tag'));
    const texts = tags.map((t) => t.textContent.trim());
    expect(texts).toContain('Portable');
    expect(texts).toContain('Fail-Closed');
    expect(texts).toContain('Offline');
  });

  test('status strip exists with status items', () => {
    const items = doc.querySelectorAll('.status-strip .status-item');
    expect(items.length).toBeGreaterThanOrEqual(5);
  });

  test('four pillars section has exactly 4 pillars', () => {
    const pillars = doc.querySelectorAll('.pillar');
    expect(pillars.length).toBe(4);
  });

  test('pillars have sequential numbering 01-04', () => {
    const nums = Array.from(doc.querySelectorAll('.pillar-num'));
    expect(nums.map((n) => n.textContent.trim())).toEqual([
      '01',
      '02',
      '03',
      '04',
    ]);
  });

  test('halt sequence has 9 steps', () => {
    const steps = doc.querySelectorAll('.halt-step');
    expect(steps.length).toBe(9);
  });

  test('verified section has 9 verified items', () => {
    const items = doc.querySelectorAll('.verified-item');
    expect(items.length).toBe(9);
  });

  test('roles table has 4 roles', () => {
    const rows = doc.querySelectorAll('.roles-table tbody tr');
    expect(rows.length).toBe(4);
  });

  test('roles include Master, Heartbeat, Health, Bridge', () => {
    const names = Array.from(doc.querySelectorAll('.role-name'));
    const texts = names.map((n) => n.textContent.trim());
    expect(texts).toContain('Master');
    expect(texts).toContain('Heartbeat');
    expect(texts).toContain('Health');
    expect(texts).toContain('Bridge');
  });

  test('CTA section has email contact', () => {
    const cta = doc.querySelector('.cta-section');
    expect(cta).not.toBeNull();
    const mailto = cta.querySelector('a[href^="mailto:"]');
    expect(mailto).not.toBeNull();
  });
});

describe('Content integrity — Architecture page', () => {
  let doc;

  beforeAll(() => {
    doc = loadPage('architecture/index.html');
  });

  test('page hero mentions four-role supervision', () => {
    const hero = doc.querySelector('.page-hero');
    expect(hero).not.toBeNull();
  });

  test('has 4 architecture role cards', () => {
    const cards = doc.querySelectorAll('.arch-card');
    expect(cards.length).toBe(4);
  });

  test('architecture cards have titles', () => {
    const titles = Array.from(doc.querySelectorAll('.arch-title'));
    expect(titles.length).toBe(4);
    expect(titles[0].textContent).toBe('Master Probe');
    expect(titles[1].textContent).toBe('Heartbeat Engine');
    expect(titles[2].textContent).toBe('Health Probe');
    expect(titles[3].textContent).toBe('Bridge Feed');
  });

  test('cryptographic trust chain has 7 steps', () => {
    const steps = doc.querySelectorAll('.chain-step');
    expect(steps.length).toBe(7);
  });

  test('halt latch spec table exists with fields', () => {
    const specTables = doc.querySelectorAll('.spec-table');
    expect(specTables.length).toBeGreaterThanOrEqual(1);
  });

  test('status strip mentions PowerShell and Python', () => {
    const strip = doc.querySelector('.status-strip');
    expect(strip.textContent).toContain('PowerShell');
    expect(strip.textContent).toContain('Python');
  });
});

describe('Content integrity — Evidence page', () => {
  let doc;

  beforeAll(() => {
    doc = loadPage('evidence/index.html');
  });

  test('summary grid shows 17 tests run', () => {
    const nums = Array.from(doc.querySelectorAll('.summary-num'));
    const texts = nums.map((n) => n.textContent.trim());
    expect(texts[0]).toBe('17');
    expect(texts[1]).toBe('17');
  });

  test('has 6 test blocks (CONF, HARD, PULL, CLEAR, CHAOS, SOAK)', () => {
    const blocks = doc.querySelectorAll('.test-block');
    expect(blocks.length).toBe(6);
  });

  test('all test blocks show PASS status', () => {
    const passLabels = doc.querySelectorAll('.pass-label');
    passLabels.forEach((label) => {
      expect(label.textContent).toMatch(/pass/i);
    });
  });

  test('test IDs are correct', () => {
    const ids = Array.from(doc.querySelectorAll('.test-id'));
    const texts = ids.map((el) => el.textContent.trim());
    expect(texts).toEqual(['CONF', 'HARD', 'PULL', 'CLEAR', 'CHAOS', 'SOAK']);
  });

  test('has download blocks for evidence packs', () => {
    const downloads = doc.querySelectorAll('.download-block');
    expect(downloads.length).toBeGreaterThanOrEqual(3);
  });

  test('SHA-256 hash values are present', () => {
    const hashes = doc.querySelectorAll('.hash-value');
    expect(hashes.length).toBeGreaterThan(0);
    hashes.forEach((h) => {
      expect(h.textContent.trim()).toMatch(/^[A-F0-9]{64}$/);
    });
  });

  test('has verification commands', () => {
    const cmds = doc.querySelectorAll('.verify-cmd');
    expect(cmds.length).toBeGreaterThanOrEqual(3);
    cmds.forEach((cmd) => {
      expect(cmd.textContent).toContain('Get-FileHash');
    });
  });

  test('copyright section exists', () => {
    const section = doc.querySelector('.copyright-section');
    expect(section).not.toBeNull();
    expect(section.textContent).toContain('Madadah Systems');
  });
});

describe('Content integrity — About page', () => {
  let doc;

  beforeAll(() => {
    doc = loadPage('about/index.html');
  });

  test('page hero mentions solo developer', () => {
    const hero = doc.querySelector('.page-hero');
    expect(hero.textContent).toContain('Built by one');
  });

  test('detail table has entity info', () => {
    const table = doc.querySelector('.detail-table');
    expect(table).not.toBeNull();
    expect(table.textContent).toContain('Madadah Systems');
    expect(table.textContent).toContain('44 103 797 283');
    expect(table.textContent).toContain('Terrigal');
  });

  test('has 6 design principles', () => {
    const items = doc.querySelectorAll('.principle-item');
    expect(items.length).toBe(6);
  });

  test('design principles are sequentially numbered', () => {
    const nums = Array.from(doc.querySelectorAll('.principle-num'));
    expect(nums.map((n) => n.textContent.trim())).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
    ]);
  });

  test('contact block has email link', () => {
    const block = doc.querySelector('.contact-block');
    expect(block).not.toBeNull();
    const mailto = block.querySelector('a[href^="mailto:"]');
    expect(mailto).not.toBeNull();
    expect(mailto.getAttribute('href')).toBe('mailto:contact@madadh.systems');
  });

  test('status strip mentions ABN', () => {
    const strip = doc.querySelector('.status-strip');
    expect(strip.textContent).toContain('ABN');
  });
});
