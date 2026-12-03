#!/usr/bin/env node
// Synced from the fashion-store workspace (shared/git/). Edit it there, not here.
// Agent PreToolUse hook for Bash: before `gh pr create` or `gh pr edit` sends a PR body,
// check it with the same rules as the pr-body CI job (git-policy.mjs), so a bad body is
// fixed locally instead of after a red check.
//   stdin: the hook's JSON ({ tool_input: { command }, cwd }); exit 2 blocks the command.
// The body must come from a file (--body-file / -F) so it can be read and checked.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { validatePullRequestBody } from './git-policy.mjs';

/** Split a shell command into words, honouring single and double quotes. */
export function shellWords(command) {
  const words = [];
  let word = '';
  let quote = '';
  let started = false;
  for (const char of command) {
    if (quote) {
      if (char === quote) quote = '';
      else word += char;
    } else if (char === '"' || char === "'") {
      quote = char;
      started = true;
    } else if (/\s/.test(char)) {
      if (started) words.push(word);
      word = '';
      started = false;
    } else {
      word += char;
      started = true;
    }
  }
  if (started) words.push(word);
  return words;
}

function optionValue(words, names) {
  for (let i = 0; i < words.length; i += 1) {
    for (const name of names) {
      if (words[i] === name) return words[i + 1];
      if (name.startsWith('--') && words[i].startsWith(`${name}=`)) return words[i].slice(name.length + 1);
    }
  }
  return undefined;
}

/**
 * Returns the problems with the PR body a `gh pr create|edit` command would send, or [] when
 * the command sends no body to check.
 */
export function checkPrCommand(command, cwd, readFile = (path) => readFileSync(path, 'utf8')) {
  const segments = command.split(/&&|\|\||;|\n/);
  let dir = cwd;
  for (const segment of segments) {
    const words = shellWords(segment.trim());
    if (words[0] === 'cd' && words[1]) {
      dir = isAbsolute(words[1]) || /^[A-Za-z]:[\\/]/.test(words[1]) ? words[1] : resolve(dir, words[1]);
      continue;
    }
    const gh = words.indexOf('gh');
    if (gh === -1 || words[gh + 1] !== 'pr' || !['create', 'edit'].includes(words[gh + 2])) continue;
    const args = words.slice(gh + 3);
    const action = words[gh + 2];
    const bodyFile = optionValue(args, ['--body-file', '-F']);
    const inlineBody = optionValue(args, ['--body', '-b']) !== undefined;
    if (!bodyFile) {
      if (inlineBody || action === 'create') {
        return ['Write the PR body to a file and pass it with --body-file, so it can be checked against the template.'];
      }
      continue;
    }
    if (bodyFile === '-') return ['Pass the PR body as a file (--body-file <file>), not on stdin, so it can be checked.'];
    const path = isAbsolute(bodyFile) || /^[A-Za-z]:[\\/]/.test(bodyFile) ? bodyFile : resolve(dir, bodyFile);
    let body;
    try {
      body = readFile(path);
    } catch {
      return [`PR body file not found: ${path}`];
    }
    const title = optionValue(args, ['--title', '-t']);
    const { errors } = validatePullRequestBody(body, title ? { title } : {});
    if (errors.length > 0) return errors;
  }
  return [];
}

function isMain() {
  if (!process.argv[1] || !existsSync(process.argv[1])) return false;
  return realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url));
}

if (isMain()) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => (input += chunk));
  process.stdin.on('end', () => {
    let payload;
    try {
      payload = JSON.parse(input);
    } catch {
      process.exit(0);
    }
    const command = payload?.tool_input?.command;
    if (typeof command !== 'string') process.exit(0);
    const problems = checkPrCommand(command, payload.cwd ?? process.cwd());
    if (problems.length === 0) process.exit(0);
    process.stderr.write(
      `PR body does not pass the pr-body check (docs/agents/git-flow.md section 6):\n${problems.map((p) => `- ${p}`).join('\n')}\n`,
    );
    process.exit(2);
  });
}
