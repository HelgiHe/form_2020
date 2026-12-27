import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import textLink from "../components/textLink"

const NotFoundPage = () => (
  <Layout>
    <SEO title="Síða fannst ekki" noindex />
    <Container>
      <h1>Þessi síða virðist ekki vera til</h1>
      <HomeLink to="/">Fara á forsíðu</HomeLink>
    </Container>
  </Layout>
)

const Container = styled.div`
  padding: var(--gutter) var(--gutter) 0;
`

const HomeLink = styled(Link)`
  ${textLink}
  margin-top: 24px;
`

export default NotFoundPage
