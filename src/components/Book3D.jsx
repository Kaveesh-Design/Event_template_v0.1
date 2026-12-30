import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createBookTextures } from '../utils/bookTextures';

const PAGE_COUNT = 12;

/**
 * Individual flexible page whose vertices bend realistically like physical paper
 * as it turns from the right block to the left side.
 */
function TurningPage({
  index,
  pageW,
  pageH,
  baseZ,
  texture,
  progressRef,
}) {
  const meshRef = useRef(null);

  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(pageW, pageH, 24, 2);
    // Shift geometry so the left edge (spine hinge) is at x = 0
    geom.translate(pageW / 2, 0, 0);
    return geom;
  }, [pageW, pageH]);

  const basePositions = useMemo(() => {
    return Float32Array.from(geometry.attributes.position.array);
  }, [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const geom = mesh.geometry;

    const globalFlip = progressRef.current.pagesProgress || 0;
    const spreadStart = (index / PAGE_COUNT) * 0.56;
    const spreadSpan = 0.44;
    const localT = THREE.MathUtils.clamp((globalFlip - spreadStart) / spreadSpan, 0, 1);

    // Smooth ease in-out cubic
    const eased =
      localT < 0.5 ? 4 * localT * localT * localT : 1 - Math.pow(-2 * localT + 2, 3) / 2;

    // Rotate from closed (0) to open left (~-166° staggered)
    const maxAngle = -Math.PI * (0.94 - index * 0.012);
    mesh.rotation.y = eased * maxAngle;

    // Subtle z-layer separation so pages never z-fight
    const closedZ = baseZ - index * 0.008;
    const openZ = baseZ - (PAGE_COUNT - index) * 0.009 + 0.02;
    mesh.position.z = THREE.MathUtils.lerp(closedZ, openZ, eased);

    // Bend vertices organically during turn (skip recomputing when flat at rest)
    const curlStrength = Math.sin(eased * Math.PI);
    if (curlStrength < 0.0005 && localT === 0) return;

    const subtleWave = Math.sin(clock.elapsedTime * 3.5 + index * 0.6) * 0.018 * curlStrength;
    const posAttr = geom.attributes.position;
    for (let i = 0; i < posAttr.count; i += 1) {
      const ox = basePositions[i * 3];
      const oy = basePositions[i * 3 + 1];
      const normX = ox / pageW; // 0 at spine, 1 at outer page edge

      // Realistic S/arch bend along width of page
      const arch = Math.sin(normX * Math.PI) * 0.24 * curlStrength;
      const edgeWhip = normX * normX * 0.14 * curlStrength + subtleWave * normX;
      // Subtle top/bottom flutter
      const cornerFlutter = (oy / (pageH / 2)) * normX * 0.03 * curlStrength;

      posAttr.setXYZ(i, ox, oy, arch + edgeWhip + cornerFlutter);
    }
    posAttr.needsUpdate = true;
    geom.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, 0, baseZ]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        map={texture}
        side={THREE.DoubleSide}
        roughness={0.86}
        metalness={0.02}
      />
    </mesh>
  );
}

/**
 * Full 3D Hardcover Book assembly with spine, back cover, stacked paper block,
 * hinged front cover, bendable turning pages, and golden spine glow.
 */
export default function Book3D({
  bookData,
  mode = 'interactive',
  progressRef,
  onBookClick,
}) {
  const rootRef = useRef(null);
  const coverHingeRef = useRef(null);
  const glowLightRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { viewport, size } = useThree();

  const isCompact = size.width < 640;
  const bookScale = mode === 'showcase'
    ? Math.min(viewport.width / 3.8, viewport.height / 4.4, 1.08)
    : Math.min(viewport.width / (isCompact ? 3.15 : 4.9), viewport.height / (isCompact ? 4.9 : 4.55), 1.12);

  // Physical book dimensions (in 3D units)
  const coverW = 2.45;
  const coverH = 3.55;
  const coverThick = 0.075;
  const blockW = 2.34;
  const blockH = 3.4;
  const blockDepth = 0.42;
  const hingeX = -coverW / 2;

  const { textures, redrawTextTextures, dispose } = useMemo(
    () => createBookTextures(bookData),
    [bookData]
  );

  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) redrawTextTextures();
      });
    }
    return () => {
      active = false;
      dispose();
    };
  }, [redrawTextTextures, dispose]);

  // Pointer parallax tracking for tactile interactive feel
  useEffect(() => {
    if (mode !== 'interactive') return undefined;
    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mode]);

  useFrame(({ clock }, delta) => {
    const root = rootRef.current;
    const coverHinge = coverHingeRef.current;
    if (!root || !coverHinge) return;

    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (mode === 'showcase') {
      root.position.y = Math.sin(t * 1.1) * 0.1;
      root.rotation.y = Math.sin(t * 0.48) * 0.34 - 0.18;
      root.rotation.x = Math.cos(t * 0.36) * 0.06 + 0.06;
      root.rotation.z = Math.sin(t * 0.55) * 0.025;
      coverHinge.rotation.y = 0;
      return;
    }

    const p = progressRef?.current || {
      isOpening: false,
      coverProgress: 0,
      pagesProgress: 0,
      approachProgress: 0,
      glowIntensity: 0,
    };

    if (!p.isOpening) {
      // Gentle cinematic idle floating + mouse parallax
      const targetRotY = -0.26 + pointerRef.current.x * 0.18 + Math.sin(t * 0.45) * 0.06;
      const targetRotX = 0.07 - pointerRef.current.y * 0.1 + Math.cos(t * 0.4) * 0.02;
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, dt * 3.2);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, dt * 3.2);
      root.position.y = Math.sin(t * 1.05) * 0.09 + 0.06;
      root.position.z = THREE.MathUtils.lerp(root.position.z, 0, dt * 3.2);
      root.position.x = THREE.MathUtils.lerp(root.position.x, 0, dt * 3.2);
      coverHinge.rotation.y = 0;
    } else {
      // GSAP-driven cinematic opening motion
      const approach = p.approachProgress;
      const open = p.coverProgress;

      root.position.z = THREE.MathUtils.lerp(0, isCompact ? 1.55 : 2.1, approach);
      root.position.y = THREE.MathUtils.lerp(0.06, -0.02, approach);
      // Slight shift right as book opens so the open spread stays balanced at center
      root.position.x = THREE.MathUtils.lerp(0, 0.55, open * 0.85);

      root.rotation.y = THREE.MathUtils.lerp(-0.26, -0.08, approach) - open * 0.04;
      root.rotation.x = THREE.MathUtils.lerp(0.07, 0.16, approach) + open * 0.05;

      // Front cover swings naturally past 158 degrees
      coverHinge.rotation.y = -open * Math.PI * 0.88;
    }

    if (glowLightRef.current) {
      glowLightRef.current.intensity = p.glowIntensity * 14;
    }
  });

  // Materials
  const coverEdgeColor = '#0A2519';

  const frontCoverMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      color: coverEdgeColor,
      roughness: 0.72,
      metalness: 0.12,
    });
    const innerMat = new THREE.MeshStandardMaterial({
      color: '#113A28',
      roughness: 0.88,
      metalness: 0.05,
    });
    const outerFrontMat = new THREE.MeshStandardMaterial({
      map: textures.frontMap,
      bumpMap: textures.bumpMap,
      bumpScale: 0.015,
      roughness: 0.48,
      metalness: 0.24,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, outerFrontMat, innerMat];
  }, [textures]);

  const backCoverMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      color: coverEdgeColor,
      roughness: 0.75,
      metalness: 0.12,
    });
    const outerBackMat = new THREE.MeshStandardMaterial({
      map: textures.backMap,
      bumpMap: textures.bumpMap,
      bumpScale: 0.015,
      roughness: 0.58,
      metalness: 0.16,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, edgeMat, outerBackMat];
  }, [textures]);

  const pageBlockMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      map: textures.edgeMap,
      roughness: 0.9,
      metalness: 0.02,
    });
    const topPageMat = new THREE.MeshStandardMaterial({
      map: textures.pageMapA,
      roughness: 0.88,
      metalness: 0.02,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, topPageMat, edgeMat];
  }, [textures]);

  useEffect(() => {
    return () => {
      frontCoverMaterials.forEach((m) => m.dispose());
      backCoverMaterials.forEach((m) => m.dispose());
      pageBlockMaterials.forEach((m) => m.dispose());
    };
  }, [frontCoverMaterials, backCoverMaterials, pageBlockMaterials]);

  return (
    <group
      ref={rootRef}
      scale={bookScale}
      onClick={(e) => {
        if (onBookClick) {
          e.stopPropagation();
          onBookClick();
        }
      }}
    >
      {/* Back Hardcover */}
      <mesh
        position={[0, 0, -blockDepth / 2 - coverThick / 2]}
        material={backCoverMaterials}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[coverW, coverH, coverThick]} />
      </mesh>

      {/* Book Spine */}
      <mesh position={[hingeX - 0.01, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.09, coverH, blockDepth + coverThick * 2]} />
        <meshStandardMaterial
          map={textures.spineMap}
          roughness={0.5}
          metalness={0.22}
        />
      </mesh>

      {/* Solid Thick Paper Block (gives authentic physical weight & page edges) */}
      <mesh
        position={[-0.025, 0, -0.02]}
        material={pageBlockMaterials}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[blockW, blockH, blockDepth - 0.04]} />
      </mesh>

      {/* Gold-edged subtle inner spine trim */}
      <mesh position={[hingeX + 0.04, 0, blockDepth / 2 - 0.01]}>
        <boxGeometry args={[0.03, blockH, 0.015]} />
        <meshStandardMaterial color="#C5A45D" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Flexible Turning Pages (pinned at spine hinge) */}
      {mode === 'interactive' && (
        <group position={[hingeX + 0.055, 0, 0]}>
          {Array.from({ length: PAGE_COUNT }).map((_, i) => (
            <TurningPage
              key={i}
              index={i}
              pageW={blockW - 0.02}
              pageH={blockH - 0.02}
              baseZ={blockDepth / 2 - 0.01 + (PAGE_COUNT - i) * 0.0025}
              texture={i % 2 === 0 ? textures.pageMapA : textures.pageMapB}
              progressRef={progressRef}
            />
          ))}
        </group>
      )}

      {/* Hinged Front Hardcover */}
      <group
        ref={coverHingeRef}
        position={[hingeX + 0.015, 0, blockDepth / 2 + coverThick / 2]}
      >
        <mesh
          position={[coverW / 2 - 0.015, 0, 0]}
          material={frontCoverMaterials}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[coverW, coverH, coverThick]} />
        </mesh>

        {/* Subtle antique-gold bookmark ribbon peeking from bottom edge */}
        <mesh position={[coverW * 0.56, -coverH / 2 - 0.14, -coverThick * 0.9]}>
          <boxGeometry args={[0.14, 0.34, 0.012]} />
          <meshStandardMaterial color="#C5A45D" roughness={0.42} metalness={0.55} />
        </mesh>
      </group>

      {/* Warm golden inner light emerging from center during opening */}
      {mode === 'interactive' && (
        <pointLight
          ref={glowLightRef}
          position={[0.15, 0, 0.55]}
          color="#F7DC94"
          intensity={0}
          distance={6}
          decay={2}
        />
      )}
    </group>
  );
}
