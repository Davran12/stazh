import {useState, useEffect} from "react"
import styles from "./PostForm.module.scss"

export default function PostForm({onSubmit, editPost}) {
  const [form, setForm] = useState({title: "", description: "", content: ""})

  useEffect(() => {
    if (editPost) {
      setForm(editPost)
    }
  }, [editPost])

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
    setForm({title: "", description: "", content: ""})
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Заголовок"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="description"
        placeholder="Описание"
        value={form.description}
        onChange={handleChange}
        required
      />
      <textarea
        name="content"
        placeholder="Текст поста"
        value={form.content}
        onChange={handleChange}
        required
      />
      <button type="submit">{editPost ? "Сохранить" : "Добавить пост"}</button>
    </form>
  )
}
