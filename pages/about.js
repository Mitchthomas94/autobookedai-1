import Head from 'next/head'
export default function About(){
  return (
    <>
      <Head><title>About — AutoBooked AI</title></Head>
      <section className="container mt2 section">
        <h1 className="h1">About</h1>
        <p className="subtle">AutoBooked AI blends proven outbound with AI assistance so you book more qualified meetings without hiring a full SDR team.</p>
      </section>
    </>
  )
}
