import * as React from 'react'
import Layout from '../components/layout'
import { StaticImage } from 'gatsby-plugin-image'

const IndexPage = () => {
  return (
      <Layout pageTitle="Welcome to Simmons Foundation 101!">
      <p>This site is currently a work in progress.</p>
      <StaticImage
        alt="Young male with headphones"
        src="../images/yingchou-han-IJrIeCs3D4g-unsplash.jpg"
      />
      </Layout>
  )
}

export const Head = () => <title>Home Page</title>

export default IndexPage