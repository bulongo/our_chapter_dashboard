const pad = (n) => String(n).padStart(2, "0")

export const buildCalendar = (wedding) => {
  const date = wedding && wedding.date ? wedding.date : { month: '', year: '', dayInMonth: null }
  const monthNames = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' }
  const monthFull = monthNames[date.month] || date.month || ''
  const monthTitle = `${monthFull.toUpperCase()} ${date.year || ''}`.trim()
  const monthIndex = new Date(`${date.month} 1, ${date.year}`).getMonth()

  // compute the month's actual length and fill leading/trailing blank cells
  const firstDay = new Date(date.year, monthIndex, 1).getDay() // 0 Sun .. 6 Sat
  const daysInMonth = new Date(date.year, monthIndex + 1, 0).getDate()
  const leading = firstDay
  const totalCells = leading + daysInMonth
  const rows = Math.ceil(totalCells / 7)
  const trailing = rows * 7 - totalCells

  const daysHtml = []
  for (let i = 0; i < leading; i++) daysHtml.push(`<div class="day"></div>`)
  for (let day = 1; day <= daysInMonth; day++) {
    const isHeart = day === date.dayInMonth
    const classes = isHeart ? 'day heart-day' : 'day'
    const content = isHeart ? `<span class="heart" aria-hidden="true"></span><span class="day-number">${day}</span>` : `<span class="day-number">${day}</span>`
    daysHtml.push(`<div class="${classes}">${content}</div>`)
  }
  for (let i = 0; i < trailing; i++) daysHtml.push(`<div class="day"></div>`)

  const day = date.dayInMonth
  const dateString = day ? `${String(day).padStart(2, '0')}.${String(monthIndex + 1).padStart(2, '0')}.${date.year}` : ''

  return `
  <section class="countdown-section">
    <div class="calendar-card">
      <div class="month">${monthTitle}</div>
      <div class="weekdays">
        <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
      </div>
      <div class="calendar">
        ${daysHtml.join('')}
      </div>
      <hr class="countdown-divider">
    <p class="countdown-copy">
     <span class="countdown-remaining">calculating…</span> to go.
    </p>
    </div>
  </section>
  `
}

      // <div class="save">SAVE THE DATE</div>
      // <div class="date">${dateString}</div>
      // <div class="bottom-heart">♥</div>


export const getCountdownParts = (wedding) => {
  const now = new Date()
  const date = wedding && wedding.date ? wedding.date : { month: '', year: '', dayInMonth: null }
  const monthIndex = new Date(`${date.month} 1, ${date.year}`).getMonth()
  const target = new Date(date.year, monthIndex, date.dayInMonth, 12, 0, 0)
  const diff = Math.max(0, target - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return { days, hours, minutes, seconds }
}

export const getCountdownText = (wedding) => {
  const { days, hours, minutes, seconds } = getCountdownParts(wedding)
  return `${days} days, ${pad(hours)} hours,\n ${pad(minutes)} minutes, ${pad(seconds)} seconds`
}

let countdownTimer = null
export const startWeddingCountdown = (wedding) => {
  const el = document.querySelector('.countdown-remaining')
  if (!el) return
  const tick = () => {
    el.textContent = getCountdownText(wedding)
  }
  tick()
  if (countdownTimer) clearInterval(countdownTimer)
  countdownTimer = setInterval(tick, 1000)
}

export const Countdown = (wedding) => buildCalendar(wedding)

export default Countdown
