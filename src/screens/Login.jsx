import Card from '../components/Card'
import Logo from '../components/Logo'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function LoginDefault({ onSubmit, onForgotPassword, onSignUp }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Welcome back</h4>
          <p>Sign in to your account to continue</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <TextInput label="Password" type="password" placeholder="Enter your password" />
        <div className="row row--end">
          <Link onClick={onForgotPassword}>Forgot password?</Link>
        </div>
        <Button onClick={onSubmit}>Sign In</Button>
        <p className="helper-text">
          Don't have an account? <Link onClick={onSignUp}>Sign up</Link>
        </p>
      </Card>
    </div>
  )
}

export function LoginWrongCredentials({ onSubmit, onForgotPassword }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Welcome back</h4>
          <p>Sign in to your account to continue</p>
        </div>
        <MessageBar type="error" onClose={() => {}}>
          Incorrect email or password. Please try again.
        </MessageBar>
        <TextInput label="Email" type="email" placeholder="Enter your email" error="Invalid credentials" />
        <TextInput label="Password" type="password" placeholder="Enter your password" error="Invalid credentials" />
        <div className="row row--end">
          <Link onClick={onForgotPassword}>Forgot password?</Link>
        </div>
        <Button onClick={onSubmit}>Sign In</Button>
      </Card>
    </div>
  )
}

export function LoginEmptyFields({ onSubmit }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Welcome back</h4>
          <p>Sign in to your account to continue</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" error="Email is required" />
        <TextInput label="Password" type="password" placeholder="Enter your password" error="Password is required" />
        <Button onClick={onSubmit}>Sign In</Button>
      </Card>
    </div>
  )
}

export function LoginAccountLocked() {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Account locked</h4>
          <p>Too many failed login attempts</p>
        </div>
        <MessageBar type="error">
          Your account has been temporarily locked for security reasons.
        </MessageBar>
        <div className="countdown-box">
          <span className="countdown-label">Try again in</span>
          <span className="countdown-timer">14:32</span>
        </div>
        <Button>Unlock via Email</Button>
        <Link>Contact Support</Link>
      </Card>
    </div>
  )
}

export function LoginUnverifiedEmail() {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Welcome back</h4>
          <p>Sign in to your account to continue</p>
        </div>
        <MessageBar type="warning">
          Please verify your email address before signing in.
        </MessageBar>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <TextInput label="Password" type="password" placeholder="Enter your password" />
        <Button>Sign In</Button>
        <Link>Resend verification email</Link>
      </Card>
    </div>
  )
}
