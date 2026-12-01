import type { Directive } from 'vue'

let enter: IntersectionObserver | undefined
let reset: IntersectionObserver | undefined
const armed = new WeakMap<HTMLElement, string>()

export const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(element, { value }) {
    if (!('IntersectionObserver' in window)) return
    const rect = element.getBoundingClientRect()
    if (rect.bottom <= 0) armed.set(element, '-40px')
    else if (rect.top >= innerHeight) armed.set(element, '40px')
    element.style.setProperty('--reveal-delay', `${((value ?? 0) % 3) * 75}ms`)

    enter ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        if (!entry.isIntersecting) continue
        const origin = armed.get(el)
        if (!origin) continue
        armed.delete(el)
        el.style.setProperty('--reveal-origin', origin)
        el.classList.add('reveal-playing')
      }
    }, { rootMargin: '-12px 0px -20px 0px' })

    // Leave by more than the animation distance in either direction before replaying.
    reset ??= new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (isIntersecting) continue
        const el = target as HTMLElement
        el.classList.remove('reveal-playing')
        armed.set(el, boundingClientRect.bottom <= 0 ? '-40px' : '40px')
      }
    }, { rootMargin: '64px 0px 64px 0px' })

    enter.observe(element)
    reset.observe(element)
  },
  unmounted(element) {
    enter?.unobserve(element)
    reset?.unobserve(element)
    armed.delete(element)
  },
}
