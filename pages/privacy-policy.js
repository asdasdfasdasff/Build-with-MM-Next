import React, { Fragment } from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const PrivacyPolicy = (props) => {
  return (
    <>
      <div className="privacy-policy-container1">
        <Head>
          <title>Privacy-Policy - M&M Solutions & Consulting</title>
          <meta
            name="description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <meta
            property="og:title"
            content="Privacy-Policy - M&amp;M Solutions &amp; Consulting"
          />
          <meta
            property="og:description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <link
            rel="canonical"
            href="https://www.buildwithmm.com/privacy-policy"
          />
        </Head>
        <Navigation
          text={
            <Fragment>
              <span className="privacy-policy-text1">
                Schedule Strategy Session
              </span>
            </Fragment>
          }
          sectionContent={
            <Fragment>
              <span className="privacy-policy-text2">
                Transforming AEC through AI &amp; SEO
              </span>
            </Fragment>
          }
        ></Navigation>
        <section className="privacy-hero">
          <div className="privacy-hero-overlay"></div>
          <div className="privacy-hero-container">
            <div className="privacy-hero-card">
              <h1 className="hero-title">Privacy Policy</h1>
              <p className="hero-subtitle">
                M&amp;M SOLUTIONS: Integrity in Data, Excellence in AEC
                Consulting.
              </p>
              <div className="privacy-hero-badge">
                <span>Effective Date: October 2023</span>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-commitment">
          <div className="privacy-commitment-container">
            <div className="privacy-commitment-card">
              <div className="privacy-commitment-header">
                <h2 className="section-title">
                  Our Commitment to Your Privacy
                </h2>
              </div>
              <div className="privacy-commitment-content">
                <p className="section-content">
                  At M&amp;M SOLUTIONS, we understand that for Architecture,
                  Engineering, and Construction (AEC) firms, trust is the
                  foundation of every project. We handle your data with the same
                  precision and ethical standards you apply to your blueprints
                  and structural designs. This policy outlines how we protect
                  your digital assets while delivering AI-driven marketing
                  excellence.
                </p>
                <div className="privacy-commitment-grid">
                  <div className="privacy-commitment-item">
                    <div className="privacy-commitment-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <span className="section-content">Data Integrity</span>
                  </div>
                  <div className="privacy-commitment-item">
                    <div className="privacy-commitment-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                            width="18"
                            height="11"
                          ></rect>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </g>
                      </svg>
                    </div>
                    <span className="section-content">Total Security</span>
                  </div>
                  <div className="privacy-commitment-item">
                    <div className="privacy-commitment-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0"></path>
                          <circle r="3" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                    </div>
                    <span className="section-content">Full Transparency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-collection">
          <div className="privacy-collection-container">
            <h2 className="section-title">Data Collection &amp; Usage</h2>
            <div className="privacy-collection-list">
              <div className="privacy-collection-item">
                <div className="privacy-collection-number">
                  <span>01</span>
                </div>
                <div className="privacy-collection-text">
                  <h3 className="section-subtitle">AEC Firm Information</h3>
                  <p className="section-content">
                    We collect company names, project portfolios, and
                    professional contact details provided through strategy
                    session forms to tailor our AI automation and SEO strategies
                    to your specific industry niche.
                  </p>
                </div>
              </div>
              <div className="privacy-collection-item">
                <div className="privacy-collection-number">
                  <span>02</span>
                </div>
                <div className="privacy-collection-text">
                  <h3 className="section-subtitle">
                    Digital Performance Metrics
                  </h3>
                  <p className="section-content">
                    To optimize your ROI, we analyze website traffic, LinkedIn
                    engagement, and YouTube performance data. This allows us to
                    refine your marketing funnel and demonstrate measurable
                    growth.
                  </p>
                </div>
              </div>
              <div className="privacy-collection-item">
                <div className="privacy-collection-number">
                  <span>03</span>
                </div>
                <div className="privacy-collection-text">
                  <h3 className="section-subtitle">
                    Technical Interaction Data
                  </h3>
                  <p className="section-content">
                    Our servers automatically log IP addresses, browser types,
                    and device information to ensure our platform remains secure
                    and accessible for all users across the construction and
                    engineering sectors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-cookies">
          <div className="privacy-cookies-container">
            <div className="privacy-cookies-main">
              <h2 className="section-title">Cookie Management</h2>
              <p className="section-content">
                We use cookies and similar tracking technologies to enhance your
                experience on our site and to analyze how our AEC-focused
                content is consumed. Cookies help us remember your preferences
                and provide personalized marketing insights.
              </p>
              <div className="privacy-cookies-types">
                <div className="privacy-cookies-type-item">
                  <h4 className="section-subtitle">Essential Cookies</h4>
                  <p className="section-content">
                    Necessary for the website to function properly, such as
                    secure login and form submissions.
                  </p>
                </div>
                <div className="privacy-cookies-type-item">
                  <h4 className="section-subtitle">Performance Cookies</h4>
                  <p className="section-content">
                    Allow us to count visits and traffic sources so we can
                    measure and improve the performance of our site.
                  </p>
                </div>
              </div>
            </div>
            <aside className="privacy-cookies-sidebar">
              <div className="privacy-cookies-sidebar-card">
                <h3 className="section-subtitle">Take Control</h3>
                <p className="section-content">
                  You can manage your cookie preferences at any time through
                  your browser settings. Note that disabling certain cookies may
                  affect the functionality of our lead generation tools.
                </p>
                <button className="btn-sm btn btn-outline">
                  Manage Preferences
                </button>
              </div>
            </aside>
          </div>
        </section>
        <section className="privacy-security">
          <div className="privacy-security-container">
            <h2 className="section-title">Security &amp; Retention</h2>
            <div className="privacy-security-bento">
              <div className="privacy-security-bento-wide">
                <div className="privacy-security-icon-box">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                      <path d="M3 5v14a9 3 0 0 0 18 0V5"></path>
                      <path d="M3 12a9 3 0 0 0 18 0"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Advanced Data Safeguards</h3>
                <p className="section-content">
                  M&amp;M SOLUTIONS employs enterprise-grade encryption and
                  strict access controls. We treat your proprietary project data
                  and client lists with the highest level of confidentiality,
                  ensuring that AI automation tools operate within a secure,
                  sandboxed environment.
                </p>
              </div>
              <div className="privacy-security-bento-narrow">
                <h3 className="section-subtitle">Retention Policy</h3>
                <p className="section-content">
                  We retain data only as long as necessary to fulfill the
                  purposes outlined in our consulting agreement, or as required
                  by legal obligations within the AEC regulatory framework.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-third-party">
          <div className="privacy-third-party-container">
            <h2 className="section-title">External Services</h2>
            <div className="privacy-third-party-bento">
              <div className="privacy-third-party-bento-narrow">
                <h3 className="section-subtitle">Trusted Partners</h3>
                <p className="section-content">
                  We only collaborate with industry-standard platforms like
                  LinkedIn, Google, and YouTube that adhere to strict global
                  privacy regulations.
                </p>
              </div>
              <div className="privacy-third-party-bento-wide">
                <div className="privacy-third-party-icon-box">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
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
                </div>
                <h3 className="section-subtitle">Safeguards in Place</h3>
                <p className="section-content">
                  When we use third-party AI tools for workflow automation, we
                  ensure that data processing agreements are in place to prevent
                  your data from being used for model training or shared with
                  unauthorized entities. Your competitive advantage remains your
                  own.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-rights">
          <div className="privacy-rights-container">
            <div className="privacy-rights-main">
              <h2 className="section-title">Your Rights &amp; Control</h2>
              <p className="section-content">
                As a professional partner, you have full control over your
                information. We respect the data sovereignty of every AEC
                business we consult for.
              </p>
              <div className="privacy-rights-grid">
                <div className="privacy-rights-card">
                  <h4 className="section-subtitle">Access &amp; Correction</h4>
                  <p className="section-content">
                    Request a copy of your data or update any inaccuracies in
                    your firm&apos;s profile.
                  </p>
                </div>
                <div className="privacy-rights-card">
                  <h4 className="section-subtitle">Data Portability</h4>
                  <p className="section-content">
                    Obtain your marketing performance data in a structured,
                    machine-readable format.
                  </p>
                </div>
                <div className="privacy-rights-card">
                  <h4 className="section-subtitle">Right to Erasure</h4>
                  <p className="section-content">
                    Request the deletion of your personal and professional data
                    from our active systems.
                  </p>
                </div>
              </div>
            </div>
            <div className="privacy-rights-side">
              <div className="privacy-rights-side-content">
                <h3 className="section-subtitle">Exercise Your Rights</h3>
                <p className="section-content">
                  To make a request, please contact our Data Privacy Officer
                  using the details provided in the contact section.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="privacy-contact">
          <div className="privacy-contact-container">
            <div className="privacy-contact-main">
              <h2 className="section-title">Policy Updates &amp; Contact</h2>
              <p className="section-content">
                We may update this policy periodically to reflect changes in AI
                regulations or AEC industry standards. Significant updates will
                be communicated via our newsletter or a prominent notice on our
                website.
              </p>
              <div className="privacy-contact-details">
                <div className="privacy-contact-item">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                    </g>
                  </svg>
                  <span className="section-content">
                    privacy@mmsolutions.consulting
                  </span>
                </div>
              </div>
            </div>
            <div className="privacy-contact-cta">
              <div className="privacy-contact-cta-box">
                <h3 className="section-subtitle">Ready to grow?</h3>
                <p className="section-content">
                  Let&apos;s discuss secure AI strategies.
                </p>
                <a href="#">
                  <div className="btn-primary btn">
                    <span>Schedule Session</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="privacy-policy-container2">
          <div className="privacy-policy-container3">
            <React.Fragment>
              <React.Fragment>
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      '\n        @keyframes heroFadeIn {0% {opacity: 0;\ntransform: translateY(40px);}\n100% {opacity: 1;\ntransform: translateY(0);}}\n        ',
                  }}
                />{' '}
              </React.Fragment>
            </React.Fragment>
          </div>
        </div>
        <div className="privacy-policy-container4">
          <div className="privacy-policy-container5">
            <React.Fragment>
              <Script defer={true} data-name="privacy-page-logic">{`
(function(){
// Intersection Observer for scroll reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealOnScroll.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply initial styles and observe elements
const animatedElements = document.querySelectorAll('.privacy-collection-item, .privacy-rights-card, .privacy-security-bento > div, .privacy-third-party-bento > div');

animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  revealOnScroll.observe(el);
});

// Simple cookie preference button feedback
const cookieBtn = document.querySelector('.privacy-cookies-sidebar .btn');
if (cookieBtn) {
  cookieBtn.addEventListener('click', () => {
    cookieBtn.textContent = 'Settings Opened';
    setTimeout(() => {
      cookieBtn.textContent = 'Manage Preferences';
    }, 2000);
  });
}
})()
`}</Script>
            </React.Fragment>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <style jsx>
        {`
          .privacy-policy-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .privacy-policy-text1 {
            display: inline-block;
          }
          .privacy-policy-text2 {
            display: inline-block;
          }
          .privacy-policy-container2 {
            display: none;
          }
          .privacy-policy-container3 {
            display: contents;
          }
          .privacy-policy-container4 {
            display: none;
          }
          .privacy-policy-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default PrivacyPolicy
