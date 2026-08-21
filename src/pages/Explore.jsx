import React, { useState, useMemo } from 'react'
import Header from './components/Header'
import NearYouStrip from './components/NearYouStrip'
import RestaurantCard from './components/RestaurantCard'
import BookingModal from './components/BookingModal'
import { ALL_RESTAURANTS, CUISINES, CITIES } from '../data/restaurants'
import styles from './Explore.module.css'
 
const TABS = ['All', 'Indian', 'International']
 
export default function Explore() {
  const [city,       setCity]       = useState('All')
  const [tab,        setTab]        = useState('All')
  const [cuisine,    setCuisine]    = useState('All')
  const [query,      setQuery]      = useState('')
  const [selected,   setSelected]   = useState(null)  // restaurant to book
 
  // Filtered restaurants
  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return ALL_RESTAURANTS.filter(r => {
      const matchCity    = city    === 'All' || r.city === city
      const matchTab     = tab     === 'All' || r.cat  === tab
      const matchCuisine = cuisine === 'All' || r.cuisine === cuisine
      const matchQuery   = !q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q) || r.city.toLowerCase().includes(q)
      return matchCity && matchTab && matchCuisine && matchQuery
    })
  }, [city, tab, cuisine, query])
 
  return (
    <div className={styles.page}>
      <Header />
 
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>Thailand</div>
          <h1 className={styles.heroTitle}>
            Dine like you<br /><em>belong here</em>
          </h1>
          <p className={styles.heroSub}>
            Reserve a table at the finest restaurants across Thailand — instantly
          </p>
          <div className={styles.searchRow}>
            <div className={styles.searchBar}>
              <input
                type="text"
                placeholder="Search restaurant, cuisine, city…"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <button aria-label="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </div>
            <select
              className={styles.citySelect}
              value={city}
              onChange={e => setCity(e.target.value)}
              aria-label="Filter by city"
            >
              {CITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
            </select>
          </div>
        </div>
      </section>
 
      {/* ── NEAR YOU STRIP ── */}
      <NearYouStrip onBook={setSelected} />
 
      {/* ── CUISINE PILLS ── */}
      <div className={styles.pills}>
        {CUISINES.map(c => (
          <button
            key={c}
            className={`${styles.pill} ${cuisine === c ? styles.pillOn : ''}`}
            onClick={() => setCuisine(c)}
          >
            {c}
          </button>
        ))}
      </div>
 
      {/* ── CATEGORY TABS ── */}
      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t}
            className={`${styles.tabBtn} ${tab === t ? styles.tabOn : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'International' ? 'Thai & International' : t}
          </button>
        ))}
      </div>
 
      {/* ── GRID ── */}
      <div className={styles.main}>
        <div className={styles.secLabel}>
          {filtered.length} Restaurant{filtered.length !== 1 ? 's' : ''}
        </div>
 
        {filtered.length === 0 ? (
          <div className={styles.empty}>No restaurants match your search.</div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(r => (
              <RestaurantCard key={r.id} restaurant={r} onBook={setSelected} />
            ))}
          </div>
        )}
      </div>
 
      {/* ── BOOKING MODAL ── */}
      {selected && (
        <BookingModal
          restaurant={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}