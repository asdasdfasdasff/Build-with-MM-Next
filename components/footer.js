import React from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Footer = (props) => {
  return (
    <>
      <div className="footer-container1">
        <div className="footer-container2">
          <div className="footer-container3">
            <React.Fragment>
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    '\n@media (prefers-reduced-motion: reduce) {\n.footer-social-icon, .footer-nav-link, .footer-top-btn svg {\n  transition: none;\n  transform: none !important;\n}\n}\n',
                }}
              />
            </React.Fragment>
          </div>
        </div>
        <div className="footer-container4">
          <div className="footer-container5">
            <React.Fragment>
              <Script defer={true} data-name="footer-logic">{`
(function(){
  const backToTopBtn = document.getElementById("footerBackToTop")

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  // Intersection Observer for subtle entrance animation
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    { threshold: 0.1 }
  )

  const footerSection = document.querySelector(".footer-root")
  if (footerSection) {
    footerSection.style.opacity = "0"
    footerSection.style.transform = "translateY(20px)"
    footerSection.style.transition = "opacity 0.8s ease, transform 0.8s ease"
    footerObserver.observe(footerSection)
  }
})()
`}</Script>
            </React.Fragment>
          </div>
        </div>
        <footer className="footer-footer-root">
          <div className="footer-container">
            <div className="footer-content">
              <span className="footer-brand">M&amp;M SOLUTIONS</span>
              <nav aria-label="Legal navigation" className="footer-nav">
                <Link href="/privacy-policy">
                  <a>
                    <div className="footer-thq-footer-link-elm1 footer-link">
                      <span>Privacy Policy</span>
                    </div>
                  </a>
                </Link>
                <a href="#">
                  <div className="footer-link">
                    <span>Terms of Service</span>
                  </div>
                </a>
              </nav>
            </div>
          </div>
        </footer>
      </div>
      <style jsx>
        {`
          .footer-container1 {
            display: contents;
          }
          .footer-container2 {
            display: none;
          }
          .footer-container3 {
            display: contents;
          }
          .footer-container4 {
            display: none;
          }
          .footer-container5 {
            display: contents;
          }
          .footer-thq-footer-link-elm1 {
            text-decoration: none;
          }
        `}
      </style>
    </>
  )
}

export default Footer
