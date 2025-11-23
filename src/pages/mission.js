import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'

const MissionPage = () => {
  return (
    <Layout pageTitle="Our Mission">
      <div>
        <h2>Our Mission</h2>
        <p>
          The Simmons Foundation is committed to uplifting and empowering male youths of color 
          in our community. We provide mentorship, educational support, and life skills 
          development to help young men navigate challenges and achieve their goals.
        </p>
        
        <h3>Core Values</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>Empowerment:</strong> We believe in equipping young men with the tools and 
          confidence they need to succeed.</li>
          <li><strong>Mentorship:</strong> We connect youth with positive role models who provide 
          guidance, support, and encouragement.</li>
          <li><strong>Education:</strong> We support academic achievement and lifelong learning 
          as pathways to success.</li>
          <li><strong>Community:</strong> We foster a sense of belonging and connection within 
          our community.</li>
          <li><strong>Respect:</strong> We treat every individual with dignity and respect, 
          recognizing their unique potential.</li>
        </ul>
        
        <h3>Our Programs</h3>
        <p>
          Through various initiatives, we focus on:
        </p>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Mentorship programs connecting youth with experienced community members</li>
          <li>Educational support and tutoring services</li>
          <li>Life skills workshops and development programs</li>
          <li>Community service and leadership opportunities</li>
          <li>Safe spaces for dialogue, growth, and connection</li>
        </ul>
        
        <h3>Making a Difference</h3>
        <p>
          Every young man deserves the opportunity to thrive. The Simmons Foundation works 
          tirelessly to create those opportunities, providing support, resources, and 
          encouragement to help male youths of color reach their full potential and become 
          positive contributors to their communities.
        </p>
        
        <p style={{ marginTop: '2rem' }}>
          <strong>Want to get involved?</strong> Whether you're interested in mentoring, 
          volunteering, or supporting our programs, we'd love to hear from you. 
          <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none' }}> Contact us</a> to learn more.
        </p>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title= 'Our Mission'/>

export default MissionPage