// npx vite

import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';



// const models = [
//     "/assets/hydrant/scene.gltf",
//     "/assets/moto/scene.gltf",
//     "/assets/shop/scene.gltf",
//     "/assets/stairs/scene.gltf",
//     "/assets/stairs/scene.gltf",
//     "/assets/tl/scene.gltf"
// ];

// const loader = new GLTFLoader();

// const loadedModels = [];

// models.forEach((path) => {

//     loader.load(path, (gltf) => {

//         loadedModels.push(gltf.scene);

//         console.log('Loaded:', path);

//         if (loadedModels.length === models.length) {

//             displayModels();

//         }

//     });

// });




// const material = new THREE.MeshBasicMaterial({ 
//   color: 0x00ff00,
//   roughness: 0.5 
// });

// const plane = new THREE.Mesh(
//   new THREE.PlaneGeometry(1, 1), 
// );

// new THREE.Mesh(plane, material);

// Place slightly in front of the camera (-Z is forward in Three.js)
// plane.position.set(0, 0, -2);
// camera.add();




// const randomIndex = Math.floor(Math.random() * models.length);
// const selectedModel = models[randomIndex];


// 1. Scene, Camera, Renderer, and Fog
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0f);
scene.fog = new THREE.FogExp2(0x0a0a0f, 0.035);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const objectArray = [
    new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshStandardMaterial({ color: 0xff00ff })
    ),
    new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x00ffff })
    ),
    new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.2, 16, 32),
        new THREE.MeshStandardMaterial({ color: 0xa2ff00 })
    )
];

// 2. First-Person Controls Setup
const controls = new PointerLockControls(camera, document.body);
document.addEventListener('click', () => controls.lock());

const keys = { KeyW: false, KeyA: false, KeyS: false, KeyD: false };
document.addEventListener('keydown', (e) => { if (e.code in keys) keys[e.code] = true; });
document.addEventListener('keyup', (e) => { if (e.code in keys) keys[e.code] = false; });

// 3. Shared Geometries & Materials



const CHUNK_LENGTH = 20;
const HALL_WIDTH = 6;
const HALL_HEIGHT = 4;
const NUM_CHUNKS = 8; // Covers both front and back of the player
const PLAYER_RADIUS = 0.6;

const floorGeo = new THREE.PlaneGeometry(HALL_WIDTH, CHUNK_LENGTH);
const wallGeo = new THREE.PlaneGeometry(CHUNK_LENGTH, HALL_HEIGHT);
const trimGeo = new THREE.BoxGeometry(0.2, HALL_HEIGHT, 0.2);

const wallMat = new THREE.MeshStandardMaterial({ color: 0x333842, roughness: 0.8 });
const floorMat = new THREE.MeshStandardMaterial({ color: 0x1e2229, roughness: 0.5 });
const trimMat = new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x004433 });

function createHallwayChunk() {
  const chunk = new THREE.Group();

  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  chunk.add(floor);

  const ceiling = new THREE.Mesh(floorGeo, wallMat);
  ceiling.position.y = HALL_HEIGHT;
  ceiling.rotation.x = Math.PI / 2;
  chunk.add(ceiling);

  const leftWall = new THREE.Mesh(wallGeo, wallMat);
  leftWall.position.set(-HALL_WIDTH / 2, HALL_HEIGHT / 2, 0);
  leftWall.rotation.y = Math.PI / 2;
  chunk.add(leftWall);

  const rightWall = new THREE.Mesh(wallGeo, wallMat);
  rightWall.position.set(HALL_WIDTH / 2, HALL_HEIGHT / 2, 0);
  rightWall.rotation.y = -Math.PI / 2;
  chunk.add(rightWall);

  const leftPillar = new THREE.Mesh(trimGeo, trimMat);
  leftPillar.position.set(-HALL_WIDTH / 2 + 0.1, HALL_HEIGHT / 2, 0);
  chunk.add(leftPillar);

  const rightPillar = new THREE.Mesh(trimGeo, trimMat);
  rightPillar.position.set(HALL_WIDTH / 2 - 0.1, HALL_HEIGHT / 2, 0);
  chunk.add(rightPillar);

  const light = new THREE.PointLight(0xffffff, 15, 25);
  light.position.set(0, HALL_HEIGHT - 0.5, 0);
  chunk.add(light);

  return chunk;
}

// 4. Initialize Chunk Pool (2 behind, 6 ahead)
const chunks = [];
for (let i = 0; i < NUM_CHUNKS; i++) {
  const chunk = createHallwayChunk();
  chunk.position.z = (2 - i) * CHUNK_LENGTH;
  scene.add(chunk);
  chunks.push(chunk);
}

// 5. Movement, Collision, and Bidirectional Recycling Loop


const clock = new THREE.Clock();
const MOVE_SPEED = 8;
const TOTAL_POOL_LENGTH = NUM_CHUNKS * CHUNK_LENGTH;
const HALF_POOL = TOTAL_POOL_LENGTH / 2;

function displayModels() {

    loadedModels.forEach((model, index) => {

        const object = model.clone();

        object.position.set(0, 0, -index * 3 - 3);

        scene.add(object);

    });

}


function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.1);

  if (controls.isLocked) {
    const forward = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);
    const right = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);

    controls.moveForward(forward * MOVE_SPEED * delta);
    controls.moveRight(right * MOVE_SPEED * delta);

    // Clamp player inside the left and right walls
    const maxX = HALL_WIDTH / 2 - PLAYER_RADIUS;
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -maxX, maxX);
  }

  // Bidirectional Leapfrogging (works whether walking forward or backward)
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const distFromPlayer = chunk.position.z - camera.position.z;

    if (distFromPlayer > HALF_POOL) {
      chunk.position.z -= TOTAL_POOL_LENGTH;
    } else if (distFromPlayer < -HALF_POOL) {
      chunk.position.z += TOTAL_POOL_LENGTH;
    }
  }

  // Origin Shifting: Prevent floating-point jitter if player walks very far
  if (Math.abs(camera.position.z) > 1000) {
    const offset = Math.trunc(camera.position.z / CHUNK_LENGTH) * CHUNK_LENGTH;
    camera.position.z -= offset;
    for (let i = 0; i < chunks.length; i++) {
      chunks[i].position.z -= offset;
    }
  }

  renderer.render(scene, camera);
}



animate();
