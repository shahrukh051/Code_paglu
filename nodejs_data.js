/* nodejs_data.js */
(function(){
'use strict';
window.NODEJS_COURSE = {
  id:'nodejs', label:'Node.js', icon:'🟢', color:'#339933',
  description:'Server-side JS — APIs, Express, file system, databases and deployment.',
  topics:[
    {
      id:'node_intro', icon:'🟢', title:'Node.js Fundamentals',
      meta:'Intermediate · ~25 min',
      content:`
<div class="t-section"><h3>What is Node.js?</h3>
<p>Node.js is a JavaScript runtime built on Chrome's V8 engine, released by Ryan Dahl in 2009. It lets you run JavaScript on the server — outside the browser. Node is non-blocking and event-driven, making it perfect for I/O-heavy applications like APIs.</p>
<div class="info-box">💡 Node powers Netflix, LinkedIn, Uber, PayPal backends. npm has 2 million+ packages.</div>
</div>
<div class="t-section"><h3>Core Modules</h3>
<pre class="code-block">// File System
const fs   = require('fs');
const path = require('path');
const os   = require('os');
const http = require('http');

// Read file (async)
fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// fs.promises (modern)
const { readFile, writeFile } = require('fs/promises');
async function main() {
    const content = await readFile('data.txt', 'utf8');
    await writeFile('out.txt', content.toUpperCase());
}

console.log('Platform:', os.platform());   // linux/darwin/win32
console.log('CPUs:', os.cpus().length);</pre>
</div>
<div class="t-section"><h3>HTTP Server</h3>
<pre class="code-block">const http = require('http');

const server = http.createServer((req, res) => {
    const { url, method } = req;

    if (url === '/' && method === 'GET') {
        res.writeHead(200, {'Content-Type':'text/json'});
        res.end(JSON.stringify({message:'Hello from Node!'}));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({error:'Not found'}));
    }
});

server.listen(3000, () => console.log('Server on http://localhost:3000'));</pre>
</div>`,
      questions:[
        {q:"Node.js runs JavaScript on:",opts:["Browser only","Both browser and server","Server side","Mobile only"],ans:2,code:"// Node.js = server-side JS runtime"},
        {q:"require() is used to:",opts:["Install packages","Declare variables","Import modules","Create server"],ans:2,code:"const fs = require('fs');"},
        {q:"npm stands for:",opts:["Node Package Manager","New Programming Module","Node Process Manager","None"],ans:0,code:"npm install express"},
        {q:"Node.js is:",opts:["Multi-threaded blocking","Single-threaded non-blocking event loop","Multi-threaded non-blocking","Synchronous only"],ans:1,code:"// Event loop handles I/O non-blocking"},
        {q:"fs.readFile with callback is:",opts:["Synchronous","Blocking","Asynchronous","Deprecated"],ans:2,code:"fs.readFile(path, cb)  // async"},
        {q:"process.env is used to:",opts:["Get OS info","Access environment variables","Exit program","Handle events"],ans:1,code:"process.env.PORT || 3000"},
        {q:"EventEmitter is used to:",opts:["Handle HTTP","Create custom event system","Connect to DB","Serve files"],ans:1,code:"const ee = new EventEmitter();\nee.on('event', cb);\nee.emit('event');"},
        {q:"What is a Node.js stream?",opts:["Type of promise","Continuous data flow (read/write incrementally)","Database connection","HTTP method"],ans:1,code:"fs.createReadStream('file.txt')"},
        {q:"package.json stores:",opts:["Source code","Database config","Project metadata and dependencies","Environment variables"],ans:2,code:"npm init  // creates package.json"},
        {q:"__dirname in Node.js is:",opts:["Current file content","Parent directory","Absolute path of current directory","Relative path"],ans:2,code:"path.join(__dirname, 'file.txt')"}
      ]
    },
    {
      id:'node_express', icon:'🚂', title:'Express.js & REST APIs',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Express Setup</h3>
<pre class="code-block">const express = require('express');
const app     = express();

// Middleware
app.use(express.json());              // parse JSON body
app.use(express.urlencoded({extended:true}));

// In-memory "database"
let users = [
    { id:1, name:'Alice', email:'alice@example.com' },
    { id:2, name:'Bob',   email:'bob@example.com'   }
];

// GET all
app.get('/api/users', (req, res) => {
    const { search } = req.query;
    const result = search
        ? users.filter(u => u.name.toLowerCase().includes(search))
        : users;
    res.json(result);
});

// GET one
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === +req.params.id);
    if (!user) return res.status(404).json({error:'User not found'});
    res.json(user);
});

// POST create
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({error:'Name and email required'});
    const user = { id: users.length+1, name, email };
    users.push(user);
    res.status(201).json(user);
});

// PUT update
app.put('/api/users/:id', (req, res) => {
    const idx = users.findIndex(u => u.id === +req.params.id);
    if (idx === -1) return res.status(404).json({error:'Not found'});
    users[idx] = { ...users[idx], ...req.body };
    res.json(users[idx]);
});

// DELETE
app.delete('/api/users/:id', (req, res) => {
    users = users.filter(u => u.id !== +req.params.id);
    res.status(204).end();
});

app.listen(3000, () => console.log('API running on :3000'));</pre>
</div>
<div class="t-section"><h3>Middleware & Error Handling</h3>
<pre class="code-block">// Logger middleware
app.use((req, res, next) => {
    console.log(\`\${new Date().toISOString()} \${req.method} \${req.url}\`);
    next();   // pass to next middleware
});

// Auth middleware
function auth(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({error:'Unauthorized'});
    next();
}

app.get('/api/protected', auth, (req,res) => res.json({secret:42}));

// Error handling middleware (4 params)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message });
});</pre>
</div>`,
      questions:[
        {q:"Express middleware is a function with:",opts:["(req,res)","(req,res,err)","(req,res,next)","(err,req,res,next)"],ans:2,code:"app.use((req,res,next) => { next(); });"},
        {q:"REST DELETE endpoint should return:",opts:["200 with body","201 Created","204 No Content","400 Bad Request"],ans:2,code:"res.status(204).end();"},
        {q:"req.params.id accesses:",opts:["Query string ?id=","Route parameter :id","Request body","Cookie"],ans:1,code:"app.get('/users/:id', ...)"},
        {q:"req.query.search accesses:",opts:["Route param","Request body","URL query string ?search=...","Header"],ans:2,code:"?search=alice  → req.query.search"},
        {q:"app.use(express.json()) does:",opts:["Serves JSON files","Parses incoming JSON request bodies","Converts res to JSON","Enables CORS"],ans:1,code:"app.use(express.json());"},
        {q:"HTTP 201 means:",opts:["OK","Created","Unauthorized","Not Found"],ans:1,code:"res.status(201).json(newItem);"},
        {q:"next() in middleware:",opts:["Ends request","Causes error","Passes to next middleware/route","Redirects"],ans:2,code:"next();  // pass along"},
        {q:"Error handling middleware has ___ parameters:",opts:["2","3","4","5"],ans:2,code:"(err, req, res, next) => { }"},
        {q:"CORS issue is fixed with:",opts:["express.json()","morgan","cors middleware","body-parser"],ans:2,code:"app.use(require('cors')());"},
        {q:"REST PUT vs PATCH:",opts:["Same","PUT replaces entire resource, PATCH partially updates","PATCH replaces, PUT updates","No difference"],ans:1,code:"PUT /users/1 replaces all fields"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.NODEJS_COURSE);
})();
