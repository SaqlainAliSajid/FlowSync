import { useEffect, useRef, useState } from 'react'
 
export function useScrollAnimation(options = {}) {
  const ref = useRef(null)
 
  useEffect(() => {
    const element = ref.current
    if (!element) return
 
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            if (options.once !== false) {
              observer.unobserve(entry.target)
            }
          } else if (options.once === false) {
            entry.target.classList.remove('visible')
          }
        })
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px 0px -50px 0px',
      }
    )
 
    const children = element.querySelectorAll('.scroll-animate')
    if (children.length > 0) {
      children.forEach((child) => observer.observe(child))
    } else {
      element.classList.add('scroll-animate')
      observer.observe(element)
    }
 
    return () => {
      observer.disconnect()
    }
  }, [])
 
  return ref
}
 
export function useElementInView(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
 
  useEffect(() => {
    const element = ref.current
    if (!element) return
 
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (options.once !== false) {
            observer.unobserve(element)
          }
        }
      },
      { threshold: options.threshold || 0.1 }
    )
 
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
 
  return [ref, isVisible]
}
 