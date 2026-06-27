const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');

function loadPage(relPath) {
  const filePath = path.join(ROOT, relPath);
  const html = fs.readFileSync(filePath, 'utf-8');
  const dom = new JSDOM(html, { url: `file://${filePath}` });
  return dom.window.document;
}

function loadCSS(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
}

function fileExists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

const PAGES = [
  { path: 'index.html', name: 'Home' },
  { path: 'about/index.html', name: 'About' },
  { path: 'architecture/index.html', name: 'Architecture' },
  { path: 'evidence/index.html', name: 'Evidence' },
];

module.exports = { loadPage, loadCSS, fileExists, PAGES, ROOT };
