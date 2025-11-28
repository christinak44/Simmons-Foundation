import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'
import * as styles from './donate.module.css'

const DonatePage = () => {
  const widgetRef = React.useRef(null)

  // Load Donorbox OmniGive form
  React.useEffect(() => {
    const widgetContainer = widgetRef.current
    if (!widgetContainer) return

    let checkInterval = null
    let timeoutId = null

    const createWidget = () => {
      if (widgetContainer && !widgetContainer.querySelector('dbox-widget')) {
        // Create the OmniGive widget using the provided embed code
        // Note: OmniGive doesn't support custom CSS, so we only style the container
        widgetContainer.innerHTML = '<dbox-widget campaign="simmons-foundation-101-general-funding-1" type="donation_form" enable-auto-scroll="true"></dbox-widget>'
      }
    }
    
    // Check if custom element is already defined (script already loaded)
    if (typeof customElements !== 'undefined' && customElements.get('dbox-widget')) {
      createWidget()
      return
    }

    // Check if script is already in the DOM
    const existingScript = document.querySelector('script[src="https://donorbox.org/widgets.js"]')
    
    if (!existingScript) {
      // Load the OmniGive script
      const script = document.createElement('script')
      script.type = 'module'
      script.src = 'https://donorbox.org/widgets.js'
      script.async = true
      document.head.appendChild(script)
    }

    // Wait for the script to load and register the custom element
    checkInterval = setInterval(() => {
      if (typeof customElements !== 'undefined' && customElements.get('dbox-widget')) {
        clearInterval(checkInterval)
        createWidget()
      }
    }, 100)

    // Timeout after 10 seconds
    timeoutId = setTimeout(() => {
      if (checkInterval) clearInterval(checkInterval)
      if (widgetContainer && !widgetContainer.querySelector('dbox-widget')) {
        widgetContainer.innerHTML = '<p style="padding: 2rem; text-align: center; color: var(--gray-600);">Unable to load donation form. Please refresh the page.</p>'
      }
    }, 10000)

    // Cleanup
    return () => {
      if (checkInterval) clearInterval(checkInterval)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <Layout pageTitle="Support Our Mission">
      <div className={styles.donateContainer}>
        <div className={styles.donateContent}>
          <div className={styles.donateInfo}>
            <h2>Make a Difference Today</h2>
            <p>
              Your support directly funds programs that change lives. From matching 
              mentors with mentees to providing essential resources, every dollar 
              helps us expand our reach and deepen our impact in the community.
            </p>
            <div className={styles.benefits}>
              <h3>Your donation funds:</h3>
              <ul>
                <li>Mentor training and ongoing support for our volunteer network</li>
                <li>Academic resources, tutoring materials, and scholarship assistance</li>
                <li>Workshop supplies and program materials for skills development</li>
                <li>Community events, field trips, and leadership retreats</li>
                <li>Operational costs that keep our programs accessible and effective</li>
              </ul>
            </div>
          </div>

          <div className={styles.donateForm}>
            <h2>Donate Now</h2>
            <div style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', overflowY: 'visible', boxSizing: 'border-box' }}>
              <div 
                className={styles.donorboxWidget} 
                ref={widgetRef}
              >
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--gray-600)' }}>
                  <p>Loading donation form...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Donate - Support Our Mission" />

export default DonatePage
