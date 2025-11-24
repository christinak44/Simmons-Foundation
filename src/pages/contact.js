import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'
import * as styles from './contact.module.css'

const ContactPage = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'feedback'
  })
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Submit to Netlify Forms
    try {
      const form = e.target
      const formDataToSubmit = new FormData(form)
      
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataToSubmit).toString()
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          type: 'feedback'
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  return (
    <Layout pageTitle="Contact Us">
      <div className={styles.contactContainer}>
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <h2>Get in Touch</h2>
            <p>
              We'd love to hear from you! Whether you have feedback, questions, 
              or want to get involved, we're here to help.
            </p>
            
            <div className={styles.infoSection}>
              <h3>Ways to Reach Us</h3>
              <div className={styles.infoItem}>
                <strong>Email:</strong>
                <p>info@simmonsfoundation101.org</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--gray-600)' }}>or thesimmonsfoundation101@gmail.com</p>
              </div>
              <div className={styles.infoItem}>
                <strong>Feedback:</strong>
                <p>Use the form to share your thoughts, suggestions, or concerns.</p>
              </div>
              <div className={styles.infoItem}>
                <strong>Volunteer:</strong>
                <p>Interested in volunteering? Let us know in your message!</p>
              </div>
            </div>
          </div>

          <div className={styles.contactForm}>
            <h2>Send Us a Message</h2>
            {/* Hidden form for Netlify to detect during build */}
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
              <input type="hidden" name="form-name" value="contact" />
              <input type="text" name="type" />
              <input type="text" name="name" />
              <input type="email" name="email" />
              <input type="text" name="subject" />
              <textarea name="message"></textarea>
            </form>
            <form onSubmit={handleSubmit} className={styles.form} name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="contact" />
              <p style={{ display: 'none' }}>
                <label>
                  Don't fill this out if you're human: <input name="bot-field" />
                </label>
              </p>

              <div className={styles.formGroup}>
                <label htmlFor="type" className={styles.label}>
                  Message Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={styles.select}
                  required
                >
                  <option value="feedback">General Feedback</option>
                  <option value="question">Question</option>
                  <option value="volunteer">Volunteer Interest</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.label}>
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={styles.input}
                  required
                  placeholder="What's this about?"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                  required
                  rows="6"
                  placeholder="Tell us what's on your mind..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className={styles.successMessage}>
                  ✓ Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className={styles.errorMessage}>
                  ✗ Something went wrong. Please try again or email us directly.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitButton}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Contact Us - Get in Touch" />

export default ContactPage

