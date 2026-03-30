/* ═══════════════════════════════════════════════
   badges.js  —  Code Paglu Achievement System
   (works for all users — no login required)
   ═══════════════════════════════════════════════ */
'use strict';

window.BadgesAPI = {
  ALL_BADGES: [
    { id:'python_master', icon:'🐍', name:'Python Master',    desc:'Complete all Python topics.',           course:'python'     },
    { id:'c_master',      icon:'⚙️', name:'C Programmer',     desc:'Complete all C Programming topics.',    course:'c'          },
    { id:'cpp_master',    icon:'🔷', name:'C++ Developer',    desc:'Complete all C++ topics.',              course:'cpp'        },
    { id:'js_master',     icon:'🟨', name:'JS Ninja',         desc:'Complete all JavaScript topics.',       course:'javascript' },
    { id:'go_master',     icon:'🐹', name:'Go Gopher',        desc:'Complete all Go topics.',               course:'go'         },
    { id:'node_master',   icon:'🟢', name:'Node.js Dev',      desc:'Complete all Node.js topics.',          course:'nodejs'     },
    { id:'three_master',  icon:'🎮', name:'3D Wizard',        desc:'Complete all Three.js topics.',         course:'threejs'    },
    { id:'dsa_master',    icon:'🧠', name:'DSA Champion',     desc:'Complete all DSA topics.',              course:'dsa'        },
    { id:'git_master',    icon:'🌿', name:'Git Guru',         desc:'Complete all Git & GitHub topics.',     course:'git'        },
    { id:'first_quiz',    icon:'🎯', name:'First Quiz',       desc:'Complete your very first quiz.'                             },
    { id:'perfect_score', icon:'💯', name:'Perfect Score',    desc:'Score 10/10 on any quiz.'                                  },
    { id:'quiz_10',       icon:'🏅', name:'Quiz Veteran',     desc:'Complete 10 quizzes total.'                                },
    { id:'quiz_25',       icon:'🥈', name:'Quiz Pro',         desc:'Complete 25 quizzes total.'                                },
    { id:'quiz_50',       icon:'🥇', name:'Quiz Legend',      desc:'Complete 50 quizzes total.'                                },
    { id:'speed_racer',   icon:'🏎️', name:'Speed Racer',      desc:'Score 8+ on 3 quizzes in a row.'                           },
    { id:'polyglot',      icon:'🌐', name:'Polyglot',         desc:'Complete topics in 3 different courses.'                   },
    { id:'all_courses',   icon:'👑', name:'Code Paglu King',  desc:'Complete all 9 courses fully.'                             },
    { id:'night_coder',   icon:'🌙', name:'Night Coder',      desc:'Open Code Paglu between midnight–5am.' },
  ],
  _toastTimer: null,

  init() { this.renderBadges(); },

  checkBadges(score, total, courseId, completedTopics, quizStreak, totalQuizzes) {
    const earned = [];
    const award  = (id) => {
      const b = this._get(id);
      if (b && AuthAPI.saveBadge(id)) earned.push(b);
    };

    if (totalQuizzes === 1)  award('first_quiz');
    if (score === total)     award('perfect_score');
    [10, 25, 50].forEach(n => { if (totalQuizzes >= n) award('quiz_' + n); });
    if (quizStreak >= 3)     award('speed_racer');

    if (window.ALL_COURSES && completedTopics) {
      const course = ALL_COURSES.find(c => c.id === courseId);
      if (course && course.topics.every(t => completedTopics.has(courseId + ':' + t.id)))
        award(courseId + '_master');
      if (ALL_COURSES.filter(c => c.topics.some(t => completedTopics.has(c.id + ':' + t.id))).length >= 3)
        award('polyglot');
      if (ALL_COURSES.every(c => c.topics.every(t => completedTopics.has(c.id + ':' + t.id))))
        award('all_courses');
    }

    if (earned.length) { this.renderBadges(); renderProfilePage(); }
    return earned;
  },

  renderBadges() {
    const grid = document.getElementById('badges-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const userBadges = AuthAPI.currentUser ? (AuthAPI.currentUser.badges || []) : [];

    this.ALL_BADGES.forEach(b => {
      const has  = userBadges.includes(b.id);
      const card = document.createElement('div');
      card.className = 'badge-card ' + (has ? 'earned' : 'locked');
      card.innerHTML = `
        <div class="badge-icon">${b.icon}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc}</div>
        ${has
          ? '<div class="badge-earned-tag">✓ Earned</div>'
          : '<div class="badge-earned-tag" style="opacity:.4">🔒 Locked</div>'
        }`;
      grid.appendChild(card);
    });

    const s = document.createElement('div');
    s.style.cssText = 'grid-column:1/-1;text-align:center;padding:16px;font-size:14px;color:var(--grey)';
    s.textContent   = `${userBadges.length} / ${this.ALL_BADGES.length} badges earned`;
    grid.appendChild(s);
  },

  showToast(badge) {
    const t = document.getElementById('badge-toast');
    if (!t || !badge) return;
    t.querySelector('.toast-icon').textContent  = badge.icon;
    t.querySelector('.toast-title').textContent = '🏅 Badge Unlocked: ' + badge.name;
    t.querySelector('.toast-sub').textContent   = badge.desc;
    t.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.add('hidden'), 4500);
  },

  _get(id) { return this.ALL_BADGES.find(b => b.id === id); }
};
