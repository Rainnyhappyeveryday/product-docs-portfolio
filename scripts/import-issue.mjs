import { readFileSync, writeFileSync } from 'node:fs';

const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
const issue = event.issue;
const marker = /^PORTFOLIO_PRODUCT_V1\r?\n/;
if (!issue || issue.user?.login !== 'Rainnyhappyeveryday' || !marker.test(issue.body ?? '')) process.exit(0);

const input = JSON.parse(issue.body.replace(marker, ''));
const title = String(input.title ?? '').trim();
const description = String(input.description ?? '').trim();
const categoryId = String(input.categoryId ?? '');
const categories = new Set(['blackboard', 'fanya', 'temporary', 'me', 'pending']);
function safeUrl(value) {
  if (!value) return '';
  const url = new URL(String(value));
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported link');
  return url.toString();
}
if (!title || title.length > 80 || description.length > 500 || !categories.has(categoryId)) throw new Error('Invalid product content');
const demoUrl = safeUrl(input.demoUrl);
const notesUrl = safeUrl(input.notesUrl);

const themes = {
  blackboard: ['#f3c42d', '#181d19', 'SUPER BLACKBOARD'],
  fanya: ['#b8c8c9', '#173b55', 'FANYA CLASSROOM'],
  temporary: ['#e2e9df', '#20483d', 'SIDE PROJECTS'],
  me: ['#afb8b7', '#1e3d47', 'ME'],
  pending: ['#f3c42d', '#4b331c', 'TO BE SORTED']
};
const xml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]));
const [background, ink, label] = themes[categoryId];
const lines = [Array.from(title).slice(0, 9).join(''), Array.from(title).slice(9, 18).join('')];
const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="${background}"/><circle cx="1040" cy="96" r="290" fill="#fff" opacity=".22"/><text x="70" y="86" fill="${ink}" font-family="Arial,sans-serif" font-size="25" font-weight="700" letter-spacing="5">PRODUCT / ${label}</text><text x="68" y="318" fill="${ink}" font-family="Arial,'Noto Sans SC',sans-serif" font-size="72" font-weight="700">${xml(lines[0])}</text><text x="68" y="415" fill="${ink}" font-family="Arial,'Noto Sans SC',sans-serif" font-size="72" font-weight="700">${xml(lines[1])}</text><g fill="none" stroke="${ink}" stroke-width="18" opacity=".65"><rect x="740" y="138" width="280" height="260" rx="28"/><path d="M785 205h190M785 272h130M785 339h160" stroke-linecap="round"/></g><text x="70" y="600" fill="${ink}" font-family="Arial,sans-serif" font-size="24" letter-spacing="6">SELECTED PRODUCT WORKS</text></svg>`;

const path = 'public/github-products.json';
const archive = JSON.parse(readFileSync(path, 'utf8'));
const id = `github-issue-${issue.number}`;
if (!archive.products.some(product => product.id === id)) {
  archive.products.push({ id, title, description, categoryId, demoUrl, notesUrl, createdAt: issue.created_at, coverSvg });
  writeFileSync(path, JSON.stringify(archive));
  console.log(`Imported product from issue #${issue.number}`);
}
