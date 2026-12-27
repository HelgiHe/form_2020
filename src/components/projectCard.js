import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import CoverImage from "./coverImage"
import useReveal from "./useReveal"
import { slugify, typeLabel } from "../utils"

const ProjectCard = ({ project, className }) => {
  const ref = useReveal()

  return (
    <Card
      ref={ref}
      to={`/projects/${slugify(project.title)}/`}
      className={className}
    >
      <CoverImage
        image={project.imagesGallery?.[0]?.asset?.gatsbyImageData}
        alt=""
      />
      <Title>{project.title}</Title>
      <Type>{typeLabel(project.type)}</Type>
    </Card>
  )
}

const Card = styled(Link)`
  display: block;
  min-width: 0;
`

const Title = styled.span`
  display: block;
  padding-top: 12px;
  font-family: Gilroy-SemiBold, sans-serif;
  line-height: 1.35;
`

const Type = styled.span`
  display: block;
  color: var(--muted);
`

export default ProjectCard
