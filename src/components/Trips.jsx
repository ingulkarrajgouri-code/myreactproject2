import React from "react";
import { trips } from "../data";
import { Eyebrow, SectionHeading, TripCard } from "./Shared";
export default function Trips() {
  return (
    <>
      <section className="page-hero trips-hero">
        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=85" alt="Open road leading through a beautiful landscape"/>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <Eyebrow light>YOUR NEXT CHAPTER</Eyebrow>
          <h1>Find your somewhere.</h1>
          <p>Six starting points. A million ways to make them yours.</p>
        </div>
      </section>
           <section className="section container1">
        <h1>The trails we've shared.</h1>
        <div className="memory-grid">
          <article className="memory memory-tall">
            <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85" alt="Mountain campsite at sunrise"/>
            <div>
              <h3>First light at camp</h3>
            </div>
          </article>
          <article className="memory">
            <img src="https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=800&q=85" alt="Hikers in a mountain valley"/>
            <div>
              <h3>One ridge at a time</h3>
            </div>
          </article>
          <article className="memory">
            <img src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=85" alt="Open alpine meadow"/>
            <div>
              <h3>Room to breathe</h3>
            </div>
          </article>
        </div>
      </section>
      <section className="custom-trip-section">
        <div className="custom-trip-copy">
          <Eyebrow>THE ONE YOU HAVEN'T SEEN HERE</Eyebrow>
          <h2>Got a place in mind?</h2>
          <p>These are just ideas to get you inspired. Tell us your dream destination, and we'll create something from scratch around what matters to you.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85" alt="Lakeside mountain landscape at golden hour"/>
      </section>
    </>
  );
}
