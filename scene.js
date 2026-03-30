/* ═══════════════════════════════════════════════
   scene.js  —  Ferrari Racing Game (Quiz Only)
   Three.js scene — only runs inside #quiz-game overlay
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  window.RaceScene = {
    start: startScene,
    stop: stopScene,
    setSpeed: setSpeed,
    triggerPolice: triggerPolice,
    setProgress: setProgress
  };

  let renderer, scene, camera, clock;
  let road, playerCar, policeCar;
  let laneStripes = [];
  let buildings = [];
  let exhaustPuffs = [];
  let frameId = null;

  let speed = 0, targetSpeed = 80;
  let policeChasing = false, policeCooldown = 0;
  let progress = 0;
  let initialized = false;

  // ── Start / Stop ──────────────────────────────
  function startScene() {
    if (initialized) {
      // Just resume
      if (!frameId) frameId = requestAnimationFrame(loop);
      return;
    }
    initialized = true;
    init();
  }

  function stopScene() {
    if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  }

  // ── Init ──────────────────────────────────────
  function init() {
    const canvas = document.getElementById('race-canvas');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x060610);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060610, 0.016);

    camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 300);
    camera.position.set(0, 5, 13);
    camera.lookAt(0, 1.2, 0);

    clock = new THREE.Clock();

    // Lights
    scene.add(new THREE.AmbientLight(0x221133, 1.2));
    const d = new THREE.DirectionalLight(0xffffff, 0.5);
    d.position.set(5, 10, 5);
    scene.add(d);

    buildRoad();
    buildCity();
    buildStars();
    buildFerrari();
    buildPolice();
    buildExhaust();

    window.addEventListener('resize', onResize);

    frameId = requestAnimationFrame(loop);
  }

  // ── Road ─────────────────────────────────────
  function buildRoad() {
    road = new THREE.Group();
    scene.add(road);

    // Tarmac
    const tarmac = new THREE.Mesh(
      new THREE.BoxGeometry(10, 0.1, 500),
      new THREE.MeshLambertMaterial({ color: 0x111122 })
    );
    tarmac.position.set(0, -0.05, -250);
    road.add(tarmac);

    // White edge lines
    [-5.1, 5.1].forEach(x => {
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.02, 500),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      edge.position.set(x, 0.02, -250);
      road.add(edge);
    });

    // Yellow centre dashes
    for (let i = 0; i < 80; i++) {
      const dash = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.02, 2),
        new THREE.MeshBasicMaterial({ color: 0xffcc00 })
      );
      dash.position.set(0, 0.02, -i * 6);
      road.add(dash);
      laneStripes.push(dash);
    }

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 500),
      new THREE.MeshLambertMaterial({ color: 0x050510 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.06, -250);
    road.add(ground);
  }

  // ── City ─────────────────────────────────────
  function buildCity() {
    const cols = [0x0d0d22, 0x0f0f1e, 0x111128];
    for (let i = 0; i < 50; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const h = 6 + Math.random() * 22;
      const w = 2 + Math.random() * 4;
      const d = 2 + Math.random() * 4;

      const bld = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshLambertMaterial({
          color: cols[Math.floor(Math.random() * cols.length)],
          emissive: 0x050518,
          emissiveIntensity: 0.5
        })
      );
      bld.position.set(side * (8 + Math.random() * 7), h / 2 - 0.1, -12 - i * 9);
      scene.add(bld);
      buildings.push({ mesh: bld, side });

      // Windows
      for (let r = 0; r < Math.floor(h / 1.6); r++) {
        for (let c = 0; c < 3; c++) {
          if (Math.random() > 0.35) {
            const win = new THREE.Mesh(
              new THREE.BoxGeometry(0.35, 0.35, 0.04),
              new THREE.MeshBasicMaterial({
                color: Math.random() > 0.4 ? 0xffe066 : 0x88ddff,
                transparent: true,
                opacity: 0.6 + Math.random() * 0.4
              })
            );
            win.position.set((c - 1) * 0.9, r * 1.5 - h / 2 + 1.2, d / 2 + 0.03);
            bld.add(win);
          }
        }
      }
    }
  }

  // ── Stars ────────────────────────────────────
  function buildStars() {
    const geo = new THREE.BufferGeometry();
    const v = [];
    for (let i = 0; i < 2000; i++) {
      v.push(
        (Math.random() - 0.5) * 400,
        6 + Math.random() * 100,
        -Math.random() * 400
      );
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    scene.add(new THREE.Points(geo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.8 })
    ));
  }

  // ── Ferrari ───────────────────────────────────
  // Low-poly Ferrari-inspired red sports car
  function buildFerrari() {
    playerCar = new THREE.Group();

    const RED    = new THREE.MeshPhongMaterial({ color: 0xcc0000, emissive: 0x330000, shininess: 180 });
    const DARK   = new THREE.MeshPhongMaterial({ color: 0x111111, shininess: 60 });
    const GLASS  = new THREE.MeshPhongMaterial({ color: 0x223355, transparent: true, opacity: 0.75, shininess: 200 });
    const CHROME = new THREE.MeshPhongMaterial({ color: 0xdddddd, shininess: 300 });
    const RUBBER = new THREE.MeshPhongMaterial({ color: 0x111111 });
    const LIGHT  = new THREE.MeshBasicMaterial({ color: 0xffffaa });
    const TAIL   = new THREE.MeshBasicMaterial({ color: 0xff2200 });

    // ── Body (low, wide, tapered) ──
    const bodyGeo = new THREE.BoxGeometry(1.7, 0.38, 3.4);
    const body = new THREE.Mesh(bodyGeo, RED);
    body.position.y = 0.35;
    playerCar.add(body);

    // Nose taper
    const nosGeo = new THREE.CylinderGeometry(0.0, 0.85, 0.6, 4, 1);
    const nos = new THREE.Mesh(nosGeo, RED);
    nos.rotation.x = Math.PI / 2;
    nos.position.set(0, 0.35, 1.8);
    playerCar.add(nos);

    // Hood (flat wedge)
    const hoodGeo = new THREE.BoxGeometry(1.5, 0.08, 1.0);
    const hood = new THREE.Mesh(hoodGeo, RED);
    hood.position.set(0, 0.55, 0.9);
    playerCar.add(hood);

    // Cabin
    const cabGeo = new THREE.BoxGeometry(1.1, 0.38, 1.2);
    const cab = new THREE.Mesh(cabGeo, RED);
    cab.position.set(0, 0.78, -0.2);
    playerCar.add(cab);

    // Windshield
    const windGeo = new THREE.BoxGeometry(1.0, 0.32, 0.06);
    const wind = new THREE.Mesh(windGeo, GLASS);
    wind.rotation.x = -0.35;
    wind.position.set(0, 0.88, 0.38);
    playerCar.add(wind);

    // Rear window
    const rearWin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.28, 0.06), GLASS);
    rearWin.rotation.x = 0.35;
    rearWin.position.set(0, 0.88, -0.8);
    playerCar.add(rearWin);

    // Side windows
    [-0.56, 0.56].forEach(x => {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.6), GLASS);
      sw.position.set(x, 0.88, -0.2);
      playerCar.add(sw);
    });

    // Spoiler
    const spoilerB = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.4), DARK);
    spoilerB.position.set(0, 0.88, -1.5);
    playerCar.add(spoilerB);
    const spoilerL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.3), DARK);
    spoilerL.position.set(-0.68, 0.76, -1.5);
    playerCar.add(spoilerL);
    const spoilerR = spoilerL.clone();
    spoilerR.position.x = 0.68;
    playerCar.add(spoilerR);

    // Side skirts
    [-0.86, 0.86].forEach(x => {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 2.6), DARK);
      skirt.position.set(x, 0.2, -0.1);
      playerCar.add(skirt);
    });

    // Headlights
    [-0.6, 0.6].forEach(x => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.06), LIGHT);
      hl.position.set(x, 0.38, 1.72);
      playerCar.add(hl);
      const pl = new THREE.PointLight(0xffffaa, 1.2, 14);
      pl.position.copy(hl.position);
      playerCar.add(pl);
    });

    // Taillights
    [-0.58, 0.58].forEach(x => {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.06), TAIL);
      tl.position.set(x, 0.38, -1.72);
      playerCar.add(tl);
    });

    // Diffuser
    const diff = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.3), DARK);
    diff.position.set(0, 0.18, -1.72);
    playerCar.add(diff);

    // Grille
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 0.06), DARK);
    grille.position.set(0, 0.28, 1.73);
    playerCar.add(grille);

    // Prancing horse emblem
    const emblem = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.04), CHROME);
    emblem.position.set(0, 0.44, 1.75);
    playerCar.add(emblem);

    // Wheels — low profile wide tyres
    const WHEEL_POSITIONS = [
      [-0.9, 0.22, 1.1],
      [ 0.9, 0.22, 1.1],
      [-0.9, 0.22, -1.1],
      [ 0.9, 0.22, -1.1]
    ];

    playerCar._wheels = [];
    WHEEL_POSITIONS.forEach(([x, y, z]) => {
      const wheelGrp = new THREE.Group();

      // Tyre
      const tyre = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.22, 20),
        RUBBER
      );
      tyre.rotation.z = Math.PI / 2;
      wheelGrp.add(tyre);

      // Rim
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.23, 10),
        CHROME
      );
      rim.rotation.z = Math.PI / 2;
      wheelGrp.add(rim);

      // Spokes
      for (let s = 0; s < 5; s++) {
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(0.03, 0.24, 0.04),
          CHROME
        );
        spoke.rotation.z = (s / 5) * Math.PI * 2;
        spoke.rotation.x = Math.PI / 2;
        rim.add(spoke);
      }

      wheelGrp.position.set(x, y, z);
      playerCar.add(wheelGrp);
      playerCar._wheels.push(wheelGrp);
    });

    // Brake callipers (red)
    WHEEL_POSITIONS.forEach(([x, y, z]) => {
      const cal = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.08, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xff2200 })
      );
      cal.position.set(x > 0 ? x + 0.05 : x - 0.05, y, z);
      playerCar.add(cal);
    });

    playerCar.position.set(0, 0.05, 3.5);
    scene.add(playerCar);
  }

  // ── Police Car ───────────────────────────────
  function buildPolice() {
    policeCar = new THREE.Group();

    const PBODY  = new THREE.MeshPhongMaterial({ color: 0xfafafa, shininess: 100 });
    const PBLACK = new THREE.MeshPhongMaterial({ color: 0x111111 });
    const PGLASS = new THREE.MeshPhongMaterial({ color: 0x223355, transparent: true, opacity: 0.8 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 3.2), PBODY);
    body.position.y = 0.35;
    policeCar.add(body);

    // Black door panels
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.61, 0.18, 2.0), PBLACK);
    panel.position.set(0, 0.38, 0);
    policeCar.add(panel);

    const cab2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.38, 1.3), PBODY);
    cab2.position.set(0, 0.75, -0.1);
    policeCar.add(cab2);

    const windP = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.3, 0.06), PGLASS);
    windP.rotation.x = -0.3;
    windP.position.set(0, 0.85, 0.44);
    policeCar.add(windP);

    // Siren bar
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.14, 0.35), PBLACK);
    bar.position.set(0, 1.06, -0.1);
    policeCar.add(bar);

    const sR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), new THREE.MeshBasicMaterial({ color: 0xff1111 }));
    sR.position.set(-0.3, 1.07, -0.1);
    policeCar.add(sR);

    const sB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), new THREE.MeshBasicMaterial({ color: 0x1133ff }));
    sB.position.set(0.3, 1.07, -0.1);
    policeCar.add(sB);

    policeCar._sR = sR;
    policeCar._sB = sB;

    // Wheels
    [[-0.88,0.22,1.0],[0.88,0.22,1.0],[-0.88,0.22,-1.0],[0.88,0.22,-1.0]].forEach(([x,y,z]) => {
      const w = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.2, 16),
        new THREE.MeshPhongMaterial({ color: 0x111111 })
      );
      w.rotation.z = Math.PI / 2;
      w.position.set(x, y, z);
      policeCar.add(w);
    });

    policeCar.position.set(0, 0.05, -22);
    policeCar.visible = false;
    scene.add(policeCar);
  }

  // ── Exhaust ───────────────────────────────────
  function buildExhaust() {
    for (let i = 0; i < 28; i++) {
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.07, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0x222244, transparent: true, opacity: 0 })
      );
      p.position.set(0, 0.2, 4.5 + Math.random() * 3);
      scene.add(p);
      exhaustPuffs.push({ mesh: p, life: Math.random(), maxLife: 1 + Math.random() * 0.8 });
    }
  }

  // ── Loop ─────────────────────────────────────
  function loop() {
    frameId = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t  = clock.getElapsedTime();

    speed += (targetSpeed - speed) * 0.06;

    // Move lane stripes (forward motion illusion)
    const mv = speed * dt * 0.13;
    laneStripes.forEach(d => {
      d.position.z += mv;
      if (d.position.z > 10) d.position.z -= 480;
    });

    // Ferrari body sway + road vibration
    playerCar.position.x = Math.sin(t * 0.5) * 0.06;
    playerCar.rotation.z = -Math.sin(t * 0.5) * 0.008;
    playerCar.position.y = 0.05 + Math.abs(Math.sin(t * 9)) * 0.003 * (speed / 80);

    // Spin wheels
    if (playerCar._wheels) {
      playerCar._wheels.forEach(w => {
        w.rotation.x += speed * dt * 0.22;
      });
    }

    // Exhaust puffs
    exhaustPuffs.forEach(p => {
      p.life += dt;
      if (p.life > p.maxLife) {
        p.life = 0;
        p.mesh.position.set(
          playerCar.position.x + (Math.random() - 0.5) * 0.4,
          0.22,
          4.8
        );
      }
      const f = p.life / p.maxLife;
      p.mesh.position.z += speed * dt * 0.07;
      p.mesh.position.y += dt * 0.35;
      p.mesh.position.x += (Math.random() - 0.5) * 0.02;
      p.mesh.material.opacity = (1 - f) * 0.28 * Math.min(speed / 40, 1);
      const s = 0.5 + f * 2.5;
      p.mesh.scale.set(s, s, s);
    });

    // Police chase
    if (policeChasing) {
      policeCooldown -= dt;
      policeCar.visible = true;

      policeCar.position.z += (playerCar.position.z - 7 - policeCar.position.z) * 0.07 + speed * dt * 0.13;
      policeCar.position.x += (playerCar.position.x - policeCar.position.x) * 0.05;

      // Siren flash
      const fl = Math.sin(t * 14) > 0;
      policeCar._sR.material.color.setHex(fl ? 0xff2020 : 0x440000);
      policeCar._sB.material.color.setHex(!fl ? 0x2040ff : 0x000044);

      if (policeCooldown <= 0) {
        policeChasing = false;
        policeCar.visible = false;
        policeCar.position.z = -22;
      }
    } else {
      policeCar.visible = false;
    }

    // Camera wobble during chase
    if (policeChasing) {
      camera.position.x = Math.sin(t * 22) * 0.05;
      camera.position.y = 5 + Math.sin(t * 28) * 0.04;
    } else {
      camera.position.x += (-camera.position.x) * 0.06;
      camera.position.y += (5 - camera.position.y) * 0.06;
    }
    camera.lookAt(0, 1.5, 0);

    renderer.render(scene, camera);
  }

  // ── API ───────────────────────────────────────
  function setSpeed(s) {
    targetSpeed = Math.max(0, Math.min(220, s));
  }

  function triggerPolice(dur) {
    policeChasing = true;
    policeCooldown = dur || 3.5;
    policeCar.position.set(0.6, 0.05, -8);
  }

  function setProgress(pct) {
    const fill = document.getElementById('speed-fill');
    if (fill) fill.style.width = pct + '%';
  }

  function onResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

})();