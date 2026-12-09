import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  Map,
} from "lucide-react";
import { CTA, Eyebrow, SectionHeading } from "./Shared";
export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85" alt="Peaceful alpine lake and mountain scenery" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <Eyebrow light>OUR STORY</Eyebrow>
          <h1>We think the world<br/>makes us better.</h1>
        </div>
      </section>
      <section className="process-section section-pad">
        <SectionHeading eyebrow="FROM DAYDREAM TO DEPARTURE" title="A good journey starts here."/>
        <div className="process-grid">
          <article>
            <h3>We listen</h3>
            <p>Your wish list, travel style, budget and all those “one day” ideas.</p>
          </article>
          <article>
            <h3>We dream it up</h3>
            <p>A considered itinerary with thoughtful stays, experiences and breathing room.</p>
          </article>
          <article>
            <h3>You go live it</h3>
            <p>Feel prepared, supported and free to enjoy every unexpected moment.</p>
          </article>
        </div>
      </section>
      <section className="mission-section">
        <div className="mission-photo">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" alt="Traveller looking over a wide-open landscape"/>
        </div>
        <div className="mission-copy">
          <Eyebrow>WHAT WE BELIEVE</Eyebrow>
          <h2>Travel changes your view.</h2>
          <p>We want to make meaningful travel easier to access, built around curiosity, respectful of local communities, and full of the small moments that make a place unforgettable.</p>
        </div>
      </section>
    </>
  );
}