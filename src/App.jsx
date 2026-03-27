import { useState } from 'react'
import './App.css'

import { LoginDefault, LoginWrongCredentials, LoginEmptyFields, LoginAccountLocked, LoginUnverifiedEmail } from './screens/Login'
import { ForgotPasswordDefault, ForgotPasswordEmailNotFound, ForgotPasswordInvalidEmail, ForgotPasswordRateLimited } from './screens/ForgotPassword'
import { CheckEmailDefault, CheckEmailResendCooldown, CheckEmailResentSuccessfully } from './screens/CheckEmail'
import { ResetPasswordDefault, ResetPasswordWeakPassword, ResetPasswordMismatch, ResetPasswordLinkExpired, ResetPasswordLinkAlreadyUsed, ResetPasswordSuccess } from './screens/ResetPassword'
import { SignUpDefault, SignUpEmailExists, SignUpWeakPassword, SignUpNetworkError } from './screens/SignUp'
import { VerifyEmailPending, VerifyEmailLinkExpired, VerifyEmailSuccess } from './screens/VerifyEmail'
import { SessionExpired, SessionAccountSuspended } from './screens/Session'

const SCREENS = {
  // Login
  'login/default':            LoginDefault,
  'login/wrong-credentials':  LoginWrongCredentials,
  'login/empty-fields':       LoginEmptyFields,
  'login/account-locked':     LoginAccountLocked,
  'login/unverified-email':   LoginUnverifiedEmail,
  // Forgot Password
  'forgot/default':           ForgotPasswordDefault,
  'forgot/email-not-found':   ForgotPasswordEmailNotFound,
  'forgot/invalid-email':     ForgotPasswordInvalidEmail,
  'forgot/rate-limited':      ForgotPasswordRateLimited,
  // Check Email
  'check-email/default':      CheckEmailDefault,
  'check-email/cooldown':     CheckEmailResendCooldown,
  'check-email/resent':       CheckEmailResentSuccessfully,
  // Reset Password
  'reset/default':            ResetPasswordDefault,
  'reset/weak-password':      ResetPasswordWeakPassword,
  'reset/mismatch':           ResetPasswordMismatch,
  'reset/link-expired':       ResetPasswordLinkExpired,
  'reset/link-used':          ResetPasswordLinkAlreadyUsed,
  'reset/success':            ResetPasswordSuccess,
  // Sign Up
  'signup/default':           SignUpDefault,
  'signup/email-exists':      SignUpEmailExists,
  'signup/weak-password':     SignUpWeakPassword,
  'signup/network-error':     SignUpNetworkError,
  // Verify Email
  'verify/pending':           VerifyEmailPending,
  'verify/link-expired':      VerifyEmailLinkExpired,
  'verify/success':           VerifyEmailSuccess,
  // Session
  'session/expired':          SessionExpired,
  'session/suspended':        SessionAccountSuspended,
}

const GROUPS = [
  { label: 'Login', keys: ['login/default','login/wrong-credentials','login/empty-fields','login/account-locked','login/unverified-email'] },
  { label: 'Forgot Password', keys: ['forgot/default','forgot/email-not-found','forgot/invalid-email','forgot/rate-limited'] },
  { label: 'Check Email', keys: ['check-email/default','check-email/cooldown','check-email/resent'] },
  { label: 'Reset Password', keys: ['reset/default','reset/weak-password','reset/mismatch','reset/link-expired','reset/link-used','reset/success'] },
  { label: 'Sign Up', keys: ['signup/default','signup/email-exists','signup/weak-password','signup/network-error'] },
  { label: 'Verify Email', keys: ['verify/pending','verify/link-expired','verify/success'] },
  { label: 'Session', keys: ['session/expired','session/suspended'] },
]

const LABEL = k => k.split('/')[1].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())

export default function App() {
  const [current, setCurrent] = useState('login/default')
  const go = (key) => setCurrent(key)

  const Screen = SCREENS[current]

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav__logo">DDS2 Login Flow</div>
        {GROUPS.map(g => (
          <div key={g.label} className="nav__group">
            <div className="nav__group-label">{g.label}</div>
            {g.keys.map(k => (
              <button
                key={k}
                className={`nav__item${current === k ? ' nav__item--active' : ''}`}
                onClick={() => go(k)}
              >
                {LABEL(k)}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <main className="main">
        <Screen
          onSubmit={() => {}}
          onBack={() => go('login/default')}
          onSignIn={() => go('login/default')}
          onSignUp={() => go('signup/default')}
          onForgotPassword={() => go('forgot/default')}
          onRequest={() => go('forgot/default')}
          onResend={() => go('check-email/resent')}
          onContact={() => {}}
          onSwitch={() => go('login/default')}
        />
      </main>
    </div>
  )
}
