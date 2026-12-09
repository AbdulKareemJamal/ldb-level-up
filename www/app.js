const STORAGE_KEY = 'ldb_levelup_state_v8';
const MAX_SHIELDS = 3;
const REBIRTH_MIN_LEVEL = 5;

const DIFFICULTY_BASE_EXP = {
  light: 10,
  medium: 20,
  heavy: 45,
  special: 120,
  bad: -15
};

const I18N = {
  id: {
    subtitle: 'LEVEL UP TRACKER',
    levelCardBtn: 'Kartu & Riwayat',
    currentRank: 'PERINGKAT SAAT INI',
    days: 'Hari',
    toNextLevel: 'lagi ke level berikutnya',
    activeSessionLbl: 'SESI AKTIF BERJALAN',
    finishSessionBtn: 'Selesai & Catat',
    cancelSessionBtn: 'Batal',
    addHabitTitle: '+ Tambah Kebiasaan / Quest',
    difficultyLbl: 'Bobot (Auto-EXP)',
    diffLight: 'Ringan (Rutinitas)',
    diffMedium: 'Sedang (Usaha)',
    diffHeavy: 'Berat (Misi Besar)',
    diffSpecial: 'Quest Spesial',
    diffBad: 'Kebiasaan Buruk (-EXP)',
    repeatMode: 'Jadwal',
    modeDaily: 'Tiap Hari',
    modeWeekly: 'Hari Tertentu',
    modeOnce: 'Hari Ini Saja',
    daySun: 'Min',
    dayMon: 'Sen',
    dayTue: 'Sel',
    dayWed: 'Rab',
    dayThu: 'Kam',
    dayFri: 'Jum',
    daySat: 'Sab',
    expReward: 'EXP (Auto / Edit)',
    reminderTime: 'Pengingat',
    saveHabitBtn: 'Simpan Kebiasaan',
    todayHabits: 'Kebiasaan Hari Ini',
    weeklyGrid: 'Matriks & Grafik 7 Hari',
    badgesTitle: 'Lencana',
    streakLbl: 'Streak',
    activeDaysLbl: 'Hari Aktif',
    evalTitle: 'EVALUASI POLA & WAKTU (14 HARI)',
    historyTitle: 'JEJAK SHIELD & -EXP',
    activityLogTitle: 'RIWAYAT AKTIVITAS & DURASI',
    filterAll: 'Sejak Awal',
    filter30: '30 Hari',
    filter7: '7 Hari',
    reflectionTitle: 'REFLEKSI SINGKAT',
    saveShort: 'Simpan',
    heatmapLbl: 'Heatmap 12 Minggu',
    cycleControlsTitle: 'SIKLUS REBIRTH & RESET',
    rebirthBtn: 'Rebirth (Min. Lv.5)',
    resetProgressBtn: 'Reset EXP & Streak',
    resetAllBtn: 'Reset Total',
    rebirthBonusNote: 'EXP naik 150 lalu +40/level. Bonus Rebirth: +1 EXP/quest positif & +1 🛡️ awal (tanpa OP). Buka di Level 5.',
    rebirthConfirm: 'Mulai siklus Rebirth baru? Level & EXP siklus ini kembali ke awal, riwayat tetap aman, dan kamu dapat bonus kecil (+1 EXP/quest & +1 Shield).',
    resetProgressConfirm: 'Reset EXP siklus ini, streak & riwayat ke awal (kebiasaan tetap disimpan)?',
    resetAllConfirm: 'Hapus SEMUA data termasuk kebiasaan kustom dan mulai benar-benar dari nol?',
    placeholderHabit: 'Contoh: Bangun Pagi / Nyicil Tugas',
    placeholderLite: 'Versi ringan saat capek (opsional, misal: Cukup 5 menit)',
    placeholderSubquests: 'Small quests opsional (pisah koma, misal: Baca 1 bab, Kerjain 5 soal)',
    placeholderReflection: '1 hal yang mau diperbaiki minggu ini...',
    reminderPrefix: 'Pengingat',
    noReminder: 'Tanpa pengingat',
    liteTag: 'Mode Ringan',
    startBtn: 'Fokus',
    firstUsedPrefix: 'Mulai pakai sejak:',
    pickAtLeastOneDay: 'Pilih minimal 1 hari untuk jadwal Hari Tertentu!',
    shieldUsedToast: '🛡️ Streak Shield Otomatis Terpakai!',
    shieldUsedSub: 'Streak kamu tetap aman dari hari yang terlewat.',
    mostConsistent: 'Paling konsisten',
    needsAttention: 'Perlu disesuaikan',
    avgGapLbl: 'Rata-rata jeda/durasi',
    noEvalYet: 'Selesaikan beberapa aktivitas dulu untuk melihat pola & waktu.',
    noHistoryYet: 'Belum ada pemakaian Shield atau penalti -EXP.',
    noActivityYet: 'Belum ada aktivitas tercatat di rentang ini.',
    ranks: ['Pemula', 'Konsisten', 'Fokus', 'Disiplin', 'Elite', 'Legenda LDB'],
    badges: [
      { id: 'first', name: 'Goal Pertama', desc: 'Selesaikan 1 kebiasaan' },
      { id: 'lvl3', name: 'Naik Peringkat', desc: 'Capai Level 3' },
      { id: 'streak3', name: '3 Hari Berturut', desc: 'Pertahankan streak 3 hari' },
      { id: 'week', name: 'Seminggu Penuh', desc: 'Aktif selama 7 hari' },
      { id: 'exp500', name: 'Pemburu EXP', desc: 'Kumpulkan 500 Total EXP' },
      { id: 'disiplin', name: 'Gelar Disiplin', desc: 'Capai Level 10' }
    ]
  },
  en: {
    subtitle: 'LEVEL UP TRACKER',
    levelCardBtn: 'Card & History',
    currentRank: 'CURRENT RANK',
    days: 'Days',
    toNextLevel: 'left to next level',
    activeSessionLbl: 'ACTIVE QUEST SESSION',
    finishSessionBtn: 'Finish & Log',
    cancelSessionBtn: 'Cancel',
    addHabitTitle: '+ Add Habit / Quest',
    difficultyLbl: 'Weight (Auto-EXP)',
    diffLight: 'Light (Routine)',
    diffMedium: 'Medium (Effort)',
    diffHeavy: 'Heavy (Big Task)',
    diffSpecial: 'Special Quest',
    diffBad: 'Bad Habit (-EXP)',
    repeatMode: 'Schedule',
    modeDaily: 'Every Day',
    modeWeekly: 'Specific Days',
    modeOnce: 'Today Only',
    daySun: 'Sun',
    dayMon: 'Mon',
    dayTue: 'Tue',
    dayWed: 'Wed',
    dayThu: 'Thu',
    dayFri: 'Fri',
    daySat: 'Sat',
    expReward: 'EXP (Auto / Edit)',
    reminderTime: 'Reminder',
    saveHabitBtn: 'Save Habit',
    todayHabits: "Today's Habits",
    weeklyGrid: '7-Day Matrix & Chart',
    badgesTitle: 'Badges',
    streakLbl: 'Streak',
    activeDaysLbl: 'Active Days',
    evalTitle: 'PATTERN & TIME REVIEW (14 DAYS)',
    historyTitle: 'SHIELD & -EXP LOG',
    activityLogTitle: 'ACTIVITY & DURATION LOG',
    filterAll: 'All Time',
    filter30: '30 Days',
    filter7: '7 Days',
    reflectionTitle: 'QUICK REFLECTION',
    saveShort: 'Save',
    heatmapLbl: '12-Week Heatmap',
    cycleControlsTitle: 'REBIRTH CYCLE & RESET',
    rebirthBtn: 'Rebirth (Min. Lv.5)',
    resetProgressBtn: 'Reset EXP & Streak',
    resetAllBtn: 'Full Reset',
    rebirthBonusNote: 'EXP starts at 150 then +40/level. Tiny Rebirth perk: +1 EXP/positive quest & +1 starter 🛡️. Unlocks at Lv.5.',
    rebirthConfirm: 'Start a new Rebirth cycle? Cycle level & EXP reset, history stays safe, and you gain a tiny bonus (+1 EXP/quest & +1 Shield).',
    resetProgressConfirm: 'Reset current cycle EXP, streak & logs (keep custom habits)?',
    resetAllConfirm: 'Wipe ALL data including custom habits and start fresh from zero?',
    placeholderHabit: 'e.g. Wake Up Early / Study Session',
    placeholderLite: 'Minimum version when tired (optional, e.g. Just 5 mins)',
    placeholderSubquests: 'Optional small quests (comma-separated, e.g. Read 1 chapter, Do 5 drills)',
    placeholderReflection: '1 thing to improve this week...',
    reminderPrefix: 'Reminder',
    noReminder: 'No reminder',
    liteTag: 'Lite Mode',
    startBtn: 'Focus',
    firstUsedPrefix: 'Using since:',
    pickAtLeastOneDay: 'Pick at least one day for Specific Days!',
    shieldUsedToast: '🛡️ Auto Streak Shield Used!',
    shieldUsedSub: 'Your streak was protected on a missed day.',
    mostConsistent: 'Most consistent',
    needsAttention: 'Needs adjustment',
    avgGapLbl: 'Avg gap / duration',
    noEvalYet: 'Complete a few activities first to see patterns & timing.',
    noHistoryYet: 'No Shield uses or -EXP events recorded yet.',
    noActivityYet: 'No activities logged in this timeframe.',
    ranks: ['Beginner', 'Consistent', 'Focused', 'Disciplined', 'Elite', 'LDB Legend'],
    badges: [
      { id: 'first', name: 'First Goal', desc: 'Complete 1 habit' },
      { id: 'lvl3', name: 'Rank Up', desc: 'Reach Level 3' },
      { id: 'streak3', name: '3-Day Streak', desc: 'Maintain a 3-day streak' },
      { id: 'week', name: 'Full Week', desc: 'Stay active for 7 days' },
      { id: 'exp500', name: 'EXP Hunter', desc: 'Collect 500 Total EXP' },
      { id: 'disiplin', name: 'Disciplined Title', desc: 'Reach Level 10' }
    ]
  }
};

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatTimeShort(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function formatDuration(ms) {
  const totalSec = Math.max(1, Math.round(ms / 1000));
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.floor(totalSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m`;
}

const todayKey = () => formatDateKey(new Date());

// --- Web Audio SFX Engine ---
let audioCtx = null;

function getAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', delay = 0, gainPeak = 0.14) {
  if (!state?.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function playSfx(kind) {
  if (!state?.soundEnabled) return;
  if (kind === 'check') {
    playTone(587.33, 0.09, 'triangle', 0, 0.14);
    playTone(880, 0.12, 'sine', 0.06, 0.14);
  } else if (kind === 'lite') {
    playTone(523.25, 0.09, 'sine', 0, 0.12);
    playTone(659.25, 0.12, 'sine', 0.06, 0.12);
  } else if (kind === 'uncheck') {
    playTone(440, 0.09, 'sine', 0, 0.1);
    playTone(329.63, 0.11, 'sine', 0.05, 0.09);
  } else if (kind === 'penalty') {
    playTone(293.66, 0.12, 'sawtooth', 0, 0.08);
    playTone(220, 0.16, 'sawtooth', 0.09, 0.08);
  } else if (kind === 'levelup') {
    playTone(523.25, 0.12, 'triangle', 0, 0.16);
    playTone(659.25, 0.12, 'triangle', 0.1, 0.16);
    playTone(783.99, 0.14, 'triangle', 0.2, 0.18);
    playTone(1046.5, 0.34, 'sine', 0.31, 0.2);
    navigator.vibrate?.([60, 40, 100]);
  } else if (kind === 'badge') {
    playTone(783.99, 0.1, 'sine', 0, 0.12);
    playTone(1046.5, 0.2, 'sine', 0.09, 0.14);
  } else if (kind === 'click') {
    playTone(660, 0.05, 'sine', 0, 0.08);
  }
}

function isHabitScheduledForDate(habit, dateObj) {
  const repeat = habit.repeat || 'daily';
  const key = formatDateKey(dateObj);
  if (repeat === 'once') return habit.onceDate === key;
  if (repeat === 'weekly') {
    const days = Array.isArray(habit.days) ? habit.days : [];
    return days.includes(dateObj.getDay());
  }
  return true;
}

function getScheduleLabel(habit) {
  const dict = I18N[state.lang];
  const repeat = habit.repeat || 'daily';
  if (repeat === 'once') return dict.modeOnce;
  if (repeat === 'weekly') {
    const dayLabels = [dict.daySun, dict.dayMon, dict.dayTue, dict.dayWed, dict.dayThu, dict.dayFri, dict.daySat];
    const picked = (habit.days || []).slice().sort((a, b) => a - b).map(d => dayLabels[d]);
    return picked.length ? picked.join(', ') : dict.modeWeekly;
  }
  return dict.modeDaily;
}

function formatExpBadge(exp) {
  return exp >= 0 ? `+${exp} EXP` : `${exp} EXP`;
}

// Steeper curve (150 base + 40/level) so multi-quest or heavy/special days remain balanced
function expNeededForLevel(level) {
  return 150 + Math.max(0, level - 1) * 40;
}

function getLevelInfo(cycleExp) {
  const safeExp = Math.max(0, cycleExp);
  let level = 1;
  let remainingInPool = safeExp;

  while (remainingInPool >= expNeededForLevel(level)) {
    remainingInPool -= expNeededForLevel(level);
    level++;
  }

  const needed = expNeededForLevel(level);
  const remaining = needed - remainingInPool;
  const pct = Math.min(100, Math.max(0, (remainingInPool / needed) * 100));
  const rankList = I18N[state.lang].ranks;
  const rankIndex = Math.min(Math.floor((level - 1) / 2), rankList.length - 1);

  return {
    level,
    currentLevelExp: remainingInPool,
    needed,
    remaining,
    pct,
    rank: rankList[rankIndex]
  };
}

function computeAutoExp(difficulty, level, rebirthCount = 0) {
  const base = DIFFICULTY_BASE_EXP[difficulty] ?? 20;
  if (base < 0) return base;
  const levelBonus = Math.floor((level - 1) * (base >= 45 ? 4 : 2));
  const rebirthTinyBonus = Math.max(0, rebirthCount) * 1;
  return base + levelBonus + rebirthTinyBonus;
}

function createDefaultHabits(nowTs) {
  return [
    { id: 101, name: 'Bangun Pagi / Wake Up Early', liteName: 'Bangun sebelum jam 07.00', subQuests: [], exp: 10, difficulty: 'light', time: '06:00', createdAt: nowTs, repeat: 'daily', days: [], onceDate: null },
    { id: 102, name: 'Olahraga 20 Menit / Workout', liteName: 'Stretching 5 menit', subQuests: ['Pemanasan 3 mnt', 'Inti 15 mnt', 'Pendinginan 2 mnt'], exp: 20, difficulty: 'medium', time: '17:00', createdAt: nowTs, repeat: 'daily', days: [], onceDate: null },
    { id: 103, name: 'Belajar / Baca 10 Halaman', liteName: 'Baca 1 halaman saja', subQuests: [], exp: 20, difficulty: 'medium', time: '20:30', createdAt: nowTs, repeat: 'daily', days: [], onceDate: null },
    { id: 104, name: 'Scroll Berlebihan / Begadang', liteName: '', subQuests: [], exp: -15, difficulty: 'bad', time: '', createdAt: nowTs, repeat: 'daily', days: [], onceDate: null }
  ];
}

function loadState() {
  const nowTs = Date.now();
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    return {
      firstUsedAt: nowTs,
      lang: 'id',
      soundEnabled: true,
      totalExp: 0,
      lifetimeExp: parsed.totalExp || 0,
      rebirthCount: 0,
      shields: 1,
      shieldDates: [],
      eventHistory: [],
      activityLogs: [],
      activeSession: null,
      reflectionNote: '',
      ...parsed
    };
  }
  return {
    firstUsedAt: nowTs,
    lang: 'id',
    soundEnabled: true,
    totalExp: 0,
    lifetimeExp: 0,
    rebirthCount: 0,
    shields: 1,
    shieldDates: [],
    eventHistory: [],
    activityLogs: [],
    activeSession: null,
    reflectionNote: '',
    habits: createDefaultHabits(nowTs),
    logs: {}
  };
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function pushEventHistory(text) {
  state.eventHistory.unshift({ date: todayKey(), ts: Date.now(), text });
  if (state.eventHistory.length > 30) state.eventHistory.length = 30;
}

function recordActivityLog(habit, mode, durationMs, completedAtTs) {
  let gapMs = durationMs;
  if (!gapMs && habit.time) {
    const [hh, mm] = habit.time.split(':').map(Number);
    const sched = new Date(completedAtTs);
    sched.setHours(hh, mm, 0, 0);
    if (completedAtTs >= sched.getTime() && completedAtTs - sched.getTime() < 12 * 3600 * 1000) {
      gapMs = completedAtTs - sched.getTime();
    }
  }
  state.activityLogs.unshift({
    id: `${habit.id}_${completedAtTs}`,
    habitId: habit.id,
    name: habit.name,
    mode,
    exp: mode === 'lite' ? Math.max(1, Math.round(habit.exp * 0.5)) : habit.exp,
    dateKey: formatDateKey(new Date(completedAtTs)),
    timeStr: formatTimeShort(completedAtTs),
    completedAt: completedAtTs,
    durationMs: durationMs || 0,
    gapMs: gapMs || 0
  });
  if (state.activityLogs.length > 300) state.activityLogs.length = 300;
}

function showToast(badgeText, subText) {
  const toast = document.getElementById('levelup-toast');
  document.getElementById('toast-badge').textContent = badgeText;
  document.getElementById('toast-subtext').textContent = subText;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function checkAutoStreakShield() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = formatDateKey(yesterday);

  const dayBefore = new Date();
  dayBefore.setDate(dayBefore.getDate() - 2);
  const dbKey = formatDateKey(dayBefore);

  const yDone = (state.logs[yKey] || []).length > 0 || state.shieldDates.includes(yKey);
  const hadPriorChain = (state.logs[dbKey] || []).length > 0 || state.shieldDates.includes(dbKey);

  if (!yDone && hadPriorChain && state.shields > 0) {
    state.shields -= 1;
    state.shieldDates.push(yKey);
    const dict = I18N[state.lang];
    pushEventHistory(`🛡️ Streak Shield auto-used (${yKey})`);
    saveState();
    setTimeout(() => showToast(dict.shieldUsedToast, dict.shieldUsedSub), 400);
  }
}

function getStats() {
  const activeSet = new Set([
    ...Object.keys(state.logs).filter(d => state.logs[d].length > 0),
    ...state.shieldDates
  ]);
  const activeDays = activeSet.size;

  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = formatDateKey(cursor);
    if (activeSet.has(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (key === todayKey()) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return { activeDays, streak, activeSet };
}

function countUnlockedBadges(level, stats, totalExp) {
  let count = 0;
  if (totalExp > 0 || (state.lifetimeExp || 0) > 0 || (state.rebirthCount || 0) > 0) count++;
  if (level >= 3 || (state.rebirthCount || 0) > 0) count++;
  if (stats.streak >= 3) count++;
  if (stats.activeDays >= 7) count++;
  if (totalExp >= 500 || (state.lifetimeExp || 0) >= 500) count++;
  if (level >= 10) count++;
  return count;
}

function getDayEntries(dateKey) {
  return (state.logs[dateKey] || []).map(item =>
    typeof item === 'object' ? item : { id: item, mode: 'full', subDone: [] }
  );
}

function applyExpAndLevelCheck(expDelta, actionKind) {
  const prevInfo = getLevelInfo(state.totalExp);
  const prevBadges = countUnlockedBadges(prevInfo.level, getStats(), state.totalExp);

  state.totalExp = Math.max(0, state.totalExp + expDelta);
  if (expDelta > 0) {
    state.lifetimeExp = Math.max(state.lifetimeExp || 0, (state.lifetimeExp || 0) + expDelta);
  }

  const nextInfo = getLevelInfo(state.totalExp);
  const nextBadges = countUnlockedBadges(nextInfo.level, getStats(), state.totalExp);

  if (nextInfo.level > prevInfo.level) {
    const gainedLevels = nextInfo.level - prevInfo.level;
    state.shields = Math.min(MAX_SHIELDS, state.shields + gainedLevels);
    pushEventHistory(`⚡ Level ${nextInfo.level} (+1 🛡️ Shield)`);
    showToast('⚡ LEVEL UP!', `Level ${nextInfo.level} • ${nextInfo.rank} (+1 🛡️)`);
    playSfx('levelup');
  } else if (nextBadges > prevBadges) {
    playSfx('badge');
  } else {
    playSfx(actionKind);
  }
}

function toggleHabit(habit, mode = 'full', customDurationMs = 0) {
  const key = todayKey();
  const entries = getDayEntries(key);
  const existingIdx = entries.findIndex(e => e.id === habit.id);

  if (existingIdx !== -1 && !customDurationMs) {
    const prevEntry = entries[existingIdx];
    const prevEarned = prevEntry.mode === 'lite' ? Math.max(1, Math.round(habit.exp * 0.5)) : habit.exp;
    entries.splice(existingIdx, 1);
    state.logs[key] = entries;

    if (prevEntry.mode !== mode) {
      const earned = mode === 'lite' ? Math.max(1, Math.round(habit.exp * 0.5)) : habit.exp;
      entries.push({ id: habit.id, mode, subDone: prevEntry.subDone || [] });
      state.logs[key] = entries;
      recordActivityLog(habit, mode, 0, Date.now());
      applyExpAndLevelCheck(earned - prevEarned, mode === 'lite' ? 'lite' : 'check');
    } else {
      applyExpAndLevelCheck(-prevEarned, 'uncheck');
    }
  } else {
    const earned = mode === 'lite' ? Math.max(1, Math.round(habit.exp * 0.5)) : habit.exp;
    const prevSubDone = existingIdx !== -1 ? (entries[existingIdx].subDone || []) : [];
    if (existingIdx !== -1) entries.splice(existingIdx, 1);
    entries.push({ id: habit.id, mode, subDone: prevSubDone });
    state.logs[key] = entries;

    const nowTs = Date.now();
    recordActivityLog(habit, mode, customDurationMs, nowTs);
    if (habit.exp < 0) {
      pushEventHistory(`⚠️ ${habit.name} (${formatExpBadge(habit.exp)})`);
    }
    const kind = habit.exp < 0 ? 'penalty' : mode === 'lite' ? 'lite' : 'check';
    applyExpAndLevelCheck(earned, kind);
  }

  saveState();
  updateDifficultyAutoExp();
  render();
}

function toggleSubQuest(habit, subIdx) {
  const key = todayKey();
  const entries = getDayEntries(key);
  let entry = entries.find(e => e.id === habit.id);
  if (!entry) {
    entry = { id: habit.id, mode: 'full', subDone: [] };
    entries.push(entry);
  }
  const subSet = new Set(entry.subDone || []);
  if (subSet.has(subIdx)) {
    subSet.delete(subIdx);
    playSfx('uncheck');
  } else {
    subSet.add(subIdx);
    playSfx('check');
  }
  entry.subDone = Array.from(subSet);
  state.logs[key] = entries;

  const totalSubs = (habit.subQuests || []).length;
  if (totalSubs > 0 && entry.subDone.length === totalSubs && entry.mode !== 'done-auto') {
    entry.mode = 'done-auto';
    recordActivityLog(habit, 'subquests', 0, Date.now());
    applyExpAndLevelCheck(habit.exp, 'check');
  }

  saveState();
  render();
}

function startQuestSession(habit) {
  playSfx('click');
  state.activeSession = {
    habitId: habit.id,
    title: habit.name,
    startedAt: Date.now()
  };
  saveState();
  renderSessionBar();
}

function finishQuestSession() {
  if (!state.activeSession) return;
  const elapsedMs = Date.now() - state.activeSession.startedAt;
  const habit = state.habits.find(h => h.id === state.activeSession.habitId);
  state.activeSession = null;
  saveState();
  renderSessionBar();

  if (habit) {
    toggleHabit(habit, 'full', elapsedMs);
  } else {
    render();
  }
}

function cancelQuestSession() {
  playSfx('click');
  state.activeSession = null;
  saveState();
  renderSessionBar();
}

function renderSessionBar() {
  const bar = document.getElementById('active-session-bar');
  if (!state.activeSession) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  document.getElementById('active-session-title').textContent = state.activeSession.title;
  const elapsedSec = Math.max(0, Math.floor((Date.now() - state.activeSession.startedAt) / 1000));
  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');
  document.getElementById('active-session-timer').textContent = `${mins}:${secs}`;
}

setInterval(() => {
  if (state.activeSession) renderSessionBar();
}, 1000);

function performRebirth() {
  const info = getLevelInfo(state.totalExp);
  if (info.level < REBIRTH_MIN_LEVEL) return;
  if (!confirm(I18N[state.lang].rebirthConfirm)) return;

  state.rebirthCount = (state.rebirthCount || 0) + 1;
  state.totalExp = 0;
  state.shields = Math.min(MAX_SHIELDS, Math.max(state.shields, 1) + 1);
  pushEventHistory(`♻️ Rebirth ${state.rebirthCount} (+1 EXP/quest & +1 🛡️)`);
  saveState();
  updateDifficultyAutoExp();
  render();
  showToast(`♻️ REBIRTH ${state.rebirthCount}!`, 'Siklus baru dimulai • Bonus kecil aktif');
  playSfx('levelup');
}

function resetCycleProgressOnly() {
  if (!confirm(I18N[state.lang].resetProgressConfirm)) return;
  state.totalExp = 0;
  state.logs = {};
  state.shieldDates = [];
  state.activeSession = null;
  pushEventHistory('🔄 Reset EXP & Streak siklus');
  saveState();
  updateDifficultyAutoExp();
  render();
  playSfx('click');
}

function resetAllData() {
  if (!confirm(I18N[state.lang].resetAllConfirm)) return;
  const nowTs = Date.now();
  const keepLang = state.lang;
  const keepSound = state.soundEnabled;
  state = {
    firstUsedAt: nowTs,
    lang: keepLang,
    soundEnabled: keepSound,
    totalExp: 0,
    lifetimeExp: 0,
    rebirthCount: 0,
    shields: 1,
    shieldDates: [],
    eventHistory: [],
    activityLogs: [],
    activeSession: null,
    reflectionNote: '',
    habits: createDefaultHabits(nowTs),
    logs: {}
  };
  saveState();
  updateDifficultyAutoExp();
  render();
  playSfx('click');
}

function buildSelfEvaluation() {
  const dict = I18N[state.lang];
  const positiveHabits = state.habits.filter(h => h.exp > 0 && h.repeat !== 'once');
  if (positiveHabits.length === 0) return dict.noEvalYet;

  const scores = positiveHabits.map(h => {
    let scheduled = 0;
    let done = 0;
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (isHabitScheduledForDate(h, d)) {
        scheduled++;
        if (getDayEntries(formatDateKey(d)).some(e => e.id === h.id)) done++;
      }
    }
    const rate = scheduled > 0 ? Math.round((done / scheduled) * 100) : 0;

    const timedLogs = state.activityLogs.filter(l => l.habitId === h.id && (l.durationMs > 0 || l.gapMs > 0));
    let avgTimeText = '';
    if (timedLogs.length > 0) {
      const avgMs = timedLogs.reduce((acc, item) => acc + (item.durationMs || item.gapMs), 0) / timedLogs.length;
      avgTimeText = ` • ${dict.avgGapLbl}: ${formatDuration(avgMs)}`;
    }

    return { name: h.name, done, scheduled, rate, avgTimeText };
  }).filter(item => item.scheduled > 0);

  if (scores.length === 0) return dict.noEvalYet;
  scores.sort((a, b) => b.rate - a.rate);

  const best = scores[0];
  const lowest = scores[scores.length - 1];
  return `✅ <strong>${dict.mostConsistent}:</strong> ${best.name} (${best.done}/${best.scheduled} • ${best.rate}%${best.avgTimeText})<br/>🎯 <strong>${dict.needsAttention}:</strong> ${lowest.name} (${lowest.done}/${lowest.scheduled} • ${lowest.rate}%${best.avgTimeText})`;
}

async function scheduleHabitNotification(habit) {
  if (!habit.time) return;
  try {
    const LocalNotifications = window.Capacitor?.Plugins?.LocalNotifications;
    if (!LocalNotifications) return;

    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return;

    const [hour, minute] = habit.time.split(':').map(Number);
    const notifId = Math.abs(habit.id % 2147483647);

    await LocalNotifications.schedule({
      notifications: [
        {
          id: notifId,
          title: 'LDB Level Up ⚡',
          body: `${habit.name} (${formatExpBadge(habit.exp)})`,
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true
          }
        }
      ]
    });
  } catch (err) {
    console.warn('Notification scheduling skipped:', err);
  }
}

async function cancelHabitNotification(habitId) {
  try {
    const LocalNotifications = window.Capacitor?.Plugins?.LocalNotifications;
    if (!LocalNotifications) return;
    const notifId = Math.abs(habitId % 2147483647);
    await LocalNotifications.cancel({ notifications: [{ id: notifId }] });
  } catch (_) {}
}

function applyTranslations() {
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('habit-name').placeholder = dict.placeholderHabit;
  document.getElementById('habit-lite').placeholder = dict.placeholderLite;
  document.getElementById('habit-subquests').placeholder = dict.placeholderSubquests;
  document.getElementById('reflection-input').placeholder = dict.placeholderReflection;
  document.getElementById('rebirth-hint').textContent = dict.rebirthBonusNote;
  document.getElementById('lang-toggle').textContent = state.lang === 'id' ? '🇮🇩 ID' : '🇬🇧 EN';

  const soundBtn = document.getElementById('sound-toggle');
  soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
  soundBtn.classList.toggle('muted', !state.soundEnabled);
}

function renderChart(last7Days, maxHabitsInWeek) {
  const svg = document.getElementById('progress-chart');
  const maxVal = Math.max(1, maxHabitsInWeek);
  const points = last7Days.map((d, i) => {
    const x = 16 + (i * (288 / 6));
    const y = 74 - ((d.count / maxVal) * 58);
    return `${x},${y}`;
  });
  svg.innerHTML = `
    <polyline fill="none" stroke="#d9ff00" stroke-width="3" points="${points.join(' ')}" />
    ${points.map(p => {
      const [cx, cy] = p.split(',');
      return `<circle cx="${cx}" cy="${cy}" r="4" fill="#d9ff00" />`;
    }).join('')}
  `;
}

function render() {
  applyTranslations();
  renderSessionBar();
  const dict = I18N[state.lang];
  const info = getLevelInfo(state.totalExp);
  const stats = getStats();
  const now = new Date();
  const key = formatDateKey(now);
  const todayEntries = getDayEntries(key);
  const todayHabits = state.habits.filter(h => isHabitScheduledForDate(h, now));

  document.getElementById('today-date').textContent = key;
  document.getElementById('rebirth-tag').textContent = `Rebirth ${state.rebirthCount || 0}`;
  document.getElementById('level-display').innerHTML = `Level ${info.level} — <span>${info.rank}</span>`;
  document.getElementById('shield-count').textContent = state.shields;
  document.getElementById('streak-count').textContent = stats.streak;
  document.getElementById('exp-bar-fill').style.width = `${info.pct}%`;
  document.getElementById('exp-remaining').textContent = info.remaining;
  document.getElementById('total-exp').textContent = state.totalExp;

  const listEl = document.getElementById('habit-list');
  listEl.innerHTML = '';
  todayHabits.forEach(h => {
    const entry = todayEntries.find(e => e.id === h.id);
    const done = Boolean(entry && (entry.mode === 'full' || entry.mode === 'lite' || entry.mode === 'done-auto'));
    const isLite = entry?.mode === 'lite';
    const liteExp = Math.max(1, Math.round(h.exp * 0.5));
    const shownExp = isLite ? liteExp : h.exp;
    const scheduleText = getScheduleLabel(h);
    const reminderText = h.time ? `${dict.reminderPrefix} ${h.time}` : dict.noReminder;
    const expClass = h.exp >= 0 ? 'exp-pos' : 'exp-neg';
    const subDoneSet = new Set(entry?.subDone || []);

    const wrap = document.createElement('div');
    wrap.className = 'habit-card-wrap';

    const subQuestsHtml = Array.isArray(h.subQuests) && h.subQuests.length > 0
      ? `<div class="subquest-list">${h.subQuests.map((sq, idx) => {
          const isSubDone = subDoneSet.has(idx);
          return `<div class="subquest-row ${isSubDone ? 'done' : ''}" data-sub-idx="${idx}">${isSubDone ? '☑' : '☐'} <span>${sq}</span></div>`;
        }).join('')}</div>`
      : '';

    wrap.innerHTML = `
      <div class="habit-item">
        <div class="habit-left">
          <div class="check-box ${done ? (isLite ? 'lite-checked' : 'checked') : ''}">${done ? (isLite ? '½' : '✓') : ''}</div>
          <div>
            <div class="habit-title ${done ? 'done' : ''}">${h.name}</div>
            ${h.liteName && h.exp > 0 ? `<div class="habit-lite-note">${dict.liteTag}: ${h.liteName} (+${liteExp} EXP)</div>` : ''}
            <div class="habit-sub"><span class="${expClass}">${formatExpBadge(shownExp)}</span> • ${scheduleText} • ${reminderText}</div>
          </div>
        </div>
        <div class="habit-actions">
          ${h.exp > 0 ? `<button class="mini-action-btn" title="${dict.startBtn}">▶ ${dict.startBtn}</button>` : ''}
          ${h.exp > 0 ? `<button class="mini-action-btn lite ${isLite ? 'active' : ''}" title="${dict.liteTag}">½</button>` : ''}
          <button class="del-btn" title="Delete">✕</button>
        </div>
      </div>
      ${subQuestsHtml}
    `;

    wrap.querySelector('.check-box').addEventListener('click', () => toggleHabit(h, 'full'));
    const startBtn = wrap.querySelector('.mini-action-btn:not(.lite)');
    if (startBtn) startBtn.addEventListener('click', () => startQuestSession(h));
    const liteBtn = wrap.querySelector('.mini-action-btn.lite');
    if (liteBtn) liteBtn.addEventListener('click', () => toggleHabit(h, 'lite'));

    wrap.querySelectorAll('.subquest-row').forEach(rowEl => {
      rowEl.addEventListener('click', () => toggleSubQuest(h, Number(rowEl.getAttribute('data-sub-idx'))));
    });

    wrap.querySelector('.del-btn').addEventListener('click', () => {
      playSfx('click');
      cancelHabitNotification(h.id);
      state.habits = state.habits.filter(item => item.id !== h.id);
      saveState();
      render();
    });
    listEl.appendChild(wrap);
  });

  // 7-Day Matrix
  const matrixEl = document.getElementById('week-matrix');
  matrixEl.innerHTML = '';
  const last7 = [];
  let maxScheduled = 1;
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dKey = formatDateKey(d);
    const count = getDayEntries(dKey).length;
    const isShielded = state.shieldDates.includes(dKey);
    const scheduledCount = state.habits.filter(h => isHabitScheduledForDate(h, d)).length;
    if (scheduledCount > maxScheduled) maxScheduled = scheduledCount;
    last7.push({ dKey, count: isShielded && count === 0 ? 1 : count });
    const cell = document.createElement('div');
    cell.className = `day-cell ${count > 0 ? 'active' : isShielded ? 'shielded' : ''}`;
    cell.innerHTML = `<div>${dKey.slice(8, 10)}</div><div class="dot"></div>`;
    matrixEl.appendChild(cell);
  }
  renderChart(last7, maxScheduled);

  // Badges
  const unlockedMap = {
    first: state.totalExp > 0 || (state.lifetimeExp || 0) > 0 || (state.rebirthCount || 0) > 0,
    lvl3: info.level >= 3 || (state.rebirthCount || 0) > 0,
    streak3: stats.streak >= 3,
    week: stats.activeDays >= 7,
    exp500: state.totalExp >= 500 || (state.lifetimeExp || 0) >= 500,
    disiplin: info.level >= 10
  };
  let unlockedCount = 0;
  const badgesEl = document.getElementById('badges-grid');
  badgesEl.innerHTML = '';
  dict.badges.forEach(b => {
    const isUnlocked = Boolean(unlockedMap[b.id]);
    if (isUnlocked) unlockedCount++;
    const card = document.createElement('div');
    card.className = `badge-item ${isUnlocked ? 'unlocked' : ''}`;
    card.innerHTML = `<div class="badge-name">🏅 ${b.name}</div><div class="badge-desc">${b.desc}</div>`;
    badgesEl.appendChild(card);
  });
  document.getElementById('badge-counter').textContent = `${unlockedCount}/${dict.badges.length}`;

  // Modal Summary, Evaluation, Logs & Rebirth Button
  document.getElementById('modal-level').textContent = `Level ${info.level} — ${info.rank} (Rebirth ${state.rebirthCount || 0})`;
  document.getElementById('first-used-info').textContent = `${dict.firstUsedPrefix} ${formatDateKey(new Date(state.firstUsedAt || Date.now()))}`;
  document.getElementById('modal-streak').textContent = stats.streak;
  document.getElementById('modal-active-days').textContent = stats.activeDays;
  document.getElementById('modal-shields').textContent = `${state.shields}/${MAX_SHIELDS}`;
  document.getElementById('rebirth-btn').disabled = info.level < REBIRTH_MIN_LEVEL;

  document.getElementById('eval-insights').innerHTML = buildSelfEvaluation();

  const historyEl = document.getElementById('event-history');
  if (state.eventHistory.length === 0) {
    historyEl.innerHTML = `<div class="history-item">${dict.noHistoryYet}</div>`;
  } else {
    historyEl.innerHTML = state.eventHistory
      .map(item => `<div class="history-item">• [${item.date}] ${item.text}</div>`)
      .join('');
  }

  const filterVal = document.getElementById('log-filter').value;
  const cutoffTs = filterVal === 'all' ? 0 : Date.now() - (Number(filterVal) * 86400 * 1000);
  const filteredLogs = state.activityLogs.filter(item => (item.completedAt || 0) >= cutoffTs);

  const actLogEl = document.getElementById('activity-log');
  if (filteredLogs.length === 0) {
    actLogEl.innerHTML = `<div class="history-item">${dict.noActivityYet}</div>`;
  } else {
    actLogEl.innerHTML = filteredLogs.slice(0, 40).map(item => {
      const durPart = item.durationMs > 0
        ? ` • ${formatDuration(item.durationMs)}`
        : item.gapMs > 0
          ? ` • jeda ${formatDuration(item.gapMs)}`
          : '';
      return `<div class="history-item">• [${item.dateKey} ${item.timeStr}] ${item.name} (${formatExpBadge(item.exp)}${durPart})</div>`;
    }).join('');
  }

  document.getElementById('reflection-saved').textContent = state.reflectionNote
    ? `📌 "${state.reflectionNote}"`
    : '';

  const heatmapEl = document.getElementById('heatmap-grid');
  heatmapEl.innerHTML = '';
  for (let i = 83; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dKey = formatDateKey(d);
    const count = getDayEntries(dKey).length;
    const isShielded = state.shieldDates.includes(dKey);
    const cell = document.createElement('div');
    cell.className = `heat-cell ${
      count >= 3 ? 'lvl3' : count === 2 ? 'lvl2' : count === 1 ? 'lvl1' : isShielded ? 'shielded' : ''
    }`;
    heatmapEl.appendChild(cell);
  }
}

const difficultySelect = document.getElementById('habit-difficulty');
const expInput = document.getElementById('habit-exp');
const repeatSelect = document.getElementById('habit-repeat');
const daysPicker = document.getElementById('days-picker');

function updateDifficultyAutoExp() {
  const lvl = getLevelInfo(state.totalExp).level;
  expInput.value = computeAutoExp(difficultySelect.value, lvl, state.rebirthCount || 0);
}

difficultySelect.addEventListener('change', updateDifficultyAutoExp);

repeatSelect.addEventListener('change', () => {
  daysPicker.classList.toggle('hidden', repeatSelect.value !== 'weekly');
});

document.querySelectorAll('.day-chip input').forEach(cb => {
  cb.addEventListener('change', () => {
    cb.closest('.day-chip').classList.toggle('selected', cb.checked);
  });
});

document.getElementById('habit-form').addEventListener('submit', async e => {
  e.preventDefault();
  const nameInput = document.getElementById('habit-name');
  const liteInput = document.getElementById('habit-lite');
  const subInput = document.getElementById('habit-subquests');
  const timeInput = document.getElementById('habit-time');
  const repeat = repeatSelect.value;

  const selectedDays = Array.from(document.querySelectorAll('.day-chip input:checked')).map(cb => Number(cb.value));
  if (repeat === 'weekly' && selectedDays.length === 0) {
    alert(I18N[state.lang].pickAtLeastOneDay);
    return;
  }

  const parsedExp = Number(expInput.value);
  const safeExp = Number.isFinite(parsedExp) && parsedExp !== 0 ? parsedExp : 20;
  const subQuests = subInput.value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  const newHabit = {
    id: Math.floor(Math.random() * 1000000) + 200,
    name: nameInput.value.trim(),
    liteName: liteInput.value.trim(),
    subQuests,
    difficulty: difficultySelect.value,
    exp: safeExp,
    time: timeInput.value || '',
    createdAt: Date.now(),
    repeat,
    days: repeat === 'weekly' ? selectedDays : [],
    onceDate: repeat === 'once' ? todayKey() : null
  };

  state.habits.push(newHabit);
  saveState();
  playSfx('click');
  await scheduleHabitNotification(newHabit);

  nameInput.value = '';
  liteInput.value = '';
  subInput.value = '';
  timeInput.value = '';
  repeatSelect.value = 'daily';
  difficultySelect.value = 'medium';
  updateDifficultyAutoExp();
  daysPicker.classList.add('hidden');
  document.querySelectorAll('.day-chip').forEach(chip => {
    chip.classList.remove('selected');
    chip.querySelector('input').checked = false;
  });

  render();
});

document.getElementById('finish-session-btn').addEventListener('click', finishQuestSession);
document.getElementById('cancel-session-btn').addEventListener('click', cancelQuestSession);
document.getElementById('log-filter').addEventListener('change', render);
document.getElementById('rebirth-btn').addEventListener('click', performRebirth);
document.getElementById('reset-progress-btn').addEventListener('click', resetCycleProgressOnly);
document.getElementById('reset-all-btn').addEventListener('click', resetAllData);

document.getElementById('save-reflection').addEventListener('click', () => {
  const input = document.getElementById('reflection-input');
  const val = input.value.trim();
  if (!val) return;
  state.reflectionNote = val;
  input.value = '';
  saveState();
  playSfx('click');
  render();
});

document.getElementById('sound-toggle').addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  applyTranslations();
  if (state.soundEnabled) playSfx('check');
});

document.getElementById('lang-toggle').addEventListener('click', () => {
  state.lang = state.lang === 'id' ? 'en' : 'id';
  saveState();
  playSfx('click');
  render();
});

document.getElementById('card-btn').addEventListener('click', () => {
  playSfx('click');
  document.getElementById('summary-modal').classList.remove('hidden');
});

document.getElementById('close-modal').addEventListener('click', () => {
  playSfx('click');
  document.getElementById('summary-modal').classList.add('hidden');
});

checkAutoStreakShield();
updateDifficultyAutoExp();
render();
