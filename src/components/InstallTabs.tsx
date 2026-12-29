'use client'
import { useState } from 'react'

const TABS: Array<{ id: string; label: string; cmd: string; prompt?: string }> = [
  { id: 'brew', label: 'macOS / Linux', cmd: 'brew install aksisonline/tap/gitswitch' },
  {
    id: 'curl',
    label: 'curl',
    cmd: 'curl -fsSL https://get.gitswitch.dev | bash',
  },
  {
    id: 'windows',
    label: 'Windows',
    cmd: 'irm https://get.gitswitch.dev/install.ps1 | iex',
  },
  {
    id: 'agent',
    label: 'Agent',
    cmd: 'set up gitswitch for me: https://get.gitswitch.dev',
    prompt: '>',
  },
]

export default function InstallTabs() {
  const [active, setActive] = useState(TABS[0].id)
  const [copied, setCopied] = useState(false)
  const { cmd, prompt = '$' } = TABS.find((t) => t.id === active)!

  function copy() {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className="hero-install">
      <div className="hero-install-tabs">
        <div role="tablist" style={{ display: 'contents' }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              className={`hi-tab${active === t.id ? ' active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <a className="hi-tab hi-tab-link" href="#install">
          view all options →
        </a>
      </div>
      <div className="hero-install-body">
        {cmd.startsWith('http') ? (
          <a href={cmd} target="_blank" rel="noreferrer" className="install-row-link" style={{ flex: 1 }}>
            ↗ github.com/aksisonline/gitswitch/releases/latest
          </a>
        ) : (
          <>
            <span className="hi-prompt">{prompt}</span>
            <code className="hi-code">{cmd}</code>
            <button
              className={`hi-copy${copied ? ' copied' : ''}`}
              onClick={copy}
              aria-label="Copy install command"
            >
              {copied ? '✓' : 'copy'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}