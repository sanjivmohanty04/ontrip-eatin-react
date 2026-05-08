import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { CITIES } from '../../data/restaurants'
import styles from './Header.module.css'
 
export default function Header({ city, onCityChange }) {
  const { user, signOut } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
 
  const isExplore  = location.pathname === '/'
  const isBookings = location.pathname === '/bookings'
 
  useEffect(() => {
    function close(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
 
  function handleSignOut() {
    signOut()
    navigate('/signin')
  }
 
  return (
    <header className={styles.hdr}>
      {/* Logo */}
      <div className={styles.logoWrap}>
        <svg className={styles.logoSvg} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" rx="12" fill="#3d5098"/>
          <path d="M20 58 Q50 90 80 58" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" fill="none"/>
          <circle cx="30" cy="34" r="9" fill="#f5a623"/>
          <path d="M60 30 Q72 22 84 30" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none"/>
        </svg>
        <div>
          <span className={styles.name}>OnTrip Eat-In</span>
          <span className={styles.tag}>Thailand's Finest Tables</span>
        </div>
      </div>
 
      {/* Nav */}
      <nav className={styles.nav}>
        <button className={`${styles.navTab} ${isExplore  ? styles.on : ''}`} onClick={() => navigate('/')}>Explore</button>
        <button className={`${styles.navTab} ${isBookings ? styles.on : ''}`} onClick={() => navigate('/bookings')}>My Reservations</button>
      </nav>
 
      {/* Right */}
      <div className={styles.right}>
        {isExplore && onCityChange && (
          <select className={styles.citySel} value={city} onChange={e => onCityChange(e.target.value)}>
            {CITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
          </select>
        )}
        <div className={styles.userMenu} ref={menuRef}>
          <img className={styles.avatar} src={user?.picture} alt={user?.name} onClick={() => setOpen(o => !o)} />
          {open && (
            <div className={styles.dropdown}>
              <div className={styles.dropInfo}>
                <div className={styles.dropName}>{user?.name}</div>
                <div className={styles.dropEmail}>{user?.email}</div>
              </div>
              <button className={styles.dropBtn} onClick={() => { navigate('/bookings'); setOpen(false) }}>My Reservations</button>
              <button className={`${styles.dropBtn} ${styles.danger}`} onClick={handleSignOut}>Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
 