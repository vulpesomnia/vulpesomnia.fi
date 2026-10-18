import styles from './App.module.css'

function App() {
  return (
    <>
      <div className={styles.page}>
        <section className={styles.about}>
          <h1>Hey, I'm Tommy!</h1>
          <p></p>
        </section>
        <section className={styles.projects}>
          What I've worked on
        </section>
        <section className={styles.contact}>
          Get in touch
        </section>
      </div>
    </>
  )
}

export default App
