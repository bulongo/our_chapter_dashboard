import { updateActiveNav } from "./functions/updateActiveNav.js"
import { openPlanningCard } from "./functions/openPlanningCard.js"
import { settingsFunc } from "./component-functions/settings.js"


const navItems = Array.from(document.querySelectorAll(".nav-item"))
settingsFunc()

document.addEventListener("DOMContentLoaded",updateActiveNav())
document.addEventListener("htmx:afterSettle",updateActiveNav())
window.addEventListener("popstate",updateActiveNav())

openPlanningCard()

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



