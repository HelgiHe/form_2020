import React from "react"
import { ChevronLeft, ChevronRight, X } from "react-feather"
import styled, { css, keyframes } from "styled-components"

const SWIPE_DISTANCE = 50

// Shows a project's images full screen, one at a time and uncropped.
// `index` is the image to open on, or null when closed.
const Lightbox = ({ images, index, title, onChange, onClose }) => {
  const dialog = React.useRef(null)
  const touch = React.useRef(null)
  // keeps the last image in place while the dialog fades out
  const [shown, setShown] = React.useState(null)
  const isOpen = index !== null
  const count = images.length

  const step = React.useCallback(
    amount => onChange(current => (current + amount + count) % count),
    [onChange, count]
  )

  React.useEffect(() => {
    if (isOpen) setShown(index)
  }, [isOpen, index])

  React.useEffect(() => {
    if (!isOpen) return undefined

    const element = dialog.current
    const root = document.documentElement
    const handleKeyDown = event => {
      if (count < 2) return
      if (event.key === "ArrowLeft") step(-1)
      if (event.key === "ArrowRight") step(1)
    }
    element.showModal()
    // start on the dialog itself rather than highlighting the close button
    element.focus()
    root.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      element.close()
      root.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, count, step])

  const handleClick = event => {
    if (!event.target.closest("button, img")) onClose()
  }

  const handleTouchStart = event => {
    const [point] = event.touches
    // two fingers is a pinch, not a swipe
    touch.current =
      event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
  }

  const handleTouchEnd = event => {
    if (!touch.current || count < 2) return
    const [point] = event.changedTouches
    const x = point.clientX - touch.current.x
    const y = point.clientY - touch.current.y
    touch.current = null
    // when zoomed in, a drag moves around the image instead
    if (window.visualViewport?.scale > 1) return
    if (Math.abs(x) > SWIPE_DISTANCE && Math.abs(x) > Math.abs(y)) {
      step(x < 0 ? 1 : -1)
    }
  }

  // only load the current image and the ones on either side
  const isNear = position => {
    const distance = Math.abs(position - shown)
    return shown !== null && Math.min(distance, count - distance) <= 1
  }

  return (
    // Esc and the buttons cover the keyboard, clicking outside is an extra
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <Dialog
      ref={dialog}
      aria-label={title}
      tabIndex={-1}
      onClick={handleClick}
      onClose={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <CloseButton type="button" aria-label="Loka" onClick={onClose}>
        <X size={32} strokeWidth={1.5} />
      </CloseButton>
      {count > 1 && (
        <PreviousButton
          type="button"
          aria-label="Fyrri mynd"
          onClick={() => step(-1)}
        >
          <ChevronLeft size={40} strokeWidth={1.5} />
        </PreviousButton>
      )}
      <Stage>
        {images.map((image, position) => {
          if (!isNear(position)) return null
          const { src, srcSet, sizes } = image.images.fallback
          return (
            <Image
              key={src}
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt={position === shown ? `${title}, mynd ${position + 1}` : ""}
              className={position === shown ? "is-active" : undefined}
            />
          )
        })}
      </Stage>
      {count > 1 && (
        <NextButton
          type="button"
          aria-label="Næsta mynd"
          onClick={() => step(1)}
        >
          <ChevronRight size={40} strokeWidth={1.5} />
        </NextButton>
      )}
      <Caption>
        <Title>{title}</Title>
        {count > 1 && (
          <Count aria-live="polite">
            {(shown || 0) + 1} / {count}
          </Count>
        )}
      </Caption>
    </Dialog>
  )
}

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`

// The arrows sit beside the image, and beside the caption on phones
const Dialog = styled.dialog`
  box-sizing: border-box;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #fff;
  color: var(--text);
  outline: none;
  opacity: 0;
  transition: opacity 0.3s, display 0.3s allow-discrete,
    overlay 0.3s allow-discrete;
  &::backdrop {
    background: transparent;
  }
  &[open] {
    display: grid;
    grid-template:
      ". close" 64px
      "stage stage" minmax(0, 1fr)
      "caption caption" 72px / minmax(0, 1fr) auto;
    opacity: 1;
    animation: ${fadeIn} 0.3s;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &[open] {
      animation: none;
    }
  }
`

const button = css`
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  &:hover {
    color: var(--accent);
  }
  &:focus-visible {
    outline-offset: -8px;
  }
`

const CloseButton = styled.button`
  ${button}
  grid-area: close;
`

const PreviousButton = styled.button`
  ${button}
  grid-area: caption;
  align-self: center;
  justify-self: start;
  @media (min-width: 700px) {
    grid-area: stage;
  }
`

const NextButton = styled.button`
  ${button}
  grid-area: caption;
  align-self: center;
  justify-self: end;
  @media (min-width: 700px) {
    grid-area: stage;
  }
`

const Stage = styled.div`
  position: relative;
  grid-area: stage;
  @media (min-width: 700px) {
    margin: 0 72px;
  }
`

const Image = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  max-width: 100%;
  max-height: 100%;
  margin: auto;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
  &.is-active {
    opacity: 1;
    pointer-events: auto;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Caption = styled.p`
  grid-area: caption;
  align-self: center;
  padding: 0 64px;
  line-height: 1.35;
  text-align: center;
`

const Title = styled.span`
  font-family: Gilroy-SemiBold, sans-serif;
`

const Count = styled.span`
  margin-left: 12px;
  color: var(--muted);
  white-space: nowrap;
`

export default Lightbox
