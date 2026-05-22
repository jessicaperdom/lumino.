import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161/build/three.module.js';

import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.161/examples/jsm/loaders/GLTFLoader.js';

/* FUNCION */

function createScene(containerId, modelPath){

  const container =
  document.getElementById(containerId);

  /* ESCENA */

  const scene = new THREE.Scene();

  /* CAMARA */

  const camera =
  new THREE.PerspectiveCamera(

    75,
    container.clientWidth /
    container.clientHeight,

    0.1,
    1000

  );

  camera.position.z = 3;

  /* RENDER */

  const renderer =
  new THREE.WebGLRenderer({

    alpha:true,
    antialias:true

  });

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  container.appendChild(
    renderer.domElement
  );

  /* LUCES */

  const light =
  new THREE.DirectionalLight(
    0xffffff,
    2
  );

  light.position.set(2,2,5);

  scene.add(light);

  const ambient =
  new THREE.AmbientLight(
    0xffffff,
    1
  );

  scene.add(ambient);

  /* MODELO */

  const loader = new GLTFLoader();

  loader.load(modelPath,function(gltf){

    const model = gltf.scene;

    model.scale.set(1.5,1.5,1.5);

    scene.add(model);

    /* ANIMACION */

    function animate(){

      requestAnimationFrame(animate);

      model.rotation.y += 0.01;

      renderer.render(scene,camera);

    }

    animate();

  });

}

/* CREAR MODELOS */

createScene(
  "doll3d",
  "./models/doll.glb"
);

createScene(
  "bear3d",
  "./models/bear.glb"
);

createScene(
  "fox3d",
  "./models/fox.glb"
);

createScene(
  "mask3d",
  "./models/mask.glb"
);