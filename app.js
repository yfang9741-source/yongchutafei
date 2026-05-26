/* ==========================================================================
   Yongchu Taffy Desktop Pet - Core Logic Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. DOM Element Selectors
  // ==========================================================================
  const body = document.body;
  const taffyPet = document.getElementById('taffy-pet-container');
  const taffySprite = document.getElementById('taffy-sprite');
  const taffySpriteContainer = document.getElementById('taffy-sprite-container');
  const taffyBubble = document.getElementById('taffy-bubble');
  const bubbleText = document.getElementById('bubble-text');
  const sparklesContainer = document.getElementById('sparkles-container');
  
  // Stats & Progress Indicators
  const affectionCountEl = document.getElementById('affection-count');
  const affectionPercentEl = document.getElementById('affection-percent');
  const affectionBar = document.getElementById('affection-bar');
  const affectionRankEl = document.getElementById('affection-rank');
  const satietyValueEl = document.getElementById('satiety-value');
  const satietyBar = document.getElementById('satiety-bar');
  const energyValueEl = document.getElementById('energy-value');
  const energyBar = document.getElementById('energy-bar');
  const clickCountEl = document.getElementById('click-count');
  const clickBadgeStat = document.getElementById('click-badge-stat');
  
  // Care Action Buttons
  const btnFeed = document.getElementById('btn-feed');
  const btnPet = document.getElementById('btn-pet');
  const btnPlay = document.getElementById('btn-play');
  const btnChat = document.getElementById('btn-chat');
  
  // Audio Player Components
  const bgAudio = document.getElementById('bg-audio');
  const btnPlayMusic = document.getElementById('btn-play-music');
  const btnMute = document.getElementById('btn-mute');
  const volumeSlider = document.getElementById('volume-slider');
  const seekerBar = document.getElementById('seeker-bar');
  const seekerProgress = document.getElementById('seeker-progress');
  const seekerHandle = document.getElementById('seeker-handle');
  const timeCurrent = document.getElementById('time-current');
  const timeTotal = document.getElementById('time-total');
  const vinylDisc = document.getElementById('vinyl-disc');
  const vinylCoverImg = document.getElementById('vinyl-cover-img');
  const tonearm = document.getElementById('tonearm');
  const btnLoop = document.getElementById('btn-loop');
  const btnVisuals = document.getElementById('btn-visuals');
  const lyricsWrapper = document.getElementById('lyrics-wrapper');
  
  // Video Showcase & Lightbox elements
  const videoCards = document.querySelectorAll('.video-card');
  const videoLightbox = document.getElementById('video-lightbox');
  const theaterVideo = document.getElementById('theater-video');
  const theaterTitle = document.getElementById('theater-title');
  const theaterDesc = document.getElementById('theater-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const btnTheaterLoop = document.getElementById('btn-theater-loop');
  const btnTheaterReaction = document.getElementById('btn-theater-reaction');
  const theaterChatList = document.getElementById('theater-chat-list');
  
  // Personalized Sliders & Config Toggles
  const sliderSize = document.getElementById('pet-size');
  const sizeIndicator = document.getElementById('size-indicator');
  const sliderOpacity = document.getElementById('pet-opacity');
  const opacityIndicator = document.getElementById('opacity-indicator');
  const toggleDrag = document.getElementById('toggle-drag');
  const toggleBubble = document.getElementById('toggle-bubble');
  const toggleSoundfx = document.getElementById('toggle-soundfx');
  const themeBtns = document.querySelectorAll('.theme-btn');
  const wardrobeItems = document.querySelectorAll('.wardrobe-item');
  const dynamicBg = document.getElementById('dynamic-bg');
  
  // Audio SFX elements
  const sfxFeed = document.getElementById('sfx-feed');
  const sfxPet = document.getElementById('sfx-pet');
  const sfxLevel = document.getElementById('sfx-level');
  const sfxClick = document.getElementById('sfx-click');

  // ==========================================================================
  // 2. Global State Variables
  // ==========================================================================
  let affection = 0;
  let satiety = 80;
  let energy = 90;
  let clicksCount = parseInt(localStorage.getItem('taffy_total_clicks') || '0', 10);
  let baseOutfitImg = '微信图片_20260526153813_1206_24.jpg';
  let expressionRestoreTimer = null;
  let isDragging = false;
  let dragStartX, dragStartY;
  let petStartX, petStartY;
  let bubbleTimeout = null;
  let sfxEnabled = true;
  let dragEnabled = true;
  let bubbleEnabled = true;
  let visualizerActive = true;
  
  // Sync Audio Lyrics Definition
  const lyricsList = [
    { time: 0, text: "关注塔菲喵，关注塔菲谢谢喵~ 💖" },
    { time: 3, text: "永雏塔菲，最可爱的VTuber喵！✨" },
    { time: 6, text: "每天开播，唱歌跳舞陪着你！🎵" },
    { time: 9.5, text: "喜欢小饼干，最喜欢摸摸头喵~ 🍪" },
    { time: 13, text: "主人主人，快来看看塔菲的宅舞秀！💃" },
    { time: 16.5, text: "DJ小小智带你嗨翻全场，喵喵喵！🔥" },
    { time: 20, text: "（可爱猫猫电音伴奏中，摇摆摇摆）🐱" },
    { time: 25, text: "关注塔菲喵，关注塔菲谢谢喵~ 💖" },
    { time: 28.5, text: "不要太迷恋塔菲哦，会坏掉的啦！😳" },
    { time: 32, text: "主人，快给塔菲投喂好吃的饼干吧！😋" },
    { time: 35.5, text: "今天也是最喜欢主人的一天喵！✨" },
    { time: 39, text: "（喵喵喵喵喵喵喵喵喵~）🐾" },
    { time: 44, text: "关注塔菲喵，关注塔菲谢谢喵！🎵" }
  ];

  // Dynamic Dialog Lists
  const idleDialogs = [
    "关注塔菲喵，关注塔菲谢谢喵！🎵",
    "唔……肚子有点饿了喵，想吃小饼干……🍪",
    "主人在干嘛呀？是在看塔菲的切片吗？📺",
    "塔菲是世界第一可爱的主播喵！不对吗？哼！💢",
    "喂！不要一直看着我啊，会害羞的啦……😳",
    "嗒啦啦~ 嗒啦啦~ 今天也是元气满满的一天！🌸",
    "哼哼，主人你是不是又在摸鱼了？抓到了喵！😜"
  ];
  
  const dragDialogs = [
    "哇啊啊！起飞啦喵！🚀",
    "快放开我喵！塔菲要晕倒了……🌀",
    "主人带塔菲去哪里呀？去吃大餐吗？🍖",
    "飞喽！塔菲是会飞的猫咪喵！✨"
  ];

  const petDialogs = [
    "唔姆……好舒服喵……（享受中）🥰",
    "再摸摸头的话，塔菲就要睡着了喵……💤",
    "嘿嘿，主人的手热乎乎的，最喜欢被摸摸了！💖",
    "喵呜~ 亲密度又上升了！主人真好！✨"
  ];

  const feedDialogs = [
    "嗷呜！嚼嚼嚼……超级好吃喵！🍪",
    "小饼干甜甜的，和主人一样甜喵！🍬",
    "还要还要！塔菲的肚子是无底洞喵！😋",
    "吃饱了饱，嗝~ 可以睡个好觉了喵~"
  ];

  const playDialogs = [
    "旋转！跳跃！塔菲在跳舞喵！💃",
    "哈哈哈好玩！再转一圈喵！🌀",
    "活力满满！主人，我们一起来做宅舞练习吧！⚡"
  ];

  const chatDialogs = [
    "主人，今天塔菲开播你一定会来的吧？不准迟到哦！😠",
    "其实……塔菲最喜欢的人就是主人啦，只告诉你一个人喵！🤫",
    "永雏塔菲永远18岁！不许说我是老阿姨，哼！💢",
    "喵喵喵？主人你在说什么奇怪的悄悄话呢？👂"
  ];

  // Ranks Milestone
  const rankMilestones = [
    { score: 0, title: "萌新雏友" },
    { score: 150, title: "活跃粉丝" },
    { score: 400, title: "核心塔批" },
    { score: 700, title: "守护骑士" },
    { score: 1000, title: "真爱守护喵" }
  ];

  // Simulated Bullet Chat (Danmaku) for Theater
  const danmakus = [
    "关注塔菲谢谢喵！",
    "塔菲，我的塔菲！😭",
    "AWSL！这也太可爱了吧！",
    "单曲循环一万遍！",
    "大伙快看，这个主播在发光！✨",
    "前方高能，做好心动准备！",
    "傲娇傲娇！经典傲娇！",
    "女仆装YYDS！",
    "甜度超标了，需要加点糖！🍬",
    "塔菲带我走吧！🚀"
  ];

  // ==========================================================================
  // 3. Dialogue & Bubble Engine
  // ==========================================================================
  function showBubble(text, duration = 4000) {
    if (!bubbleEnabled) return;
    
    // Clear existing timer
    if (bubbleTimeout) clearTimeout(bubbleTimeout);
    
    bubbleText.textContent = text;
    taffyBubble.classList.add('show');
    
    bubbleTimeout = setTimeout(() => {
      taffyBubble.classList.remove('show');
    }, duration);
  }

  function playSFX(audioElement) {
    if (sfxEnabled && audioElement) {
      audioElement.currentTime = 0;
      audioElement.play().catch(e => console.log('SFX play blocked by browser:', e));
    }
  }

  // Spontaneous Idle Speech Loop
  setInterval(() => {
    if (!isDragging && Math.random() > 0.4) {
      // Check states first
      if (satiety < 30) {
        showBubble("肚子咕噜噜叫了喵……快喂喂我，要饿瘪了！😭");
        changeSpriteExpression("傲娇塔菲");
      } else if (energy < 30) {
        showBubble("唔……好困好累呀，活力值太低了，想睡觉喵……💤");
        changeSpriteExpression("害羞塔菲");
      } else {
        const randomText = idleDialogs[Math.floor(Math.random() * idleDialogs.length)];
        showBubble(randomText);
        
        // Randomly bounce sprite during talking
        taffySprite.classList.add('bounce');
        setTimeout(() => taffySprite.classList.remove('bounce'), 500);
      }
    }
  }, 12000);

  // ==========================================================================
  // 4. Care & Affection Core System
  // ==========================================================================
  function updateStatsUI() {
    // 1. Affection UI
    affectionCountEl.textContent = affection;
    const progress = Math.min((affection / 1000) * 100, 100);
    affectionBar.style.width = `${progress}%`;
    
    // Check if full affection to activate "Taffy is the Cutest" states!
    const cutestRibbon = document.getElementById('cutest-ribbon');
    const isFull = affection >= 1000;
    
    if (isFull) {
      affectionPercentEl.textContent = "100% (满级: 塔菲最可爱)";
      affectionBar.classList.add('gold-glow');
      if (cutestRibbon) cutestRibbon.classList.add('active');
      btnChat.innerHTML = '<i class="fa-solid fa-heart"></i> 告白';
      btnChat.classList.add('btn-primary');
      btnChat.classList.remove('btn-info');
    } else {
      affectionPercentEl.textContent = `${Math.round(progress)}%`;
      affectionBar.classList.remove('gold-glow');
      if (cutestRibbon) cutestRibbon.classList.remove('active');
      btnChat.innerHTML = '<i class="fa-solid fa-comments"></i> 互动';
      btnChat.classList.add('btn-info');
      btnChat.classList.remove('btn-primary');
    }
    
    // Check rank unlock
    let currentRank = rankMilestones[0].title;
    rankMilestones.forEach(m => {
      if (affection >= m.score) {
        currentRank = m.title;
      }
    });
    
    if (affectionRankEl.textContent !== currentRank) {
      affectionRankEl.textContent = currentRank;
      if (affection > 0) {
        showBubble(`🎉 亲密度突破！解锁全新称号：【${currentRank}】！`);
        playSFX(sfxLevel);
        createParticles(20);
      }
    }
    
    // 2. Satiety UI
    satietyValueEl.textContent = `${satiety}%`;
    satietyBar.style.width = `${satiety}%`;
    
    // 3. Energy UI
    energyValueEl.textContent = `${energy}%`;
    energyBar.style.width = `${energy}%`;
    
    // 4. Click Count UI
    if (clickCountEl) clickCountEl.textContent = clicksCount;
  }

  function addAffection(amount) {
    affection = Math.min(affection + amount, 1200); // 1200 cap
    updateStatsUI();
  }

  function adjustSatiety(amount) {
    satiety = Math.max(Math.min(satiety + amount, 100), 0);
    updateStatsUI();
  }

  function adjustEnergy(amount) {
    energy = Math.max(Math.min(energy + amount, 100), 0);
    updateStatsUI();
  }

  // Slowly drain satiety and energy over time
  setInterval(() => {
    adjustSatiety(-1);
    adjustEnergy(-1);
  }, 8000);

  // Click Particle Emitter (Hearts & Sparkles)
  function createParticles(count = 8) {
    const symbols = ['💖', '❤️', '🌸', '✨', '⭐'];
    
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'heart-particle';
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      
      // Random coordinates inside pet container
      const size = 100; // sprite width
      const x = Math.random() * size - size/2;
      const y = Math.random() * size - size/2;
      
      p.style.left = `${x + size/2}px`;
      p.style.top = `${y + size/2}px`;
      
      // Random drift parameters
      const driftX = (Math.random() - 0.5) * 50;
      p.style.setProperty('--drift-x', `${driftX}px`);
      
      // Random animations properties
      p.style.animationDelay = `${Math.random() * 0.1}s`;
      p.style.animationDuration = `${0.6 + Math.random() * 0.4}s`;
      
      sparklesContainer.appendChild(p);
      
      // Clean up DOM
      setTimeout(() => p.remove(), 1000);
    }
  }

  // 1. Feeding Trigger
  btnFeed.addEventListener('click', () => {
    if (satiety >= 100) {
      showBubble("唔！塔菲已经吃得饱饱的了喵，再吃就要变成小猪啦！🐷");
      return;
    }
    
    playSFX(sfxFeed);
    playSFX(sfxClick);
    
    adjustSatiety(15);
    adjustEnergy(5);
    addAffection(15);
    
    // Animate sprite
    taffySprite.classList.add('bounce');
    setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    
    // Dialog and texture
    const randomFeed = feedDialogs[Math.floor(Math.random() * feedDialogs.length)];
    showBubble(randomFeed);
    changeSpriteExpression("憨笑塔菲");
    createParticles(6);
  });

  // 2. Petting Trigger
  btnPet.addEventListener('click', () => {
    playSFX(sfxPet);
    playSFX(sfxClick);
    
    addAffection(20);
    adjustEnergy(10);
    
    // Animate sprite
    taffySprite.classList.add('bounce');
    setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    
    // Dialog and texture
    const randomPet = petDialogs[Math.floor(Math.random() * petDialogs.length)];
    showBubble(randomPet);
    changeSpriteExpression("害羞塔菲");
    createParticles(12);
  });

  // 3. Play Trigger
  btnPlay.addEventListener('click', () => {
    if (energy < 20) {
      showBubble("呜呜，塔菲实在太累了喵，需要吃点东西或者摸摸头恢复体力……⚡");
      return;
    }
    
    playSFX(sfxClick);
    
    adjustEnergy(-20);
    adjustSatiety(-10);
    addAffection(25);
    
    // Spin animation
    taffySprite.classList.add('spin');
    setTimeout(() => taffySprite.classList.remove('spin'), 650);
    
    const randomPlay = playDialogs[Math.floor(Math.random() * playDialogs.length)];
    showBubble(randomPlay);
    changeSpriteExpression("得意塔菲");
    createParticles(8);
  });

  // 4. Chat Trigger
  btnChat.addEventListener('click', () => {
    playSFX(sfxClick);
    
    // Check if full affection to trigger confession!
    if (affection >= 1000) {
      const confessionModal = document.getElementById('confession-modal');
      if (confessionModal) {
        confessionModal.classList.add('show');
        playSFX(sfxLevel);
        createParticles(30);
        showBubble("🌸 触发满级隐藏剧情！塔菲要向你告白了喵！快去看看告白信吧！💖");
      }
      return;
    }
    
    addAffection(10);
    
    taffySprite.classList.add('bounce');
    setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    
    const randomChat = chatDialogs[Math.floor(Math.random() * chatDialogs.length)];
    showBubble(randomChat);
    createParticles(4);
  });

  // Expressions mapping for click reactions
  const clickExpressions = [
    '微信图片_20260526153814_1207_24.jpg', // 傲娇表情
    '微信图片_20260526153815_1208_24.jpg', // 憨笑表情
    '微信图片_20260526153816_1209_24.jpg', // 害羞表情
    '微信图片_20260526153816_1210_24.jpg'  // 得意表情
  ];

  // Helper to handle Taffy clicks
  function handleTaffyClick(clientX, clientY) {
    clicksCount++;
    localStorage.setItem('taffy_total_clicks', clicksCount);
    if (clickCountEl) clickCountEl.textContent = clicksCount;
    
    // 1. Spawning Pop Text (+1 点击)
    const pop = document.createElement('span');
    pop.className = 'click-pop-text';
    pop.textContent = `+1 点击`;
    pop.style.left = `${clientX}px`;
    pop.style.top = `${clientY}px`;
    document.body.appendChild(pop);
    
    setTimeout(() => pop.remove(), 800);
    
    // 2. Play sound sfx
    playSFX(sfxClick);

    // 3. Temporary Expression reaction swap
    if (expressionRestoreTimer) clearTimeout(expressionRestoreTimer);
    
    const availableExprs = clickExpressions.filter(img => img !== baseOutfitImg);
    const chosenExpr = availableExprs.length > 0 ? availableExprs[Math.floor(Math.random() * availableExprs.length)] : clickExpressions[Math.floor(Math.random() * clickExpressions.length)];
    
    taffySprite.src = chosenExpr;
    
    expressionRestoreTimer = setTimeout(() => {
      taffySprite.src = baseOutfitImg;
    }, 1200);
    
    // 4. Increment Affection for every 5 clicks (+5 Affection) or +1 per click
    if (clicksCount % 5 === 0) {
      addAffection(5);
      createParticles(6);
    } else {
      addAffection(1);
      createParticles(1);
    }
    
    // 5. Click milestone dialogues
    if (clicksCount % 100 === 0) {
      showBubble(`💯 哇！累计点击达到 ${clicksCount} 次！主人的手指难道是闪电做的喵？！太强了！⚡`);
      playSFX(sfxLevel);
      createParticles(25);
    } else if (clicksCount % 50 === 0) {
      showBubble(`🔥 累计点击 ${clicksCount} 次！主人一直点塔菲，感觉身上酥酥麻麻的……🥰`);
      createParticles(15);
    } else if (clicksCount % 10 === 0) {
      const milestones = [
        `👉 累计被主人戳了 ${clicksCount} 次啦喵！感觉和主人又亲密了一点喵！`,
        `✨ 戳戳戳！累计点击已达 ${clicksCount} 次！塔菲会继续努力 of 喵！`,
        `💖 累计点击 ${clicksCount} 次！主人是不是特别中意塔菲呀？嘿嘿~`
      ];
      showBubble(milestones[Math.floor(Math.random() * milestones.length)]);
    }
  }

  // Clicking Taffy directly
  taffySpriteContainer.addEventListener('click', (e) => {
    if (isDragging) return; // ignore on drag end click
    
    // Trigger clicking logic with exact mouse pointer coordinates!
    handleTaffyClick(e.clientX, e.clientY);
    
    // Click reactions
    taffySprite.classList.add('bounce');
    setTimeout(() => taffySprite.classList.remove('bounce'), 450);
  });

  // Clicking click badge stat as an Easter egg!
  if (clickBadgeStat) {
    clickBadgeStat.addEventListener('click', (e) => {
      // Spawns click pop at coordinates
      handleTaffyClick(e.clientX, e.clientY);
      
      // Trigger pet bounce
      taffySprite.classList.add('bounce');
      setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    });
  }

  // ==========================================================================
  // 5. Pointer Drag & Boundary Physics Engine
  // ==========================================================================
  
  taffyPet.addEventListener('pointerdown', (e) => {
    if (!dragEnabled) return;
    
    // Ignore clicks on inner buttons/interactive tags if any
    isDragging = true;
    taffyPet.setPointerCapture(e.pointerId);
    
    // Get mouse offset inside pet element
    const rect = taffyPet.getBoundingClientRect();
    dragStartX = e.clientX - rect.left;
    dragStartY = e.clientY - rect.top;
    
    // Stop floating animation loop while dragging
    taffySpriteContainer.classList.remove('floating');
    
    // Drag quotes
    const dragText = dragDialogs[Math.floor(Math.random() * dragDialogs.length)];
    showBubble(dragText, 2500);
    
    taffyPet.style.transition = 'none'; // Instant movement
  });

  taffyPet.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    
    // Position calculate
    let left = e.clientX - dragStartX;
    let top = e.clientY - dragStartY;
    
    // Viewport Bounding box physics calculations
    const rect = taffyPet.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Left & Right bounds
    if (left < 0) left = 0;
    if (left + rect.width > viewportWidth) left = viewportWidth - rect.width;
    
    // Top & Bottom bounds
    if (top < 0) top = 0;
    if (top + rect.height > viewportHeight) top = viewportHeight - rect.height;
    
    // Apply position coordinates
    taffyPet.style.left = `${left}px`;
    taffyPet.style.top = `${top}px`;
    taffyPet.style.bottom = 'auto';
    taffyPet.style.right = 'auto';
  });

  taffyPet.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    taffyPet.releasePointerCapture(e.pointerId);
    
    // Re-enable floating hover animation
    taffySpriteContainer.classList.add('floating');
    
    // Drop feedback bounce animation
    taffySprite.classList.add('bounce');
    setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    
    showBubble("呼……降落成功喵！主人力气好大呀！💪", 3000);
  });

  // ==========================================================================
  // 6. Taffy Vinyl Music Player Logic
  // ==========================================================================
  
  // Setup Synchronized Lyrics Elements
  function renderLyrics() {
    lyricsWrapper.innerHTML = '';
    lyricsList.forEach((line, index) => {
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.setAttribute('data-time', line.time);
      p.setAttribute('id', `lyric-line-${index}`);
      p.textContent = line.text;
      lyricsWrapper.appendChild(p);
    });
  }
  renderLyrics();

  // Playback Toggle
  function togglePlayMusic() {
    if (bgAudio.paused) {
      bgAudio.play()
        .then(() => {
          btnPlayMusic.innerHTML = '<i class="fa-solid fa-pause"></i>';
          vinylDisc.classList.add('playing');
          tonearm.classList.add('playing');
          showBubble("现在正在为您播放背景音乐《关注塔菲喵》🎵，跟着节奏摇摆吧！");
          changeSpriteExpression("憨笑塔菲");
          
          // Sway pet animation trigger if listening
          if (visualizerActive) {
            taffySpriteContainer.style.animation = 'petFloat 1s infinite alternate ease-in-out';
          }
        })
        .catch(err => {
          console.error("Audio playback error: ", err);
          showBubble("呜呜，音乐播放失败了，浏览器可能需要先点击页面授权喵……");
        });
    } else {
      bgAudio.pause();
      btnPlayMusic.innerHTML = '<i class="fa-solid fa-play"></i>';
      vinylDisc.classList.remove('playing');
      tonearm.classList.remove('playing');
      showBubble("音乐暂停了喵，要再听的话随时点播放哦。");
      
      // Restore standard floating speed
      taffySpriteContainer.style.animation = '';
      taffySpriteContainer.classList.add('floating');
    }
  }

  btnPlayMusic.addEventListener('click', togglePlayMusic);

  // Mute Controls
  btnMute.addEventListener('click', () => {
    bgAudio.muted = !bgAudio.muted;
    if (bgAudio.muted) {
      btnMute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
      btnMute.classList.add('active');
    } else {
      btnMute.innerHTML = bgAudio.volume > 0.5 ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-low"></i>';
      btnMute.classList.remove('active');
    }
    playSFX(sfxClick);
  });

  // Volume slider adjustments
  volumeSlider.addEventListener('input', (e) => {
    const vol = parseFloat(e.target.value);
    bgAudio.volume = vol;
    bgAudio.muted = (vol === 0);
    
    if (vol === 0) {
      btnMute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    } else if (vol > 0.5) {
      btnMute.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
      btnMute.classList.remove('active');
    } else {
      btnMute.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
      btnMute.classList.remove('active');
    }
  });

  // Music Loop toggler
  btnLoop.addEventListener('click', () => {
    bgAudio.loop = !bgAudio.loop;
    btnLoop.classList.toggle('active', bgAudio.loop);
    playSFX(sfxClick);
    showBubble(bgAudio.loop ? "已开启单曲循环喵！我要一直唱给主人听！🔂" : "单曲循环关闭喵。");
  });

  // Visualizer toggle sway speed
  btnVisuals.addEventListener('click', () => {
    visualizerActive = !visualizerActive;
    btnVisuals.classList.toggle('active', visualizerActive);
    playSFX(sfxClick);
    
    if (!visualizerActive) {
      taffySpriteContainer.style.animation = '';
      taffySpriteContainer.classList.add('floating');
    } else if (!bgAudio.paused) {
      taffySpriteContainer.style.animation = 'petFloat 1s infinite alternate ease-in-out';
    }
  });

  // Format seconds to readable timer MM:SS
  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // Audio loading duration sync
  bgAudio.addEventListener('loadedmetadata', () => {
    timeTotal.textContent = formatTime(bgAudio.duration);
  });

  // Sync Progress Bar and Lyrics Timeline
  bgAudio.addEventListener('timeupdate', () => {
    if (bgAudio.duration) {
      const pct = (bgAudio.currentTime / bgAudio.duration) * 100;
      seekerProgress.style.width = `${pct}%`;
      seekerHandle.style.left = `${pct}%`;
      timeCurrent.textContent = formatTime(bgAudio.currentTime);
      
      // Update Lyrics active sync
      const currentVal = bgAudio.currentTime;
      let activeIndex = 0;
      
      for (let i = 0; i < lyricsList.length; i++) {
        if (currentVal >= lyricsList[i].time) {
          activeIndex = i;
        }
      }
      
      // Update lyrics class elements
      const lyricLines = document.querySelectorAll('.lyric-line');
      lyricLines.forEach(line => line.classList.remove('active'));
      
      const activeLine = document.getElementById(`lyric-line-${activeIndex}`);
      if (activeLine) {
        activeLine.classList.add('active');
        
        // Scroll lyric wrapper dynamically to center active line
        const containerHeight = 70;
        const lineOffset = activeLine.offsetTop;
        const scrollAmount = containerHeight / 2 - lineOffset - 12; // 12px adjustment half height
        lyricsWrapper.style.transform = `translateY(${scrollAmount}px)`;
      }
    }
  });

  // Seeker Click & Drag jump
  function seekTrack(e) {
    const rect = seekerBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progressPct = Math.max(Math.min(clickX / rect.width, 1), 0);
    bgAudio.currentTime = progressPct * bgAudio.duration;
  }
  
  seekerBar.addEventListener('click', seekTrack);

  // ==========================================================================
  // 7. Video Showcase Box & Live Danmaku Simulation
  // ==========================================================================
  
  videoCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoSrc = card.getAttribute('data-video');
      const title = card.getAttribute('data-title');
      const desc = card.getAttribute('data-desc');
      
      // Pause background music while watching video
      if (!bgAudio.paused) {
        togglePlayMusic();
      }
      
      // Load video details
      theaterVideo.src = videoSrc;
      theaterTitle.textContent = title;
      theaterDesc.textContent = desc;
      
      // Open Lightbox with dynamic animation
      videoLightbox.classList.add('show');
      theaterVideo.play().catch(e => console.log('Video play auto-blocked:', e));
      
      showBubble(`🎬 欢迎光临放映厅！正在为您放映《${title}》，塔菲在里面超好看的喵！`);
      playSFX(sfxClick);
    });
  });

  // Close Lightbox Box
  function closeLightbox() {
    theaterVideo.pause();
    theaterVideo.src = '';
    videoLightbox.classList.remove('show');
    playSFX(sfxClick);
    showBubble("从放映室出来了喵，如果无聊的话可以再点别的切片看哦！");
  }

  lightboxClose.addEventListener('click', closeLightbox);
  videoLightbox.addEventListener('click', (e) => {
    if (e.target === videoLightbox) {
      closeLightbox();
    }
  });

  // Loop toggle in Lightbox
  let videoLoopEnabled = true;
  btnTheaterLoop.addEventListener('click', () => {
    videoLoopEnabled = !videoLoopEnabled;
    theaterVideo.loop = videoLoopEnabled;
    btnTheaterLoop.classList.toggle('active', videoLoopEnabled);
    btnTheaterLoop.innerHTML = videoLoopEnabled ? '<i class="fa-solid fa-arrows-rotate"></i> 循环播放' : '<i class="fa-solid fa-arrow-right"></i> 播放一次';
    playSFX(sfxClick);
  });

  // Reaction like inside Lightbox
  btnTheaterReaction.addEventListener('click', () => {
    playSFX(sfxPet);
    addAffection(15);
    createParticles(15);
    
    // Send dynamic like comment
    const p = document.createElement('div');
    p.className = 'chat-item';
    p.innerHTML = `<span class="chat-user text-pink">主人 (您):</span> 👍 点赞了塔菲，给塔菲投喂了超级荧光棒！`;
    theaterChatList.appendChild(p);
    theaterChatList.scrollTop = theaterChatList.scrollHeight;
    
    showBubble("哇啊啊！谢谢主人的点赞与荧光棒！塔菲好开心，比心比心！💖");
  });

  // Automatic Danmaku Bullet chat generator inside sidebar
  setInterval(() => {
    if (videoLightbox.classList.contains('show')) {
      const users = ['塔菲单推人', '小雏友阿强', '傲娇大魔王', '喵喵酱', '永雏塔菲贴贴', '弹幕特工', '爱塔菲的一天'];
      const user = users[Math.floor(Math.random() * users.length)];
      const msg = danmakus[Math.floor(Math.random() * danmakus.length)];
      const color = ['text-pink', 'text-cyan', 'text-yellow'][Math.floor(Math.random() * 3)];
      
      const item = document.createElement('div');
      item.className = 'chat-item';
      item.innerHTML = `<span class="chat-user ${color}">${user}:</span> ${msg}`;
      
      theaterChatList.appendChild(item);
      
      // Auto scroll
      theaterChatList.scrollTop = theaterChatList.scrollHeight;
    }
  }, 4000);

  // ==========================================================================
  // 8. Taffy Wardrobe Dress-Up System
  // ==========================================================================
  
  function changeSpriteExpression(expressionName) {
    // Find matching wardrobe card
    wardrobeItems.forEach(item => {
      const name = item.getAttribute('data-name');
      if (name === expressionName || name.includes(expressionName)) {
        wardrobeItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        const imgSrc = item.getAttribute('data-img');
        baseOutfitImg = imgSrc; // Update base image!
        taffySprite.src = imgSrc;
        vinylCoverImg.src = imgSrc; // Update vinyl label as well!
      }
    });
  }

  wardrobeItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-img');
      const name = item.getAttribute('data-name');
      const desc = item.getAttribute('data-desc');
      
      wardrobeItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Update base outfit image!
      baseOutfitImg = imgSrc;
      
      // Swap textures
      taffySprite.src = imgSrc;
      vinylCoverImg.src = imgSrc; // Spin cover update
      
      playSFX(sfxClick);
      createParticles(6);
      
      taffySprite.classList.add('bounce');
      setTimeout(() => taffySprite.classList.remove('bounce'), 450);
      
      showBubble(`👗 主人为我换上了【${name}】！${desc}`);
    });
  });

  // ==========================================================================
  // 9. Personalized Sliders & Config Toggles
  // ==========================================================================
  
  // 1. Pet Scaling size
  sliderSize.addEventListener('input', (e) => {
    const val = e.target.value;
    sizeIndicator.textContent = `${val}%`;
    const scale = val / 100;
    taffySpriteContainer.style.transform = `scale(${scale})`;
  });

  // 2. Opacity
  sliderOpacity.addEventListener('input', (e) => {
    const val = e.target.value;
    opacityIndicator.textContent = `${val}%`;
    taffyPet.style.opacity = val / 100;
  });

  // 3. Toggles
  toggleDrag.addEventListener('change', (e) => {
    dragEnabled = e.target.checked;
    showBubble(dragEnabled ? "拖拽功能开启喵！现在抓起我拖动吧！" : "拖拽锁定喵，我只能呆在原地了。");
    playSFX(sfxClick);
  });

  toggleBubble.addEventListener('change', (e) => {
    bubbleEnabled = e.target.checked;
    if (!bubbleEnabled) {
      taffyBubble.classList.remove('show');
    } else {
      showBubble("对话框重新开启喵！贴贴主公！");
    }
    playSFX(sfxClick);
  });

  toggleSoundfx.addEventListener('change', (e) => {
    sfxEnabled = e.target.checked;
    showBubble(sfxEnabled ? "音效开启成功！滴滴答答喵~" : "音效已静音，不会吵到主人工作了喵。");
    playSFX(sfxClick);
  });

  // 4. Background Landscape Dynamic Themes Selector
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const theme = btn.getAttribute('data-theme');
      playSFX(sfxClick);
      
      // Update backgrounds dynamically
      if (theme === 'gradient-pink') {
        body.classList.remove('dark-mode');
        dynamicBg.style.background = 'linear-gradient(135deg, #ffd6e7 0%, #fad0c4 99%, #ffd1ff 100%)';
        showBubble("主题换成【甜蜜粉金】啦！粉嘟嘟的和塔菲最配了喵~ 🌸");
      } 
      else if (theme === 'dark-purple') {
        body.classList.add('dark-mode');
        dynamicBg.style.background = 'linear-gradient(135deg, #1c0a35 0%, #0c0514 100%)';
        showBubble("主题换成【迷幻夜幕】喵！悄悄说，夜晚是属于猫咪的时间哦……🌃");
      } 
      else if (theme === 'glass-blur') {
        body.classList.remove('dark-mode');
        dynamicBg.style.background = 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)';
        showBubble("主题换成【极光粉紫】！仿佛置身于梦幻童话的彩色天空里喵~ 🌌");
      } 
      else if (theme === 'neon-party') {
        body.classList.add('dark-mode');
        dynamicBg.style.background = 'linear-gradient(135deg, #09090e 0%, #15092a 100%)';
        showBubble("主题切换为【赛博夜猫】！摇滚起来，DJ塔菲要开始打碟了喵！🎧");
      }
    });
  });

  // Initial load up stats bar
  updateStatsUI();
  
  // Local visit launches counter logic
  const localVisitEl = document.getElementById('local-visit-count');
  if (localVisitEl) {
    let localLaunches = parseInt(localStorage.getItem('taffy_local_launches') || '0', 10) + 1;
    localStorage.setItem('taffy_local_launches', localLaunches);
    localVisitEl.textContent = localLaunches;
  }

  // Bind deploy guide button trigger
  const btnShowDeployGuide = document.getElementById('btn-show-deploy-guide');
  if (btnShowDeployGuide) {
    btnShowDeployGuide.addEventListener('click', () => {
      showBubble("🚀 免费线上托管指南：1. 注册并新建 GitHub 仓库；2. 上传此文件夹下全部文件；3. 在 Settings -> Pages 中选择 main 分支并开启 Pages 部署；几分钟后就能获得专属网页网址，全网小伙伴访问即可累计全网数据啦喵！✨", 12000);
      playSFX(sfxClick);
      createParticles(8);
    });
  }

  // Clicking local visit badge triggers clicking logic as an Easter egg too!
  const localClickBadge = document.getElementById('local-click-badge');
  if (localClickBadge) {
    localClickBadge.addEventListener('click', (e) => {
      handleTaffyClick(e.clientX, e.clientY);
      taffySprite.classList.add('bounce');
      setTimeout(() => taffySprite.classList.remove('bounce'), 450);
    });
  }
  
  // Confession Modal Event Listeners
  const confessionModal = document.getElementById('confession-modal');
  const confessionClose = document.getElementById('confession-close');
  const btnConfessionAccept = document.getElementById('btn-confession-accept');

  if (confessionClose) {
    confessionClose.addEventListener('click', () => {
      if (confessionModal) confessionModal.classList.remove('show');
      playSFX(sfxClick);
    });
  }

  if (btnConfessionAccept) {
    btnConfessionAccept.addEventListener('click', () => {
      if (confessionModal) confessionModal.classList.remove('show');
      playSFX(sfxLevel);
      playSFX(sfxPet);
      
      // Screen eruption of heart particles!
      createParticles(60);
      
      // Custom Taffy happy dialogue
      showBubble("🏆 契约成立！我们约定好【塔菲最可爱】啦！以后塔菲会永远永远陪伴着主人喵！比心！💖");
      
      // Dynamic Taffy spin bounce
      taffySprite.classList.add('spin');
      setTimeout(() => taffySprite.classList.remove('spin'), 650);
    });
  }

  // Sparkle initial load bounce
  setTimeout(() => {
    taffySpriteContainer.classList.add('floating');
    showBubble("主人你来啦！快来和塔菲互动吧，还可以摸摸头和听歌放视频喵！💖");
  }, 1000);

});
