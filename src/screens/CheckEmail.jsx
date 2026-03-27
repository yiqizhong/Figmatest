import Card from '../components/Card'
import IconBadge from '../components/IconBadge'
import Button from '../components/Button'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function CheckEmailDefault({ email = 'user@example.com', onResend, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="mail" color="blue" />
        <div className="title-block title-block--center">
          <h4>Check your email</h4>
          <p>We sent a password reset link to</p>
        </div>
        <strong className="email-highlight">{email}</strong>
        <Button>Open Email App</Button>
        <p className="helper-text">Didn't receive the email?</p>
        <Link onClick={onResend}>Click to resend</Link>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function CheckEmailResendCooldown({ email = 'user@example.com', onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="mail" color="blue" />
        <div className="title-block title-block--center">
          <h4>Check your email</h4>
          <p>We sent a password reset link to</p>
        </div>
        <strong className="email-highlight">{email}</strong>
        <MessageBar type="warning">
          Please wait before requesting another email. Try again in 2:00.
        </MessageBar>
        <Button disabled>Resend Email</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function CheckEmailResentSuccessfully({ email = 'user@example.com', onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="task-check" color="green" />
        <div className="title-block title-block--center">
          <h4>Email resent</h4>
          <p>A new reset link has been sent to</p>
        </div>
        <strong className="email-highlight">{email}</strong>
        <MessageBar type="success">
          Email sent successfully. Check your inbox.
        </MessageBar>
        <Button>Open Email App</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}
