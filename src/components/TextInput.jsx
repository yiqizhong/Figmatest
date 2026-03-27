import './TextInput.css'

export default function TextInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  helperText,
}) {
  return (
    <div className={`dds2-input-wrap${error ? ' dds2-input-wrap--error' : ''}`}>
      {label && <label className="dds2-input-label">{label}</label>}
      <input
        className="dds2-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {(error || helperText) && (
        <span className={`dds2-input-helper${error ? ' dds2-input-helper--error' : ''}`}>
          {error || helperText}
        </span>
      )}
    </div>
  )
}
