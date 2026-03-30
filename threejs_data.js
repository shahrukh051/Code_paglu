/* threejs_data.js */
(function(){
'use strict';
window.THREEJS_COURSE = {
  id:'threejs', label:'Three.js', icon:'🎮', color:'#049ef4',
  description:'3D on the web — scenes, meshes, lights, animation, shaders and physics.',
  topics:[
    {
      id:'three_intro', icon:'🎮', title:'Three.js Fundamentals',
      meta:'Intermediate · ~30 min',
      content:`
<div class="t-section"><h3>What is Three.js?</h3>
<p>Three.js is a JavaScript library built on WebGL that makes creating 3D graphics in the browser easy. It was created by Ricardo Cabello (mr.doob) in 2010.</p>
<div class="info-box">💡 Three.js powers product configurators, data visualizations, games, and virtual experiences on the web.</div>
</div>
<div class="t-section"><h3>The 3 Essentials</h3>
<pre class="code-block">import * as THREE from 'three';

// 1. Scene — container for all objects
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0a0a1a');

// 2. Camera — your viewpoint
const camera = new THREE.PerspectiveCamera(
    75,                                // FOV degrees
    window.innerWidth/window.innerHeight, // aspect ratio
    0.1,                               // near clip
    1000                               // far clip
);
camera.position.set(0, 2, 5);

// 3. Renderer — draws everything
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(devicePixelRatio);
document.body.appendChild(renderer.domElement);</pre>
</div>
<div class="t-section"><h3>Meshes, Lights, Animation</h3>
<pre class="code-block">// Geometry + Material = Mesh
const geo  = new THREE.BoxGeometry(1, 1, 1);
const mat  = new THREE.MeshStandardMaterial({ color: '#00f5ff', metalness:0.5, roughness:0.3 });
const cube = new THREE.Mesh(geo, mat);
scene.add(cube);

// Lights
const ambient = new THREE.AmbientLight(0xffffff, 0.4);
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
scene.add(ambient, dirLight);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();</pre>
</div>`,
      questions:[
        {q:"Three.js is built on top of:",opts:["Canvas 2D","WebSocket","SVG","WebGL"],ans:3,code:"// Three.js abstracts WebGL"},
        {q:"A Three.js scene is:",opts:["The renderer","The camera","Container for all 3D objects","A mesh"],ans:2,code:"const scene = new THREE.Scene();"},
        {q:"PerspectiveCamera first param is:",opts:["Aspect ratio","Near clip","Field of View (FOV)","Width"],ans:2,code:"new THREE.PerspectiveCamera(75, ...)"},
        {q:"A Mesh is made of:",opts:["Scene + camera","Renderer + light","Geometry + Material","Camera + light"],ans:2,code:"new THREE.Mesh(geometry, material)"},
        {q:"requestAnimationFrame is used to:",opts:["Handle events","Make HTTP request","Create render loop (~60fps)","Load textures"],ans:2,code:"requestAnimationFrame(animate);"},
        {q:"AmbientLight illuminates:",opts:["One direction","Cast shadows","All objects equally from all directions","Only meshes near it"],ans:2,code:"new THREE.AmbientLight(0xffffff, 0.4)"},
        {q:"MeshStandardMaterial supports:",opts:["No lighting","Only color","Physically based rendering (PBR) with metalness/roughness","Wireframe only"],ans:2,code:"new THREE.MeshStandardMaterial({metalness:0.5})"},
        {q:"camera.position.set(x,y,z) does:",opts:["Rotates camera","Moves camera to that position","Scales camera","Deletes camera"],ans:1,code:"camera.position.set(0, 2, 5);"},
        {q:"renderer.setPixelRatio(devicePixelRatio) prevents:",opts:["Low frame rate","Blurry rendering on retina screens","Memory leak","Shadow issues"],ans:1,code:"renderer.setPixelRatio(devicePixelRatio);"},
        {q:"OrbitControls allow:",opts:["Animate objects","Control lights","User to rotate/zoom the camera with mouse","Load GLTF files"],ans:2,code:"new OrbitControls(camera, renderer.domElement);"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.THREEJS_COURSE);
})();
