import * as THREE from "../assets/vendor/three/three.module.js";
import { GLTFLoader } from "../assets/vendor/three/GLTFLoader.js";
import { RoomEnvironment } from "../assets/vendor/three/RoomEnvironment.js";

(() => {
  "use strict";

  const canvas = document.getElementById("hm-heart-canvas");
  const fallback = document.getElementById("hm-heart-fallback");
  if (!canvas) return;

  function showFallback() {
    canvas.style.display = "none";
    if (fallback) fallback.hidden = false;
  }

  let gl = null;
  try {
    gl = canvas.getContext("webgl2", { antialias: true, alpha: true, preserveDrawingBuffer: false })
      || canvas.getContext("webgl", { antialias: true, alpha: true });
  } catch (e) {
    gl = null;
  }
  if (!gl) {
    showFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    showFallback();
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = () => window.innerWidth <= 900;

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.02, 4.35);

  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
  } catch (e) {
    // Lights provide fallback reflections
  }

  // Cinematic studio lighting tuned to reference image
  const hemi = new THREE.HemisphereLight(0xd8f5ff, 0x08131d, 1.35);
  scene.add(hemi);

  // Strong icy-cyan upper-right rim light (creates bright glass aortic highlights)
  const rimCyan = new THREE.DirectionalLight(0x9be9fa, 3.8);
  rimCyan.position.set(3.2, 3.8, -2.0);
  scene.add(rimCyan);

  // Cool medical-blue key light from upper-left front
  const keyBlue = new THREE.DirectionalLight(0x74b8e8, 2.4);
  keyBlue.position.set(-3.4, 2.0, 4.0);
  scene.add(keyBlue);

  // Crisp left silhouette rim
  const rimLeft = new THREE.DirectionalLight(0xe0f8ff, 2.2);
  rimLeft.position.set(-3.5, -0.8, -2.2);
  scene.add(rimLeft);

  // Warm golden-amber subsurface core light (visible in upper-center of reference heart)
  const coreWarmLight = new THREE.PointLight(0xffd093, 3.4, 5.2, 1.4);
  coreWarmLight.position.set(0.35, 0.45, 0.85);
  scene.add(coreWarmLight);

  // Deep sapphire-cyan underfill
  const fillCyan = new THREE.PointLight(0x52b6dc, 2.6, 6.0, 1.5);
  fillCyan.position.set(-0.3, -0.65, 1.4);
  scene.add(fillCyan);

  // Subtle green bottom-right ambient bounce
  const accentGreen = new THREE.PointLight(0x39d927, 0.65, 6.5, 2.0);
  accentGreen.position.set(2.4, -2.0, 1.0);
  scene.add(accentGreen);

  // Ambient floating micro-particles
  const particleCount = isSmallScreen() ? 24 : 56;
  const particlePos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const r = 1.4 + Math.random() * 1.45;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    particlePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    particlePos[i * 3 + 1] = r * Math.cos(phi) * 0.9;
    particlePos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x83d9e9,
    size: 0.022,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  const heartPivot = new THREE.Group();
  const heartCenterGroup = new THREE.Group();
  heartPivot.add(heartCenterGroup);
  scene.add(heartPivot);

  /**
   * Transforms biological diffuse texture into icy-blue/sapphire translucent glass
   * color + vascular glow map while keeping all anatomical vessels & fat ridges.
   */
  function remapHeartTextures(origMap) {
    if (!origMap || !origMap.image) return { colorTex: null, glowTex: null };
    const img = origMap.image;
    const size = 1024;
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = size;
    colorCanvas.height = size;
    const cCtx = colorCanvas.getContext("2d");

    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = size;
    glowCanvas.height = size;
    const gCtx = glowCanvas.getContext("2d");

    cCtx.drawImage(img, 0, 0, size, size);
    const srcData = cCtx.getImageData(0, 0, size, size);
    const px = srcData.data;
    const glowData = gCtx.createImageData(size, size);
    const gp = glowData.data;

    for (let i = 0; i < px.length; i += 4) {
      const r = px[i];
      const g = px[i + 1];
      const b = px[i + 2];
      // Biological luminance + fat-ridge contrast
      const lum = (0.28 * r + 0.54 * g + 0.18 * b) / 255;
      const t = Math.min(1, Math.max(0, (lum - 0.06) / 0.68));
      const ridge = Math.pow(t, 1.35);

      // Deep sapphire myocardium -> icy steel-cyan -> luminous frosted pearl ridges
      const outR = Math.round(10 + ridge * 172 + Math.pow(t, 3) * 48);
      const outG = Math.round(38 + ridge * 188 + Math.pow(t, 3) * 26);
      const outB = Math.round(68 + ridge * 175 + Math.pow(t, 3) * 12);

      px[i] = Math.min(255, outR);
      px[i + 1] = Math.min(255, outG);
      px[i + 2] = Math.min(255, outB);

      // Subtle glowing veins & highlights
      const glow = Math.pow(t, 1.8);
      gp[i] = Math.round(38 * glow + 120 * Math.pow(t, 4));
      gp[i + 1] = Math.round(165 * glow + 70 * Math.pow(t, 4));
      gp[i + 2] = Math.round(220 * glow + 35 * Math.pow(t, 4));
      gp[i + 3] = 255;
    }

    cCtx.putImageData(srcData, 0, 0);
    gCtx.putImageData(glowData, 0, 0);

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.flipY = origMap.flipY;
    colorTex.anisotropy = 4;

    const glowTex = new THREE.CanvasTexture(glowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    glowTex.flipY = origMap.flipY;

    return { colorTex, glowTex };
  }

  const shaderUniforms = {
    uBeat: { value: 0 },
    uAtrialBeat: { value: 0 },
    uTime: { value: 0 },
  };

  function createCrystallineHeartMaterial(origMat) {
    const { colorTex, glowTex } = remapHeartTextures(origMat ? origMat.map : null);

    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: colorTex,
      normalMap: origMat ? origMat.normalMap : null,
      normalScale: new THREE.Vector2(1.45, 1.45),
      roughnessMap: origMat ? origMat.roughnessMap : null,
      roughness: 0.2,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      ior: 1.48,
      reflectivity: 1.0,
      iridescence: 0.36,
      iridescenceIOR: 1.33,
      sheen: 0.9,
      sheenRoughness: 0.22,
      sheenColor: new THREE.Color(0x9be9fa),
      emissiveMap: glowTex,
      emissive: new THREE.Color(0x46b8de),
      emissiveIntensity: 0.42,
      side: THREE.DoubleSide,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uBeat = shaderUniforms.uBeat;
      shader.uniforms.uAtrialBeat = shaderUniforms.uAtrialBeat;
      shader.uniforms.uTime = shaderUniforms.uTime;

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
           uniform float uBeat;
           uniform float uAtrialBeat;
           varying vec3 vHeartLocalPos;`
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           vHeartLocalPos = position;
           // Spatial lub-dub contraction wave along cardiac axis
           float upperWeight = smoothstep(-0.1, 1.1, position.y);
           float lowerWeight = 1.0 - upperWeight;
           float pulseAmount = (uBeat * 0.044 * lowerWeight) + (uAtrialBeat * 0.036 * upperWeight);
           transformed += normalize(normal) * (pulseAmount * 0.65);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
           uniform float uBeat;
           varying vec3 vHeartLocalPos;`
        )
        .replace(
          "#include <dithering_fragment>",
          `
           // Glass Fresnel edge glow + subtle warm internal core scatter
           vec3 viewN = normalize(vNormal);
           vec3 viewDir = normalize(vViewPosition);
           float fresnel = pow(1.0 - clamp(abs(dot(viewN, viewDir)), 0.0, 1.0), 2.35);
           vec3 icyRim = vec3(0.55, 0.91, 1.0) * fresnel * (0.72 + uBeat * 0.25);

           // Warm golden refraction tint near upper anterior chambers (matches reference)
           float warmMask = smoothstep(-0.2, 0.9, vHeartLocalPos.y) * smoothstep(-0.2, 0.8, vHeartLocalPos.z);
           vec3 warmInner = vec3(1.0, 0.78, 0.48) * warmMask * (0.09 + fresnel * 0.14);

           gl_FragColor.rgb += icyRim + warmInner;
           #include <dithering_fragment>`
        );
    };

    return mat;
  }

  let loadedModel = null;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPX = 0;
  let smoothPY = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let baseScale = 1;
  let currentBeatValue = 0;

  function layoutHeroHeart() {
    const rect = canvas.parentElement
      ? canvas.parentElement.getBoundingClientRect()
      : canvas.getBoundingClientRect();
    const width = Math.max(280, rect.width || window.innerWidth);
    const height = Math.max(280, rect.height || window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    if (!loadedModel) return;
    const mobile = window.innerWidth <= 900;
    const tablet = window.innerWidth > 900 && window.innerWidth <= 1180;
    const targetScale = mobile ? baseScale * 0.94 : tablet ? baseScale * 1.08 : baseScale * 1.24;
    heartCenterGroup.scale.setScalar(targetScale);
    heartPivot.position.x = mobile ? 0 : tablet ? 0.18 : 0.25;
    heartPivot.position.y = mobile ? 0.02 : -0.02;
  }

  new GLTFLoader().load(
    "assets/anatomy/heart.glb",
    (gltf) => {
      const model = gltf.scene;
      const overlayMeshes = [];

      model.traverse((node) => {
        if (!node.isMesh) return;
        node.frustumCulled = false;
        const origMat = node.material;
        node.material = createCrystallineHeartMaterial(origMat);

        // Add subtle crystalline glass envelope clone for depth
        const shell = new THREE.Mesh(
          node.geometry,
          new THREE.MeshBasicMaterial({
            color: 0x83d9e9,
            transparent: true,
            opacity: 0.075,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.FrontSide,
          })
        );
        shell.scale.setScalar(1.006);
        overlayMeshes.push({ parent: node, shell });
      });

      overlayMeshes.forEach(({ parent, shell }) => parent.add(shell));

      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      baseScale = 2.02 / maxDim;

      model.position.sub(center);
      // Slight natural anatomical presentation facing camera
      heartCenterGroup.add(model);
      heartCenterGroup.rotation.set(0.06, -0.22, -0.04);
      loadedModel = model;
      layoutHeroHeart();
    },
    undefined,
    () => {
      showFallback();
    }
  );

  window.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    if (isDragging) {
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      dragYaw += dx * 0.0075;
      dragPitch = Math.max(-0.55, Math.min(0.55, dragPitch + dy * 0.0055));
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    }
  });

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
  });
  window.addEventListener("pointerup", () => { isDragging = false; });
  window.addEventListener("resize", layoutHeroHeart);

  function cardiacWave(phase) {
    const lub = Math.exp(-Math.pow((phase - 0.16) / 0.052, 2));
    const dub = 0.62 * Math.exp(-Math.pow((phase - 0.34) / 0.046, 2));
    return Math.min(1, lub + dub);
  }

  function atriumWave(phase) {
    return Math.exp(-Math.pow((phase - 0.07) / 0.048, 2));
  }

  let heroVisible = true;
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      heroVisible = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.02 });
    obs.observe(canvas);
  }

  // Sync live 3D heart snapshot onto Card C scan thumbnail
  let lastScanDraw = 0;
  function updateScanThumbnail(now) {
    if (now - lastScanDraw < 110) return;
    lastScanDraw = now;
    const mini = document.getElementById("hm-scan-mini");
    if (!mini) return;
    const mCtx = mini.getContext("2d");
    if (!mCtx || !canvas.width || !canvas.height) return;
    const cropSize = Math.min(canvas.width, canvas.height) * 0.68;
    const sx = Math.max(0, canvas.width * 0.56 - cropSize * 0.5);
    const sy = Math.max(0, canvas.height * 0.5 - cropSize * 0.5);
    mCtx.clearRect(0, 0, mini.width, mini.height);
    mCtx.drawImage(canvas, sx, sy, cropSize, cropSize, 0, 0, mini.width, mini.height);
  }

  let spinAngle = 0;
  let lastTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const overviewPage = document.getElementById("page-overview");
    if (document.hidden || !overviewPage || !overviewPage.classList.contains("active") || !heroVisible) {
      return;
    }

    const t = now * 0.001;
    const phase = (t * 1.15) % 1;
    const beat = reduceMotion ? 0 : cardiacWave(phase);
    const aBeat = reduceMotion ? 0 : atriumWave(phase);
    currentBeatValue = beat;

    shaderUniforms.uBeat.value = beat;
    shaderUniforms.uAtrialBeat.value = aBeat;
    shaderUniforms.uTime.value = t;

    smoothPX += (pointerX - smoothPX) * Math.min(1, dt * 4.5);
    smoothPY += (pointerY - smoothPY) * Math.min(1, dt * 4.5);
    if (!isDragging) {
      dragYaw *= Math.pow(0.28, dt);
      dragPitch *= Math.pow(0.28, dt);
    }

    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
    const targetCamZ = 4.35 - scrollProgress * 0.72;
    const targetCamY = 0.02 - scrollProgress * 0.2;
    camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 5);
    camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 5);

    if (loadedModel) {
      if (!reduceMotion) {
        spinAngle += dt * 0.22;
      }
      heartPivot.rotation.y = Math.sin(spinAngle) * 0.34 + smoothPX * 0.24 + dragYaw + scrollProgress * 0.48;
      heartPivot.rotation.x = smoothPY * 0.14 + dragPitch;
      if (!reduceMotion) {
        heartPivot.position.y = (isSmallScreen() ? 0.02 : -0.02) + Math.sin(t * 1.4) * 0.032;
      }

      const scaleBoost = 1 + beat * 0.032;
      heartPivot.scale.set(scaleBoost, 1 + beat * 0.02, scaleBoost);
    }

    coreWarmLight.intensity = 3.1 + beat * 1.8;
    fillCyan.intensity = 2.4 + beat * 1.2;
    if (!reduceMotion) {
      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.14) * 0.08;
    }

    renderer.render(scene, camera);
    updateScanThumbnail(now);
  }

  requestAnimationFrame(animate);

  window.HMedicalHeart = {
    getBeatIntensity: () => currentBeatValue,
    relayout: layoutHeroHeart,
  };
})();
