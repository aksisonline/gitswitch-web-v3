'use client'
import { useState } from 'react'

const METHODS = [
  { label: 'homebrew', note: 'macOS · Linux · recommended', cmd: 'brew install aksisonline/tap/gitswitch' },
  { label: 'curl', note: 'macOS · Linux · WSL', cmd: 'curl -fsSL https://get.gitswitch.dev | bash' },
  { label: 'go install', note: 'any platform · requires go 1.22+', cmd: 'go install github.com/aksisonline/gitswitch@latest' },
  {
    label: 'windows',
    note: 'PowerShell',
    cmd: 'irm https://get.gitswitch.dev/install.ps1 | iex',
  },
  {
    label: 'agent',
    note: 'paste into Claude Code, Codex, etc.',
    cmd: 'set up gitswitch for me: https://get.gitswitch.dev',
    prompt: '>',
  },
]

function InstallRow({ label, note, cmd, prompt = '$' }: { label: string; note: string; cmd: string; prompt?: string }) {
  const [copied, setCopied] = useState(false)
  const isLink = cmd.startsWith('http')

  function copy() {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className="install-row">
      <div className="install-row-meta">
        <span className="install-row-label">{label}</span>
        <span className="install-row-note">{note}</span>
      </div>
      <div className="install-row-cmd">
        {isLink ? (
          <a href={cmd} target="_blank" rel="noreferrer" className="install-row-link">
            ↗ github.com/aksisonline/gitswitch/releases/latest
          </a>
        ) : (
          <>
            <span className="hi-prompt">{prompt}</span>
            <code className="hi-code">{cmd}</code>
            <button className={`hi-copy${copied ? ' copied' : ''}`} onClick={copy} aria-label="Copy">
              {copied ? '✓' : 'copy'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function InstallList() {
  return (
    <div className="install-list">
      {METHODS.map((m) => <InstallRow key={m.label} {...m} />)}
    </div>
  )
}
