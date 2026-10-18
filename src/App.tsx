import styles from './App.module.css'

function App() {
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
          <p>
            I've made games such as <a target="_blank" href="https://github.com/vulpesomnia/regal-run">Regal Run</a> and <a target="_blank" href="https://github.com/vulpesomnia/laboratorial">Laboratorial</a>.
            I've also modelled <a target="_blank" href="https://github.com/vulpesomnia/moose-simulation">moose</a> and <a>salmon</a> populations.
            All of my personal projects can be seen on my <a target="_blank" href="https://github.com/vulpesomnia">Github</a> page.
          </p>
        </section>
        <section className={styles.contact}>
          <h1>Get in touch</h1>
          <p>
            email send form here! github and linkedin logos below
          </p>
        </section>
      </div>
    </>
  )
}

export default App
