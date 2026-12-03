import './style.css'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const hero = document.querySelector('.hero')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue

      if (!reducedMotion.matches) entry.target.classList.add('is-revealed')
      observer.unobserve(entry.target)
    }
  }, { threshold: 0.12 })

  document.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section))
}

hero.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return

  const bounds = hero.getBoundingClientRect()
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5
  hero.style.setProperty('--pointer-x', `${horizontal * 16}px`)
  hero.style.setProperty('--pointer-y', `${vertical * 12}px`)
})

hero.addEventListener('pointerleave', () => {
  hero.style.removeProperty('--pointer-x')
  hero.style.removeProperty('--pointer-y')
})
