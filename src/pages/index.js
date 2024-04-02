import * as React from 'react'
import Layout from '../components/layout'
import { StaticImage } from 'gatsby-plugin-image'
import Seo from '../components/seo'

const IndexPage = () => {
  return (
    // <div style={{
    //   backgroundImage: `url("https://images.unsplash.com/photo-1492462543947-040389c4a66c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHlvdW5nJTIwYmxhY2slMjBtYWxlcyUyMGluJTIwc2Nob29sfGVufDB8fDB8fHww")`,
    //   backgroundRepeat: "no-repeat",
    //   backgroundPosition: "center",
    //   backgroundSize: "cover",
    //   width: "100%",
    //   height: "100vh"
    // }}>
      <Layout>
     
      {/* <p>This site is currently a work in progress.</p> */}
      <StaticImage
        alt="Young male with headphones"
        src="../images/yingchou-han-IJrIeCs3D4g-unsplash.jpg"
        // layout='fullWidth'
      />
      
      </Layout>
      // </div>
         
      
  )
}

export const Head = () => <Seo title= 'Home Page'/>

export default IndexPage