#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const skillsDir = path.join(__dirname, '..', '.claude', 'skills');

if (!fs.existsSync(skillsDir)) {
  console.log('No skills directory found.');
  process.exit(1);
}

const skills = fs.readdirSync(skillsDir)
  .filter(d => {
    const skillPath = path.join(skillsDir, d, 'SKILL.md');
    return fs.statSync(path.join(skillsDir, d)).isDirectory() && fs.existsSync(skillPath);
  })
  .sort();

console.log(`\nAvailable Skills (${skills.length}):\n`);

for (const skill of skills) {
  console.log(`  /${skill}`);
}

console.log('');
