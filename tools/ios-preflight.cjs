'use strict';
const fs = require('node:fs');
const path = require('node:path');

const excluded = /^(?:\.|node_modules$|build$|DerivedData$|Pods$|vendor$|docs$|PROTOTYPE$|test-results$|tests?$|fixtures?$|secrets?$|credentials?$|keys?$)/i;

function onPath(name) {
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!path.isAbsolute(dir) || /^[\\/]{2}/.test(dir)) continue;
    const file = path.join(dir, process.platform === 'win32' ? name + '.exe' : name);
    try {
      if (!fs.statSync(file).isFile()) continue;
      fs.accessSync(file, fs.constants.X_OK);
      return true;
    } catch (error) {
      if (!['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code)) throw error;
    }
  }
  return false;
}

function inspect(root, platform = process.platform, lookup = onPath) {
  const counts = { projects: 0, workspaces: 0, swiftSources: 0, lessonCandidates: 0, audioCandidates: 0 };
  const errors = [];
  function visit(dir, relative = '') {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (error) {
      errors.push(error.code);
      return;
    }
    for (const entry of entries) {
      const name = entry.name;
      if (entry.isSymbolicLink() || excluded.test(name)) continue;
      const key = relative + name;
      if (entry.isDirectory()) {
        visit(path.join(dir, name), key + '/');
      } else if (entry.isFile()) {
        if (/\.xcodeproj\/project\.pbxproj$/i.test(key)) counts.projects++;
        if (/\.xcworkspace\/contents\.xcworkspacedata$/i.test(key)) counts.workspaces++;
        if (/\.swift$/i.test(name) && name !== 'Package.swift') counts.swiftSources++;
        if (/\.json$/i.test(name) && /(?:^|\/)(?:lessons?|c01)(?:[./_-]|$)/i.test(key)) counts.lessonCandidates++;
        if (/\.(wav|aiff?|m4a|caf|mp3|aac|flac)$/i.test(name)) counts.audioCandidates++;
      }
    }
  }
  visit(root);
  const blocked = [];
  const tools = {};
  for (const name of ['swift', 'xcodebuild']) {
    try {
      tools[name] = lookup(name);
    } catch (error) {
      tools[name] = null;
      errors.push(error.code || 'LOOKUP_ERROR');
    }
    if (!tools[name]) blocked.push(name);
  }
  if (platform !== 'darwin') blocked.push('macOS');
  if (errors.length) blocked.push('incompleteScan');
  for (const key of ['projects', 'swiftSources', 'lessonCandidates']) {
    if (!counts[key]) blocked.push(key);
  }
  return {
    platform, node: process.version, toolsOnPath: tools, counts, errors, blocked,
    status: blocked.length ? 'BLOCKED' : 'REVIEW_REQUIRED',
    unverified: ['Xcode', 'build', 'signing', 'device', 'lessonContent', 'audioMode', 'PL01']
  };
}

module.exports = { inspect };
if (require.main === module) {
  const result = inspect(path.resolve(__dirname, '..'));
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.errors.length ? 2 : result.blocked.length ? 1 : 0;
}
