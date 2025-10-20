import {useEffect, useState} from "react"
import {getPosts, addPost, updatePost, deletePost} from "../api/posts"
import PostList from "../components/PostList"
import PostForm from "../components/PostForm"
import Pagination from "../components/Pagination"
import styles from "./Home.module.scss"

export default function Home() {
  const [posts, setPosts] = useState([])
  const [editPost, setEditPost] = useState(null)
  const [page, setPage] = useState(1)
  const perPage = 3

  useEffect(() => {
    const saved = localStorage.getItem("posts")
    if (saved) {
      setPosts(JSON.parse(saved))
    } else {
      getPosts().then((data) => {
        setPosts(data)
        localStorage.setItem("posts", JSON.stringify(data))
      })
    }
  }, [])

  useEffect(() => {
    if (posts.length) {
      localStorage.setItem("posts", JSON.stringify(posts))
    }
  }, [posts])

  const handleAdd = async (post) => {
    if (editPost) {
      const updated = await updatePost(editPost.id, post)
      setPosts(posts.map((p) => (p.id === updated.id ? updated : p)))
      setEditPost(null)
    } else {
      const newPost = await addPost(post)
      setPosts([newPost, ...posts])
    }
  }

  const handleDelete = async (id) => {
    await deletePost(id)
    setPosts(posts.filter((p) => p.id !== id))
  }

  const paginatedPosts = posts.slice((page - 1) * perPage, page * perPage)

  return (
    <div className={styles.container}>
      <h1>Мой блог</h1>
      <PostForm onSubmit={handleAdd} editPost={editPost} />
      <PostList
        posts={paginatedPosts}
        onEdit={setEditPost}
        onDelete={handleDelete}
      />
      <Pagination
        total={posts.length}
        perPage={perPage}
        currentPage={page}
        onPageChange={setPage}
      />
    </div>
  )
}
