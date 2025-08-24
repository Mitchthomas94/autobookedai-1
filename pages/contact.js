import Head from 'next/head'
export default function Contact(){
  return (
    <>
      <Head><title>Contact — AutoBooked AI</title></Head>
      <section id="contact" className="container mt2 section">
        <h1 className="h1">Contact</h1>
        <div className="card">
          <form>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
              <input placeholder="Name" />
              <input placeholder="Email" />
            </div>
            <input placeholder="Phone" className="mt1" />
            <textarea placeholder="Message" rows="6" className="mt1"></textarea>
            <button className="btn mt1" type="button">Send</button>
          </form>
        </div>
        <p className="subtle mt1">Prefer email? <a href="mailto:hello@autobookedai.co.uk">hello@autobookedai.co.uk</a></p>
      </section>
    </>
  )
}
