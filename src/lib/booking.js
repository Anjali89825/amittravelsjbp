export function requestBooking() {
  const el = document.getElementById('booking-form-section')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
    return
  }
  window.dispatchEvent(new CustomEvent('open-booking'))
}
