import * as React from 'react'
import { Link, useStaticQuery, graphql } from 'gatsby'
import * as styles from './layout.module.css'
import { StaticImage } from 'gatsby-plugin-image'

const Layout = ({ pageTitle, children }) => {
  const data = useStaticQuery(graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
  }
`)

  // Load Netlify Identity widget for admin authentication
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.netlifyIdentity) {
      window.netlifyIdentity.on('init', user => {
        if (!user) {
          window.netlifyIdentity.on('login', () => {
            document.location.href = '/admin/'
          })
        }
      })
    }
  }, [])

  return (
    <div className={styles.container}>
      <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
      <div className={styles.navBar}>
        <div className={styles.navContainer}>
          <div className={styles.navRow}>
            <div className={styles.siteBranding}>
              <Link to="/">
                <StaticImage 
                  width={330} 
                  src="../images/Simmons Foundation_transparent.png" 
                  alt="Simmons Foundation Logo"
                  style={{ maxHeight: '117px', width: 'auto' }}
                />
              </Link>
            </div>
            <nav className={styles.navLinks}>
              <ul className={styles.navLinkItem}>
                <li>
                  <Link 
                    to="/" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/about" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/mission" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    Our Mission
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/blog" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    We Out Here
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/donate" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    Donate
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/contact" 
                    className={styles.navLinkText}
                    activeStyle={{ color: 'var(--bright-teal)', backgroundColor: 'rgba(74, 155, 168, 0.2)', fontWeight: 600 }}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
              <div className={styles.socialLinks}>
                <a 
                  href="https://www.instagram.com/simmonsfoundation101" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Follow us on Instagram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="currentColor"/>
                  </svg>
                </a>
                <a 
                  href="https://www.facebook.com/people/Simmons-Foundation/61558458027234/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Follow us on Facebook"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
                  </svg>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <main>
        {pageTitle ? (
          <div className={styles.mainContainer}>
            <h1 className={styles.heading}>{pageTitle}</h1>
            {children}
          </div>
        ) : (
          <>
            {children}
          </>
        )}
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p className={styles.footerText}>
            © {new Date().getFullYear()} Simmons Foundation. All rights reserved.
          </p>
          <div className={styles.footerSocial}>
            <a 
              href="https://www.instagram.com/simmonsfoundation101" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.footerSocialLink}
              aria-label="Follow us on Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="currentColor"/>
              </svg>
            </a>
            <a 
              href="https://www.facebook.com/people/Simmons-Foundation/61558458027234/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.footerSocialLink}
              aria-label="Follow us on Facebook"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout