import type { RawAppGroup, RawSubscription } from '@gkd-kit/api';

const screenTimeDelayMs = 180_000;

export const screenTimeGroups = {
  'tv.danmaku.bili': {
    key: 781403,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '普通 Story 视频页到时点返回；作者视频列表打开时，先关闭列表，复查仍在视频页才点返回。',
    enable: false,
    rules: [
      {
        key: 2,
        activityIds: 'com.bilibili.video.story.StoryVideoActivity',
        action: 'clickCenter',
        actionDelay: 1200,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="story_view_pager"][visibleToUser=true]',
          '[vid="story_ctrl_seekbar"][visibleToUser=true]',
          '[vid="container_top_back"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
          '[vid="space_list"][visibleToUser=true]',
        ],
        preKeys: [0, 1],
      },
      {
        key: 1,
        activityIds: 'com.bilibili.video.story.StoryVideoActivity',
        action: 'back',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="design_bottom_sheet"][visibleToUser=true]',
          '[vid="space_content"][visibleToUser=true]',
          '[vid="space_list"][visibleToUser=true]',
          '[vid="space_dialog_goto"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
      {
        key: 0,
        activityIds: 'com.bilibili.video.story.StoryVideoActivity',
        action: 'back',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="story_view_pager"][visibleToUser=true]',
          '[vid="story_ctrl_seekbar"][visibleToUser=true]',
          '[vid="container_top_back"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
          '[vid="space_list"][visibleToUser=true]',
        ],
        actionCdKey: 1,
        actionCd: 2400,
      },
    ],
  },
  'com.phoenix.read': {
    key: 781404,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '短剧播放页到时返回，回到推荐流后切到剧场；直接刷推荐流到时也会切到剧场。',
    enable: false,
    rules: [
      {
        key: 0,
        activityIds:
          'com.dragon.read.component.shortvideo.impl.ShortSeriesActivity',
        action: 'back',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="dy6"][visibleToUser=true]',
          '[vid="l0"][visibleToUser=true]',
          '[text="选集"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
      {
        key: 1,
        activityIds: 'com.dragon.read.pages.main.MainFragmentActivity',
        action: 'clickCenter',
        actionDelay: 200,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="l0"][visibleToUser=true]',
          '[vid="hfe"][text^="观看完整短剧"][visibleToUser=true]',
          '[text="剧场"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
        preKeys: [0],
      },
      {
        key: 2,
        activityIds: 'com.dragon.read.pages.main.MainFragmentActivity',
        action: 'clickCenter',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="l0"][visibleToUser=true]',
          '[vid="hfe"][text^="观看完整短剧"][visibleToUser=true]',
          '[text="剧场"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
    ],
  },
  'com.ss.android.ugc.aweme': {
    key: 781405,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '推荐视频页到时按返回，页面仍匹配时再按一次。',
    enable: false,
    rules: [
      {
        key: 0,
        action: 'back',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'app',
        matchRoot: true,
        matches: [
          '[vid="viewpager"][desc="视频"][visibleToUser=true]',
          '[desc^="评论"][desc$="按钮"][visibleToUser=true]',
          '[desc="已选中，推荐，按钮"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
      {
        key: 1,
        action: 'back',
        actionDelay: 220,
        actionMaximum: 1,
        resetMatch: 'app',
        matchRoot: true,
        matches: [
          '[vid="viewpager"][desc="视频"][visibleToUser=true]',
          '[desc^="评论"][desc$="按钮"][visibleToUser=true]',
          '[desc="已选中，推荐，按钮"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
        preKeys: [0],
      },
    ],
  },
  'com.xingin.xhs': {
    key: 781402,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '首次识别到视频流后延时复查。仅在到时仍显示视频进度条且评论编辑框未打开时按一次返回。',
    enable: false,
    rules: [
      {
        key: 0,
        activityIds: 'com.xingin.matrix.detail.activity.DetailFeedActivity',
        action: 'back',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[name="com.xingin.redview.seekbar.VideoSeekBar"][visibleToUser=true]',
          '[text="说点什么..."][visibleToUser=true]',
          '[desc="返回"][visibleToUser=true]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
    ],
  },
  'com.taobao.taobao': {
    key: 781406,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '直播页达到停留时间后，点直播间关闭按钮。',
    enable: false,
    rules: [
      {
        key: 0,
        activityIds: 'com.taobao.taolive.room.TaoLiveVideoActivity',
        action: 'clickCenter',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '@[desc="关闭"][clickable=true][visibleToUser=true] < LinearLayout < [vid="taolive_close_btn"]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
    ],
  },
  'com.tencent.mm': {
    key: 781407,
    name: '功能类-竖屏视频流停留过久时返回',
    desc: '视频号推荐播放页达到停留时间后，点左上角返回。',
    enable: false,
    rules: [
      {
        key: 0,
        activityIds: 'com.tencent.mm.plugin.finder.ui.FinderHomeAffinityUI',
        action: 'clickCenter',
        actionDelay: screenTimeDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[desc="关注"][visibleToUser=true] +n [desc="推荐"][visibleToUser=true]',
          '@[vid="backBtn"][clickable=true][visibleToUser=true] > [desc="返回"]',
        ],
        excludeMatches: [
          '[name="android.widget.EditText"][visibleToUser=true]',
        ],
      },
    ],
  },
} satisfies Record<string, RawAppGroup>;

// Match GKD's display-name ordering, then resolve ties independently of filesystem order.
const appNameCollator = new Intl.Collator('zh-Hans-CN', {
  sensitivity: 'accent',
});

function sortName(name: string): string {
  return [...name].every((char) => char.charCodeAt(0) <= 127)
    ? name
    : `\uffff${name}`;
}

export function withScreenTimeRules(
  subscription: RawSubscription,
): RawSubscription {
  const remaining = new Map<string, RawAppGroup>(
    Object.entries(screenTimeGroups),
  );
  const apps = subscription.apps?.map((app) => {
    const group = remaining.get(app.id);
    if (!group) return app;
    remaining.delete(app.id);
    if (app.groups?.some((existing) => existing.key === group.key)) {
      throw new Error(
        `Screen-time rule key ${group.key} already exists in ${app.id}`,
      );
    }
    return { ...app, groups: [...(app.groups ?? []), group] };
  });
  if (remaining.size) {
    throw new Error(
      `Screen-time app missing from upstream: ${[...remaining.keys()].join(', ')}`,
    );
  }
  apps?.sort((a, b) => {
    const byName = appNameCollator.compare(
      sortName(a.name || a.id),
      sortName(b.name || b.id),
    );
    if (byName) return byName;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  return { ...subscription, apps };
}
