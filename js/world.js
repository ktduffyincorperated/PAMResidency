import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import FakeGlowMaterial from "/js/FakeGlowMaterial.js";

// collide pop up set up ///////////////////////////////////

const popUp = document.getElementById("interfaceOne");
const firstPop = document.getElementById("firstCollideMsg");
const closeX = document.getElementById("closeFirstX");
const closeAll = document.querySelector(".closeButtonOne");

closeX.addEventListener("click", (event) => {
  console.log("CLOSE BUTTON CLICKED");
  firstPop.style.display = "none";
  controls.unlock();
});

closeAll.addEventListener("click", (event) => {
  popUp.style.display = "none";
  controls.lock();
});

//hide
popUp.style.display = "none";
firstPop.style.display = "none";

// collide pop up set up ///////////////////////////////////

// SCENE ///////////////////////////////////

const scene = new THREE.Scene();

// CAMERA///////////////////////////////////
//set can perspective camera with fov, aspect ratio, near and far clipping planes
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

// cam pos
camera.position.set(0, 1.7, 5);

// create empty bounding box for camera to use for collision detection
const cameraBox = new THREE.Box3();

// Define the width, height, and depth of the bounding box
const cameraSize = new THREE.Vector3(0.6, 1.8, 0.6);

// Establish the initial position and size of the bounding box
cameraBox.setFromCenterAndSize(camera.position, cameraSize);

// create a helper to visualize the camera bounding box
const cameraHelper = new THREE.Box3Helper(cameraBox, 0xffff00); // Yellow wireframe

//add the helper to the scene so we can see it
scene.add(cameraHelper);
// CAMERA///////////////////////////////////

// RENDERER ///////////////////////////////////

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
// console.log("RENDERER ADDED");

// RENDERER ///////////////////////////////////

// OBJECTS ///////////////////////////////////

//fog
const fogColor = 0x110024;

scene.background = new THREE.Color(fogColor);

scene.fog = new THREE.FogExp2(fogColor, 0.8);

// ONE img plane, glow sphere, and collision sphere ///////////////////////////////////
// first img plane
const geoPLaneOne = new THREE.PlaneGeometry(1, 1);
// loader for plane one
const loaderPLaneOne = new THREE.TextureLoader();
// material for plane one
const materialPLaneOne = new THREE.MeshBasicMaterial({
  map: loaderPLaneOne.load("/assets/planeOne.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});
//create mesh for plane one and add the material and geo
const planeOne = new THREE.Mesh(geoPLaneOne, materialPLaneOne);
// Create separate geometry for the glow around plane one
const glowGeometryPlaneOne = new THREE.SphereGeometry(0.7, 32, 32);
// create the glow
const glowMaterialPLaneOne = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#c8ff00"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// combine the glow geometry and material into a mesh
const glowPlaneOne = new THREE.Mesh(glowGeometryPlaneOne, glowMaterialPLaneOne);

// console.log("GLOW UNIFORMS:", glowMaterialPLaneOne.uniforms);

// console.log("UNIFORM NAMES:", Object.keys(glowMaterialPLaneOne.uniforms));

// add the glow mesh to plane one
planeOne.add(glowPlaneOne);

// add the img plane to the scene
scene.add(planeOne);

// position plane one
planeOne.position.x = 0;
planeOne.position.y = 1.7;
planeOne.position.z = 0;

//   collision sphere for planeOne
const spherePlaneOne = new THREE.Sphere();
spherePlaneOne.center.copy(planeOne.position);
spherePlaneOne.radius = 0.7;

// helper for collison plane one
const sphereHelperOne = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneOne.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

// postion the helper to match sphere collider
sphereHelperOne.position.copy(spherePlaneOne.center);
// add the helper to the scene so we can see it
scene.add(sphereHelperOne);

// ONE img plane, glow sphere, and collision sphere ///////////////////////////////////

// Two img plane, glow sphere, and collision sphere ///////////////////////////////////
// first img plane
const geoPLaneTwo = new THREE.PlaneGeometry(1, 1);
// loader for plane two
const loaderPLaneTwo = new THREE.TextureLoader();
// material for plane two
const materialPLaneTwo = new THREE.MeshBasicMaterial({
  map: loaderPLaneTwo.load("/assets/planeTwo.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});
//create mesh for plane two and add the material and geo
const planeTwo = new THREE.Mesh(geoPLaneTwo, materialPLaneTwo);
// Create separate geometry for the glow around plane two
const glowGeometryPlaneTwo = new THREE.SphereGeometry(0.7, 32, 32);
// create the glow
const glowMaterialPLaneTwo = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#781970"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// combine the glow geometry and material into a mesh
const glowPlaneTwo = new THREE.Mesh(glowGeometryPlaneTwo, glowMaterialPLaneTwo);

// console.log("GLOW UNIFORMS:", glowMaterialPLaneTwo.uniforms);

// console.log("UNIFORM NAMES:", Object.keys(glowMaterialPLaneTwo.uniforms));

// add the glow mesh to plane two
planeTwo.add(glowPlaneTwo);

// add the img plane to the scene
scene.add(planeTwo);

// position plane two
planeTwo.position.x = 2;
planeTwo.position.y = 1;
planeTwo.position.z = 0.5;

//   collision sphere for planeTwo
const spherePlaneTwo = new THREE.Sphere();
spherePlaneTwo.center.copy(planeTwo.position);
spherePlaneTwo.radius = 0.7;

// helper for collison plane two
const sphereHelperTwo = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneTwo.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

// postion the helper to match sphere collider
sphereHelperTwo.position.copy(spherePlaneTwo.center);
// add the helper to the scene so we can see it
scene.add(sphereHelperTwo);

// TWO img plane, glow sphere, and collision sphere ///////////////////////////////////

// add all the colliders to the array for collision detection
const colliders = [spherePlaneOne, spherePlaneTwo];

// set a bool to check if the first collision has occurred
let firstCollisionOccurred = false;

// console.log("Camera Box:", cameraBox);
// console.log("Sphere Plane One:", spherePlaneOne);

function checkCollisions() {
  // Update the camera bounding box
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check every sphere collider
  for (const sphere of colliders) {
    if (cameraBox.intersectsSphere(sphere)) {
      if (firstCollisionOccurred === false) {
        console.log("FIRST COLLISION IN THE WORLD!");

        firstCollisionOccurred = true;

        // Display the first collision popup
        popUp.style.display = "block";
        firstPop.style.display = "block";

        // Release the mouse so the user can click
        controls.unlock();
      }
    }
  }
}

function checkCollisionOne() {
  console.log("TESTING NEW COLLISION FUNCTION");
  // the the camera box size from the center, and get its position
  // makes it so the camera box will follow the camera position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);
  if (spherePlaneOne.intersectsBox(cameraBox)) {
    console.log("Collision detected with planeOne!");
    popUp.style.display = "block";
    firstPop.style.display = "block";
  }
}

renderer.render(scene, camera);

// POINTER LOCK CONTROLS

const controls = new PointerLockControls(camera, renderer.domElement);

console.log("Controls initialized:", controls);

renderer.domElement.addEventListener("click", () => {
  controls.lock();
});

// KEYBOARD CONTROLS

const keys = {
  KeyW: false,
  KeyA: false,
  KeyS: false,
  KeyD: false,
};

document.addEventListener("keydown", (e) => {
  console.log(e.code);
  if (e.code in keys) {
    keys[e.code] = true;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.code in keys) {
    keys[e.code] = false;
  }
});

// MOVEMENT SETTINGS

const clock = new THREE.Clock();

const MOVE_SPEED = 1;

// PLAYER MOVEMENT

function movePlayer(delta) {
  if (controls.isLocked) {
    const forward = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);

    const right = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);

    controls.moveForward(forward * MOVE_SPEED * delta);

    controls.moveRight(right * MOVE_SPEED * delta);
  }
}

// WINDOW RESIZE

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ANIMATION LOOP

function animate(time) {
  const delta = Math.min(clock.getDelta(), 0.1);

  movePlayer(delta);

  checkCollisions();

  //   checkCollisionOne();

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
