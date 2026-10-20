//import styles from './App.module.css'
import { BrowserRouter, Routes, Route  } from "react-router-dom"; 

import Home from "./pages/Home.tsx"
function App() {
  return (
    <>
      <BrowserRouter>
        {/* HIDE ROUTER
        <nav className={styles.siteNav}>
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
        </nav>*/}

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
