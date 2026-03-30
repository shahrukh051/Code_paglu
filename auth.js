/* auth.js — Code Paglu · Guest Mode (no login required) */
'use strict';

window.AuthAPI = {
  currentUser: null,

  init() {
    // Load or create a persistent guest profile in localStorage
    let saved = localStorage.getItem('cp_user');
    if (saved) {
      this.currentUser = JSON.parse(saved);
    } else {
      this.currentUser = {
        name: 'Guest',
        email: 'guest@codepaglu.dev',
        avatar: '🧑‍💻',
        joined: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
        completed: [],
        badges: []
      };
      localStorage.setItem('cp_user', JSON.stringify(this.currentUser));
    }
  },

  /* ── Always logged in ── */
  isLoggedIn()   { return true; },

  /* ── Progress & badges ── */
  saveProgress(topicKey) {
    if (!this.currentUser.completed.includes(topicKey)) {
      this.currentUser.completed.push(topicKey);
      this._persist();
    }
  },

  saveBadge(badgeId) {
    if (!this.currentUser.badges.includes(badgeId)) {
      this.currentUser.badges.push(badgeId);
      this._persist();
      return true;
    }
    return false;
  },

  hasBadge(id) { return this.currentUser.badges.includes(id); },

  _persist() {
    localStorage.setItem('cp_user', JSON.stringify(this.currentUser));
  }
};

/* ── Stub out every auth UI function so existing callers don't throw ── */
function openAuth()   {}
function closeAuth()  {}
function switchAuth() {}
function doLogin()    {}
function doSignup()   {}
function toggleUserMenu() {}

function doLogout() {
  // "Logout" just resets guest progress
  localStorage.removeItem('cp_user');
  localStorage.removeItem('cp_completed');
  if (window.completedTopics !== undefined) completedTopics = new Set();
  AuthAPI.init();
  if (window.buildSidebarCourses) { buildSidebarCourses(); buildHomeGrid(); }
  gotoHome();
}

function syncProgressFromUser() {
  if (AuthAPI.currentUser && AuthAPI.currentUser.completed) {
    completedTopics = new Set(AuthAPI.currentUser.completed);
    localStorage.setItem('cp_completed', JSON.stringify([...completedTopics]));
  }
  if (window.buildSidebarCourses) buildSidebarCourses();
  if (window.buildHomeGrid)       buildHomeGrid();
  if (window.renderProfilePage)   renderProfilePage();
}

function renderProfilePage() {
  const card = document.getElementById('profile-card');
  if (!card) return;

  const u          = AuthAPI.currentUser;
  const totalTopics = window.ALL_COURSES
    ? window.ALL_COURSES.reduce((a, c) => a + c.topics.length, 0)
    : 0;
  const done = (u.completed || []).length;
  const pct  = totalTopics ? Math.round((done / totalTopics) * 100) : 0;
  const badgeRows = (u.badges || [])
    .map(bid => {
      const b = window.BadgesAPI ? BadgesAPI._get(bid) : null;
      return b ? `<div class="badge-mini"><span class="bm-icon">${b.icon}</span>${b.name}</div>` : '';
    }).join('');

  card.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar" style="font-size:36px;line-height:1">${u.avatar}</div>
      <div class="profile-info">
        <h2>${u.name}</h2>
        <p style="font-size:12px;color:var(--grey-light);margin-top:5px">Learning since ${u.joined}</p>
      </div>
    </div>
    <div class="profile-stats">
      <div class="stat-box"><div class="stat-num">${done}</div><div class="stat-lbl">Topics Done</div></div>
      <div class="stat-box"><div class="stat-num">${totalTopics}</div><div class="stat-lbl">Total Topics</div></div>
      <div class="stat-box"><div class="stat-num">${(u.badges || []).length}</div><div class="stat-lbl">Badges Earned</div></div>
    </div>
    <div style="margin-bottom:20px">
      <div style="font-size:13px;color:var(--grey);margin-bottom:6px">Overall Progress — ${pct}%</div>
      <div style="height:8px;background:#f0e0e4;border-radius:4px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:var(--pink);border-radius:4px;transition:width 0.6s ease"></div>
      </div>
    </div>
    ${(u.badges || []).length > 0
      ? `<div class="profile-badges-mini"><h3 style="font-size:15px;font-weight:700;margin-bottom:10px">Your Badges</h3><div class="badges-mini-row">${badgeRows}</div></div>`
      : '<p style="color:var(--grey);font-size:14px">Complete quizzes to earn badges! 🏅</p>'
    }
  `;
}
