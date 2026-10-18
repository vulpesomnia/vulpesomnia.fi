import styles from './Home.module.css'

function Home() {
  return (
    <>
      <div className={styles.page}>
        <section className={styles.about}>
          <h1>Hey, I'm Tommy!</h1>
          <div className={styles.infoWrapper}>
            <p>
              I'm currently a computer science student at the University of Helsinki.
              I have previous work experience working as a frontend developer for <a target="_blank" href="https://psil.fi">PSIL</a>.
              I've also participated in <a target="_blank" href="https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/eucys_en">EUCYS</a> and won the <a target="_blank" href="https://www.uni-kiel.de/en/research/priority-research-areas/details/news/20260930-eucys">KMS Ocean Futures award</a>.
            </p>
            <img src="TommyKroon.png" alt="Picture of Tommy Kroon" />
          </div>
        </section>
        <section className={styles.projects}>
          <h1>What I've worked on</h1>
          <div className={styles.infoWrapper}>
            <p>
              I've modelled <a target="_blank" href="https://github.com/vulpesomnia/moose-simulation">moose</a> and <a>salmon</a> populations.
              I've also made games such as <a target="_blank" href="https://github.com/vulpesomnia/regal-run">Regal Run</a> and <a target="_blank" href="https://github.com/vulpesomnia/laboratorial">Laboratorial</a>.
              All of my personal projects can be seen on my <a target="_blank" href="https://github.com/vulpesomnia">Github</a> page.
            </p>
          </div>
        </section>
        <section className={styles.contact}>
          <h1>Get in touch</h1>
          <div className={styles.infoWrapper}>
          <p>
            email send form here! github and linkedin logos below
          </p>
          </div>
          <p className={styles.footer}>&copy; 2026 Tommy Kroon</p>
        </section>
      </div>
    </>
  )
}

export default Home
