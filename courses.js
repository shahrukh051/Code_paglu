/* ═══════════════════════════════════════════════
   courses.js  —  All Courses Panel
   ═══════════════════════════════════════════════ */
'use strict';

// ── Inject the overlay HTML into the page ───────
(function injectCoursesPanel() {
  const html = `
  <!-- ══════ ALL COURSES PANEL ══════ -->
  <div id="courses-backdrop" class="courses-backdrop hidden" onclick="closeCoursesPanel(event)">
    <div id="courses-panel" class="courses-panel">

      <div class="cp-header">
        <div class="cp-title">📚 All Courses</div>
        <div class="cp-subtitle">Pick any course and start learning right away</div>
        <button class="cp-close" onclick="closeCoursesPanel()">✕</button>
      </div>

      <div class="cp-search-wrap">
        <input id="cp-search" class="cp-search" placeholder="🔍  Search courses..." oninput="filterCourses(this.value)" />
      </div>

      <div id="cp-grid" class="cp-grid"></div>

    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
})();

// ── Open / Close ─────────────────────────────────
function openCoursesPanel() {
  renderCoursesPanel();
  document.getElementById('courses-backdrop').classList.remove('hidden');
  document.getElementById('cp-search').value = '';
  document.getElementById('cp-search').focus();
}

function closeCoursesPanel(e) {
  // Close on backdrop click or explicit call
  if (e && e.target !== document.getElementById('courses-backdrop')) return;
  document.getElementById('courses-backdrop').classList.add('hidden');
}

// ── Render all course cards ───────────────────────
function renderCoursesPanel(filter) {
  const grid = document.getElementById('cp-grid');
  grid.innerHTML = '';

  const courses = (window.ALL_COURSES || []).filter(c => {
    if (!filter) return true;
    return c.label.toLowerCase().includes(filter.toLowerCase())
        || c.description.toLowerCase().includes(filter.toLowerCase());
  });

  if (!courses.length) {
    grid.innerHTML = '<div class="cp-empty">No courses match your search.</div>';
    return;
  }

  courses.forEach(course => {
    const idx   = window.ALL_COURSES.indexOf(course);
    const done  = (window.completedTopics
      ? course.topics.filter(t => completedTopics.has(course.id + ':' + t.id)).length
      : 0);
    const total = course.topics.length;
    const pct   = total ? Math.round((done / total) * 100) : 0;

    const card  = document.createElement('div');
    card.className = 'cp-card';
    card.style.setProperty('--cc', course.color);
    card.innerHTML = `
      <div class="cp-card-top">
        <div class="cp-card-icon">${course.icon}</div>
        <div class="cp-card-info">
          <div class="cp-card-name">${course.label}</div>
          <div class="cp-card-meta">${total} topics</div>
        </div>
        <div class="cp-card-pct" style="color:var(--cc)">${pct}%</div>
      </div>
      <div class="cp-card-desc">${course.description}</div>
      <div class="cp-bar"><div class="cp-bar-fill" style="width:${pct}%;background:var(--cc)"></div></div>
      <div class="cp-topics">
        ${course.topics.map((t, ti) => {
          const isDone = window.completedTopics && completedTopics.has(course.id + ':' + t.id);
          return `<div class="cp-topic-pill ${isDone ? 'done' : ''}" onclick="startFromPanel(${idx}, ${ti})">
            ${t.icon} ${t.title} ${isDone ? '✓' : ''}
          </div>`;
        }).join('')}
      </div>
      <button class="cp-start-btn" style="background:var(--cc)" onclick="startFromPanel(${idx}, 0)">
        ${done === 0 ? 'Start Course →' : done === total ? '✓ Review Course' : `Continue (${done}/${total}) →`}
      </button>
    `;
    grid.appendChild(card);
  });
}

// ── Filter on search input ────────────────────────
function filterCourses(val) {
  renderCoursesPanel(val.trim());
}

// ── Start a course from the panel ────────────────
function startFromPanel(courseIdx, topicIdx) {
  window.currentCourseIdx = courseIdx;
  window.currentTopicIdx  = topicIdx;
  document.getElementById('courses-backdrop').classList.add('hidden');
  if (window.loadTopic) loadTopic(topicIdx);
}

// ── Keyboard shortcut: Escape to close ───────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.getElementById('courses-backdrop').classList.add('hidden');
});
