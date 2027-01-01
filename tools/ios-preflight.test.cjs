'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { inspect } = require('./ios-preflight.cjs');

function fixture(t, files) {
  const base = path.resolve(__dirname, '../test-results/swarm02/04');
  fs.mkdirSync(base, { recursive: true });
  const root = fs.mkdtempSync(path.join(base, 'fixture-'));
  t.after(() => fs.rmSync(root, { recursive: true }));
  for (const file of files) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, '');
  }
  return root;
}

test('P01 missing inputs and unrelated files', t => {
  const root = fixture(t, ['Package.swift', 'docs/Lesson.json', 'fixtures/test.wav',
    'PROTOTYPE/App.swift', 'empty.xcodeproj/other', 'build/X.xcodeproj/project.pbxproj']);
  const result = inspect(root, 'win32', () => false);
  assert.equal(result.status, 'BLOCKED');
  assert.deepEqual(result.blocked, ['swift', 'xcodebuild', 'macOS', 'projects', 'swiftSources', 'lessonCandidates']);
  assert.equal(result.counts.audioCandidates, 0);
});

test('P02 complete markers still require review', t => {
  const root = fixture(t, ['App/X.xcodeproj/project.pbxproj', 'App/Main.swift',
    'App/Lessons/song.json', 'App/song.wav']);
  const result = inspect(root, 'darwin', () => true);
  assert.equal(result.status, 'REVIEW_REQUIRED');
  assert.deepEqual(result.counts, { projects: 1, workspaces: 0, swiftSources: 1, lessonCandidates: 1, audioCandidates: 1 });
  for (const item of ['signing', 'PL01', 'build']) assert.ok(result.unverified.includes(item));
});

test('P03 workspace and audio alone do not imply project or lesson', t => {
  const root = fixture(t, ['X.xcworkspace/contents.xcworkspacedata', 'clip.m4a', 'settings.json']);
  const result = inspect(root, 'darwin', name => name === 'swift');
  assert.equal(result.counts.workspaces, 1);
  assert.deepEqual(result.blocked, ['xcodebuild', 'projects', 'swiftSources', 'lessonCandidates']);
});

test('P04 incomplete scan blocks and omits paths', t => {
  const result = inspect(path.join(fixture(t, []), 'missing-folder'), 'darwin', () => true);
  assert.deepEqual(result.errors, ['ENOENT']);
  assert.ok(result.blocked.includes('incompleteScan'));
  assert.ok(!JSON.stringify(result).includes('missing-folder'));
});
