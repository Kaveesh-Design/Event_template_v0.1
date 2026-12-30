import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import { CrestDivider, LiteraryBookIllustration } from './SriLankanOrnament';

export default function ClosingSection({ closing, brand, onReplay, replayLabel }) {
  return (
    <footer
      id="closing-section"
      className="closing-section"
      aria-label="අවසන් ස්තුති සටහන"
    >
      <ParticleBackground mode="section" density={0.75} />

      <motion.div
        className="closing-section__inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <LiteraryBookIllustration />
        <p className="closing-section__honor">{closing.honorText}</p>
        <CrestDivider variant="gold" />
        <h2 className="closing-section__thanks">{closing.thankYouText}</h2>

        {onReplay && (
          <button
            type="button"
            className="closing-replay-btn"
            onClick={onReplay}
          >
            <RotateCcw size={17} strokeWidth={1.9} />
            <span>{replayLabel || 'නැවත විවෘත කරන්න'}</span>
          </button>
        )}

        <div className="closing-footer">
          <span className="brand-wordmark">{brand.name}</span>
          <span className="closing-footer__credit">{closing.brandCredit}</span>
        </div>
      </motion.div>
    </footer>
  );
}
