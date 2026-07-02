import * as React from 'react'
import { Link, graphql } from 'gatsby'
import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import Layout from '../../components/layout'
import Seo from '../../components/seo'
import * as styles from './blog.module.css'

const BlogPage = ({ data }) => {
  const publishedPosts = data.allMdx.nodes.filter(
    node => node.frontmatter.published !== false
  )

  const [featured, ...rest] = publishedPosts

  return (
    <Layout>
      <section className={styles.blogHero}>
        <h1 className={styles.blogHeroTitle}>We Out Here</h1>
        <p className={styles.blogHeroTagline}>Stories, events, and moments from our community</p>
      </section>

      <div className={styles.blogContainer}>
        {publishedPosts.length === 0 ? (
          <div className={styles.comingSoonContent}>
            <h2 className={styles.comingSoonTitle}>Updates Coming Soon</h2>
            <p className={styles.comingSoonText}>
              We're working on bringing you the latest news and events from our community.
              Check back soon for updates!
            </p>
          </div>
        ) : (
          <>
            {featured && (() => {
              const featuredImage = getImage(featured.frontmatter.hero_image)
              return (
                <article className={styles.featuredCard}>
                  {featuredImage && (
                    <Link to={`/blog/${featured.frontmatter.slug}`} className={styles.featuredImageLink}>
                      <GatsbyImage
                        image={featuredImage}
                        alt={featured.frontmatter.hero_image_alt || featured.frontmatter.title}
                        className={styles.featuredImage}
                      />
                    </Link>
                  )}
                  <div className={styles.featuredBody}>
                    <span className={styles.featuredLabel}>Latest Post</span>
                    <p className={styles.featuredDate}>{featured.frontmatter.date}</p>
                    <h2 className={styles.featuredTitle}>
                      <Link to={`/blog/${featured.frontmatter.slug}`} className={styles.featuredTitleLink}>
                        {featured.frontmatter.title}
                      </Link>
                    </h2>
                    <Link to={`/blog/${featured.frontmatter.slug}`} className={styles.featuredCta}>
                      View Post →
                    </Link>
                  </div>
                </article>
              )
            })()}

            {rest.length > 0 && (
              <div className={styles.blogGrid}>
                {rest.map(node => {
                  const image = getImage(node.frontmatter.hero_image)
                  return (
                    <article key={node.id} className={styles.blogCard}>
                      {image && (
                        <Link to={`/blog/${node.frontmatter.slug}`} className={styles.cardImageLink}>
                          <GatsbyImage
                            image={image}
                            alt={node.frontmatter.hero_image_alt || node.frontmatter.title}
                            className={styles.cardImage}
                          />
                        </Link>
                      )}
                      <div className={styles.cardBody}>
                        <p className={styles.blogDate}>{node.frontmatter.date}</p>
                        <h2 className={styles.blogTitle}>
                          <Link to={`/blog/${node.frontmatter.slug}`} className={styles.blogLink}>
                            {node.frontmatter.title}
                          </Link>
                        </h2>
                        <Link to={`/blog/${node.frontmatter.slug}`} className={styles.readMore}>
                          View Post →
                        </Link>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </>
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
          hero_image_alt
          hero_image {
            childImageSharp {
              gatsbyImageData(width: 900, height: 600, layout: CONSTRAINED)
            }
          }
        }
        id
      }
    }
  }
`

export const Head = () => <Seo title="We Out Here" />

export default BlogPage
