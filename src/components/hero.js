import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import CoverImage from "./coverImage"
import { slugify, typeLabel } from "../utils"

const SLIDE_TIME = 6000
const FADE_TIME = "1.2s"

// Fades between projects. Pauses while hovered or focused, and stays on the
// first project for people who have asked for reduced motion.
const Hero = ({ projects }) => {
  const [active, setActive] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  // the first photo loads on its own, the rest follow
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  React.useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
    if (paused || reducedMotion || projects.length < 2) return undefined

    const timer = setTimeout(
      () => setActive((active + 1) % projects.length),
      SLIDE_TIME
    )
    return () => clearTimeout(timer)
  }, [active, paused, projects.length])

  return (
    <Slides
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {projects.map((project, index) => {
        if (index > 0 && !mounted) return null
        const isActive = index === active
        return (
          <Slide
            key={project.title}
            to={`/projects/${slugify(project.title)}/`}
            className={isActive ? "is-active" : undefined}
            data-testid={isActive ? "hero" : undefined}
          >
            <HeroImage
              image={project.imagesGallery?.[0]?.asset?.gatsbyImageData}
              alt=""
              loading="eager"
            />
            <Caption>
              <Title>{project.title}</Title>
              <Type>{typeLabel(project.type)}</Type>
            </Caption>
          </Slide>
        )
      })}
    </Slides>
  )
}

const Slides = styled.div`
  display: grid;
`

// The new slide fades in on top of the old one, which is hidden once covered
const Slide = styled(Link)`
  grid-area: 1 / 1;
  min-width: 0;
  z-index: 0;
  background: #fff;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0s ${FADE_TIME}, visibility 0s ${FADE_TIME};
  &.is-active {
    z-index: 1;
    opacity: 1;
    visibility: visible;
    transition: opacity ${FADE_TIME} ease;
  }
`

// Leaves room for the header, the caption and the first line of the intro,
// so it is clear that the page scrolls
const HeroImage = styled(CoverImage)`
  aspect-ratio: 16 / 9;
  min-height: 380px;
  max-height: calc(100vh - 255px);
  max-height: calc(100svh - 255px);
  width: 100%;
`

const Caption = styled.span`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 32px;
  padding: 16px var(--gutter) 0;
`

const Title = styled.span`
  font-family: Gilroy-SemiBold, sans-serif;
`

const Type = styled.span`
  color: var(--muted);
`

export default Hero
