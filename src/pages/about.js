import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'

const AboutPage = () => {
  return (
    <Layout pageTitle="About Us">
      <div>
        <h2>About The Simmons Foundation</h2>
        <p>
          The Simmons Foundation is dedicated to uplifting and supporting male youths of color 
          within our community. We believe in creating opportunities, providing mentorship, and 
          fostering an environment where young men can thrive and reach their full potential.
        </p>
        
        <h3>Our Vision</h3>
        <p>
          We envision a community where every young man of color has access to the resources, 
          support, and guidance needed to succeed. Through our programs and initiatives, we work 
          to break down barriers and create pathways to success.
        </p>
        
        <h3>What We Do</h3>
        <p>
          Our foundation focuses on providing mentorship, educational support, life skills 
          development, and community engagement opportunities. We create safe spaces where young 
          men can learn, grow, and connect with positive role models who understand their 
          experiences and challenges.
        </p>
        
        <h3>Our Commitment</h3>
        <p>
          We are committed to making a lasting impact in our community by investing in the next 
          generation. Every program, every initiative, and every interaction is designed to 
          empower young men of color to become confident, capable, and successful individuals 
          who contribute positively to their communities.
        </p>
        
        <p style={{ marginTop: '2rem', fontStyle: 'italic', color: 'var(--gray-600)' }}>
          For more information about our programs or to get involved, please 
          <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none' }}> contact us</a>.
        </p>
      </div>
    </Layout>
  )
}


export const Head = () => <Seo title= 'About Us'/>

export default AboutPage