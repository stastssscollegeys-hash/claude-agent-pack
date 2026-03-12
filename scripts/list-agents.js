#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const agentsDir = path.join(__dirname, '..', '.claude', 'agents');

if (!fs.existsSync(agentsDir)) {
  console.log('No agents directory found.');
  process.exit(1);
}

const agents = fs.readdirSync(agentsDir)
  .filter(f => f.endsWith('.md') && f !== 'CLAUDE.md')
  .map(f => f.replace('.md', ''))
  .sort();

console.log(`\nAvailable Agents (${agents.length}):\n`);

for (const agent of agents) {
  console.log(`  ${agent}`);
}

console.log('');
