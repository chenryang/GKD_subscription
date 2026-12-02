import assert from 'node:assert/strict';
import test from 'node:test';
import upstreamSubscription from '../src/subscription';
import { screenTimeGroups, withScreenTimeRules } from './screen-time';

test('adds one opt-in group to each of the six apps and preserves upstream rules', () => {
  assert.equal(Object.keys(screenTimeGroups).length, 6);
  const result = withScreenTimeRules(upstreamSubscription);
  const original = upstreamSubscription.apps ?? [];
  const combined = result.apps ?? [];
  assert.equal(combined.length, original.length);
  for (const app of original) {
    const actual = combined.find((candidate) => candidate.id === app.id);
    const entry = Object.entries(screenTimeGroups).find(
      ([id]) => id === app.id,
    );
    if (!entry) {
      assert.equal(actual, app);
      continue;
    }
    const group = entry[1];
    assert.ok(
      !app.groups?.some(
        (existing) => existing.name === '功能类-自动退出竖屏模式',
      ),
    );
    assert.equal(group.enable, false);
    assert.deepEqual(actual?.groups, [...(app.groups ?? []), group]);
    assert.ok(group.rules.some((rule) => rule.actionDelay === 180_000));
  }
  assert.throws(() => withScreenTimeRules(result), /already exists/);
});

test('Bilibili conditions distinguish the author sheet from the regular player', () => {
  const rules = screenTimeGroups['tv.danmaku.bili'].rules;
  const normal = rules.find((rule) => rule.key === 0);
  const sheet = rules.find((rule) => rule.key === 1);
  const afterSheet = rules.find((rule) => rule.key === 2);
  assert.ok(normal && sheet && afterSheet);
  assert.equal(normal.action, 'back');
  assert.equal(sheet.action, 'back');
  assert.deepEqual(afterSheet.preKeys, [normal.key, sheet.key]);
  assert.equal(afterSheet.actionMaximum, 1);
  assert.equal(afterSheet.action, 'clickCenter');
  assert.equal(normal.actionCdKey, sheet.key);
  assert.ok((normal.actionCd ?? 0) > afterSheet.actionDelay);
  assert.deepEqual(afterSheet.matches, normal.matches);
  assert.ok(
    normal.excludeMatches.some((value) => value.includes('space_list')),
  );
  assert.ok(sheet.matches.some((value) => value.includes('space_list')));
  assert.ok(normal.matches.at(-1)?.includes('container_top_back'));
});

test('input enumeration cannot change the order of same-name apps', () => {
  const duplicateName = '同名应用排序测试';
  const alpha = { id: 'test.build.alpha', name: duplicateName, groups: [] };
  const zulu = { id: 'test.build.zulu', name: duplicateName, groups: [] };
  const original = [...(upstreamSubscription.apps ?? []), zulu, alpha];
  const reversed = withScreenTimeRules({
    ...upstreamSubscription,
    apps: [...original].reverse(),
  });
  const result = withScreenTimeRules({
    ...upstreamSubscription,
    apps: original,
  });
  assert.deepEqual(reversed, result);
  assert.deepEqual(
    result.apps
      ?.filter((app) => app.name === duplicateName)
      .map((app) => app.id),
    [alpha.id, zulu.id],
  );
});
