export const settingsFunc = () => {
  const settingsContainer = document.querySelector(".settings-container")
  const settings = Array.from(document.querySelectorAll(".settings-item"))
  const backButton = document.querySelector(".back-btn")

  const expandSettings = (e) => {
    settingsContainer.classList.toggle("expanded")
  }

  settings.forEach(item => {
    item.addEventListener("click",(e) => {
      expandSettings(e)
    })
  })

  backButton.addEventListener("click",expandSettings)
}
