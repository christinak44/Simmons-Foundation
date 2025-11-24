import * as React from 'react'
import { graphql, useStaticQuery } from 'gatsby'

const Seo = ({ title }) => {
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
    <>
      <title>{title} | {data.site.siteMetadata.title}</title>
      <link rel="icon" type="image/png" href="/Simmons Foundation.png" />
      <link rel="apple-touch-icon" href="/Simmons Foundation.png" />
    </>
  )
}

export default Seo