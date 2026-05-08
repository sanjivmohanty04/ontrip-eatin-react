import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import styles from './SignIn.module.css'
 
function parseJwt(token) {
  const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  return JSON.parse(decodeURIComponent(atob(base64).split('').map(c =>
    '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
  ).join('')))
}
 
export default function SignIn() {
  const { signIn } = useAuth()
  const navigate   = useNavigate()
 
  function handleSuccess(response) {
    const payload = parseJwt(response.credential)
    signIn({ name: payload.name, email: payload.email, picture: payload.picture })
    navigate('/')
  }
 
  return (
    <div className={styles.screen}>
      <div className={styles.box}>
        {/* Logo */}
        <svg className={styles.logo} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" rx="16" fill="#3d5098"/>
          <path d="M20 58 Q50 90 80 58" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" fill="none"/>
          <circle cx="30" cy="34" r="9" fill="#f5a623"/>
          <path d="M60 30 Q72 22 84 30" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none"/>
        </svg>
 
        <div className={styles.appName}>OnTrip Eat-In</div>
        <div className={styles.tagline}>Thailand's Finest Tables</div>
 
        <div className={styles.headline}>Welcome Back</div>
        <div className={styles.sub}>
          Sign in to discover restaurants,<br />
          reserve tables &amp; track your bookings.
        </div>
 
        <div className={styles.btnWrap}>
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => alert('Sign-in failed. Please try again.')}
            width="300"
            shape="rectangular"
            theme="outline"
            text="signin_with"
          />
        </div>
 
        <div className={styles.divider}><span>◆</span></div>
        <div className={styles.terms}>
          By signing in you agree to our Terms of Service.<br />
          Your data is used solely to manage your reservations.
        </div>
      </div>
    </div>
  )
}
 