import Card from '../components/Card'
import IconBadge from '../components/IconBadge'
import Button from '../components/Button'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function VerifyEmailPending({ email = 'user@example.com', onResend, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="mail" color="blue" />
        <div className="title-block title-block--center">
          <h4>Verify your email</h4>
          <p>We sent a verification link to</p>
        </div>
        <strong className="email-highlight">{email}</strong>
        <p className="helper-text center">Click the link in the email to verify your account.</p>
        <Button>Open Email App</Button>
        <Link onClick={onResend}>Resend verification email</Link>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function VerifyEmailLinkExpired({ onResend, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="alert" color="amber" />
        <div className="title-block title-block--center">
          <h4>Link expired</h4>
          <p>Your verification link has expired.</p>
        </div>
        <MessageBar type="warning">
          Verification links expire after 24 hours. Please request a new one.
        </MessageBar>
        <Button onClick={onResend}>Resend Verification Email</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function VerifyEmailSuccess({ onSignIn }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="task-check" color="green" />
        <div className="title-block title-block--center">
          <h4>Email verified!</h4>
          <p>Your account is now active.</p>
        </div>
        <MessageBar type="success">
          Your email has been verified successfully.
        </MessageBar>
        <Button onClick={onSignIn}>Continue to Sign In</Button>
      </Card>
    </div>
  )
}
