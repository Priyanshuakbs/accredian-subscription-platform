/**
 * Payment Time Restriction Utility
 * Payments are only allowed between 10:00 AM and 11:00 AM IST.
 */

/**
 * Get current time in IST
 * @returns {Date} Current date/time in IST
 */
export function getISTTime() {
  const now = new Date()
  // Convert to IST (UTC+5:30)
  const istOffset = 5.5 * 60 * 60 * 1000
  const utc = now.getTime() + now.getTimezoneOffset() * 60 * 1000
  return new Date(utc + istOffset)
}

/**
 * Check if the payment window is currently open (10:00 AM - 11:00 AM IST)
 * @returns {{ isOpen: boolean, currentIST: string, message: string }}
 */
export function checkPaymentWindow() {
  const ist = getISTTime()
  const hours = ist.getHours()
  const minutes = ist.getMinutes()
  const totalMinutes = hours * 60 + minutes

  const windowStart = 10 * 60 // 10:00 AM = 600 minutes
  const windowEnd = 11 * 60   // 11:00 AM = 660 minutes

  const isOpen = totalMinutes >= windowStart && totalMinutes < windowEnd

  const currentIST = ist.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  })

  // Calculate time until next window
  let message = ''
  if (!isOpen) {
    if (totalMinutes < windowStart) {
      const diffMinutes = windowStart - totalMinutes
      const diffHours = Math.floor(diffMinutes / 60)
      const diffMins = diffMinutes % 60
      message = `Payment window opens in ${diffHours}h ${diffMins}m (at 10:00 AM IST)`
    } else {
      // After window, next day
      const diffMinutes = (24 * 60 - totalMinutes) + windowStart
      const diffHours = Math.floor(diffMinutes / 60)
      const diffMins = diffMinutes % 60
      message = `Payment window closed. Next window opens in ${diffHours}h ${diffMins}m (tomorrow at 10:00 AM IST)`
    }
  } else {
    const remainingMinutes = windowEnd - totalMinutes
    message = `Payment window is open! ${remainingMinutes} minutes remaining.`
  }

  return { isOpen, currentIST, message }
}
