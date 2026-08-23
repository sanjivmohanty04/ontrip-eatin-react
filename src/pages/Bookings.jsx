import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBookings } from '../hooks/useBookings'
import { ALL_RESTAURANTS } from '../data/restaurants'
import Header from './components/Header'
import styles from './Bookings.module.css'

const PICKUP_COUPON  = 'LOVEONTRIP'
const PICKUP_MESSAGE = "Congrats! You have received free 2-way pickup and return pickup from your hotel to this restaurant. Our team will reach you out for further details."

function isPickupCoupon(code) {
  return (code || '').trim().toUpperCase() === PICKUP_COUPON
}

function getMapLink(restaurantName) {
  const r = ALL_RESTAURANTS.find(x => x.name === restaurantName)
  return r ? r.map : `https://maps.google.com/?q=${encodeURIComponent(restaurantName)}`
}

export default function Bookings() {
  const { user }                                    = useAuth()
  const { bookings, loading, error, fetchBookings } = useBookings()
  const navigate                                    = useNavigate()

  useEffect(() => {
    if (user?.email) fetchBookings(user.email)
  }, [user])

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.main}>

        <div className={styles.heading}>
          <div className={styles.title}>My Reservations</div>
          <div className={styles.sub}>Signed in as {user?.email}</div>
        </div>

        <div className={styles.toolbar}>
          <button className={styles.refreshBtn} onClick={() => fetchBookings(user?.email)} disabled={loading}>
            &#8635; {loading ? 'Loading…' : 'Refresh'}
          </button>
          {!loading && !error && bookings.length > 0 && (
            <span className={styles.count}>{bookings.length} reservation{bookings.length !== 1 ? 's' : ''}</span>
          )}
        </div>

        {loading && <div className={styles.loadingMsg}>Retrieving your reservations…</div>}

        {error && !loading && <div className={styles.errorBox}>&#9888; {error}</div>}

        {!loading && !error && bookings.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>◇</div>
            <div className={styles.emptyTitle}>No Reservations Yet</div>
            <div className={styles.emptySub}>Explore restaurants and make your first booking.</div>
            <button className={styles.exploreBtn} onClick={() => navigate('/')}>Explore Restaurants</button>
          </div>
        )}

        {!loading && bookings.map((b, i) => (
          <div key={b.ref || i} className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.ref}>{b.ref}</span>
              <span className={styles.status}>&#10003; Confirmed</span>
            </div>
            <div className={styles.restName}>{b.restaurant}</div>
            <div className={styles.restMeta}>{b.cuisine} &bull; {b.city}</div>
            <div className={styles.details}>
              <div className={styles.detail}><div className={styles.detailLabel}>Date</div><div className={styles.detailVal}>{b.date}</div></div>
              <div className={styles.detail}><div className={styles.detailLabel}>Time</div><div className={styles.detailVal}>{b.time}</div></div>
              <div className={styles.detail}><div className={styles.detailLabel}>Guests</div><div className={styles.detailVal}>{b.guests}</div></div>
              {b.occasion && <div className={styles.detail}><div className={styles.detailLabel}>Occasion</div><div className={styles.detailVal}>{b.occasion}</div></div>}
              {b.requests && <div className={styles.detail}><div className={styles.detailLabel}>Requests</div><div className={styles.detailVal}>{b.requests}</div></div>}
              {b.bookingId && <div className={styles.detail}><div className={styles.detailLabel}>Booking ID</div><div className={styles.detailVal}>{b.bookingId}</div></div>}
              {b.coupon && <div className={styles.detail}><div className={styles.detailLabel}>Referral Coupon</div><div className={styles.detailVal}>{b.coupon}</div></div>}
              <div className={styles.detail}><div className={styles.detailLabel}>Price</div><div className={styles.detailVal}>{b.price}</div></div>
            </div>
            {isPickupCoupon(b.coupon) && (
              <div className={styles.perkBanner}>
                <div className={styles.perkIcon}>&#128663;</div>
                <div className={styles.perkText}>{PICKUP_MESSAGE}</div>
              </div>
            )}
            <a className={styles.mapLink} href={getMapLink(b.restaurant)} target="_blank" rel="noreferrer">&#9656; View on Google Maps</a>
          </div>
        ))}

      </div>
    </div>
  )
}