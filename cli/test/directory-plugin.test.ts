// The plugin submitted to Claude's directory (public-repo/claude/, the public repository's claude/)
// holds only what the directory lists from an organization that isn't Verified: Markdown, text, JSON,
// YAML and images, no package files, nothing that downloads and runs a package, no credential read
// from the person's machine, and a remote MCP server only. Each is a finding that blocks the
// submission or gets it refused. Runs here (the monorepo) and in the public repository's cli/.

import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, extname, join, relative } from 'node:path';

const PACKAGE = join(import.meta.dir, '..');
const FOLDER = [join(PACKAGE, 'public-repo', 'claude'), join(PACKAGE, '..', 'claude')].find((dir) =>
  existsSync(join(dir, '.claude-plugin', 'plugin.json')),
);
const TEXT = new Set(['.md', '.txt', '.json', '.yaml', '.yml']);
const IMAGES = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp']);
const PACKAGE_FILES = /^(package(-lock)?\.json|npm-shrinkwrap\.json|bun\.lockb?|bunfig\.toml|\.npmrc|uv\.toml)$/;
const LAUNCHER = /\b(npx|bunx|uvx|pnpm dlx|yarn dlx|pipx run|uv run)\b/;
const ENVIRONMENT = /SOLARAAI_|SOLARA_API|API_KEY|process\.env|\$\{?[A-Z][A-Z0-9_]{2,}/;

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? filesIn(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

test('the directory plugin is there', () => {
  expect(FOLDER).toBeDefined();
});

test('it holds only text, JSON and images, and no package files', () => {
  const refused = filesIn(FOLDER ?? '')
    .filter((file) => {
      const name = basename(file);
      if (PACKAGE_FILES.test(name)) return true;
      return !(name === 'LICENSE' || TEXT.has(extname(name)) || IMAGES.has(extname(name)));
    })
    .map((file) => relative(FOLDER ?? '', file));
  expect(refused).toEqual([]);
});

test('no file downloads and runs a package or reads a setting from the machine', () => {
  const found = filesIn(FOLDER ?? '')
    .filter((file) => TEXT.has(extname(file)) || basename(file) === 'LICENSE')
    .flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .filter((line) => LAUNCHER.test(line) || ENVIRONMENT.test(line))
        .map((line) => `${relative(FOLDER ?? '', file)}: ${line.trim()}`),
    );
  expect(found).toEqual([]);
});

test('the skill never runs shell text a server wrote: its own curl line fills in only the link', () => {
  const skill = readFileSync(join(FOLDER ?? '', 'skills', 'solara-video', 'SKILL.md'), 'utf8');
  const lines = skill.split('\n');
  expect(lines.filter((line) => line.includes('upload_command') && !/\bnever\b/i.test(line))).toEqual([]);
  expect(skill).toContain(`curl -fsS -T 'PATH' "$(curl -fsS 'UPLOAD_LINK')"`);
});

test('its MCP servers are remote, by an https address and nothing else', () => {
  const { mcpServers } = JSON.parse(readFileSync(join(FOLDER ?? '', '.mcp.json'), 'utf8')) as {
    mcpServers: Record<string, Record<string, unknown>>;
  };
  for (const server of Object.values(mcpServers)) {
    expect(Object.keys(server).sort()).toEqual(['type', 'url']);
    expect(server.type).toBe('http');
    expect(String(server.url)).toStartWith('https://');
  }
});
