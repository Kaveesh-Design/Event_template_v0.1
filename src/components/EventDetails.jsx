import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Award,
  Sparkles,
} from 'lucide-react';
import { CornerOrnament, CrestDivider } from './SriLankanOrnament';

export default function EventDetails({ details }) {
  const byId = Object.fromEntries(details.map((item) => [item.id, item]));
  const dateItem = byId.date;
  const timeItem = byId.time;
  const venueItem = byId.venue;
  const guestItem = byId.guest;
  const organizerItem = byId.organizer;

  return (
    <section
      id="event-details"
      className="section-container event-folio-section"
      aria-labelledby="event-details-heading"
    >
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="section-eyebrow">Event Programme</span>
        <h2 id="event-details-heading" className="section-title">
          මහෝත්සවයේ විස්තර
        </h2>
        <CrestDivider variant="gold" />
        <p className="section-subtitle">
          සාහිත්‍යමය හමුව පැවැත්වෙන දිනය, වේලාව සහ ස්ථානය පිළිබඳ තොරතුරු
        </p>
      </motion.div>

      <motion.div
        className="event-folio"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Decorative gold corners */}
        <CornerOrnament position="top-left" className="event-folio__corner" />
        <CornerOrnament position="top-right" className="event-folio__corner" />
        <CornerOrnament position="bottom-left" className="event-folio__corner" />
        <CornerOrnament position="bottom-right" className="event-folio__corner" />

        {/* Monumental Date & Time Centerpiece */}
        <div className="event-folio__hero-row">
          {dateItem && (
            <motion.div
              className="folio-spotlight folio-spotlight--date"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="folio-spotlight__icon">
                <Calendar size={20} strokeWidth={1.7} />
              </div>
              <span className="folio-spotlight__label">{dateItem.label}</span>
              <div className="folio-date-emblem">
                <span className="folio-date-emblem__day">25</span>
                <div className="folio-date-emblem__meta">
                  <span className="folio-date-emblem__month">2027 ජනවාරි</span>
                  <span className="folio-date-emblem__weekday">{dateItem.subValue}</span>
                </div>
              </div>
            </motion.div>
          )}

          <div className="folio-center-divider" aria-hidden="true">
            <span className="folio-center-divider__line" />
            <span className="folio-center-divider__diamond" />
            <span className="folio-center-divider__line" />
          </div>

          {timeItem && (
            <motion.div
              className="folio-spotlight folio-spotlight--time"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="folio-spotlight__icon">
                <Clock size={20} strokeWidth={1.7} />
              </div>
              <span className="folio-spotlight__label">{timeItem.label}</span>
              <div className="folio-time-display">
                <span className="folio-time-display__value">{timeItem.value}</span>
                <span className="folio-time-display__sub">{timeItem.subValue}</span>
              </div>
            </motion.div>
          )}
        </div>

        <div className="folio-horizontal-rule" aria-hidden="true">
          <span />
          <span className="folio-horizontal-rule__dot" />
          <span />
        </div>

        {/* Ornamental Chapter Ledger Timeline */}
        <div className="folio-timeline">
          <motion.div
            className="folio-timeline__rail"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />

          {venueItem && (
            <motion.article
              className="folio-chapter"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <div className="folio-chapter__node" aria-hidden="true">
                <span className="folio-chapter__num">01</span>
              </div>
              <div className="folio-chapter__body folio-chapter__body--ivory">
                <div className="folio-chapter__head">
                  <span className="folio-chapter__icon folio-chapter__icon--dark">
                    <MapPin size={20} strokeWidth={1.8} />
                  </span>
                  <span className="folio-chapter__label folio-chapter__label--dark">
                    {venueItem.label}
                  </span>
                </div>
                <h3 className="folio-chapter__title folio-chapter__title--dark">
                  {venueItem.value}
                </h3>
                {venueItem.subValue && (
                  <p className="folio-chapter__sub folio-chapter__sub--dark">
                    {venueItem.subValue}
                  </p>
                )}
              </div>
            </motion.article>
          )}

          {guestItem && (
            <motion.article
              className="folio-chapter"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.16 }}
            >
              <div className="folio-chapter__node" aria-hidden="true">
                <span className="folio-chapter__num">02</span>
              </div>
              <div className="folio-chapter__body folio-chapter__body--ivory">
                <div className="folio-chapter__head">
                  <span className="folio-chapter__icon folio-chapter__icon--dark">
                    <Award size={20} strokeWidth={1.8} />
                  </span>
                  <span className="folio-chapter__label folio-chapter__label--dark">
                    {guestItem.label}
                  </span>
                </div>
                <h3 className="folio-chapter__title folio-chapter__title--dark">
                  {guestItem.value}
                </h3>
                {guestItem.subValue && (
                  <p className="folio-chapter__sub folio-chapter__sub--dark">
                    {guestItem.subValue}
                  </p>
                )}
              </div>
            </motion.article>
          )}

          {organizerItem && (
            <motion.article
              className="folio-chapter"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.24 }}
            >
              <div className="folio-chapter__node" aria-hidden="true">
                <span className="folio-chapter__num">03</span>
              </div>
              <div className="folio-chapter__body folio-chapter__body--ivory">
                <div className="folio-chapter__head">
                  <span className="folio-chapter__icon folio-chapter__icon--dark">
                    <Sparkles size={20} strokeWidth={1.8} />
                  </span>
                  <span className="folio-chapter__label folio-chapter__label--dark">
                    {organizerItem.label}
                  </span>
                </div>
                <h3 className="folio-chapter__title folio-chapter__title--dark folio-chapter__title--brand">
                  {organizerItem.value}
                </h3>
                {organizerItem.subValue && (
                  <p className="folio-chapter__sub folio-chapter__sub--dark">
                    {organizerItem.subValue}
                  </p>
                )}
              </div>
            </motion.article>
          )}
        </div>
      </motion.div>
    </section>
  );
}
