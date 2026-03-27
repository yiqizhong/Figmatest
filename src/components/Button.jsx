import './Button.css'

export default function Button({ children, variant = 'primary', onClick, type = 'button', disabled = false }) {
  return (
    <button
      className={`dds2-btn dds2-btn--${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
