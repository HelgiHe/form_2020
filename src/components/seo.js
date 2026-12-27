/**
 * SEO component that queries for data with
 *  Gatsby's useStaticQuery React hook
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from "react"
import PropTypes from "prop-types"
import { Helmet } from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"
import { useLocation } from "@gatsbyjs/reach-router"

function SEO({ description, lang, meta, title, image, noindex }) {
  const { pathname } = useLocation()
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            siteUrl
          }
        }
      }
    `
  )

  const { siteUrl, title: siteTitle } = site.siteMetadata
  const metaDescription = description || site.siteMetadata.description
  const fullTitle = `${title} | ${siteTitle}`
  const canonical = `${siteUrl}${pathname.endsWith(`/`) ? pathname : `${pathname}/`}`
  const imageUrl = `${siteUrl}${image || `/og-image.png`}`

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={title}
      titleTemplate={`%s | ${siteTitle}`}
      link={[{ rel: `canonical`, href: canonical }]}
      meta={[
        { name: `description`, content: metaDescription },
        { property: `og:title`, content: fullTitle },
        { property: `og:description`, content: metaDescription },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: canonical },
        { property: `og:site_name`, content: siteTitle },
        { property: `og:locale`, content: `is_IS` },
        { property: `og:image`, content: imageUrl },
        { name: `twitter:card`, content: `summary` },
        { name: `twitter:creator`, content: site.siteMetadata.author },
        { name: `twitter:title`, content: fullTitle },
        { name: `twitter:description`, content: metaDescription },
        { name: `twitter:image`, content: imageUrl },
        ...(noindex ? [{ name: `robots`, content: `noindex` }] : []),
      ].concat(meta)}
    />
  )
}

SEO.defaultProps = {
  lang: `is`,
  meta: [],
  description: ``,
}

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  noindex: PropTypes.bool,
}

export default SEO
