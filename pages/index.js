import Head from 'next/head'

export default function Home(){
  return (
    <>
      <Head>
        <title>AutoBooked AI — Done-for-you appointment setting</title>
        <meta name="description" content="We handle outreach and replies so you can focus on closing. Human-approved responses, GDPR-aligned, cancel anytime." />
      </Head>

      <section id="hero" className="container mt2 section">
        <h1 className="h1">Done‑for‑you appointment setting — the smarter way to grow your pipeline.</h1>
        <p className="subtle">We handle outreach and replies so you can focus on closing. <strong>Human‑approved responses</strong>, GDPR‑aligned, cancel anytime.</p>
        <div className="mt1">
          <a className="btn" href="/book">Start Your 15‑Day Free Trial</a>
          <a className="btn-outline" style={{marginLeft:'.5rem'}} href="/pricing">See Pricing</a>
        </div>
        <div className="trust-row">
          <span>Works with</span>
          <ul>
            <li>Google Calendar</li><li>Outlook</li><li>HubSpot</li><li>Salesforce</li><li>LinkedIn</li>
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="container mt2 section">
        <h2 className="h1">How It Works</h2>
        <p className="lead">Simple flow from “no pipeline” to “booked meetings”.</p>
        <div className="steps">
          <div className="step-card"><div className="badge">1</div><div><h3 className="step-title">Plan</h3><p className="step-desc">Confirm ICP, offer, outcomes.</p></div></div>
          <div className="step-card"><div className="badge">2</div><div><h3 className="step-title">Build</h3><p className="step-desc">Set up sending domains, tracking, and calendar routes.</p></div></div>
          <div className="step-card"><div className="badge">3</div><div><h3 className="step-title">Converse</h3><p className="step-desc">Respectful sequences + AI‑assisted human replies.</p></div></div>
          <div className="step-card"><div className="badge">4</div><div><h3 className="step-title">Book</h3><p className="step-desc">Meetings land in your calendar with reminders.</p></div></div>
          <div className="step-card"><div className="badge">5</div><div><h3 className="step-title">Improve</h3><p className="step-desc">Weekly summary → iterate.</p></div></div>
        </div>
      </section>
    </>
  )
}
