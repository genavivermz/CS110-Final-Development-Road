// 3D cookie, jar, and camera. The cracked cookie stays large and central.
function createLuckyScene(canvas, hooks) {
  hooks = hooks || {};
  const engine = new BABYLON.Engine(canvas, true);
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.98, 0.96, 0.95, 1);
  scene.fogMode = BABYLON.Scene.FOGMODE_EXP2;
  scene.fogDensity = 0.035;
  scene.fogColor = new BABYLON.Color3(0.98, 0.96, 0.95);

  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    -Math.PI / 2,
    Math.PI / 2.45,
    6.4,
    new BABYLON.Vector3(0, 0.32, 0),
    scene
  );
  camera.attachControl(canvas, true);
  canvas.tabIndex = -1;
  camera.lowerRadiusLimit = 4.5;
  camera.upperRadiusLimit = 9.5;
  if (camera.inputs.removeByType) {
    camera.inputs.removeByType("ArcRotateCameraKeyboardMoveInput");
  }

  const hemiLight = new BABYLON.HemisphericLight("hemi", new BABYLON.Vector3(0, 1, 0), scene);
  hemiLight.intensity = 1.0;
  const dirLight = new BABYLON.DirectionalLight("dir", new BABYLON.Vector3(-1, -2, -1), scene);
  dirLight.intensity = 0.55;
  const glow = new BABYLON.GlowLayer("softGlow", scene);
  glow.intensity = 0.38;

  const cookieMat = new BABYLON.StandardMaterial("cookieMat", scene);
  cookieMat.diffuseColor = new BABYLON.Color3(0.94, 0.72, 0.56);
  cookieMat.emissiveColor = new BABYLON.Color3(0.1, 0.055, 0.025);
  cookieMat.specularColor = new BABYLON.Color3(0.3, 0.22, 0.18);

  const jarMat = new BABYLON.StandardMaterial("jarMat", scene);
  jarMat.diffuseColor = new BABYLON.Color3(0.78, 0.7, 0.86);
  jarMat.emissiveColor = new BABYLON.Color3(0.08, 0.055, 0.1);
  jarMat.specularColor = new BABYLON.Color3(0.9, 0.85, 1);
  jarMat.alpha = 0.22;
  jarMat.backFaceCulling = false;

  const lidMat = new BABYLON.StandardMaterial("lidMat", scene);
  lidMat.diffuseColor = new BABYLON.Color3(0.72, 0.53, 0.68);
  lidMat.emissiveColor = new BABYLON.Color3(0.12, 0.06, 0.1);

  const cookieRoot = new BABYLON.TransformNode("cookieRoot", scene);
  cookieRoot.position.z = 1.5;
  cookieRoot.scaling.set(1.55, 1.55, 1.55);
  cookieRoot.setEnabled(false);

  const createHalf = (name, side) => {
    const vertex = [
      [0, 0, 0.14],
      [side * 0.82, 0.58, 0.1],
      [side * 1.18, 0, 0.04],
      [side * 0.82, -0.58, 0.1],
      [0, 0, -0.14],
      [side * 0.82, 0.58, -0.1],
      [side * 1.18, 0, -0.04],
      [side * 0.82, -0.58, -0.1]
    ];
    const face = [
      [0, 1, 2],
      [0, 2, 3],
      [4, 6, 5],
      [4, 7, 6],
      [0, 4, 5, 1],
      [1, 5, 6, 2],
      [2, 6, 7, 3],
      [3, 7, 4, 0]
    ];
    const half = BABYLON.MeshBuilder.CreatePolyhedron(name, { custom: { vertex, face }, flat: true }, scene);
    half.position.x = side * 0.02;
    half.material = cookieMat;
    half.parent = cookieRoot;
    return half;
  };

  const leftHalf = createHalf("leftHalf", -1);
  const rightHalf = createHalf("rightHalf", 1);
  const jarRoot = new BABYLON.TransformNode("jarRoot", scene);
  jarRoot.scaling.set(1.1, 1.1, 1.1);
  jarRoot.setEnabled(false);

  const jarBody = BABYLON.MeshBuilder.CreateLathe("jarBody", {
    shape: [
      new BABYLON.Vector3(0, -0.75, 0),
      new BABYLON.Vector3(0.4, -0.75, 0),
      new BABYLON.Vector3(0.52, -0.62, 0),
      new BABYLON.Vector3(0.52, 0.26, 0),
      new BABYLON.Vector3(0.42, 0.4, 0),
      new BABYLON.Vector3(0.29, 0.47, 0),
      new BABYLON.Vector3(0.29, 0.72, 0),
      new BABYLON.Vector3(0.35, 0.75, 0),
      new BABYLON.Vector3(0.35, 0.82, 0),
      new BABYLON.Vector3(0.24, 0.82, 0),
      new BABYLON.Vector3(0.24, 0.7, 0),
      new BABYLON.Vector3(0.37, 0.43, 0),
      new BABYLON.Vector3(0.45, 0.24, 0),
      new BABYLON.Vector3(0.45, -0.58, 0),
      new BABYLON.Vector3(0.34, -0.66, 0),
      new BABYLON.Vector3(0, -0.66, 0)
    ],
    tessellation: 32,
    sideOrientation: BABYLON.Mesh.DOUBLESIDE
  }, scene);
  jarBody.position = new BABYLON.Vector3(0, -0.25, 0.4);
  jarBody.material = jarMat;
  jarBody.parent = jarRoot;

  const jarLid = BABYLON.MeshBuilder.CreateCylinder("jarLid", { height: 0.13, diameter: 0.78, tessellation: 32 }, scene);
  jarLid.position = new BABYLON.Vector3(0, 0.65, 0.4);
  jarLid.material = lidMat;
  jarLid.parent = jarRoot;

  const jarRim = BABYLON.MeshBuilder.CreateTorus("jarRim", { diameter: 0.72, thickness: 0.055, tessellation: 32 }, scene);
  jarRim.position = new BABYLON.Vector3(0, 0.57, 0.4);
  jarRim.material = lidMat;
  jarRim.parent = jarRoot;

  const jarSealMat = new BABYLON.StandardMaterial("jarSealMat", scene);
  jarSealMat.diffuseColor = new BABYLON.Color3(0.96, 0.82, 0.62);
  jarSealMat.emissiveColor = new BABYLON.Color3(0.12, 0.08, 0.03);
  const jarSeal = BABYLON.MeshBuilder.CreateSphere("jarSeal", { diameter: 0.2, segments: 16 }, scene);
  jarSeal.scaling.y = 0.55;
  jarSeal.position = new BABYLON.Vector3(0, 0.74, 0.4);
  jarSeal.material = jarSealMat;
  jarSeal.parent = jarRoot;

  const noteColors = [
    new BABYLON.Color3(0.96, 0.77, 0.81),
    new BABYLON.Color3(0.75, 0.88, 0.79),
    new BABYLON.Color3(0.98, 0.86, 0.67),
    new BABYLON.Color3(0.76, 0.83, 0.94)
  ];
  noteColors.forEach((color, index) => {
    const noteMat = new BABYLON.StandardMaterial("jarNoteMat_" + index, scene);
    noteMat.diffuseColor = color;
    noteMat.emissiveColor = color.scale(0.18);
    const note = BABYLON.MeshBuilder.CreateBox("jarNote_" + index, { width: 0.35, height: 0.09, depth: 0.025 }, scene);
    note.position = new BABYLON.Vector3(index % 2 ? 0.09 : -0.09, -0.42 + index * 0.18, 0.15);
    note.rotation.z = (index % 2 ? 1 : -1) * 0.12;
    note.material = noteMat;
    note.parent = jarRoot;
  });

  const particleSystem = new BABYLON.ParticleSystem("crumbs", 60, scene);
  const particleTexture = new BABYLON.DynamicTexture("crumbTexture", { width: 64, height: 64 }, scene, false);
  const textureContext = particleTexture.getContext();
  const particleGradient = textureContext.createRadialGradient(32, 32, 1, 32, 32, 32);
  particleGradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  particleGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  textureContext.fillStyle = particleGradient;
  textureContext.fillRect(0, 0, 64, 64);
  particleTexture.update();
  particleSystem.particleTexture = particleTexture;
  particleSystem.emitter = new BABYLON.Vector3(0, 0.2, 0);
  particleSystem.color1 = new BABYLON.Color4(0.89, 0.66, 0.7, 1);
  particleSystem.color2 = new BABYLON.Color4(0.88, 0.82, 0.65, 1);
  particleSystem.minSize = 0.04;
  particleSystem.maxSize = 0.1;
  particleSystem.minLifeTime = 0.5;
  particleSystem.maxLifeTime = 1.1;
  particleSystem.emitRate = 0;
  particleSystem.direction1 = new BABYLON.Vector3(-2, 2, -2);
  particleSystem.direction2 = new BABYLON.Vector3(2, 3, 2);
  particleSystem.gravity = new BABYLON.Vector3(0, -3.5, 0);

  const CRACK_SPLIT = 0.48;
  let mode = "hidden";
  let reduceMotion = false;
  let jarIsOpen = false;
  let particlesStarted = false;
  let time = 0;

  scene.registerBeforeRender(() => {
    const dt = Math.min((engine.getDeltaTime() || 16) / 1000, 0.05);
    if (reduceMotion || mode === "hidden" || mode === "cracking") return;
    time += dt;
    cookieRoot.position.y = 0.22 + Math.sin(time * 1.3) * 0.05;
    cookieRoot.rotation.y = Math.sin(time * 0.6) * 0.1;
  });

  function emitCrumbs(count, x, y, z) {
    particleSystem.emitter = new BABYLON.Vector3(x, y, z);
    if (!particlesStarted) {
      particleSystem.start();
      particlesStarted = true;
    }
    particleSystem.manualEmitCount = count;
  }

  function resetHalves() {
    leftHalf.position.set(-0.02, 0, 0);
    leftHalf.rotation.set(0, 0, 0);
    rightHalf.position.set(0.02, 0, 0);
    rightHalf.rotation.set(0, 0, 0);
  }

  function showWhole() {
    if (mode === "whole") return;
    mode = "whole";
    resetHalves();
    cookieRoot.rotation.set(0, 0, 0);
    cookieRoot.position.set(0, 0, reduceMotion ? 0 : 1.5);
    cookieRoot.setEnabled(!jarIsOpen);
    if (!reduceMotion) {
      BABYLON.Animation.CreateAndStartAnimation(
        "emerge", cookieRoot, "position.z", 60, 35,
        cookieRoot.position.z, 0, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
      );
    }
  }

  function snapCracked() {
    cookieRoot.position.set(0, 0.22, 0);
    cookieRoot.rotation.set(0, 0, 0);
    leftHalf.position.x = -CRACK_SPLIT;
    leftHalf.rotation.z = -0.22;
    rightHalf.position.x = CRACK_SPLIT;
    rightHalf.rotation.z = 0.22;
    cookieRoot.setEnabled(!jarIsOpen);
  }

  function showCracked() {
    if (mode === "cracked" || mode === "cracking") return;
    mode = "cracked";
    snapCracked();
  }

  function hideCookie() {
    if (mode === "hidden") return;
    mode = "hidden";
    cookieRoot.setEnabled(false);
    resetHalves();
  }

  function playCrack(onDone) {
    if (mode !== "whole") return false;
    emitCrumbs(45, 0, 0.2, 0);
    if (reduceMotion) {
      mode = "cracked";
      snapCracked();
      if (onDone) onDone();
      return true;
    }
    mode = "cracking";
    if (soundFX && soundFX.playCookieCrack) soundFX.playCookieCrack();
    BABYLON.Animation.CreateAndStartAnimation("leftSplit", leftHalf, "position.x", 60, 36, leftHalf.position.x, -CRACK_SPLIT, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    BABYLON.Animation.CreateAndStartAnimation("leftTilt", leftHalf, "rotation.z", 60, 36, leftHalf.rotation.z, -0.22, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    BABYLON.Animation.CreateAndStartAnimation("rightSplit", rightHalf, "position.x", 60, 36, rightHalf.position.x, CRACK_SPLIT, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    BABYLON.Animation.CreateAndStartAnimation("rightTilt", rightHalf, "rotation.z", 60, 36, rightHalf.rotation.z, 0.22, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    setTimeout(() => {
      mode = "cracked";
      if (soundFX && soundFX.playChime) soundFX.playChime(659.25, 1.4, 0.04);
      if (onDone) onDone();
    }, 520);
    return true;
  }

  function burst(index) {
    emitCrumbs(14, (index - 2) * 0.7, 0.8, -0.4);
  }

  function focusJar(active) {
    jarIsOpen = active;
    jarRoot.setEnabled(active);
    if (active && window.innerWidth <= 620) jarRoot.position.set(0, 0.9, 0);
    else jarRoot.position.set(active ? -0.9 : 0, 0, 0);
    cookieRoot.setEnabled(!active && mode !== "hidden");
  }

  function setCameraSensitivity(sensitivity) {
    const sensibility = 1000 / sensitivity;
    camera.angularSensibilityX = sensibility;
    camera.angularSensibilityY = sensibility;
    const pointers = camera.inputs.attached.pointers;
    if (pointers) {
      pointers.angularSensibilityX = sensibility;
      pointers.angularSensibilityY = sensibility;
    }
  }

  function setReduceMotion(on) {
    reduceMotion = !!on;
  }

  function measureInScene() {
    return Promise.resolve(LuckyPerf.bench());
  }

  [leftHalf, rightHalf].forEach((mesh) => {
    mesh.actionManager = new BABYLON.ActionManager(scene);
    mesh.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
      if (hooks.onCookiePick) hooks.onCookiePick();
    }));
  });

  [jarBody, jarLid, jarRim, jarSeal].forEach((mesh) => {
    mesh.actionManager = new BABYLON.ActionManager(scene);
    mesh.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
      if (hooks.onJarPick) hooks.onJarPick();
    }));
  });

  engine.runRenderLoop(() => scene.render());
  window.addEventListener("resize", () => engine.resize());

  return {
    showWhole: showWhole,
    showCracked: showCracked,
    hideCookie: hideCookie,
    playCrack: playCrack,
    burst: burst,
    focusJar: focusJar,
    setCameraSensitivity: setCameraSensitivity,
    setReduceMotion: setReduceMotion,
    measureInScene: measureInScene
  };
}
