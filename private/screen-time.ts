import type { RawAppGroup, RawSubscription } from '@gkd-kit/api';

const screenTimeDelayMs = 180_000;

const biliDelayMs = 60_000;
const storyActivities = [
  'com.bilibili.video.story.StoryVideoActivity',
  'com.bilibili.video.story.StoryTransparentActivity',
];
const detailActivity =
  'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity';
const playerActivities = [...storyActivities, detailActivity];
const editing = '[name="android.widget.EditText"][visibleToUser=true]';
const authorList = '[vid="space_list"][visibleToUser=true]';
const storyPager = '[vid="story_view_pager"][visibleToUser=true]';
const exitFullScreen =
  '[desc="退出全屏" || text="退出全屏" || desc="退出全屏播放"][visibleToUser=true]';
const detailTabs = '[vid="fl_tab_pager_container"][visibleToUser=true]';
const followingTab =
  '[vid="bottom_navigation"] >3 @[desc^="关注,"][clickable=true][visibleToUser=true]';
const homePage = '[vid="primary_multi_page_layout"][visibleToUser=true]';
const homeRule = {
  activityIds: '.MainActivityV2',
  matchRoot: true,
  action: 'clickNode' as const,
  excludeMatches: [
    '[vid="following_home_container"][visibleToUser=true]',
    editing,
  ],
};
const fullScreenRule = {
  action: 'back' as const,
  actionCd: 1500,
  matchRoot: true,
  excludeMatches: [editing, authorList],
};

export const screenTimeGroups = {
  'tv.danmaku.bili': {
    key: 781403,
    name: '功能类-关注优先与竖屏视频限时',
    desc: '每次进入应用仅首次显示首页时切到关注。退出全屏后尝试切到详情页，普通竖屏视频1分钟后返回。',
    enable: false,
    rules: [
      {
        ...homeRule,
        key: 3,
        name: '进入应用时从首页切到关注',
        resetMatch: 'app',
        matchTime: 12000,
        actionMaximum: 1,
        matches: [homePage, followingTab],
      },
      {
        // Count an already selected tab so a manual switch stays put.
        key: 10,
        name: '首次已在关注页时跳过切换',
        activityIds: '.MainActivityV2',
        resetMatch: 'app',
        matchTime: 12000,
        actionMaximum: 1,
        actionMaximumKey: 3,
        action: 'none',
        matchRoot: true,
        matches: ['[vid="following_home_container"][visibleToUser=true]'],
      },
      {
        ...fullScreenRule,
        key: 5,
        name: '播放器显示退出全屏时返回',
        activityIds: playerActivities,
        matches: [exitFullScreen],
      },
      {
        ...fullScreenRule,
        key: 6,
        name: '横屏播放器隐藏控件时返回',
        activityIds: playerActivities,
        actionCdKey: 5,
        matches: [
          '[parent=null][width>height]',
          '[vid="video_container" || vid="story_view_pager"][width>height][visibleToUser=true]',
        ],
        excludeMatches: [editing, authorList, detailTabs],
      },
      {
        ...fullScreenRule,
        key: 7,
        name: '竖屏详情播放器占满屏幕时返回',
        activityIds: detailActivity,
        actionCdKey: 5,
        matches: [
          '[vid="video_area_float_layer_container"][visibleToUser=true][height>width][height>parent.height.times(9).div(10)]',
        ],
        excludeMatches: [
          editing,
          detailTabs,
          '[vid="appbar"][visibleToUser=true]',
        ],
      },
      {
        key: 8,
        name: '退出全屏后从视频流切换到详情页',
        activityIds: storyActivities,
        preKeys: [5, 6],
        action: 'clickNode',
        actionDelay: 400,
        matchRoot: true,
        matches: [
          storyPager,
          '[vid="story_ctrl_screen"][desc="全屏"][visibleToUser=true]',
          '[vid="story_ctrl_router"][desc="详情页"][clickable=true][visibleToUser=true]',
        ],
        excludeMatches: [editing, authorList, exitFullScreen],
      },
      {
        key: 9,
        name: '普通详情页竖向播放器1分钟后返回',
        activityIds: detailActivity,
        action: 'back',
        actionDelay: biliDelayMs,
        actionMaximum: 1,
        matchRoot: true,
        matches: [
          detailTabs,
          '[vid="video_area_float_layer_container"][height>width][visibleToUser=true]',
        ],
        excludeMatches: [editing, exitFullScreen],
      },
      {
        key: 2,
        activityIds: storyActivities,
        action: 'clickCenter',
        actionDelay: 1200,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          storyPager,
          '[vid="story_ctrl_seekbar"][visibleToUser=true]',
          '[vid="container_top_back"][visibleToUser=true]',
        ],
        excludeMatches: [editing, authorList, exitFullScreen],
        preKeys: [0, 1],
      },
      {
        key: 1,
        activityIds: storyActivities,
        action: 'back',
        actionDelay: biliDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          '[vid="design_bottom_sheet"][visibleToUser=true]',
          '[vid="space_content"][visibleToUser=true]',
          authorList,
          '[vid="space_dialog_goto"][visibleToUser=true]',
        ],
        excludeMatches: [editing],
      },
      {
        key: 0,
        activityIds: storyActivities,
        action: 'back',
        actionDelay: biliDelayMs,
        actionMaximum: 1,
        resetMatch: 'match',
        matchRoot: true,
        matches: [
          storyPager,
          '[vid="story_ctrl_seekbar"][visibleToUser=true]',
          '[vid="container_top_back"][visibleToUser=true]',
        ],
        excludeMatches: [editing, authorList, exitFullScreen],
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
    const groups = (app.groups ?? []).map((existing) => {
      if (app.id !== 'tv.danmaku.bili' || existing.key !== 3) return existing;
      // The intro arrow toggles both ways. Hidden text can also mean off-screen.
      return {
        ...existing,
        actionMaximum: 1,
        resetMatch: 'match' as const,
        matchTime: 8000,
        actionDelay: 400,
        matchRoot: true,
      };
    });
    return { ...app, groups: [...groups, group] };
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
