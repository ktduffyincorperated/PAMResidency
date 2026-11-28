import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

console.log("WORLD JS IS RUNNING");

// SCENE

const scene = new THREE.Scene();





// CAMERA

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// cam pos
camera.position.set(0, 1.7, 5);
// cam bounding box
 const cameraBox = new THREE.Box3();
    cameraBox.setFromObject(camera);
    const cameraHelper = new THREE.BoxHelper(camera, 0xffff00); // Yellow wireframe
    scene.add(cameraHelper);



// RENDERER

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

console.log("RENDERER ADDED");


// OBJECTS

const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshBasicMaterial({
    color: 0xeb6734
});

const cube = new THREE.Mesh(geometry, material);

cube.position.set(0, 1.7, 0);

scene.add(cube);

cube.position.set(0, 1.7, 0);

const fogColor = 0x110024;

scene.background = new THREE.Color(fogColor);

scene.fog = new THREE.FogExp2(fogColor, 0.8);


const geoPLaneOne = new THREE.PlaneGeometry(1,1);
    
      const loaderPLaneOne = new THREE.TextureLoader();

      const materialPLaneOne = new THREE.MeshBasicMaterial({
    	map: loaderPLaneOne.load("/assets/planeOne.png"), 
        transparent: true, side: THREE.DoubleSide, depthWrite: false  
  		});

      const planeOne = new THREE.Mesh( geoPLaneOne, materialPLaneOne );

      scene.add( planeOne );

      planeOne.position.x = 0;
      planeOne.position.y = 1.7;
      planeOne.position.z = 0;

    //   collision box planeOne
    const boxPlaneOne = new THREE.Box3();
    boxPlaneOne.setFromObject(planeOne);
    const helper = new THREE.BoxHelper(planeOne, 0xffff00); // Yellow wireframe
    scene.add(helper);







renderer.render(scene, camera);



console.log("FIRST RENDER COMPLETE");


// POINTER LOCK CONTROLS

const controls = new PointerLockControls(
    camera,
    renderer.domElement
);

console.log("Controls initialized:", controls);

renderer.domElement.addEventListener('click', () => {
    controls.lock();
});


// KEYBOARD CONTROLS

const keys = {
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false
};

document.addEventListener('keydown', (e) => {

     console.log(e.code);
    if (e.code in keys) {
        keys[e.code] = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code in keys) {
        keys[e.code] = false;
    }
});


// MOVEMENT SETTINGS

const clock = new THREE.Clock();

const MOVE_SPEED = 4;


// PLAYER MOVEMENT

function movePlayer(delta) {

    if (controls.isLocked) {

        const forward =
            (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0);

        const right =
            (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);

        controls.moveForward(forward * MOVE_SPEED * delta);

        controls.moveRight(right * MOVE_SPEED * delta);

    }

}


// WINDOW RESIZE

window.addEventListener('resize', () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});


// ANIMATION LOOP

function animate(time) {

    const delta = Math.min(clock.getDelta(), 0.1);

    cube.rotation.x = time / 2000;
    cube.rotation.y = time / 1000;

    movePlayer(delta);

    renderer.render(scene, camera);

}

renderer.setAnimationLoop(animate);