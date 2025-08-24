export default function Footer(){
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Company</h3>
          <ul className="list">
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3>Legal</h3>
          <ul className="list">
            <li><a href="/privacy">Privacy</a></li>
            <li><a href="/terms">Terms</a></li>
          </ul>
        </div>
        <div>
          <h3>Get started</h3>
          <a className="btn" href="/book">Start 15‑Day Free Trial</a>
        </div>
      </div>
    </footer>
  )
}
