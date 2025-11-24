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
            Building stronger futures for young men through meaningful connections, 
            real-world skills, and unwavering support.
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
            Creating pathways to success for young men by connecting them with 
            mentors, resources, and opportunities that build confidence and character.
          </p>
          <Link to="/mission" className={styles.link}>
            Read More →
          </Link>
        </div>
        <div className={styles.featureCard}>
          <h2>Get Involved</h2>
          <p>
            Your time, talent, or financial support can transform a young person's future. 
            Discover how you can make a meaningful contribution to our community.
          </p>
          <Link to="/contact" className={styles.link}>
            Contact Us →
          </Link>
        </div>
        <div className={styles.featureCard}>
          <h2>Community Updates</h2>
          <p>
            Follow along as we share stories of growth, celebrate achievements, and 
            highlight the impact we're making together in our community.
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
