import WorksCited from '../components/WorksCited'

function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">How to solve first-year noise challenges?</p>
        <h1 id="page-title">Noise Pollution at School</h1>
        <p className="intro-copy">
          This website acts as an exploratory platform to examine the issue of noise pollution on campus and its impact on students.
        </p>
      </section>

      <figure className="feature-figure">
        <img
          alt="A student lies awake on a dorm bed beneath the text, “POV: You’re in the dorms and you hear this everyday and night.”"
          src="/Screenshot%202026-12-06%20171920.png"
        />
        <figcaption>
          Figure 1. A sarcastic social media post, regarding college dorm noise
        </figcaption>
      </figure>

      <section className="home-sections">
        <p className="eyebrow">Explore the project</p>
        <h2>Choose a topic</h2>
        <div className="topic-cards">
          <a className="topic-card" href="/issue/">
            <span className="card-number">01</span>
            <span className="card-title">The Issue</span>
            <span className="card-description">
              Click here to learn about the issue happening at Cal Poly.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
          <a className="topic-card" href="/research/">
            <span className="card-number">02</span>
            <span className="card-title">Research</span>
            <span className="card-description">
              Click here to see how past research explores the issue of noise pollution and its effects.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
          <a className="topic-card" href="/solution/">
            <span className="card-number">03</span>
            <span className="card-title">The Solution</span>
            <span className="card-description">
              Click here to learn about potential solutions to solving disruptive noise issues.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
        </div>
      </section>

      <WorksCited />
    </>
  )
}

export default Home
