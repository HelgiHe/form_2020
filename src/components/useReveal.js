import React from "react"

// Fades an element up into place the first time it is scrolled into view.
// Nothing is hidden up front: only elements that are still below the screen
// wait, so everything stays visible without JavaScript. The waiting style is
// in layout.css.
let observer

const reveal = entries => {
  let order = 0
  entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
    const isWaiting = target.hasAttribute("data-waiting")

    if (!isWaiting && boundingClientRect.top >= window.innerHeight) {
      target.setAttribute("data-waiting", "")
      return
    }
    if (isWaiting && !isIntersecting) return

    if (isWaiting) {
      target.removeAttribute("data-waiting")
      target.animate(
        [
          { opacity: 0, transform: "translateY(40px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 700,
          // items that arrive together follow each other in
          delay: order * 100,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
          fill: "backwards",
        }
      )
      order += 1
    }
    observer.unobserve(target)
  })
}

const useReveal = () => {
  const ref = React.useRef(null)

  React.useEffect(() => {
    const element = ref.current
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
    if (reducedMotion || !element.animate) return undefined

    observer =
      observer ||
      new IntersectionObserver(reveal, { rootMargin: "0px 0px -8% 0px" })
    observer.observe(element)
    return () => observer.unobserve(element)
  }, [])

  return ref
}

export default useReveal
