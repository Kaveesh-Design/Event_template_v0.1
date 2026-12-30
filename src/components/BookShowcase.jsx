import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { BookMarked } from 'lucide-react';
import Book3D from './Book3D';
import { CrestDivider } from './SriLankanOrnament';

export default function BookShowcase({ book }) {
  const dummyProgressRef = useRef({
    isOpening: false,
    approachProgress: 0,
    coverProgress: 0,
    pagesProgress: 0,
    glowIntensity: 0,
  });

  return (
    <section
      id="book-showcase"
      className="section-container"
      aria-labelledby="book-showcase-heading"
    >
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-eyebrow">Featured Edition</span>
        <h2 id="book-showcase-heading" className="section-title">
          නව ග්‍රන්ථය පිළිබඳව
        </h2>
        <CrestDivider variant="gold" />
      </motion.div>

      <motion.div
        className="showcase-panel"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="showcase-book-canvas" aria-label={`3D කවරය: ${book.title}`}>
          <div className="showcase-book-glow" aria-hidden="true" />
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.1, 5.4], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.85} color="#eff4ec" />
            <directionalLight position={[-3.5, 4.5, 5]} intensity={2.0} color="#ffefc8" />
            <directionalLight position={[4, -2, 3]} intensity={0.75} color="#8ab299" />
            <pointLight position={[0.2, 1.8, 3.8]} intensity={1.1} color="#f5e2b3" />
            <Book3D
              bookData={book}
              mode="showcase"
              progressRef={dummyProgressRef}
            />
          </Canvas>
        </div>

        <div className="showcase-copy">
          <span className="showcase-badge">
            <BookMarked size={15} strokeWidth={1.8} />
            <span>{book.editionLabel}</span>
          </span>

          <h3 className="showcase-title">{book.title}</h3>
          <p className="showcase-author">
            {book.authorLabel}: {book.author}
          </p>
          <p className="showcase-description">{book.description}</p>

          <blockquote className="showcase-excerpt">
            {book.excerptLines.map((line, i) => (
              <span key={i}>
                {line}
                {i < book.excerptLines.length - 1 && <br />}
              </span>
            ))}
          </blockquote>
        </div>
      </motion.div>
    </section>
  );
}
