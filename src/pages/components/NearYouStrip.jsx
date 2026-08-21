import React, { useEffect, useState } from 'react'
import { ALL_RESTAURANTS, getDistance, formatDist } from '../../data/restaurants'
import { useGeolocation } from '../../hooks/useGeolocation'
import styles from './NearYouStrip.module.css'
import punjabiResto     from '../../assets/photos/punjabi-resto.png'
import haveli            from '../../assets/photos/haveli.png'
import jainGangour       from '../../assets/photos/jain-gangour.png'
import hareKrishna       from '../../assets/photos/hare-krishna.png'
import punjabPalace      from '../../assets/photos/punjab-palace.png'
import amritsarDelight   from '../../assets/photos/amritsar-delight.png'
import goanBistro        from '../../assets/photos/goan-bistro.png'
import sherAPunjab       from '../../assets/photos/sher-a-punjab.png'
import amritsarDelight2  from '../../assets/photos/amritsar-delight-2.png'
 
const PHOTOS = {
  'punjabi-resto':      punjabiResto,
  'haveli':             haveli,
  'jain-gangour':       jainGangour,
  'hare-krishna':       hareKrishna,
  'punjab-palace':      punjabPalace,
  'amritsar-delight':   amritsarDelight,
  'goan-bistro':        goanBistro,
  'sher-a-punjab':      sherAPunjab,
  'amritsar-delight-2': amritsarDelight2,
}
const LOC_KEY  = 'oe_loc_dismissed'
 
export default function NearYouStrip({ onBook }) {
  const { coords, status, request } = useGeolocation()
  const [dismissed, setDismissed]   = useState(() => !!localStorage.getItem(LOC_KEY))
  const [nearest,   setNearest]     = useState([])
 
  // Auto-request if browser already granted permission
  useEffect(() => {
    if (dismissed) return
    if (!navigator.permissions) return
    navigator.permissions.query({ name: 'geolocation' })
      .then(p => { if (p.state === 'granted') request() })
      .catch(() => {})
  }, [])
 
  // Compute nearest restaurants when coords arrive
  useEffect(() => {
    if (!coords) return
    const sorted = ALL_RESTAURANTS
      .map(r => ({ ...r, dist: getDistance(coords.lat, coords.lng, r.lat, r.lng) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 8)
    setNearest(sorted)
  }, [coords])
 
  function dismiss() {
    setDismissed(true)
    localStorage.setItem(LOC_KEY, '1')
  }
 
  if (dismissed || status === 'denied' || status === 'unsupported') return null
 
  // Show permission banner
  if (status === 'idle' && !coords) {
    return (
      <div className={styles.banner}>
        <div className={styles.bannerText}>
          <strong>&#128205; Find restaurants near you</strong><br />
          Allow location access to see the closest restaurants first.
        </div>
        <div className={styles.bannerBtns}>
          <button className={styles.allowBtn} onClick={request}>Allow</button>
          <button className={styles.denyBtn}  onClick={dismiss}>Not now</button>
        </div>
      </div>
    )
  }
 
  // Loading skeleton
  if (status === 'requesting' && nearest.length === 0) {
    return (
      <div className={styles.section}>
        <div className={styles.header}>
          <div className={styles.title}><div className={styles.dot} />Near You</div>
        </div>
        <div className={styles.strip}>
          {[1,2,3,4].map(i => <div key={i} className={styles.skeleton} />)}
        </div>
      </div>
    )
  }
 
  if (nearest.length === 0) return null
 
  const closest  = nearest[0].dist
  const sublabel = closest > 100
    ? `Sorted by proximity · ${formatDist(closest)} away`
    : `Closest first · ${formatDist(closest)} away`
 
  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <div className={styles.title}><div className={styles.dot} />Near You</div>
        <div className={styles.sublabel}>{sublabel}</div>
      </div>
      <div className={styles.strip}>
        {nearest.map(r => (
          <div key={r.id} className={styles.card} onClick={() => onBook(r)}>
            <div className={styles.thumb} style={{ backgroundImage: `url(${PHOTOS[r.photo] || Object.values(PHOTOS)[0]})` }}>
              <div className={styles.thumbOverlay} />
              <div className={styles.distBadge}>{formatDist(r.dist)}</div>
            </div>
            <div className={styles.body}>
              <div className={styles.name}>{r.name}</div>
              <div className={styles.cui}>{r.cuisine} &bull; {r.city}</div>
              <button className={styles.bookBtn} onClick={e => { e.stopPropagation(); onBook(r) }}>Reserve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}