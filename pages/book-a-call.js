import React, { Fragment } from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const BookACall = (props) => {
  return (
    <>
      <div className="book-a-call-container1">
        <Head>
          <title>Book-A-Call - M&M Solutions & Consulting</title>
          <meta
            name="description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <meta
            property="og:title"
            content="Book-A-Call - M&amp;M Solutions &amp; Consulting"
          />
          <meta
            property="og:description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <link
            rel="canonical"
            href="https://www.buildwithmm.com/book-a-call"
          />
        </Head>
        <Navigation
          text={
            <Fragment>
              <span className="book-a-call-text1">
                Schedule Strategy Session
              </span>
            </Fragment>
          }
          sectionContent={
            <Fragment>
              <span className="book-a-call-text2">
                Transforming AEC through AI &amp; SEO
              </span>
            </Fragment>
          }
        ></Navigation>
        <section className="hero-split-diagonal">
          <div className="hero-bg-media">
            <img
              alt="Modern AEC architecture skyscraper"
              src="https://images.pexels.com/photos/316108/pexels-photo-316108.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
              className="hero-image"
            />
            <div className="book-a-call-hero-overlay"></div>
          </div>
          <div className="hero-diagonal-container">
            <div className="hero-content-wrapper">
              <div className="hero-text-block">
                <h1 className="hero-title book-a-call-hero-title">
                  Transform Your AEC Business with AI &amp; SEO
                </h1>
                <p className="hero-subtitle book-a-call-hero-subtitle">
                  M&amp;M Solutions delivers high-performance marketing results
                  for architecture, engineering, and construction firms looking
                  to scale with precision.
                </p>
                <div className="book-a-call-hero-cta-group">
                  <a href="#booking-calendar">
                    <div className="book-a-call-btn-xl btn-primary btn-xl">
                      <span>Schedule Your Free Strategy Session</span>
                    </div>
                  </a>
                  <div className="hero-trust-badge">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide-user-check lucide"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m16 11l2 2l4-4m-6 12v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle r="4" cx="9" cy="7"></circle>
                      </g>
                    </svg>
                    <span className="section-content">
                      Trusted by 50+ AEC Firms
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="book-a-call-hero-scroll-indicator">
            <div className="mouse-icon">
              <div className="mouse-wheel"></div>
            </div>
            <span className="section-content">Scroll to Discover</span>
          </div>
        </section>
        <section className="intro-split-2-1">
          <div className="book-a-call-intro-container">
            <div className="intro-primary-column">
              <h2 className="section-title">
                Real Marketing Results for AEC Industry Growth
              </h2>
              <div className="book-a-call-intro-content-grid">
                <p className="section-content">
                  We deliver SEO optimization, AI workflow automation, and video
                  marketing that generates qualified leads for architecture
                  firms, engineering companies, and construction contractors.
                </p>
                <div className="intro-value-props">
                  <div className="value-item">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-circle-check-big"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                        <path d="m9 11l3 3L22 4"></path>
                      </g>
                    </svg>
                    <span className="section-content">
                      Qualified Lead Generation
                    </span>
                  </div>
                  <div className="value-item">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-circle-check-big"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                        <path d="m9 11l3 3L22 4"></path>
                      </g>
                    </svg>
                    <span className="section-content">
                      AI-Driven Efficiency
                    </span>
                  </div>
                  <div className="value-item">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-circle-check-big"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                        <path d="m9 11l3 3L22 4"></path>
                      </g>
                    </svg>
                    <span className="section-content">
                      AEC Market Authority
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="intro-secondary-column">
              <div className="intro-visual-balance">
                <div className="balance-line"></div>
                <div className="balance-circle"></div>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-split-2-1">
          <div className="cta-inner-wrapper">
            <div className="cta-main-content">
              <h2 className="section-title">
                Ready to Automate Your AEC Growth?
              </h2>
              <p className="section-content">
                Let&apos;s discuss how AI automation and SEO can transform your
                business growth with a personalized strategy session.
              </p>
            </div>
            <div className="cta-action-side">
              <div className="cta-calendar-card">
                <svg
                  fill="none"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-calendar-days"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 2v4m8-4v4"></path>
                    <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                    <path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path>
                  </g>
                </svg>
                <span className="section-subtitle">
                  Average Session: 30 Mins
                </span>
                <a href="#booking-calendar">
                  <div className="btn-accent btn-lg">
                    <span>View Availability</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="booking-calendar" className="contact-calendar-container">
          <div className="calendar-wrapper">
            <div className="calendar-info-panel">
              <h2 className="section-title">Book Your Strategy Session</h2>
              <p className="section-content">
                Select a date and time that works best for your team. We&apos;ll
                use this time to audit your current digital footprint and
                identify AI automation opportunities.
              </p>
              <div className="calendar-benefits">
                <div className="benefit-tag">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-circle-check"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <path d="m9 12l2 2l4-4"></path>
                    </g>
                  </svg>
                  <span className="section-content">Free AEC SEO Audit</span>
                </div>
                <div className="benefit-tag">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-circle-check"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <path d="m9 12l2 2l4-4"></path>
                    </g>
                  </svg>
                  <span className="section-content">AI Workflow Mapping</span>
                </div>
              </div>
            </div>
            <div className="book-a-call-container2">
              <div className="book-a-call-container3">
                <React.Fragment>
                  <React.Fragment>
                    {/* Calendly inline widget begin */}
                    <div
                      className="calendly-inline-widget"
                      data-url="https://calendly.com/masonm-work1/book-with-mason?hide_event_type_details=1&hide_gdpr_banner=1"
                      style={{ minWidth: '320px', height: '700px' }}
                    />
                    <Script
                      type="text/javascript"
                      src="https://assets.calendly.com/assets/external/widget.js"
                      async={true}
                    />
                    {/* Calendly inline widget end */}
                  </React.Fragment>
                </React.Fragment>
              </div>
            </div>
          </div>
        </section>
        <section className="process-timeline-section">
          <div className="process-container">
            <div className="process-header">
              <h2 className="section-title">What Happens Next</h2>
              <p className="section-content">
                A clear path from our first conversation to measurable ROI.
              </p>
            </div>
            <div className="timeline-wrapper">
              <div className="timeline-line"></div>
              <div className="timeline-item left">
                <div className="timeline-dot">
                  <span>1</span>
                </div>
                <div className="timeline-card">
                  <h3 className="section-subtitle">Discovery Call</h3>
                  <p className="section-content">
                    We dive deep into your current sales funnel, AEC projects,
                    and automation bottlenecks to understand your unique market
                    position.
                  </p>
                </div>
              </div>
              <div className="timeline-item right">
                <div className="timeline-dot">
                  <span>2</span>
                </div>
                <div className="timeline-card">
                  <h3 className="section-subtitle">Custom Growth Proposal</h3>
                  <p className="section-content">
                    Within 48 hours, you&apos;ll receive a tailored strategy
                    covering SEO targets, AI automation workflows, and video
                    marketing plans.
                  </p>
                </div>
              </div>
              <div className="timeline-item left">
                <div className="timeline-dot">
                  <span>3</span>
                </div>
                <div className="timeline-card">
                  <h3 className="section-subtitle">AEC Kickoff</h3>
                  <p className="section-content">
                    Our team begins implementation, setting up your AI-driven
                    lead capture and optimizing your project showcases for
                    search dominance.
                  </p>
                </div>
              </div>
              <div className="timeline-item right">
                <div className="timeline-dot">
                  <span>4</span>
                </div>
                <div className="timeline-card">
                  <h3 className="section-subtitle">Measurable ROI</h3>
                  <p className="section-content">
                    Monthly reporting focused on qualified leads and closed
                    contracts, not just vanity metrics like clicks or views.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonials-carousel-section">
          <div className="carousel-container">
            <div className="carousel-header">
              <h2 className="section-title">Trusted by Industry Leaders</h2>
            </div>
            <div className="carousel-track-wrapper">
              <div className="carousel-track">
                <div className="book-a-call-testimonial-card">
                  <div className="testimonial-content">
                    <p className="section-content">
                      &quot;M&amp;M Solutions transformed how we showcase our
                      engineering projects. Their AI automation saves our team
                      15 hours a week on lead nurturing.&quot;
                    </p>
                  </div>
                  <div className="testimonial-author">
                    <div className="author-info">
                      <span className="section-subtitle">David Chen</span>
                      <span className="section-content">
                        Principal, Chen Engineering Associates
                      </span>
                    </div>
                  </div>
                </div>
                <div className="book-a-call-testimonial-card">
                  <div className="testimonial-content">
                    <p className="section-content">
                      &quot;The SEO results were immediate. We&apos;re now
                      ranking #1 for &apos;luxury residential architect&apos; in
                      our region, leading to our biggest contract yet.&quot;
                    </p>
                  </div>
                  <div className="testimonial-author">
                    <div className="author-info">
                      <span className="section-subtitle">Sarah Miller</span>
                      <span className="section-content">
                        CEO, Miller Design Build
                      </span>
                    </div>
                  </div>
                </div>
                <div className="book-a-call-testimonial-card">
                  <div className="testimonial-content">
                    <p className="section-content">
                      &quot;Professional, ROI-focused, and they actually
                      understand the construction industry. The LinkedIn
                      strategy alone paid for the service in month two.&quot;
                    </p>
                  </div>
                  <div className="testimonial-author">
                    <div className="author-info">
                      <span className="section-subtitle">Robert Vance</span>
                      <span className="section-content">
                        VP Marketing, Vance Civil Contractors
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-controls">
                <button
                  aria-label="Previous testimonial"
                  className="carousel-prev"
                >
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="book-a-call-thq-lucide-elm8 lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14m-7-7l7 7l-7 7"></path>
                  </svg>
                </button>
                <button aria-label="Next testimonial" className="carousel-next">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14m-7-7l7 7l-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="case-studies-bento-section">
          <div className="bento-container">
            <div className="bento-grid">
              <div className="bento-cell main-case">
                <div className="case-overlay"></div>
                <img
                  alt="Architecture project"
                  src="https://images.pexels.com/photos/110469/pexels-photo-110469.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                  className="case-image"
                />
                <div className="case-content">
                  <span className="case-tag">Architecture</span>
                  <h3 className="section-title">
                    150% Increase in Qualified Leads
                  </h3>
                  <p className="section-content">
                    How we scaled a boutique architecture firm using SEO and AI
                    lead magnets.
                  </p>
                  <div className="book-a-call-case-metrics">
                    <div className="metric">
                      <span className="book-a-call-metric-value">6 Mo</span>
                      <span className="book-a-call-metric-label">Timeline</span>
                    </div>
                    <div className="metric">
                      <span className="book-a-call-metric-value">3.5x</span>
                      <span className="book-a-call-metric-label">ROI</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sub-case bento-cell">
                <div className="case-content">
                  <span className="case-tag">Engineering</span>
                  <h3 className="section-subtitle">LinkedIn Authority</h3>
                  <p className="section-content">
                    Generating 12 high-value B2B contracts through LinkedIn
                    content automation.
                  </p>
                </div>
              </div>
              <div className="sub-case bento-cell">
                <div className="case-content">
                  <span className="case-tag">Construction</span>
                  <h3 className="section-subtitle">YouTube Growth</h3>
                  <p className="section-content">
                    Showcasing project builds to drive 20k+ targeted monthly
                    views.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-bento-section">
          <div className="contact-container">
            <div className="contact-grid">
              <div className="contact-info-cell">
                <h2 className="section-title">Get in Touch</h2>
                <p className="section-content">
                  Have a quick question? Reach out directly or use our live chat
                  for immediate assistance.
                </p>
                <div className="contact-links">
                  <div className="link-item">
                    <span className="section-subtitle">Email</span>
                    <a href="mailto:hello@mmsolutions.com?subject=">
                      <div className="section-content">
                        <span>info@buildwithmm.com</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-form-cell">
                <form
                  action="#"
                  method="POST"
                  data-form-id="030bcd49-5c94-4766-a612-33b5f26f5a1d"
                  className="quick-inquiry-form"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="section-content">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="true"
                        required="true"
                        data-form-field-id="name"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email" className="section-content">
                        Work Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required="true"
                        data-form-field-id="email"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message" className="section-content">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      required="true"
                      data-form-field-id="message"
                      className="form-input"
                    ></textarea>
                  </div>
                  <button
                    id="thq_button_dbBy"
                    name="button"
                    type="submit"
                    data-form-field-id="thq_button_dbBy"
                    className="btn-primary btn-lg"
                  >
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
        <div className="book-a-call-container4">
          <div className="book-a-call-container5">
            <React.Fragment>
              <React.Fragment>
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      '\n        @keyframes scrollWheel {0% {transform: translate(-50%, 0);\nopacity: 1;}\n100% {transform: translate(-50%, 15px);\nopacity: 0;}}@keyframes pulse {0%,100% {transform: scale(1);\nopacity: 0.3;}\n50% {transform: scale(1.1);\nopacity: 0.1;}}\n        ',
                  }}
                />{' '}
              </React.Fragment>
            </React.Fragment>
          </div>
        </div>
        <div className="book-a-call-container6">
          <div className="book-a-call-container7">
            <React.Fragment>
              <Script defer={true} data-name="mm-solutions-interactions">{`
(function(){
// Testimonial Carousel Logic
const track = document.querySelector('.carousel-track');
const nextBtn = document.querySelector('.carousel-next');
const prevBtn = document.querySelector('.carousel-prev');

if (track && nextBtn && prevBtn) {
  let scrollAmount = 0;
  const cardWidth = 420; // card + gap

  nextBtn.addEventListener('click', () => {
    const maxScroll = track.scrollWidth - track.parentElement.clientWidth;
    if (scrollAmount < maxScroll) {
      scrollAmount += cardWidth;
      track.style.transform = \`translateX(-\${scrollAmount}px)\`;
    }
  });

  prevBtn.addEventListener('click', () => {
    if (scrollAmount > 0) {
      scrollAmount -= cardWidth;
      track.style.transform = \`translateX(-\${scrollAmount}px)\`;
    }
  });
}

// Calendar Mock Interactivity
const days = document.querySelectorAll('.calendar-day:not(.muted)');
days.forEach(day => {
  day.addEventListener('click', () => {
    days.forEach(d => d.classList.remove('selected'));
    day.classList.add('selected');
  });
});

const slots = document.querySelectorAll('.time-slot');
slots.forEach(slot => {
  slot.addEventListener('click', () => {
    slots.forEach(s => {
      s.classList.remove('btn-primary');
      s.classList.add('btn-outline');
    });
    slot.classList.remove('btn-outline');
    slot.classList.add('btn-primary');
  });
});

// Parallax effect for Hero
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    heroImage.style.transform = \`translateY(\${scrolled * 0.4}px)\`;
  }
});
})()
`}</Script>
            </React.Fragment>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <style jsx>
        {`
          .book-a-call-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .book-a-call-text1 {
            display: inline-block;
          }
          .book-a-call-text2 {
            display: inline-block;
          }
          .book-a-call-container2 {
            width: 100%;
            display: block;
            justify-self: end;
          }
          .book-a-call-container3 {
            display: contents;
          }
          .book-a-call-thq-lucide-elm8 {
            transform: rotate(180deg);
          }
          .book-a-call-container4 {
            display: none;
          }
          .book-a-call-container5 {
            display: contents;
          }
          .book-a-call-container6 {
            display: none;
          }
          .book-a-call-container7 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default BookACall
