import React from 'react'
import SubHeader from '../SubHeader/SubHeader'
import './Backendinfo.css';

const GITHUB_CATEGORY_REPO = 'https://github.com/devtorohit/zyla-ecommerce.git';
const pillars = [
  {
    tag: '01 · Cache-Miss Lock',
    title: 'Distributed Lock Across Servers',
    detail:
      'On a cache miss for category data, multiple server instances coordinate through Redis so only the lock holder rebuilds the entry instead of every node hitting the database at once.',
  },
  {
    tag: '02 · Ownership Safety',
    title: 'Atomic Lua Lock Release',
    detail:
      'Releases locks with a Redis Lua script that verifies the caller token before deleting the key, preventing one server from accidentally releasing another server’s lock after expiry.',
  },
  {
    tag: '03 · Data & API Flow',
    title: 'Category Tree & CRUD APIs',
    detail:
      'Lives inside the same Category Management module as the UI—handling parent/child hierarchy, filters, create/edit/delete flows, and consistent backend responses.',
  },
  {
    tag: '04 · Failure Handling',
    title: 'TTL Bounds & Retry Tradeoffs',
    detail:
      'Uses expiring lock keys so a crashed instance cannot deadlock other servers forever, paired with bounded retries/fallbacks when Redis is slow or contended.',
  },
];

const capsules = [
  'Node.js',
  'MongoDB',
  'Redis Locks',
  'Lua Scripts',
  'Cache-Miss Guard',
  'Category API',
];
const Backendinfo = () => {
  return (
    <div className="be-shell">
      <SubHeader />
      <main className="be-main">
        <section className="be-left" aria-labelledby="be-heading">
          <span className="be-kicker">Backend Architecture · Category Managmnet Module</span>
          <h1 id="be-heading" className="be-title">
            Same API.
            <br />
            Real Systems Tradeoffs.
          </h1>
          <p className="be-lead">
            My backend work isn&apos;t separated into toy demos—it powers the
            Category Management module end to end, pairing MongoDB hierarchy
            operations with Redis coordination.
          </p>

          <div className="be-actions">
            <a
              href={GITHUB_CATEGORY_REPO}
              target="_blank"
              rel="noreferrer"
              className="be-github-capsule"
            >
              <span>Category Module on GitHub</span>
              <i className="ri-arrow-right-up-line" aria-hidden="true" />
            </a>
          </div>

          <ul className="be-capsules" aria-label="Backend stack">
            {capsules.map((item) => (
              <li key={item} className="be-capsule">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="be-right" aria-label="Engineering pillars">
          {pillars.map((pillar) => (
            <article key={pillar.tag} className="be-card">
              <span className="be-tag">{pillar.tag}</span>
              <h2 className="be-card-title">{pillar.title}</h2>
              <p className="be-card-text">{pillar.detail}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default Backendinfo