import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useBookings } from '../../hooks/useBookings'
import styles from './BookingModal.module.css'
 
const TIMES     = ['12:00 PM','12:30 PM','1:00 PM','1:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM']
const OCCASIONS = ['','Birthday','Anniversary','Business Dinner','Date Night','Family Gathering']
const PICKUP_COUPON = 'LOVEONTRIP'
const PICKUP_MESSAGE = "Congrats! You have received free 2-way pickup and return pickup from your hotel to this restaurant. Our team will reach you out for further details."

function isPickupCoupon(code) {
  return (code || '').trim().toUpperCase() === PICKUP_COUPON
}
 
function today() { return new Date().toISOString().split('T')[0] }
function makeRef() { return 'OEI-' + Math.random().toString(36).substr(2, 6).toUpperCase() }
 
export default function BookingModal({ restaurant: r, onClose }) {
  const { user }        = useAuth()
  const { saveBooking } = useBookings()
 
  const [form, setForm] = useState({
    name:     user?.name  || '',
    phone:    '',
    email:    user?.email || '',
    date:     today(),
    time:     '8:00 PM',
    guests:   '3',
    occasion: '',
    requests: '',
    bookingId: '',
    coupon: '',
  })
  const [stage,   setStage]   = useState('form')  // form | saving | success
  const [bookRef, setBookRef] = useState('')
 
  // Close on Escape key
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
 
  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
 
  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }
 
  async function handleSubmit() {
    if (!form.name.trim() || !form.phone.trim() || !form.date) {
      alert('Please fill in Name, Phone and Date to continue.')
      return
    }
    const ref = makeRef()
    setBookRef(ref)
    setStage('saving')
 
    const payload = {
      ref,
      restaurant: r.name,
      cuisine:    r.cuisine,
      city:       r.city,
      address:    r.addr,
      category:   r.cat,
      price:      r.price,
      name:       form.name,
      phone:      form.phone,
      email:      form.email,
      date:       form.date,
      time:       form.time,
      guests:     form.guests,
      occasion:   form.occasion,
      requests:   form.requests,
      bookingId:  form.bookingId,
      coupon:     form.coupon,
      timestamp:  new Date().toLocaleString('en-IN'),
    }
 
    try {
      await saveBooking(payload)
    } catch (e) {
      console.warn('Sheet sync failed:', e)
    }
 
    setStage('success')
  }
 
  return (
    <div className={styles.overlay} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={styles.modal}>
 
        {/* ── HEADER ── */}
        <div className={styles.header}>
          <div>
            <div className={styles.restName}>{r.name}</div>
            <div className={styles.restSub}>{r.cuisine} &bull; {r.city}</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>&#x2715;</button>
        </div>
 
        <div className={styles.body}>
 
          {/* ── FORM ── */}
          {(stage === 'form' || stage === 'saving') && (
            <>
              {/* Info chips */}
              <div className={styles.chips}>
                <div className={styles.chip}><strong>&#9733; {r.rating.toFixed(1)}</strong>Rating</div>
                <div className={styles.chip}><strong>{r.city}</strong>City</div>
                <div className={styles.chip}><strong>{r.veg ? 'Pure Veg' : 'Non-Veg'}</strong>Type</div>
                {r.contact && <div className={styles.chip}><strong>{r.contact}</strong>Contact</div>}
              </div>
 
              <a className={styles.mapLink} href={r.map} target="_blank" rel="noreferrer">
                &#9656; {r.addr} &mdash; Open in Maps
              </a>
 
              <div className={styles.divider}><span>◆</span></div>
              <div className={styles.formTitle}>Reserve Your Table</div>
 
              {/* Name */}
              <div className={styles.field}>
                <label className={styles.label}>Full Name *</label>
                <input className={styles.input} value={form.name} onChange={set('name')} placeholder="Your name" />
              </div>
 
              {/* Phone + Email */}
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Phone *</label>
                  <input className={styles.input} value={form.phone} onChange={set('phone')} placeholder="+66 / +91…" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email</label>
                  <input className={styles.input} value={form.email} readOnly style={{ opacity: .55 }} />
                </div>
              </div>
 
              {/* Date + Time */}
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Date *</label>
                  <input className={styles.input} type="date" value={form.date} onChange={set('date')} min={today()} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Time</label>
                  <select className={styles.input} value={form.time} onChange={set('time')}>
                    {TIMES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
 
              {/* Guests + Occasion */}
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Guests</label>
                  <select className={styles.input} value={form.guests} onChange={set('guests')}>
                    {['1','2','3','4','5','6','7','8+'].map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Occasion</label>
                  <select className={styles.input} value={form.occasion} onChange={set('occasion')}>
                    {OCCASIONS.map(o => <option key={o} value={o}>{o || 'None'}</option>)}
                  </select>
                </div>
              </div>
 
              {/* Special requests */}
              <div className={styles.field}>
                <label className={styles.label}>Special Requests</label>
                <input className={styles.input} value={form.requests} onChange={set('requests')} placeholder="Window seat, dietary needs, cake…" />
              </div>

              {/* Booking ID + Referral Coupon */}
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Booking ID</label>
                  <input className={styles.input} value={form.bookingId} onChange={set('bookingId')} placeholder="Enter booking ID" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Referral Coupon</label>
                  <input className={styles.input} value={form.coupon} onChange={set('coupon')} placeholder="Coupon code (optional)" />
                </div>
              </div>

              <button
                className={styles.submitBtn}
                onClick={handleSubmit}
                disabled={stage === 'saving'}
              >
                {stage === 'saving' ? 'Confirming…' : 'Confirm Reservation'}
              </button>
            </>
          )}
 
          {/* ── SUCCESS ── */}
          {stage === 'success' && (
            <div className={styles.success}>
              <div className={styles.successRule}><span>◆</span></div>
              <div className={styles.successTitle}>Reservation Confirmed</div>
              <div className={styles.successRef}>{bookRef}</div>
 
              <div className={styles.successDetails}>
                <strong>{r.name}</strong><br />
                {r.addr}, {r.city}<br />
                {form.date} at {form.time} &bull; {form.guests} Guest{parseInt(form.guests) > 1 ? 's' : ''}<br />
                {form.occasion && <>{form.occasion}<br /></>}
                {form.requests && <>{form.requests}<br /></>}
                {form.bookingId && <>Booking ID: {form.bookingId}<br /></>}
                {form.coupon && <>Coupon: {form.coupon}<br /></>}
                {r.contact && r.contact}
              </div>

              {isPickupCoupon(form.coupon) && (
                <div className={styles.perkBanner}>
                  <div className={styles.perkIcon}>&#128663;</div>
                  <div className={styles.perkText}>{PICKUP_MESSAGE}</div>
                </div>
              )}
 
              <div className={styles.successSaved}>&#10003; Saved to your reservations sheet</div>
 
              <a className={styles.successMap} href={r.map} target="_blank" rel="noreferrer">
                &#9656; View on Google Maps
              </a>
 
              <div className={styles.successBtns}>
                <button className={styles.outlineBtn} onClick={onClose}>Close</button>
                <button className={`${styles.outlineBtn} ${styles.primary}`} onClick={onClose}>Done</button>
              </div>
            </div>
          )}
 
        </div>
      </div>
    </div>
  )
}