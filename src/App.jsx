import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./pages/Home"
import PostPage from "./pages/PostPage"
import styles from "./styles/App.module.scss"

export default function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
