import {useEffect, useState} from "react"
import {useParams, Link} from "react-router-dom"
import {getPostById} from "../api/posts"
import styles from "./PostPage.module.scss"

export default function PostPage() {
  const {id} = useParams()
  const [post, setPost] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem("posts")
    if (saved) {
      const parsed = JSON.parse(saved)
      const found = parsed.find((p) => p.id === Number(id))
      if (found) {
        setPost(found)
        return
      }
    }

    getPostById(id).then(setPost)
  }, [id])

  if (!post) return <p>Загрузка...</p>

  return (
    <div className={styles.post}>
      <Link to="/">← Назад</Link>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  )
}
