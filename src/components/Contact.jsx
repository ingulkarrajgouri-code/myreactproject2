import React, { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Eyebrow, SectionHeading } from "./Shared";
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    destination: "",
    month: "",
    travellers: "2 travellers",
    budget: "₹60,000–₹1,00,000 per person",
    style: "A little bit of everything",
    message: "",
  });
  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  const resetForm = () => {
    setSent(false);
    setForm({
      name: "",
      email: "",
      destination: "",
      month: "",
      travellers: "2 travellers",
      budget: "₹60,000–₹1,00,000 per person",
      style: "A little bit of everything",
      message: "",
    });
  };
  return (
    <>
      <section className="page-hero contact-hero">
        <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=85" alt="Golden sunlight over rolling hills and a winding road"/>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <Eyebrow light>LET'S TALK TRAVEL</Eyebrow>
          <h1>Tell us where<br/>you want to go.</h1>
        </div>
      </section>
      <section className="contact-section section-pad">
        <div className="contact-aside">
          <h2>Contact Us</h2>
          <div className="contact-detail">
            <span><Mail/></span>
            <div><a href="mailto:hello@atlasandaway.com">hello@atlasandaway.com</a>
            </div>
          </div>
          <div className="contact-detail">
            <span><Phone /></span>
            <div>
              <a href="tel:+912040001234"> +91 20 4000 1234</a>
            </div>
          </div>
          <div className="contact-detail">
            <span><MapPin /></span>
            <div>
               <p>Pune, India · Planning journeys worldwide</p>
            </div>
          </div>
        </div>
        <div className="contact-form-wrap">
          {sent ? (
            <div className="success-panel">
              <span><CheckCircle2 size={38} /></span>
              <Eyebrow>MESSAGE READY</Eyebrow>
              <h2>
                Thanks, {form.name.split(" ")[0]}!
              </h2>
              <p>Your trip enquiry has been captured, We will get back to you soon.</p>
              <button className="button button-outline" onClick={resetForm}> Send another enquiry</button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <span>Fill Your Trip Details</span>
              </div>
              <form onSubmit={submit} className="contact-form">
                <div className="form-row">
                  <label>
                    Your name 
                    <input name="name" value={form.name} onChange={update} required/>
                  </label>
                  <label>
                    Email address 
                    <input type="email" name="email" value={form.email} onChange={update} required/>
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Where do you want to go? 
                    <input name="destination" value={form.destination} onChange={update} required />
                  </label>
                  <label>
                    When are you thinking?
                    <select name="month" value={form.month} onChange={update}>
                      <option>Jan - Mar</option>
                      <option>Apr - Jun</option>
                      <option>Jul - Sep</option>
                      <option>Oct - Dec</option>
                      <option>Specific dates in mind</option>
                    </select>
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Who's coming?
                    <select name="travellers" value={form.travellers} onChange={update}>
                      <option>Solo traveller</option>
                      <option>2 travellers</option>
                      <option>3-5 travellers</option>
                      <option>6+ travellers</option>
                      <option>Family with children</option>
                    </select>
                  </label>
                  <label>Budget per person
                    <select name="budget" value={form.budget} onChange={update}>
                      <option>Under ₹60,000</option>
                      <option>₹60,000-₹1,00,000 per person</option>
                      <option>₹1,00,000-₹1,50,000 per person</option>
                      <option>₹1,50,000+ per person</option>
                      <option>Let's discuss</option>
                    </select>
                  </label>
                </div>
                <label>What kind of trip feels like you?
                  <select name="style" value={form.style} onChange={update}>
                    <option>A little bit of everything</option>
                    <option>Culture, food & local life</option>
                    <option>Nature & adventure</option>
                    <option>Beach & relaxation</option>
                    <option>Luxury & boutique stays</option>
                    <option>Family-friendly exploring</option>
                  </select>
                </label>
                <label>Tell us a little more
                  <textarea name="message" value={form.message} onChange={update} rows="4"/>
                </label>
                <button className="button button-primary submit-button" type="submit">
                  Send my trip enquiry
                  <Send size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}