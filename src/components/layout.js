import * as React from 'react'
import { Link, useStaticQuery, graphql } from 'gatsby'
import {
  container,
  flexWrap,
  heading,
  navContainer,
  navBar,
  navLinks,
  navLinkItem,
  navLinkText,
  navRow,
  siteBranding,
  siteTitle
} from './layout.module.css'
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

  return (
    <div className={container}>
    <header className={siteTitle}>{data.site.siteMetadata.title}</header>
     <div className={navBar}>
        <div className={navContainer}>
          <div className={navRow}>
            <div className={flexWrap}>
            <div className={siteBranding}>
              <a display= "block !important" href= "/">
                <StaticImage width= {300} src="../images/Simmons Foundation_transparent.png" />
              </a>
            </div>
            <nav className={navLinks}>
        <ul className={navLinkItem}>
          <li className={navLinks}>
            <Link to="/" className={navLinkText}>
              Home
            </Link>
          </li>
          <li className={navLinks}>
            <Link to="/about" className={navLinkText}>
              About Us
            </Link>
          </li>
          <li className={navLinks}>
            <Link to="/mission" className={navLinkText}>
              Our Mission
            </Link>
          </li>
          <li className={navLinks}>
            <Link to="/blog" className={navLinkText}>
              We Out Here
            </Link>
          </li>
        </ul>
      </nav>
      </div>
          </div>
        </div>
      
     
      </div>
        <main>
        <h1 className={heading}>{pageTitle}</h1>
        {children}
      </main>
    </div>
  )
}

export default Layout