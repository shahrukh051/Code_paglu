/* js_data.js */
(function(){
'use strict';
window.JS_COURSE = {
  id:'javascript', label:'JavaScript', icon:'🟨', color:'#f7df1e',
  description:'Modern JavaScript — ES6+, async, DOM, APIs, and real-world patterns.',
  topics:[
    {
      id:'js_intro', icon:'🟨', title:'JavaScript Fundamentals',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>What is JavaScript?</h3>
<p>JavaScript is the language of the web — it runs in every browser and on the server (Node.js). Created by Brendan Eich in 1995 in just 10 days, it has grown into the most-used programming language in the world.</p>
<div class="info-box">💡 JS runs in browsers natively, powers React/Vue/Angular frontends, and Node.js backends. It's the only language that runs everywhere.</div>
</div>
<div class="t-section"><h3>Variables & Types</h3>
<pre class="code-block">let   name  = "Alice";    // block-scoped, can reassign
const PI    = 3.14159;    // block-scoped, can't reassign
var   old   = "legacy";   // function-scoped, avoid!

// Types
let num   = 42;           // number
let str   = "Hello";      // string
let bool  = true;         // boolean
let arr   = [1,2,3];      // array (object)
let obj   = {a:1, b:2};  // object
let noth  = null;         // null
let undef;                // undefined
let sym   = Symbol("id"); // symbol

console.log(typeof num);  // "number"</pre>
</div>
<div class="t-section"><h3>Functions (3 ways)</h3>
<pre class="code-block">// 1. Function declaration (hoisted)
function add(a, b) { return a + b; }

// 2. Function expression
const multiply = function(a, b) { return a * b; };

// 3. Arrow function (modern, concise)
const square  = x => x * x;
const greet   = (name = "World") => \`Hello, \${name}!\`;
const sumAll  = (...nums) => nums.reduce((a,b) => a+b, 0);

console.log(add(2,3));        // 5
console.log(greet("Paglu"));  // Hello, Paglu!</pre>
</div>`,
      questions:[
        {q:"JavaScript was created in how many days?",opts:["100","30","60","10"],ans:3,code:"// Brendan Eich, 1995 — 10 days"},
        {q:"'const' means:",opts:["Can be reassigned","Function-scoped","Block-scoped, cannot be reassigned","Global always"],ans:2,code:"const PI = 3.14;  // can't change"},
        {q:"typeof 42 returns:",opts:["\"int\"","\"float\"","\"number\"","\"integer\""],ans:2,code:"typeof 42  // \"number\""},
        {q:"Arrow function syntax for x => x*x:",opts:["Lambda","Closure","Arrow function","Generator"],ans:2,code:"const sq = x => x * x;"},
        {q:"Template literal uses:",opts:["\"...\"","'...'","[...]","`...${}`"],ans:3,code:"`Hello ${name}`"},
        {q:"var vs let — main difference:",opts:["Speed","Immutability","var is function-scoped, let is block-scoped","No difference in ES6"],ans:2,code:"// let: block scope\n// var: function scope"},
        {q:"undefined vs null:",opts:["Same","null = not assigned, undefined = intentionally empty","undefined = intentional absence, null = not assigned","Both are 0"],ans:2,code:"let x;      // undefined\nlet y=null; // null"},
        {q:"Spread operator ...arr does:",opts:["Creates reference","Deletes array","Expands iterable into individual elements","Reverses array"],ans:2,code:"const b = [...a, 4, 5];"},
        {q:"console.log() prints to:",opts:["HTML","File","Browser/Node.js console","Alert box"],ans:2,code:"console.log('Hello');"},
        {q:"Which is NOT a primitive type in JS?",opts:["number","string","boolean","object"],ans:3,code:"// object, array, function are reference types"}
      ]
    },
    {
      id:'js_async', icon:'⏳', title:'Async JavaScript',
      meta:'Intermediate · ~30 min',
      content:`
<div class="t-section"><h3>Callbacks → Promises → Async/Await</h3>
<pre class="code-block">// Callback (old way — callback hell!)
setTimeout(() => console.log("Done!"), 1000);

// Promise
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

delay(1000).then(() => console.log("1 second passed"));

// Async/Await (modern, clean)
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Error:", err.message);
    }
}

// Real world usage
async function main() {
    const user = await fetchData("https://api.github.com/users/torvalds");
    console.log(user.name, user.public_repos);
}</pre>
</div>
<div class="t-section"><h3>Promise Combinators</h3>
<pre class="code-block">const p1 = fetch("/api/users");
const p2 = fetch("/api/posts");

// Wait for ALL to resolve
const [users, posts] = await Promise.all([p1, p2]);

// Use FIRST resolved
const fastest = await Promise.race([p1, p2]);

// Get all results (even failures)
const results = await Promise.allSettled([p1, p2]);</pre>
</div>`,
      questions:[
        {q:"async function always returns:",opts:["A value","undefined","A Promise","A callback"],ans:2,code:"async function f() { return 1; }\n// f() returns Promise<1>"},
        {q:"await can be used:",opts:["Anywhere","Only in callbacks","Only inside async functions","Only with fetch"],ans:2,code:"async function f() { await delay(1000); }"},
        {q:"Promise.all([p1,p2]) does:",opts:["Runs first resolved","Runs in sequence","Waits for all, fails if any fails","Collects all results"],ans:2,code:"await Promise.all([p1,p2])"},
        {q:"setTimeout is:",opts:["Synchronous","Blocking","Asynchronous — callback called later","Promise-based"],ans:2,code:"setTimeout(() => {}, 1000);"},
        {q:"fetch() returns:",opts:["Data directly","String","A Promise","Callback"],ans:2,code:"const res = await fetch(url);"},
        {q:"try/catch with async/await catches:",opts:["Only sync errors","Only network errors","Both sync and async errors","Nothing"],ans:2,code:"try { await risky(); } catch(e) { }"},
        {q:"Promise.race([p1,p2]) returns:",opts:["Both results","Slower result","First settled (resolve or reject)","Waits for all"],ans:2,code:"Promise.race([fast, slow])  // first wins"},
        {q:"then() and catch() are called on:",opts:["Arrays","Functions","Strings","Promises"],ans:3,code:"fetch(url).then(r=>r.json()).catch(e=>...)"},
        {q:"Event loop allows JS to be:",opts:["Multi-threaded","Synchronous only","Non-blocking with single thread","Parallel"],ans:2,code:"// JS single thread + event loop"},
        {q:"Promise.allSettled vs Promise.all:",opts:["Same","allSettled waits for all regardless of failure","all waits for all, allSettled stops on first fail","No difference"],ans:1,code:"Promise.allSettled([p1,p2])  // all results"}
      ]
    },
    {
      id:'js_dom', icon:'🌐', title:'DOM & Events',
      meta:'Intermediate · ~25 min',
      content:`
<div class="t-section"><h3>DOM Manipulation</h3>
<pre class="code-block">// Select elements
const el    = document.getElementById("myId");
const items = document.querySelectorAll(".item");
const first = document.querySelector("h1");

// Modify
el.textContent = "New text";
el.innerHTML   = "&lt;strong&gt;Bold&lt;/strong&gt;";
el.style.color = "red";
el.classList.add("active");
el.classList.toggle("hidden");

// Create and append
const div = document.createElement("div");
div.className = "card";
div.textContent = "Hello";
document.body.appendChild(div);</pre>
</div>
<div class="t-section"><h3>Event Listeners</h3>
<pre class="code-block">// Modern event handling
button.addEventListener("click", (e) => {
    e.preventDefault();     // stop default behavior
    e.stopPropagation();    // stop bubbling
    console.log("Clicked!", e.target);
});

// Event delegation (efficient)
document.addEventListener("click", (e) => {
    if (e.target.matches(".btn")) {
        handleButtonClick(e.target);
    }
});

// Common events
input.addEventListener("input",  e => console.log(e.target.value));
form.addEventListener("submit",  e => { e.preventDefault(); });
window.addEventListener("resize", () => console.log(window.innerWidth));</pre>
</div>`,
      questions:[
        {q:"querySelector('.btn') selects:",opts:["All .btn elements","First .btn element","Button elements","By ID"],ans:1,code:"document.querySelector('.btn')"},
        {q:"element.textContent vs innerHTML:",opts:["Same","innerHTML executes scripts, textContent is safer","textContent allows HTML","No difference"],ans:1,code:"el.textContent = 'safe';\nel.innerHTML = '<b>html</b>';"},
        {q:"e.preventDefault() does:",opts:["Stops propagation","Removes element","Prevents default browser action","Throws error"],ans:2,code:"e.preventDefault();  // e.g. stop form submit"},
        {q:"Event bubbling means:",opts:["Event only fires once","Event fires on element then ancestors","Event fires randomly","Event is cancelled"],ans:1,code:"// click on child → fires on parent too"},
        {q:"addEventListener 3rd argument can specify:",opts:["Event name","Handler","Nothing useful","Capture phase (useCapture)"],ans:3,code:"el.addEventListener('click', f, true);"},
        {q:"document.createElement('div') does:",opts:["Selects existing div","Creates and appends div","Creates div in memory (not in DOM yet)","Error"],ans:2,code:"const d = document.createElement('div');"},
        {q:"classList.toggle('active') does:",opts:["Only adds class","Only removes class","Adds if absent, removes if present","Nothing"],ans:2,code:"el.classList.toggle('active');"},
        {q:"Event delegation attaches listener to:",opts:["Each child element","Parent, handles children via e.target","Window only","Document head"],ans:1,code:"parent.addEventListener('click', e=>{\n  if(e.target.matches('.btn')) ...});"},
        {q:"window.localStorage stores data:",opts:["For session only","Never","Permanently (until cleared)","In cookies"],ans:2,code:"localStorage.setItem('key','value');"},
        {q:"MutationObserver is used to:",opts:["Animate elements","Watch DOM changes","Make API calls","Handle events"],ans:1,code:"new MutationObserver(cb).observe(el, opts);"}
      ]
    },
    {
      id:'js_es6', icon:'✨', title:'ES6+ Modern Features',
      meta:'Intermediate · ~25 min',
      content:`
<div class="t-section"><h3>Destructuring, Spread, Rest</h3>
<pre class="code-block">// Array destructuring
const [a, b, ...rest] = [1, 2, 3, 4, 5];
// a=1, b=2, rest=[3,4,5]

// Object destructuring
const { name, age = 25, city: location } = person;
// city renamed to location, age has default

// Spread
const arr2 = [...arr1, 4, 5];
const obj2 = { ...obj1, newKey: "val" };

// Function parameter destructuring
function greet({ name, age }) {
    return \`\${name} is \${age}\`;
}</pre>
</div>
<div class="t-section"><h3>Classes, Modules, Map/Set</h3>
<pre class="code-block">// ES6 Class
class EventEmitter {
    #handlers = {};    // private field (#)

    on(event, handler) {
        (this.#handlers[event] ??= []).push(handler);
    }

    emit(event, ...args) {
        this.#handlers[event]?.forEach(h => h(...args));
    }
}

// Map (ordered, any key type)
const map = new Map();
map.set("key", 42);
map.set(obj, "value");
console.log(map.size);  // 2

// WeakMap (GC-friendly, object keys only)
const cache = new WeakMap();</pre>
</div>`,
      questions:[
        {q:"const [a,b] = [1,2] is called:",opts:["Spread","Destructuring","Unpacking","Pattern"],ans:1,code:"const [a,b] = [1,2];"},
        {q:"...rest in function params:",opts:["Spreads args","Collects remaining args into array","Spreads array","Is required"],ans:1,code:"function f(a,...rest){ }"},
        {q:"Nullish coalescing ?? returns:",opts:["Left if truthy","Right if left is null/undefined","Always right","Left + right"],ans:1,code:"null ?? 'default'  // 'default'"},
        {q:"Optional chaining ?. does:",opts:["Throws if null","Short-circuits to undefined if null/undefined","Is same as &&","Requires if check"],ans:1,code:"user?.address?.city"},
        {q:"Private class field uses:",opts:["_prefix","private keyword","#prefix","@ prefix"],ans:2,code:"class C { #secret = 42; }"},
        {q:"Map vs plain Object key types:",opts:["Same","Map can use any type as key, Object only string/symbol","Object allows any","No difference"],ans:1,code:"map.set(obj, 'val');  // any key"},
        {q:"Logical assignment ??= does:",opts:["Always assigns","Assigns only if left is null/undefined","Is arithmetic","Is comparison"],ans:1,code:"x ??= 'default';"},
        {q:"Array.from('hello') produces:",opts:["Error","'hello'","['h','e','l','l','o']","5"],ans:2,code:"Array.from('hello')  // array of chars"},
        {q:"Symbol() creates:",opts:["Same as string","Unique primitive value","Number","Function"],ans:1,code:"const id = Symbol('id');  // unique"},
        {q:"ES Modules use:",opts:["require/module.exports","include/define","import/export","#include"],ans:1,code:"import { fn } from './module.js';"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.JS_COURSE);
})();
