import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Give the page a tick to render before scrolling to the element
      const id = hash.slice(1)
      const attempt = (retries: number) => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else if (retries > 0) {
          setTimeout(() => attempt(retries - 1), 100)
        }
      }
      setTimeout(() => attempt(5), 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}
