import React, { Fragment } from 'react'
import Link from 'next/link'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const Home = (props) => {
  return (
    <>
      <div className="home-container1">
        <Head>
          <title>SEO Marketing For AEC | M&M Solutions</title>
          <meta
            name="description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <meta
            property="og:title"
            content="SEO Marketing For AEC | M&amp;M Solutions"
          />
          <meta
            property="og:description"
            content="Elevate your AEC firm's visibility with our AI-driven marketing solutions. From SEO to video strategies, we help you generate leads and grow your business."
          />
          <link rel="canonical" href="https://www.buildwithmm.com/" />
        </Head>
        <Navigation
          text={
            <Fragment>
              <span className="home-text10">Schedule Strategy Session</span>
            </Fragment>
          }
          sectionContent={
            <Fragment>
              <span className="home-text11">
                Transforming AEC through AI &amp; SEO
              </span>
            </Fragment>
          }
        ></Navigation>
        <div className="home-container2">
          <div className="home-container3">
            <React.Fragment>
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    '\nsection {\n  position: relative;\n  overflow: hidden;\n  background-color: var(--color-surface);\n  color: var(--color-on-surface);\n}\n',
                }}
              />
            </React.Fragment>
          </div>
        </div>
        <section className="home-thq-hero-section-elm hero-section">
          <div className="hero-video-wrapper">
            <video
              src="https://videos.pexels.com/video-files/12978459/12978459-hd_1280_720_24fps.mp4"
              loop="true"
              muted="true"
              poster="https://images.pexels.com/videos/12978459/pictures/preview-0.jpeg"
              autoPlay="true"
              playsInline="true"
              className="hero-video"
            ></video>
            <div className="hero-overlay">
              <div className="home-thq-profile-picture-wrapper-elm profile-picture-wrapper"></div>
            </div>
          </div>
          <div className="hero-content-container">
            <div className="home-thq-hero-text-block-elm hero-text-block">
              <img
                alt="Professional consultant headshot"
                src="/external/a_picture_of_my_face_mason_mccumber-200h-200h.webp"
                loading="lazy"
                className="home-thq-thq-profile-picture-elm-elm profile-picture"
              />
              <h1 className="home-hero-title hero-title">
                Grow Your AEC Business with AI &amp; SEO
              </h1>
              <p className="hero-subtitle home-hero-subtitle">
                M&amp;M Solutions delivers marketing results for architecture,
                engineering, and construction firms through specialized
                automation and strategic visibility.
              </p>
              <div className="hero-cta-group">
                <a href="#cta-section">
                  <div className="btn-primary btn-lg btn">
                    <span>Get Started</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="hero-scroll-indicator home-thq-hero-scroll-indicator-elm">
            <div className="scroll-mouse">
              <div className="scroll-wheel"></div>
            </div>
            <span className="scroll-text">Scroll to Explore</span>
          </div>
        </section>
        <section className="intro-section">
          <div className="intro-container">
            <div className="intro-content-grid">
              <div className="intro-main-column">
                <h2 className="section-title">
                  Best Marketing Results for AEC Industry Growth
                </h2>
                <p className="section-content">
                  We deliver SEO optimization, AI workflow automation, and video
                  marketing that generates qualified leads for architecture
                  firms, engineering companies, and construction contractors.
                  Our approach combines deep industry knowledge with
                  cutting-edge technology to scale your firm&apos;s visibility
                  and efficiency.
                </p>
                <div className="intro-accent-line"></div>
              </div>
              <div aria-hidden="true" className="intro-empty-column"></div>
            </div>
          </div>
        </section>
        <section id="services" className="services-section">
          <div className="services-container">
            <div className="services-header">
              <h2 className="section-title">Specialized AEC Solutions</h2>
              <p className="section-subtitle">
                Precision-engineered marketing strategies for the built
                environment.
              </p>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m22 7-8.5 8.5L8 10l-6 6"></path>
                    <path d="M16 7h6v6"></path>
                  </svg>
                </div>
                <h3 className="service-card-title">SEO for AEC Lead Gen</h3>
                <p className="section-content">
                  Dominate local and national search results for high-value
                  architecture and engineering keywords.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 8V4H8"></path>
                    <rect x="4" y="8" rx="2" width="16" height="12"></rect>
                    <path d="M2 14h2"></path>
                    <path d="M20 14h2"></path>
                    <path d="M15 13v2"></path>
                    <path d="M9 13v2"></path>
                  </svg>
                </div>
                <h3 className="service-card-title">AI Workflow Automation</h3>
                <p className="section-content">
                  Streamline proposal generation and client onboarding with
                  custom-built AI integrations.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m22 8-6 4 6 4V8Z"></path>
                    <rect
                      x="2"
                      y="6"
                      rx="2"
                      ry="2"
                      width="14"
                      height="12"
                    ></rect>
                  </svg>
                </div>
                <h3 className="service-card-title">Video Project Showcases</h3>
                <p className="section-content">
                  Cinematic project walkthroughs that highlight your firm&apos;s
                  technical expertise and design excellence.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle r="2" cx="4" cy="4"></circle>
                  </svg>
                </div>
                <h3 className="service-card-title">LinkedIn Authority</h3>
                <p className="section-content">
                  Position your principals as industry thought leaders through
                  strategic content and networking.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z"></path>
                    <path d="m10 15 5-3-5-3v6Z"></path>
                  </svg>
                </div>
                <h3 className="service-card-title">YouTube Channel Growth</h3>
                <p className="section-content">
                  Leverage long-form video to explain complex engineering
                  concepts and build deep trust.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <h3 className="service-card-title">Marketing Strategy</h3>
                <p className="section-content">
                  Comprehensive growth roadmaps tailored to the 12-24 month AEC
                  sales cycle.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="case-studies-section">
          <div className="case-studies-featured">
            <div className="case-studies-image-bg">
              <img
                alt="Modern Architecture Project"
                src="https://images.pexels.com/photos/157811/pexels-photo-157811.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
              />
              <div className="case-studies-overlay"></div>
            </div>
            <div className="case-studies-content">
              <span className="case-badge">Featured Success</span>
              <h2 className="section-title">
                150% Increase in Qualified Leads
              </h2>
              <p className="section-content">
                For a mid-sized engineering firm, we implemented a dual-track AI
                and SEO strategy that transformed their digital presence and
                lead pipeline within 6 months.
              </p>
              <div className="case-metrics">
                <div className="metric-item">
                  <span className="metric-value">+150%</span>
                  <span className="metric-label">Lead Volume</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">-40%</span>
                  <span className="metric-label">Admin Time</span>
                </div>
              </div>
            </div>
          </div>
          <div className="case-studies-secondary-grid">
            <div className="case-card-small">
              <div className="case-card-inner">
                <h3 className="case-card-title">Architectural Visibility</h3>
                <p className="section-content">
                  How we secured top-3 rankings for &quot;Luxury Residential
                  Architect NY&quot; for a boutique firm.
                </p>
                <div className="case-mini-metric">
                  <span>+210% Search Traffic</span>
                </div>
              </div>
            </div>
            <div className="case-card-small">
              <div className="case-card-inner">
                <h3 className="case-card-title">Construction Automation</h3>
                <p className="section-content">
                  Integrating AI into the bidding process to save 15+ hours per
                  week for lead estimators.
                </p>
                <div className="case-mini-metric">
                  <span>ROI in 45 Days</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="diff-section">
          <div className="diff-bento-grid">
            <div className="diff-item diff-item-wide">
              <div className="diff-content">
                <div className="diff-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path>
                    <path d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"></path>
                    <path d="M13 13h4"></path>
                    <path d="M13 17h4"></path>
                  </svg>
                </div>
                <h3 className="section-title">AEC Industry Expertise</h3>
                <p className="section-content">
                  We don&apos;t just know marketing; we know the difference
                  between a Revit model and a CAD drawing. Our team speaks the
                  language of architects, engineers, and contractors fluently.
                </p>
              </div>
            </div>
            <div className="diff-item">
              <div className="diff-content">
                <h3 className="section-subtitle">ROI-Focused</h3>
                <p className="section-content">
                  Every dollar of your marketing budget is tracked against
                  measurable firm growth.
                </p>
              </div>
            </div>
            <div className="diff-item">
              <div className="diff-content">
                <h3 className="section-subtitle">Ethical AI</h3>
                <p className="section-content">
                  Sustainable SEO and AI strategies that build long-term brand
                  equity without shortcuts.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="stats-section">
          <div className="stats-container">
            <div className="stats-bento">
              <div className="stats-main-card">
                <h2 className="section-title">Measurable Impact</h2>
                <p className="section-content">
                  Our performance data from 2024 across the AEC sector.
                </p>
                <div className="stats-badges">
                  <div className="badge-item">
                    <span>Architecture Certified</span>
                  </div>
                  <div className="badge-item">
                    <span>Engineering Partner</span>
                  </div>
                  <div className="badge-item">
                    <span>AEC Growth Award</span>
                  </div>
                </div>
              </div>
              <div className="stats-mini-card">
                <span className="stat-number">3k+</span>
                <span className="stat-label">Monthly Visitors</span>
              </div>
              <div className="stats-mini-card">
                <span className="stat-number">15+</span>
                <span className="stat-label">New Clients 2024</span>
              </div>
            </div>
          </div>
        </section>
        <section id="cta-section" className="cta-section">
          <div className="cta-container">
            <div className="cta-card">
              <h2 className="section-title">Ready to Transform Your Growth?</h2>
              <p className="section-content">
                Let&apos;s discuss how AI automation and SEO can transform your
                AEC business growth. Schedule your free strategy session today.
              </p>
              <Link href="/book-a-call">
                <a
                  id="thq_button_t7Fq"
                  name="button"
                  className="home-link2 btn-primary btn-xl btn"
                >
                  Schedule Your Free Strategy Session
                </a>
              </Link>
            </div>
          </div>
        </section>
        <section className="testimonials-section">
          <div className="testimonials-carousel-wrapper">
            <div className="testimonial-track">
              <div className="testimonial-card">
                <div className="testimonial-quote">
                  <span>
                    &quot;M&amp;M Solutions understood our technical
                    requirements immediately. Our lead quality has never been
                    higher.&quot;
                  </span>
                </div>
                <div className="testimonial-author">
                  <span className="author-name">David Richardson</span>
                  <span className="author-role">
                    Principal Architect, ARC Design
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-quote">
                  <span>
                    &quot;The AI automation they built for our bidding process
                    saves us 20 hours a week. It&apos;s a game changer.&quot;
                  </span>
                </div>
                <div className="testimonial-author">
                  <span className="author-name">Sarah Chen</span>
                  <span className="author-role">
                    Managing Director, Chen Engineering
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-quote">
                  <span>
                    &quot;Finally, a marketing firm that knows the construction
                    industry. Our ROI was clear within the first quarter.&quot;
                  </span>
                </div>
                <div className="testimonial-author">
                  <span className="author-name">Mark Thompson</span>
                  <span className="author-role">CEO, Thompson Builders</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="home-container4">
          <div className="home-container5">
            <React.Fragment>
              <React.Fragment>
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      '\n        @keyframes scrollAnim {0% {transform: translate(-50%, 0);\nopacity: 1;}\n100% {transform: translate(-50%, 15px);\nopacity: 0;}}@keyframes scrollTrack {0% {transform: translateX(0);}\n100% {transform: translateX(calc(-100% / 2));}}\n        ',
                  }}
                />{' '}
              </React.Fragment>
            </React.Fragment>
          </div>
        </div>
        <div className="home-container6">
          <div className="home-container7">
            <React.Fragment>
              <Script defer={true} data-name="hero-scroll-reveal">{`
(function(){
  const heroContent = document.querySelector(".hero-content-container")

  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY
    const windowHeight = window.innerHeight

    // As user scrolls, the hero text fades out and moves up
    // This creates the requested "text in front of image then when you scroll you see text" effect
    // effectively by making the text reveal the background as it disappears/transitions.

    if (scrollPosition > 50) {
      const opacityValue = Math.max(0, 1 - scrollPosition / (windowHeight * 0.5))
      const transformValue = -(scrollPosition * 0.2)

      heroContent.style.opacity = opacityValue
      heroContent.style.transform = \`translateY(\${transformValue}px)\`
    } else {
      heroContent.style.opacity = "1"
      heroContent.style.transform = "translateY(0)"
    }
  })

  // Testimonial Infinite Scroll Duplication for seamless effect
  const track = document.querySelector(".testimonial-track")
  if (track) {
    const cards = Array.from(track.children)
    cards.forEach((card) => {
      const clone = card.cloneNode(true)
      track.appendChild(clone)
    })
  }

  // Smooth appearance for sections on scroll
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  document.querySelectorAll("section:not(.hero-section)").forEach((section) => {
    section.style.opacity = "0"
    section.style.transform = "translateY(30px)"
    section.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
    observer.observe(section)
  })
})()
`}</Script>
            </React.Fragment>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .home-text10 {
            display: inline-block;
          }
          .home-text11 {
            display: inline-block;
          }
          .home-container2 {
            display: none;
          }
          .home-container3 {
            display: contents;
          }
          .home-thq-hero-section-elm {
            height: 95vh;
          }
          .home-thq-profile-picture-wrapper-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .home-thq-hero-text-block-elm {
            position: relative;
          }
          .home-thq-thq-profile-picture-elm-elm {
            left: 0px;
            right: 0px;
            margin: auto;
            position: sticky;
          }
          .home-link2 {
            padding-left: 10px;
            padding-right: 10px;
            text-decoration: none;
          }
          .home-container4 {
            display: none;
          }
          .home-container5 {
            display: contents;
          }
          .home-container6 {
            display: none;
          }
          .home-container7 {
            display: contents;
          }
          @media (max-width: 991px) {
            .home-link2 {
              padding-left: 10px;
              padding-right: 10px;
            }
          }
          @media (max-width: 767px) {
            .home-thq-profile-picture-wrapper-elm {
              border-color: #0d0d0d;
              border-style: solid;
            }
            .home-link2 {
              padding-left: 10px;
              padding-right: 10px;
            }
          }
          @media (max-width: 479px) {
            .home-thq-hero-section-elm {
              height: 100vh;
            }
            .home-thq-thq-profile-picture-elm-elm {
              top: 0px;
              left: 0px;
              right: 0px;
              margin: auto;
              display: flex;
              position: sticky;
              align-items: stretch;
              flex-direction: column-reverse;
              justify-content: flex-end;
            }
            .home-thq-hero-scroll-indicator-elm {
              right: 0px;
              bottom: 0px;
              margin: auto;
            }
            .home-link2 {
              padding-left: 10px;
              padding-right: 10px;
            }
          }
        `}
      </style>
    </>
  )
}

export default Home
