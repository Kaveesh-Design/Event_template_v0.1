import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { BookOpen } from 'lucide-react';
import Book3D from './Book3D';
import ParticleBackground from './ParticleBackground';

/**
 * Full-screen cinematic 3D book opening stage.
 * Renders the photographic Sri Lankan library, floating 3D hardcover book,
 * golden light bloom, expanding particles, and orchestrates the GSAP rollout timeline.
 */
export default function BookOpeningAnimation({ data, onOpenStart, onComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [bgSrc, setBgSrc] = useState(data.assets.libraryHero);

  const stageRef = useRef(null);
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const bloomRef = useRef(null);
  const veilRef = useRef(null);
  const timelineRef = useRef(null);

  // Shared mutable animation state read inside Three.js useFrame without React re-renders
  const progressRef = useRef({
    isOpening: false,
    approachProgress: 0,
    coverProgress: 0,
    pagesProgress: 0,
    glowIntensity: 0,
  });

  useEffect(() => {
    // Test primary background image loading with seamless fallback
    const img = new Image();
    img.src = data.assets.libraryHero;
    img.onerror = () => {
      setBgSrc(data.assets.libraryHeroFallback);
    };
  }, [data.assets.libraryHero, data.assets.libraryHeroFallback]);

  useEffect(() => {
    return () => {
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, []);

  const handleOpenBook = () => {
    if (isOpening) return;
    setIsOpening(true);
    progressRef.current.isOpening = true;
    if (onOpenStart) onOpenStart();

    const p = progressRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });
    timelineRef.current = tl;

    // 1. Fade out prompt & button gracefully
    tl.to([headerRef.current, footerRef.current], {
      opacity: 0,
      y: 18,
      duration: 0.55,
      ease: 'power2.out',
    }, 0);

    // 2. Book moves forward towards camera and rotates slightly to reveal thickness
    tl.to(p, {
      approachProgress: 1,
      duration: 1.15,
      ease: 'power3.inOut',
    }, 0.08);

    // 3. Front cover opens naturally
    tl.to(p, {
      coverProgress: 1,
      duration: 1.35,
      ease: 'power2.inOut',
    }, 0.72);

    // 4. Individual pages roll outward with bending physics
    tl.to(p, {
      pagesProgress: 1,
      duration: 2.05,
      ease: 'power1.inOut',
    }, 1.08);

    // 5. Golden spine glow emerges & triggers outward sparkle burst
    tl.to(p, {
      glowIntensity: 1,
      duration: 1.1,
      ease: 'power2.out',
      onStart: () => setBurstTrigger((v) => v + 1),
    }, 1.45);

    tl.to(bloomRef.current, {
      opacity: 0.92,
      scale: 2.15,
      duration: 1.65,
      ease: 'power2.inOut',
    }, 1.55);

    // 6. Smooth ivory veil transition revealing the luxurious invitation card inside
    tl.to(veilRef.current, {
      opacity: 1,
      duration: 0.85,
      ease: 'power2.inOut',
    }, 2.55);

    tl.to(stageRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: 'power1.out',
    }, 3.15);
  };

  return (
    <section
      ref={stageRef}
      className={`cover-stage ${isOpening ? 'cover-stage--opening' : ''}`}
      aria-label="ග්‍රන්ථ එළිදැක්වීමේ ආරාධනා පිටුව"
    >
      {/* Photographic Sri Lankan library background */}
      <div
        className="cover-stage__bg"
        style={{ backgroundImage: `url("${bgSrc}")` }}
      />
      <div className="cover-stage__overlay" />
      <div className="cover-stage__sunbeam" />

      {/* Subtle sunlit floating dust particles + opening burst */}
      <ParticleBackground mode="dust" burstTrigger={burstTrigger} density={1} />

      {/* Subtle K&D Moments top header */}
      <header ref={headerRef} className="cover-stage__header">
        <span className="brand-wordmark">{data.brand.name}</span>
        <span className="cover-stage__kicker">Literary Book Launch Invitation</span>
      </header>

      {/* Full-stage interactive 3D Canvas */}
      <div
        className={`cover-stage__canvas-wrap ${isOpening ? 'cover-stage__canvas-wrap--busy' : ''}`}
        role="button"
        tabIndex={isOpening ? -1 : 0}
        aria-label={data.cover.openButtonText}
        onClick={handleOpenBook}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenBook();
          }
        }}
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.15, 6.2], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Warm cinematic library lighting */}
          <ambientLight intensity={0.72} color="#e9efe6" />
          <directionalLight
            position={[-4, 5, 5]}
            intensity={2.1}
            color="#fff0d0"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[4, -2, 3]} intensity={0.7} color="#7ea88e" />
          <pointLight position={[0.4, 2.2, 4]} intensity={1.35} color="#f5e2b3" />

          <Book3D
            bookData={data.book}
            mode="interactive"
            progressRef={progressRef}
            onBookClick={handleOpenBook}
          />
        </Canvas>
      </div>

      {/* Golden bloom emerging during opening */}
      <div ref={bloomRef} className="opening-light-bloom" aria-hidden="true" />
      <div ref={veilRef} className="opening-veil" aria-hidden="true" />

      {/* Bottom prompt & opening CTA */}
      <footer ref={footerRef} className="cover-stage__footer">
        <p className="cover-stage__prompt">{data.cover.promptText}</p>
        <button
          type="button"
          className="open-invitation-btn"
          onClick={handleOpenBook}
          disabled={isOpening}
        >
          <BookOpen className="open-invitation-btn__icon" size={20} strokeWidth={1.8} />
          <span>{data.cover.openButtonText}</span>
        </button>
        <span className="cover-stage__hint">{data.cover.hintText}</span>
      </footer>
    </section>
  );
}
