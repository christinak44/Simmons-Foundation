import * as React from 'react'
import Layout from '../components/layout'
import { StaticImage } from 'gatsby-plugin-image'
import BackgroundImage from 'gatsby-background-image'
import { graphql } from 'gatsby'
import Seo from '../components/seo'
import "../css/background-image.css"

const IndexPage = (props) => {
  return (
      <Layout pageTitle="Welcome to Simmons Foundation 101!">
      <BackgroundImage
      className="main"
      fluid={props.data.indexImage.childImageSharp.fluid}
      >
      <div className="black-overlay">
      <div className="content-box">
      <p>This site is currently a work in progress.</p>
      </div>
      </div>
      </BackgroundImage>
      </Layout>
  )
}

export const Head = () => <Seo title= 'Home Page'/>

export default IndexPage

export const query = graphql `
  query {
    indexImage: file(relativePath: { eq: "yingchou-han-IJrIeCs3D4g-unsplash.jpg" }) {
      childImageSharp {
        fluid(maxWidth: 1600) {
          ...GatsbyImageSharpFluid
        }
      }
    }
  }
`