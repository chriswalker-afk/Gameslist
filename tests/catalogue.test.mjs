import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { games, categories } from '../games.js';

const expected = ['ink','index','nova','balance','cannongraphs','calculuscountdown','brew','shapeweaver','pileup','bloop','shadow','snow','sampling','lds','words'];
test('all fifteen selected sites appear exactly once', () => {
 assert.equal(games.length, 15);
 assert.deepEqual(games.map(g => g.id), expected);
 assert.equal(new Set(games.map(g => g.url)).size, 15);
});
test('all metadata and local previews are valid', () => {
 const ids = new Set(categories.map(c => c.id));
 for(const game of games) {
  assert.ok(ids.has(game.category), game.id);
  assert.ok(game.title.length > 3 && game.desc.length > 60, game.id);
  assert.ok(game.topics.length && game.courses.length, game.id);
  assert.match(game.url, /^https:\/\//);
  assert.match(game.image, /^\.\/assets\/previews\/[a-z]+\.svg$/);
  assert.ok(existsSync(new URL('../'+game.image, import.meta.url)),game.image);
 }
});
test('page has search, filter, accessibility and result elements', () => {
 const html=readFileSync(new URL('../index.html', import.meta.url),'utf8');
 for(const id of ['search','course-filters','topic-filters','games-grid','results','empty']) assert.ok(html.includes('id="'+id+'"'),id);
 assert.ok(html.includes('href="#games"'));
 assert.ok(html.includes('name="viewport"'));
});
test('unselected unfinished games are absent', () => {
 assert.ok(!games.some(g=>/Yangzhou|Graphlings|RogueMaths/i.test(g.title)));
});

test('balance game is listed with its production URL and algebra filters', () => {
 const game = games.find(g => g.id === 'balance');
 assert.equal(game.url, 'https://balance.mrwalkermaths.com/');
 assert.equal(game.category, 'algebra');
 assert.ok(game.courses.includes('KS3') && game.courses.includes('IGCSE 4MA1'));
});
test('static game totals match the catalogue', () => {
 const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
 assert.ok(html.includes(`Explore ${games.length} original maths games`));
 assert.ok(html.includes(`${games.length} original games`));
 assert.ok(html.includes(`Showing ${games.length} games`));
});

test('Cannon Graphs uses its custom domain and graphing curriculum tags', () => {
 const game = games.find(g => g.id === 'cannongraphs');
 assert.equal(game.url, 'https://cannongraphs.mrwalkermaths.com/');
 assert.equal(game.category, 'algebra');
 for (const course of ['KS3', 'IGCSE 4MA1', 'A level 9MA0']) assert.ok(game.courses.includes(course));
 for (const topic of ['Graph sketching', 'Gradients', 'Quadratic graphs', 'Functions']) assert.ok(game.topics.includes(topic));
});

test('Shapeweaver uses its custom domain and transformation curriculum tags', () => {
 const game = games.find(g => g.id === 'shapeweaver');
 assert.equal(game.url, 'https://shapeweaver.mrwalkermaths.com/');
 assert.equal(game.category, 'geometry');
 for (const course of ['KS3', 'IGCSE 4MA1', 'Foundation']) assert.ok(game.courses.includes(course));
 for (const topic of ['Transformations', 'Translation', 'Rotation', 'Reflection', 'Enlargement', 'Coordinates']) assert.ok(game.topics.includes(topic));
 assert.equal(game.image, './assets/previews/shapeweaver.svg');
});

test('Brew & Bother links to verified production and has ratio curriculum tags', () => {
 const game = games.find(g => g.id === 'brew');
 assert.equal(game.url, 'https://brew.mrwalkermaths.com/');
 assert.equal(game.category, 'algebra');
 for (const course of ['KS3', 'IGCSE 4MA1', 'Foundation']) assert.ok(game.courses.includes(course));
 for (const topic of ['Ratio', 'Equivalent ratios', 'Sharing in a ratio', 'Mixtures']) assert.ok(game.topics.includes(topic));
 assert.equal(game.image, './assets/previews/brew.svg');
});

test('Calculus Countdown links to its custom domain and A level calculus filters', () => {
 const game = games.find(g => g.id === 'calculuscountdown');
 assert.equal(game.url, 'https://calculuscountdown.mrwalkermaths.com/');
 assert.equal(game.category, 'algebra');
 assert.deepEqual(game.courses, ['A level 9MA0']);
 for (const topic of ['Differentiation', 'Integration', 'Functions', 'Composition of functions', 'Chain rule']) assert.ok(game.topics.includes(topic));
 assert.equal(game.image, './assets/previews/calculuscountdown.svg');
});
test('Quadratic Vault and its former catalogue listing are absent', () => {
 assert.ok(!games.some(g => g.id === 'quadratics' || /quadratic-vault/i.test(g.url) || /Quadratics Arcade|Quadratic Vault/i.test(g.title)));
});
