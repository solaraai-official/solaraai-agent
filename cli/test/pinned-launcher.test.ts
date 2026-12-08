// Every `npx … solaraai` we ship in a README or the skill names this package's version: Claude's
// plugin directory refuses a plugin with an unpinned launcher, and a pin left on an old version runs
// an old CLI. Runs here (the monorepo) and in the public repository's cli/, whose layout differs.

import { expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { version } from '../package.json' with { type: 'json' };

const PACKAGE = join(import.meta.dir, '..');
const SHIPPED = [
  'README.md',
  // In the monorepo:
  'skill/solara-video/SKILL.md',
  'public-repo/README.md',
  'public-repo/MAINTAINERS.md',
  // In the public repository:
  '../skills/solara-video/SKILL.md',
  '../README.md',
  '../MAINTAINERS.md',
].filter((path) => existsSync(join(PACKAGE, path)));

test('every npx line runs solaraai at this version', () => {
  expect(SHIPPED).toHaveLength(4);
  const wrong = SHIPPED.flatMap((path) =>
    [...readFileSync(join(PACKAGE, path), 'utf8').matchAll(/npx (?:-y )?solaraai(@[\w.<>-]+)?/g)]
      .filter(([, pin]) => pin !== `@${version}` && pin !== '@<version>')
      .map(([line]) => `${path}: ${line}`),
  );
  expect(wrong).toEqual([]);
});
