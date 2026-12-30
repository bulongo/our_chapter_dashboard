export const updateActiveNav = () => {
  const navLinks = Array.from(document.querySelectorAll(".nav-item"))
  const currentPath = window.location.pathname

  navLinks.forEach(link => {
    const linkPath = new URL(link.href,window.location.origin).pathname
    link.classList.toggle("active",linkPath == currentPath)
  })
}
