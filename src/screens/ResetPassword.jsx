import Card from '../components/Card'
import Logo from '../components/Logo'
import IconBadge from '../components/IconBadge'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function ResetPasswordDefault({ onSubmit, onBack }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Reset your password</h4>
          <p>Enter a new password for your account.</p>
        </div>
        <TextInput label="New Password" type="password" placeholder="Enter new password" />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm new password" />
        <Button onClick={onSubmit}>Reset Password</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ResetPasswordWeakPassword({ onSubmit }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Reset your password</h4>
          <p>Enter a new password for your account.</p>
        </div>
        <TextInput
          label="New Password"
          type="password"
          placeholder="Enter new password"
          error="Password must be at least 8 characters, include uppercase, number and symbol"
        />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm new password" />
        <Button onClick={onSubmit}>Reset Password</Button>
      </Card>
    </div>
  )
}

export function ResetPasswordMismatch({ onSubmit }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Reset your password</h4>
          <p>Enter a new password for your account.</p>
        </div>
        <TextInput label="New Password" type="password" placeholder="Enter new password" />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm new password" error="Passwords do not match" />
        <Button onClick={onSubmit}>Reset Password</Button>
      </Card>
    </div>
  )
}

export function ResetPasswordLinkExpired({ onRequest, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="alert" color="amber" />
        <div className="title-block title-block--center">
          <h4>Link expired</h4>
          <p>This reset link has expired.</p>
        </div>
        <MessageBar type="warning">
          Reset links are only valid for 1 hour. Please request a new one.
        </MessageBar>
        <Button onClick={onRequest}>Request New Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ResetPasswordLinkAlreadyUsed({ onRequest, onBack }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="cancelled" color="red" />
        <div className="title-block title-block--center">
          <h4>Link already used</h4>
          <p>This reset link has already been used.</p>
        </div>
        <MessageBar type="error">
          Each reset link can only be used once. Please request a new one.
        </MessageBar>
        <Button onClick={onRequest}>Request New Link</Button>
        <Link onClick={onBack}>Back to Sign In</Link>
      </Card>
    </div>
  )
}

export function ResetPasswordSuccess({ onSignIn }) {
  return (
    <div className="screen">
      <Card>
        <IconBadge icon="task-check" color="green" />
        <div className="title-block title-block--center">
          <h4>Password reset!</h4>
          <p>Your password has been updated successfully.</p>
        </div>
        <MessageBar type="success">
          You can now sign in with your new password.
        </MessageBar>
        <Button onClick={onSignIn}>Back to Sign In</Button>
      </Card>
    </div>
  )
}
