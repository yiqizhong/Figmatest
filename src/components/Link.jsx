import './Link.css'

export default function Link({ children, onClick }) {
  return (
    <button className="dds2-link" onClick={onClick} type="button">
      {children}
    </button>
  )
}
