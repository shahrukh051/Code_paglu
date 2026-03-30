/* ═══════════════════════════════════════════════
   app.js  —  Code Paglu Multi-Course Application
   ═══════════════════════════════════════════════ */
'use strict';

// ── State ───────────────────────────────────────
let currentCourseIdx = 0;
let currentTopicIdx  = 0;
let completedTopics  = new Set();
let currentLang      = 'c';

// Quiz state
let quizQuestions = [];
let quizIdx       = 0;
let quizScore     = 0;
let answered      = false;
let quizStreak    = 0;
let totalQuizzes  = 0;

// ── Helpers ─────────────────────────────────────
function currentCourse() { return ALL_COURSES[currentCourseIdx]; }
function currentTopics()  { return currentCourse().topics; }

// ── Boot ────────────────────────────────────────
// ── Sync progress from logged-in user account ───
function syncProgressFromUser() {
  if (AuthAPI.isLoggedIn() && AuthAPI.currentUser.completed) {
    completedTopics = new Set(AuthAPI.currentUser.completed);
    localStorage.setItem('cp_completed', JSON.stringify([...completedTopics]));
  }
  buildSidebarCourses();
  buildHomeGrid();
  renderProfilePage();
}

document.addEventListener('DOMContentLoaded', () => {
  // Load saved progress
  const saved = localStorage.getItem('cp_completed');
  if (saved) JSON.parse(saved).forEach(k => completedTopics.add(k));

  AuthAPI.init();
  BadgesAPI.init();

  // If already logged in, override localStorage progress with user's account data
  if (AuthAPI.isLoggedIn() && AuthAPI.currentUser.completed) {
    completedTopics = new Set(AuthAPI.currentUser.completed);
  }

  buildCourseSwitcher();
  buildSidebarCourses();
  buildHomeGrid();
  switchLanguage('c');
  renderProfilePage();

  // Badge toast element
  if (!document.getElementById('badge-toast')) {
    const t = document.createElement('div');
    t.id = 'badge-toast'; t.className = 'hidden';
    t.innerHTML = '<div class="toast-icon">🏅</div><div class="toast-body"><div class="toast-title"></div><div class="toast-sub"></div></div>';
    document.body.appendChild(t);
  }
  // Night coder
  const h = new Date().getHours();
  if (h>=0 && h<5 && AuthAPI.isLoggedIn()) {
    if (AuthAPI.saveBadge('night_coder')) setTimeout(()=>BadgesAPI.showToast(BadgesAPI._get('night_coder')),2000);
  }
});

// ════════════════════════════════════════════════
// COURSE SWITCHER (no-op — sidebar handles courses)
// ════════════════════════════════════════════════
function buildCourseSwitcher() {
  const el = document.getElementById('course-switcher');
  if (el) el.innerHTML = '';
}

function switchCourse(idx) {
  currentCourseIdx = idx;
  currentTopicIdx  = 0;
  loadTopic(0);
}

// ════════════════════════════════════════════════
// SIDEBAR — shows courses on home, topics inside course
// ════════════════════════════════════════════════

// Home view: list all 9 courses in sidebar
function buildSidebarCourses() {
  const nav = document.getElementById('nav-topics');
  const lbl = document.getElementById('sidebar-topic-label');
  if (lbl) lbl.textContent = 'Courses';
  nav.innerHTML = '';
  ALL_COURSES.forEach((course, i) => {
    const done  = course.topics.filter(t => completedTopics.has(course.id + ':' + t.id)).length;
    const total = course.topics.length;
    const el = document.createElement('div');
    el.className = 'nav-item' + (i === currentCourseIdx ? ' active' : '');
    el.style.setProperty('--course-color', course.color);
    el.innerHTML = `
      <span class="nav-icon">${course.icon}</span>
      <span style="flex:1">${course.label}</span>
      <span style="font-size:11px;opacity:0.55;margin-left:4px">${done}/${total}</span>
    `;
    el.onclick = () => { currentCourseIdx = i; buildSidebarTopics(); loadTopic(0); };
    nav.appendChild(el);
  });
}

// Course view: list topics + back button
function buildSidebarTopics() {
  const nav    = document.getElementById('nav-topics');
  const course = currentCourse();
  const lbl    = document.getElementById('sidebar-topic-label');
  if (lbl) lbl.textContent = course.icon + ' ' + course.label;
  nav.innerHTML = '';

  const back = document.createElement('div');
  back.className = 'nav-item nav-back';
  back.innerHTML = '<span class="nav-icon">←</span><span>All Courses</span>';
  back.onclick = () => { buildSidebarCourses(); buildHomeGrid(); showPage('home'); };
  nav.appendChild(back);

  course.topics.forEach((t, i) => {
    const el = document.createElement('div');
    el.className = 'nav-item'
      + (i === currentTopicIdx ? ' active' : '')
      + (completedTopics.has(course.id + ':' + t.id) ? ' done' : '');
    el.id = 'nav-' + t.id;
    el.innerHTML = `
      <span class="nav-icon">${t.icon}</span>
      <span>${t.title}</span>
      ${completedTopics.has(course.id + ':' + t.id) ? '<span class="nav-check">✓</span>' : ''}
    `;
    el.onclick = () => loadTopic(i);
    nav.appendChild(el);
  });
}

// Alias used in a few legacy spots
function buildSidebar() { buildSidebarCourses(); }


// ════════════════════════════════════════════════
// PERSIST progress
// ════════════════════════════════════════════════
function saveProgress() {
  localStorage.setItem('cp_completed', JSON.stringify([...completedTopics]));
  localStorage.setItem('cp_quiz_stats', JSON.stringify({streak:quizStreak,total:totalQuizzes}));
  if (AuthAPI.isLoggedIn()) { AuthAPI.currentUser.completed=[...completedTopics]; AuthAPI._persist(); }
}

function highlightSidebar(id) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById('nav-' + id);
  if (el) el.classList.add('active');
}

// ════════════════════════════════════════════════
// HOME GRID
// ════════════════════════════════════════════════
function buildHomeGrid() {
  const cg = document.getElementById('home-courses-grid');
  cg.innerHTML = '<div class="section-heading">All Courses</div>';

  const grid = document.createElement('div');
  grid.className = 'home-courses-grid';

  ALL_COURSES.forEach((course, i) => {
    const done  = course.topics.filter(t => completedTopics.has(course.id + ':' + t.id)).length;
    const total = course.topics.length;
    const pct   = Math.round((done / total) * 100);

    const card = document.createElement('div');
    card.className = 'home-course-card' + (i === currentCourseIdx ? ' active-course' : '');
    card.style.setProperty('--course-color', course.color);

    card.innerHTML = `
      <div class="hcc-top">
        <div class="hcc-icon">${course.icon}</div>
        <div class="hcc-info">
          <div class="hcc-name">${course.label}</div>
          <div class="hcc-meta">${total} topics</div>
        </div>
        <div class="hcc-pct" style="color:var(--course-color)">${pct}%</div>
      </div>
      <div class="hcc-desc">${course.description}</div>
      <div class="hcc-bar">
        <div class="hcc-bar-fill" style="width:${pct}%;background:var(--course-color)"></div>
      </div>
      <div class="hcc-topics">
        ${course.topics.map((t, ti) => {
          const isDone = completedTopics.has(course.id + ':' + t.id);
          return `<span class="hcc-pill ${isDone ? 'done' : ''}"
            onclick="event.stopPropagation(); currentCourseIdx=${i}; loadTopic(${ti})">
            ${t.icon} ${t.title}${isDone ? ' ✓' : ''}
          </span>`;
        }).join('')}
      </div>
      <button class="hcc-btn" style="background:var(--course-color)">
        ${done === 0 ? 'Start Course \u2192' : done === total ? '\u2713 Review Course' : 'Continue (' + done + '/' + total + ') \u2192'}
      </button>
    `;

    card.querySelector('.hcc-btn').onclick = (e) => {
      e.stopPropagation();
      switchCourse(i);
      loadTopic(0);
    };
    card.onclick = () => { switchCourse(i); loadTopic(0); };
    grid.appendChild(card);
  });

  cg.appendChild(grid);

  const tg = document.getElementById('home-grid');
  if (tg) tg.innerHTML = '';
}

// ════════════════════════════════════════════════
// PAGE SWITCHING
// ════════════════════════════════════════════════
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('page-' + name);
  if (pg) pg.classList.add('active');
  if (name === 'badges')  BadgesAPI.renderBadges();
  if (name === 'profile') renderProfilePage();
}

function gotoHome() {
  buildSidebarCourses();
  buildHomeGrid();
  showPage('home');
}

// ════════════════════════════════════════════════
// TOPIC
// ════════════════════════════════════════════════
function loadTopic(idx) {
  const topics = currentTopics();
  if (idx < 0 || idx >= topics.length) return;
  currentTopicIdx = idx;
  const t      = topics[idx];
  const course = currentCourse();

  document.getElementById('topic-title').textContent         = t.icon + ' ' + t.title;
  document.getElementById('topic-meta').textContent          = t.meta;
  document.getElementById('breadcrumb-title').textContent    = t.title;
  document.getElementById('breadcrumb-course').textContent   = course.label;
  document.getElementById('topic-content').innerHTML         = t.content;

  const key   = course.id + ':' + t.id;
  const badge = document.getElementById('done-badge');
  if (completedTopics.has(key)) badge.classList.remove('hidden');
  else badge.classList.add('hidden');

  const nextBtn = document.getElementById('btn-next-topic');
  nextBtn.textContent = idx < topics.length - 1 ? 'Next Topic →' : 'All Topics Done!';

  buildSidebarTopics();
  highlightSidebar(t.id);
  showPage('learn');
}

function nextTopic() {
  if (currentTopicIdx < currentTopics().length - 1) {
    loadTopic(currentTopicIdx + 1);
  } else {
    gotoHome();
  }
}

// ════════════════════════════════════════════════
// QUIZ GAME
// ════════════════════════════════════════════════
function startQuizGame() {
  const t      = currentTopics()[currentTopicIdx];
  const course = currentCourse();

  let pool   = [...t.questions];
  const extras = ALL_QUESTIONS
    .filter(q => q.topicId !== t.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.max(0, 10 - pool.length));
  pool = pool.concat(extras);
  quizQuestions = pool.sort(() => Math.random() - 0.5).slice(0, 10);

  quizIdx   = 0;
  quizScore = 0;
  answered  = false;

  document.getElementById('hud-topic-lbl').textContent   = t.icon + ' ' + t.title;
  document.getElementById('g-qtotal').textContent        = quizQuestions.length;
  document.getElementById('hud-score-val').textContent   = '0';
  document.getElementById('game-result').classList.add('hidden');
  document.getElementById('question-card').style.display = 'block';
  document.getElementById('quiz-game').classList.remove('hidden');

  if (window.RaceScene) { RaceScene.start(); RaceScene.setSpeed(70); RaceScene.setProgress(0); }
  renderQuestion();
}

function quitQuiz() {
  if (window.RaceScene) RaceScene.stop();
  document.getElementById('quiz-game').classList.add('hidden');
  showPage('learn');
}

function renderQuestion() {
  if (quizIdx >= quizQuestions.length) { showGameResult(); return; }

  const q  = quizQuestions[quizIdx];
  answered = false;

  document.getElementById('g-qnum').textContent         = quizIdx + 1;
  document.getElementById('hud-score-val').textContent  = quizScore;
  document.getElementById('q-text').textContent         = q.q;
  document.getElementById('q-feedback').className       = 'hidden';
  document.getElementById('q-code-hint').className      = 'hidden';
  document.getElementById('btn-next-q').classList.add('hidden');

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn       = document.createElement('button');
    btn.className   = 'opt-btn';
    btn.textContent = String.fromCharCode(65 + i) + '. ' + opt;
    btn.onclick     = () => selectAnswer(i);
    grid.appendChild(btn);
  });

  const pct = (quizIdx / quizQuestions.length) * 100;
  if (window.RaceScene) RaceScene.setProgress(pct);
}

function selectAnswer(chosen) {
  if (answered) return;
  answered = true;

  const q       = quizQuestions[quizIdx];
  const correct = chosen === q.ans;
  const btns    = document.querySelectorAll('.opt-btn');

  btns.forEach(b => b.disabled = true);
  btns[q.ans].classList.add('correct');
  if (!correct) btns[chosen].classList.add('wrong');

  const fb    = document.getElementById('q-feedback');
  fb.className    = correct ? 'correct' : 'wrong';
  fb.textContent  = correct
    ? '✓ Correct! ' + (q.hint || '')
    : '✗ Wrong. Correct: ' + q.opts[q.ans] + (q.hint ? ' — ' + q.hint : '');

  if (q.code) {
    document.getElementById('q-code-pre').textContent = q.code;
    document.getElementById('q-code-hint').className  = '';
  }

  if (correct) {
    quizScore++;
    if (window.RaceScene) RaceScene.setSpeed(70 + quizScore * 12);
  } else {
    if (window.RaceScene) { RaceScene.setSpeed(30); RaceScene.triggerPolice(3); }
    showPoliceAlert();
  }

  document.getElementById('btn-next-q').classList.remove('hidden');
}

function nextQuestion() { quizIdx++; renderQuestion(); }

function showPoliceAlert() {
  const el = document.getElementById('police-alert');
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2600);
}

function showGameResult() {
  document.getElementById('question-card').style.display = 'none';

  const total  = quizQuestions.length;
  const pct    = Math.round((quizScore / total) * 100);
  const t      = currentTopics()[currentTopicIdx];
  const course = currentCourse();
  const key    = course.id + ':' + t.id;

  document.getElementById('result-score-big').textContent = quizScore + ' / ' + total;
  document.getElementById('result-icon').textContent      = pct >= 80 ? '🏆' : pct >= 60 ? '🥈' : '🏎️';
  document.getElementById('result-heading').textContent   = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good Job!' : 'Keep Going!';
  document.getElementById('result-msg-text').textContent  = pct >= 80
    ? `You scored ${pct}%. Topic mastered! Full speed ahead! 🚀`
    : pct >= 60
    ? `You scored ${pct}%. Solid understanding. Review a few concepts and retry.`
    : `You scored ${pct}%. Don't give up — review the topic and try again.`;

  if (pct >= 60) {
    completedTopics.add(key);
    saveProgress();
    buildSidebarTopics();
    buildHomeGrid();
    const badge = document.getElementById('done-badge');
    if (badge) badge.classList.remove('hidden');
  }

  // Badge tracking
  totalQuizzes++;
  if (pct >= 80) quizStreak++; else quizStreak = 0;
  saveProgress();

  const newBadges = BadgesAPI.checkBadges(quizScore, total, course.id, completedTopics, quizStreak, totalQuizzes);
  const badgeEl   = document.getElementById('result-badge-earned');
  if (newBadges.length > 0) {
    badgeEl.classList.remove('hidden');
    badgeEl.textContent = '🏅 Badges: ' + newBadges.map(b=>b.icon+' '+b.name).join(', ');
    newBadges.forEach((b,i) => setTimeout(()=>BadgesAPI.showToast(b), i*1200));
  } else if (badgeEl) {
    badgeEl.classList.add('hidden');
  }

  if (window.RaceScene) { RaceScene.setProgress(100); RaceScene.setSpeed(pct >= 80 ? 180 : 50); }
  document.getElementById('game-result').classList.remove('hidden');
}

function retryQuiz() {
  document.getElementById('game-result').classList.add('hidden');
  document.getElementById('question-card').style.display = 'block';
  startQuizGame();
}

// ════════════════════════════════════════════════
// MULTI-LANGUAGE COMPILER
// ════════════════════════════════════════════════
const LANG_CONFIG = {
  c: {
    label: 'C', file: 'main.c', pistonLang: 'c', version: '*',
    default: `#include <stdio.h>

int main() {
    printf("Hello from Code Paglu!\\n");
    printf("You're learning C.\\n");
    return 0;
}`,
    templates: {
      'Hello World': `#include <stdio.h>\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
      'Arrays': `#include <stdio.h>\nint main() {\n    int arr[] = {5,2,8,1,9,3};\n    int n = 6;\n    // Bubble sort\n    for(int i=0;i<n-1;i++)\n        for(int j=0;j<n-1-i;j++)\n            if(arr[j]>arr[j+1]){int t=arr[j];arr[j]=arr[j+1];arr[j+1]=t;}\n    for(int i=0;i<n;i++) printf("%d ",arr[i]);\n    return 0;\n}`,
      'Pointers': `#include <stdio.h>\nint main() {\n    int x = 42;\n    int *p = &x;\n    printf("Value: %d\\n", *p);\n    printf("Address: %p\\n", p);\n    *p = 100;\n    printf("Modified: %d\\n", x);\n    return 0;\n}`,
      'Linked List': `#include <stdio.h>\n#include <stdlib.h>\nstruct Node { int data; struct Node *next; };\nvoid print(struct Node *h){while(h){printf("%d->",h->data);h=h->next;}printf("NULL\\n");}\nint main(){\n    struct Node *h=NULL,*n;\n    for(int v=1;v<=5;v++){\n        n=malloc(sizeof(struct Node));n->data=v;n->next=h;h=n;\n    }\n    print(h);\n    return 0;\n}`
    }
  },
  cpp: {
    label: 'C++', file: 'main.cpp', pistonLang: 'c++', version: '*',
    default: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    cout << "Hello from Code Paglu!" << endl;
    
    vector<int> v = {3, 1, 4, 1, 5, 9, 2, 6};
    sort(v.begin(), v.end());
    
    for (int x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
    templates: {
      'Hello World': `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}`,
      'Classes': `#include <iostream>\nusing namespace std;\nclass Car {\n    string brand;\n    int speed;\npublic:\n    Car(string b, int s): brand(b), speed(s){}\n    void show(){ cout << brand << " at " << speed << " km/h" << endl; }\n};\nint main(){\n    Car c("Ferrari", 300);\n    c.show();\n    return 0;\n}`,
      'STL Vector': `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main(){\n    vector<int> v={5,2,8,1,9};\n    sort(v.begin(),v.end());\n    for(int x:v) cout<<x<<" ";\n    cout<<endl;\n    return 0;\n}`,
      'Templates': `#include <iostream>\nusing namespace std;\ntemplate<typename T>\nT maxVal(T a, T b){ return a>b?a:b; }\nint main(){\n    cout<<maxVal(3,7)<<endl;\n    cout<<maxVal(3.5,2.1)<<endl;\n    cout<<maxVal('a','z')<<endl;\n}`
    }
  },
  python: {
    label: 'Python', file: 'main.py', pistonLang: 'python', version: '*',
    default: `print("Hello from Code Paglu!")

# Python is amazing for data and automation
numbers = [5, 2, 8, 1, 9, 3]
numbers.sort()
print("Sorted:", numbers)

squares = [x**2 for x in range(1, 6)]
print("Squares:", squares)`,
    templates: {
      'Hello World': `print("Hello, World!")`,
      'Functions': `def greet(name="World"):\n    return f"Hello, {name}!"\n\nprint(greet())\nprint(greet("Paglu"))`,
      'Classes': `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} says hi!"\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} says Woof!"\n\ndog = Dog("Rex")\nprint(dog.speak())`,
      'List Comprehension': `squares = [x**2 for x in range(10)]\nevens   = [x for x in range(20) if x%2==0]\nprint(squares)\nprint(evens)`,
      'Fibonacci': `def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        print(a, end=' ')\n        a, b = b, a+b\n\nfib(10)`
    }
  },
  javascript: {
    label: 'JavaScript', file: 'main.js', pistonLang: 'javascript', version: '*',
    default: `console.log("Hello from Code Paglu!");

const numbers = [5, 2, 8, 1, 9, 3];
numbers.sort((a, b) => a - b);
console.log("Sorted:", numbers);

const squares = numbers.map(x => x ** 2);
console.log("Squares:", squares);

// Async example
const delay = ms => new Promise(res => setTimeout(res, ms));
(async () => {
    await delay(100);
    console.log("Async done!");
})();`,
    templates: {
      'Hello World': `console.log("Hello, World!");`,
      'Arrow Functions': `const add = (a, b) => a + b;\nconst square = x => x ** 2;\nconst greet = (name = "World") => \`Hello, \${name}!\`;\n\nconsole.log(add(3, 4));\nconsole.log(square(5));\nconsole.log(greet("Paglu"));`,
      'Classes': `class Animal {\n    constructor(name) { this.name = name; }\n    speak() { return \`\${this.name} says hi!\`; }\n}\n\nclass Dog extends Animal {\n    speak() { return \`\${this.name} barks!\`; }\n}\n\nconst dog = new Dog("Rex");\nconsole.log(dog.speak());`,
      'Promises': `const wait = ms => new Promise(resolve => setTimeout(resolve, ms));\n\nasync function main() {\n    console.log("Start");\n    await wait(100);\n    console.log("After 100ms");\n    const result = await Promise.all([wait(50), wait(80)]);\n    console.log("Both done!");\n}\n\nmain();`,
      'Array Methods': `const nums = [1,2,3,4,5,6,7,8,9,10];\nconst evens   = nums.filter(x => x % 2 === 0);\nconst doubled = evens.map(x => x * 2);\nconst sum     = doubled.reduce((a,b) => a+b, 0);\nconsole.log(evens, doubled, sum);`
    }
  },
  go: {
    label: 'Go', file: 'main.go', pistonLang: 'go', version: '*',
    default: `package main

import (
    "fmt"
    "sort"
)

func main() {
    fmt.Println("Hello from Code Paglu!")
    
    nums := []int{5, 2, 8, 1, 9, 3}
    sort.Ints(nums)
    fmt.Println("Sorted:", nums)
    
    result, err := divide(10.0, 3.0)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("10 / 3 = %.4f\\n", result)
    }
}

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}`,
    templates: {
      'Hello World': `package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Hello, World!")\n}`,
      'Goroutines': `package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc worker(id int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    fmt.Printf("Worker %d done\\n", id)\n}\nfunc main() {\n    var wg sync.WaitGroup\n    for i := 1; i <= 5; i++ {\n        wg.Add(1)\n        go worker(i, &wg)\n    }\n    wg.Wait()\n    fmt.Println("All workers done!")\n}`,
      'Channels': `package main\nimport "fmt"\nfunc sum(nums []int, ch chan int) {\n    total := 0\n    for _, n := range nums { total += n }\n    ch <- total\n}\nfunc main() {\n    nums := []int{1,2,3,4,5,6,7,8,9,10}\n    ch   := make(chan int)\n    go sum(nums[:5], ch)\n    go sum(nums[5:], ch)\n    a, b := <-ch, <-ch\n    fmt.Println("Sum:", a+b)\n}`,
      'Structs': `package main\nimport "fmt"\ntype Person struct {\n    Name string\n    Age  int\n}\nfunc (p Person) Greet() string {\n    return fmt.Sprintf("Hi, I'm %s, %d years old", p.Name, p.Age)\n}\nfunc main() {\n    p := Person{"Alice", 25}\n    fmt.Println(p.Greet())\n}`
    }
  }
};

function switchLanguage(lang) {
  currentLang = lang;
  const cfg  = LANG_CONFIG[lang];
  if (!cfg) return;

  document.getElementById('file-tab-label').textContent = cfg.file;

  // Rebuild template dropdown
  const sel = document.getElementById('template-select');
  sel.innerHTML = '<option value="">Load template...</option>';
  Object.keys(cfg.templates).forEach(name => {
    const opt   = document.createElement('option');
    opt.value   = name;
    opt.textContent = name;
    sel.appendChild(opt);
  });

  // Set default code
  const editor = document.getElementById('code-editor');
  editor.value = cfg.default;
  updateLineNumbers();
}

function loadTemplate(name) {
  if (!name) return;
  const cfg = LANG_CONFIG[currentLang];
  if (cfg && cfg.templates[name]) {
    document.getElementById('code-editor').value = cfg.templates[name];
    updateLineNumbers();
  }
  document.getElementById('template-select').value = '';
}

async function runCode() {
  const code = document.getElementById('code-editor').value;
  const out  = document.getElementById('output-display');
  const cfg  = LANG_CONFIG[currentLang];
  out.style.color   = '#888';
  out.textContent   = `Compiling ${cfg.label}...`;

  try {
    const res = await fetch('https://emkc.org/api/v2/piston/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: cfg.pistonLang,
        version: cfg.version,
        files: [{ name: cfg.file, content: code }],
        stdin: '',
        compile_timeout: 10000,
        run_timeout: 5000
      })
    });

    if (!res.ok) throw new Error('API error ' + res.status);
    const data = await res.json();
    let output = '';

    if (data.compile?.stderr) {
      output += 'Compile error:\n' + data.compile.stderr + '\n';
      out.style.color = '#cc3333';
    }
    if (data.run?.stdout) { output += data.run.stdout; out.style.color = '#333'; }
    if (data.run?.stderr) { output += '\nRuntime error:\n' + data.run.stderr; out.style.color = '#cc3333'; }
    if (!output) output = '(no output)';

    if (data.run?.stdout && !data.compile?.stderr && !data.run?.stderr) {
      out.style.color = '#1a8c3a';
      output = '✓ Success\n\n' + output;
    }

    out.textContent = output;
  } catch {
    out.style.color = '#888';
    out.textContent = '[No internet or API unavailable]\nConnect to the internet to run code live.';
  }
}

function clearOutput() {
  const out = document.getElementById('output-display');
  out.textContent   = '// Output cleared.';
  out.style.color   = '#999';
}

function handleTab(e) {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  const ta = e.target;
  const s  = ta.selectionStart;
  ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd);
  ta.selectionStart = ta.selectionEnd = s + 4;
  updateLineNumbers();
}

function updateLineNumbers() {
  const ta    = document.getElementById('code-editor');
  const lines = ta.value.split('\n').length;
  document.getElementById('line-numbers').textContent =
    Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

// Keyboard shortcut: Ctrl+Enter = run
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'Enter') {
    if (document.getElementById('page-compiler').classList.contains('active')) runCode();
  }
});