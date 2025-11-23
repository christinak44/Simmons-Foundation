/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Simmons Foundation`,
    siteUrl: `https://www.yourdomain.tld`,
    description: `Supporting our community through education and outreach`,
  },
  plugins: [
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: `blog`,
        path: `${__dirname}/blogs`,
      }
    },
    "gatsby-plugin-mdx",
  ],
}
