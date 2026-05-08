import { useState, useCallback } from 'react'
 
const SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL
 
export function useBookings() {
  const [bookings, setBookings] = useState([])
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
 
  // Fetch bookings for a user email via JSONP
  const fetchBookings = useCallback((email) => {
    if (!SCRIPT_URL || !email) return
    setLoading(true)
    setError(null)
 
    const cbName = 'oe_cb_' + Date.now()
    const script = document.createElement('script')
    let timer
 
    timer = setTimeout(() => {
      setLoading(false)
      setError('Request timed out. Please try again.')
      delete window[cbName]
      script.remove()
    }, 10000)
 
    window[cbName] = (data) => {
      clearTimeout(timer)
      delete window[cbName]
      script.remove()
      setLoading(false)
      if (data.status === 'ok') {
        const sorted = [...(data.bookings || [])].sort((a, b) =>
          String(b.timestamp).localeCompare(String(a.timestamp))
        )
        setBookings(sorted)
      } else {
        setError(data.msg || 'Failed to load bookings.')
      }
    }
 
    script.src = `${SCRIPT_URL}?email=${encodeURIComponent(email)}&callback=${cbName}`
    document.head.appendChild(script)
  }, [])
 
  // Save a booking to Google Sheet
  const saveBooking = useCallback(async (payload) => {
    if (!SCRIPT_URL) return
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify(payload),
    })
  }, [])
 
  return { bookings, loading, error, fetchBookings, saveBooking }
}
 