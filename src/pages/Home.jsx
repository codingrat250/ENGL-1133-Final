function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">A closer look at campus sound</p>
        <h1 id="page-title">Noise Pollution at School</h1>
        <p className="intro-copy">
          Add a short introduction here to explain your topic and invite
          readers into your argument.
        </p>
      </section>

      <figure className="feature-figure">
        <div
          aria-label="Image placeholder. Replace this area with a photo related to your topic."
          className="image-placeholder"
          role="img"
        >
          <span className="image-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <rect x="5" y="8" width="38" height="32" rx="2" />
              <circle cx="17" cy="19" r="3" />
              <path d="m8 36 11-11 7 7 5-5 9 9" />
            </svg>
          </span>
          <span>Replace with a photo that supports your topic</span>
        </div>
        <figcaption>
          Image credit: Add the creator, title, and source for your image.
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
              Introduce the problem and why it matters.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
          <a className="topic-card" href="/research/">
            <span className="card-number">02</span>
            <span className="card-title">Research</span>
            <span className="card-description">
              Share evidence, sources, and what they reveal.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
          <a className="topic-card" href="/solution/">
            <span className="card-number">03</span>
            <span className="card-title">The Solution</span>
            <span className="card-description">
              Explain your proposed action and its impact.
            </span>
            <span className="card-link">Read this section &rarr;</span>
          </a>
        </div>
      </section>

      <section className="sources article-content" id="sources">
        <p className="eyebrow">References</p>
        <h2>Sources</h2>
        <p className="source-instructions">
          Replace these sample links with the sources you cite in your project.
          Add or remove entries as needed.
        </p>
        <ul className="source-list">
          <li>
            <a href="https://example.com" rel="noreferrer" target="_blank">
              Add source title and link here
            </a>
          </li>
          <li>
            <a href="https://example.com" rel="noreferrer" target="_blank">
              Add another source title and link here
            </a>
          </li>
          <li>
            <a href="https://example.com" rel="noreferrer" target="_blank">
              Add another source title and link here
            </a>
          </li>
        </ul>
      </section>
    </>
  )
}

export default Home
