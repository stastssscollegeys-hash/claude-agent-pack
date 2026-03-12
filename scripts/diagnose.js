#!/usr/bin/env node

/**
 * Claude Agent Pack - Diagnostic Tool
 * Checks system health and scores 0-100
 */

const fs = require('fs');
const path = require('path');

const BASE = path.resolve(__dirname, '..');
const CLAUDE_DIR = path.join(BASE, '.claude');

// Colors
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';
const NC = '\x1b[0m';

const args = process.argv.slice(2);
const fullMode = args.includes('--full');
const fixMode = args.includes('--fix');

console.log('');
console.log(`${BLUE}╔══════════════════════════════════════════╗${NC}`);
console.log(`${BLUE}║   Claude Agent Pack - Diagnostic         ║${NC}`);
console.log(`${BLUE}╚══════════════════════════════════════════╝${NC}`);
console.log('');

const results = {
  skills: { score: 0, max: 25, issues: [] },
  agents: { score: 0, max: 25, issues: [] },
  hooks: { score: 0, max: 25, issues: [] },
  config: { score: 0, max: 25, issues: [] },
};

// ── Check Skills ──
console.log(`${BLUE}[1/4]${NC} Checking skills...`);

const skillsDir = path.join(CLAUDE_DIR, 'skills');
let skillCount = 0;

if (fs.existsSync(skillsDir)) {
  const skillDirs = fs.readdirSync(skillsDir).filter(d => {
    const skillPath = path.join(skillsDir, d, 'SKILL.md');
    return fs.existsSync(skillPath);
  });
  skillCount = skillDirs.length;
}

const SKILL_TARGET = 20;
results.skills.score = Math.min(25, Math.round((skillCount / SKILL_TARGET) * 25));

if (skillCount >= SKILL_TARGET) {
  console.log(`  ${GREEN}✓${NC} Skills: ${skillCount} found (target: ${SKILL_TARGET}+)`);
} else {
  console.log(`  ${YELLOW}⚠${NC} Skills: ${skillCount} found (target: ${SKILL_TARGET}+)`);
  results.skills.issues.push(`Only ${skillCount} skills found (need ${SKILL_TARGET}+)`);
}

// ── Check Agents ──
console.log(`${BLUE}[2/4]${NC} Checking agents...`);

const agentsDir = path.join(CLAUDE_DIR, 'agents');
let agentCount = 0;

if (fs.existsSync(agentsDir)) {
  const agentFiles = fs.readdirSync(agentsDir).filter(f =>
    f.endsWith('.md') && f !== 'CLAUDE.md'
  );
  agentCount = agentFiles.length;
}

const AGENT_TARGET = 30;
results.agents.score = Math.min(25, Math.round((agentCount / AGENT_TARGET) * 25));

if (agentCount >= AGENT_TARGET) {
  console.log(`  ${GREEN}✓${NC} Agents: ${agentCount} found (target: ${AGENT_TARGET}+)`);
} else {
  console.log(`  ${YELLOW}⚠${NC} Agents: ${agentCount} found (target: ${AGENT_TARGET}+)`);
  results.agents.issues.push(`Only ${agentCount} agents found (need ${AGENT_TARGET}+)`);
}

// ── Check Hooks ──
console.log(`${BLUE}[3/4]${NC} Checking hooks...`);

const hooksDir = path.join(CLAUDE_DIR, 'hooks');
let hookCount = 0;
const requiredHooks = ['unified-guard.js', 'compact-optimizer.js', 'context-monitor.js'];
const missingHooks = [];

if (fs.existsSync(hooksDir)) {
  const hookFiles = fs.readdirSync(hooksDir).filter(f =>
    f.endsWith('.js') || f.endsWith('.sh')
  );
  hookCount = hookFiles.length;

  for (const req of requiredHooks) {
    if (!hookFiles.includes(req)) {
      missingHooks.push(req);
    }
  }
}

const HOOK_TARGET = 10;
results.hooks.score = Math.min(25, Math.round((hookCount / HOOK_TARGET) * 25));

if (missingHooks.length === 0) {
  console.log(`  ${GREEN}✓${NC} Hooks: ${hookCount} found, all required hooks present`);
} else {
  console.log(`  ${YELLOW}⚠${NC} Hooks: ${hookCount} found, missing: ${missingHooks.join(', ')}`);
  results.hooks.issues.push(`Missing required hooks: ${missingHooks.join(', ')}`);
}

// ── Check Configuration ──
console.log(`${BLUE}[4/4]${NC} Checking configuration...`);

let configScore = 0;
const configChecks = [
  { name: 'CLAUDE.md', path: path.join(CLAUDE_DIR, 'CLAUDE.md') },
  { name: 'settings.json', path: path.join(CLAUDE_DIR, 'settings.json') },
];

for (const check of configChecks) {
  if (fs.existsSync(check.path)) {
    configScore += 12;
    console.log(`  ${GREEN}✓${NC} ${check.name} found`);
  } else {
    console.log(`  ${YELLOW}⚠${NC} ${check.name} not found`);
    results.config.issues.push(`${check.name} not found`);
  }
}

// Check CLAUDE.md exists (bonus point)
if (fs.existsSync(path.join(CLAUDE_DIR, 'CLAUDE.md'))) {
  configScore += 1;
}

results.config.score = Math.min(25, configScore);

// ── Summary ──
const totalScore = results.skills.score + results.agents.score + results.hooks.score + results.config.score;
const allIssues = [
  ...results.skills.issues,
  ...results.agents.issues,
  ...results.hooks.issues,
  ...results.config.issues,
];

console.log('');
console.log('════════════════════════════════════════════');
console.log(`  Skills:   ${results.skills.score}/${results.skills.max}`);
console.log(`  Agents:   ${results.agents.score}/${results.agents.max}`);
console.log(`  Hooks:    ${results.hooks.score}/${results.hooks.max}`);
console.log(`  Config:   ${results.config.score}/${results.config.max}`);
console.log('────────────────────────────────────────────');

if (totalScore >= 90) {
  console.log(`  ${GREEN}TOTAL:  ${totalScore}/100  ✓ All systems operational${NC}`);
} else if (totalScore >= 70) {
  console.log(`  ${YELLOW}TOTAL:  ${totalScore}/100  ⚠ Some issues detected${NC}`);
} else {
  console.log(`  ${RED}TOTAL:  ${totalScore}/100  ✗ Action required${NC}`);
}

console.log('════════════════════════════════════════════');

if (allIssues.length > 0) {
  console.log('');
  console.log('Issues:');
  for (const issue of allIssues) {
    console.log(`  ${YELLOW}•${NC} ${issue}`);
  }
  console.log('');
  console.log('Fix: npm run setup');
}

console.log('');

process.exit(totalScore >= 70 ? 0 : 1);
