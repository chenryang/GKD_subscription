import assert from 'node:assert/strict';
import test from 'node:test';
import upstreamSubscription from '../src/subscription';
import { screenTimeGroups, withScreenTimeRules } from './screen-time';

test('adds six opt-in groups and preserves unrelated upstream rules', () => {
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
    assert.deepEqual(actual?.groups?.at(-1), group);
    const expected = app.groups ?? [];
    const merged = actual?.groups?.slice(0, -1) ?? [];
    assert.equal(merged.length, expected.length);
    for (const [index, originalGroup] of expected.entries()) {
      if (app.id === 'tv.danmaku.bili' && originalGroup.key === 3) {
        assert.equal(merged[index].actionMaximum, 1);
        assert.equal(merged[index].resetMatch, 'match');
        assert.equal(merged[index].matchTime, 8000);
        assert.deepEqual(merged[index].rules, originalGroup.rules);
      } else {
        assert.deepEqual(merged[index], originalGroup);
      }
    }
    if (app.id !== 'tv.danmaku.bili') {
      assert.ok(group.rules.some((rule) => rule.actionDelay === 180_000));
    }
  }
  assert.throws(() => withScreenTimeRules(result), /already exists/);
});

test('Bilibili conditions distinguish the author sheet from the regular player', () => {
  const rules = screenTimeGroups['tv.danmaku.bili'].rules;
  const normal = rules.find((rule) => rule.key === 0);
  const sheet = rules.find((rule) => rule.key === 1);
  const afterSheet = rules.find((rule) => rule.key === 2);
  assert.ok(normal && sheet && afterSheet);
  assert.equal(normal.actionDelay, 60_000);
  assert.equal(sheet.actionDelay, 60_000);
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

test('Bilibili targets navigation tabs and separates fullscreen from timed playback', () => {
  const rules = screenTimeGroups['tv.danmaku.bili'].rules;
  const launch = rules.find((rule) => rule.key === 3);
  const selected = rules.find((rule) => rule.key === 10);
  const route = rules.find((rule) => rule.key === 8);
  const detail = rules.find((rule) => rule.key === 9);
  assert.ok(launch && selected && route && detail);
  assert.equal(launch.resetMatch, 'app');
  assert.equal(launch.actionMaximum, 1);
  assert.equal(selected.action, 'none');
  assert.equal(selected.actionMaximumKey, launch.key);
  assert.equal(selected.resetMatch, 'app');
  const switches = rules.filter((rule) =>
    rule.matches.some((value) => value.includes('bottom_navigation')),
  );
  assert.deepEqual(switches, [launch]);
  for (const rule of switches) {
    assert.ok(rule.matches.at(-1)?.includes('bottom_navigation'));
    assert.ok(
      rule.excludeMatches?.some((value) =>
        value.includes('following_home_container'),
      ),
    );
  }
  for (const key of [5, 6, 7]) {
    const exit = rules.find((rule) => rule.key === key);
    assert.ok(exit);
    assert.equal(exit.action, 'back');
    assert.ok(!('actionMaximum' in exit));
    assert.ok(!('actionDelay' in exit));
  }
  assert.deepEqual(route.preKeys, [5, 6]);
  assert.ok(route.matches.at(-1)?.includes('story_ctrl_router'));
  assert.equal(detail.actionDelay, 60_000);
  assert.ok(detail.matches.some((value) => value.includes('height>width')));
});
