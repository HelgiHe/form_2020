import React from "react"
import { graphql, Link } from "gatsby"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import Hero from "../components/hero"
import ProjectCard from "../components/projectCard"
import textLink from "../components/textLink"

const IndexPage = ({ data }) => {
  // the first four fade in the hero, the next four are listed below
  const featured = data.featured.nodes
  const selected = featured.slice(4, 8)

  return (
    <Layout>
      <SEO title="Heim" />
      <Hero projects={featured.slice(0, 4)} />
      <Intro>
        Form ráðgjöf er arkitektastofa á Akureyri, stofnuð 2006. Við teiknum
        nýbyggingar, endurbætur og skipulag fyrir sveitarfélög, fyrirtæki og
        einstaklinga.
      </Intro>
      <Selected aria-label="Valin verk">
        {selected.map(project => (
          <SelectedCard key={project.title} project={project} />
        ))}
      </Selected>
      <AllProjects>
        <AllProjectsLink to="/projects/">
          Skoða öll {data.all.totalCount} verkin
        </AllProjectsLink>
      </AllProjects>
    </Layout>
  )
}

export const query = graphql`
  query Featured {
    featured: allSanityVerk(filter: { featured: { eq: true } }) {
      nodes {
        title
        type
        imagesGallery {
          asset {
            gatsbyImageData(layout: FULL_WIDTH)
          }
        }
      }
    }
    all: allSanityVerk {
      totalCount
    }
  }
`

const Intro = styled.h1`
  max-width: 24em;
  padding: clamp(36px, 3.2vw, 48px) var(--gutter) var(--section);
  font-family: Gilroy-Medium, sans-serif;
  font-size: clamp(27px, 3.5vw, 45px);
  line-height: 1.22;
  letter-spacing: -0.012em;
`

// Two rows, wide + narrow and then narrow + wide
const Selected = styled.section`
  display: grid;
  gap: clamp(36px, 4.4vw, 56px) 24px;
  padding: 0 var(--gutter);
  @media (min-width: 700px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`

const SelectedCard = styled(ProjectCard)`
  @media (min-width: 700px) {
    grid-column: span 2;
    &:nth-child(4n + 1),
    &:nth-child(4n) {
      grid-column: span 3;
    }
  }
  .cover-image {
    aspect-ratio: auto;
    height: clamp(250px, 33vw, 430px);
  }
`

const AllProjects = styled.p`
  padding: clamp(36px, 4.4vw, 56px) var(--gutter) 0;
`

const AllProjectsLink = styled(Link)`
  ${textLink}
  font-size: clamp(22px, 2.2vw, 28px);
`

export default IndexPage
