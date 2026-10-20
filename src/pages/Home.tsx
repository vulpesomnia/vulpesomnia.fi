import styles from './Home.module.css'
import EmailForm from '../components/EmailForm.tsx'

function Home() {
  return (
    <>
      <div className={styles.page}>
        <section className={styles.about}>
          <h1>Hey, I'm Tommy!</h1>
          <div className={styles.infoWrapper}>
            <p>
              I'm currently a computer science student at the University of Helsinki.
              I've had an internship as a frontend developer for <a target="_blank" href="https://psil.fi">Päivölä Student Innovation Lab</a>.
              I've also participated in <a target="_blank" href="https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/eucys_en">the European Contest for Young Scientists</a> and won the <a target="_blank" href="https://www.uni-kiel.de/en/research/priority-research-areas/details/news/20260930-eucys">KMS Ocean Futures award</a>.
            </p>
            <img src="TommyKroon.png" alt="Picture of Tommy Kroon" />
          </div>
          <img src="DownArrow.svg" className={styles.downArrow} />
        </section>
        <section className={styles.projects}>
          <h1>What I've worked on</h1>
          <div className={styles.infoWrapper}>
            <p>
              I've modelled <a target="_blank" href="https://github.com/vulpesomnia/moose-simulation">moose counting using LiDAR drones</a> with Python and <a target="_blank" href="https://github.com/vulpesomnia/salmon-simulation">salmon migration fluctuations</a> with Rust.
              I've also made games such as <a target="_blank" href="https://github.com/vulpesomnia/regal-run">Regal Run</a> with Pygame and <a target="_blank" href="https://github.com/vulpesomnia/laboratorial">Laboratorial</a> with Unity.
              All of my personal projects can be seen on my <a target="_blank" href="https://github.com/vulpesomnia">GitHub</a> page.
            </p>
            <img src="ProjectCards.png" alt="Images of my projects" />
          </div>
          <img src="DownArrow.svg" className={styles.downArrow} />
        </section>
        <section className={styles.contact}>
          <h1>Get in touch</h1>
          <div className={styles.infoWrapper}>
            <p>
              You can send me an email at <a href="mailto:tommy.m.kroon@gmail.com">tommy.m.kroon@gmail.com</a>. You can also click on the links below.
            </p>
            <div className={styles.contactLogos}>
              <a target="_blank" href="https://github.com/vulpesomnia"><img className={styles.contactLogo} src="github.svg" /></a>
              <a target="_blank" href="https://linkedin.com/in/tommy-kroon/"><img className={styles.contactLogo} src="linkedin.svg" /></a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Home
