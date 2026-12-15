import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  filterProjectsByCategory,
  getCategoryCounts,
  isValidEmail,
  resolveProjectSlug,
  validateInquiryBrief,
} from './portfolio-logic';

test('portfolio contains all 7 requested projects across exact 5 filter categories', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 7);
  assert.deepEqual(PORTFOLIO_CATEGORIES, [
    'All',
    'Full-Stack & AI',
    'Environmental',
    'SIA',
    'DIT & Systems',
  ]);
});

test('category counts match expected distribution and sum to total project count', () => {
  const counts = getCategoryCounts(PORTFOLIO_PROJECTS);
  assert.equal(counts.All, 7);
  assert.equal(counts['Full-Stack & AI'], 3);
  assert.equal(counts['DIT & Systems'], 2);
  assert.equal(counts.Environmental, 1);
  assert.equal(counts.SIA, 1);
  assert.equal(
    counts['Full-Stack & AI'] +
      counts['DIT & Systems'] +
      counts.Environmental +
      counts.SIA,
    counts.All
  );
});

test('filterProjectsByCategory returns matching subsets cleanly', () => {
  assert.equal(filterProjectsByCategory(PORTFOLIO_PROJECTS, 'All').length, 7);
  const aiProjects = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    'Full-Stack & AI'
  );
  assert.deepEqual(
    aiProjects.map((p) => p.slug),
    ['repair', 'akustika-mission-control', 'propguard-mt5']
  );

  const envProjects = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    'Environmental'
  );
  assert.deepEqual(
    envProjects.map((p) => p.slug),
    ['environmental-monitoring']
  );

  const siaProjects = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'SIA');
  assert.deepEqual(
    siaProjects.map((p) => p.slug),
    ['socioeconomic-sia-surveys']
  );

  const ditProjects = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    'DIT & Systems'
  );
  assert.deepEqual(
    ditProjects.map((p) => p.slug),
    ['ai-cloud-pipelines', 'film-production-dit']
  );
});

test('resolveProjectSlug normalizes valid slugs and falls back to repair', () => {
  const slugs = PORTFOLIO_PROJECTS.map((p) => p.slug);
  assert.equal(resolveProjectSlug('PROPGUARD-MT5', slugs), 'propguard-mt5');
  assert.equal(resolveProjectSlug('  repair  ', slugs), 'repair');
  assert.equal(resolveProjectSlug('unknown-slug', slugs), 'repair');
  assert.equal(resolveProjectSlug(null, slugs), 'repair');
});

test('email and inquiry validation reject incomplete input and accept valid briefs', () => {
  assert.equal(isValidEmail('lemmiy95@gmail.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail(''), false);

  const invalidResult = validateInquiryBrief(
    { name: 'Farah', email: 'not-an-email', location: 'Kuching', notes: 'Hello' },
    'Full-Stack & AI'
  );
  assert.equal(invalidResult.valid, false);

  const validResult = validateInquiryBrief(
    {
      name: 'Farah Rahman',
      email: 'farah@sarawaktech.my',
      location: 'Kuching, Sarawak',
      notes: 'Looking to build an ML predictive maintenance dashboard.',
    },
    'Full-Stack & AI'
  );
  assert.equal(validResult.valid, true);
  assert.match(validResult.message, /Alim Nasrudin/);
  assert.match(validResult.message, /Farah Rahman/);
});
