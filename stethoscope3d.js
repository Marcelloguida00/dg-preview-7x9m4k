import * as THREE from './assets/vendor/three.module.min.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const overlay = document.getElementById('intro3d');
const canvas = document.getElementById('stethoscopeCanvas');
const skipBtn = document.getElementById('skipIntroBtn');
const replayBtn = document.getElementById('replayIntroBtn');

if (overlay && canvas) {
  let renderer, scene, camera, biaGroup, scanPlane, electrodeGlow, rafId;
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

  /** Procedural BIA analyzer: body + LCD + hand electrodes + current pulse */
  function createBiaAnalyzer() {
    const group = new THREE.Group();

    const shellMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0xf4f7f2,
      metalness: 0.18,
      roughness: 0.32,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    }));

    const darkMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x1d3a28,
      metalness: 0.45,
      roughness: 0.28,
      clearcoat: 0.35,
    }));

    const accentMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x608334,
      metalness: 0.2,
      roughness: 0.35,
      clearcoat: 0.4,
    }));

    const chromeMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0xd8e0d6,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.5,
    }));

    const screenMat = registerMat(new THREE.MeshPhysicalMaterial({
      color: 0x0d2216,
      metalness: 0.1,
      roughness: 0.2,
      emissive: 0x2f5a38,
      emissiveIntensity: 0.55,
    }));

    const glowMat = registerMat(new THREE.MeshBasicMaterial({
      color: 0xa8ca7e,
      transparent: true,
      opacity: 0.55,
    }));

    // Main handheld analyzer body
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.92, 0.28), shellMat);
    body.position.set(0, 0.15, 0);
    group.add(body);

    // Soft edge bevels (side rails)
    [-0.78, 0.78].forEach((x) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.88, 0.3), accentMat);
      rail.position.set(x, 0.15, 0);
      group.add(rail);
    });

    // LCD screen
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.52, 0.04), darkMat);
    bezel.position.set(0, 0.28, 0.16);
    group.add(bezel);

    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.42, 0.03), screenMat);
    screen.position.set(0, 0.28, 0.185);
    group.add(screen);

    // Scanning plane on LCD
    scanPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 0.035),
      registerMat(new THREE.MeshBasicMaterial({
        color: 0xc5e39a,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      }))
    );
    scanPlane.position.set(0, 0.38, 0.205);
    group.add(scanPlane);

    // Mini waveform bars on screen
    for (let i = 0; i < 7; i += 1) {
      const barH = 0.08 + (i % 3) * 0.05;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, barH, 0.02),
        registerMat(new THREE.MeshBasicMaterial({ color: 0x8fbf5a, transparent: true, opacity: 0.9 }))
      );
      bar.position.set(-0.36 + i * 0.12, 0.18 + barH * 0.35, 0.205);
      group.add(bar);
    }

    // Control dial + status LED
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 28), chromeMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(-0.48, -0.18, 0.17);
    group.add(dial);

    const led = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), glowMat);
    led.position.set(0.52, -0.18, 0.18);
    group.add(led);
    electrodeGlow = led;

    // Hand electrode grips (left / right)
    [-1, 1].forEach((side) => {
      const grip = new THREE.Group();
      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.1, 0.72, 24),
        darkMat
      );
      handle.rotation.z = Math.PI / 2;
      grip.add(handle);

      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 24), chromeMat);
      pad.rotation.z = Math.PI / 2;
      pad.position.x = side * 0.28;
      grip.add(pad);

      const contact = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.018, 12, 28),
        glowMat.clone()
      );
      fadeMaterials.push(contact.material);
      contact.rotation.y = Math.PI / 2;
      contact.position.x = side * 0.28;
      grip.add(contact);

      grip.position.set(side * 1.22, 0.12, 0.02);
      grip.rotation.z = side * 0.08;
      group.add(grip);

      // Cable from body to grip
      const cable = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.72, -0.22, 0.05),
        new THREE.Vector3(side * 0.92, -0.42, 0.08),
        new THREE.Vector3(side * 1.08, -0.18, 0.04),
        new THREE.Vector3(side * 1.18, 0.05, 0.02),
      ]);
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(cable, 40, 0.022, 10, false),
          accentMat
        )
      );
    });

    // Footplate / base electrode strip (composition cue)
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.7), shellMat);
    base.position.set(0, -0.78, 0.05);
    group.add(base);

    const basePadL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.42), chromeMat);
    basePadL.position.set(-0.42, -0.72, 0.05);
    group.add(basePadL);
    const basePadR = basePadL.clone();
    basePadR.position.x = 0.42;
    group.add(basePadR);

    // Soft current arc between hand electrodes
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.012, 10, 64, Math.PI * 0.85),
      registerMat(new THREE.MeshBasicMaterial({
        color: 0xa8ca7e,
        transparent: true,
        opacity: 0.35,
      }))
    );
    arc.rotation.x = Math.PI / 2.4;
    arc.position.set(0, 0.35, 0.2);
    group.add(arc);

    group.position.set(0, 0.35, 0);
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
    renderer.toneMappingExposure = 1.12;

    scene = new THREE.Scene();
    scene.environment = buildStudioEnv(renderer);

    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.15, 7.2);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa8ca7e, 1.4);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.AmbientLight(0xf7feef, 0.72);
    scene.add(fillLight);

    biaGroup = createBiaAnalyzer();
    scene.add(biaGroup);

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
    biaGroup.scale.setScalar(0.9);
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

      const floatY = Math.sin(elapsed * 0.0022) * 0.06;
      biaGroup.rotation.y = -0.45 + enterEase * 0.45 + elapsed * 0.00032 + pointerX * 0.14;
      biaGroup.rotation.x = 0.1 + Math.sin(elapsed * 0.0014) * 0.05 + pointerY * 0.08;
      biaGroup.rotation.z = -0.04 + Math.cos(elapsed * 0.0016) * 0.025;

      // LCD scan line
      if (scanPlane) {
        const scanCycle = (elapsed % 1100) / 1100;
        scanPlane.position.y = 0.42 - scanCycle * 0.28;
        scanPlane.material.opacity = 0.35 + (1 - Math.abs(scanCycle - 0.5) * 2) * 0.5;
      }

      // Electrode LED pulse (current flow cue)
      if (electrodeGlow) {
        const pulse = 0.45 + Math.sin(elapsed * 0.01) * 0.35;
        electrodeGlow.material.opacity = pulse;
        electrodeGlow.scale.setScalar(0.9 + pulse * 0.35);
      }

      if (elapsed >= FADE_START) {
        overlay.classList.add('is-fading');
        const fadeP = Math.min(1, (elapsed - FADE_START) / (DURATION - FADE_START));
        const fadeEase = fadeP * fadeP * (3 - 2 * fadeP);
        const alpha = Math.max(0, 1 - fadeEase);
        fadeMaterials.forEach((m) => { m.opacity = alpha; });
        biaGroup.position.y = 0.35 + floatY + fadeEase * 0.5;
        biaGroup.scale.setScalar(1 + fadeEase * 0.12);
      } else {
        biaGroup.position.y = 0.35 + floatY;
        biaGroup.scale.setScalar(0.84 + enterEase * 0.16);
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
