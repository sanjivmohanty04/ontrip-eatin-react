import { useState, useCallback } from 'react'
 
export function useGeolocation() {
  const [coords, setCoords] = useState(null)
  const [status, setStatus] = useState('idle') // idle | requesting | granted | denied | unsupported
 
  const request = useCallback(() => {
    if (!navigator.geolocation) { setStatus('unsupported'); return }
    setStatus('requesting')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setStatus('granted')
      },
      () => setStatus('denied'),
      { timeout: 8000, maximumAge: 300000 }
    )
  }, [])
 
  return { coords, status, request }
}
 