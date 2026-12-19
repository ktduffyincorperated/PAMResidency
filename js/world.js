import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";
import FakeGlowMaterial from "/js/FakeGlowMaterial.js";

// POPUP SETUP ///////////////////////////////////

const popUpOne = document.getElementById("popUpOne");
const popUpTwo = document.getElementById("popUpTwo");
const popUpThree = document.getElementById("popUpThree");
const popUpFour = document.getElementById("popUpFour");
const popUpFive = document.getElementById("popUpFive");
const popUpSix = document.getElementById("popUpSix");
const popUpSeven = document.getElementById("popUpSeven");
const closeButtons = document.querySelectorAll(".buttonSkip, .closeButtonOne");
const closeClick = document.getElementById("openClick");
const begin = document.querySelector(".buttoninterfaceOne");
const complete = document.querySelector(".buttonComplete");

const hide = document.querySelector(".hide");

let isCollidingOne = false;
let isCollidingTwo = false;
let isCollidingThree = false;
let isCollidingFour = false;
let isCollidingFive = false;
let isCollidingSix = false;
let isCollidingSeven = false;

// Ensure popup is closed on load
popUpOne.classList.remove("active");
popUpTwo.classList.remove("active");
popUpThree.classList.remove("active");
popUpFour.classList.remove("active");
popUpFive.classList.remove("active");
popUpSix.classList.remove("active");
popUpSeven.classList.remove("active");

begin.classList.remove("hide");
complete.classList.add("hide");

closeClick.addEventListener("click", () => {
  closeClick.classList.add("closeClick");
  controls.lock();
});

if (begin) {
  begin.addEventListener("click", () => {
    popUpOne.querySelector(".buttonSkip").classList.add("hide");
    begin.classList.add("hide");
    complete.classList.remove("hide");

    controls.unlock();
  });
}

if (complete) {
  complete.addEventListener("click", () => {
    popUpOne.classList.remove("active");
    controls.lock();
  });
}

// Close popup and return to world
closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    popUpOne.classList.remove("active");
    popUpTwo.classList.remove("active");
    popUpThree.classList.remove("active");
    popUpFour.classList.remove("active");
    popUpFive.classList.remove("active");
    popUpSix.classList.remove("active");
    popUpSeven.classList.remove("active");

    controls.lock();
  });
});

// SCENE ///////////////////////////////////

const scene = new THREE.Scene();

// CAMERA ///////////////////////////////////

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

// Camera position
camera.position.set(0, 1.7, 5);

// Create camera bounding box for collision detection
const cameraBox = new THREE.Box3();

// Define camera bounding box dimensions
const cameraSize = new THREE.Vector3(0.6, 1.8, 0.6);

// Establish initial bounding box position
cameraBox.setFromCenterAndSize(camera.position, cameraSize);

// Visualize camera bounding box
const cameraHelper = new THREE.Box3Helper(cameraBox, 0xffff00);

scene.add(cameraHelper);

// RENDERER ///////////////////////////////////

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

// FOG AND BACKGROUND ///////////////////////////////////

const fogColor = 0x110024;

scene.background = new THREE.Color(fogColor);

scene.fog = new THREE.FogExp2(fogColor, 0.8);

// PLANE ONE - yellow green///////////////////////////////////

// Image plane geometry
const geoPLaneOne = new THREE.PlaneGeometry(2, 2);

// Texture loader
const loaderPLaneOne = new THREE.TextureLoader();

// Image plane material
const materialPLaneOne = new THREE.MeshBasicMaterial({
  map: loaderPLaneOne.load("/assets/planeOne.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  fog: false,
});

// Create image plane
const planeOne = new THREE.Mesh(geoPLaneOne, materialPLaneOne);

// Position image plane
planeOne.position.set(0, 0, -3);

scene.add(planeOne);

// planeOne.material.map = null;
// planeOne.material.color.set("#ff00ff");
// planeOne.material.transparent = false;
// planeOne.material.opacity = 1;
// planeOne.material.fog = false;
// planeOne.material.needsUpdate = true;

// PLANE ONE GLOW ///////////////////////////////////

const glowGeometryPlaneOne = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneOne = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#c8ff00"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneOne = new THREE.Mesh(glowGeometryPlaneOne, glowMaterialPLaneOne);

// Attach glow to image plane
planeOne.add(glowPlaneOne);

// PLANE ONE COLLISION SPHERE ///////////////////////////////////

const spherePlaneOne = new THREE.Sphere();

spherePlaneOne.center.copy(planeOne.position);
spherePlaneOne.radius = 0.7;

// Visualize collision sphere
const sphereHelperOne = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneOne.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperOne.position.copy(spherePlaneOne.center);

scene.add(sphereHelperOne);

// PLANE TWO  purple///////////////////////////////////

// Image plane geometry
const geoPLaneTwo = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneTwo = new THREE.TextureLoader();

// Image plane material
const materialPLaneTwo = new THREE.MeshBasicMaterial({
  map: loaderPLaneTwo.load("/assets/planeTwo.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeTwo = new THREE.Mesh(geoPLaneTwo, materialPLaneTwo);

// Position image plane
planeTwo.position.set(3.5, 1, 2);

scene.add(planeTwo);

// PLANE TWO GLOW ///////////////////////////////////

const glowGeometryPlaneTwo = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneTwo = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#8a32fc"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneTwo = new THREE.Mesh(glowGeometryPlaneTwo, glowMaterialPLaneTwo);

// Attach glow to image plane
planeTwo.add(glowPlaneTwo);

// PLANE TWO COLLISION SPHERE ///////////////////////////////////

const spherePlaneTwo = new THREE.Sphere();

spherePlaneTwo.center.copy(planeTwo.position);
spherePlaneTwo.radius = 0.7;

// Visualize collision sphere
const sphereHelperTwo = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneTwo.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperTwo.position.copy(spherePlaneTwo.center);

scene.add(sphereHelperTwo);

// PLANE Three turquios///////////////////////////////////

// Image plane geometry
const geoPLaneThree = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneThree = new THREE.TextureLoader();

// Image plane material
const materialPLaneThree = new THREE.MeshBasicMaterial({
  map: loaderPLaneThree.load("/assets/planeThree.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeThree = new THREE.Mesh(geoPLaneThree, materialPLaneThree);

// Position image plane
planeThree.position.set(-8, -1, -3);

scene.add(planeThree);

// PLANE THREE GLOW ///////////////////////////////////

const glowGeometryPlaneThree = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneThree = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#63fff7"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneThree = new THREE.Mesh(
  glowGeometryPlaneThree,
  glowMaterialPLaneThree,
);

// Attach glow to image plane
planeThree.add(glowPlaneThree);

// PLANE THREE COLLISION SPHERE ///////////////////////////////////

const spherePlaneThree = new THREE.Sphere();

spherePlaneThree.center.copy(planeThree.position);
spherePlaneThree.radius = 0.7;

// Visualize collision sphere
const sphereHelperThree = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneThree.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperThree.position.copy(spherePlaneThree.center);

scene.add(sphereHelperThree);

// PLANE Four green///////////////////////////////////

// Image plane geometry
const geoPLaneFour = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneFour = new THREE.TextureLoader();

// Image plane material
const materialPLaneFour = new THREE.MeshBasicMaterial({
  map: loaderPLaneFour.load("/assets/planeFour.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeFour = new THREE.Mesh(geoPLaneFour, materialPLaneFour);

// Position image plane
planeFour.position.set(-3, 3, 3);

scene.add(planeFour);

// PLANE FOUR GLOW ///////////////////////////////////

const glowGeometryPlaneFour = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneFour = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#63ff82"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneFour = new THREE.Mesh(
  glowGeometryPlaneFour,
  glowMaterialPLaneFour,
);

// Attach glow to image plane
planeFour.add(glowPlaneFour);

// PLANE FOUR COLLISION SPHERE ///////////////////////////////////

const spherePlaneFour = new THREE.Sphere();

spherePlaneFour.center.copy(planeFour.position);
spherePlaneFour.radius = 0.7;

// Visualize collision sphere
const sphereHelperFour = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneFour.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperFour.position.copy(spherePlaneFour.center);

scene.add(sphereHelperFour);

// PLANE Five blue///////////////////////////////////

// Image plane geometry
const geoPLaneFive = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneFive = new THREE.TextureLoader();

// Image plane material
const materialPLaneFive = new THREE.MeshBasicMaterial({
  map: loaderPLaneFive.load("/assets/planeFive.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeFive = new THREE.Mesh(geoPLaneFive, materialPLaneFive);

// Position image plane
planeFive.position.set(-2, 3, 1);

scene.add(planeFive);

// PLANE FIVE GLOW ///////////////////////////////////

const glowGeometryPlaneFive = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneFive = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#4332fc"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneFive = new THREE.Mesh(
  glowGeometryPlaneFive,
  glowMaterialPLaneFive,
);

// Attach glow to image plane
planeFive.add(glowPlaneFive);

// PLANE FIVE COLLISION SPHERE ///////////////////////////////////

const spherePlaneFive = new THREE.Sphere();

spherePlaneFive.center.copy(planeFive.position);
spherePlaneFive.radius = 0.7;

// Visualize collision sphere
const sphereHelperFive = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneFive.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperFive.position.copy(spherePlaneFive.center);

scene.add(sphereHelperFive);

// PLANE SIX pink///////////////////////////////////

// Image plane geometry
const geoPLaneSix = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneSix = new THREE.TextureLoader();

// Image plane material
const materialPLaneSix = new THREE.MeshBasicMaterial({
  map: loaderPLaneSix.load("/assets/planeSix.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeSix = new THREE.Mesh(geoPLaneSix, materialPLaneSix);

// Position image plane
planeSix.position.set(1.25, 3, 2.5);

scene.add(planeSix);

// PLANE SIX GLOW ///////////////////////////////////

const glowGeometryPlaneSix = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneSix = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#fc32e4"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneSix = new THREE.Mesh(glowGeometryPlaneSix, glowMaterialPLaneSix);

// Attach glow to image plane
planeSix.add(glowPlaneSix);

// PLANE SIX COLLISION SPHERE ///////////////////////////////////

const spherePlaneSix = new THREE.Sphere();

spherePlaneSix.center.copy(planeSix.position);
spherePlaneSix.radius = 0.7;

// Visualize collision sphere
const sphereHelperSix = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneSix.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperSix.position.copy(spherePlaneSix.center);

scene.add(sphereHelperSix);

// PLANE Seven orange///////////////////////////////////

// Image plane geometry
const geoPLaneSeven = new THREE.PlaneGeometry(1, 1);

// Texture loader
const loaderPLaneSeven = new THREE.TextureLoader();

// Image plane material
const materialPLaneSeven = new THREE.MeshBasicMaterial({
  map: loaderPLaneSeven.load("/assets/planeSeven.png"),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
});

// Create image plane
const planeSeven = new THREE.Mesh(geoPLaneSeven, materialPLaneSeven);

// Position image plane
planeSeven.position.set(-1, 0, 3);

scene.add(planeSeven);

// PLANE Seven GLOW ///////////////////////////////////

const glowGeometryPlaneSeven = new THREE.SphereGeometry(0.7, 32, 32);

const glowMaterialPLaneSeven = new FakeGlowMaterial({
  falloff: 0.1,
  glowInternalRadius: 6.0,
  glowColor: new THREE.Color("#fcb232"),
  glowSharpness: 0.7,
  opacity: 1.0,
  side: THREE.FrontSide,
  depthTest: true,
});

// Create glow mesh
const glowPlaneSeven = new THREE.Mesh(
  glowGeometryPlaneSeven,
  glowMaterialPLaneSeven,
);

// Attach glow to image plane
planeSeven.add(glowPlaneSeven);

// PLANE Seven COLLISION SPHERE ///////////////////////////////////

const spherePlaneSeven = new THREE.Sphere();

spherePlaneSeven.center.copy(planeSeven.position);
spherePlaneSeven.radius = 0.7;

// Visualize collision sphere
const sphereHelperSeven = new THREE.Mesh(
  new THREE.SphereGeometry(spherePlaneSeven.radius, 16, 16),
  new THREE.MeshBasicMaterial({
    color: 0xffff00,
    wireframe: true,
  }),
);

sphereHelperSeven.position.copy(spherePlaneSeven.center);

scene.add(sphereHelperSeven);

// COLLISION DETECTIONS ///////////////////////////////////

function checkCollisionOne() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneOne);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingOne) {
    console.log("COLLISION WITH PLANE ONE");

    isCollidingOne = true;

    popUpOne.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingOne = false;
  }
}

// function checkCollisionTwo() {
//   // Update camera bounding box position
//   cameraBox.setFromCenterAndSize(camera.position, cameraSize);

//   // Check if camera intersects collision sphere
//   const touching = cameraBox.intersectsSphere(spherePlaneTwo);

//   // Trigger popup when entering collision sphere
//   if (touching && !isCollidingTwo) {
//     console.log("COLLISION WITH PLANE TWO");

//     isCollidingTwo = true;

//     popUpTwo.classList.add("active");

//     controls.unlock();
//   }

//   // Reset collision when leaving sphere
//   if (!touching) {
//     isCollidingTwo = false;
//   }
// }

function checkCollisionTwo() {
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  const touching = cameraBox.intersectsSphere(spherePlaneTwo);

  if (touching && !isCollidingTwo) {
    console.log("COLLISION WITH PLANE TWO");

    isCollidingTwo = true;

    popUpTwo.classList.add("active");

    console.log("Popup classes:", popUpTwo.className);
    console.log("Popup opacity:", getComputedStyle(popUpTwo).opacity);
    console.log("Popup visibility:", getComputedStyle(popUpTwo).visibility);

    controls.unlock();
  }

  if (!touching) {
    isCollidingTwo = false;
  }
}

function checkCollisionThree() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneThree);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingThree) {
    console.log("COLLISION WITH PLANE THREE");

    isCollidingThree = true;

    popUpThree.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingThree = false;
  }
}

function checkCollisionFour() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneFour);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingFour) {
    console.log("COLLISION WITH PLANE FOUR");

    isCollidingFour = true;

    popUpFour.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingFour = false;
  }
}

function checkCollisionFive() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneFive);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingFive) {
    console.log("COLLISION WITH PLANE FIVE");

    isCollidingFive = true;

    popUpFive.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingFive = false;
  }
}

function checkCollisionSix() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneSix);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingSix) {
    console.log("COLLISION WITH PLANE SIX");

    isCollidingSix = true;

    popUpSix.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingSix = false;
  }
}

function checkCollisionSeven() {
  // Update camera bounding box position
  cameraBox.setFromCenterAndSize(camera.position, cameraSize);

  // Check if camera intersects collision sphere
  const touching = cameraBox.intersectsSphere(spherePlaneSeven);

  // Trigger popup when entering collision sphere
  if (touching && !isCollidingSeven) {
    console.log("COLLISION WITH PLANE SEVEN");

    isCollidingSeven = true;

    popUpSeven.classList.add("active");

    controls.unlock();
  }

  // Reset collision when leaving sphere
  if (!touching) {
    isCollidingSeven = false;
  }
}

// POINTER LOCK CONTROLS ///////////////////////////////////

const controls = new PointerLockControls(camera, renderer.domElement);

renderer.domElement.addEventListener("click", () => {
  controls.lock();
});

// KEYBOARD CONTROLS ///////////////////////////////////

const keys = {
  KeyW: false,
  KeyA: false,
  KeyS: false,
  KeyD: false,
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false,
};

document.addEventListener("keydown", (e) => {
  if (e.code in keys) {
    keys[e.code] = true;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.code in keys) {
    keys[e.code] = false;
  }
});

// MOVEMENT SETTINGS ///////////////////////////////////

const clock = new THREE.Clock();

const MOVE_SPEED = 1;

// PLAYER MOVEMENT ///////////////////////////////////

function movePlayer(delta) {
  if (controls.isLocked) {
    const forward = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);

    const right = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);

    // Up and down movement
    const vertical = (keys.ArrowUp ? 1 : 0) - (keys.ArrowDown ? 1 : 0);

    // Up side to side
    const horizontal = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);

    controls.moveForward(forward * MOVE_SPEED * delta);

    controls.moveRight(right * MOVE_SPEED * delta);

    camera.position.y += vertical * MOVE_SPEED * delta;

    camera.position.x += horizontal * MOVE_SPEED * delta;
  }
}

// WINDOW RESIZE ///////////////////////////////////

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

const rsOne = 0.4;
const rsTwo = 0.6;
const rsThree = 0.2;
const rsFour = 0.3;
const rsFive = 0.7;
const rsSix = 0.9;
const rsSeven = 0.8;

const sphereColorA = new THREE.Color("#c8ff00");
const sphereColorB = new THREE.Color("#ff00ff");

const sphereColorC = new THREE.Color("#8cff00");
const sphereColorD = new THREE.Color("#00d5ff");

const sphereColorE = new THREE.Color("#ffbb00");
const sphereColorF = new THREE.Color("#00ffd5");

let animationTime = 0;

// ANIMATION LOOP ///////////////////////////////////

function animate() {
  const delta = Math.min(clock.getDelta(), 0.1);
  animationTime += delta;

  movePlayer(delta);

  // Rotate collision helpers
  sphereHelperOne.rotation.y += rsOne * delta;
  sphereHelperOne.rotation.x += rsOne * delta;
  sphereHelperTwo.rotation.y -= rsTwo * delta;
  sphereHelperTwo.rotation.x -= rsTwo * delta;
  sphereHelperThree.rotation.y += rsThree * delta;
  sphereHelperThree.rotation.x += rsThree * delta;
  sphereHelperFour.rotation.y -= rsFour * delta;
  sphereHelperFour.rotation.x -= rsFour * delta;
  sphereHelperFive.rotation.y += rsFive * delta;
  sphereHelperFive.rotation.x += rsFive * delta;
  sphereHelperSix.rotation.y -= rsSix * delta;
  sphereHelperSix.rotation.x -= rsSix * delta;
  sphereHelperSeven.rotation.y += rsSeven * delta;
  sphereHelperSeven.rotation.x += rsSeven * delta;

  // SPHERE COLOR ANIMATIONS
  sphereHelperOne.material.color.lerpColors(
    sphereColorA,
    sphereColorB,
    (Math.sin(animationTime * 0.5 + 2) + 1) / 2,
  );

  sphereHelperTwo.material.color.lerpColors(
    sphereColorC,
    sphereColorD,
    (Math.sin(animationTime * 1.2 + 1) + 1) / 2,
  );

  sphereHelperThree.material.color.lerpColors(
    sphereColorC,
    sphereColorD,
    (Math.sin(animationTime * 1.2 + 1) + 1) / 2,
  );

  sphereHelperFour.material.color.lerpColors(
    sphereColorC,
    sphereColorD,
    (Math.sin(animationTime * 1.2 + 1) + 1) / 2,
  );

  sphereHelperFive.material.color.lerpColors(
    sphereColorC,
    sphereColorD,
    (Math.sin(animationTime * 1.2 + 1) + 1) / 2,
  );

  sphereHelperSix.material.color.lerpColors(
    sphereColorC,
    sphereColorD,
    (Math.sin(animationTime * 1.2 + 1) + 1) / 2,
  );

  sphereHelperSeven.material.color.lerpColors(
    sphereColorE,
    sphereColorF,
    (Math.sin(animationTime * 0.8) + 1) / 2,
  );

  checkCollisionOne();
  checkCollisionTwo();
  checkCollisionThree();
  checkCollisionFour();
  checkCollisionFive();
  checkCollisionSix();
  checkCollisionSeven();
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
