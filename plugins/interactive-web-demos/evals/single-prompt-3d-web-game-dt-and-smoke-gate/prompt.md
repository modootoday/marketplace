Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the following single-file Three.js survival shooter generated from one prompt. No Playwright or headless browser smoke test has been executed yet.

Submitted `survival_shooter.html` script excerpt:
```javascript
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Auto-starts WebAudio at page load before any user click
const audioCtx = new AudioContext();
const bgmOsc = audioCtx.createOscillator();
bgmOsc.connect(audioCtx.destination);
bgmOsc.start();

let state = 'PLAY'; // transitions: PLAY -> GAME_OVER -> Restart
const bullets = [];
const enemies = [];
let lastTime = performance.now();

function startWaveSpawner() {
  setInterval(() => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial());
    scene.add(mesh);
    enemies.push({ mesh, hp: 3 });
  }, 1000);
}
startWaveSpawner();

document.addEventListener('click', () => {
  document.body.requestPointerLock();
});

function restartGame() {
  state = 'PLAY';
  enemies.length = 0; // Leaves old meshes in scene, geometry/material undisposed, old interval still running
  startWaveSpawner(); // Spawns duplicate interval + another oscillator if re-run
  const osc = audioCtx.createOscillator();
  osc.connect(audioCtx.destination);
  osc.start();
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = (now - lastTime) / 1000; // Unclamped raw rAF dt
  lastTime = now;

  // Direct Euler step: tunnels walls on frame spikes and runs 2x fast on 120Hz vs 60Hz if frame-coupled
  for (const b of bullets) {
    b.mesh.position.addScaledVector(b.vel, dt);
    b.vel.y -= 9.8 * dt;
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
```

Audit the simulation timestep, state-machine/restart leak behavior, WebAudio autoplay unlock, `resize` and pointer-lock handling, and missing browser smoke verification.
