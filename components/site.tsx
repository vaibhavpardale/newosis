'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Bot, ChartNoAxesCombined, ChevronRight, Code2, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Video } from 'lucide-react';

const services = [
  { number: '01', title: 'Technology', subtitle: 'Software, IT, Business Automation & AI', Icon: Code2, items: ['Software Development', 'IT Solutions & Consulting', 'Business Process Automation', 'AI Solutions & AI Agents', 'CRM, ERP & Business Software', 'System Integration'] },
  { number: '02', title: 'Marketing', subtitle: 'Marketing, Digital Marketing & Social Media', Icon: ChartNoAxesCombined, items: ['Digital Marketing Strategy', 'Social Media Management', 'SEO & Search Marketing', 'Google & Meta Advertising', 'Lead Generation', 'Brand Positioning'] },
  { number: '03', title: 'Creative', subtitle: 'B2B Content & Creative Production', Icon: Video, items: ['Corporate Photography & Videography', 'Product & Industrial Photography', 'Corporate Films & Brand Videos', 'Product Demonstration Videos', 'Creative Design & Marketing Collateral', 'B2B Content Production'] },
];

function Logo() {
  return <a className="logo" href="#home" aria-label="NEWOSIS home">
    <Image src="/newosis-logo.png" alt="NEWOSIS — Technology, Marketing, Creative" width={2172} height={724} priority className="logo-img" />
  </a>;
}

export function Site() {
  const [submitted, setSubmitted] = useState(false);
  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nService: ${data.get('service')}\n\n${data.get('message')}`);
    window.location.href = `mailto:hello@newosis.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return <>
    <header className="site-header">
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main navigation" className="flex items-center gap-7">
          <a className="nav-link" href="#home">Home</a><a className="nav-link" href="#services">Services</a><a className="nav-link" href="#about">About</a><a className="nav-link" href="#contact">Contact</a>
        </nav>
        <a className="pill-link" href="#contact">Let’s Talk <ArrowRight size={14}/></a>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-kicker"><span className="live-dot"/> Technology <span style={{color:'#666d75'}}> / </span> Marketing <span style={{color:'#666d75'}}> / </span> Creative</div>
          <h1>Technology.<br/>Marketing.<br/><span>Creative.</span></h1>
          <p className="hero-copy">We help businesses operate smarter, grow digitally and communicate better through technology, marketing and creative solutions.</p>
          <div className="hero-actions"><a className="pill-link" href="#services">Explore Our Services <ArrowDownRight size={15}/></a><a className="pill-link light" href="#contact">Let’s Talk <ArrowRight size={14}/></a></div>
          <div className="hero-meta"><span>Intelligent systems. Better business growth.</span><b/><span>Mumbai, India</span></div>
          <div className="hero-signal" aria-hidden="true"><div className="signal-core"/><span className="signal-label">Built to evolve</span></div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">What we do</span><h2>Three strengths.<br/>One connected team.</h2></div><p className="section-note">The right mix of expertise to move your business forward, from your systems to your story.</p></div>
          <div className="service-grid">{services.map(({number,title,subtitle,Icon,items}) => <article className="service-card" key={number}><div className="service-top"><span className="service-number">{number} / 03</span><span className="icon-box"><Icon className="service-icon" size={25} strokeWidth={1.8}/></span></div><h3>{title}</h3><div className="service-subtitle">{subtitle}</div><div className="service-line"/><ul className="service-items">{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="container about-layout">
          <div><span className="eyebrow">About NEWOSIS</span><h2>Enabling businesses to evolve.</h2><div className="about-copy"><p>NEWOSIS brings together technology, marketing and creative capabilities to help businesses solve operational challenges, strengthen their digital presence and communicate their value effectively.</p><p>We believe in practical solutions, intelligent systems and continuous evolution.</p></div></div>
          <div className="about-panel"><div className="panel-label">Our approach</div><div className="panel-statement">Make complexity clearer. Make good work <span>go further.</span></div><div className="panel-rule"/><div className="absolute bottom-[28px] right-[30px] z-10 flex items-center gap-2 text-[10px] tracking-[.12em] text-[#9ba1a8]"><Bot size={15} color="#00F5D4"/> TECHNOLOGY WITH PURPOSE</div></div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container contact-layout">
          <div><span className="eyebrow">Start a conversation</span><h2>Have a business challenge? Let’s talk.</h2><p className="contact-copy">Tell us what you’re working on. We’ll connect you with the right people to take it forward.</p><div className="contact-info"><div className="info-row"><span className="info-icon"><MapPin size={15}/></span>Mumbai, India</div><div className="info-row"><span className="info-icon"><Mail size={15}/></span>hello@newosis.com</div><div className="info-row"><span className="info-icon"><MessageCircle size={15}/></span><a className="contact-detail-link" href="https://wa.me/919892093246" target="_blank" rel="noreferrer">WhatsApp +91 98920 93246</a></div></div></div>
          <form className="contact-form" onSubmit={submitForm}>
            <div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" autoComplete="name" placeholder="Your name" required minLength={2}/></div>
            <div className="field"><label htmlFor="company">Company *</label><input id="company" name="company" autoComplete="organization" placeholder="Company name" required/></div>
            <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required/></div>
            <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91"/></div>
            <div className="field full"><label htmlFor="service">Service of interest *</label><select id="service" name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Technology</option><option>Marketing</option><option>Creative</option></select></div>
            <div className="field full"><label htmlFor="message">Message *</label><textarea id="message" name="message" placeholder="A little about your business challenge..." required minLength={10}/></div>
            <div className="form-submit"><button className="pill-link" type="submit">Send Enquiry <Send size={14}/></button>{submitted && <span className="form-status" role="status">Your email app should open with your enquiry.</span>}</div>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-top"><Logo/><div className="footer-tagline">Technology <span style={{color:'#596169'}}> | </span> Marketing <span style={{color:'#596169'}}> | </span> Creative</div><div className="footer-tagline">Mumbai, India</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NEWOSIS. All rights reserved.</span><div className="footer-links"><a href="mailto:hello@newosis.com">Email</a><a href="https://wa.me/919892093246" target="_blank" rel="noreferrer">WhatsApp</a><a href="https://www.linkedin.com/company/newosis/" aria-label="NEWOSIS on LinkedIn"><Linkedin size={14}/></a><a href="https://www.instagram.com/newosis/" aria-label="NEWOSIS on Instagram"><Instagram size={14}/></a><a href="#home" aria-label="Back to top"><ChevronRight size={14} style={{transform:'rotate(-90deg)'}}/></a></div></div></div></footer>
  </>;
}
