import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'

const MissionPage = () => {
    return (
    <Layout pageTitle="Our Mission">
      <p>its a mission</p>
    </Layout>
  )
}

export const Head = () => <Seo title= 'Our Mission'/>

export default MissionPage