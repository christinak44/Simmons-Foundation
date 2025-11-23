import * as React from 'react'
import { graphql, Link } from 'gatsby'
import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import Layout from '../../components/layout'
import Seo from '../../components/seo'
import * as styles from './blog-post.module.css'

const BlogPost = ({ data, children }) => {
  // Redirect to blog page if post is unpublished
  if (data.mdx.frontmatter.published === false) {
    if (typeof window !== 'undefined') {
      window.location.href = '/blog'
    }
    return null
  }

  const image = getImage(data.mdx.frontmatter.hero_image)

  return (
    <Layout pageTitle={data.mdx.frontmatter.title}>
      <article className={styles.blogPost}>
        <div className={styles.blogMeta}>
          <time className={styles.blogDate}>{data.mdx.frontmatter.date}</time>
          <Link to="/blog" className={styles.backLink}>← Back to All Posts</Link>
        </div>
        {image && (
          <div className={styles.heroImageContainer}>
            <GatsbyImage
              image={image}
              alt={data.mdx.frontmatter.hero_image_alt || data.mdx.frontmatter.title}
              className={styles.heroImage}
            />
          </div>
        )}
        <div className={styles.blogContent}>
          {children}
        </div>
      </article>
    </Layout>
  )
}

export const query = graphql`
  query($id: String) {
    mdx(id: {eq: $id}) {
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        published
        hero_image_alt
        hero_image {
          childImageSharp {
            gatsbyImageData
          }
        }
      }
    }
  }
`

export const Head = ({ data }) => <Seo title={data.mdx.frontmatter.title} />

export default BlogPost