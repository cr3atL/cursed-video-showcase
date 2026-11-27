(() => {
  "use strict";

  // ==========================================
  // Preload Horror Movie Visual Assets
  // ==========================================
  const imgCorridor = new Image();
  imgCorridor.src = "assets/corridor.jpg";

  const imgEntity = new Image();
  imgEntity.src = "assets/entity_screen.jpg";

  // ==========================================
  // Video Catalog (Normal -> Mutated Counterparts)
  // ==========================================
  const VIDEOS = [
    {
      id: "cafe",
      cat: "vlog",
      scene: "cafe",
      duration: "04:32",
      title: "【4K治愈】雨夜街角咖啡馆的白噪音与热拿铁，陪你度过安静的周末",
      views: "12.8万 次观看",
      danmakuCount: "862 条弹幕",
      date: "2026-11-25 20:30 发布",
      creator: "林间慢生活Vlog",
      avatarChar: "林",
      subs: "24.6万 粉丝",
      likes: 8421,
      coins: 2190,
      favs: 5034,
      desc: "今天下了入冬后的第一场小雨，带着相机去常去的街角木屋咖啡馆坐了一下午。\n戴上耳机效果更佳，愿这杯热拿铁和窗外的雨声能洗去你一整天的疲惫～",
      cursedTitle: "【监控归档】雨夜玻璃窗外那个一直没走的人影（03:14未删减）",
      cursedCreator: "查无此账号_404",
      cursedDesc: "咖啡馆明明在三年前那场火灾里封死了。\n那你现在听到的雨声，到底是从哪扇窗户传进来的？\n别盯着玻璃反光看太久。"
    },
    {
      id: "train",
      cat: "vlog",
      scene: "train",
      duration: "06:18",
      title: "坐上开往海边的傍晚慢火车，橘子汽水味的日落旅途",
      views: "35.2万 次观看",
      danmakuCount: "1,420 条弹幕",
      date: "2026-11-24 18:15 发布",
      creator: "海风邮差",
      avatarChar: "海",
      subs: "51.2万 粉丝",
      likes: 23104,
      coins: 6810,
      favs: 12900,
      desc: "没有目的地的一次短途旅行，沿着海岸线慢慢摇晃，看夕阳一点点沉进海平面。",
      cursedTitle: "末班车早就停运了，这节车厢里坐满的都是谁？",
      cursedCreator: "终点站广播",
      cursedDesc: "下一站：你的房门外。\n请不要在列车停稳前试图关闭浏览器窗口。"
    },
    {
      id: "ramen",
      cat: "food",
      scene: "ramen",
      duration: "03:45",
      title: "【深夜放毒】一碗热气腾腾的豚骨拉面，溏心蛋切开瞬间太治愈了！",
      views: "8.9万 次观看",
      danmakuCount: "519 条弹幕",
      date: "2026-11-26 23:40 发布",
      creator: "阿泽的深夜食堂",
      avatarChar: "泽",
      subs: "18.3万 粉丝",
      likes: 6320,
      coins: 1405,
      favs: 3110,
      desc: "熬了整整六个小时的浓白汤底，配上一片炙烧叉烧，深夜饿了就来云吃一口吧！",
      cursedTitle: "凌晨三点厨房自己响起了切菜声（家里只有我一个人）",
      cursedCreator: "失踪人口档案_19",
      cursedDesc: "汤锅里浮上来的不是骨头。\n你闻到空气里那股潮湿的铁锈味了吗？"
    },
    {
      id: "music",
      cat: "music",
      scene: "cassette",
      duration: "12:00",
      title: "【助眠电台】老式磁带机里的温柔纯音乐 · 适合发呆看书写作业",
      views: "64.1万 次观看",
      danmakuCount: "3,108 条弹幕",
      date: "2026-11-20 21:00 发布",
      creator: "旧磁带收藏家",
      avatarChar: "磁",
      subs: "89.0万 粉丝",
      likes: 45200,
      coins: 12300,
      favs: 38900,
      desc: "翻出了90年代的Walkman磁带机，轻微的底噪配上温柔的钢琴旋律，祝你今夜好梦。",
      cursedTitle: "倒放这盘捡来的无名磁带后，里面录着你现在的呼吸声",
      cursedCreator: "B面空白轨",
      cursedDesc: "磁带A面是钢琴曲。\n磁带B面录的是今天中午你在电脑前每一次点击鼠标的间隔。"
    },
    {
      id: "tech",
      cat: "tech",
      scene: "desk",
      duration: "05:12",
      title: "程序员的极简暖光桌面改造！沉浸式敲代码幸福感拉满",
      views: "19.4万 次观看",
      danmakuCount: "940 条弹幕",
      date: "2026-11-23 14:20 发布",
      creator: "极客小林",
      avatarChar: "极",
      subs: "32.1万 粉丝",
      likes: 11290,
      coins: 3420,
      favs: 8760,
      desc: "折腾了一个周末终于把桌面理顺了，胡桃木桌搭+暖色屏幕挂灯，晚上写代码再也不累眼。",
      cursedTitle: "显示器黑屏的那一秒，我看见自己椅子后面站着个人",
      cursedCreator: "CAM_00_LOCAL",
      cursedDesc: "现在把视线稍微往屏幕边缘移一点。\n算了，来不及了，它已经贴到屏幕内侧了。"
    },
    {
      id: "pet",
      cat: "pet",
      scene: "park",
      duration: "02:56",
      title: "金毛幼犬第一次踩落叶，开心到耳朵都在飞！",
      views: "42.7万 次观看",
      danmakuCount: "2,215 条弹幕",
      date: "2026-11-22 11:05 发布",
      creator: "奶酪小狗日记",
      avatarChar: "奶",
      subs: "67.4万 粉丝",
      likes: 38910,
      coins: 9120,
      favs: 21400,
      desc: "带三个月大的小奶酪去秋天的草坪撒欢，回来爪子脏兮兮但笑得超甜～",
      cursedTitle: "小狗对着空无一人的玄关狂吠了一整晚，直到门把手自己转了",
      cursedCreator: "走廊尽头",
      cursedDesc: "动物能看见人类视网膜过滤掉的东西。\n它不是在看门外，它是在看你背后。"
    },
    {
      id: "retro",
      cat: "retro",
      scene: "vhs_home",
      duration: "04:04",
      title: "【千禧年回忆】2003年夏天的家庭DV录像：蝉鸣、蒲扇与冰西瓜",
      views: "15.6万 次观看",
      danmakuCount: "780 条弹幕",
      date: "2026-11-21 16:45 发布",
      creator: "时光放映室",
      avatarChar: "时",
      subs: "29.8万 粉丝",
      likes: 14200,
      coins: 4100,
      favs: 9800,
      desc: "清理旧抽屉找到的MiniDV带子，转成数字版分享给大家，那时候的夏天好像永远不会结束。",
      cursedTitle: "DV录像带第04分04秒，全家福里多出来一张没有五官的脸",
      cursedCreator: "切勿播放_DO_NOT_PLAY",
      cursedDesc: "凡是完整看完这盘录像的人，都会成为画面里的下一个背景。"
    }
  ];

  const NORMAL_COMMENTS = [
    { user: "桃子汽水", char: "桃", time: "12分钟前", text: "画面和音乐都好温柔啊，紧绷了一天的神经终于放松下来了～" },
    { user: "夜航船长", char: "夜", time: "38分钟前", text: "宝藏UP主！每次失眠或者焦虑的时候都会点开看一会儿，太治愈了。" },
    { user: "芝士厚蛋烧", char: "芝", time: "1小时前", text: "这个色调绝了，光影质感真的好舒服，已三连支持！" },
    { user: "北国初雪", char: "北", time: "3小时前", text: "正在一边写方案一边当背景音听，效率瞬间翻倍哈哈。" }
  ];

  const STAGE1_COMMENTS = [
    { user: "匿名用户_882", char: "匿", time: "刚刚", text: "只有我一个人觉得奇怪吗……01:14秒窗户外面那个黑影是不是往镜头这边转头了？" },
    { user: "桃子汽水", char: "桃", time: "12分钟前", text: "画面和音乐都好温柔啊，紧绷了一天的神经终于放松下来了～" },
    { user: "失眠的猫", char: "猫", time: "4分钟前", text: "为什么我把声音关小了，还是能听见像是有人在贴着麦克风喘气的声音？" },
    { user: "芝士厚蛋烧", char: "芝", time: "44分钟前", text: "别往进度条后面拖……后面的画面好像不太对劲。" }
  ];

  const STAGE2_COMMENTS = [
    { user: "走廊监控_302", char: "监", time: "1秒前", text: "别再点鼠标了。你每点一下，它离你的椅子就近半米。", cursed: true },
    { user: "桃子汽水", char: "桃", time: "已注销", text: "救命为什么我关不掉这个网页了它一直在看着我它一直在看着我", cursed: true },
    { user: "门外的人", char: "门", time: "正在输入...", text: "我看见你屏幕的光映在你脸上了。今天一个人在房间里吗？", cursed: true },
    { user: "系统自动归档", char: "死", time: "03:14", text: "第 49 位观看者已锁定。请保持当前坐姿不要回头。", cursed: true }
  ];

  const STAGE3_COMMENTS = [
    { user: "就在你背后", char: "眼", time: "NOW", text: "别回头 别回头 别回头 别回头 它的下巴已经快贴到你肩膀上了", cursed: true },
    { user: "你自己", char: "你", time: "00:00", text: "为什么要一直点下去？是你亲手把它从屏幕里面放出来的。", cursed: true },
    { user: "CAM_00", char: "血", time: "LIVE", text: "目标瞳孔正在移动。距离玻璃内侧仅剩 12 厘米。", cursed: true },
    { user: "ERROR_DEAD", char: "亡", time: "∞", text: "它听见你吞咽口水的声音了。", cursed: true }
  ];

  const NORMAL_DANMAKU = [
    "太治愈了吧！！", "前排打卡～", "下班后的快乐时光", "画质好棒", "三连支持宝藏UP主",
    "听着雨声好困呀", "陪伴感拉满", "愿大家天天开心", "收藏夹吃灰系列哈哈"
  ];

  const UNCANNY_DANMAKU = [
    "等等 背景里那是什么？", "刚才画面是不是闪了一下", "有人站在窗外一动不动",
    "声音怎么突然变调了", "只有我看见那双眼睛了吗"
  ];

  const HORROR_DANMAKU = [
    "别回头！！", "它在屏幕里面看着你", "快关掉电脑！", "门把手在动", "它出来了",
    "不要再点击了", "你背后有人", "RUN", "它看见你了", "03:14:07"
  ];

  // ==========================================
  // Application State
  // ==========================================
  const state = {
    corruption: 0,
    interactions: 0,
    stage: 0, // 0, 1, 2, 3, 4
    currentVideo: VIDEOS[0],
    activeCat: "all",
    playing: true,
    danmakuEnabled: true,
    autoplay: true,
    progress: 0.24,
    liked: false,
    followed: false,
    mouseX: window.innerWidth / 2,
    mouseY: window.innerHeight / 2,
    lastActionLabel: "打开了网页",
    climaxPhase: "inactive", // inactive | blackout1 | corridor | blackout2 | shatter | ended
    climaxStep: 0,
    climaxZoom: 1.0,
    climaxShake: 0,
    climaxFlashText: "",
    glassCracks: []
  };

  window.__videoPlaying = true;

  // ==========================================
  // DOM References
  // ==========================================
  const dom = {
    body: document.body,
    fxVignette: document.getElementById("fx-vignette"),
    fxScanlines: document.getElementById("fx-scanlines"),
    fxNoise: document.getElementById("fx-noise"),
    fxBlood: document.getElementById("fx-blood-veins"),
    subliminal: document.getElementById("subliminal-flash"),

    brandBtn: document.getElementById("brand-btn"),
    brandLogo: document.getElementById("brand-logo"),
    brandName: document.getElementById("brand-name"),
    brandBadge: document.getElementById("brand-badge"),
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    audioToggle: document.getElementById("audio-toggle"),
    audioIcon: document.getElementById("audio-icon"),
    audioLabel: document.getElementById("audio-label"),
    uploadBtn: document.getElementById("upload-btn"),
    userAvatar: document.getElementById("user-avatar"),

    catStrip: document.getElementById("category-strip"),
    videoStage: document.getElementById("video-stage"),
    videoCanvas: document.getElementById("video-canvas"),
    danmakuLayer: document.getElementById("danmaku-layer"),
    hudWarning: document.getElementById("player-hud-warning"),
    hudWarningText: document.getElementById("hud-warning-text"),

    timelineTrack: document.getElementById("timeline-track"),
    timelineFill: document.getElementById("timeline-fill"),
    playBtn: document.getElementById("play-btn"),
    timeDisplay: document.getElementById("time-display"),
    danmakuBtn: document.getElementById("danmaku-btn"),
    qualityBtn: document.getElementById("quality-btn"),
    speedBtn: document.getElementById("speed-btn"),
    fullscreenBtn: document.getElementById("fullscreen-btn"),

    videoTitle: document.getElementById("video-title"),
    statViews: document.getElementById("stat-views"),
    statDanmaku: document.getElementById("stat-danmaku"),
    statDate: document.getElementById("stat-date"),
    statOnline: document.getElementById("stat-online"),

    btnLike: document.getElementById("btn-like"),
    likeCount: document.getElementById("like-count"),
    btnCoin: document.getElementById("btn-coin"),
    coinCount: document.getElementById("coin-count"),
    btnFav: document.getElementById("btn-fav"),
    favCount: document.getElementById("fav-count"),
    btnShare: document.getElementById("btn-share"),

    creatorAvatar: document.getElementById("creator-avatar"),
    creatorName: document.getElementById("creator-name"),
    creatorSubs: document.getElementById("creator-subs"),
    followBtn: document.getElementById("follow-btn"),
    videoDesc: document.getElementById("video-desc"),

    commentTotal: document.getElementById("comment-total"),
    commentForm: document.getElementById("comment-form"),
    commentInput: document.getElementById("comment-input"),
    commentList: document.getElementById("comment-list"),

    autoplayLabel: document.getElementById("autoplay-label"),
    autoplayToggle: document.getElementById("autoplay-toggle"),
    recList: document.getElementById("rec-list"),
    toastContainer: document.getElementById("toast-container"),

    horrorClimax: document.getElementById("horror-climax"),
    climaxCanvas: document.getElementById("climax-canvas"),
    climaxHud: document.getElementById("climax-hud"),
    climaxCamLabel: document.getElementById("climax-cam-label"),
    climaxClock: document.getElementById("climax-clock"),
    climaxDistance: document.getElementById("climax-distance"),
    climaxStatus: document.getElementById("climax-status"),
    climaxPrompt: document.getElementById("climax-prompt"),
    climaxEndScreen: document.getElementById("climax-end-screen"),
    rewindBtn: document.getElementById("rewind-btn")
  };

  const vCtx = dom.videoCanvas.getContext("2d");
  const noiseCtx = dom.fxNoise.getContext("2d");
  const cCtx = dom.climaxCanvas.getContext("2d");

  // ==========================================
  // Core Interaction -> Escalating Corruption
  // ==========================================
  function registerInteraction(amount, actionDesc) {
    if (state.stage === 4) return;

    window.horrorAudio.playClick();
    state.interactions += 1;
    state.lastActionLabel = actionDesc || "进行了互动";

    const prevStage = state.stage;
    state.corruption = Math.min(100, state.corruption + amount);
    window.horrorAudio.setCorruption(state.corruption);

    if (state.corruption < 15) state.stage = 0;
    else if (state.corruption < 36) state.stage = 1;
    else if (state.corruption < 64) state.stage = 2;
    else if (state.corruption < 100) state.stage = 3;
    else state.stage = 4;

    applyVisualCorruption(prevStage !== state.stage);

    // Occasional micro-glitch on interaction when stage >= 2
    if (state.stage >= 2 && state.stage < 4) {
      triggerDomJitter(state.stage === 3 ? 260 : 120);
      if (state.stage === 3 && Math.random() < 0.48) {
        triggerSubliminalFlash();
      }
    }

    if (state.stage === 4 && state.climaxPhase === "inactive") {
      startHorrorClimax();
    }
  }

  function applyVisualCorruption(stageChanged) {
    dom.body.classList.remove("stage-1", "stage-2", "stage-3", "stage-4");
    if (state.stage > 0) {
      dom.body.classList.add(`stage-${state.stage}`);
    }

    // Smooth overlay opacities
    const c = state.corruption;
    dom.fxVignette.style.opacity = c < 15 ? "0" : Math.min(0.95, (c - 12) / 88).toFixed(2);
    dom.fxScanlines.style.opacity = c < 30 ? "0" : Math.min(0.85, (c - 28) / 70).toFixed(2);
    dom.fxNoise.style.opacity = c < 25 ? "0" : Math.min(0.32, (c - 25) / 190).toFixed(2);
    dom.fxBlood.style.opacity = c < 58 ? "0" : Math.min(0.95, (c - 55) / 42).toFixed(2);

    // Mutate Navbar & Document Title
    if (state.stage === 0) {
      document.title = "流光视频 ClipWave - 发现生活中的每一束微光";
      dom.brandName.textContent = "流光视频";
      dom.brandBadge.textContent = "发现美好";
      dom.searchInput.placeholder = "搜索感兴趣的视频、UP主或生活灵感...";
      dom.uploadBtn.textContent = "+ 投稿";
      dom.hudWarning.style.display = "none";
    } else if (state.stage === 1) {
      document.title = "流光视频 - 正在缓冲...";
      dom.brandName.textContent = "流光视频";
      dom.brandBadge.textContent = "有人在看";
      dom.hudWarning.style.display = "none";
    } else if (state.stage === 2) {
      document.title = "别关网页 · 它在找信号源";
      dom.brandName.textContent = "流血视频";
      dom.brandBadge.textContent = "门没锁好";
      dom.searchInput.placeholder = "为什么还不回头看看你房间门口？";
      dom.uploadBtn.textContent = "无法退出";
      dom.hudWarning.style.display = "flex";
      dom.hudWarningText.textContent = "REC ● 异常信号接入";
    } else if (state.stage === 3) {
      document.title = "👁️ 它就在屏幕玻璃后面 👁️";
      dom.brandLogo.textContent = "👁";
      dom.brandName.textContent = "深渊窥视";
      dom.brandBadge.textContent = "距离 0.4m";
      dom.searchInput.placeholder = "别白费力气了，它听得见你敲键盘的声音";
      dom.uploadBtn.textContent = "献祭中...";
      dom.qualityBtn.textContent = "DOOR_CAM // 死锁";
      dom.autoplayLabel.textContent = "自动连播 · 永远无法停止";
      dom.hudWarning.style.display = "flex";
      dom.hudWarningText.textContent = "● LIVE // 你的房间摄像头镜像";
    }

    renderVideoMetadata();
    if (stageChanged) {
      renderComments();
      renderRecommendations();
      if (state.stage === 1) {
        showToast("网络波动：检测到未知的本地视频流节点...", false);
      } else if (state.stage === 2) {
        showToast("提示：观看人数仅剩你与【未知设备_00】", true);
      } else if (state.stage === 3) {
        showToast("严重警告：对方已获取你的视线焦点位置", true);
      }
    }
  }

  function triggerDomJitter(durationMs = 150) {
    dom.body.classList.add("glitch-active");
    dom.body.style.setProperty("--jitter-x", `${(Math.random() - 0.5) * 10}px`);
    dom.body.style.setProperty("--jitter-y", `${(Math.random() - 0.5) * 8}px`);
    dom.body.style.setProperty("--hue-shift", `${(Math.random() - 0.5) * 45}deg`);
    setTimeout(() => {
      dom.body.classList.remove("glitch-active");
    }, durationMs);
  }

  function triggerSubliminalFlash() {
    const phrases = ["别回头", "它在看你", "门开了", "就在屏幕里", "嘘——听脚步声"];
    dom.subliminal.textContent = phrases[Math.floor(Math.random() * phrases.length)];
    dom.subliminal.style.display = "flex";
    window.horrorAudio.playStaticBurst(0.09, 0.25);
    setTimeout(() => {
      dom.subliminal.style.display = "none";
    }, 85);
  }

  function showToast(msg, isHorror = false) {
    const el = document.createElement("div");
    el.className = `sys-toast${isHorror ? " horror-toast" : ""}`;
    el.textContent = msg;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.4s ease";
      setTimeout(() => el.remove(), 420);
    }, 3400);
  }

  // ==========================================
  // Render Video Metadata, Comments & Sidebar
  // ==========================================
  function createEyeHTML() {
    return `<div class="eye-socket"><div class="eye-pupil"></div></div>`;
  }

  function renderVideoMetadata() {
    const v = state.currentVideo;
    if (state.stage <= 1) {
      dom.videoTitle.textContent = v.title;
      dom.statViews.textContent = state.stage === 1 ? "4,444 次观看" : v.views;
      dom.statDanmaku.textContent = v.danmakuCount;
      dom.statDate.textContent = state.stage === 1 ? "将于 3 分钟后在你的房间发布" : v.date;
      dom.statOnline.textContent = state.stage === 1 ? "2 人正在看（其中 1 人在你身后）" : "186 人正在看";
      dom.creatorName.textContent = v.creator;
      dom.creatorSubs.textContent = v.subs;
      dom.creatorAvatar.innerHTML = v.avatarChar;
      dom.userAvatar.innerHTML = "我";
      dom.videoDesc.textContent = v.desc;
      dom.likeCount.textContent = (v.likes + (state.liked ? 1 : 0)).toLocaleString();
      dom.coinCount.textContent = v.coins.toLocaleString();
      dom.favCount.textContent = v.favs.toLocaleString();
    } else if (state.stage === 2) {
      dom.videoTitle.textContent = v.cursedTitle;
      dom.statViews.textContent = "仅你 1 人被锁定";
      dom.statDanmaku.textContent = "404 条求救信号";
      const nowStr = new Date().toTimeString().slice(0, 5);
      dom.statDate.textContent = `今日 ${nowStr} · 录制于你的屏幕内侧`;
      dom.statOnline.textContent = "● 对方正在注视你";
      dom.creatorName.textContent = v.cursedCreator;
      dom.creatorSubs.textContent = "失踪第 49 天";
      dom.creatorAvatar.innerHTML = "？";
      dom.userAvatar.innerHTML = "危";
      dom.videoDesc.textContent = v.cursedDesc;
      dom.likeCount.textContent = "44,444";
      dom.coinCount.textContent = "0";
      dom.favCount.textContent = "无法取消";
    } else {
      dom.videoTitle.textContent = `【实时监控】不要移开视线！它正贴着玻璃模仿你的动作（点击剩余 ${Math.max(1, Math.ceil((100 - state.corruption) / 7))} 次破界）`;
      dom.statViews.textContent = "距离: 0.42 米";
      dom.statDanmaku.textContent = "呼吸同步率 98.4%";
      dom.statDate.textContent = "时间已死锁 03:14:07";
      dom.statOnline.textContent = "👁️ 它就在这里";
      dom.creatorName.textContent = "门缝后的访客";
      dom.creatorSubs.textContent = "正在靠近你的椅背...";
      dom.creatorAvatar.innerHTML = createEyeHTML();
      dom.userAvatar.innerHTML = createEyeHTML();
      dom.videoDesc.textContent = `系统日志：用户刚才执行了「${state.lastActionLabel}」。\n通道封锁已解除 ${Math.round(state.corruption)}%。\n再多互动几次，玻璃就要碎了。`;
      dom.likeCount.textContent = "死";
      dom.coinCount.textContent = "死";
      dom.favCount.textContent = "死";
    }
  }

  function renderComments() {
    let source = NORMAL_COMMENTS;
    if (state.stage === 1) source = STAGE1_COMMENTS;
    else if (state.stage === 2) source = STAGE2_COMMENTS;
    else if (state.stage >= 3) source = STAGE3_COMMENTS;

    dom.commentTotal.textContent = state.stage >= 2 ? "(404)" : "(328)";
    dom.commentInput.placeholder =
      state.stage === 0
        ? "发一条友善的评论，见证此刻温暖..."
        : state.stage === 1
        ? "你也看见背景里那个人影了吗？..."
        : "求救是没有用的，发出去的话都会被它听见...";

    dom.commentList.innerHTML = "";
    source.forEach((c) => {
      appendCommentDOM(c.user, c.char, c.time, c.text, Boolean(c.cursed));
    });
  }

  function appendCommentDOM(user, char, time, text, cursed = false, prepend = false) {
    const item = document.createElement("div");
    item.className = `comment-item${cursed ? " cursed-comment" : ""}`;
    const avatarContent = state.stage >= 3 ? createEyeHTML() : char;
    item.innerHTML = `
      <div class="comment-avatar">${avatarContent}</div>
      <div class="comment-body">
        <div class="comment-author-row">
          <span class="comment-author">${escapeHTML(user)}</span>
          <span class="comment-time">${escapeHTML(time)}</span>
        </div>
        <div class="comment-text">${escapeHTML(text)}</div>
      </div>
    `;
    if (prepend && dom.commentList.firstChild) {
      dom.commentList.insertBefore(item, dom.commentList.firstChild);
    } else {
      dom.commentList.appendChild(item);
    }
  }

  function renderRecommendations() {
    dom.recList.innerHTML = "";
    const filtered = VIDEOS.filter(
      (v) => v.id !== state.currentVideo.id && (state.activeCat === "all" || v.cat === state.activeCat || state.stage >= 2)
    );
    const list = filtered.length > 0 ? filtered : VIDEOS.filter((v) => v.id !== state.currentVideo.id);

    list.forEach((video, idx) => {
      const card = document.createElement("div");
      card.className = "rec-card";
      const isCorruptedCard = state.stage >= 3 || (state.stage === 2 && idx % 2 === 0);
      const displayTitle = isCorruptedCard ? video.cursedTitle : video.title;
      const displayCreator = isCorruptedCard ? video.cursedCreator : video.creator;
      const displayViews = state.stage >= 3 ? "● LIVE 正在逼近" : isCorruptedCard ? "切勿点击" : video.views;
      const dur = state.stage >= 3 ? "03:14" : video.duration;

      card.innerHTML = `
        <div class="rec-thumb-wrap">
          <canvas class="rec-thumb-canvas" width="240" height="135"></canvas>
          <span class="rec-duration">${dur}</span>
        </div>
        <div class="rec-info">
          <div class="rec-title">${escapeHTML(displayTitle)}</div>
          <div class="rec-meta">${escapeHTML(displayCreator)}<br/>${escapeHTML(displayViews)}</div>
        </div>
      `;

      const thumbCanvas = card.querySelector("canvas");
      drawThumbnail(thumbCanvas, video, isCorruptedCard);

      card.addEventListener("click", () => {
        state.currentVideo = video;
        state.progress = 0.08 + Math.random() * 0.25;
        registerInteraction(8, `点开了视频《${displayTitle.slice(0, 10)}...》`);
        renderRecommendations();
      });

      dom.recList.appendChild(card);
    });
  }

  function drawThumbnail(canvas, video, corrupted) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    if (!corrupted) {
      drawCozyScene(ctx, w, h, video.scene, 1.5, 0);
    } else {
      // Eerie dark CCTV / blood-static thumbnail
      ctx.fillStyle = "#080305";
      ctx.fillRect(0, 0, w, h);

      if (imgCorridor.complete && imgCorridor.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.drawImage(imgCorridor, 0, 0, w, h);
        ctx.restore();
      }

      // Red dark vignette & static scanlines
      const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.65);
      grad.addColorStop(0, "rgba(180, 0, 25, 0.08)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0.88)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Glowing eyes in center darkness
      ctx.fillStyle = "rgba(255, 35, 55, 0.85)";
      ctx.beginPath();
      ctx.arc(w * 0.46, h * 0.42, 2.2, 0, Math.PI * 2);
      ctx.arc(w * 0.54, h * 0.42, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ff1e38";
      ctx.font = "11px monospace";
      ctx.fillText("● REC", 8, 16);
    }
  }

  // ==========================================
  // Procedural Canvas Video Player Renderer
  // ==========================================
  function drawCozyScene(ctx, w, h, sceneType, t, corruption) {
    ctx.save();

    if (sceneType === "cafe") {
      // Warm cozy cafe interior + rainy window
      const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
      wallGrad.addColorStop(0, corruption > 35 ? "#1b1214" : "#2c221e");
      wallGrad.addColorStop(1, corruption > 35 ? "#0d0708" : "#4a372f");
      ctx.fillStyle = wallGrad;
      ctx.fillRect(0, 0, w, h);

      // Rainy street window
      ctx.fillStyle = corruption > 40 ? "#090d12" : "#1f3044";
      ctx.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.56);

      // Warm streetlamp bokeh outside
      const bokehColors = corruption > 40
        ? ["rgba(220,20,40,0.35)", "rgba(120,0,15,0.3)"]
        : ["rgba(255,195,110,0.45)", "rgba(255,140,95,0.35)", "rgba(130,205,255,0.3)"];
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = bokehColors[i % bokehColors.length];
        const bx = w * (0.18 + ((i * 0.085 + Math.sin(t * 0.3 + i) * 0.01) % 0.65));
        const by = h * (0.22 + (i % 3) * 0.12);
        ctx.beginPath();
        ctx.arc(bx, by, 14 + (i % 4) * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Uncanny shadowy figure standing motionless outside the cafe window!
      const showShadow = (corruption >= 15 && Math.sin(t * 1.9) > 0.55) || corruption >= 38;
      if (showShadow) {
        ctx.fillStyle = "rgba(4, 2, 3, 0.92)";
        const sx = w * 0.52;
        const sy = h * 0.36;
        ctx.beginPath();
        ctx.arc(sx, sy - 26, 16, 0, Math.PI * 2); // head tilted
        ctx.fill();
        ctx.fillRect(sx - 22, sy - 10, 44, 95);
        if (corruption >= 32) {
          ctx.fillStyle = "#ff1e38";
          ctx.fillRect(sx - 7, sy - 28, 3, 3);
          ctx.fillRect(sx + 5, sy - 28, 3, 3);
        }
      }

      // Raindrops streaking down window
      ctx.strokeStyle = corruption > 45 ? "rgba(200, 30, 45, 0.45)" : "rgba(200, 225, 255, 0.38)";
      ctx.lineWidth = 1.4;
      for (let r = 0; r < 42; r++) {
        const rx = w * 0.13 + ((r * 37) % (w * 0.74));
        const ry = h * 0.1 + (((t * 190 + r * 43) % (h * 0.52)));
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 3, ry + 16);
        ctx.stroke();
      }

      // Wooden table & steaming latte cup
      ctx.fillStyle = corruption > 40 ? "#241114" : "#6e4730";
      ctx.fillRect(0, h * 0.66, w, h * 0.34);

      ctx.fillStyle = "#f5efe6";
      ctx.fillRect(w * 0.43, h * 0.58, w * 0.14, h * 0.13);
      // Steam wisps
      ctx.strokeStyle = corruption > 45 ? "rgba(180,20,30,0.4)" : "rgba(255,255,255,0.45)";
      ctx.lineWidth = 2;
      for (let s = 0; s < 3; s++) {
        ctx.beginPath();
        const sx = w * (0.47 + s * 0.03) + Math.sin(t * 2 + s) * 5;
        ctx.moveTo(sx, h * 0.56);
        ctx.quadraticCurveTo(sx + 8, h * 0.5, sx - 4, h * 0.44);
        ctx.stroke();
      }
    } else if (sceneType === "train") {
      // Sunset coastal train window
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
      sky.addColorStop(0, corruption > 35 ? "#1a0509" : "#ff7b54");
      sky.addColorStop(1, corruption > 35 ? "#3d0912" : "#ffd56b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sun / Blood moon
      ctx.fillStyle = corruption > 35 ? "#d90429" : "#fff3b0";
      ctx.beginPath();
      ctx.arc(w * 0.65, h * 0.38, 38, 0, Math.PI * 2);
      ctx.fill();

      // Sea waves
      ctx.fillStyle = corruption > 35 ? "#120306" : "#2b5876";
      ctx.fillRect(0, h * 0.55, w, h * 0.45);

      // Passing utility poles
      const poleX = w - ((t * 220) % (w + 120));
      ctx.fillStyle = "#16141a";
      ctx.fillRect(poleX, h * 0.15, 8, h * 0.7);

      // Train window frame
      ctx.lineWidth = 28;
      ctx.strokeStyle = "#221f26";
      ctx.strokeRect(14, 14, w - 28, h - 28);
    } else {
      // Universal warm aesthetic scene (Ramen / Cassette / Desk / Park / VHS)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, corruption > 35 ? "#17070a" : "#2b3a4a");
      bg.addColorStop(1, corruption > 35 ? "#080203" : "#5c4b51");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft floating warm particles (turn into ash/blood spores when corrupted)
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = corruption > 35 ? "rgba(255, 25, 50, 0.45)" : "rgba(255, 224, 178, 0.45)";
        const px = ((i * 97 + t * 28) % w);
        const py = ((i * 61 + Math.sin(t + i) * 24) % h);
        ctx.beginPath();
        ctx.arc(px, py, 3 + (i % 4) * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cassette reels or warm lamp circle
      ctx.strokeStyle = corruption > 35 ? "rgba(255,30,55,0.6)" : "rgba(255,240,220,0.6)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w * 0.38, h * 0.5, 42, t, t + Math.PI * 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w * 0.62, h * 0.5, 42, -t, -t + Math.PI * 1.5);
      ctx.stroke();
    }

    ctx.restore();
  }

  function renderMainVideoCanvas(timestamp) {
    const t = timestamp * 0.001;
    const w = dom.videoCanvas.width;
    const h = dom.videoCanvas.height;

    if (state.playing) {
      state.progress = (state.progress + 0.00035) % 1;
      dom.timelineFill.style.width = `${(state.progress * 100).toFixed(2)}%`;
      updateTimecode();
    }

    if (state.stage <= 2) {
      drawCozyScene(vCtx, w, h, state.currentVideo.scene, state.playing ? t : 2.4, state.corruption);

      // Stage 2 VHS tracking bars & uncanny corridor bleed-through
      if (state.stage === 2) {
        if (imgCorridor.complete && imgCorridor.naturalWidth > 0 && Math.sin(t * 3.7) > 0.72) {
          vCtx.save();
          vCtx.globalAlpha = 0.28;
          vCtx.drawImage(imgCorridor, (Math.random() - 0.5) * 18, 0, w, h);
          vCtx.restore();
        }
        drawVhsTracking(vCtx, w, h, t, 0.35);
      }
    } else if (state.stage === 3) {
      // STAGE 3: Dark Mirror Room Surveillance + Face Tracking Reticle
      vCtx.fillStyle = "#050203";
      vCtx.fillRect(0, 0, w, h);

      if (imgCorridor.complete && imgCorridor.naturalWidth > 0) {
        vCtx.save();
        vCtx.globalAlpha = 0.38 + Math.sin(t * 5) * 0.12;
        const zoom = 1.08 + Math.sin(t * 0.7) * 0.04;
        const dw = w * zoom;
        const dh = h * zoom;
        vCtx.drawImage(imgCorridor, (w - dw) / 2, (h - dh) / 2, dw, dh);
        vCtx.restore();
      }

      // Brief terrifying entity bleed-through flashes
      if (imgEntity.complete && imgEntity.naturalWidth > 0 && Math.random() < 0.045) {
        vCtx.save();
        vCtx.globalAlpha = 0.65;
        vCtx.drawImage(imgEntity, 0, 0, w, h);
        vCtx.restore();
      }

      // Mirrored viewer silhouette & red AI target box following user's mouse!
      const normX = state.mouseX / Math.max(1, window.innerWidth);
      const normY = state.mouseY / Math.max(1, window.innerHeight);
      const targetX = w * (0.25 + normX * 0.5);
      const targetY = h * (0.28 + normY * 0.42);

      vCtx.strokeStyle = "rgba(255, 22, 48, 0.88)";
      vCtx.lineWidth = 1.8;
      vCtx.strokeRect(targetX - 70, targetY - 85, 140, 170);

      vCtx.fillStyle = "#ff1e38";
      vCtx.font = "13px monospace";
      vCtx.fillText(`SUBJECT_01 [距离 ${(1.2 - (state.corruption - 60) * 0.022).toFixed(2)}m]`, targetX - 70, targetY - 94);
      vCtx.fillText("瞳孔焦点已锁定 · 禁止离开座位", 24, h - 58);

      drawVhsTracking(vCtx, w, h, t, 0.7);
    }

    // Global background noise canvas when stage >= 1
    if (state.corruption >= 25 && state.stage < 4) {
      renderNoiseOverlay();
    }

    if (state.stage < 4) {
      requestAnimationFrame(renderMainVideoCanvas);
    }
  }

  function drawVhsTracking(ctx, w, h, t, intensity) {
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const barY = ((t * 140 + i * 110) % h);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.06 * intensity})`;
      ctx.fillRect(0, barY, w, 3 + Math.random() * 8);
    }
    ctx.restore();
  }

  function renderNoiseOverlay() {
    const w = dom.fxNoise.width;
    const h = dom.fxNoise.height;
    const imgData = noiseCtx.createImageData(w, h);
    const buf = imgData.data;
    for (let i = 0; i < buf.length; i += 16) {
      const v = Math.random() * 255;
      buf[i] = v;
      buf[i + 1] = v * 0.2;
      buf[i + 2] = v * 0.25;
      buf[i + 3] = 95;
    }
    noiseCtx.putImageData(imgData, 0, 0);
  }

  function updateTimecode() {
    if (state.stage >= 3) {
      dom.timeDisplay.textContent = "03:14:07 / ∞";
      return;
    }
    const totalSec = 272;
    const cur = Math.floor(state.progress * totalSec);
    const mm = String(Math.floor(cur / 60)).padStart(2, "0");
    const ss = String(cur % 60).padStart(2, "0");
    dom.timeDisplay.textContent = `${mm}:${ss} / ${state.currentVideo.duration}`;
  }

  // ==========================================
  // Floating Danmaku Spawner
  // ==========================================
  setInterval(() => {
    if (!state.danmakuEnabled || !state.playing || state.stage === 4) return;
    let pool = NORMAL_DANMAKU;
    let cursed = false;
    if (state.stage === 1 && Math.random() < 0.45) {
      pool = UNCANNY_DANMAKU;
    } else if (state.stage >= 2) {
      pool = HORROR_DANMAKU;
      cursed = true;
    }

    const item = document.createElement("div");
    item.className = `danmaku-item${cursed ? " cursed" : ""}`;
    item.textContent = pool[Math.floor(Math.random() * pool.length)];
    item.style.left = "100%";
    item.style.top = `${8 + Math.random() * 68}%`;
    item.style.animationDuration = `${cursed ? 4.8 + Math.random() * 2.5 : 7.5 + Math.random() * 3}s`;

    dom.danmakuLayer.appendChild(item);
    setTimeout(() => item.remove(), 11000);
  }, 1550);

  // ==========================================
  // STAGE 4: FULL HORROR MOVIE CLIMAX ENGINE
  // ==========================================
  function resizeClimaxCanvas() {
    dom.climaxCanvas.width = window.innerWidth;
    dom.climaxCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeClimaxCanvas);

  function startHorrorClimax() {
    resizeClimaxCanvas();
    state.climaxPhase = "blackout1";
    state.climaxStep = 0;
    state.climaxZoom = 1.02;
    dom.horrorClimax.classList.add("active");
    dom.climaxEndScreen.classList.remove("visible");
    dom.climaxHud.style.opacity = "0";
    dom.climaxPrompt.textContent = "……断电了？";
    window.horrorAudio.triggerClimaxStart();

    requestAnimationFrame(renderClimaxLoop);

    // After 1.5s dead blackout, flicker into the 3 AM corridor camera
    setTimeout(() => {
      if (state.climaxPhase !== "blackout1") return;
      state.climaxPhase = "corridor";
      dom.climaxHud.style.opacity = "1";
      dom.climaxDistance.textContent = "目标距离: 6.8m";
      dom.climaxPrompt.textContent = "走廊尽头站着什么东西……移动鼠标照亮前方，或点击画面靠近";
      window.horrorAudio.playStaticBurst(0.22, 0.35);
    }, 1550);

    // Auto-advance safety timer in case the user is too terrified to touch the mouse!
    scheduleAutoStalk();
  }

  let autoStalkInterval = null;
  function scheduleAutoStalk() {
    clearInterval(autoStalkInterval);
    autoStalkInterval = setInterval(() => {
      if (state.climaxPhase === "corridor") {
        advanceCorridorStep();
      } else if (state.climaxPhase === "ended" || state.climaxPhase === "inactive") {
        clearInterval(autoStalkInterval);
      }
    }, 2600);
  }

  function advanceCorridorStep() {
    if (state.climaxPhase !== "corridor") return;
    state.climaxStep += 1;
    state.climaxZoom += 0.24;
    state.climaxShake = 18;

    const distances = ["6.8m", "4.3m", "2.1m", "0.6m"];
    const prompts = [
      "它的头歪过来了……别移开视线",
      "灯管在闪……每次黑屏它都在往前瞬移！",
      "太近了……它伸手碰到镜头了！！",
      "就在你屏幕里面——"
    ];

    const idx = Math.min(distances.length - 1, state.climaxStep);
    dom.climaxDistance.textContent = `目标距离: ${distances[idx]}`;
    dom.climaxPrompt.textContent = prompts[idx];

    const pan = (Math.random() - 0.5) * 1.6;
    window.horrorAudio.playFootstep(pan, Math.min(1, state.climaxStep * 0.28));

    const flashWords = ["它听见你了", "门开了", "无处可逃", "看着我的眼睛"];
    state.climaxFlashText = flashWords[idx % flashWords.length];
    setTimeout(() => {
      state.climaxFlashText = "";
    }, 160);

    if (state.climaxStep >= 4) {
      triggerFinalShatterSequence();
    }
  }

  function triggerFinalShatterSequence() {
    state.climaxPhase = "blackout2";
    dom.climaxHud.style.opacity = "0";
    dom.climaxPrompt.style.opacity = "0";

    // Rapid spatialized footsteps rushing right up behind the user's ears in pitch darkness
    [-0.9, -0.5, 0.0, 0.55, 0.9, 0.0].forEach((pan, i) => {
      setTimeout(() => {
        window.horrorAudio.playFootstep(pan, 0.65 + i * 0.07);
      }, i * 190);
    });

    // SHATTER CLIMAX!
    setTimeout(() => {
      if (state.climaxPhase !== "blackout2") return;
      state.climaxPhase = "shatter";
      state.climaxShake = 46;
      generateGlassCracks();
      window.horrorAudio.triggerFinalShatterScare();

      setTimeout(() => {
        if (state.climaxPhase !== "shatter") return;
        state.climaxPhase = "ended";
        dom.climaxEndScreen.classList.add("visible");
      }, 3700);
    }, 1350);
  }

  function generateGlassCracks() {
    const cx = dom.climaxCanvas.width * 0.5;
    const cy = dom.climaxCanvas.height * 0.46;
    state.glassCracks = [];
    for (let i = 0; i < 22; i++) {
      const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.2;
      const pts = [{ x: cx, y: cy }];
      let curX = cx;
      let curY = cy;
      const segments = 6 + Math.floor(Math.random() * 5);
      for (let s = 1; s <= segments; s++) {
        const dist = (dom.climaxCanvas.width * 0.09) * (0.6 + Math.random() * 0.8);
        const jitterAngle = angle + (Math.random() - 0.5) * 0.38;
        curX += Math.cos(jitterAngle) * dist;
        curY += Math.sin(jitterAngle) * dist;
        pts.push({ x: curX, y: curY });
      }
      state.glassCracks.push(pts);
    }
  }

  function renderClimaxLoop(ts) {
    if (state.stage !== 4 || state.climaxPhase === "inactive") return;

    const t = ts * 0.001;
    const w = dom.climaxCanvas.width;
    const h = dom.climaxCanvas.height;

    cCtx.fillStyle = "#000000";
    cCtx.fillRect(0, 0, w, h);

    if (state.climaxShake > 0.2) {
      state.climaxShake *= 0.9;
    } else {
      state.climaxShake = 0;
    }

    const shakeX = (Math.random() - 0.5) * state.climaxShake;
    const shakeY = (Math.random() - 0.5) * state.climaxShake;

    if (state.climaxPhase === "corridor") {
      // Fluorescent ceiling lamp flicker
      const lampFlicker = Math.sin(t * 27) * Math.sin(t * 7.3) > -0.62 ? 1 : 0.06;

      cCtx.save();
      cCtx.translate(w / 2 + shakeX, h / 2 + shakeY);
      const breatheSway = Math.sin(t * 1.8) * 0.014;
      cCtx.rotate(breatheSway);
      const z = state.climaxZoom + Math.sin(t * 2.1) * 0.015;
      cCtx.scale(z, z);

      if (imgCorridor.complete && imgCorridor.naturalWidth > 0) {
        cCtx.globalAlpha = lampFlicker;
        drawCoverImage(cCtx, imgCorridor, -w / 2, -h / 2, w, h);
      } else {
        // Fallback procedural corridor if image still decoding
        cCtx.fillStyle = "#0d120f";
        cCtx.fillRect(-w / 2, -h / 2, w, h);
      }
      cCtx.restore();

      // Flashlight / fearful gaze cone following mouse cursor
      const spotGrad = cCtx.createRadialGradient(
        state.mouseX,
        state.mouseY,
        35,
        state.mouseX,
        state.mouseY,
        Math.max(w, h) * 0.52
      );
      spotGrad.addColorStop(0, "rgba(210, 255, 225, 0.05)");
      spotGrad.addColorStop(0.5, "rgba(5, 8, 6, 0.58)");
      spotGrad.addColorStop(1, "rgba(0, 0, 0, 0.95)");
      cCtx.fillStyle = spotGrad;
      cCtx.fillRect(0, 0, w, h);

      // Subliminal scratched horror text during flicker
      if (state.climaxFlashText) {
        cCtx.fillStyle = "rgba(255, 18, 45, 0.9)";
        cCtx.font = `bold ${Math.floor(w * 0.055)}px serif`;
        cCtx.textAlign = "center";
        cCtx.fillText(state.climaxFlashText, w / 2 + shakeX * 2, h * 0.52);
      }

      drawVhsTracking(cCtx, w, h, t, 0.9);
    } else if (state.climaxPhase === "shatter") {
      // TERRIFYING ENTITY SLAMMED AGAINST INSIDE OF CRACKED MONITOR GLASS
      cCtx.save();
      const violentShakeX = (Math.random() - 0.5) * (18 + state.climaxShake);
      const violentShakeY = (Math.random() - 0.5) * (18 + state.climaxShake);
      cCtx.translate(w / 2 + violentShakeX, h / 2 + violentShakeY);
      const pulseScale = 1.28 + Math.sin(t * 28) * 0.04;
      cCtx.scale(pulseScale, pulseScale);

      if (imgEntity.complete && imgEntity.naturalWidth > 0) {
        drawCoverImage(cCtx, imgEntity, -w / 2, -h / 2, w, h);
        // Chromatic RGB split ghost overlay
        cCtx.globalCompositeOperation = "screen";
        cCtx.globalAlpha = 0.42;
        drawCoverImage(cCtx, imgEntity, -w / 2 + 14, -h / 2 - 4, w, h);
      } else {
        cCtx.fillStyle = "#260006";
        cCtx.fillRect(-w / 2, -h / 2, w, h);
      }
      cCtx.restore();

      // Crimson horror strobe + shattered glass spiderweb cracks
      cCtx.fillStyle = `rgba(170, 0, 22, ${0.16 + Math.random() * 0.18})`;
      cCtx.fillRect(0, 0, w, h);

      cCtx.save();
      cCtx.strokeStyle = "rgba(235, 245, 255, 0.82)";
      cCtx.shadowColor = "#ff002b";
      cCtx.shadowBlur = 10;
      cCtx.lineWidth = 2.2;
      state.glassCracks.forEach((poly) => {
        cCtx.beginPath();
        poly.forEach((pt, idx) => {
          if (idx === 0) cCtx.moveTo(pt.x, pt.y);
          else cCtx.lineTo(pt.x, pt.y);
        });
        cCtx.stroke();
      });
      cCtx.restore();
    }

    if (state.climaxPhase !== "ended") {
      requestAnimationFrame(renderClimaxLoop);
    }
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const winRatio = w / h;
    let drawW = w;
    let drawH = h;
    let offX = x;
    let offY = y;

    if (winRatio > imgRatio) {
      drawH = w / imgRatio;
      offY = y - (drawH - h) / 2;
    } else {
      drawW = h * imgRatio;
      offX = x - (drawW - w) / 2;
    }
    ctx.drawImage(img, offX, offY, drawW, drawH);
  }

  // ==========================================
  // Reset / Rewind Tape back to Pure Normalcy
  // ==========================================
  function resetSiteToNormal() {
    clearInterval(autoStalkInterval);
    state.corruption = 0;
    state.interactions = 0;
    state.stage = 0;
    state.climaxPhase = "inactive";
    state.climaxStep = 0;
    state.playing = true;
    state.liked = false;
    state.followed = false;
    state.currentVideo = VIDEOS[0];
    window.__videoPlaying = true;

    dom.horrorClimax.classList.remove("active");
    dom.climaxEndScreen.classList.remove("visible");
    dom.climaxPrompt.style.opacity = "1";
    dom.brandLogo.textContent = "▶";
    dom.qualityBtn.textContent = "1080P 高帧率";
    dom.autoplayLabel.textContent = "接下来播放 · 自动连播";
    dom.btnLike.classList.remove("liked");
    dom.followBtn.textContent = "+ 关注";

    window.horrorAudio.reset();
    applyVisualCorruption(true);
    requestAnimationFrame(renderMainVideoCanvas);
    showToast("磁带已倒回起点。一切看起来又恢复正常了……", false);
  }

  // ==========================================
  // Event Listeners (Every Interaction Feeds It)
  // ==========================================
  window.addEventListener("mousemove", (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;

    // Stage 3 real-time eyeball tracking across all avatars!
    if (state.stage === 3) {
      document.querySelectorAll(".eye-socket").forEach((socket) => {
        const rect = socket.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
        const dist = Math.min(7, Math.hypot(e.clientX - cx, e.clientY - cy) * 0.04);
        const pupil = socket.querySelector(".eye-pupil");
        if (pupil) {
          pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
        }
      });
    }
  });

  dom.climaxCanvas.addEventListener("click", () => {
    if (state.climaxPhase === "corridor") {
      advanceCorridorStep();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.stage === 4) {
      resetSiteToNormal();
    }
  });

  dom.rewindBtn.addEventListener("click", resetSiteToNormal);

  dom.audioToggle.addEventListener("click", () => {
    const on = window.horrorAudio.toggle();
    dom.audioIcon.textContent = on ? "🔊" : "🔇";
    dom.audioLabel.textContent = on
      ? state.stage >= 2
        ? "求救声开启"
        : "音效开启"
      : "已静音";
  });

  dom.playBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.stage >= 2) {
      state.playing = true;
      window.__videoPlaying = true;
      dom.playBtn.textContent = "● 无法暂停";
      showToast("操作被拒绝：不是你在播放视频，是视频在录制你。", true);
      registerInteraction(7, "试图暂停画面");
      return;
    }
    state.playing = !state.playing;
    window.__videoPlaying = state.playing;
    dom.playBtn.textContent = state.playing ? "⏸ 暂停" : "▶ 播放";
    registerInteraction(6, state.playing ? "继续播放" : "暂停了视频");
  });

  dom.videoStage.addEventListener("click", () => {
    dom.playBtn.click();
  });

  dom.timelineTrack.addEventListener("click", (e) => {
    e.stopPropagation();
    const rect = dom.timelineTrack.getBoundingClientRect();
    state.progress = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    dom.timelineFill.style.width = `${(state.progress * 100).toFixed(1)}%`;
    updateTimecode();
    registerInteraction(7, "拖动了视频进度条");
  });

  dom.danmakuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.stage >= 3) {
      state.danmakuEnabled = true;
      dom.danmakuBtn.textContent = "弹幕: 失控";
      showToast("无法屏蔽弹幕：它们在提醒你快跑", true);
    } else {
      state.danmakuEnabled = !state.danmakuEnabled;
      dom.danmakuBtn.textContent = state.danmakuEnabled ? "弹幕: 开" : "弹幕: 关";
    }
    registerInteraction(6, "切换了弹幕开关");
  });

  dom.qualityBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const msg =
      state.stage === 0
        ? "已切换至 4K 超清画质"
        : state.stage === 1
        ? "画质锁定：夜视红外模式"
        : "信号源已切换至：你身后的阴影";
    showToast(msg, state.stage >= 2);
    registerInteraction(7, "调整了清晰度");
  });

  dom.speedBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dom.speedBtn.textContent = state.stage >= 2 ? "0.0x" : dom.speedBtn.textContent === "1.0x" ? "1.5x" : "1.0x";
    registerInteraction(6, "修改了倍速");
  });

  dom.fullscreenBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    registerInteraction(8, "点击了全屏按钮");
    if (state.stage < 4 && dom.videoStage.requestFullscreen) {
      dom.videoStage.requestFullscreen().catch(() => {});
    }
  });

  dom.btnLike.addEventListener("click", () => {
    state.liked = !state.liked;
    dom.btnLike.classList.toggle("liked", state.liked);
    if (state.stage >= 2) {
      showToast("它记住了你指尖按下的力度。", true);
    }
    registerInteraction(7, "点击了点赞");
  });

  dom.btnCoin.addEventListener("click", () => {
    showToast(state.stage >= 2 ? "投币成功：买命钱不够。" : "感谢投币支持UP主！", state.stage >= 2);
    registerInteraction(7, "投出了一枚硬币");
  });

  dom.btnFav.addEventListener("click", () => {
    showToast(state.stage >= 2 ? "你已被加入它的收藏夹。" : "已加入默认收藏夹～", state.stage >= 2);
    registerInteraction(7, "点击了收藏");
  });

  dom.btnShare.addEventListener("click", () => {
    showToast(
      state.stage >= 2 ? "诅咒链接已复制——找替身是没有用的。" : "视频链接已复制到剪贴板！",
      state.stage >= 2
    );
    registerInteraction(7, "试图把视频分享给别人");
  });

  dom.followBtn.addEventListener("click", () => {
    state.followed = !state.followed;
    dom.followBtn.textContent =
      state.stage >= 2 ? "已被反追踪" : state.followed ? "已关注" : "+ 关注";
    registerInteraction(7, "点击了关注UP主");
  });

  dom.brandBtn.addEventListener("click", () => {
    if (state.stage >= 2) {
      showToast("回不去首页了。这里只有这一条走廊。", true);
    }
    registerInteraction(6, "试图返回首页");
  });

  dom.uploadBtn.addEventListener("click", () => {
    showToast(
      state.stage >= 2 ? "正在上传你的实时画面（进度 99%）..." : "创作者中心加载中...",
      state.stage >= 2
    );
    registerInteraction(8, "点击了投稿按钮");
  });

  dom.userAvatar.addEventListener("click", () => {
    showToast(
      state.stage >= 2 ? "当前登录身份：第 50 号失踪者" : "欢迎回来，流光视频会员！",
      state.stage >= 2
    );
    registerInteraction(7, "查看了个人头像");
  });

  dom.autoplayToggle.addEventListener("click", () => {
    if (state.stage >= 2) {
      dom.autoplayToggle.classList.remove("off");
      showToast("自动连播已被焊死，无法关闭。", true);
    } else {
      state.autoplay = !state.autoplay;
      dom.autoplayToggle.classList.toggle("off", !state.autoplay);
    }
    registerInteraction(6, "拨动了自动连播开关");
  });

  dom.catStrip.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;
    document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.activeCat = btn.dataset.cat || "all";

    if (state.stage >= 2) {
      const horrorTabs = ["走廊监控", "门外脚步", "午夜凶铃", "屏幕内侧", "失踪名单", "切勿回头", "最后一帧"];
      document.querySelectorAll(".cat-pill").forEach((b, idx) => {
        b.textContent = horrorTabs[idx % horrorTabs.length];
      });
    }

    registerInteraction(7, `切换了分区「${btn.textContent}」`);
    renderRecommendations();
  });

  dom.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = dom.searchInput.value.trim();
    if (!q) {
      registerInteraction(5, "点击了搜索栏");
      return;
    }
    if (state.stage === 0) {
      showToast(`正在搜索「${q}」相关的温暖视频...`, false);
    } else {
      dom.searchInput.value = "为什么不看看你背后？";
      showToast(`未找到「${q}」，但它在你房间里找到了你。`, true);
    }
    registerInteraction(9, `搜索了「${q}」`);
  });

  dom.commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = dom.commentInput.value.trim();
    if (!val) return;
    dom.commentInput.value = "";

    const timeNow = new Date().toTimeString().slice(0, 5);
    if (state.stage <= 1) {
      appendCommentDOM("我", "我", "刚刚", val, false, true);
    } else {
      appendCommentDOM("我 (信号微弱)", "危", timeNow, val, false, true);
    }

    registerInteraction(9, `发送了评论「${val.slice(0, 12)}」`);

    // Eerie instant reply from the entity if stage >= 1!
    if (state.stage >= 1 && state.stage < 4) {
      setTimeout(() => {
        const replyText =
          state.stage === 1
            ? `回复 @我 ：你刚刚打「${val.slice(0, 8)}」的时候，背后窗帘动了一下哦。`
            : `回复 @我 ：现在是 ${timeNow}。我就在你屏幕玻璃里面看着你敲完这几个字的。`;
        appendCommentDOM("门缝里的视线", "眼", "刚刚", replyText, true, true);
        window.horrorAudio.playEerieWhisper();
      }, 650);
    }
  });

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==========================================
  // Initial Boot
  // ==========================================
  renderVideoMetadata();
  renderComments();
  renderRecommendations();
  requestAnimationFrame(renderMainVideoCanvas);
})();
