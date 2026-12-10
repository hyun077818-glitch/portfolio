import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * HeroCanvas
 * 임베디드 · 3D CAD 모델링 · 드론(자이로 짐벌 & 지오데식 메쉬) 감성의 인터랙티브 3D 캔버스
 * - 마우스 커서 움직임에 관성(damping)으로 반응
 * - 클릭/드래그 없이도 자연스러운 자이로 회전 + 클릭 시 펄스 반응
 * - 다크 / 라이트 테마 전환 시 와이어프레임 색상이 즉시 동기화
 */
export default function HeroCanvas({ theme }) {
  const containerRef = useRef(null);
  const materialsRef = useRef(null);

  // 테마 변경 시 3D 오브젝트 색상 즉시 전환
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;

    const isDark = theme === 'dark';
    mats.wireMain.color.set(isDark ? '#38bdf8' : '#0284c7');
    mats.wireMain.opacity = isDark ? 0.55 : 0.42;

    mats.innerSolid.color.set(isDark ? '#0f172a' : '#e0f2fe');
    mats.innerSolid.emissive.set(isDark ? '#0ea5e9' : '#38bdf8');
    mats.innerSolid.emissiveIntensity = isDark ? 0.28 : 0.12;

    mats.ringPrimary.color.set(isDark ? '#2dd4bf' : '#0d9488');
    mats.ringPrimary.opacity = isDark ? 0.48 : 0.38;

    mats.ringSecondary.color.set(isDark ? '#94a3b8' : '#475569');
    mats.ringSecondary.opacity = isDark ? 0.28 : 0.24;

    mats.nodes.color.set(isDark ? '#38bdf8' : '#0369a1');
    mats.particles.color.set(isDark ? '#7dd3fc' : '#0284c7');
    mats.particles.opacity = isDark ? 0.55 : 0.38;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDarkInit = document.documentElement.getAttribute('data-theme') !== 'light';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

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

    // 루트 그룹 (우측 배치로 텍스트 가독성 확보, 모바일에서는 중앙)
    const rootGroup = new THREE.Group();
    const updateGroupPosition = () => {
      const w = container.clientWidth;
      if (w >= 960) {
        rootGroup.position.set(1.85, 0.05, 0);
        rootGroup.scale.setScalar(1);
      } else if (w >= 640) {
        rootGroup.position.set(0.9, 0.1, -0.5);
        rootGroup.scale.setScalar(0.88);
      } else {
        rootGroup.position.set(0, 0.25, -1.1);
        rootGroup.scale.setScalar(0.76);
      }
    };
    updateGroupPosition();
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

    // 1) 중앙 3D CAD 와이어프레임 메쉬 & 내부 코어
    const outerGeo = new THREE.IcosahedronGeometry(1.28, 1);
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
    for (let i = 0; i < particleCount; i += 1) {
      const r = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particleSystem);

    // 인터랙션 상태 (마우스 + 스크롤 + 클릭 펄스)
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let pulseBoost = 0;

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
      updateGroupPosition();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.055;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.055;
      pulseBoost *= 0.92;

      const scrollOffset = Math.min(window.scrollY / 900, 1.2);

      // 전체 그룹이 마우스 기울기와 스크롤에 부드럽게 반응
      rootGroup.rotation.y = pointer.currentX * 0.45 + scrollOffset * 0.55;
      rootGroup.rotation.x = -pointer.currentY * 0.32 + scrollOffset * 0.2;

      // 개별 파츠 회전
      outerMesh.rotation.y = elapsed * 0.24;
      outerMesh.rotation.x = elapsed * 0.14;
      const breathe = 1 + Math.sin(elapsed * 1.8) * 0.03 + pulseBoost;
      outerMesh.scale.setScalar(breathe);

      innerMesh.rotation.y = -elapsed * 0.38;
      innerMesh.rotation.z = elapsed * 0.22;
      innerMesh.scale.setScalar(1 + pulseBoost * 0.7);

      ring1.rotation.z = elapsed * 0.32;
      ring1.rotation.y = Math.sin(elapsed * 0.4) * 0.35;

      ring2.rotation.x = -elapsed * 0.21;
      ring2.rotation.z = elapsed * 0.16;

      ring3.rotation.y = elapsed * 0.18;

      satelliteGroup.rotation.y = elapsed * 0.48;
      satelliteGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.18;

      particleSystem.rotation.y = elapsed * 0.05;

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
      [wireMainMat, innerSolidMat, ringPrimaryMat, ringSecondaryMat, nodeMat, particlesMat].forEach(
        (m) => m.dispose()
      );
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-canvas" aria-hidden="true" />;
}
