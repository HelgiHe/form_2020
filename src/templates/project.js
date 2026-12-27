import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import Layout from "../components/layout"
import SEO from "../components/seo"
import CoverImage from "../components/coverImage"
import Lightbox from "../components/lightbox"
import textLink from "../components/textLink"
import useReveal from "../components/useReveal"
import { typeLabel } from "../utils"

// Main photos that need more of the top showing, by their Sanity image id.
// The rest are cropped around the middle.
const CROP_POSITIONS = {
  // Illugastaðir
  d2f97981515bc3238c7782ee68a6119d75c05701: "50% 30%",
  // Austurstræti 10a
  "108b08344efa075d99aa9cf07499042435d899eb": "50% 8%",
  // Skólavörðustígur
  a66bb75c3bba09b45f076e684baa360713264a7c: "50% 15%",
}

const cropPosition = image => {
  const id = Object.keys(CROP_POSITIONS).find(key =>
    image.images.fallback.src.includes(key)
  )
  return CROP_POSITIONS[id]
}

// The image is as wide as the page, so ask for a matching file
const fullWidth = image => ({
  ...image,
  images: {
    ...image.images,
    fallback: { ...image.images.fallback, sizes: "100vw" },
  },
})

const GalleryImage = ({ image, title, number, onClick }) => {
  const ref = useReveal()

  return (
    <ImageButton
      ref={ref}
      type="button"
      aria-label={`Stækka mynd ${number}`}
      onClick={onClick}
    >
      <CoverImage image={image} alt={`${title}, mynd ${number}`} />
    </ImageButton>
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
        <Lead>
          <Intro>
            <Title>{title}</Title>
            <Type>{typeLabel(type)}</Type>
            {paragraphs.length > 0 && (
              <Description>
                {paragraphs.map(text => (
                  <p key={text}>{text}</p>
                ))}
              </Description>
            )}
          </Intro>
          {mainImage && (
            <ImageButton
              type="button"
              aria-label="Stækka mynd 1"
              onClick={() => setOpenImage(0)}
            >
              <MainImage
                image={fullWidth(mainImage)}
                alt={title}
                loading="eager"
                position={cropPosition(mainImage)}
                style={{ "--ratio": mainImage.width / mainImage.height }}
              />
            </ImageButton>
          )}
        </Lead>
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
  padding: clamp(28px, 2.4vw, 36px) var(--gutter) 0;
`

// On wide screens the photo fills what is left of the window, down to the top
// of whatever comes next, so it is clear that the page scrolls
const Lead = styled.div`
  @media (min-width: 700px) and (min-aspect-ratio: 5/4) {
    display: grid;
    grid-template-rows: auto minmax(380px, 1fr);
    min-height: calc(100vh - 235px);
    min-height: calc(100svh - 235px);
  }
`

const Intro = styled.div`
  display: grid;
  gap: 8px 32px;
  margin-bottom: clamp(24px, 2.2vw, 32px);
  @media (min-width: 700px) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
  }
`

const Title = styled.h1`
  font-size: clamp(32px, 2.7vw, 48px);
`

const Type = styled.p`
  color: var(--muted);
`

const Description = styled.div`
  max-width: 40em;
  font-size: 19px;
  line-height: 1.5;
  @media (min-width: 700px) {
    grid-column: 1 / -1;
  }
  p + p {
    margin-top: 12px;
  }
`

const ImageButton = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
`

const MainImage = styled(CoverImage)`
  aspect-ratio: var(--ratio);
  @media (min-width: 700px) and (min-aspect-ratio: 5/4) {
    aspect-ratio: auto;
    height: 100%;
  }
`

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr));
  gap: 24px;
  margin: 24px 0 clamp(16px, 2vw, 28px);
`

const MoreProjects = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 32px;
  margin-top: clamp(24px, 2.4vw, 36px);
  font-size: clamp(20px, 2.2vw, 28px);
`

const MoreLink = styled(Link)`
  ${textLink}
`

export default Project
