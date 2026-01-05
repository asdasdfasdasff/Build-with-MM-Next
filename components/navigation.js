import React, { Fragment } from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  return (
    <>
      <div className="navigation-container1">
        <nav className="navigation-root">
          <div className="navigation-container">
            <a href="/">
              <div
                aria-label="M&amp;M Solutions Home"
                className="navigation-brand"
              >
                <span className="section-title">M&amp;M SOLUTIONS</span>
              </div>
            </a>
            <div className="navigation-desktop-wrapper">
              <ul className="navigation-links">
                <li className="navigation-item">
                  <a href="/">
                    <div className="navigation-link">
                      <span>Home</span>
                    </div>
                  </a>
                </li>
                <li className="navigation-item">
                  <a href="#services">
                    <div className="navigation-link">
                      <span>Services</span>
                    </div>
                  </a>
                </li>
                <li className="navigation-item"></li>
              </ul>
              <Link href="/book-a-call">
                <a>
                  <div className="navigation-thq-btn-elm1 btn-primary btn-sm btn">
                    <span>Consultation</span>
                    <svg
                      fill="none"
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14m-7-7l7 7l-7 7"></path>
                    </svg>
                  </div>
                </a>
              </Link>
            </div>
            <button
              id="navToggle"
              aria-label="Open Menu"
              aria-controls="mobileMenu"
              aria-expanded="false"
              className="navigation-toggle"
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
                className="icon-menu"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </nav>
        <div
          id="mobileMenu"
          aria-hidden="true"
          className="navigation-mobile-overlay"
        >
          <div className="navigation-mobile-header">
            <a href="/">
              <div
                aria-label="M&amp;M Solutions Home"
                className="navigation-brand"
              >
                <span className="section-title">M&amp;M SOLUTIONS</span>
              </div>
            </a>
            <button
              id="navClose"
              aria-label="Close Menu"
              className="navigation-close"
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
                className="icon-close"
              >
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div className="navigation-mobile-content">
            <ul className="navigation-mobile-links">
              <li className="navigation-thq-navigation-mobile-item-elm1 navigation-mobile-item">
                <a href="/">
                  <div className="navigation-mobile-link">
                    <span>Home</span>
                  </div>
                </a>
              </li>
              <li className="navigation-thq-navigation-mobile-item-elm2 navigation-mobile-item">
                <a href="#services">
                  <div className="navigation-mobile-link">
                    <span>Services</span>
                  </div>
                </a>
              </li>
            </ul>
            <div className="navigation-thq-navigation-mobile-footer-elm navigation-mobile-footer">
              <p className="section-content">
                {props.sectionContent ?? (
                  <Fragment>
                    <span className="navigation-text7">
                      Transforming AEC through AI &amp; SEO
                    </span>
                  </Fragment>
                )}
              </p>
              <Link href="/book-a-call">
                <a>
                  <div className="navigation-thq-btn-elm2 navigation-mobile-cta btn-primary btn-lg btn">
                    <span>
                      {props.text ?? (
                        <Fragment>
                          <span className="navigation-text8">
                            Schedule Strategy Session
                          </span>
                        </Fragment>
                      )}
                    </span>
                  </div>
                </a>
              </Link>
            </div>
          </div>
        </div>
        <div className="navigation-container2">
          <div className="navigation-container3">
            <React.Fragment>
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    '\n@media (prefers-reduced-motion: reduce) {\n.navigation-mobile-item, .navigation-mobile-footer {\n  transition: none;\n  opacity: 1;\n  transform: none;\n}\n}\n',
                }}
              />
            </React.Fragment>
          </div>
        </div>
        <div className="navigation-container4">
          <div className="navigation-container5">
            <React.Fragment>
              <Script defer={true} data-name="navigation-logic">{`
(function(){
  const toggleBtn = document.getElementById("navToggle")
  const closeBtn = document.getElementById("navClose")
  const mobileMenu = document.getElementById("mobileMenu")
  const body = document.body

  const openMenu = () => {
    mobileMenu.style.display = "flex"
    // Small timeout to allow display: flex to register before adding active class for animations
    setTimeout(() => {
      mobileMenu.classList.add("is-active")
      toggleBtn.setAttribute("aria-expanded", "true")
      mobileMenu.setAttribute("aria-hidden", "false")
      body.style.overflow = "hidden"
    }, 10)
  }

  const closeMenu = () => {
    mobileMenu.classList.remove("is-active")
    toggleBtn.setAttribute("aria-expanded", "false")
    mobileMenu.setAttribute("aria-hidden", "true")
    body.style.overflow = ""

    // Wait for transition to finish before hiding
    setTimeout(() => {
      if (!mobileMenu.classList.contains("is-active")) {
        mobileMenu.style.display = "none"
      }
    }, 500)
  }

  toggleBtn.addEventListener("click", openMenu)
  closeBtn.addEventListener("click", closeMenu)

  // Close menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll(".navigation-mobile-link")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  // Handle escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("is-active")) {
      closeMenu()
    }
  })
})()
`}</Script>
            </React.Fragment>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-thq-btn-elm1 {
            text-decoration: none;
          }
          .navigation-thq-navigation-mobile-item-elm1 {
            -delay: 1;
          }
          .navigation-thq-navigation-mobile-item-elm2 {
            -delay: 2;
          }
          .navigation-thq-navigation-mobile-footer-elm {
            -delay: 5;
          }
          .navigation-thq-btn-elm2 {
            text-decoration: none;
          }
          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
          .navigation-container4 {
            display: none;
          }
          .navigation-container5 {
            display: contents;
          }
          .navigation-text7 {
            display: inline-block;
          }
          .navigation-text8 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Navigation.defaultProps = {
  sectionContent: undefined,
  text: undefined,
}

Navigation.propTypes = {
  sectionContent: PropTypes.element,
  text: PropTypes.element,
}

export default Navigation
