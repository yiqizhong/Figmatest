import Card from '../components/Card'
import IconBadge from '../components/IconBadge'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function SessionExpired({ onSignIn, onSwitch }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="clock" color="blue" />
        <div className="title-block title-block--center">
          <h4>Session expired</h4>
          <p>Your session has timed out for security.</p>
        </div>
        <MessageBar type="warning">
          Please sign in again to continue.
        </MessageBar>
        <TextInput label="Password" type="password" placeholder="Enter your password" />
        <Button onClick={onSignIn}>Sign In Again</Button>
        <Link onClick={onSwitch}>Sign in with different account</Link>
      </Card>
    </div>
  )
}

export function SessionAccountSuspended({ onContact, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="cancelled" color="red" />
        <div className="title-block title-block--center">
          <h4>Account suspended</h4>
          <p>Your account has been suspended.</p>
        </div>
        <MessageBar type="error">
          Your account has been suspended due to a policy violation. Contact support for assistance.
        </MessageBar>
        <Button onClick={onContact}>Contact Support</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}
