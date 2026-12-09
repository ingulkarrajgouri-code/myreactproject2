import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
export function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>
      <span />
      {children}
    </div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}) {
  return (
    <div className={`section-heading ${light ? 'light-text' : ''}`}>
      {eyebrow && (
        <Eyebrow light={light}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export function TripCard({ trip }) {
  return (
    <article className="trip-card">
      <Link to="/trips" className="trip-image-wrap">
        <img src={trip.image} alt={trip.alt} />
        <span className="trip-tag">
          {trip.tag}</span>
        <span className="image-arrow">
          <ArrowUpRight size={19} /></span>
      </Link>
      <div className="trip-card-body">
        <div className="trip-meta">
          <span>{trip.location}</span>
          <span>{trip.duration}</span>
        </div>
        <h3>{trip.title}</h3>
        <p>{trip.description}</p>
        <div className="trip-card-bottom">
          <span className="price">
            {trip.price}
            <small> / person</small></span>
          <Link to="/contact" aria-label={`Plan a trip to ${trip.location}`}>
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function CTA({
  title = 'Your next chapter starts somewhere new.',
  text = 'Tell us what you dream of. We’ll help turn it into a journey worth remembering.',
  button = 'Let’s plan your trip',
}) {
  return (
    <section className="cta-band">
      <div className="cta-orbit orbit-one" />
      <div className="cta-orbit orbit-two" />
      <div className="cta-content">
        <Eyebrow light>YOUR STORY, OUT THERE</Eyebrow>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="button button-light" to="/contact">
          {button}
          <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="cta-stamp">GO<br/><span>BEYOND</span><br/>ORDINARY</div>
    </section>
  );
}