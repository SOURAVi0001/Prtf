import { brands } from '../lib/brands'

/** Official brand mark (Simple Icons) in its brand colour. */
export default function Brand({ name, size = 22, mono = false }) {
  if (name === 'shield') {
    return (
      <svg className="brand" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={mono ? 'currentColor' : '#FF8066'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Prompt Guards & RAG">
        <path d="M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.6 7.5-10.5V5.8L12 2.5Z" />
        <path d="m9.2 12.2 2 2 3.8-4.2" />
      </svg>
    )
  }
  if (name === 'judge') {
    return (
      <svg className="brand" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={mono ? 'currentColor' : '#FF8066'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="LLM-as-a-Judge">
        <path d="M12 3v18" />
        <path d="M5 7h14" />
        <path d="M8 21h8" />
        <path d="m5 7-2.5 5.5a2.5 2.5 0 0 0 5 0L5 7Z" />
        <path d="m19 7-2.5 5.5a2.5 2.5 0 0 0 5 0L19 7Z" />
      </svg>
    )
  }
  if (name === 'react') {
    return (
      <svg className="brand" width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" role="img" aria-label="React">
        <circle cx="0" cy="0" r="2.05" fill={mono ? 'currentColor' : '#61dafb'} />
        <g stroke={mono ? 'currentColor' : '#61dafb'} strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  }
  const b = brands[name]
  if (!b) return null
  return (
    <svg className="brand" width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={b.title}>
      <path d={b.path} fill={mono ? 'currentColor' : b.hex} />
    </svg>
  )
}
