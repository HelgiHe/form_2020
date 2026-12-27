import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import CoverImage from "../components/coverImage"
import textLink from "../components/textLink"

const About = () => {
  const { allSanityAbout } = useStaticQuery(graphql`
    query AboutQuery {
      allSanityAbout {
        nodes {
          image {
            asset {
              gatsbyImageData(width: 1000)
            }
          }
          about {
            _rawChildren
          }
        }
      }
    }
  `)
  const { image, about } = allSanityAbout.nodes[0]
  const paragraphs = (about || [])
    .map(block => (block._rawChildren || []).map(child => child.text).join(""))
    .filter(text => text.trim())

  return (
    <Layout>
      <SEO title="Stofan" />
      <Container>
        <Heading>Stofan</Heading>
        <Columns>
          <Portrait>
            <PortraitImage
              image={image?.asset?.gatsbyImageData}
              alt="Ágúst Hafsteinsson"
              loading="eager"
            />
            <figcaption>
              <Name>Ágúst Hafsteinsson</Name>
              <Role>Arkitekt og eigandi</Role>
            </figcaption>
          </Portrait>
          <Text>
            {paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
            <MapLink
              href="https://www.google.com/maps/place/Kaupangur/@65.6792233,-18.1110733,17z/data=!3m1!4b1!4m5!3m4!1s0x48d28f04134104fd:0x8ef7b925e189c8d3!8m2!3d65.6792211!4d-18.1088846"
              target="_blank"
              rel="noreferrer"
            >
              Kaupangur á korti
            </MapLink>
          </Text>
        </Columns>
      </Container>
    </Layout>
  )
}

const Container = styled.div`
  padding: var(--gutter) var(--gutter) 0;
`

const Heading = styled.h1`
  margin-bottom: clamp(28px, 3.8vw, 48px);
`

const Columns = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px clamp(24px, 5vw, 64px);
`

const Portrait = styled.figure`
  flex: 2 1 280px;
  min-width: 0;
  margin: 0;
`

const PortraitImage = styled(CoverImage)`
  aspect-ratio: 1;
`

const Name = styled.span`
  display: block;
  padding-top: 14px;
  font-family: Gilroy-SemiBold, sans-serif;
`

const Role = styled.span`
  display: block;
  color: var(--muted);
`

const Text = styled.div`
  flex: 3 1 330px;
  min-width: 0;
  font-size: 19px;
  line-height: 1.6;
  p {
    max-width: 36em;
    margin-bottom: 20px;
  }
  p:first-child {
    font-family: Gilroy-Medium, sans-serif;
    font-size: clamp(23px, 2.35vw, 30px);
    line-height: 1.35;
  }
`

const MapLink = styled.a`
  ${textLink}
`

export default About
