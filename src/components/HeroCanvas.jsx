import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sm = (a, b, t) => clamp01((t - a) / (b - a));
const eOut = (x) => 1 - Math.pow(1 - x, 3);
const eIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const lerp = (a, b, k) => a + (b - a) * k;

function mulberry32(seed) {
  let a = seed;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * HeroCanvas
 * - 평소: 마우스 커서 움직임과 스크롤에 반응하는 3D CAD 와이어프레임 & 드론 3축 자이로 코어
 * - 오프닝(Concept 2 — 3D CAD Assembly) 활성 시:
 *   동일한 단일 Three.js 코어가 화면 정중앙 CAD 도면 위에서 삼각형 단위로 실시간 조립된 뒤
 *   끊김 없는 원테이크(One-Take)로 우측 메인 위치로 이동·안착
 */
export default function HeroCanvas({ theme, introBridgeRef }) {
  const containerRef = useRef(null);
  const materialsRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
    const mats = materialsRef.current;
    if (!mats) return;

    const isDark = theme === 'dark';
    mats.wireMain.color.set(isDark ? '#38bdf8' : '#0284c7');
    mats.innerSolid.color.set(isDark ? '#0f172a' : '#e0f2fe');
    mats.innerSolid.emissive.set(isDark ? '#0ea5e9' : '#38bdf8');
    mats.ringPrimary.color.set(isDark ? '#2dd4bf' : '#0d9488');
    mats.ringSecondary.color.set(isDark ? '#94a3b8' : '#475569');
    mats.nodes.color.set(isDark ? '#38bdf8' : '#0369a1');
    mats.particles.color.set(isDark ? '#7dd3fc' : '#0284c7');
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const isDarkInit = document.documentElement.getAttribute('data-theme') !== 'light';

    const scene = new THREE.Scene();
    const FOV = 42;
    const CAM_Z = 7.2;
    const WORLD_HALF_H = CAM_Z * Math.tan((FOV * Math.PI) / 360);

    const camera = new THREE.PerspectiveCamera(
      FOV,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, CAM_Z);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // 조명
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.1);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // 반응형 기본 안착 좌표 계산
    const getRestTarget = () => {
      const w = container.clientWidth;
      if (w >= 960) {
        return { x: 1.85, y: 0.05, z: 0, s: 1 };
      }
      if (w >= 640) {
        return { x: 0.9, y: 0.1, z: -0.5, s: 0.88 };
      }
      return { x: 0, y: 0.25, z: -1.1, s: 0.76 };
    };

    const rootGroup = new THREE.Group();
    const initialRest = getRestTarget();
    rootGroup.position.set(initialRest.x, initialRest.y, initialRest.z);
    rootGroup.scale.setScalar(initialRest.s);
    scene.add(rootGroup);

    // 머티리얼 정의
    const wireMainMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? '#38bdf8' : '#0284c7',
      wireframe: true,
      transparent: true,
      opacity: isDarkInit ? 0.55 : 0.42,
    });

    const innerSolidMat = new THREE.MeshStandardMaterial({
      color: isDarkInit ? '#0f172a' : '#e0f2fe',
      emissive: isDarkInit ? '#0ea5e9' : '#38bdf8',
      emissiveIntensity: isDarkInit ? 0.28 : 0.12,
      flatShading: true,
      roughness: 0.35,
      metalness: 0.65,
      transparent: true,
      opacity: 0.86,
    });

    const ringPrimaryMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? '#2dd4bf' : '#0d9488',
      transparent: true,
      opacity: isDarkInit ? 0.48 : 0.38,
    });

    const ringSecondaryMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? '#94a3b8' : '#475569',
      transparent: true,
      opacity: isDarkInit ? 0.28 : 0.24,
      wireframe: true,
    });

    const nodeMat = new THREE.MeshBasicMaterial({
      color: isDarkInit ? '#38bdf8' : '#0369a1',
      transparent: true,
      opacity: 1,
    });

    const particlesMat = new THREE.PointsMaterial({
      color: isDarkInit ? '#7dd3fc' : '#0284c7',
      size: 0.036,
      transparent: true,
      opacity: isDarkInit ? 0.55 : 0.38,
    });

    materialsRef.current = {
      wireMain: wireMainMat,
      innerSolid: innerSolidMat,
      ringPrimary: ringPrimaryMat,
      ringSecondary: ringSecondaryMat,
      nodes: nodeMat,
      particles: particlesMat,
    };

    // 1) 중앙 3D CAD 와이어프레임 메쉬 (오프닝 조립용 삼각형 오프셋 사전 계산)
    const outerGeo = new THREE.IcosahedronGeometry(1.28, 1);
    const outerBase = outerGeo.attributes.position.array.slice();
    const triCount = outerBase.length / 9;
    const rng = mulberry32(7);
    const triOff = [];
    const triDelay = [];
    for (let i = 0; i < triCount; i += 1) {
      const dir = new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5)
        .normalize()
        .multiplyScalar(2.9 + rng() * 2.9);
      triOff.push(dir);
      triDelay.push(rng() * 0.5);
    }

    const outerMesh = new THREE.Mesh(outerGeo, wireMainMat);
    rootGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.78, 0);
    const innerMesh = new THREE.Mesh(innerGeo, innerSolidMat);
    rootGroup.add(innerMesh);

    // 2) 드론 자이로스코프(IMU) 짐벌 링 3축
    const ringGeo1 = new THREE.TorusGeometry(1.78, 0.014, 12, 96);
    const ring1 = new THREE.Mesh(ringGeo1, ringPrimaryMat);
    ring1.rotation.x = Math.PI * 0.35;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.12, 0.011, 12, 96);
    const ring2 = new THREE.Mesh(ringGeo2, ringSecondaryMat);
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.18;
    rootGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.46, 0.009, 8, 64);
    const ring3 = new THREE.Mesh(ringGeo3, ringPrimaryMat);
    ring3.rotation.z = Math.PI * 0.22;
    ring3.rotation.x = Math.PI * 0.5;
    rootGroup.add(ring3);

    // 3) 쿼드로터/센서 위성 노드 4개
    const satelliteGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.08, 0);
    const angles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    angles.forEach((ang, idx) => {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const radius = 2.12;
      node.position.set(
        Math.cos(ang) * radius,
        (idx % 2 === 0 ? 1 : -1) * 0.22,
        Math.sin(ang) * radius
      );
      satelliteGroup.add(node);
    });
    rootGroup.add(satelliteGroup);

    // 4) 주변 텔레메트리 포인트 클라우드 파티클
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const pr = mulberry32(21);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 2.6 + pr() * 2.8;
      const theta = pr() * Math.PI * 2;
      const phi = Math.acos(2 * pr() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particleSystem);

    // 인터랙션 상태
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let pulseBoost = 0;
    let geometrySettled = true;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointer.targetX = nx;
      pointer.targetY = ny;
    };

    const onClick = () => {
      pulseBoost = 0.22;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const applyBaseOpacities = (wf = 1, glow = 0) => {
      const isDark = themeRef.current === 'dark';
      const baseWire = isDark ? 0.55 : 0.42;
      const baseEmissive = isDark ? 0.28 : 0.12;
      const baseRingP = isDark ? 0.48 : 0.38;
      const baseRingS = isDark ? 0.28 : 0.24;
      const basePart = isDark ? 0.55 : 0.38;

      wireMainMat.opacity = clamp01(baseWire * wf * (1 + glow * 0.6));
      innerSolidMat.opacity = 0.86 * wf;
      innerSolidMat.emissiveIntensity = baseEmissive + glow * 1.25;
      ringPrimaryMat.opacity = clamp01(baseRingP * wf * (1 + glow * 0.9));
      ringSecondaryMat.opacity = baseRingS * wf;
      nodeMat.opacity = wf;
      particlesMat.opacity = basePart * wf;
    };

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.055;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.055;
      pulseBoost *= 0.92;

      const rest = getRestTarget();
      const intro = introBridgeRef?.current;

      if (intro && intro.active) {
        const t = intro.t;
        // 조립 구간: 0.35s ~ 2.15s / 안착 이동 구간: 2.38s ~ 3.28s
        const asm = sm(0.35, 2.15, t);
        const glide = eIO(sm(2.38, 3.28, t));

        // 화면 정중앙(CAD 도면 원점)과 정확히 일치하는 시작 Y 월드 좌표 계산
        const rect = container.getBoundingClientRect();
        const halfRectH = Math.max(rect.height / 2, 1);
        const yCenterWorld =
          WORLD_HALF_H * (1 - (window.innerHeight / 2 - rect.top) / halfRectH);
        const startScale = container.clientWidth < 640 ? 0.86 : 1.1;

        rootGroup.position.set(
          lerp(0, rest.x, glide),
          lerp(yCenterWorld, rest.y, glide),
          lerp(0, rest.z, glide)
        );
        rootGroup.scale.setScalar(lerp(startScale, rest.s, glide));

        // 오프닝 중 회전 → 안착과 동시에 마우스 틸트로 자연스럽게 블렌딩
        const introRotY = Math.sin(elapsed * 0.55) * 0.18;
        const introRotX = -0.08 + Math.cos(elapsed * 0.44) * 0.06;
        const liveRotY = pointer.currentX * 0.45;
        const liveRotX = -pointer.currentY * 0.32;
        rootGroup.rotation.y = lerp(introRotY, liveRotY, glide);
        rootGroup.rotation.x = lerp(introRotX, liveRotX, glide);

        // 삼각형 메쉬 조립
        if (asm < 1) {
          const arr = outerGeo.attributes.position.array;
          for (let i = 0; i < triCount; i += 1) {
            const k = 1 - eOut(clamp01((asm - triDelay[i]) / 0.5));
            const off = triOff[i];
            for (let v = 0; v < 3; v += 1) {
              const idx = i * 9 + v * 3;
              arr[idx] = outerBase[idx] + off.x * k;
              arr[idx + 1] = outerBase[idx + 1] + off.y * k;
              arr[idx + 2] = outerBase[idx + 2] + off.z * k;
            }
          }
          outerGeo.attributes.position.needsUpdate = true;
          geometrySettled = false;
        } else if (!geometrySettled) {
          outerGeo.attributes.position.array.set(outerBase);
          outerGeo.attributes.position.needsUpdate = true;
          geometrySettled = true;
        }

        const snapPulse = t > 2.15 ? 0.18 * Math.exp(-9 * (t - 2.15)) : 0;
        const snapGlow = asm >= 1 ? 0.85 * Math.exp(-4 * (t - 2.15)) : 0;

        outerMesh.rotation.y = elapsed * 0.26;
        outerMesh.rotation.x = elapsed * 0.15;
        outerMesh.scale.setScalar(1 + Math.sin(elapsed * 1.8) * 0.03 + snapPulse);

        innerMesh.rotation.y = -elapsed * 0.38;
        innerMesh.rotation.z = elapsed * 0.22;
        innerMesh.scale.setScalar(
          Math.max(0.001, eBack(sm(0.55, 0.95, asm))) * (1 + snapPulse * 0.7)
        );

        const ringScale = Math.max(0.001, eOut(sm(0.38, 0.9, asm)));
        ring1.scale.setScalar(ringScale);
        ring2.scale.setScalar(ringScale);
        ring3.scale.setScalar(ringScale);

        ring1.rotation.z = elapsed * 0.32;
        ring1.rotation.y = Math.sin(elapsed * 0.4) * 0.35;
        ring2.rotation.x = -elapsed * 0.21;
        ring2.rotation.z = elapsed * 0.16;
        ring3.rotation.y = elapsed * 0.18;

        satelliteGroup.scale.setScalar(Math.max(0.001, eOut(sm(0.6, 1, asm))));
        satelliteGroup.rotation.y = elapsed * 0.48;
        satelliteGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.18;

        particleSystem.scale.setScalar(1 + (1 - eOut(sm(0.18, 1, asm))) * 1.8);
        particleSystem.rotation.y = elapsed * 0.05;

        const wf = clamp01(asm < 1 ? sm(0, 0.14, asm) : 1);
        applyBaseOpacities(wf, snapGlow);
      } else {
        // 일반 인터랙티브 모드
        if (!geometrySettled) {
          outerGeo.attributes.position.array.set(outerBase);
          outerGeo.attributes.position.needsUpdate = true;
          geometrySettled = true;
        }

        rootGroup.position.set(rest.x, rest.y, rest.z);
        rootGroup.scale.setScalar(rest.s);

        const scrollOffset = Math.min(window.scrollY / 900, 1.2);
        rootGroup.rotation.y = pointer.currentX * 0.45 + scrollOffset * 0.55;
        rootGroup.rotation.x = -pointer.currentY * 0.32 + scrollOffset * 0.2;

        outerMesh.rotation.y = elapsed * 0.24;
        outerMesh.rotation.x = elapsed * 0.14;
        const breathe = 1 + Math.sin(elapsed * 1.8) * 0.03 + pulseBoost;
        outerMesh.scale.setScalar(breathe);

        innerMesh.rotation.y = -elapsed * 0.38;
        innerMesh.rotation.z = elapsed * 0.22;
        innerMesh.scale.setScalar(1 + pulseBoost * 0.7);

        ring1.scale.setScalar(1);
        ring2.scale.setScalar(1);
        ring3.scale.setScalar(1);

        ring1.rotation.z = elapsed * 0.32;
        ring1.rotation.y = Math.sin(elapsed * 0.4) * 0.35;

        ring2.rotation.x = -elapsed * 0.21;
        ring2.rotation.z = elapsed * 0.16;

        ring3.rotation.y = elapsed * 0.18;

        satelliteGroup.scale.setScalar(1);
        satelliteGroup.rotation.y = elapsed * 0.48;
        satelliteGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.18;

        particleSystem.scale.setScalar(1);
        particleSystem.rotation.y = elapsed * 0.05;

        applyBaseOpacities(1, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);

      [outerGeo, innerGeo, ringGeo1, ringGeo2, ringGeo3, nodeGeo, particlesGeo].forEach((g) =>
        g.dispose()
      );
      [
        wireMainMat,
        innerSolidMat,
        ringPrimaryMat,
        ringSecondaryMat,
        nodeMat,
        particlesMat,
      ].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [introBridgeRef]);

  return <div ref={containerRef} className="hero-canvas" aria-hidden="true" />;
}
