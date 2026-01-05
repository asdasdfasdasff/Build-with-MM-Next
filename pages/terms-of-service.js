import React, { Fragment } from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const TermsOfService = (props) => {
  return (
    <>
      <div className="terms-of-service-container1">
        <Head>
          <title>Terms-of-Service - M&M Solutions & Consulting</title>
          <meta
            name="description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <meta
            property="og:title"
            content="Terms-of-Service - M&amp;M Solutions &amp; Consulting"
          />
          <meta
            property="og:description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <link
            rel="canonical"
            href="https://www.buildwithmm.com/terms-of-service"
          />
        </Head>
        <Navigation
          text={
            <Fragment>
              <span className="terms-of-service-text10">
                Schedule Strategy Session
              </span>
            </Fragment>
          }
          sectionContent={
            <Fragment>
              <span className="terms-of-service-text11">
                Transforming AEC through AI &amp; SEO
              </span>
            </Fragment>
          }
        ></Navigation>
        <div className="terms-of-service-container2">
          <div className="terms-of-service-container3">
            <React.Fragment>
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    '\ndetails[open] .tos-faq-icon {\n  transform: rotate(180deg);\n}\n',
                }}
              />
            </React.Fragment>
          </div>
        </div>
        <main className="tos-page">
          <section className="tos-hero">
            <div className="tos-hero-wrapper">
              <div className="tos-hero-content">
                <h1 className="hero-title">
                  Terms of Service &amp; Marketing Consent
                </h1>
                <p className="hero-subtitle">
                  By engaging with M&amp;M Solutions, you acknowledge that your
                  information will be used to contact you directly for the
                  purpose of selling our specialized AEC marketing products and
                  services.
                </p>
                <div className="tos-hero-actions">
                  <a href="#intro">
                    <div className="btn-primary btn-lg">
                      <span>Review Terms</span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="tos-hero-visual">
                <img
                  alt="Modern Architectural Atrium"
                  src="https://images.pexels.com/photos/10975966/pexels-photo-10975966.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                  className="tos-hero-img"
                />
                <div className="tos-hero-overlay"></div>
              </div>
            </div>
            <div className="tos-scroll-indicator">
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
              >
                <path d="m6 9l6 6l6-6"></path>
              </svg>
            </div>
          </section>
          <section id="intro" className="tos-intro">
            <div className="tos-container">
              <div className="tos-intro-grid">
                <div className="tos-intro-main">
                  <h2 className="section-title">
                    Direct Sales &amp; Data Usage
                  </h2>
                  <p className="section-content">
                    M&amp;M Solutions operates with transparency. We collect
                    data specifically to fuel our direct sales outreach. When
                    you provide your contact details, you are entering a
                    professional relationship where we will proactively reach
                    out via email, phone, or LinkedIn to offer our AI automation
                    and SEO services designed for the AEC industry.
                  </p>
                  <p className="section-content">
                    We maintain rigorous privacy controls to ensure your data is
                    handled ethically within our organization. You are invited
                    to contact us at any time to discuss how we use your
                    information or to request a consultation on our growth
                    strategies.
                  </p>
                </div>
                <div className="tos-intro-side">
                  <div className="tos-assurance-card">
                    <div className="tos-icon-box">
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
                      >
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      </svg>
                    </div>
                    <h3 className="section-subtitle">Privacy Assurance</h3>
                    <p className="section-content">
                      While we use data for sales, we never sell your
                      information to third-party brokers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="tos-summary">
            <div className="tos-container">
              <div className="tos-bento-grid">
                <div className="tos-bento-item tos-bento-wide">
                  <h2 className="section-title">Information Utilization</h2>
                  <p className="section-content">
                    Our primary objective is to transform your AEC business. To
                    achieve this, we utilize your information for high-level
                    strategic outreach. This includes personalized project
                    showcases, ROI projections, and invitations to exclusive
                    strategy sessions.
                  </p>
                  <div className="tos-util-list">
                    <div className="tos-util-item">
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
                      >
                        <path d="m9 12l2 2l4-4"></path>
                        <circle r="10" cx="12" cy="12"></circle>
                      </svg>
                      <span>Direct Product Sales Outreach</span>
                    </div>
                    <div className="tos-util-item">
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
                      >
                        <path d="m9 12l2 2l4-4"></path>
                        <circle r="10" cx="12" cy="12"></circle>
                      </svg>
                      <span>Service Upgrade Notifications</span>
                    </div>
                    <div className="tos-util-item">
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
                      >
                        <path d="m9 12l2 2l4-4"></path>
                        <circle r="10" cx="12" cy="12"></circle>
                      </svg>
                      <span>Customized Growth Reporting</span>
                    </div>
                  </div>
                </div>
                <div className="tos-bento-narrow tos-bento-item">
                  <h3 className="section-subtitle">User Rights</h3>
                  <p className="section-content">
                    You retain full control over your data. You may request
                    access, correction, or deletion of your contact records at
                    any time through our official channels.
                  </p>
                  <a href="#contact">
                    <div className="btn-link">
                      <span>Learn More</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section className="tos-consent">
            <div className="tos-container">
              <h2 className="section-title">
                Consent &amp; Communication Preferences
              </h2>
              <div className="tos-list-stack">
                <div className="tos-list-item">
                  <div className="tos-list-number">
                    <span>01</span>
                  </div>
                  <div className="tos-list-content">
                    <h3 className="section-subtitle">
                      Active Consent to Contact
                    </h3>
                    <p className="section-content">
                      By submitting any form on this website, you provide
                      express written consent for M&amp;M Solutions to contact
                      you via the provided email, phone number (including
                      SMS/MMS), and social profiles for marketing and sales
                      purposes.
                    </p>
                  </div>
                </div>
                <div className="tos-list-item">
                  <div className="tos-list-number">
                    <span>02</span>
                  </div>
                  <div className="tos-list-content">
                    <h3 className="section-subtitle">Withdrawal of Consent</h3>
                    <p className="section-content">
                      You may withdraw your consent for direct sales outreach at
                      any time. Simply notify your dedicated account
                      representative or send a formal request to our privacy
                      team. Withdrawal is processed within 48 business hours.
                    </p>
                  </div>
                </div>
                <div className="tos-list-item">
                  <div className="tos-list-number">
                    <span>03</span>
                  </div>
                  <div className="tos-list-content">
                    <h3 className="section-subtitle">One-Click Unsubscribe</h3>
                    <p className="section-content">
                      All automated marketing communications include a clear,
                      one-click unsubscribe link. Using this link will
                      immediately remove you from that specific communication
                      thread while retaining your primary account status.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="contact" className="tos-contact">
            <div className="tos-container">
              <div className="tos-bento-grid">
                <div className="tos-bento-item tos-bento-wide">
                  <h2 className="section-title">Reach Our Compliance Team</h2>
                  <p className="section-content">
                    Have questions about your data or wish to exercise your
                    marketing rights? Our team is available to assist you with
                    any inquiries regarding our Terms of Service.
                  </p>
                  <div className="tos-contact-methods">
                    <div className="tos-method">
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
                      >
                        <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                        <path d="m22 7-8.99 5.73a2 2 0 0 1-2.01 0L2 7"></path>
                      </svg>
                      <span>compliance@mmsolutions.com</span>
                    </div>
                  </div>
                </div>
                <div className="tos-bento-narrow tos-bento-item tos-highlight">
                  <h3 className="section-subtitle">Legal Notice</h3>
                  <p className="section-content">
                    M&amp;M Solutions complies with all relevant regional data
                    protection regulations while prioritizing high-impact
                    business communication for the AEC sector.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="tos-services">
            <div className="tos-container">
              <div className="tos-header-centered">
                <h2 className="section-title">Our Growth Solutions</h2>
                <p className="section-content">
                  The following services are offered as part of our direct
                  engagement model.
                </p>
              </div>
              <div className="tos-grid-3x2">
                <div className="tos-service-card">
                  <h3 className="section-subtitle">AEC SEO Strategy</h3>
                  <p className="section-content">
                    Dominating search results for architecture, engineering, and
                    construction keywords to drive organic lead flow.
                  </p>
                </div>
                <div className="tos-service-card">
                  <h3 className="section-subtitle">AI Workflow Automation</h3>
                  <p className="section-content">
                    Implementing intelligent systems to handle lead
                    qualification and administrative tasks automatically.
                  </p>
                </div>
                <div className="tos-service-card">
                  <h3 className="section-subtitle">Video Project Showcases</h3>
                  <p className="section-content">
                    Professional video production to highlight your firm&apos;s
                    most impressive architectural and engineering feats.
                  </p>
                </div>
                <div className="tos-service-card">
                  <h3 className="section-subtitle">LinkedIn Authority</h3>
                  <p className="section-content">
                    Positioning your firm&apos;s leadership as industry experts
                    through strategic content and network management.
                  </p>
                </div>
                <div className="tos-service-card">
                  <h3 className="section-subtitle">Lead Gen Funnels</h3>
                  <p className="section-content">
                    Custom-built digital pathways designed to convert AEC
                    website visitors into high-value project inquiries.
                  </p>
                </div>
                <div className="tos-service-card">
                  <h3 className="section-subtitle">Marketing Consulting</h3>
                  <p className="section-content">
                    High-level strategic advisory for firms looking to scale
                    their operations through modern marketing techniques.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="tos-faq">
            <div className="tos-container">
              <h2 className="section-title">Frequently Asked Questions</h2>
              <div className="tos-faq-list">
                <details className="tos-faq-item">
                  <summary className="tos-faq-trigger">
                    <span className="section-subtitle">
                      Why will you contact me directly?
                    </span>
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
                      className="tos-faq-icon"
                    >
                      <path d="m6 9l6 6l6-6"></path>
                    </svg>
                  </summary>
                  <div className="tos-faq-content">
                    <p className="section-content">
                      We believe in proactive partnership. To help AEC firms
                      grow, we must demonstrate the value of our AI and SEO
                      solutions through direct communication and tailored
                      proposals.
                    </p>
                  </div>
                </details>
                <details className="tos-faq-item">
                  <summary className="tos-faq-trigger">
                    <span className="section-subtitle">
                      How do you manage my preferences?
                    </span>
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
                      className="tos-faq-icon"
                    >
                      <path d="m6 9l6 6l6-6"></path>
                    </svg>
                  </summary>
                  <div className="tos-faq-content">
                    <p className="section-content">
                      Your preferences are stored in our secure CRM. You can
                      update your interest levels, preferred contact methods, or
                      opt-out status by speaking with our team at any time.
                    </p>
                  </div>
                </details>
                <details className="tos-faq-item">
                  <summary className="tos-faq-trigger">
                    <span className="section-subtitle">
                      Is my data secure during sales outreach?
                    </span>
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
                      className="tos-faq-icon"
                    >
                      <path d="m6 9l6 6l6-6"></path>
                    </svg>
                  </summary>
                  <div className="tos-faq-content">
                    <p className="section-content">
                      Yes. We use industry-standard encryption and secure
                      internal protocols to ensure that only authorized M&amp;M
                      Solutions personnel have access to your business
                      information.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>
        </main>
        <div className="terms-of-service-container4">
          <div className="terms-of-service-container5">
            <React.Fragment>
              <React.Fragment>
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      '\n        @keyframes bounce {0%,20%,50%,80%,100% {transform: translateY(0) translateX(-50%);}\n40% {transform: translateY(-10px) translateX(-50%);}\n60% {transform: translateY(-5px) translateX(-50%);}}\n        ',
                  }}
                />{' '}
              </React.Fragment>
            </React.Fragment>
          </div>
        </div>
        <div className="terms-of-service-container6">
          <div className="terms-of-service-container7">
            <React.Fragment>
              <Script defer={true} data-name="tos-interactions">{`
(function(){
// Intersection Observer for reveal animations
const revealOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, revealOptions);

// Apply initial styles and observe elements
document.querySelectorAll('.tos-service-card, .tos-list-item, .tos-bento-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  revealObserver.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Parallax effect for hero image
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImg = document.querySelector('.tos-hero-img');
  if (heroImg) {
    heroImg.style.transform = \`scale(1.05) translateY(\${scrolled * 0.1}px)\`;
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
          .terms-of-service-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .terms-of-service-text10 {
            display: inline-block;
          }
          .terms-of-service-text11 {
            display: inline-block;
          }
          .terms-of-service-container2 {
            display: none;
          }
          .terms-of-service-container3 {
            display: contents;
          }
          .terms-of-service-container4 {
            display: none;
          }
          .terms-of-service-container5 {
            display: contents;
          }
          .terms-of-service-container6 {
            display: none;
          }
          .terms-of-service-container7 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default TermsOfService
