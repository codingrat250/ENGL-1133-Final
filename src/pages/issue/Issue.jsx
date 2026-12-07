import WorksCited from '../../components/WorksCited'

function Issue() {
  return (
    <>
      <section className="intro topic-intro" aria-labelledby="page-title">
        <p className="eyebrow">01 / The problem</p>
        <h1 id="page-title">The Issue</h1>
        <p className="intro-copy">
          Read below to see what the problem is, who is affected, and why it matters.
        </p>
      </section>
      <article className="article-content">
        <section className="article-section">
          <h2>What is happening?</h2>
          <p>
            Have you ever tried to sleep, 
            only to just be woken up by loud music coming from your next door 
            neighbor? Have you ever tried to sleep, only to constantly hear your 
            older sibling gaming in the room across from you, yelling “HES OVER 
            THERE!!” to his friends on call. Sleep is such a vital part of your daily routine, as it is 
            the only time where the body can recover, not just mentally, but also physically from the day before. 
          </p>
          <h2>
            BUT...
          </h2>
          <p>
            However, as newly graduating high school students begin 
            to adapt with the college dorm life, getting a healthy 
            amount of sleep proves to be a challenge; not just in 
            terms of the dorm life itself, but rather what the dorm life 
            produces, noise. When you have hundreds of 17-18 year olds living independently
            for the first time, it is inevitable that there will be a lot of excitement, 
            and with that excitement comes a lot of noise. 
          </p>
        </section>
        <section className="article-section">
          <h2>Who is affected?</h2>
          <p>
            Students living in University Housing, such as first-year dormitories, are the most affected by the issue
            of noise pollution, since a student living in first-year housing will also be surrounded
            by other students who are also new to the college life and full of excitement. Additionally,
            Additionally, many of the first-year dormitories at Cal Poly, such as red bricks, north mountain, and many others,
            don't have the best noise insulation, which means that noise penetrates the walls much more effectively, as opposed to PCV and
            2nd year housing. Having hundreds of students living in close proximity to one another will only
            naturally lead to a lot of noise, and while the majority of students may not be disruptive, it only takes
            a few disruptive students to ruin the sleep of everbody living nearby. 
          </p>
        </section>

        <a className="page-next-link" href="/research/">
          Continue to Research <span aria-hidden="true">&rarr;</span>
        </a>
      </article>
      <WorksCited />
    </>
  )
}

export default Issue
