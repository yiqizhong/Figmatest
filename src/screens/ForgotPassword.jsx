import Card from '../components/Card'
import Logo from '../components/Logo'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function ForgotPasswordDefault({ onSubmit, onBack }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Forgot your password?</h4>
          <p>Enter your email and we'll send you a reset link.</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <Button onClick={onSubmit}>Send Reset Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ForgotPasswordEmailNotFound({ onSubmit, onBack }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Forgot your password?</h4>
          <p>Enter your email and we'll send you a reset link.</p>
        </div>
        <MessageBar type="error">
          No account found with this email address.
        </MessageBar>
        <TextInput label="Email" type="email" placeholder="Enter your email" error="Email not found" />
        <Button onClick={onSubmit}>Send Reset Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ForgotPasswordInvalidEmail({ onSubmit, onBack }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Forgot your password?</h4>
          <p>Enter your email and we'll send you a reset link.</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" error="Please enter a valid email address" />
        <Button onClick={onSubmit}>Send Reset Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ForgotPasswordRateLimited({ onBack }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Too many requests</h4>
          <p>Please wait before requesting another reset link.</p>
        </div>
        <MessageBar type="warning">
          You've requested too many reset links. Please wait 15 minutes before trying again.
        </MessageBar>
        <Button disabled>Send Reset Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}
