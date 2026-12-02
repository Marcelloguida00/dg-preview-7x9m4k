import * as THREE from './assets/vendor/three.module.min.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const overlay = document.getElementById('intro3d');
const canvas = document.getElementById('stethoscopeCanvas');
const skipBtn = document.getElementById('skipIntroBtn');
const replayBtn = document.getElementById('replayIntroBtn');

if (overlay && canvas) {
  let renderer, scene, camera, stethGroup, pulseRing, rafId;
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

  function createStethoscope() {
    const group = new THREE.Group();

    const chromeMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0xe6ece8,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
    }));

    const darkChromeMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x2c4737,
      metalness: 0.78,
      roughness: 0.24,
      clearcoat: 0.4,
    }));

    const tubingMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x143e26,
      metalness: 0.04,
      roughness: 0.42,
      clearcoat: 0.18,
      clearcoatRoughness: 0.35,
    }));

    const oliveMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x608334,
      metalness: 0.05,
      roughness: 0.38,
      clearcoat: 0.2,
    }));

    const diaphragmMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0xf7feef,
      metalness: 0.05,
      roughness: 0.25,
      clearcoat: 0.5,
    }));

    // 1. Acoustic flexible main tubing (graceful J/U curve from Y-junction down to chestpiece)
    const mainTubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(-0.04, -0.45, 0.06),
      new THREE.Vector3(-0.34, -1.28, 0.12),
      new THREE.Vector3(0.08, -1.78, 0.14),
      new THREE.Vector3(0.72, -1.58, 0.1),
      new THREE.Vector3(0.95, -0.96, 0.04),
    ]);
    const mainTube = new THREE.Mesh(
      new THREE.TubeGeometry(mainTubeCurve, 72, 0.072, 20, false),
      tubingMat
    );
    group.add(mainTube);

    // 2. Y-Junction collar
    const yCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.095, 0.28, 28),
      darkChromeMat
    );
    yCollar.position.set(0, 0.32, 0);
    group.add(yCollar);

    // 3. Left & Right upper tubing sleeves + stainless binaural arms
    [-1, 1].forEach((side) => {
      const lowerBranch = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.38, 0),
        new THREE.Vector3(side * 0.26, 0.66, 0.02),
        new THREE.Vector3(side * 0.52, 0.94, 0.02),
      ]);
      group.add(
        new THREE.Mesh(new THREE.TubeGeometry(lowerBranch, 28, 0.056, 16, false), tubingMat)
      );

      // Chrome connector ferrule
      const ferrule = new THREE.Mesh(
        new THREE.CylinderGeometry(0.062, 0.062, 0.1, 20),
        chromeMat
      );
      ferrule.position.set(side * 0.52, 0.94, 0.02);
      ferrule.rotation.z = -side * 0.65;
      group.add(ferrule);

      // Brushed metal headset arm
      const metalArm = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.52, 0.94, 0.02),
        new THREE.Vector3(side * 0.78, 1.38, 0.01),
        new THREE.Vector3(side * 0.72, 1.88, -0.02),
        new THREE.Vector3(side * 0.36, 2.02, -0.03),
      ]);
      group.add(
        new THREE.Mesh(new THREE.TubeGeometry(metalArm, 40, 0.042, 18, false), chromeMat)
      );

      // Ergonomic olive ear tip
      const earTip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 18), oliveMat);
      earTip.scale.set(1.25, 0.85, 0.85);
      earTip.position.set(side * 0.31, 2.01, -0.03);
      earTip.rotation.z = side * 0.22;
      group.add(earTip);
    });

    // Subtle tension spring bar between binaural arms
    const springCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, 0.72, -0.01),
      new THREE.Vector3(0, 0.86, -0.02),
      new THREE.Vector3(0.32, 0.72, -0.01),
    ]);
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(springCurve, 24, 0.02, 12, false), chromeMat)
    );

    // 4. Sculpted Dual-Head Chestpiece (testina + membrana)
    const chestpiece = new THREE.Group();
    chestpiece.position.set(1.04, -0.78, 0.06);
    chestpiece.rotation.set(0.25, -0.35, -0.2);

    // Stem connecting tube to chestpiece
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.26, 24), chromeMat);
    stem.position.set(-0.08, -0.22, -0.02);
    stem.rotation.z = -0.35;
    chestpiece.add(stem);

    // Main cylindrical steel housing
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.16, 48), chromeMat);
    body.rotation.x = Math.PI / 2;
    chestpiece.add(body);

    // Non-chill outer sage/olive bezel ring
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.042, 20, 48), oliveMat);
    bezel.position.z = 0.072;
    chestpiece.add(bezel);

    // Inner diaphragm face
    const diaphragm = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.385, 0.02, 48), diaphragmMat);
    diaphragm.rotation.x = Math.PI / 2;
    diaphragm.position.z = 0.075;
    chestpiece.add(diaphragm);

    // Engraved concentric metallic ring on diaphragm
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 14, 48), chromeMat);
    innerRing.position.z = 0.088;
    chestpiece.add(innerRing);

    // Center accent dot
    const centerDot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.022, 24), darkChromeMat);
    centerDot.rotation.x = Math.PI / 2;
    centerDot.position.z = 0.082;
    chestpiece.add(centerDot);

    // Rear pediatric bell
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 36), chromeMat);
    bell.rotation.x = Math.PI / 2;
    bell.position.z = -0.11;
    chestpiece.add(bell);

    // Acoustic pulse ring expanding from chestpiece
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x608334,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    pulseRing = new THREE.Mesh(new THREE.RingGeometry(0.44, 0.48, 48), pulseMat);
    pulseRing.position.z = 0.095;
    chestpiece.add(pulseRing);

    group.add(chestpiece);

    // Center the whole stethoscope cleanly above the caption
    group.position.set(-0.14, 0.28, 0);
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
    camera.position.set(0, 0.1, 7.9);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa8ca7e, 1.5);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.AmbientLight(0xf7feef, 0.7);
    scene.add(fillLight);

    stethGroup = createStethoscope();
    scene.add(stethGroup);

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
    stethGroup.scale.setScalar(0.9);
    handleResize();

    running = true;
    startTime = performance.now();

    const DURATION = 2850;
    const FADE_START = 1650;

    function animate(now) {
      if (!running) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION);

      // Entry scale easing (0..700ms)
      const enterP = Math.min(1, elapsed / 750);
      const enterEase = 1 - Math.pow(1 - enterP, 3);

      // Gentle floating 3D rotation + subtle mouse parallax
      const floatY = Math.sin(elapsed * 0.0022) * 0.08;
      stethGroup.rotation.y = -0.55 + enterEase * 0.55 + elapsed * 0.00038 + pointerX * 0.16;
      stethGroup.rotation.x = 0.12 + Math.sin(elapsed * 0.0014) * 0.06 + pointerY * 0.1;
      stethGroup.rotation.z = -0.06 + Math.cos(elapsed * 0.0016) * 0.03;

      // Acoustic pulse ring wave
      if (pulseRing) {
        const pulseCycle = (elapsed % 1400) / 1400;
        const pScale = 1 + pulseCycle * 0.85;
        pulseRing.scale.set(pScale, pScale, 1);
        pulseRing.material.opacity = (1 - pulseCycle) * 0.45 * (elapsed > FADE_START ? Math.max(0, 1 - (elapsed - FADE_START) / 900) : 1);
      }

      // Smooth fade-out & lift phase
      if (elapsed >= FADE_START) {
        overlay.classList.add('is-fading');
        const fadeP = Math.min(1, (elapsed - FADE_START) / (DURATION - FADE_START));
        const fadeEase = fadeP * fadeP * (3 - 2 * fadeP);
        const alpha = Math.max(0, 1 - fadeEase);
        fadeMaterials.forEach((m) => { m.opacity = alpha; });
        stethGroup.position.y = 0.28 + floatY + fadeEase * 0.55;
        stethGroup.scale.setScalar(1 + fadeEase * 0.14);
      } else {
        stethGroup.position.y = 0.28 + floatY;
        stethGroup.scale.setScalar(0.84 + enterEase * 0.16);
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
  if (skipRequested || v3DefaultOff || overlay.classList.contains('is-done')) {
    finishIntro();
  } else {
    startIntro();
  }
}
