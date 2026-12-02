import './Text.css'

const TODO = /(\[TODO:[^\]]*\])/

// Renders copy and highlights any "[TODO: ...]" placeholder so it's easy to spot before launch.
export default function Text({ children }) {
  if (typeof children !== 'string') return children
  return children
    .split(TODO)
    .map((part, i) => (TODO.test(part) ? <mark key={i} className="todo">{part}</mark> : part))
}
