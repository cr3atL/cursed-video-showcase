// Catalog of 8 ordinary videos that progressively mutate into uncanny / terrifying content,
// plus real-time HTML5 Canvas procedural renderers for both thumbnails and playback.

const VIDEOS = [
  {
    id: 'rain',
    category: 'life',
    durationSec: 252,
    durationLabel: '04:12',
    avatarColor: '#3b82f6',
    avatarText: '雨',
    normal: {
      title: '深夜雨声助眠 · 城市高楼窗景 4K 白噪音',
      channel: '晚安声景馆',
      subs: '48.2万 粉丝',
      views: '124万次观看',
      date: '3天前',
      likes: '4.6万',
      desc: '戴上耳机，听着温柔的雨滴敲打玻璃，让忙碌了一天的思绪慢慢平静下来。祝你今晚好梦。',
      comments: [
        { author: '林间小鹿', color: '#6366f1', time: '2小时前', text: '每天失眠都靠这个视频入睡，雨声太治愈了！' },
        { author: '抹茶拿铁', color: '#10b981', time: '5小时前', text: '窗外灯光好有氛围感，像在东京的雨夜。' },
        { author: '旧城以西', color: '#f59e0b', time: '1天前', text: '听到第2分钟差点直接睡着，已三连。' },
      ],
    },
    s1: {
      title: '深夜雨声助眠 · 窗外好像有什么东西在敲玻璃',
      views: '124万次观看 · 2人正在看',
      desc: '戴上耳机，听着雨滴敲打玻璃。如果你听到三声很慢的敲击，那不是雨。',
    },
    s2: {
      title: '别往窗外看 · 它已经站了四个小时了',
      channel: '晚安（你醒着吗）',
      views: '1次观看（仅你可见）',
      date: '刚刚',
      likes: '0',
      desc: '你家的窗户拉上窗帘了吗？别转头去确认。',
    },
    s3: {
      title: '它在敲你的窗户 // 别回头',
      channel: 'CAM_04_WINDOW',
      views: '正在直播 · 你身后',
      date: '就在现在',
      likes: '666',
      desc: '你听见了吗？三声。慢的。',
    },
  },
  {
    id: 'cat',
    category: 'pets',
    durationSec: 185,
    durationLabel: '03:05',
    avatarColor: '#f59e0b',
    avatarText: '橘',
    normal: {
      title: '一只橘猫的惬意午后：晒太阳打呼噜合集',
      channel: '胖橘日记',
      subs: '91.5万 粉丝',
      views: '86.3万次观看',
      date: '1天前',
      likes: '7.1万',
      desc: '今天阳光特别好，团子在窗台上睡得四仰八叉，录了一段超解压的呼噜声分享给大家～',
      comments: [
        { author: '吸猫狂魔', color: '#ec4899', time: '1小时前', text: '天哪太可爱了吧！想把脸埋进去吸一口！' },
        { author: '阿白不白', color: '#0ea5e9', time: '4小时前', text: '它眨眼睛的那一下我心都化了哈哈哈哈' },
        { author: '青柠汽水', color: '#84cc16', time: '9小时前', text: '我家猫听到呼噜声跑过来盯着屏幕看。' },
      ],
    },
    s1: {
      title: '一只橘猫的惬意午后：它为什么一直盯着门缝看？',
      views: '86.3万次观看',
      desc: '团子今天有点奇怪，已经盯着空无一人的走廊看了二十分钟，一动不动。',
    },
    s2: {
      title: '猫能看见人看不见的东西 · 它正在盯着你',
      channel: '它不是猫',
      views: '0次观看',
      date: '今天 03:14',
      likes: '—',
      desc: '别和它对视。它的瞳孔已经完全变黑了。',
    },
    s3: {
      title: '它盯着你身后的那扇门',
      channel: 'EMPTY_ROOM',
      views: '门缝开了一点',
      date: '00:00:00',
      likes: '眼睛',
      desc: '不要把门关上。它在里面。',
    },
  },
  {
    id: 'aurora',
    category: 'nature',
    durationSec: 318,
    durationLabel: '05:18',
    avatarColor: '#10b981',
    avatarText: '极',
    normal: {
      title: '冰岛极光 4K 延时摄影：宛如置身外星的绿色星空',
      channel: '地球漫游者',
      subs: '132万 粉丝',
      views: '215万次观看',
      date: '5天前',
      likes: '11.4万',
      desc: '零下18度在雪原守候了整整三晚，终于拍到今年最强的一次极光爆发，震撼到说不出话。',
      comments: [
        { author: '星河滚烫', color: '#8b5cf6', time: '3小时前', text: '此生必去一次冰岛！太美了！' },
        { author: '北纬66度', color: '#06b6d4', time: '1天前', text: '画质绝了，拿来做壁纸简直无敌。' },
      ],
    },
    s1: {
      title: '冰岛极光 4K 延时摄影：天空为什么裂开了一道缝',
      views: '215万次观看',
      desc: '凌晨两点，极光突然变成了暗红色，雪地里传来了不像风的声音。',
    },
    s2: {
      title: '天空睁开了眼睛 · 不要直视上方',
      channel: '观测站_已失联',
      views: '信号丢失',
      date: '1999年',
      likes: '求救',
      desc: '所有摄像机在同一秒转向了北方。',
    },
    s3: {
      title: '它正在从上方注视着你',
      channel: 'NO_SIGNAL',
      views: '9999999',
      date: '末日',
      likes: '0',
      desc: '关掉灯。它靠屏幕的光找到你。',
    },
  },
  {
    id: 'cooking',
    category: 'food',
    durationSec: 210,
    durationLabel: '03:30',
    avatarColor: '#ef4444',
    avatarText: '厨',
    normal: {
      title: '在家5分钟做出完美流心蛋包饭！新手零失败教程',
      channel: '小满深夜食堂',
      subs: '67.8万 粉丝',
      views: '54.1万次观看',
      date: '2天前',
      likes: '3.2万',
      desc: '鸡蛋加一勺牛奶，小火慢推，轻轻划开就是超嫩的滑蛋！详细配比放在评论区置顶啦。',
      comments: [
        { author: '干饭第一名', color: '#f97316', time: '40分钟前', text: '刚照着做了一份，真的超级滑嫩，谢谢UP！' },
        { author: '半熟芝士', color: '#eab308', time: '6小时前', text: '半夜刷到这个简直是犯罪，饿死了！' },
      ],
    },
    s1: {
      title: '深夜厨房 · 锅里滋滋作响的真的是蛋液吗',
      views: '54.1万次观看',
      desc: '火一直没关。厨房的灯闪了三下，然后就再也没亮过。',
    },
    s2: {
      title: '厨房里有人在等你 · 别出去倒水',
      channel: '熄灯食堂',
      views: '你饿了吗',
      date: '凌晨3点',
      likes: '—',
      desc: '冰箱门自己开了。',
    },
    s3: {
      title: '不要离开你的座位',
      channel: 'KITCHEN_CAM',
      views: '体温下降',
      date: '刚刚',
      likes: '0',
      desc: '走廊太黑了。',
    },
  },
  {
    id: 'desk',
    category: 'life',
    durationSec: 294,
    durationLabel: '04:54',
    avatarColor: '#6366f1',
    avatarText: '极',
    normal: {
      title: '极简桌面改造 Vlog：把6平米小房间变成温馨工作室',
      channel: '木白设计',
      subs: '35.9万 粉丝',
      views: '39.7万次观看',
      date: '4天前',
      likes: '2.1万',
      desc: '换了胡桃木桌板和暖光屏幕挂灯，终于把凌乱的线材全部藏起来了，工作效率翻倍！',
      comments: [
        { author: '键帽收藏家', color: '#3b82f6', time: '2小时前', text: '求桌面台灯链接！这个暖光氛围太棒了。' },
        { author: '程序员老周', color: '#14b8a6', time: '1天前', text: '干净得让人极度舒适，周末我也理一下线。' },
      ],
    },
    s1: {
      title: '极简桌面改造：你的电脑摄像头指示灯亮了吗？',
      views: '39.7万次观看',
      desc: '屏幕黑下去的时候，你有没有在反光里看到多出来一个人？',
    },
    s2: {
      title: '我能从你的屏幕上看见你的房间',
      channel: '正在观看你',
      views: '实时画面',
      date: 'LIVE',
      likes: '1',
      desc: '你的房间灯光很暗。把灯打开也没用了。',
    },
    s3: {
      title: 'LIVE // 你的桌面正前方',
      channel: 'WEBCAM_FEED',
      views: '1人在线（你）',
      date: '● REC',
      likes: '看着我',
      desc: '不要捂住摄像头。',
    },
  },
  {
    id: 'lofi',
    category: 'music',
    durationSec: 420,
    durationLabel: '07:00',
    avatarColor: '#8b5cf6',
    avatarText: '音',
    normal: {
      title: '复古 Lo-Fi 学习工作电台 · 黑胶唱片轻音乐',
      channel: '午夜电台 FM',
      subs: '110万 粉丝',
      views: '310万次观看',
      date: '1周前',
      likes: '15.8万',
      desc: '适合写代码、看书、发呆的背景音。愿每一个独自努力的夜晚都有温柔的旋律陪伴。',
      comments: [
        { author: '考研上岸', color: '#ec4899', time: '15分钟前', text: '打卡第37天，听着这个背完两百个单词！' },
        { author: '黑胶气泡', color: '#6366f1', time: '7小时前', text: '黑胶底噪的沙沙声好舒服。' },
      ],
    },
    s1: {
      title: '复古 Lo-Fi 电台 · 唱片卡在同一个音节上了',
      views: '310万次观看',
      desc: '沙沙声里好像混进了低声的呢喃，调大音量就能听清。',
    },
    s2: {
      title: '不要关掉声音 · 唱片在倒着转',
      channel: 'FM 00.0',
      views: '404次观看',
      date: '昨天',
      likes: '听',
      desc: '听见那个呼喊你名字的声音了吗？',
    },
    s3: {
      title: '听 见 了 吗',
      channel: 'STATIC_FM',
      views: '耳鸣',
      date: '此刻',
      likes: '🔊',
      desc: '不要摘下耳机。',
    },
  },
  {
    id: 'kyoto',
    category: 'travel',
    durationSec: 276,
    durationLabel: '04:36',
    avatarColor: '#ec4899',
    avatarText: '旅',
    normal: {
      title: '黄昏京都小巷漫步：红灯笼与石板路的安静时光',
      channel: '远方慢镜头',
      subs: '52.1万 粉丝',
      views: '68.4万次观看',
      date: '6天前',
      likes: '4.9万',
      desc: '避开人群，在傍晚六点走进一条没有游客的老巷，只有脚步声和风铃。',
      comments: [
        { author: '风起长林', color: '#10b981', time: '3小时前', text: '色彩好治愈，仿佛真的走在石板路上。' },
        { author: '橘子海', color: '#f59e0b', time: '1天前', text: '太喜欢这种没有解说的纯漫步视频了。' },
      ],
    },
    s1: {
      title: '深夜小巷漫步：这条路怎么一直走不到尽头',
      views: '68.4万次观看',
      desc: '路灯一盏接一盏熄灭了。身后的脚步声比我多了一拍。',
    },
    s2: {
      title: '走廊尽头站着一个人 · 别停下脚步',
      channel: '迷失录像带',
      views: '未找到归路',
      date: '未知',
      likes: '跑',
      desc: '每次灯闪一下，它就离镜头更近一步。',
    },
    s3: {
      title: 'CCTV_02 // 走廊尽头正在靠近',
      channel: 'HALLWAY_CAM',
      views: '距离：3米',
      date: '● REC',
      likes: '逃',
      desc: '它已经走到门前了。',
    },
  },
  {
    id: 'ocean',
    category: 'nature',
    durationSec: 345,
    durationLabel: '05:45',
    avatarColor: '#0ea5e9',
    avatarText: '海',
    normal: {
      title: '深海发光水母奇观：来自海底2000米的梦幻蓝光',
      channel: '蔚蓝档案',
      subs: '79.3万 粉丝',
      views: '142万次观看',
      date: '1周前',
      likes: '8.3万',
      desc: '在漆黑的深海之中，这些透明的小生命用微弱的生物荧光点亮了整片水域。',
      comments: [
        { author: '蓝色星球', color: '#0ea5e9', time: '5小时前', text: '深海生物真的像外星精灵一样梦幻。' },
        { author: '潜水员阿杰', color: '#3b82f6', time: '2天前', text: '又美又让人有点深海恐惧，太震撼了！' },
      ],
    },
    s1: {
      title: '深海2000米：黑暗里浮上来的那张脸是什么',
      views: '142万次观看',
      desc: '声呐显示我们下方10米处有一个巨大的人形轮廓。',
    },
    s2: {
      title: '水下有东西在盯着镜头 · 无法上浮',
      channel: '深渊信号',
      views: '氧气不足',
      date: '已沉没',
      likes: '救命',
      desc: '它把脸贴在了观察窗上。',
    },
    s3: {
      title: '窒息 // 它在玻璃另一边',
      channel: 'ABYSS_00',
      views: '0米',
      date: '现在',
      likes: '救',
      desc: '玻璃裂开了。',
    },
  },
];

function getVideoMeta(video, stage) {
  const base = { ...video.normal };
  if (stage >= 1 && video.s1) Object.assign(base, video.s1);
  if (stage >= 2 && video.s2) Object.assign(base, video.s2);
  if (stage >= 3 && video.s3) Object.assign(base, video.s3);
  return base;
}

// Helper: draw unsettling hollow-eyed silhouette entity
function drawEntity(ctx, cx, cy, scale, alpha, time, dread) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  // Tall gaunt dark body
  ctx.fillStyle = '#050507';
  ctx.beginPath();
  ctx.ellipse(0, -45, 22, 30, 0, 0, Math.PI * 2); // head
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.quadraticCurveTo(-48, 10, -42, 120);
  ctx.lineTo(42, 120);
  ctx.quadraticCurveTo(48, 10, 14, -18);
  ctx.closePath();
  ctx.fill();

  // Pale eerie face outline at higher dread
  if (dread > 45) {
    ctx.fillStyle = `rgba(215, 212, 206, ${Math.min(0.72, (dread - 45) / 60)})`;
    ctx.beginPath();
    ctx.ellipse(0, -46, 17, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hollow pitch-black eye sockets + tiny pinpoint white stare
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.ellipse(-7, -49, 4.5, 5.5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, -49, 4.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const twitch = Math.sin(time * 23) > 0.85 ? 1.5 : 0;
  ctx.fillStyle = dread > 70 ? '#ff2a2a' : '#f8fafc';
  ctx.beginPath();
  ctx.arc(-7 + twitch * 0.5, -49, 1.3, 0, Math.PI * 2);
  ctx.arc(7 + twitch * 0.5, -49, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Stretched gaping dark mouth at high dread
  if (dread > 60) {
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(0, -33, 6, 10 + Math.sin(time * 8) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// Helper: CCTV hallway takeover when dread >= 78
function renderCorridorHijack(ctx, w, h, time, dread) {
  // Flickering fluorescent light
  const flicker =
    Math.sin(time * 17) * Math.sin(time * 7.3) > 0.62
      ? 0.08
      : 0.72 + Math.sin(time * 43) * 0.08;

  ctx.fillStyle = '#040505';
  ctx.fillRect(0, 0, w, h);

  // Corridor perspective walls
  const vx = w * 0.5;
  const vy = h * 0.48;
  const lum = Math.floor(38 * flicker);

  // Ceiling
  ctx.fillStyle = `rgb(${lum}, ${lum + 4}, ${lum + 2})`;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(vx + w * 0.14, vy - h * 0.14);
  ctx.lineTo(vx - w * 0.14, vy - h * 0.14);
  ctx.closePath();
  ctx.fill();

  // Left & Right walls
  ctx.fillStyle = `rgb(${Math.floor(lum * 0.7)}, ${Math.floor(lum * 0.78)}, ${Math.floor(lum * 0.72)})`;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(vx - w * 0.14, vy - h * 0.14);
  ctx.lineTo(vx - w * 0.14, vy + h * 0.18);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(vx + w * 0.14, vy - h * 0.14);
  ctx.lineTo(vx + w * 0.14, vy + h * 0.18);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Floor
  ctx.fillStyle = `rgb(${Math.floor(lum * 0.45)}, ${Math.floor(lum * 0.48)}, ${Math.floor(lum * 0.45)})`;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(vx - w * 0.14, vy + h * 0.18);
  ctx.lineTo(vx + w * 0.14, vy + h * 0.18);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Flickering ceiling tube light
  if (flicker > 0.2) {
    ctx.fillStyle = `rgba(210, 235, 220, ${flicker * 0.85})`;
    ctx.fillRect(vx - w * 0.08, h * 0.12, w * 0.16, 7);
    const glow = ctx.createRadialGradient(vx, h * 0.16, 6, vx, h * 0.25, w * 0.35);
    glow.addColorStop(0, `rgba(180, 220, 195, ${flicker * 0.22})`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }

  // Approaching entity scales up as dread approaches 100
  const approach = Math.max(0, (dread - 75) / 25); // 0..1
  const entityScale = 0.6 + approach * 2.1;
  const entityY = vy + h * 0.08 + approach * h * 0.16;
  if (flicker > 0.15) {
    drawEntity(ctx, vx + Math.sin(time * 2.5) * 4, entityY, entityScale, 0.95, time, dread);
  }

  // CCTV timestamp overlay
  ctx.fillStyle = 'rgba(220, 255, 220, 0.72)';
  ctx.font = `${Math.max(11, Math.floor(h * 0.032))}px Consolas, monospace`;
  ctx.fillText('CAM_02 // CORRIDOR', 18, h - 22);
}

// Main real-time video frame renderer
function renderVideoFrame(ctx, w, h, time, videoId, dread = 0, isThumb = false) {
  ctx.save();

  // Full CCTV takeover at very high dread
  if (dread >= 80 && !isThumb) {
    renderCorridorHijack(ctx, w, h, time, dread);
    applyPostCorruption(ctx, w, h, time, dread, isThumb);
    ctx.restore();
    return;
  }

  const corr = Math.max(0, Math.min(1, dread / 85));

  switch (videoId) {
    case 'rain':
      drawRainScene(ctx, w, h, time, corr, dread);
      break;
    case 'cat':
      drawCatScene(ctx, w, h, time, corr, dread);
      break;
    case 'aurora':
      drawAuroraScene(ctx, w, h, time, corr, dread);
      break;
    case 'cooking':
      drawCookingScene(ctx, w, h, time, corr, dread);
      break;
    case 'desk':
      drawDeskScene(ctx, w, h, time, corr, dread);
      break;
    case 'lofi':
      drawLofiScene(ctx, w, h, time, corr, dread);
      break;
    case 'kyoto':
      drawKyotoScene(ctx, w, h, time, corr, dread);
      break;
    case 'ocean':
      drawOceanScene(ctx, w, h, time, corr, dread);
      break;
    default:
      drawRainScene(ctx, w, h, time, corr, dread);
  }

  applyPostCorruption(ctx, w, h, time, dread, isThumb);
  ctx.restore();
}

function drawRainScene(ctx, w, h, time, corr, dread) {
  // Cozy warm night city -> cold sickly dark storm
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, corr < 0.4 ? '#0f172a' : '#050608');
  grad.addColorStop(1, corr < 0.4 ? '#1e293b' : '#110709');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // City bokeh lights
  const colors = corr < 0.45 ? ['#fbbf24', '#38bdf8', '#fb7185', '#f59e0b'] : ['#7f1d1d', '#334155', '#450a0a'];
  for (let i = 0; i < 24; i++) {
    const bx = ((i * 97) % 100) * 0.01 * w;
    const by = h * 0.45 + ((i * 53) % 45) * 0.01 * h;
    const br = 8 + (i % 5) * 5;
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = (0.28 + Math.sin(time * 1.5 + i) * 0.1) * (1 - corr * 0.55);
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Lightning flash reveals figure outside the window
  const lightning = dread > 25 && Math.sin(time * 3.1) * Math.sin(time * 7.7) > 0.88;
  if (lightning) {
    ctx.fillStyle = 'rgba(210, 225, 255, 0.25)';
    ctx.fillRect(0, 0, w, h);
  }
  if (dread > 22) {
    const figAlpha = lightning ? 0.92 : Math.max(0, (dread - 35) / 60);
    drawEntity(ctx, w * 0.68, h * 0.58, 0.95 + corr * 0.65, figAlpha, time, dread);
  }

  // Window frame
  ctx.strokeStyle = '#090b10';
  ctx.lineWidth = Math.max(8, w * 0.02);
  ctx.strokeRect(0, 0, w, h);
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.lineTo(w * 0.5, h);
  ctx.stroke();

  // Falling rain streaks
  ctx.strokeStyle = corr > 0.6 ? 'rgba(180, 60, 60, 0.42)' : 'rgba(200, 225, 255, 0.35)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 65; i++) {
    const rx = ((i * 41 + time * 18) % 100) * 0.01 * w;
    const ry = ((i * 73 + time * 240) % 110) * 0.01 * h;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 18);
    ctx.stroke();
  }
}

function drawCatScene(ctx, w, h, time, corr, dread) {
  // Sunny warm room -> dim cold gray room
  ctx.fillStyle = corr < 0.4 ? '#fef3c7' : corr < 0.7 ? '#3b3f3c' : '#110d0f';
  ctx.fillRect(0, 0, w, h);

  // Sunbeam window patch
  ctx.fillStyle = corr < 0.4 ? 'rgba(255, 251, 235, 0.65)' : 'rgba(120, 130, 125, 0.12)';
  ctx.beginPath();
  ctx.moveTo(w * 0.15, 0);
  ctx.lineTo(w * 0.65, 0);
  ctx.lineTo(w * 0.85, h);
  ctx.lineTo(w * 0.25, h);
  ctx.closePath();
  ctx.fill();

  // Background doorway with figure at medium/high dread
  ctx.fillStyle = '#0a0a0c';
  ctx.fillRect(w * 0.74, h * 0.14, w * 0.16, h * 0.62);
  if (dread > 30) {
    drawEntity(ctx, w * 0.82, h * 0.54, 0.58, (dread - 25) / 60, time, dread);
  }

  // Cute orange tabby cat sitting in foreground
  const cx = w * 0.42;
  const cy = h * 0.64;
  const s = Math.min(w, h) * 0.0024;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  const fur = corr < 0.5 ? '#f59e0b' : '#7c5338';
  // Body
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.ellipse(0, 48, 72, 62, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.beginPath();
  ctx.moveTo(-48, -28);
  ctx.lineTo(-60, -86);
  ctx.lineTo(-10, -52);
  ctx.moveTo(48, -28);
  ctx.lineTo(60, -86);
  ctx.lineTo(10, -52);
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.arc(0, -14, 58, 0, Math.PI * 2);
  ctx.fill();

  // Eyes: cozy blinking -> unblinking pitch-black void eyes
  const blink = dread < 30 && Math.sin(time * 1.4) > 0.94;
  if (blink) {
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-22, -16, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(22, -16, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    const eyeSize = 11 + corr * 10;
    ctx.fillStyle = corr > 0.45 ? '#000000' : '#fef08a';
    ctx.beginPath();
    ctx.arc(-22, -16, eyeSize, 0, Math.PI * 2);
    ctx.arc(22, -16, eyeSize, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = corr > 0.65 ? '#ef4444' : '#111827';
    const pupilR = corr > 0.65 ? 2.5 : 5 + corr * 5;
    ctx.beginPath();
    ctx.arc(-22, -16, pupilR, 0, Math.PI * 2);
    ctx.arc(22, -16, pupilR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose & mouth
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(6, 0);
  ctx.lineTo(0, 7);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawAuroraScene(ctx, w, h, time, corr, dread) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, corr < 0.45 ? '#020617' : '#090204');
  sky.addColorStop(1, corr < 0.45 ? '#0f172a' : '#240509');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Stars
  ctx.fillStyle = '#e2e8f0';
  for (let i = 0; i < 45; i++) {
    const sx = ((i * 83) % 100) * 0.01 * w;
    const sy = ((i * 37) % 60) * 0.01 * h;
    ctx.globalAlpha = 0.35 + Math.sin(time * 2 + i) * 0.3;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;

  // Flowing aurora ribbons -> turn blood red
  for (let band = 0; band < 3; band++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 18) {
      const y =
        h * (0.22 + band * 0.09) +
        Math.sin(x * 0.008 + time * (0.7 + band * 0.25) + band) * 32;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle =
      corr < 0.45
        ? `rgba(52, 211, 153, ${0.26 - band * 0.05})`
        : `rgba(220, 38, 38, ${0.32 - band * 0.05})`;
    ctx.lineWidth = 28;
    ctx.stroke();
  }

  // Giant sky eye emerging at high dread
  if (dread > 38) {
    const eyeAlpha = Math.min(0.85, (dread - 38) / 50);
    ctx.save();
    ctx.globalAlpha = eyeAlpha;
    ctx.fillStyle = '#050102';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.3, w * 0.16, h * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.3, h * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.3, h * 0.015, h * 0.048, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Snowy mountain silhouette
  ctx.fillStyle = '#070b14';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(w * 0.22, h * 0.62);
  ctx.lineTo(w * 0.45, h * 0.78);
  ctx.lineTo(w * 0.72, h * 0.56);
  ctx.lineTo(w, h * 0.76);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
}

function drawCookingScene(ctx, w, h, time, corr, dread) {
  ctx.fillStyle = corr < 0.4 ? '#292524' : '#0c0a09';
  ctx.fillRect(0, 0, w, h);

  // Pan
  const cx = w * 0.5;
  const cy = h * 0.56;
  const r = Math.min(w, h) * 0.34;
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#44403c';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Golden omelette -> turns charred dark / crimson
  ctx.fillStyle = corr < 0.45 ? '#facc15' : corr < 0.7 ? '#78350f' : '#450a0a';
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.72, r * 0.48, Math.sin(time * 1.2) * 0.04, 0, Math.PI * 2);
  ctx.fill();

  // Rising steam wisps
  for (let i = 0; i < 6; i++) {
    const sx = cx - r * 0.45 + i * r * 0.18 + Math.sin(time * 2 + i) * 12;
    const sy = cy - ((time * 35 + i * 28) % (h * 0.45));
    ctx.fillStyle = corr > 0.5 ? 'rgba(120, 20, 20, 0.25)' : 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.arc(sx, sy, 16 + (i % 3) * 6, 0, Math.PI * 2);
    ctx.fill();
  }

  if (dread > 45) {
    drawEntity(ctx, cx, h * 0.48, 0.85, (dread - 45) / 55, time, dread);
  }
}

function drawDeskScene(ctx, w, h, time, corr, dread) {
  // Warm cozy desk setup
  ctx.fillStyle = corr < 0.4 ? '#1e1b2e' : '#070709';
  ctx.fillRect(0, 0, w, h);

  // Desk lamp warm glow
  const glow = ctx.createRadialGradient(w * 0.25, h * 0.35, 10, w * 0.25, h * 0.35, w * 0.45);
  glow.addColorStop(0, corr < 0.45 ? 'rgba(251, 191, 36, 0.35)' : 'rgba(185, 28, 28, 0.28)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Wooden desk surface
  ctx.fillStyle = corr < 0.45 ? '#5c3a21' : '#1c120d';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Monitor in center
  const mw = w * 0.44;
  const mh = h * 0.42;
  const mx = (w - mw) / 2;
  const my = h * 0.24;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(mx - 6, my - 6, mw + 12, mh + 12);
  ctx.fillStyle = corr < 0.45 ? '#1e293b' : '#050507';
  ctx.fillRect(mx, my, mw, mh);

  // On monitor: code lines at normal -> watching eyes / "I SEE YOU" when corrupted
  if (dread < 35) {
    ctx.fillStyle = '#38bdf8';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(mx + 18, my + 22 + i * 18, mw * (0.28 + ((i * 19) % 45) * 0.01), 6);
    }
  } else {
    drawEntity(ctx, w * 0.5, my + mh * 0.65, 0.72, 0.95, time, dread);
  }
}

function drawLofiScene(ctx, w, h, time, corr, dread) {
  ctx.fillStyle = corr < 0.45 ? '#1f1635' : '#09050a';
  ctx.fillRect(0, 0, w, h);

  // Vinyl turntable
  const cx = w * 0.5;
  const cy = h * 0.52;
  const r = Math.min(w, h) * 0.36;

  ctx.save();
  ctx.translate(cx, cy);
  // Spins forward normally, backwards & stuttering when corrupted!
  const dir = corr > 0.4 ? -1.6 : 1;
  ctx.rotate(time * 1.4 * dir);

  ctx.fillStyle = '#111113';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Grooves
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1.5;
  for (let gr = r * 0.42; gr < r * 0.94; gr += 10) {
    ctx.beginPath();
    ctx.arc(0, 0, gr, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Center label
  ctx.fillStyle = corr < 0.45 ? '#a78bfa' : '#991b1b';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawKyotoScene(ctx, w, h, time, corr, dread) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, corr < 0.4 ? '#312e81' : '#050507');
  sky.addColorStop(1, corr < 0.4 ? '#9a3412' : '#190507');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Perspective alley buildings
  ctx.fillStyle = '#141118';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.36, h * 0.35);
  ctx.lineTo(w * 0.36, h * 0.72);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(w * 0.64, h * 0.35);
  ctx.lineTo(w * 0.64, h * 0.72);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Hanging red lanterns
  for (let i = 0; i < 4; i++) {
    const lx = w * (0.28 + i * 0.03);
    const ly = h * (0.25 + i * 0.07);
    const flicker = corr > 0.45 && Math.sin(time * 13 + i) > 0.4 ? 0.15 : 0.9;
    ctx.fillStyle = `rgba(239, 68, 68, ${flicker})`;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 10 - i * 1.5, 14 - i * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shadowy figure in alley getting closer
  if (dread > 20) {
    drawEntity(ctx, w * 0.5, h * 0.6, 0.45 + corr * 1.1, Math.min(0.95, (dread - 18) / 55), time, dread);
  }
}

function drawOceanScene(ctx, w, h, time, corr, dread) {
  const water = ctx.createLinearGradient(0, 0, 0, h);
  water.addColorStop(0, corr < 0.45 ? '#0369a1' : '#020617');
  water.addColorStop(1, '#02040a');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, w, h);

  // Glowing jellyfish
  for (let i = 0; i < 4; i++) {
    const jx = w * (0.2 + i * 0.2) + Math.sin(time * 0.9 + i * 2) * 18;
    const jy = h * (0.35 + (i % 2) * 0.22) + Math.cos(time * 1.1 + i) * 14;
    ctx.fillStyle = corr < 0.5 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(185, 28, 28, 0.35)';
    ctx.beginPath();
    ctx.arc(jx, jy, 24, Math.PI, 0);
    ctx.fill();

    ctx.strokeStyle = corr < 0.5 ? 'rgba(125, 211, 252, 0.45)' : 'rgba(153, 27, 27, 0.35)';
    ctx.lineWidth = 2;
    for (let t = -2; t <= 2; t++) {
      ctx.beginPath();
      ctx.moveTo(jx + t * 7, jy);
      ctx.quadraticCurveTo(jx + t * 9 + Math.sin(time * 3 + t) * 8, jy + 26, jx + t * 5, jy + 52);
      ctx.stroke();
    }
  }

  // Giant pale face rising from the abyss
  if (dread > 34) {
    drawEntity(ctx, w * 0.5, h * 0.65, 1.3 + corr * 0.8, (dread - 34) / 60, time, dread);
  }
}

// Post-processing: VHS scanlines, chromatic noise, glitch tearing, dark vignette
function applyPostCorruption(ctx, w, h, time, dread, isThumb) {
  if (dread < 15) return;

  const intensity = Math.min(1, (dread - 15) / 85);

  // Dark vignette inside player
  const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.22, w / 2, h / 2, w * 0.68);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, `rgba(0,0,0,${0.25 + intensity * 0.62})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // Horizontal VHS tear strips
  if (!isThumb && Math.random() < intensity * 0.25) {
    const sy = Math.random() * h;
    const sh = 4 + Math.random() * 22;
    const shift = (Math.random() - 0.5) * 32 * intensity;
    ctx.drawImage(ctx.canvas, 0, sy, w, sh, shift, sy, w, sh);
  }

  // Subtle static speckles
  if (intensity > 0.25) {
    const count = isThumb ? 35 : Math.floor(140 * intensity);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let i = 0; i < count; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }

  // Blood-red timestamp / glitch flash text on high dread
  if (!isThumb && dread > 55 && Math.sin(time * 19) > 0.92) {
    ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
    ctx.font = `bold ${Math.floor(h * 0.08)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('别 回 头', w * 0.5, h * 0.52);
    ctx.textAlign = 'start';
  }
}
