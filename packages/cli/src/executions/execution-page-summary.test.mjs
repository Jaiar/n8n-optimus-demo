import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeExecutionPage } from './execution-page-summary.ts';

test('summarizes only the executions present in the returned page', () => {
  const page = [{ status: 'success' }, { status: 'error' }, { status: 'success' }];
  assert.deepEqual(summarizeExecutionPage(page), { total: 3, byStatus: { success: 2, error: 1 } });
});

test('returns an empty summary for a page with no accessible results', () => {
  assert.deepEqual(summarizeExecutionPage([]), { total: 0, byStatus: {} });
});

test('handles status names colliding with object prototype keys', () => {
  assert.deepEqual(summarizeExecutionPage([{ status: 'constructor' }]), {
    total: 1, byStatus: { constructor: 1 },
  });
});
