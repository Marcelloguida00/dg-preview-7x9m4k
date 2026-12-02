import * as THREE from './assets/vendor/three.module.min.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const overlay = document.getElementById('intro3d');
const canvas = document.getElementById('stethoscopeCanvas');
const skipBtn = document.getElementById('skipIntroBtn');
const replayBtn = document.getElementById('replayIntroBtn');

if (overlay && canvas) {
  let renderer, scene, camera, appleGroup, leafMesh, highlightMesh, rafId;
  let running = false;
  let startTime = 0;
  let pointerX = 0;
  let pointerY = 0;

  const fadeMaterials = [];

  function buildStudioEnv(glRenderer) {
    const pmrem = new THREE.PMREMGenerator(glRenderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xeef5e7);

    const panels = [
      { pos: [0, 6, 4], scale: [10, 4, 1], color: 0xffffff },
      { pos: [-6, 2, 2], scale: [5, 8, 1], color: 0xdff0d0 },
      { pos: [6, -1, 3], scale: [5, 7, 1], color: 0xffffff },
      { pos: [0, -5, 0], scale: [12, 1, 12], color: 0x143e26 },
    ];
    panels.forEach(({ pos, scale, color }) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshBasicMaterial({ color })
      );
      m.position.set(...pos);
      m.scale.set(...scale);
      envScene.add(m);
    });

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function registerMat(mat) {
    mat.transparent = true;
    mat.opacity = 1;
    fadeMaterials.push(mat);
    return mat;
  }

  /** Procedural green apple: lathe body + stem + leaf + soft highlight */
  function createGreenApple() {
    const group = new THREE.Group();

    const skinMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x74b33f,
      metalness: 0.02,
      roughness: 0.42,
      clearcoat: 0.4,
      clearcoatRoughness: 0.35,
      envMapIntensity: 0.9,
    }));

    const skinDarkMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x4f8a28,
      metalness: 0.02,
      roughness: 0.55,
      clearcoat: 0.2,
      clearcoatRoughness: 0.45,
    }));

    const stemMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x5a3a1e,
      metalness: 0.15,
      roughness: 0.72,
    }));

    const leafMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x3f7a28,
      metalness: 0.02,
      roughness: 0.55,
      side: THREE.DoubleSide,
      clearcoat: 0.25,
    }));

    const calyxMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x3d6b24,
      metalness: 0.02,
      roughness: 0.6,
    }));

    // Apple silhouette — Catmull-Rom through squat apple control points
    const anchors = [
      [0.01, -0.98],
      [0.48, -0.94],
      [0.82, -0.72],
      [1.00, -0.38],
      [1.06, 0.00],
      [1.02, 0.32],
      [0.90, 0.60],
      [0.68, 0.82],
      [0.36, 0.96],
      [0.12, 0.99],
      [0.03, 0.88],
    ];
    const curve = new THREE.CatmullRomCurve3(
      anchors.map(([r, y]) => new THREE.Vector3(r, y, 0)),
      false,
      'catmullrom',
      0.35
    );
    const profile = curve.getPoints(96).map((p) => new THREE.Vector2(Math.max(0.01, p.x), p.y));

    const bodyGeo = new THREE.LatheGeometry(profile, 96);
    bodyGeo.computeVertexNormals();
    const body = new THREE.Mesh(bodyGeo, skinMat);
    body.scale.set(1.06, 1.0, 1.06);
    group.add(body);

    // Soft cheek shadow (subtle, not a second shell)
    const blush = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 24, 18),
      skinDarkMat
    );
    blush.position.set(-0.42, 0.08, 0.62);
    blush.scale.set(0.7, 0.95, 0.35);
    group.add(blush);

    // Top dimple ring
    const dimple = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.045, 12, 28),
      calyxMat
    );
    dimple.rotation.x = Math.PI / 2;
    dimple.position.set(0, 0.92, 0);
    group.add(dimple);

    // Stem
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.048, 0.32, 12),
      stemMat
    );
    stem.position.set(0.02, 1.08, 0);
    stem.rotation.z = 0.18;
    stem.rotation.x = -0.08;
    group.add(stem);

    const stemTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 10, 8),
      stemMat
    );
    stemTip.position.set(0.055, 1.24, -0.01);
    group.add(stemTip);

    // Leaf
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.bezierCurveTo(0.18, 0.08, 0.42, 0.22, 0.55, 0.48);
    leafShape.bezierCurveTo(0.42, 0.62, 0.18, 0.55, 0, 0.42);
    leafShape.bezierCurveTo(-0.12, 0.28, -0.08, 0.1, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape, 16);
    leafGeo.rotateX(-Math.PI / 2.3);
    leafMesh = new THREE.Mesh(leafGeo, leafMat);
    leafMesh.position.set(0.06, 1.05, 0.02);
    leafMesh.rotation.y = 0.55;
    leafMesh.rotation.z = -0.35;
    leafMesh.scale.set(0.85, 0.85, 0.85);
    group.add(leafMesh);

    // Leaf vein
    const vein = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.02, 0.38),
      registerMat(new THREE.MeshBasicMaterial({ color: 0x2f5a1c }))
    );
    vein.position.set(0.22, 0.02, 0.18);
    vein.rotation.y = 0.35;
    leafMesh.add(vein);

    // Specular catch light (fake specular disc)
    highlightMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 12),
      registerMat(new THREE.MeshBasicMaterial({
        color: 0xe8f6d4,
        transparent: true,
        opacity: 0.28,
      }))
    );
    highlightMesh.position.set(0.55, 0.35, 0.75);
    highlightMesh.scale.set(1, 1.2, 0.35);
    group.add(highlightMesh);

    // Soft ground contact shadow cue
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.95, 48),
      registerMat(new THREE.MeshBasicMaterial({
        color: 0x0d2216,
        transparent: true,
        opacity: 0.18,
      }))
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.12;
    group.add(shadow);

    group.position.set(0, 0.2, 0);
    group.scale.setScalar(1.15);
    return group;
  }

  function initScene() {
    if (renderer) return true;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return false;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    scene = new THREE.Scene();
    scene.environment = buildStudioEnv(renderer);

    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.35, 6.4);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa8ca7e, 1.5);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.AmbientLight(0xf7feef, 0.75);
    scene.add(fillLight);

    appleGroup = createGreenApple();
    scene.add(appleGroup);

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    return true;
  }

  function handleResize() {
    if (!renderer || !camera) return;
    const w = overlay.clientWidth || window.innerWidth;
    const h = overlay.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function finishIntro() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    overlay.classList.add('is-done');
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('intro-active');
    if (replayBtn) replayBtn.classList.add('is-visible');
  }

  function startIntro() {
    if (prefersReducedMotion || !initScene()) {
      finishIntro();
      return;
    }

    overlay.hidden = false;
    overlay.classList.remove('is-done', 'is-fading');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('intro-active');
    if (replayBtn) replayBtn.classList.remove('is-visible');

    fadeMaterials.forEach((m) => { m.opacity = 1; });
    if (highlightMesh) highlightMesh.material.opacity = 0.28;
    appleGroup.scale.setScalar(1.05);
    handleResize();

    running = true;
    startTime = performance.now();

    const DURATION = 2850;
    const FADE_START = 1650;

    function animate(now) {
      if (!running) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION);

      const enterP = Math.min(1, elapsed / 750);
      const enterEase = 1 - Math.pow(1 - enterP, 3);

      const floatY = Math.sin(elapsed * 0.0022) * 0.05;
      appleGroup.rotation.y = -0.55 + enterEase * 0.55 + elapsed * 0.00038 + pointerX * 0.16;
      appleGroup.rotation.x = 0.08 + Math.sin(elapsed * 0.0014) * 0.04 + pointerY * 0.07;
      appleGroup.rotation.z = -0.03 + Math.cos(elapsed * 0.0015) * 0.02;

      if (leafMesh) {
        leafMesh.rotation.z = -0.35 + Math.sin(elapsed * 0.004) * 0.08;
        leafMesh.rotation.y = 0.55 + Math.cos(elapsed * 0.0032) * 0.05;
      }

      if (highlightMesh) {
        highlightMesh.material.opacity = 0.18 + Math.sin(elapsed * 0.003) * 0.1;
      }

      if (elapsed >= FADE_START) {
        overlay.classList.add('is-fading');
        const fadeP = Math.min(1, (elapsed - FADE_START) / (DURATION - FADE_START));
        const fadeEase = fadeP * fadeP * (3 - 2 * fadeP);
        const alpha = Math.max(0, 1 - fadeEase);
        fadeMaterials.forEach((m) => { m.opacity = alpha; });
        if (highlightMesh) highlightMesh.material.opacity = 0.28 * alpha;
        appleGroup.position.y = 0.2 + floatY + fadeEase * 0.45;
        appleGroup.scale.setScalar(1.15 + fadeEase * 0.1);
      } else {
        appleGroup.position.y = 0.2 + floatY;
        appleGroup.scale.setScalar(0.95 + enterEase * 0.2);
      }

      renderer.render(scene, camera);

      if (t >= 1) {
        finishIntro();
      } else {
        rafId = requestAnimationFrame(animate);
      }
    }

    rafId = requestAnimationFrame(animate);
  }

  if (skipBtn) skipBtn.addEventListener('click', finishIntro);
  if (replayBtn) replayBtn.addEventListener('click', startIntro);

  const skipRequested = new URLSearchParams(window.location.search).get('skipIntro') === '1';
  const v3DefaultOff = document.body.classList.contains('page-v3');
  const mobileSkip = window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  if (skipRequested || v3DefaultOff || mobileSkip || overlay.classList.contains('is-done')) {
    finishIntro();
  } else {
    startIntro();
  }
}
