import * as React from 'react'
import { useEffect } from 'react'

const AdminPage = () => {
  useEffect(() => {
    // Load Netlify CMS directly in this component for local preview
    if (typeof window !== 'undefined') {
      // Check if scripts are already loaded
      if (document.getElementById('netlify-identity-widget')) {
        return
      }

      // Load Identity widget
      const identityScript = document.createElement('script')
      identityScript.id = 'netlify-identity-widget'
      identityScript.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js'
      identityScript.async = true
      document.body.appendChild(identityScript)

      identityScript.onload = () => {
        // Initialize Identity
        if (window.netlifyIdentity) {
          window.netlifyIdentity.on('init', user => {
            if (!user) {
              window.netlifyIdentity.on('login', () => {
                document.location.href = '/admin/'
              })
            }
          })
        }

        // Load CMS
        if (!document.getElementById('netlify-cms')) {
          const cmsScript = document.createElement('script')
          cmsScript.id = 'netlify-cms'
          cmsScript.src = 'https://unpkg.com/netlify-cms@^2.0.0/dist/netlify-cms.js'
          cmsScript.async = true
          document.body.appendChild(cmsScript)
        }
      }
    }
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <div id="nc-root"></div>
    </div>
  )
}

export default AdminPage

