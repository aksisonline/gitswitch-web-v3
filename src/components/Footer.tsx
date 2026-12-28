'use client'
import { Link } from '@tanstack/react-router'
import { VERSION } from '../generated/meta'
import BuyMeACoffeeButton from './BuyMeACoffeeButton'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="footer-brand">
            <span className="prompt">$</span> gitswitch{' '}
            <span className="star">✦</span>
          </div>
          <p className="footer-tag">
            Run multiple GitHub accounts in parallel. Keep the right identity
            with every repo.
          </p>
          <p className="footer-meta">
            <span>{VERSION}</span> · Apache-2.0 · made by{' '}
            <a href="https://abhiramkanna.com" target="_blank" rel="noreferrer">
              Abhiram Kanna
            </a>
          </p>
          <div className="footer-badges">
            <a
              href="https://nicklaunches.com/products/gitswitch/?utm_source=gitswitch.dev&utm_medium=badge&utm_campaign=featured"
              target="_blank"
              rel="noopener"
              className="footer-badge"
            >
              <img
                src="https://nicklaunches.com/badges/featured-dark.png"
                alt="gitswitch on Nick Launches"
                width={150}
                height={34}
                loading="lazy"
              />
            </a>
            <a
              href="https://www.producthunt.com/products/gitswitch-2?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-gitswitch-2"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-badge"
            >
              <img
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1219704&theme=neutral&t=1792475667281"
                alt="gitswitch on Product Hunt"
                width={250}
                height={54}
                loading="lazy"
              />
            </a>
            <a
              href="https://www.opensourcealternatives.to"
              target="_blank"
              rel="noopener"
              className="footer-badge footer-badge-wide"
            >
              <img
                src="https://www.opensourcealternatives.to/badge-osa.svg"
                alt="As seen on Open Source Alternatives"
                width={378}
                height={28}
                loading="lazy"
              />
            </a>
            <BuyMeACoffeeButton />
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h3>docs</h3>
            <Link to="/docs/$" params={{ _splat: 'get-started/intro' }}>
              introduction
            </Link>
            <Link to="/docs/$" params={{ _splat: 'get-started/installation' }}>
              installation
            </Link>
            <Link to="/docs/$" params={{ _splat: 'cli/commands' }}>
              cli reference
            </Link>
          </div>
          <div>
            <h3>project</h3>
            <a
              href="https://github.com/aksisonline/gitswitch"
              target="_blank"
              rel="noreferrer"
            >
              github
            </a>
            <a
              href="https://github.com/aksisonline/gitswitch/releases"
              target="_blank"
              rel="noreferrer"
            >
              changelog
            </a>
            <Link to="/privacy">privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
