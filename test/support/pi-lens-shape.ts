import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import piBar from '../../src/index.ts';
import { createHarness, type Harness } from './fake-pi.ts';

/**
 * The chrome a `pi-lens` install produces once its own widget is off: two statuses and
 * nothing above them. The keys and values are copied from pi-lens 4.5.3, which publishes
 * `pi-lens-issues` and `pi-lens-lsp` while its widget stays unmounted; the fake never
 * reads that package, it only speaks the same vocabulary.
 */
export const piLensShape = (): Harness => {
  const configPath = join(mkdtempSync(join(tmpdir(), 'pi-bar-lens-')), 'pi-bar.toml');
  writeFileSync(
    configPath,
    ['[statuses]', 'hide_values = ["✓ clean"]', '', '[statuses.labels]', 'pi-lens-issues = "lens"'].join('\n'),
    'utf8',
  );

  const harness = createHarness({ configPath });
  piBar(harness.pi);
  harness.emit('session_start');
  harness.setStatus('pi-lens-issues', '●2E !2W');
  harness.setStatus('pi-lens-lsp', 'LSP ✓');
  return harness;
};
