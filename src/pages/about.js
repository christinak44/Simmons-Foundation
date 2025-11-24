import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'

const AboutPage = () => {
  return (
    <Layout pageTitle="About Us">
      <div>
        <h2>About The Simmons Foundation</h2>
        <p>
          Founded with a vision to transform lives, The Simmons Foundation serves as a 
          bridge between young men and the resources they need to succeed. We understand 
          that every young person has unique strengths, and we're here to help them discover 
          and develop those strengths into lasting success.
        </p>
        
        <h3>Our Vision</h3>
        <p>
          We envision a community where every young man has access to the resources, 
          support, and guidance needed to succeed. Through our programs and initiatives, we work 
          to break down barriers and create pathways to success.
        </p>
        
        <h3>What We Do</h3>
        <p>
          Through one-on-one mentorship relationships, academic assistance programs, and 
          hands-on workshops, we address the real challenges facing today's youth. Our 
          approach is personal, practical, and focused on building both skills and 
          self-confidence. We believe in meeting young men where they are and walking 
          alongside them as they grow.
        </p>
        
        <h3>Our Commitment</h3>
        <p>
          We're not just running programs—we're building a movement. Our commitment extends 
          beyond individual sessions to creating a sustainable network of support that 
          continues to grow. We measure success by the confidence we build, the goals we help 
          achieve, and the positive change we see in our community.
        </p>
        
        <p style={{ marginTop: '2rem', fontStyle: 'italic', color: 'var(--gray-600)' }}>
          Curious about how we work or interested in partnering with us? 
          <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none' }}> Let's start a conversation</a>.
        </p>
      </div>
    </Layout>
  )
}


export const Head = () => <Seo title= 'About Us'/>

export default AboutPage