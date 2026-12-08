// Tests for scripts/audit.mjs. Run: node --test "scripts/*.test.mjs"
//
// The tests build a fake workspace (Phase files, three application repositories, Journeys) in a temporary folder
// so they need none of the real repositories.

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';

import {
  buildReport,
  folderStatus,
  frontmatter,
  locate,
  movedCandidates,
  oneFileCandidate,
  normaliseStatus,
  readTicket,
  resolveBlocker,
  splitList,
  planDir,
  tasksRoot,
  ticketProblems,
  ticketRepo,
} from './audit.mjs';

// ---------- fake workspace ----------

let root;
const write = (path, text) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return file;
};
const spec = ({ status, blockedBy = [], cross, title = 'Ticket' }) =>
  [
    '---',
    `status: ${status}`,
    'pr:',
    blockedBy.length ? `blocked-by:\n${blockedBy.map((b) => `  - ${b}`).join('\n')}` : 'blocked-by: []',
    '---',
    '',
    `# ${title}`,
    '',
    cross ? `Cross-repo blocked by: ${cross}` : 'Cross-repo blocked by: —',
    '',
  ].join('\n');

const BI = 'docs/supporting/business-implementation';

function buildWorkspace() {
  root = mkdtempSync(join(tmpdir(), 'audit-test-'));

  write('apps/backend/docs/openapi/openapi.json', '{}');
  write('packages/api-contract/package.json', '{"name":"@fashion-store/api-contract"}');

  // Backend: YAML `status:` Tickets.
  write(
    'apps/backend/docs/supporting/plan/tasks/todo/28-cod-checkout/spec.md',
    spec({ status: 'in-progress', title: 'COD checkout' }),
  );
  write(
    'apps/backend/docs/supporting/plan/tasks/done/30-buyer-order-access/spec.md',
    spec({ status: 'done', title: 'Buyer order access' }),
  );
  write(
    'apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md',
    spec({ status: 'ready-for-agent', blockedBy: ['28-cod-checkout'], title: 'Stock movements' }),
  );
  // Linked from the Phase as todo/, but already moved to done/.
  write(
    'apps/backend/docs/supporting/plan/tasks/done/54-google-login-lock-check/spec.md',
    spec({ status: 'done', title: 'Google lock' }),
  );
  // An open Ticket no Phase lists.
  write('apps/backend/docs/supporting/plan/tasks/todo/70-stray/spec.md', spec({ status: 'todo', title: 'Stray' }));

  // CMS: `Status:` lines per issue, sibling blockers by number.
  const cms = 'apps/cms/docs/supporting/plan/tasks/todo/06-cms-architecture-design';
  write(`${cms}/spec.md`, '# CMS architecture\n');
  write(`${cms}/issues/04c-auth.md`, '# Auth\n\nStatus: done\n');
  write(`${cms}/issues/06-typed.md`, '# Typed endpoints\n\nStatus: ready-for-agent\n');
  write(`${cms}/issues/07-products.md`, '# Products pilot\n\nStatus: needs-triage\n\nBlocked by: 04c, 06\n');
  write(`${cms}/issues/08-categories.md`, '# Categories\n\nStatus: resolved — 2026-11-30\n');

  // Storefront: blocked across repositories.
  write(
    'apps/storefront/docs/supporting/plan/tasks/todo/53-order-history/spec.md',
    spec({ status: 'todo', cross: 'be-demo#30, cms#06/08, openapi-v0.7.1', title: 'Order history' }),
  );
  write(
    'apps/storefront/docs/supporting/plan/tasks/todo/51-server-cart/spec.md',
    spec({ status: 'todo', cross: 'be-demo#51, openapi-v0.9.0', title: 'Server cart' }),
  );
  write(
    'apps/storefront/docs/supporting/plan/tasks/todo/49-catalog/spec.md',
    spec({ status: 'todo', cross: 'be-demo#99', title: 'Catalog' }),
  );

  // Workspace.
  write(
    'docs/supporting/plan/tasks/todo/01-e2e-suite/spec.md',
    spec({ status: 'ready-for-agent', title: 'E2E suite' }),
  );
  write(
    'docs/canonical/testing/critical-journeys.md',
    [
      '| ID | Journey | Status |',
      '|---|---|---|',
      '| J0 | Browse catalog | Chạy được |',
      '| J1 | COD | Chưa build |',
      '',
    ].join('\n'),
  );
  write(
    `${BI}/features.md`,
    ['| ID | Feature | Phase |', '|---|---|---|', '| F01 | Category tree | 1 |', ''].join('\n'),
  );

  const be = '../../../../apps/backend/docs/supporting/plan/tasks';
  const sf = '../../../../apps/storefront/docs/supporting/plan/tasks/todo';
  write(
    `${BI}/phases/phase-0.md`,
    [
      '# Phase 0 — Foundation',
      '',
      '## Work breakdown',
      '',
      '| ID | Module | Repo | Work | Ticket | Carry-over | Feature |',
      '|---|---|---|---|---|---|---|',
      '| P0-CON-BE | Contract | Backend | Share generated Backend API Contract types | API CONTRACT |  |  |',
      `| P0-ORD-BE | Orders | Backend | Stock movements | [be-demo#51](${be}/todo/51-order-stock-movements/spec.md) | yes |  |`,
      `| P0-IDN-BE | Identity | Backend | Google lock | [be-demo#54][be-54] | yes |  |`,
      `| P0-CAT-CMS | Catalog | CMS | Products pilot | [cms#06/07](../../../../apps/cms/docs/supporting/plan/tasks/todo/06-cms-architecture-design/issues/07-products.md) |  |  |`,
      `| P0-ORD-SF | Orders | Storefront | Order history | [storefront#53](${sf}/53-order-history/spec.md) |  |  |`,
      `| P0-CRT-SF | Cart | Storefront | Server cart | [storefront#51](${sf}/51-server-cart/spec.md) |  |  |`,
      `| P0-CAT-SF | Catalog | Storefront | Catalog | [storefront#49](${sf}/49-catalog/spec.md) |  |  |`,
      '| P0-E2E-WS | E2E | Workspace | E2E suite | [workspace#01](../../plan/tasks/todo/01-e2e-suite/spec.md) |  |  |',
      '| P0-GONE-WS | E2E | Workspace | Missing file | [workspace#09](../../plan/tasks/todo/09-gone/spec.md) |  |  |',
      '',
      '## Phase exit checklist',
      '',
      '- [x] Contract published',
      '- [ ] Everything else',
      '',
      `[be-54]: ${be}/todo/54-google-login-lock-check/spec.md`,
      '',
    ].join('\n'),
  );
  write(
    `${BI}/phases/phase-1.md`,
    [
      '# Phase 1 — Catalog',
      '',
      '## Work breakdown',
      '',
      '| ID | Module | Repo | Work | Ticket | Carry-over | Feature |',
      '|---|---|---|---|---|---|---|',
      '| P1-E2E-J0 | E2E | Workspace | J0 browse | J0 |  | F01 |',
      '| P1-E2E-J9 | E2E | Workspace | J9 unknown | J9 |  |  |',
      '| P1-NEW-CMS | Catalog | CMS | Not written yet | NEW |  | F01 |',
      '',
      '## Phase exit checklist',
      '',
      '- [ ] Catalog accepted',
      '',
    ].join('\n'),
  );
  write('docs/supporting/plan/tasks/todo/111-phase6-work.md', spec({ status: 'in-progress', title: 'Post-MVP work' }));
  write(
    `${BI}/phases/phase-6.md`,
    [
      '# Phase 6 — Post-MVP',
      '',
      '## Work breakdown',
      '',
      '| ID | Module | Repo | Work | Ticket | Carry-over | Feature |',
      '|---|---|---|---|---|---|---|',
      '| P6-WS-POST | Workspace | Workspace | Post-MVP work | [workspace#111](../../plan/tasks/todo/111-phase6-work.md) |  |  |',
      '',
      '## Phase exit checklist',
      '',
      '- [ ] Post-MVP work complete',
      '',
    ].join('\n'),
  );
}

const run = () => buildReport({ root, date: '2026-12-02' });
const row = (report, id) => report.split('\n').find((l) => l.includes(id)) ?? '';

before(buildWorkspace);
after(() => rmSync(root, { recursive: true, force: true }));

// ---------- reading Tickets ----------

describe('normaliseStatus', () => {
  test('maps every repository status onto done, doing, dropped or todo', () => {
    assert.equal(normaliseStatus('done'), 'done');
    assert.equal(normaliseStatus('Resolved — 2026-11-19'), 'done');
    assert.equal(normaliseStatus('superseded (split into 04a)'), 'done');
    assert.equal(normaliseStatus('in-progress'), 'doing');
    assert.equal(normaliseStatus('wontfix'), 'dropped');
    assert.equal(normaliseStatus('ready-for-agent'), 'todo');
    assert.equal(normaliseStatus('needs-triage'), 'todo');
    assert.equal(normaliseStatus(undefined), 'todo');
  });
});

describe('frontmatter and splitList', () => {
  test('reads scalars, empty lists and list items', () => {
    const fm = frontmatter('---\nstatus: todo\npr:\nblocked-by:\n  - 28-cod-checkout\n  - 06\n---\n# T');
    assert.deepEqual(fm, { status: 'todo', pr: [], 'blocked-by': ['28-cod-checkout', '06'] });
  });
  test('returns null without frontmatter', () => {
    assert.equal(frontmatter('# T\n\nStatus: done'), null);
  });
  test('splitList drops placeholders and bold markers', () => {
    assert.deepEqual(splitList('**be-demo#30**, cms#06/08; openapi-v0.7.1'), [
      'be-demo#30',
      'cms#06/08',
      'openapi-v0.7.1',
    ]);
    assert.deepEqual(splitList('—'), []);
    assert.deepEqual(splitList('none'), []);
  });
});

describe('readTicket', () => {
  test('YAML `status:` with blockers and a cross-repository line', () => {
    const t = readTicket(join(root, 'apps/storefront/docs/supporting/plan/tasks/todo/53-order-history/spec.md'), root);
    assert.equal(t.title, 'Order history');
    assert.equal(t.status, 'todo');
    assert.deepEqual(t.blockers, []);
    assert.deepEqual(t.cross, ['be-demo#30', 'cms#06/08', 'openapi-v0.7.1']);
  });
  test('`Status:` line and `Blocked by:` line (CMS issue)', () => {
    const t = readTicket(
      join(root, 'apps/cms/docs/supporting/plan/tasks/todo/06-cms-architecture-design/issues/07-products.md'),
      root,
    );
    assert.equal(t.rawStatus, 'needs-triage');
    assert.equal(t.status, 'todo');
    assert.deepEqual(t.blockers, ['04c', '06']);
  });
  test('CRLF line endings (Windows checkout) read the same as LF', () => {
    const file = write(
      'apps/backend/docs/supporting/plan/tasks/todo/13-crlf/spec.md',
      spec({ status: 'done', blockedBy: ['06'], title: 'CRLF' }).replaceAll('\n', '\r\n'),
    );
    const t = readTicket(file, root);
    assert.equal(t.status, 'done');
    assert.equal(t.title, 'CRLF');
    assert.deepEqual(t.blockers, ['06']);
  });
  test('without a status line the folder decides', () => {
    const file = write('apps/backend/docs/supporting/plan/tasks/done/12-no-status/spec.md', '# No status\n');
    assert.equal(readTicket(file, root).status, 'done');
  });
});

describe('folderStatus', () => {
  test('reads the folder with either separator', () => {
    assert.equal(folderStatus('/r/docs/supporting/plan/tasks/done/12-x/spec.md'), 'done');
    assert.equal(folderStatus('C:\\r\\docs\\plan\\tasks\\done\\12-x\\spec.md'), 'done');
    assert.equal(folderStatus('C:\\r\\docs\\plan\\tasks\\wontfix\\12-x\\spec.md'), 'wontfix');
    assert.equal(folderStatus('C:\\r\\docs\\plan\\tasks\\todo\\12-x\\spec.md'), 'todo');
  });
});

// ---------- resolving blockers and moved Tickets ----------

describe('resolveBlocker', () => {
  test('same-repository Ticket folder', () => {
    const from = join(root, 'apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md');
    assert.equal(
      resolveBlocker(from, '28-cod-checkout'),
      join(root, 'apps/backend/docs/supporting/plan/tasks/todo/28-cod-checkout/spec.md'),
    );
    assert.equal(
      resolveBlocker(from, '30-buyer-order-access'),
      join(root, 'apps/backend/docs/supporting/plan/tasks/done/30-buyer-order-access/spec.md'),
    );
    assert.equal(resolveBlocker(from, '99-nothing'), null);
  });
  test('sibling issue by number, with or without a letter', () => {
    const issues = join(root, 'apps/cms/docs/supporting/plan/tasks/todo/06-cms-architecture-design/issues');
    const from = join(issues, '07-products.md');
    assert.equal(resolveBlocker(from, '06'), join(issues, '06-typed.md'));
    assert.equal(resolveBlocker(from, '6'), join(issues, '06-typed.md'));
    assert.equal(resolveBlocker(from, '04c'), join(issues, '04c-auth.md'));
    assert.equal(resolveBlocker(from, '09'), null);
  });
});

describe('Windows paths', () => {
  test('tasksRoot finds the tasks folder with `\\` separators', () => {
    assert.equal(
      tasksRoot('C:\\ws\\be-demo\\docs\\supporting\\plan\\tasks\\todo\\51-x\\spec.md'),
      'C:\\ws\\be-demo\\docs\\supporting\\plan\\tasks',
    );
    assert.equal(
      tasksRoot('/ws/be-demo/docs/supporting/plan/tasks/todo/51-x/spec.md'),
      '/ws/be-demo/docs/supporting/plan/tasks',
    );
    assert.equal(tasksRoot('/ws/README.md'), null);
  });
  test('movedCandidates swaps the status folder with `\\` separators', () => {
    const file = 'C:\\ws\\be-demo\\docs\\plan\\tasks\\todo\\54-x\\spec.md';
    assert.deepEqual(movedCandidates(file), [
      'C:\\ws\\be-demo\\docs\\plan\\tasks\\done\\54-x\\spec.md',
      'C:\\ws\\be-demo\\docs\\plan\\tasks\\wontfix\\54-x\\spec.md',
    ]);
  });
  test('locate follows a Ticket moved to done/ on a Windows path', () => {
    const moved = 'C:\\ws\\be-demo\\docs\\plan\\tasks\\done\\54-x\\spec.md';
    const found = locate('C:\\ws\\be-demo\\docs\\plan\\tasks\\todo\\54-x\\spec.md', (f) => f === moved);
    assert.deepEqual(found, { file: moved, stale: true });
  });
});

describe('locate', () => {
  test('an existing file is not stale', () => {
    const file = join(root, 'apps/backend/docs/supporting/plan/tasks/todo/28-cod-checkout/spec.md');
    assert.deepEqual(locate(file), { file, stale: false });
  });
  test('a Ticket moved from todo/ to done/ is found and marked stale', () => {
    const found = locate(join(root, 'apps/backend/docs/supporting/plan/tasks/todo/30-buyer-order-access/spec.md'));
    assert.deepEqual(found, {
      file: join(root, 'apps/backend/docs/supporting/plan/tasks/done/30-buyer-order-access/spec.md'),
      stale: true,
    });
  });
  test('a file that is nowhere returns null', () => {
    assert.equal(locate(join(root, 'apps/backend/docs/supporting/plan/tasks/todo/98-gone/spec.md')), null);
  });
});

// ---------- the whole report ----------

describe('buildReport', () => {
  test('a Work Item blocked by an open same-repository Ticket is blocked', () => {
    assert.match(row(run().report, 'Stock movements'), /🟠 blocked \(chờ 28-cod-checkout\)/);
  });

  test('sibling blockers: done ones are dropped, open ones are listed', () => {
    assert.match(row(run().report, 'Products pilot'), /🟠 blocked \(chờ 06\) \|$/);
  });

  test('cross-repository blockers that are done or published do not block', () => {
    assert.match(row(run().report, 'Order history'), /⚪ todo \|$/);
  });

  test('an open cross-repository blocker blocks; a Contract Version never does', () => {
    assert.match(row(run().report, 'Server cart'), /🟠 blocked \(chờ be-demo#51\)/);
  });

  test('an unknown cross-repository blocker is marked (?)', () => {
    assert.match(row(run().report, '| Catalog |'), /chờ be-demo#99 \(\?\)/);
  });

  test('a link to a Ticket moved to done/ counts it done and warns the link is stale, not missing', () => {
    const { report } = run();
    assert.match(row(report, 'Google lock'), /✅ done/);
    assert.match(
      report,
      /P0-IDN-BE: link tới be-demo#54 đã cũ, Ticket nằm ở apps[\\/]backend[\\/]docs[\\/]supporting[\\/]plan[\\/]tasks[\\/]done/,
    );
    assert.doesNotMatch(report, /P0-IDN-BE: link .* không trỏ tới file nào/);
  });

  test('a link to no file at all is reported missing', () => {
    const { report } = run();
    assert.match(row(report, 'Missing file'), /🔴 chưa có Ticket/);
    assert.match(report, /P0-GONE-WS: link \.\.\/\.\.\/plan\/tasks\/todo\/09-gone\/spec\.md không trỏ tới file nào/);
  });

  test('API CONTRACT is done when Backend OpenAPI and the workspace package exist', () => {
    assert.match(
      row(run().report, 'Share generated Backend API Contract types'),
      /API Contract workspace package \| ✅ done \(Backend OpenAPI → @fashion-store\/api-contract\)/,
    );
  });

  test('API CONTRACT is missing when a required workspace artifact is absent', () => {
    const packageFile = join(root, 'packages/api-contract/package.json');
    rmSync(packageFile);
    try {
      const { report } = run();
      assert.match(
        row(report, 'Share generated Backend API Contract types'),
        /API Contract workspace package \| ⚪ todo \(Backend OpenAPI or API Contract package missing\)/,
      );
      assert.match(report, /P0-CON-BE: Backend OpenAPI or packages\/api-contract\/package\.json is missing/);
    } finally {
      write('packages/api-contract/package.json', '{"name":"@fashion-store/api-contract"}');
    }
  });

  test('a Journey counts only when e2e/ exists', () => {
    assert.match(row(run().report, 'J0 browse'), /⚪ todo \(Chạy được, chưa có e2e\/\)/);
    mkdirSync(join(root, 'e2e'));
    try {
      assert.match(row(run().report, 'J0 browse'), /✅ done/);
    } finally {
      rmSync(join(root, 'e2e'), { recursive: true });
    }
  });

  test('an unknown Journey is reported missing', () => {
    const { report } = run();
    assert.match(row(report, 'J9 unknown'), /🔴 chưa có Ticket/);
    assert.match(report, /P1-E2E-J9: hành trình J9 không có/);
  });

  test('NEW is a Work Item without a Ticket, due before its Phase', () => {
    assert.match(row(run().report, 'Not written yet'), /chưa có, viết trước Phase 1 \| 🔴 chưa có Ticket/);
  });

  test('an open Ticket that no Phase lists is counted outside the plan', () => {
    const { report, unplacedCount } = run();
    assert.equal(unplacedCount, 3); // be-demo 28 (in progress) and 70-stray, CMS 06-typed
    // Same text on Windows and Linux: the paths use `/`.
    assert.match(report, /\*\*Backend\*\* \(2\): .*`docs\/supporting\/plan\/tasks\/todo\/70-stray\/spec\.md`/);
  });

  test('a later-Phase Ticket in progress while an earlier one is startable is flagged', () => {
    // be-demo#28 is in progress; place it in Phase 1 while be-demo has startable Phase 0 work.
    const file = write(
      `${BI}/phases/phase-2.md`,
      [
        '# Phase 2 — Orders',
        '',
        '## Work breakdown',
        '',
        '| ID | Module | Repo | Work | Ticket | Carry-over | Feature |',
        '|---|---|---|---|---|---|---|',
        '| P2-ORD-BE | Orders | Backend | COD | [be-demo#28](../../../../apps/backend/docs/supporting/plan/tasks/todo/28-cod-checkout/spec.md) |  |  |',
        '',
      ].join('\n'),
    );
    try {
      assert.match(run().report, /### Làm vượt Phase \(0\)/); // Backend's Phase 0 items are blocked or done
      rmSync(join(root, 'apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md'));
      write(
        'apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md',
        spec({ status: 'ready-for-agent', title: 'Stock movements' }),
      );
      assert.match(
        run().report,
        /- P2-ORD-BE be-demo#28 \(Phase 2\) đang làm trong khi Backend còn 1 việc làm được ở Phase trước: P0-ORD-BE/,
      );
    } finally {
      rmSync(file);
      write(
        'apps/backend/docs/supporting/plan/tasks/todo/51-order-stock-movements/spec.md',
        spec({ status: 'ready-for-agent', blockedBy: ['28-cod-checkout'], title: 'Stock movements' }),
      );
    }
  });

  test('MVP totals exclude post-MVP phases and post-MVP work skips MVP ordering', () => {
    const { report, total, postMvp } = run();
    assert.equal(total.total, 12);
    assert.equal(postMvp.total, 1);
    assert.match(report, /\*\*MVP \(Phase 0–5\):\*\*/);
    assert.match(report, /\*\*Sau MVP \(Phase 6\+\):\*\*/);
    assert.match(report, /\| \[0\]\(#phase-0\) Foundation \|.* \| 1\/2 \|$/m);
    assert.match(report, /\| Repo \| P0 \| P1 \| P6 \| MVP total \|/);
    assert.match(report, /^\| Workspace \| 0\/2 \| 0\/2 \| 0\/1 \| 0\/4 \(0%\) \|$/m);
    assert.match(report, /\[workspace#111\].*🔵 doing/);
    assert.match(report, /### Làm vượt Phase \(0\)\n\n[^\n]+\n\nKhông có\./);
  });

  test('links in the report use `/` on every platform', () => {
    for (const [, link] of run().report.matchAll(/\]\(([^)]+)\)/g)) assert.doesNotMatch(link, /\\/);
  });
});

describe('ADR 0007 plan layout', () => {
  test('tasksRoot finds docs/supporting/plan/tasks', () => {
    assert.equal(
      tasksRoot('/ws/cms/docs/supporting/plan/tasks/todo/07-x/spec.md'),
      '/ws/cms/docs/supporting/plan/tasks',
    );
    assert.equal(
      tasksRoot('C:\\ws\\cms\\docs\\supporting\\plan\\tasks\\done\\07-x\\spec.md'),
      'C:\\ws\\cms\\docs\\supporting\\plan\\tasks',
    );
  });
  test('planDir is docs/supporting/plan', () => {
    assert.equal(planDir('/ws/cms'), join('/ws/cms', 'docs/supporting/plan'));
  });
  test('tasksRoot ignores the old docs/plan/tasks', () => {
    assert.equal(tasksRoot('/ws/be-demo/docs/plan/tasks/todo/51-x/spec.md'), null);
  });
});

// ADR 0008: a Ticket is one file `NN-slug.md`; folder Tickets stay readable until every repository has moved.
describe('one-file Tickets', () => {
  let ws;
  const put = (path, text) => {
    const file = join(ws, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
    return file;
  };
  before(() => {
    ws = mkdtempSync(join(tmpdir(), 'audit-one-file-'));
    put(
      'apps/backend/docs/supporting/plan/tasks/todo/88-rows.md',
      '---\nstatus: todo\npr:\nblocked-by: []\n---\n\n# Rows\n',
    );
    put(
      'apps/backend/docs/supporting/plan/tasks/done/87-lock.md',
      '---\nstatus: done\npr: #1\nblocked-by: []\n---\n\n# Lock\n',
    );
    put(
      'apps/backend/docs/supporting/plan/tasks/todo/29-pay/spec.md',
      '---\nstatus: todo\nblocked-by:\n  - 88-rows\n---\n\n# Pay\n',
    );
  });
  after(() => rmSync(ws, { recursive: true, force: true }));

  test('resolveBlocker finds a one-file Ticket in any state folder', () => {
    const from = join(ws, 'apps/backend/docs/supporting/plan/tasks/todo/29-pay/spec.md');
    assert.equal(resolveBlocker(from, '88-rows'), join(ws, 'apps/backend/docs/supporting/plan/tasks/todo/88-rows.md'));
    assert.equal(resolveBlocker(from, '87-lock'), join(ws, 'apps/backend/docs/supporting/plan/tasks/done/87-lock.md'));
  });

  test('readTicket reads the status of a one-file Ticket', () => {
    const t = readTicket(join(ws, 'apps/backend/docs/supporting/plan/tasks/done/87-lock.md'), ws);
    assert.equal(t.status, 'done');
    assert.equal(t.title, 'Lock');
  });

  test('locate follows a folder link to the one-file Ticket it became, even after a move', () => {
    const found = locate(join(ws, 'apps/backend/docs/supporting/plan/tasks/todo/87-lock/spec.md'));
    assert.deepEqual(found, { file: join(ws, 'apps/backend/docs/supporting/plan/tasks/done/87-lock.md'), stale: true });
  });

  test('oneFileCandidate works with either separator', () => {
    assert.equal(oneFileCandidate('C:\\ws\\tasks\\todo\\88-rows\\spec.md'), 'C:\\ws\\tasks\\todo\\88-rows.md');
    assert.equal(oneFileCandidate('/ws/tasks/todo/88-rows/spec.md'), '/ws/tasks/todo/88-rows.md');
    assert.equal(oneFileCandidate('/ws/tasks/todo/88-rows.md'), null);
  });
});

// ---------- workspace Tickets (workspace#22) ----------

describe('workspace Tickets name their apps and use one status set', () => {
  test('ticketRepo counts a Ticket for its first app, else the workspace', () => {
    assert.equal(ticketRepo('---\nstatus: todo\napps: [cms, backend]\n---\n'), 'CMS');
    assert.equal(ticketRepo('---\nstatus: todo\napps:\n  - storefront\n---\n'), 'Storefront');
    assert.equal(ticketRepo('---\nstatus: todo\n---\n'), 'Workspace');
  });

  test('ticketProblems rejects an old status, a status outside its folder and an unknown app', () => {
    assert.deepEqual(
      ticketProblems('x/tasks/todo/30-a.md', '---\nstatus: ready-for-agent\napps: [backend]\n---\n'),
      [],
    );
    assert.match(
      ticketProblems('x/tasks/todo/30-a.md', '---\nstatus: review\n---\n').join(),
      /status `review` does not belong in tasks\/todo\//,
    );
    assert.match(
      ticketProblems('x/tasks/done/30-a.md', '---\nstatus: in-progress\n---\n').join(),
      /does not belong in tasks\/done\//,
    );
    assert.match(
      ticketProblems('x/tasks/todo/30-a.md', '---\nstatus: todo\napps: [admin]\n---\n').join(),
      /unknown app `admin`/,
    );
  });

  test('the report lists an unplaced workspace Ticket under its app and counts bad Tickets', () => {
    const files = [
      write('docs/supporting/plan/tasks/todo/40-root-cms.md', '---\nstatus: todo\napps: [cms]\n---\n\n# Root CMS\n'),
      write('docs/supporting/plan/tasks/done/41-bad.md', '---\nstatus: in-progress\n---\n\n# Bad\n'),
    ];
    try {
      const { report, badTicketCount } = run();
      assert.match(report, /\*\*CMS\*\* \(\d+\): .*`docs\/supporting\/plan\/tasks\/todo\/40-root-cms\.md`/);
      assert.equal(badTicketCount, 1);
      assert.match(report, /`docs\/supporting\/plan\/tasks\/done\/41-bad\.md`: status `in-progress`/);
    } finally {
      files.forEach((file) => rmSync(file));
    }
  });
});
