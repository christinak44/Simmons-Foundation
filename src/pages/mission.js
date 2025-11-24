import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'

const MissionPage = () => {
  return (
    <Layout pageTitle="Our Mission">
      <div>
        <h2>Our Mission</h2>
        <p>
          We exist to ensure that every young man in our community has access to the 
          guidance, tools, and support network needed to build a successful future. 
          Through intentional programming and genuine relationships, we help youth 
          overcome obstacles and create meaningful change in their lives.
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
          Our comprehensive approach includes:
        </p>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>One-on-One Mentoring:</strong> Personalized guidance from committed adults who invest in long-term relationships</li>
          <li><strong>Academic Excellence:</strong> Tutoring, study groups, and college preparation support</li>
          <li><strong>Practical Life Skills:</strong> Financial literacy, career readiness, and personal development workshops</li>
          <li><strong>Leadership Development:</strong> Opportunities to serve, lead, and give back to the community</li>
          <li><strong>Supportive Community:</strong> Regular gatherings where youth can share experiences and build lasting friendships</li>
        </ul>
        
        <h3>Making a Difference</h3>
        <p>
          The impact we make is measured not just in programs completed, but in lives 
          transformed. We've seen young men discover their purpose, develop their talents, 
          and step into leadership roles they never imagined possible. Our work creates 
          a ripple effect—when one young person succeeds, they inspire others and 
          strengthen our entire community.
        </p>
        
        <p style={{ marginTop: '2rem' }}>
          <strong>Ready to be part of the change?</strong> We're always looking for 
          dedicated mentors, volunteers, and partners who share our commitment to 
          youth development. <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none' }}> Reach out</a> to explore how you can contribute.
        </p>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title= 'Our Mission'/>

export default MissionPage