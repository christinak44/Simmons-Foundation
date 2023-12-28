// Step 1: Import React
import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'
// Step 2: Define your component
const AboutPage = () => {
    return (
        <Layout pageTitle="About Us">
          <h3>What The Simmons Foundation Is All About!</h3>
          <p>Hi there! We're connecting with the community in a big way!.</p>
        </Layout>
      )
}


export const Head = () => <Seo title= 'About Us'/>

export default AboutPage