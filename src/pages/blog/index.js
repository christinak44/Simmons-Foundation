import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../../components/layout'
import Seo from '../../components/seo'
import * as styles from './blog.module.css'

const BlogPage = ({ data }) => {
  // Filter out unpublished posts
  const publishedPosts = data.allMdx.nodes.filter(
    node => node.frontmatter.published !== false
  )

  return (
    <Layout pageTitle="We Out Here - Event Posts">
      <div className={styles.blogContainer}>
        {publishedPosts.length === 0 ? (
          <div className={styles.comingSoonContainer}>
            <div className={styles.comingSoonContent}>
              <h2 className={styles.comingSoonTitle}>Updates Coming Soon</h2>
              <p className={styles.comingSoonText}>
                We're working on bringing you the latest news and events from our community.
                Check back soon for updates!
              </p>
            </div>
            <div className={styles.carouselContainer}>
              <div className={styles.carousel}>
                <div className={styles.carouselTrack}>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop&q=80" 
                      alt="Community members working together"
                      className={styles.carouselImage}
                    />
                  </div>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop&q=80" 
                      alt="People of color in community gathering"
                      className={styles.carouselImage}
                    />
                  </div>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=600&fit=crop&q=80" 
                      alt="Community engagement and support"
                      className={styles.carouselImage}
                    />
                  </div>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop&q=80" 
                      alt="Diverse community members collaborating"
                      className={styles.carouselImage}
                    />
                  </div>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop&q=80" 
                      alt="Community celebration and unity"
                      className={styles.carouselImage}
                    />
                  </div>
                  {/* Duplicate slides for seamless loop */}
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop&q=80" 
                      alt="Community members working together"
                      className={styles.carouselImage}
                    />
                  </div>
                  <div className={styles.carouselSlide}>
                    <img 
                      src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop&q=80" 
                      alt="People of color in community gathering"
                      className={styles.carouselImage}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.blogGrid}>
            {publishedPosts.map(node => (
              <article key={node.id} className={styles.blogCard}>
                <h2 className={styles.blogTitle}>
                  <Link to={`/blog/${node.frontmatter.slug}`} className={styles.blogLink}>
                    {node.frontmatter.title}
                  </Link>
                </h2>
                <p className={styles.blogDate}>Posted: {node.frontmatter.date}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    allMdx(sort: { frontmatter: { date: DESC }}) {
      nodes {
        frontmatter {
          date(formatString: "MMMM D, YYYY")
          title
          slug
          published
        }
        id
      }
    }
  }
`

export const Head = () => <Seo title="Event Posts" />

export default BlogPage