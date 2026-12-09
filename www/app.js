const STORAGE_KEY = 'ldb_levelup_state_v1';

const I18N = {
  id: {
    subtitle: 'LEVEL UP TRACKER',
    levelCardBtn: 'Kartu Level',
    currentRank: 'PERINGKAT SAAT INI',
    days: 'Hari',
    toNextLevel: 'lagi ke level berikutnya',
    addHabitTitle: '+ Tambah Kebiasaan Kustom',
    expReward: 'Hadiah EXP',
    reminderTime: 'Pengingat Harian',
    saveHabitBtn: 'Simpan Kebiasaan',
    todayHabits: 'Kebiasaan Hari Ini',
    weeklyGrid: 'Matriks & Grafik 7 Hari',
    badgesTitle: 'Lencana',
    streakLbl: 'Streak',
    activeDaysLbl: 'Hari Aktif',
    heatmapLbl: 'Heatmap 12 Minggu',
    placeholderHabit: 'Contoh: Bangun Pagi / Olahraga',
    reminderPrefix: 'Pengingat',
    noReminder: 'Tanpa pengingat',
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
    levelCardBtn: 'Level Card',
    currentRank: 'CURRENT RANK',
    days: 'Days',
    toNextLevel: 'left to next level',
    addHabitTitle: '+ Add Custom Habit',
    expReward: 'EXP Reward',
    reminderTime: 'Daily Reminder',
    saveHabitBtn: 'Save Habit',
    todayHabits: "Today's Habits",
    weeklyGrid: '7-Day Matrix & Chart',
    badgesTitle: 'Badges',
    streakLbl: 'Streak',
    activeDaysLbl: 'Active Days',
    heatmapLbl: '12-Week Heatmap',
    placeholderHabit: 'e.g. Wake Up Early / Workout',
    reminderPrefix: 'Reminder',
    noReminder: 'No reminder',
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

const todayKey = () => new Date().toISOString().slice(0, 10);

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return {
    lang: 'id',
    totalExp: 0,
    habits: [
      { id: 101, name: 'Bangun Pagi / Wake Up Early', exp: 30, time: '06:00' },
      { id: 102, name: 'Olahraga 20 Menit / Workout', exp: 40, time: '17:00' },
      { id: 103, name: 'Baca 10 Halaman / Read 10 Pages', exp: 30, time: '20:30' }
    ],
    logs: {} // { "YYYY-MM-DD": [habitId1, habitId2] }
  };
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getLevelInfo(totalExp) {
  const expPerLevel = 100;
  const level = Math.floor(totalExp / expPerLevel) + 1;
  const currentLevelExp = totalExp % expPerLevel;
  const remaining = expPerLevel - currentLevelExp;
  const rankList = I18N[state.lang].ranks;
  const rankIndex = Math.min(Math.floor((level - 1) / 2), rankList.length - 1);
  return { level, currentLevelExp, remaining, pct: (currentLevelExp / expPerLevel) * 100, rank: rankList[rankIndex] };
}

function getStats() {
  const dates = Object.keys(state.logs).filter(d => state.logs[d].length > 0).sort();
  const activeDays = dates.length;
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (state.logs[key] && state.logs[key].length > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (key === todayKey()) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return { activeDays, streak };
}

async function scheduleHabitNotification(habit) {
  if (!habit.time) return;
  try {
    const cap = window.Capacitor;
    const LocalNotifications = cap?.Plugins?.LocalNotifications;
    if (!LocalNotifications) return;

    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return;

    const [hour, minute] = habit.time.split(':').map(Number);
    // Android requires a 32-bit signed integer ID
    const notifId = Math.abs(habit.id % 2147483647);

    await LocalNotifications.schedule({
      notifications: [
        {
          id: notifId,
          title: 'LDB Level Up ⚡',
          body: `${habit.name} (+${habit.exp} EXP)`,
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true
          }
        }
      ]
    });
  } catch (err) {
    console.warn('Notification scheduling skipped in browser preview:', err);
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

function triggerLevelUpToast(level, rank) {
  const toast = document.getElementById('levelup-toast');
  document.getElementById('toast-subtext').textContent = `Level ${level} • ${rank}`;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2800);
}

function toggleHabit(habit) {
  const key = todayKey();
  if (!state.logs[key]) state.logs[key] = [];
  const prevLevel = getLevelInfo(state.totalExp).level;

  const idx = state.logs[key].indexOf(habit.id);
  if (idx === -1) {
    state.logs[key].push(habit.id);
    state.totalExp += habit.exp;
  } else {
    state.logs[key].splice(idx, 1);
    state.totalExp = Math.max(0, state.totalExp - habit.exp);
  }

  const nextInfo = getLevelInfo(state.totalExp);
  if (nextInfo.level > prevLevel) {
    triggerLevelUpToast(nextInfo.level, nextInfo.rank);
  }

  saveState();
  render();
}

function applyTranslations() {
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('habit-name').placeholder = dict.placeholderHabit;
  document.getElementById('lang-toggle').textContent = state.lang === 'id' ? '🇮🇩 ID' : '🇬🇧 EN';
}

function renderChart(last7Days) {
  const svg = document.getElementById('progress-chart');
  const maxVal = Math.max(1, state.habits.length);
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
  const dict = I18N[state.lang];
  const info = getLevelInfo(state.totalExp);
  const stats = getStats();
  const key = todayKey();
  const completedToday = state.logs[key] || [];

  document.getElementById('today-date').textContent = key;
  document.getElementById('level-display').innerHTML = `Level ${info.level} — <span>${info.rank}</span>`;
  document.getElementById('streak-count').textContent = stats.streak;
  document.getElementById('exp-bar-fill').style.width = `${info.pct}%`;
  document.getElementById('exp-remaining').textContent = info.remaining;
  document.getElementById('total-exp').textContent = state.totalExp;

  // Render habits
  const listEl = document.getElementById('habit-list');
  listEl.innerHTML = '';
  state.habits.forEach(h => {
    const done = completedToday.includes(h.id);
    const row = document.createElement('div');
    row.className = 'habit-item';
    row.innerHTML = `
      <div class="habit-left">
        <div class="check-box ${done ? 'checked' : ''}">${done ? '✓' : ''}</div>
        <div>
          <div class="habit-title ${done ? 'done' : ''}">${h.name}</div>
          <div class="habit-sub">+${h.exp} EXP • ${h.time ? `${dict.reminderPrefix} ${h.time}` : dict.noReminder}</div>
        </div>
      </div>
      <button class="del-btn" title="Delete">✕</button>
    `;
    row.querySelector('.check-box').addEventListener('click', () => toggleHabit(h));
    row.querySelector('.del-btn').addEventListener('click', () => {
      cancelHabitNotification(h.id);
      state.habits = state.habits.filter(item => item.id !== h.id);
      saveState();
      render();
    });
    listEl.appendChild(row);
  });

  // Render 7-Day Matrix
  const matrixEl = document.getElementById('week-matrix');
  matrixEl.innerHTML = '';
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dKey = d.toISOString().slice(0, 10);
    const count = (state.logs[dKey] || []).length;
    last7.push({ dKey, count });
    const cell = document.createElement('div');
    cell.className = `day-cell ${count > 0 ? 'active' : ''}`;
    cell.innerHTML = `<div>${dKey.slice(8, 10)}</div><div class="dot"></div>`;
    matrixEl.appendChild(cell);
  }
  renderChart(last7);

  // Render Badges
  const unlockedMap = {
    first: state.totalExp > 0,
    lvl3: info.level >= 3,
    streak3: stats.streak >= 3,
    week: stats.activeDays >= 7,
    exp500: state.totalExp >= 500,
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

  // Update Modal Summary Card
  document.getElementById('modal-level').textContent = `Level ${info.level} — ${info.rank}`;
  document.getElementById('modal-streak').textContent = stats.streak;
  document.getElementById('modal-active-days').textContent = stats.activeDays;
  document.getElementById('modal-badges').textContent = `${unlockedCount}/${dict.badges.length}`;

  const heatmapEl = document.getElementById('heatmap-grid');
  heatmapEl.innerHTML = '';
  for (let i = 83; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const count = (state.logs[d.toISOString().slice(0, 10)] || []).length;
    const cell = document.createElement('div');
    cell.className = `heat-cell ${count >= 3 ? 'lvl3' : count === 2 ? 'lvl2' : count === 1 ? 'lvl1' : ''}`;
    heatmapEl.appendChild(cell);
  }
}

document.getElementById('habit-form').addEventListener('submit', async e => {
  e.preventDefault();
  const nameInput = document.getElementById('habit-name');
  const expInput = document.getElementById('habit-exp');
  const timeInput = document.getElementById('habit-time');

  const newHabit = {
    id: Math.floor(Math.random() * 1000000) + 200,
    name: nameInput.value.trim(),
    exp: Math.max(5, Number(expInput.value) || 25),
    time: timeInput.value || ''
  };

  state.habits.push(newHabit);
  saveState();
  await scheduleHabitNotification(newHabit);

  nameInput.value = '';
  timeInput.value = '';
  render();
});

document.getElementById('lang-toggle').addEventListener('click', () => {
  state.lang = state.lang === 'id' ? 'en' : 'id';
  saveState();
  render();
});

document.getElementById('card-btn').addEventListener('click', () => {
  document.getElementById('summary-modal').classList.remove('hidden');
});

document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('summary-modal').classList.add('hidden');
});

render();
