import React from "react"
import { Link } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import CoverImage from "../components/coverImage"
import Lightbox from "../components/lightbox"
import textLink from "../components/textLink"
import useReveal from "../components/useReveal"
import { typeLabel } from "../utils"

const GalleryImage = ({ image, title, number, onClick }) => {
  const ref = useReveal()

  return (
    <GalleryButton
      ref={ref}
      type="button"
      aria-label={`Stækka mynd ${number}`}
      onClick={onClick}
    >
      <CoverImage image={image} alt={`${title}, mynd ${number}`} />
    </GalleryButton>
  )
}

const Project = ({ pageContext }) => {
  const { next } = pageContext
  const { title, type, description, imagesGallery } = pageContext.project.node
  const paragraphs = (description || [])
    .map(block => (block._rawChildren || []).map(child => child.text).join(""))
    .filter(text => text.trim())
  const images = (imagesGallery || [])
    .map(image => image.asset?.gatsbyImageData)
    .filter(Boolean)
  const [mainImage, ...otherImages] = images
  const [openImage, setOpenImage] = React.useState(null)
  const closeImage = React.useCallback(() => setOpenImage(null), [])

  return (
    <Layout>
      <SEO title={title} description={paragraphs[0]} />
      <Container>
        <Intro>
          <Heading>
            <h1>{title}</h1>
            <Type>{typeLabel(type)}</Type>
          </Heading>
          <Description>
            {paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
          </Description>
        </Intro>
        {mainImage && (
          <ImageButton
            type="button"
            aria-label="Stækka mynd 1"
            onClick={() => setOpenImage(0)}
          >
            <GatsbyImage image={mainImage} alt={title} loading="eager" />
          </ImageButton>
        )}
        {otherImages.length > 0 && (
          <Gallery>
            {otherImages.map((image, index) => (
              <GalleryImage
                key={image.images.fallback.src}
                image={image}
                title={title}
                number={index + 2}
                onClick={() => setOpenImage(index + 1)}
              />
            ))}
          </Gallery>
        )}
        <Lightbox
          images={images}
          index={openImage}
          title={title}
          onChange={setOpenImage}
          onClose={closeImage}
        />
        <MoreProjects aria-label="Fleiri verk">
          <MoreLink to="/projects/">Öll verk</MoreLink>
          <MoreLink to={next.path}>Næsta verk: {next.title}</MoreLink>
        </MoreProjects>
      </Container>
    </Layout>
  )
}

const Container = styled.article`
  padding: var(--gutter) var(--gutter) 0;
`

const Intro = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px 24px;
  margin-bottom: clamp(28px, 3.8vw, 48px);
`

const Heading = styled.div`
  flex: 3 1 330px;
  min-width: 0;
`

const Type = styled.p`
  margin-top: 10px;
  color: var(--muted);
`

const Description = styled.div`
  flex: 2 1 270px;
  min-width: 0;
  margin-top: 6px;
  font-size: 19px;
  line-height: 1.55;
  p + p {
    margin-top: 16px;
  }
`

const ImageButton = styled.button`
  display: block;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
`

const GalleryButton = styled(ImageButton)`
  width: 100%;
`

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr));
  gap: 24px;
  margin-top: 24px;
`

const MoreProjects = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 32px;
  margin-top: clamp(40px, 5vw, 64px);
  font-size: clamp(20px, 2.2vw, 28px);
`

const MoreLink = styled(Link)`
  ${textLink}
`

export default Project
