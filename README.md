# Simmons Foundation Website

A modern, refactored Gatsby website for the Simmons Foundation, featuring blog management, donation capabilities, and contact forms.

## ✨ Features

- **Modern Design**: Clean, responsive design with a blue, white, and gray color scheme
- **Blog System**: MDX-based blog with chronological sorting (newest first)
- **Admin Panel**: Netlify CMS integration for easy content management
- **Donations Page**: Ready-to-integrate donation form with payment processor support
- **Contact/Feedback Form**: Netlify Forms integration for user feedback
- **Responsive**: Mobile-friendly design that works on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies**

   ```shell
   npm install
   ```

2. **Start development server**

   ```shell
   npm run develop
   ```

3. **Open your browser**

   Your site is now running at http://localhost:8000!

### Build for Production

```shell
npm run build
npm run serve
```

## 📁 Project Structure

```
├── blogs/                    # Blog posts (MDX files)
│   ├── event-one/
│   ├── event-two/
│   └── event-three/
├── src/
│   ├── components/           # Reusable components
│   │   ├── layout.js        # Main layout component
│   │   └── layout.module.css
│   ├── pages/               # Page components
│   │   ├── index.js         # Home page
│   │   ├── about.js         # About page
│   │   ├── mission.js       # Mission page
│   │   ├── blog/            # Blog pages
│   │   ├── donate.js        # Donations page
│   │   ├── contact.js       # Contact/Feedback page
│   │   └── admin/           # Netlify CMS admin
│   └── images/              # Static images
├── static/
│   └── admin/
│       └── config.yml       # Netlify CMS configuration
└── gatsby-config.js         # Gatsby configuration
```

## 🎨 Design System

The site uses a modern color palette:

- **Primary Blue**: `#1e3a8a`
- **Secondary Blue**: `#3b82f6`
- **Light Blue**: `#dbeafe`
- **Dark Blue**: `#1e40af`
- **Grays**: Various shades from `#f9fafb` to `#111827`
- **White**: `#ffffff`

All colors are defined as CSS variables in `src/components/layout.module.css`.

## 📝 Blog Management

### Using Netlify CMS (Recommended for Non-Developers)

1. Deploy your site to Netlify
2. Enable Identity and Git Gateway in Netlify settings
3. Access the admin panel at `/admin`
4. See `NETLIFY_CMS_SETUP.md` for detailed instructions

### Manual Editing (Developer-Only)

Blog posts are stored in the `blogs/` directory. Each post should be in its own folder with an `index.mdx` file:

```mdx
---
title: Your Post Title
date: "2024-01-15"
slug: "your-post-slug"
hero_image: "./image.jpg"
hero_image_alt: "Image description"
---

Your content here in **Markdown** format.
```

## 💰 Donations

The donations page (`/donate`) includes a form ready for payment processor integration. To enable actual payments:

1. Choose a payment processor (Stripe, PayPal, Donorbox, etc.)
2. Update the `handleSubmit` function in `src/pages/donate.js`
3. Add your API keys securely (use environment variables)

## 📧 Contact Form

The contact page (`/contact`) uses Netlify Forms. To enable:

1. Deploy to Netlify
2. The form will automatically work with Netlify Forms
3. View submissions in the Netlify dashboard under Forms

## 🔧 Configuration

### Site Metadata

Edit `gatsby-config.js` to update:
- Site title
- Site URL
- Site description

### Navigation

Edit `src/components/layout.js` to modify navigation links.

## 📦 Dependencies

All dependencies have been updated to their latest supported versions:

- Gatsby 5.14.3
- React 18.3.1
- MDX 3.0.1
- Netlify CMS 2.15.80

## 🚀 Deployment

### Netlify (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `public`
4. Enable Identity and Git Gateway for CMS access

### Other Platforms

The site can be deployed to any static hosting service:
- Vercel
- AWS Amplify
- GitHub Pages
- Cloudflare Pages

## 📚 Additional Resources

- [Gatsby Documentation](https://www.gatsbyjs.com/docs/)
- [Netlify CMS Documentation](https://www.netlifycms.org/docs/)
- [MDX Documentation](https://mdxjs.com/)

## 🤝 Contributing

This is a private project for the Simmons Foundation. For questions or issues, please contact the project maintainer.

## 📄 License

Private - All rights reserved
