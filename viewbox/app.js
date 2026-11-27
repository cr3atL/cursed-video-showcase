// Core state (uses HorrorAudioEngine, VIDEOS, getVideoMeta, renderVideoFrame, HorrorClimax loaded via scripts)
const state = {
  dread: 0, // 0..100
  stage: 0, // 0: normal, 1: subtle unease, 2: uncanny, 3: breakdown, 4: climax
  interactions: 0,
  activeCategory: 'all',
  currentVideoId: null,
  isPlaying: true,
  playbackTime: 0,
  likedVideos: new Set(),
  subscribedChannels: new Set(),
  userComments: {}, // videoId -> array of custom/haunted comments
  lastMilestoneToast: 0,
  climaxStarted: false,
};

// DOM references
const htmlEl = document.documentElement;
const homeView = document.getElementById('homeView');
const watchView = document.getElementById('watchView');
const videoGrid = document.getElementById('videoGrid');
const upNextList = document.getElementById('upNextList');
const categoryBar = document.getElementById('categoryBar');
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const brandLogo = document.getElementById('brandLogo');
const brandText = document.getElementById('brandText');
const brandSub = document.getElementById('brandSub');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const uploadBtn = document.getElementById('uploadBtn');
const uploadLabel = document.getElementById('uploadLabel');
const notifBtn = document.getElementById('notifBtn');
const notifDot = document.getElementById('notifDot');
const userAvatar = document.getElementById('userAvatar');
const sidebarFooter = document.getElementById('sidebarFooter');

// Watch page DOM
const videoCanvas = document.getElementById('videoCanvas');
const videoCtx = videoCanvas.getContext('2d');
const playerRec = document.getElementById('playerRec');
const recTime = document.getElementById('recTime');
const playerSubliminal = document.getElementById('playerSubliminal');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const volumeSlider = document.getElementById('volumeSlider');
const timeDisplay = document.getElementById('timeDisplay');
const qualityBadge = document.getElementById('qualityBadge');
const backHomeBtn = document.getElementById('backHomeBtn');

const watchTitle = document.getElementById('watchTitle');
const channelAvatar = document.getElementById('channelAvatar');
const channelName = document.getElementById('channelName');
const channelSubs = document.getElementById('channelSubs');
const subscribeBtn = document.getElementById('subscribeBtn');
const likeBtn = document.getElementById('likeBtn');
const likeIco = document.getElementById('likeIco');
const likeCount = document.getElementById('likeCount');
const dislikeBtn = document.getElementById('dislikeBtn');
const shareBtn = document.getElementById('shareBtn');
const descStats = document.getElementById('descStats');
const descText = document.getElementById('descText');
const commentsTitle = document.getElementById('commentsTitle');
const commentsCount = document.getElementById('commentsCount');
const commentForm = document.getElementById('commentForm');
const commentInput = document.getElementById('commentInput');
const commentsList = document.getElementById('commentsList');
const upNextHeader = document.getElementById('upNextHeader');

const subliminalFlash = document.getElementById('subliminalFlash');
const toastContainer = document.getElementById('toastContainer');
const resetExperienceBtn = document.getElementById('resetExperienceBtn');

// Audio & Climax engines
const audio = new HorrorAudioEngine();
const climax = new HorrorClimax(
  document.getElementById('climaxOverlay'),
  document.getElementById('climaxCanvas'),
  document.getElementById('climaxHud'),
  document.getElementById('climaxTimer'),
  document.getElementById('climaxHint'),
  document.getElementById('aftermathScreen'),
  audio,
  resetExperience
);

// Creepy comments injected as dread rises
const HAUNTED_COMMENTS = [
  { minDread: 22, author: '未命名用户', color: '#475569', time: '刚刚', text: '你也这么晚还没睡吗？', creepy: false },
  { minDread: 34, author: '03:14', color: '#7f1d1d', time: '12秒前', text: '你刚才是不是把鼠标移过去了？我看见了。', creepy: true },
  { minDread: 48, author: '你身后的门', color: '#991b1b', time: '3秒前', text: '别转头。继续看屏幕。', creepy: true },
  { minDread: 62, author: 'CAM_01', color: '#b91c1c', time: '就在现在', text: '你的房间灯光太暗了，我差点没认出你。', creepy: true },
  { minDread: 76, author: '它', color: '#dc2626', time: '0秒前', text: '不要关掉这个网页。关不掉的。', creepy: true },
];

const SUBLIMINAL_WORDS = ['别回头', '看着我', '就在身后', '门没锁', '跑不掉', '它在看你'];

function getStageFromDread(dread) {
  if (dread >= 95) return 4;
  if (dread >= 68) return 3;
  if (dread >= 38) return 2;
  if (dread >= 16) return 1;
  return 0;
}

function addDread(amount, reason = '') {
  if (state.climaxStarted) return;
  audio.unlock();
  state.interactions++;
  state.dread = Math.min(100, state.dread + amount);
  const newStage = getStageFromDread(state.dread);
  const stageChanged = newStage !== state.stage;
  state.stage = newStage;

  htmlEl.setAttribute('data-stage', String(state.stage));
  audio.updateDread(state.dread);

  // Subtle disorienting page tilt at stage 3
  if (state.stage >= 3) {
    htmlEl.style.setProperty('--page-tilt', `${((state.dread - 68) / 32) * 1.15}deg`);
  } else {
    htmlEl.style.setProperty('--page-tilt', '0deg');
  }

  applyStageMutations(stageChanged);
  checkHorrorMilestones(reason);

  if (state.dread >= 95 && !state.climaxStarted) {
    triggerClimax();
  }
}

function applyStageMutations(stageChanged) {
  // Update sidebar labels
  document.querySelectorAll('.nav-label').forEach((el) => {
    const key = state.stage === 0 ? 'normal' : state.stage === 1 ? 's1' : state.stage === 2 ? 's2' : 's3';
    el.textContent = el.dataset[key] || el.dataset.normal;
  });

  // Update brand, tab title, placeholders
  if (state.stage === 0) {
    document.title = '视界 ViewBox - 发现好视频';
    brandText.textContent = '视界';
    brandSub.textContent = 'ViewBox';
    uploadLabel.textContent = '投稿';
    searchInput.placeholder = '搜索你感兴趣的内容...';
    sidebarFooter.textContent = '© 2026 视界 ViewBox';
  } else if (state.stage === 1) {
    document.title = '视界 ViewBox - 2人正在观看';
    brandText.textContent = '视界';
    brandSub.textContent = 'ViewBox';
    notifDot.classList.add('active');
    searchInput.placeholder = '搜索... 你听见声音了吗？';
  } else if (state.stage === 2) {
    document.title = '视界 · 它在看着你';
    brandText.textContent = '视界';
    brandSub.textContent = 'WATCHING';
    uploadLabel.textContent = '录制中';
    searchInput.placeholder = '别搜索了，它就在房间里';
    sidebarFooter.textContent = '信号来源：本地摄像头';
    upNextHeader.textContent = '你逃不掉的';
    commentsTitle.textContent = '他们在看着你';
  } else if (state.stage >= 3) {
    document.title = '别回头 // 就在你身后';
    brandText.textContent = '死界';
    brandSub.textContent = '● REC';
    uploadLabel.textContent = '已锁定';
    userAvatar.textContent = '它';
    searchInput.placeholder = '救命 / 怎么关掉 / 它在门外';
    sidebarFooter.textContent = '00:00:00 // 门没锁';
    upNextHeader.textContent = '别点其它视频了';
    commentsTitle.textContent = '求救信号';
  }

  // Re-render cards / watch metadata when crossing stage thresholds
  if (stageChanged) {
    renderHomeGrid();
    if (state.currentVideoId) {
      refreshWatchMeta();
      renderUpNext();
    }
    if (state.stage === 2) {
      audio.playGlitchBurst(0.18, 0.22);
      triggerSubliminalFlash('别回头', 95);
    } else if (state.stage === 3) {
      audio.playGlitchBurst(0.28, 0.34);
      document.body.classList.add('glitch-shake');
      setTimeout(() => document.body.classList.remove('glitch-shake'), 300);
      triggerSubliminalFlash('它找到你了', 140);
    }
  }
}

function checkHorrorMilestones(reason) {
  if (state.dread >= 26 && state.lastMilestoneToast < 1) {
    state.lastMilestoneToast = 1;
    showToast('提示：检测到当前环境较暗，已为你自动开启夜间护眼模式。', false);
  } else if (state.dread >= 44 && state.lastMilestoneToast < 2) {
    state.lastMilestoneToast = 2;
    audio.playKnock(-0.8);
    showToast('系统提示：前置摄像头信号已自动接入。', true);
  } else if (state.dread >= 64 && state.lastMilestoneToast < 3) {
    state.lastMilestoneToast = 3;
    audio.playWhisperSweep();
    showToast('警告：麦克风检测到房间内存在第二个呼吸声。', true);
  } else if (state.dread >= 82 && state.lastMilestoneToast < 4) {
    state.lastMilestoneToast = 4;
    audio.playKnock(0.85);
    showToast('CAM_02：走廊尽头的身影正在靠近你的屏幕。', true);
  }
}

function showToast(message, isHorror = false) {
  const el = document.createElement('div');
  el.className = `toast${isHorror ? ' horror' : ''}`;
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s';
    setTimeout(() => el.remove(), 550);
  }, 4600);
}

function triggerSubliminalFlash(text = null, durationMs = 110) {
  subliminalFlash.textContent = text || SUBLIMINAL_WORDS[Math.floor(Math.random() * SUBLIMINAL_WORDS.length)];
  subliminalFlash.classList.remove('hidden');
  setTimeout(() => {
    subliminalFlash.classList.add('hidden');
  }, durationMs);
}

function triggerClimax() {
  state.climaxStarted = true;
  state.isPlaying = false;
  audio.stopVideoAudio();
  climax.start();
}

function resetExperience() {
  climax.stop();
  audio.silenceAll();
  state.dread = 0;
  state.stage = 0;
  state.interactions = 0;
  state.lastMilestoneToast = 0;
  state.climaxStarted = false;
  state.likedVideos.clear();
  state.subscribedChannels.clear();
  state.userComments = {};
  state.currentVideoId = null;
  state.activeCategory = 'all';

  htmlEl.setAttribute('data-stage', '0');
  htmlEl.style.setProperty('--page-tilt', '0deg');
  notifDot.classList.remove('active');
  userAvatar.textContent = '我';
  toastContainer.innerHTML = '';

  applyStageMutations(true);
  showHomeView();
}

// Render home video grid
function renderHomeGrid(searchQuery = '') {
  videoGrid.innerHTML = '';
  const q = searchQuery.trim().toLowerCase();

  const list = VIDEOS.filter((v) => {
    if (state.activeCategory !== 'all' && v.category !== state.activeCategory) return false;
    if (!q) return true;
    const meta = getVideoMeta(v, state.stage);
    return meta.title.toLowerCase().includes(q) || meta.channel.toLowerCase().includes(q);
  });

  const displayList = list.length ? list : VIDEOS;

  displayList.forEach((video, idx) => {
    const meta = getVideoMeta(video, state.stage);
    const card = document.createElement('article');
    card.className = 'video-card';
    card.innerHTML = `
      <div class="thumb-wrap">
        <canvas class="thumb-canvas" width="320" height="180"></canvas>
        <span class="thumb-duration">${state.stage >= 3 ? '00:00' : video.durationLabel}</span>
      </div>
      <div class="card-meta">
        <div class="card-avatar" style="background:${state.stage >= 2 ? '#3f0d12' : video.avatarColor}">${video.avatarText}</div>
        <div class="card-info">
          <div class="card-title"></div>
          <div class="card-sub"></div>
        </div>
      </div>
    `;
    card.querySelector('.card-title').textContent = meta.title;
    card.querySelector('.card-sub').textContent = `${meta.channel} · ${meta.views} · ${meta.date}`;

    const thumbCanvas = card.querySelector('.thumb-canvas');
    const tctx = thumbCanvas.getContext('2d');
    renderVideoFrame(tctx, 320, 180, idx * 2.4 + 1.5, video.id, state.dread, true);

    card.addEventListener('click', () => {
      openVideo(video.id);
    });

    videoGrid.appendChild(card);
  });
}

function showHomeView() {
  state.currentVideoId = null;
  audio.stopVideoAudio();
  watchView.classList.add('hidden');
  homeView.classList.remove('hidden');
  renderHomeGrid();
}

function openVideo(videoId) {
  state.currentVideoId = videoId;
  state.playbackTime = 0;
  state.isPlaying = true;
  playPauseBtn.textContent = '❚❚';

  homeView.classList.add('hidden');
  watchView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // First click starts gentle (dread 0 -> 8), subsequent clicks accelerate smoothly
  const dreadBump = state.interactions === 0 ? 8 : 13;
  addDread(dreadBump, 'open_video');

  refreshWatchMeta();
  renderUpNext();
  audio.startVideoAudio(videoId);
}

function refreshWatchMeta() {
  const video = VIDEOS.find((v) => v.id === state.currentVideoId);
  if (!video) return;
  const meta = getVideoMeta(video, state.stage);

  watchTitle.textContent = meta.title;
  channelAvatar.textContent = video.avatarText;
  channelAvatar.style.background = state.stage >= 2 ? '#450a0a' : video.avatarColor;
  channelName.textContent = meta.channel;
  channelSubs.textContent = state.stage >= 2 ? '正在注视你' : meta.subs;

  const isSub = state.subscribedChannels.has(video.id);
  subscribeBtn.classList.toggle('subscribed', isSub);
  subscribeBtn.textContent = isSub
    ? state.stage >= 2
      ? '已绑定 · 无法取消'
      : '已关注'
    : state.stage >= 3
      ? '服从'
      : '关注';

  const isLiked = state.likedVideos.has(video.id);
  likeBtn.classList.toggle('active', isLiked);
  likeIco.textContent = state.stage >= 2 ? '👁' : '👍';
  likeCount.textContent = meta.likes;

  descStats.textContent = `${meta.views} · ${meta.date}`;
  descText.textContent = meta.desc;

  qualityBadge.textContent = state.stage >= 3 ? 'CCTV' : state.stage === 2 ? 'VHS' : '1080P';
  playerRec.classList.toggle('hidden', state.stage < 2);

  renderComments(video);
}

function renderComments(video) {
  commentsList.innerHTML = '';
  const allComments = [];

  // Inject haunted comments at top when dread is high enough
  HAUNTED_COMMENTS.forEach((hc) => {
    if (state.dread >= hc.minDread) {
      allComments.unshift(hc);
    }
  });

  // User's own comments
  const custom = state.userComments[video.id] || [];
  custom.forEach((c) => allComments.unshift(c));

  // Normal comments (progressively drowned out or mutated at Stage 3)
  video.normal.comments.forEach((c) => {
    if (state.stage >= 3) {
      allComments.push({
        author: c.author,
        color: '#450a0a',
        time: '已删除',
        text: '不要看视频了，快离开这里。',
        creepy: true,
      });
    } else {
      allComments.push({ ...c, creepy: false });
    }
  });

  commentsCount.textContent = state.stage >= 3 ? '666' : String(allComments.length * 14);

  allComments.forEach((c) => {
    const item = document.createElement('div');
    item.className = `comment-item${c.creepy ? ' creepy' : ''}`;
    item.innerHTML = `
      <div class="comment-avatar" style="background:${c.color}">${c.author.slice(0, 1)}</div>
      <div class="comment-body">
        <div class="comment-head">
          <span class="comment-author"></span>
          <span class="comment-time"></span>
        </div>
        <div class="comment-text"></div>
      </div>
    `;
    item.querySelector('.comment-author').textContent = c.author;
    item.querySelector('.comment-time').textContent = c.time;
    item.querySelector('.comment-text').textContent = c.text;
    commentsList.appendChild(item);
  });
}

function renderUpNext() {
  upNextList.innerHTML = '';
  VIDEOS.filter((v) => v.id !== state.currentVideoId).forEach((video, idx) => {
    const meta = getVideoMeta(video, state.stage);
    const card = document.createElement('div');
    card.className = 'upnext-card';
    card.innerHTML = `
      <div class="upnext-thumb">
        <canvas width="200" height="112" style="width:100%;height:100%;display:block;"></canvas>
        <span class="thumb-duration">${state.stage >= 3 ? 'LIVE' : video.durationLabel}</span>
      </div>
      <div class="upnext-info">
        <div class="upnext-title"></div>
        <div class="upnext-sub"></div>
      </div>
    `;
    card.querySelector('.upnext-title').textContent = meta.title;
    card.querySelector('.upnext-sub').textContent = `${meta.channel} · ${meta.views}`;

    const c = card.querySelector('canvas');
    renderVideoFrame(c.getContext('2d'), 200, 112, idx * 3.1 + 1, video.id, state.dread, true);

    card.addEventListener('click', () => openVideo(video.id));
    upNextList.appendChild(card);
  });
}

// Main real-time video canvas loop
let lastFrameTime = performance.now();
function renderLoop(now) {
  const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  if (state.currentVideoId && !state.climaxStarted) {
    const video = VIDEOS.find((v) => v.id === state.currentVideoId);
    if (video) {
      if (state.isPlaying) {
        state.playbackTime += dt;
        if (state.playbackTime >= video.durationSec) state.playbackTime = 0;

        // Gentle passive dread accumulation while watching after initial interaction
        if (state.interactions >= 2 && state.dread < 95) {
          const prevStage = state.stage;
          state.dread = Math.min(100, state.dread + dt * 1.15);
          const nextStage = getStageFromDread(state.dread);
          audio.updateDread(state.dread);
          if (nextStage !== prevStage) {
            state.stage = nextStage;
            htmlEl.setAttribute('data-stage', String(state.stage));
            applyStageMutations(true);
            checkHorrorMilestones('watch_time');
          }
          if (state.dread >= 95 && !state.climaxStarted) {
            triggerClimax();
          }
        }
      }

      renderVideoFrame(
        videoCtx,
        videoCanvas.width,
        videoCanvas.height,
        state.playbackTime,
        video.id,
        state.dread,
        false
      );

      // Update progress bar & time display
      const pct = (state.playbackTime / video.durationSec) * 100;
      progressFill.style.width = `${pct}%`;
      timeDisplay.textContent = `${formatTime(state.playbackTime)} / ${video.durationLabel}`;
      if (state.stage >= 2) {
        recTime.textContent = `03:14:${String(Math.floor(state.playbackTime) % 60).padStart(2, '0')}`;
      }

      // Rare single-frame subliminal flicker inside player at Stage 1+
      if (state.stage >= 1 && state.isPlaying && Math.random() < 0.0028 * state.stage) {
        playerSubliminal.textContent = SUBLIMINAL_WORDS[Math.floor(Math.random() * SUBLIMINAL_WORDS.length)];
        playerSubliminal.classList.remove('hidden');
        setTimeout(() => playerSubliminal.classList.add('hidden'), 65);
      }
    }
  }

  requestAnimationFrame(renderLoop);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// --- Event Listeners ---

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  addDread(4);
});

brandLogo.addEventListener('click', (e) => {
  e.preventDefault();
  addDread(6);
  showHomeView();
});

backHomeBtn.addEventListener('click', () => {
  if (state.stage >= 3 && state.dread < 95) {
    // At Stage 3, trying to escape triggers resistance & pushes closer to climax!
    audio.playGlitchBurst(0.22, 0.3);
    showToast('无法退出当前信号源。', true);
    addDread(12);
    return;
  }
  addDread(6);
  showHomeView();
});

// Category chips
categoryBar.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
  chip.classList.add('active');
  state.activeCategory = chip.dataset.cat;
  addDread(6);
  renderHomeGrid();
});

// Sidebar navigation items
document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    addDread(8);
    if (state.stage >= 2) {
      showToast('你的观看记录已被永久保存。', true);
    }
    showHomeView();
  });
});

// Haunted search bar
searchInput.addEventListener('focus', () => {
  if (state.stage >= 2 && !searchInput.value) {
    const creepyQueries = ['为什么房间里这么冷', '怎么关掉这个网站', '谁在我身后'];
    const target = creepyQueries[Math.floor(Math.random() * creepyQueries.length)];
    let i = 0;
    const typer = setInterval(() => {
      if (i >= target.length) {
        clearInterval(typer);
        return;
      }
      searchInput.value += target[i++];
    }, 85);
  }
});

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addDread(10, 'search');
  if (state.stage >= 2) {
    searchInput.value = '别找了，就在你后面';
    audio.playGlitchBurst(0.15, 0.25);
  }
  showHomeView();
  renderHomeGrid(state.stage >= 2 ? '' : searchInput.value);
});

uploadBtn.addEventListener('click', () => {
  addDread(10);
  if (state.stage >= 2) {
    showToast('无需手动投稿：你的摄像头画面正在自动上传中...', true);
    audio.playKnock(-0.6);
  } else {
    showToast('当前为访客模式，暂不支持上传视频。', false);
  }
});

notifBtn.addEventListener('click', () => {
  addDread(9);
  notifDot.classList.remove('active');
  if (state.stage >= 2) {
    showToast('新消息（来自 03:14）：你为什么还不把窗帘拉上？', true);
  } else {
    showToast('暂无新通知。', false);
  }
});

// Player controls (resistive at high dread!)
playPauseBtn.addEventListener('click', () => {
  addDread(7);
  if (state.isPlaying && state.stage >= 2) {
    // Pause briefly, then force unpause itself!
    state.isPlaying = false;
    playPauseBtn.textContent = '▶';
    audio.stopVideoAudio();
    setTimeout(() => {
      if (!state.currentVideoId || state.climaxStarted) return;
      state.isPlaying = true;
      playPauseBtn.textContent = '❚❚';
      audio.startVideoAudio(state.currentVideoId);
      audio.playWhisperSweep();
      showToast('不要暂停。继续看。', true);
    }, 950);
    return;
  }

  state.isPlaying = !state.isPlaying;
  playPauseBtn.textContent = state.isPlaying ? '❚❚' : '▶';
  if (state.isPlaying) audio.startVideoAudio(state.currentVideoId);
  else audio.stopVideoAudio();
});

muteBtn.addEventListener('click', () => {
  addDread(8);
  if (state.stage >= 3 && !audio.muted) {
    // Refuses to mute at stage 3!
    audio.setMuted(false);
    volumeSlider.value = '1';
    audio.setVolume(1);
    audio.playGlitchBurst(0.16, 0.3);
    showToast('声音无法关闭。听清楚。', true);
    return;
  }
  audio.setMuted(!audio.muted);
  muteBtn.textContent = audio.muted ? '🔇' : '🔊';
});

volumeSlider.addEventListener('input', () => {
  audio.unlock();
  const val = parseFloat(volumeSlider.value);
  audio.setMuted(val === 0);
  audio.setVolume(val);
  muteBtn.textContent = val === 0 ? '🔇' : '🔊';
});

progressWrap.addEventListener('click', (e) => {
  const video = VIDEOS.find((v) => v.id === state.currentVideoId);
  if (!video) return;
  const rect = progressWrap.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.playbackTime = ratio * video.durationSec;
  addDread(7);
  if (state.stage >= 2) {
    audio.playGlitchBurst(0.12, 0.2);
  }
});

// Like / Dislike / Subscribe / Share
likeBtn.addEventListener('click', () => {
  if (!state.currentVideoId) return;
  if (state.likedVideos.has(state.currentVideoId)) {
    if (state.stage < 2) state.likedVideos.delete(state.currentVideoId);
  } else {
    state.likedVideos.add(state.currentVideoId);
  }
  addDread(10);
  if (state.stage >= 2) {
    showToast('你已被标记。', true);
  }
  refreshWatchMeta();
});

dislikeBtn.addEventListener('click', () => {
  addDread(11);
  if (state.stage >= 2) {
    audio.playGlitchBurst(0.16, 0.28);
    showToast('它不喜欢你的选择。', true);
  }
});

subscribeBtn.addEventListener('click', () => {
  if (!state.currentVideoId) return;
  state.subscribedChannels.add(state.currentVideoId);
  addDread(11);
  if (state.stage >= 2) {
    showToast('已建立永久连接，无法取消关注。', true);
  }
  refreshWatchMeta();
});

shareBtn.addEventListener('click', () => {
  addDread(9);
  showToast(state.stage >= 2 ? '不要告诉别人你在这里。' : '视频链接已复制（模拟）。', state.stage >= 2);
});

// Comment submission (gets haunted replies at Stage 1+)
commentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = commentInput.value.trim();
  if (!text || !state.currentVideoId) return;

  const vid = state.currentVideoId;
  if (!state.userComments[vid]) state.userComments[vid] = [];

  state.userComments[vid].push({
    author: '我',
    color: '#3b82f6',
    time: '刚刚',
    text: state.stage >= 3 ? '救命 救命 救命 就在我身后' : text,
    creepy: state.stage >= 3,
  });

  commentInput.value = '';
  addDread(12, 'comment');
  refreshWatchMeta();

  // Instant eerie reply from "someone watching you"
  if (state.stage >= 1) {
    setTimeout(() => {
      if (state.currentVideoId !== vid || state.climaxStarted) return;
      const replies = [
        `你刚打完“${text.slice(0, 8)}”，手是不是有点冷？`,
        '别在评论区说话了，门外有声音。',
        '我刚才就站在你椅子后面看着你打字。',
      ];
      state.userComments[vid].push({
        author: state.stage >= 2 ? '就在你身后' : '匿名访客',
        color: '#991b1b',
        time: '刚刚',
        text: replies[Math.min(replies.length - 1, state.stage - 1)],
        creepy: true,
      });
      audio.playGlitchBurst(0.1, 0.2);
      refreshWatchMeta();
    }, 1100);
  }
});

resetExperienceBtn.addEventListener('click', resetExperience);

// Initial render & animation loop start
renderHomeGrid();
requestAnimationFrame(renderLoop);
