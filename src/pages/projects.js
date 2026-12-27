import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import ProjectCard from "../components/projectCard"
import { typeLabel } from "../utils"

const ProjectsPage = ({ location }) => {
  const [selectedType, setSelectedType] = React.useState(null)

  const data = useStaticQuery(graphql`
    query ProjectsQuery {
      allSanityVerk(sort: { _createdAt: DESC }) {
        nodes {
          title
          type
          imagesGallery {
            asset {
              gatsbyImageData(width: 800)
            }
          }
        }
      }
    }
  `)
  const projects = data.allSanityVerk.nodes
  // only offer types which have a project
  const types = Array.from(
    new Set(projects.map(project => project.type).filter(Boolean))
  ).sort()

  React.useEffect(() => {
    const filter = new URLSearchParams(location.search).get("filters")
    const type = filter && filter.split(",")[0]
    if (types.includes(type)) {
      setSelectedType(type)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectType = type => {
    setSelectedType(type)
    const query = type ? `?${new URLSearchParams({ filters: type })}` : ""
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${query}`
    )
  }

  const displayedProjects = selectedType
    ? projects.filter(project => project.type === selectedType)
    : projects

  return (
    <Layout>
      <SEO title="Verk" />
      <Container>
        <h1>Verk</h1>
        <Filters role="group" aria-label="Sía eftir tegund">
          <Filter
            type="button"
            aria-pressed={!selectedType}
            onClick={() => selectType(null)}
          >
            Öll verk
          </Filter>
          {types.map(type => (
            <Filter
              key={type}
              type="button"
              aria-pressed={selectedType === type}
              onClick={() => selectType(type)}
            >
              {typeLabel(type)}
            </Filter>
          ))}
        </Filters>
        <Grid>
          {displayedProjects.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </Grid>
      </Container>
    </Layout>
  )
}

const Container = styled.div`
  padding: var(--gutter) var(--gutter) 0;
`

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
  margin: clamp(16px, 2vw, 24px) 0 clamp(28px, 3.4vw, 44px);
`

const Filter = styled.button`
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  font: inherit;
  cursor: pointer;
  &:hover {
    color: var(--accent);
  }
  &[aria-pressed="true"] {
    color: var(--text);
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 8px;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: clamp(32px, 3.8vw, 48px) 24px;
`

export default ProjectsPage
