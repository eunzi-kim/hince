const header = document.getElementById('header')
const nav = document.getElementById('nav')
const menuToggle = document.getElementById('menu-toggle')

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40)
})

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active')
  nav.classList.toggle('open')
})

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active')
    nav.classList.remove('open')
  })
})

const revealElements = document.querySelectorAll('.reveal')
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
)

revealElements.forEach((el) => observer.observe(el))
