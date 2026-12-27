import React from "react"
import { GatsbyImage } from "gatsby-plugin-image"
import styled from "styled-components"

// Crops an image to fill a frame. Size the frame with aspect-ratio or height.
const CoverImage = ({ image, alt, loading, position, className, style }) => (
  <Frame className={`cover-image ${className || ""}`} style={style}>
    {image && (
      <GatsbyImage
        image={image}
        alt={alt}
        loading={loading}
        objectPosition={position}
      />
    )}
  </Frame>
)

const Frame = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: #f1f1f1;
  .gatsby-image-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
`

export default CoverImage
