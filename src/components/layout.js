import React from "react"
import styled from "styled-components"

import Header from "./header"
import "./layout.css"

const Layout = ({ children }) => (
  <Page>
    <Header />
    <main>{children}</main>
    <StyledFooter>
      <Contact>
        <a href="tel:+3548917970">891 7970</a>
        <a href="mailto:agust@formradgjof.is">agust@formradgjof.is</a>
      </Contact>
      <Address>
        Form ráðgjöf ehf.
        <br />
        Kaupangi við Mýrarveg
        <br />
        600 Akureyri
      </Address>
    </StyledFooter>
  </Page>
)

const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  main {
    padding-bottom: var(--section);
  }
`

const StyledFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px 48px;
  margin: auto var(--gutter) 0;
  padding: 32px 0 48px;
  border-top: 2px solid var(--text);
`

const Contact = styled.div`
  display: flex;
  flex-direction: column;
  font-family: Gilroy-Medium, sans-serif;
  font-size: clamp(22px, 2.2vw, 28px);
  line-height: 1.3;
  a {
    padding: 6px 0;
  }
`

const Address = styled.address`
  color: var(--muted);
  font-style: normal;
`

export default Layout
