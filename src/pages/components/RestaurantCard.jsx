import React from 'react'
import styles from './RestaurantCard.module.css'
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
 
const ICONS = {
  'North Indian / Grill':   <svg viewBox="0 0 64 64" fill="none"><path d="M10 40 Q32 16 54 40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M16 40h32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="32" cy="14" r="5" stroke="currentColor" strokeWidth="2"/><path d="M20 44v8M32 44v8M44 44v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'Indian':                 <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="20" r="10" stroke="currentColor" strokeWidth="2.2"/><path d="M14 52c0-9.94 8.06-18 18-18s18 8.06 18 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'Modern Indian':          <svg viewBox="0 0 64 64" fill="none"><path d="M12 48V28l20-16 20 16v20" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><rect x="24" y="36" width="16" height="12" stroke="currentColor" strokeWidth="2"/></svg>,
  'South Indian':           <svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="36" rx="20" ry="12" stroke="currentColor" strokeWidth="2.2"/><path d="M14 36 Q32 12 50 36" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="18" r="4" stroke="currentColor" strokeWidth="2"/></svg>,
  'Indian Curry':           <svg viewBox="0 0 64 64" fill="none"><path d="M14 38 Q14 54 32 54 Q50 54 50 38 L46 24 Q32 20 18 24Z" stroke="currentColor" strokeWidth="2.2"/><path d="M26 38 Q32 44 38 38" stroke="currentColor" strokeWidth="2"/></svg>,
  'Indian / Halal':         <svg viewBox="0 0 64 64" fill="none"><path d="M32 10 L38 26 L54 26 L42 36 L46 52 L32 42 L18 52 L22 36 L10 26 L26 26Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/></svg>,
  'Indian / Tandoori':      <svg viewBox="0 0 64 64" fill="none"><path d="M20 52 L18 28 Q32 16 46 28 L44 52Z" stroke="currentColor" strokeWidth="2.2"/><path d="M28 14 Q30 8 32 14 Q34 8 36 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'Thai':                   <svg viewBox="0 0 64 64" fill="none"><path d="M32 10 Q44 16 46 28 Q48 42 32 52 Q16 42 18 28 Q20 16 32 10Z" stroke="currentColor" strokeWidth="2.2"/><path d="M32 18 Q40 22 40 32 Q40 42 32 46 Q24 42 24 32 Q24 22 32 18Z" stroke="currentColor" strokeWidth="2"/></svg>,
  'Thai / Seafood':         <svg viewBox="0 0 64 64" fill="none"><path d="M10 32 Q22 14 32 18 Q42 14 54 32 Q42 50 32 46 Q22 50 10 32Z" stroke="currentColor" strokeWidth="2.2"/><circle cx="22" cy="30" r="3" stroke="currentColor" strokeWidth="2"/></svg>,
  'Thai / Fusion':          <svg viewBox="0 0 64 64" fill="none"><path d="M32 10 Q48 20 48 36 Q48 50 32 54 Q16 50 16 36 Q16 20 32 10Z" stroke="currentColor" strokeWidth="2.2"/><path d="M24 36 Q32 28 40 36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'German':                 <svg viewBox="0 0 64 64" fill="none"><rect x="12" y="28" width="40" height="20" rx="10" stroke="currentColor" strokeWidth="2.2"/><path d="M20 28 V20 Q20 12 28 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M36 12 Q44 12 44 20 V28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'French':                 <svg viewBox="0 0 64 64" fill="none"><path d="M20 52 Q20 32 32 12 Q44 32 44 52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M22 36 Q32 30 42 36" stroke="currentColor" strokeWidth="2"/><path d="M20 52 h24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'French / Japanese':      <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.2"/><path d="M22 22 L42 42M42 22 L22 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'Modern French':          <svg viewBox="0 0 64 64" fill="none"><path d="M18 52 V30 L32 10 L46 30 V52" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M18 38 h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'French / European':      <svg viewBox="0 0 64 64" fill="none"><path d="M22 52 V22 Q22 10 32 10 Q42 10 42 22 V52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M22 34 h20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'French / International': <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.2"/><path d="M10 32 h44M32 10 v44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'Italian':                <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.2"/><path d="M12 32 h40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M32 12 Q20 24 20 32 Q20 40 32 52 Q44 40 44 32 Q44 24 32 12Z" stroke="currentColor" strokeWidth="2"/></svg>,
  'Mexican':                <svg viewBox="0 0 64 64" fill="none"><path d="M10 46 Q10 26 32 16 Q54 26 54 46Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M10 46 h44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'American':               <svg viewBox="0 0 64 64" fill="none"><rect x="12" y="30" width="40" height="20" rx="10" stroke="currentColor" strokeWidth="2.2"/><path d="M12 30 Q12 18 32 18 Q52 18 52 30" stroke="currentColor" strokeWidth="2.2"/><path d="M12 38 h40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  'Irish':                  <svg viewBox="0 0 64 64" fill="none"><rect x="18" y="14" width="16" height="36" rx="8" stroke="currentColor" strokeWidth="2.2"/><path d="M34 28 Q44 22 46 32 Q48 42 34 42" stroke="currentColor" strokeWidth="2.2"/></svg>,
  'Asian / Western':        <svg viewBox="0 0 64 64" fill="none"><path d="M14 20 v24M18 20 v24M22 28 h-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M34 20 Q34 32 42 32 Q50 32 50 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  'Modern / Fusion':        <svg viewBox="0 0 64 64" fill="none"><polygon points="32,10 52,42 12,42" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><circle cx="32" cy="28" r="6" stroke="currentColor" strokeWidth="2"/></svg>,
  default:                  <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.2"/><path d="M20 32 h24M32 20 v24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>,
}
 
export default function RestaurantCard({ restaurant: r, onBook, distBadge }) {
  const photo = PHOTOS[r.photo] || Object.values(PHOTOS)[0]
  const icon  = ICONS[r.cuisine] || ICONS.default
 
  return (
    <div className={styles.card} onClick={() => onBook(r)}>
      <div className={styles.thumb} style={{ backgroundImage: `url(${photo})` }}>
        <div className={styles.overlay} />
        <span className={`${styles.badge} ${r.veg ? styles.veg : styles.nveg}`}>{r.veg ? 'Veg' : 'Non-Veg'}</span>
        <div className={styles.rating}>&#9733; {r.rating.toFixed(1)}</div>
        {distBadge && <div className={styles.distBadge}>{distBadge}</div>}
      </div>
      <div className={styles.body}>
        <div className={styles.iconWrap}>{icon}</div>
        <div className={styles.name}>{r.name}</div>
        <div className={styles.cui}>{r.cuisine}</div>
        <div className={styles.loc}>&#9656; {r.city}</div>
        <div className={styles.price}>{r.price}</div>
      </div>
      <div className={styles.foot}>
        <a className={styles.mapLink} href={r.map} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>&#9656; Map</a>
        <button className={styles.bookBtn} onClick={e => { e.stopPropagation(); onBook(r) }}>Reserve</button>
      </div>
    </div>
  )
}