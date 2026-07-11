import { useCallback, useEffect, useState } from 'react'
import quotes from './quotes'
import './App.css'

// A palette of moods. Each new quote gets a fresh accent color, echoing the
// original freeCodeCamp reference machine.
const PALETTE = [
  '#16a085',
  '#27ae60',
  '#2c3e50',
  '#f39c12',
  '#8e44ad',
  '#c0392b',
  '#2980b9',
  '#d35400',
  '#1abc9c',
  '#34495e',
  '#e74c3c',
  '#9b59b6',
]

function pickIndex(exclude, length) {
  if (length <= 1) return 0
  let i = Math.floor(Math.random() * length)
  // Avoid repeating the same quote twice in a row.
  while (i === exclude) {
    i = Math.floor(Math.random() * length)
  }
  return i
}

export default function App() {
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * quotes.length)
  )
  const [color, setColor] = useState(
    () => PALETTE[Math.floor(Math.random() * PALETTE.length)]
  )

  const quote = quotes[index]

  const newQuote = useCallback(() => {
    setIndex((prev) => pickIndex(prev, quotes.length))
    setColor((prev) => {
      const next = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      return next === prev ? PALETTE[(PALETTE.indexOf(prev) + 1) % PALETTE.length] : next
    })
  }, [])

  // Tint the page to match the active accent color.
  useEffect(() => {
    document.body.style.backgroundColor = color
    document.body.style.color = color
  }, [color])

  const tweetHref =
    'https://twitter.com/intent/tweet?hashtags=quotes&related=freecodecamp&text=' +
    encodeURIComponent(`"${quote.text}" ${quote.author}`)

  return (
    <div className="app" style={{ color }}>
      <div id="quote-box" className="quote-box">
        <div className="quote-content" style={{ color }}>
          <p id="text" className="text">
            <span className="quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            {quote.text}
          </p>
          <p id="author" className="author">
            &mdash; {quote.author}
          </p>
        </div>

        <div className="buttons">
          <a
            id="tweet-quote"
            className="button tweet"
            title="Tweet this quote"
            target="_blank"
            rel="noopener noreferrer"
            href={tweetHref}
            style={{ backgroundColor: color }}
          >
            {/* inline Twitter/X bird glyph */}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.6 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 14-7.503 14-14v-.611c.961-.689 1.8-1.56 2.46-2.548l-.047-.02z" />
            </svg>
            <span>Tweet</span>
          </a>

          <button
            id="new-quote"
            className="button new-quote"
            onClick={newQuote}
            style={{ backgroundColor: color }}
          >
            New quote
          </button>
        </div>
      </div>

      <footer className="footer">
        by <span>Mohammad</span>
      </footer>
    </div>
  )
}
