import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Heart,
  MapPinned,
  Sparkles,
} from "lucide-react";
import { trips } from "../data";
import {
  CTA,
  Eyebrow,
  SectionHeading,
  TripCard,
} from "./Shared";
export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90" alt="Sunrise over dramatic mountain peaks"/>
        <div className="hero-shade" />
        <div className="hero-inner">
          <div className="hero-copy">
            <Eyebrow light>TRAVEL, WITH A LITTLE MORE SOUL</Eyebrow>
            <h1>The world is <br />waiting for you.</h1>
            <div className="hero-actions">
              <Link className="text-link text-link-light" to="/trips">Explore our trips<ArrowRight size={17} /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="values-section section-pad">
        <SectionHeading eyebrow="THE ATLAS DIFFERENCE" title="Good trips don't happen by accident."/>
        <div className="values-grid">
          <article>
            <span className="value-icon"><Heart /></span>
            <h3>Made for you</h3>
            <p>Your pace, your people, your kind of adventure. Never a one-size-fits-all itinerary.</p>
          </article>
          <article>
            <span className="value-icon">
              <MapPinned />
            </span>
            <h3>Locally connected</h3>
            <p>Small stays, local guides and memorable experiences that help you feel a little less like a visitor.</p>
          </article>
          <article>
            <span className="value-icon">
              <Sparkles />
            </span>
            <h3>Thoughtfully handled</h3>
            <p>We sweat the details, from smart routes to the little things you didn't know to ask for.</p>
          </article>
        </div>
      </section>
      <section className="memory-section">
        <div className="memory-image">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85" alt="Turquoise lake surrounded by mountains"/>
          <div className="memory-caption">
            <strong> Worth going<br />a little further for.</strong>
          </div>
        </div>
        <div className="memory-copy">
          <Eyebrow>MADE OF REAL MEMORIES</Eyebrow>
          <h2>We plan the details.<br /><em>You live the story.</em></h2>
          <p>From the first “what if?” to the last sunset, we take care of the moving pieces. That means less time comparing tabs and more time looking out the window.</p>
        </div>
      </section>
    </>
  );
}