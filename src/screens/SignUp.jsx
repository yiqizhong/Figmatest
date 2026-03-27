import Card from '../components/Card'
import Logo from '../components/Logo'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import MessageBar from '../components/MessageBar'
import Link from '../components/Link'
import './Screen.css'

export function SignUpDefault({ onSubmit, onSignIn }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Create an account</h4>
          <p>Join us today. It's free.</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <TextInput label="Password" type="password" placeholder="Create a password" />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm your password" />
        <Button onClick={onSubmit}>Create Account</Button>
        <p className="helper-text">
          Already have an account? <Link onClick={onSignIn}>Sign in</Link>
        </p>
      </Card>
    </div>
  )
}

export function SignUpEmailExists({ onSubmit, onSignIn }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Create an account</h4>
          <p>Join us today. It's free.</p>
        </div>
        <MessageBar type="error">
          An account with this email already exists.
        </MessageBar>
        <TextInput label="Email" type="email" placeholder="Enter your email" error="Email already in use" />
        <TextInput label="Password" type="password" placeholder="Create a password" />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm your password" />
        <Button onClick={onSubmit}>Create Account</Button>
        <p className="helper-text">
          Already have an account? <Link onClick={onSignIn}>Sign in</Link>
        </p>
      </Card>
    </div>
  )
}

export function SignUpWeakPassword({ onSubmit }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Create an account</h4>
          <p>Join us today. It's free.</p>
        </div>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <TextInput
          label="Password"
          type="password"
          placeholder="Create a password"
          error="Password must be at least 8 characters with uppercase, number and symbol"
        />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm your password" />
        <Button onClick={onSubmit}>Create Account</Button>
      </Card>
    </div>
  )
}

export function SignUpNetworkError({ onSubmit }) {
  return (
    <div className="screen">
      <Card>
        <Logo />
        <div className="title-block">
          <h4>Create an account</h4>
          <p>Join us today. It's free.</p>
        </div>
        <MessageBar type="error">
          Something went wrong. Please check your connection and try again.
        </MessageBar>
        <TextInput label="Email" type="email" placeholder="Enter your email" />
        <TextInput label="Password" type="password" placeholder="Create a password" />
        <TextInput label="Confirm Password" type="password" placeholder="Confirm your password" />
        <Button onClick={onSubmit}>Try Again</Button>
      </Card>
    </div>
  )
}
