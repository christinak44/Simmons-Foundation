// Step 1: Import React
import * as React from 'react'
import Layout from '../components/layout'
// Step 2: Define your component
const MissionPage = () => {
    return (
    <Layout pageTitle="Our Mission">
      <p>its a mission</p>
    </Layout>
  )
}

// Step 3: Export your component
export const Head = () => (
    <>
      <title>Our Mission</title>
      <meta name="description" content="Your description" />
    </>
  )

export default MissionPage