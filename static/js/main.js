const navItems = Array.from(document.querySelectorAll(".nav-item"))

window.addEventListener("load", () => {
  
  console.log('you have reloaded the page')
})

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
