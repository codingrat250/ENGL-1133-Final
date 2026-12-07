import WorksCited from '../../components/WorksCited'

function Research() {
  return (
    <>
      <section className="intro topic-intro" aria-labelledby="page-title">
        <p className="eyebrow">02 / Evidence and context</p>
        <h1 id="page-title">Research</h1>
        <p className="intro-copy">
          Read below to see how the issue of university housing noise pollution has been explored in the past.
        </p>
      </section>
      <article className="article-content">
        <section className="article-section">
          <h2>What the research shows</h2>
          <p>
            Researchers in Taiyuan, China, studied noise disturbances at three
            universities: TUST, TUT, and SU. The dormitories housed more than
            1,000 students across 30 buildings, most of them in the northern
            part of the city. Dorm life gives recent high school graduates a
            chance to live independently and socialize, but the study
            highlights the need to balance social activity with a quiet
            environment for rest and study.
          </p>
          <p>
            The researchers used questionnaires and random sampling. They found
            that outdoor noise, including nearby trains and construction,
            contributed to campus noise levels, which averaged between 50 and
            60 decibels. The Hearing Health Foundation says sleep disruption
            can begin around 30–35 decibels, so the measured campus levels
            exceeded that range. The study associated dormitory noise with
            negative effects on students’ health and sleep quality.
          </p>
          <p>
            To reduce noise, the researchers suggested adding greenery along
            dormitory walls to help mask outdoor sounds, as well as adding
            water features and terrariums.
          </p>
          <p>
            In a separate study, Creswell et al. tracked first-year students’
            sleep using wrist actigraphy and examined its relationship to
            spring-term GPA. The study included five samples from three
            universities, with more than 600 students. On average, students
            slept 6 hours and 37 minutes per night. Weekday sleep averaged 6
            hours and 29 minutes, compared with 6 hours and 58 minutes on
            weekends.
          </p>
          <figure className="research-figure">
            <img
              alt="Table showing average total, weekday, and weekend sleep duration, plus daytime sleep and typical wake and bedtimes."
              src="/Screenshot%202026-12-06%20181145.png"
            />
            <figcaption>
              Figure 2. Creswell et al. summarize first-year students’ average
              sleep duration, wake times, and bedtimes across five samples.
            </figcaption>
          </figure>
          <p>
            The study also compared early-term sleep duration with spring-term
            GPA across the five cohorts. Its regression results show the
            relationship between sleep and GPA across the samples.
          </p>
          <figure className="research-figure">
            <img
              alt="Regression table comparing early-term total sleep time with spring-term GPA across five study cohorts."
              src="/Screenshot%202026-12-06%20181159.png"
            />
            <figcaption>
              Figure 3. Creswell et al. report regression results for the
              relationship between early-term sleep duration and spring-term
              GPA.
            </figcaption>
          </figure>
          <p>
            Students who slept fewer than six hours averaged a spring GPA of
            3.25 and a GPA change of −0.13. Students who slept six to seven
            hours averaged a 3.48 GPA, while those who slept seven or more
            hours averaged a 3.51 GPA.
          </p>
          <figure className="research-figure">
            <img
              alt="Table comparing spring-term GPA and GPA change for students sleeping under six hours, six to seven hours, and seven or more hours."
              src="/Screenshot%202026-12-06%20181149.png"
            />
            <figcaption>
              Figure 4. Creswell et al. compare spring-term GPA and GPA change
              across three early-term sleep-duration groups.
            </figcaption>
          </figure>
          <p>
            The National Institutes of Health recommends seven to nine hours
            of sleep for adults. Together, these findings suggest that adequate
            sleep can support students’ academic performance and overall
            well-being.
          </p>
        </section>
        <section className="article-section">
          <h2>What it means</h2>
          <p>
            This shows how noise pollution in universities isn't uncommon, and that its a problem that isn't local to just Cal Poly.
            Even universities in other countries have done research on how students are negatively affected by noise pollution academically.
          </p>
        </section>
        <a className="page-next-link" href="/solution/">
          Continue to Solution <span aria-hidden="true">&rarr;</span>
        </a>
      </article>
      <WorksCited />
    </>
  )
}

export default Research
