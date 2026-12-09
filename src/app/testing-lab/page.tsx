import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testing Lab",
  description:
    "Experiments from the PHORVA ecosystem, tried in the open. Starting with Holdings Sentinel, a Solana wallet monitoring bot.",
};

export default function TestingLab() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/">
          <span className="brand-mark"><img src="/logo.png" alt="PHORVA logo" /></span>
          <span>PHORVA<span className="brand-period">.</span></span>
        </a>
      </header>

      <section className="lab-hero section-wrap">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          PHORVA TESTING LAB
        </div>
        <h1>
          Experiments, <span className="gradient-text">tried in the open.</span>
        </h1>
        <p>
          The Testing Lab is where PHORVA experiments are put in front of real
          users for feedback. It is early, and this is the first entry.
        </p>
        <a className="text-link" href="/">← Back to PHORVA</a>
      </section>

      <section className="section-wrap">
        <article className="lab-entry">
          <div>
            <div className="product-card-top">
              <span>EXPERIMENT 01 / SUPERTEAM EARN</span>
              <span className="product-symbol">▲</span>
            </div>
            <div className="product-type">SOLANA WALLET MONITORING</div>
            <h2>Holdings Sentinel</h2>
            <p>
              An autonomous agent that watches the long-tail Solana tokens in
              any wallet, investigates incidents, and keeps verifiable
              evidence. Built for the Long Tail hackathon on Superteam Earn,
              run by CoinGecko API and Superteam, and tested live as a
              Telegram bot.
            </p>
            <div className="product-card-bottom">
              <span className="status-dot" />
              Live on Telegram
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="https://t.me/HoldingsSentinelBot" target="_blank" rel="noopener noreferrer">
                Open on Telegram <span>↗</span>
              </a>
              <a className="button button-secondary" href="https://github.com/shapirags27-cyber/holdings-sentinel" target="_blank" rel="noopener noreferrer">
                View on GitHub <span>→</span>
              </a>
            </div>
          </div>

          <ul className="lab-list">
            <li><code>/check &lt;address&gt;</code> gives an instant report with top positions, policy flags, and an investigation note with evidence IDs.</li>
            <li><code>/watch &lt;address&gt;</code> monitors a wallet every 15 minutes and alerts you when a policy breaks.</li>
            <li>An independent verifier rejects any number that is not in the fetched data. Missing data is reported as &quot;could not check&quot;, never estimated.</li>
            <li>Each note&apos;s hash is anchored on Solana, so anyone can verify it has not been edited since.</li>
            <li>Read-only: paste a public address. No sign-up, no private keys.</li>
            <li className="lab-limits">Notes are observations, not accusations. Liquidity-event coverage is limited to certain DEXes.</li>
          </ul>
        </article>
        <p className="lab-attribution">Market data by CoinGecko.</p>
      </section>
    </main>
  );
}
