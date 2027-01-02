export const openPlanningCard = () => {
  const planningCards = document.querySelectorAll(".card")
  planningCards.forEach((card) => {
    card.addEventListener("click",(e) => {
      e.target.classList.toggle("active")
      console.log(e.target.classList)
    })
  })
}
