function Issue() {
  return (
    <>
      <section className="intro topic-intro" aria-labelledby="page-title">
        <p className="eyebrow">01 / The problem</p>
        <h1 id="page-title">The Issue</h1>
        <p className="intro-copy">
          Write a brief introduction to the noise pollution issue and explain
          why it deserves attention.
        </p>
      </section>
      <article className="article-content">
        <p className="lead">
          Begin with a clear statement of the problem. Who is affected by
          noise at school, and what makes it an important issue?
        </p>
        <section className="article-section">
          <h2>What is happening?</h2>
          <p>
            Add your first paragraph here. Describe the issue using specific
            details, examples, or observations from your school community.
          </p>
          <p>
            Continue explaining the causes or effects of the problem. Connect
            each example back to the main point you want readers to understand.
          </p>
        </section>
        <section className="article-section">
          <h2>Who is affected?</h2>
          <p>
            Add information about the people affected and how the issue shapes
            their school experience.
          </p>
        </section>
      </article>
    </>
  )
}

export default Issue
