import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CornerOrnament, CrestDivider } from './SriLankanOrnament';
import EventDetails from './EventDetails';
import BookShowcase from './BookShowcase';
import ClosingSection from './ClosingSection';
import ParticleBackground from './ParticleBackground';

export default function InvitationPage({ data, onReplay }) {
  const [heroBg, setHeroBg] = useState(data.assets.libraryHero);

  useEffect(() => {
    const img = new Image();
    img.src = data.assets.libraryHero;
    img.onerror = () => setHeroBg(data.assets.libraryHeroFallback);
  }, [data.assets.libraryHero, data.assets.libraryHeroFallback]);

  return (
    <motion.main
      className="invitation-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle fixed library background */}
      <div
        className="invitation-backdrop"
        style={{ backgroundImage: `url("${heroBg}")` }}
        aria-hidden="true"
      />
      <div className="invitation-backdrop-overlay" aria-hidden="true" />
      <ParticleBackground mode="dust" density={0.55} />

      {/* Primary Luxurious Ivory Invitation Card */}
      <section id="invitation-card" className="invitation-hero">
        <motion.div
          className="invitation-card-stage"
          initial={{ opacity: 0, y: 34, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="invitation-card-stage__linen"
            style={{ backgroundImage: `url("${data.assets.invitationLinen}")` }}
            aria-hidden="true"
          />

          <article className="invitation-card">
            <div className="invitation-card__border" aria-hidden="true" />
            <div className="invitation-card__border invitation-card__border--inner" aria-hidden="true" />

            <CornerOrnament position="top-left" />
            <CornerOrnament position="top-right" />
            <CornerOrnament position="bottom-left" />
            <CornerOrnament position="bottom-right" />

            <div className="invitation-card__content">
              <p className="invitation-card__brand">{data.brand.name}</p>
              <h1 className="invitation-card__greeting">{data.invitation.greeting}</h1>
              <p className="invitation-card__event-title">{data.invitation.eventTitle}</p>

              <CrestDivider variant="green" />

              <div className="invitation-card__book-block">
                <h2 className="invitation-card__book-title">
                  {data.invitation.bookTitleQuote}
                </h2>
                <p className="invitation-card__author">
                  {data.book.authorLabel}: {data.book.author}
                </p>
              </div>

              <div className="invitation-card__message">
                {data.invitation.messageParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="invitation-card__signature">
                <span className="invitation-card__sig-label">
                  {data.invitation.signatureLine}
                </span>
                <span className="invitation-card__sig-name">{data.book.author}</span>
              </div>
            </div>
          </article>
        </motion.div>
      </section>

      {/* Event Details Section */}
      <EventDetails details={data.eventDetails} />

      {/* Featured 3D Book Showcase */}
      <BookShowcase book={data.book} />

      {/* Closing Section */}
      <ClosingSection
        closing={data.closing}
        brand={data.brand}
        onReplay={onReplay}
        replayLabel={data.actions.replayLabel}
      />
    </motion.main>
  );
}
