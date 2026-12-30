import { updateActiveNav } from "./functions/updateActiveNav.js"

const navItems = Array.from(document.querySelectorAll(".nav-item"))

document.addEventListener("DOMContentLoaded",updateActiveNav())
document.addEventListener("htmx:afterSettle",updateActiveNav())
window.addEventListener("popstate",updateActiveNav())

navItems.forEach(navItem => {
  navItem.addEventListener('click',(e) => {
    navItems.forEach(navItem => {
      if(navItem != e.target) {
        navItem.classList.remove("active")
      } else {
        navItem.classList.add("active")
      }
    })
  })
})
