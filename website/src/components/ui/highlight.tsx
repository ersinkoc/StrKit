import type { ReactNode } from 'react'

const keywords = ['import', 'from', 'const', 'let', 'var', 'function', 'return']

/** Minimal single-line syntax highlighter for the code samples on this site. */
export function highlightLine(line: string): ReactNode[] {
  const parts: ReactNode[] = []
  let key = 0
  let currentIndex = 0

  while (currentIndex < line.length) {
    let matched = false

    for (const keyword of keywords) {
      if (
        line.slice(currentIndex).startsWith(keyword) &&
        (currentIndex === 0 || /\s/.test(line[currentIndex - 1])) &&
        (currentIndex + keyword.length === line.length ||
          /[\s{(;]/.test(line[currentIndex + keyword.length]))
      ) {
        parts.push(<span key={key++} className="token-keyword">{keyword}</span>)
        currentIndex += keyword.length
        matched = true
        break
      }
    }

    if (matched) continue

    if (line[currentIndex] === "'" || line[currentIndex] === '"') {
      const quote = line[currentIndex]
      let end = currentIndex + 1
      while (end < line.length && line[end] !== quote) {
        if (line[end] === '\\') end++
        end++
      }
      end++
      parts.push(<span key={key++} className="token-string">{line.slice(currentIndex, end)}</span>)
      currentIndex = end
      continue
    }

    if (line.slice(currentIndex, currentIndex + 2) === '//' || (line[currentIndex] === '#' && currentIndex === 0)) {
      parts.push(<span key={key++} className="token-comment">{line.slice(currentIndex)}</span>)
      break
    }

    const funcMatch = line.slice(currentIndex).match(/^(\w+)\(/)
    if (funcMatch && !keywords.includes(funcMatch[1])) {
      parts.push(<span key={key++} className="token-function">{funcMatch[1]}</span>)
      currentIndex += funcMatch[1].length
      continue
    }

    const wordMatch = line.slice(currentIndex).match(/^[A-Za-z_$][\w$]*/)
    if (wordMatch) {
      parts.push(wordMatch[0])
      currentIndex += wordMatch[0].length
      continue
    }

    const numMatch = line.slice(currentIndex).match(/^\d+(\.\d+)?/)
    if (numMatch) {
      parts.push(<span key={key++} className="token-number">{numMatch[0]}</span>)
      currentIndex += numMatch[0].length
      continue
    }

    parts.push(line[currentIndex])
    currentIndex++
  }

  return parts
}

/** Renders a multi-line code string with highlighting (contents of a <code> element). */
export function HighlightedCode({ code }: { code: string }) {
  const lines = code.split('\n')
  return (
    <code>
      {lines.map((line, i) => (
        <span key={i}>
          {highlightLine(line)}
          {i < lines.length - 1 && '\n'}
        </span>
      ))}
    </code>
  )
}
