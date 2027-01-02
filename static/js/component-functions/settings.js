export const settingsFunc = () => {
  const settingsContainer = document.querySelector(".settings-container")
  const settingBody = document.querySelector(".setting-body")
  const settings = Array.from(document.querySelectorAll(".settings-item"))
  const settingsDetails = document.querySelector(".settings-details")
  const backButton = document.querySelector(".back-btn")

 let checker = 0


  const expandSettings = async (e) => {
    if(checker = 0) {
      checker = 1
    } else {
      checker = 0
    }

    settingsContainer.classList.toggle("expanded")
    settingsDetails.children[0].innerText = e.target.innerText

    const url = e.currentTarget.dataset.url
    if(!url) return

    const response = await fetch(url)
    if(response.ok) {
      const html = await response.text()
      settingBody.innerHTML = html
    }

  }

  settings.forEach(item => {
    item.addEventListener("click",(e) => {
      expandSettings(e)
    })
  })

  backButton.addEventListener("click",() => {settingsContainer.classList.toggle("expanded")})
}
