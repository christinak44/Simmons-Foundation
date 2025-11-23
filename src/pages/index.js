import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import { StaticImage } from 'gatsby-plugin-image'
import Seo from '../components/seo'
import * as styles from './index.module.css'

const IndexPage = () => {
  return (
    <Layout>
      <div className={styles.hero}>
        <div className={styles.heroImage}>
          <StaticImage
            alt="Community support and engagement"
            src="../images/yingchou-han-IJrIeCs3D4g-unsplash.jpg"
            layout="fullWidth"
            style={{ height: '100%' }}
            imgStyle={{ objectFit: 'cover', objectPosition: 'center left' }}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to The Simmons Foundation</h1>
          <p className={styles.heroSubtitle}>
            Uplifting and supporting male youths of color in our community through mentorship, 
            education, and positive change.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/about" className={styles.buttonPrimary}>
              Learn More
            </Link>
            <Link to="/donate" className={styles.buttonSecondary}>
              Support Us
            </Link>
          </div>
        </div>
        <div className={styles.heroSpacer}></div>
      </div>

      <div className={styles.features}>
        <div className={styles.featureCard}>
          <h2>Our Mission</h2>
          <p>
            Empowering our youths through mentorship, educational support, and 
            life skills development to help them reach their full potential.
          </p>
          <Link to="/mission" className={styles.link}>
            Read More →
          </Link>
        </div>
        <div className={styles.featureCard}>
          <h2>Get Involved</h2>
          <p>
            Join us in uplifting the next generation. Whether through mentorship, volunteering, 
            or support, your involvement makes a difference.
          </p>
          <Link to="/contact" className={styles.link}>
            Contact Us →
          </Link>
        </div>
        <div className={styles.featureCard}>
          <h2>Community Updates</h2>
          <p>
            Stay connected with our latest programs, events, and initiatives supporting 
            male youths within our community.
          </p>
          <Link to="/blog" className={styles.link}>
            View Posts →
          </Link>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Home - Simmons Foundation" />

export default IndexPage
