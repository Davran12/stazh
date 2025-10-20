import {Link} from "react-router-dom"
import styles from "./PostItem.module.scss"

export default function PostItem({post, onEdit, onDelete}) {
  return (
    <div className={styles.post}>
      <h2>{post.title}</h2>
      <p>{post.description}</p>
      <Link to={`/post/${post.id}`}>Читать полностью</Link>
      <div className={styles.actions}>
        <button onClick={() => onEdit(post)}>Редактировать</button>
        <button onClick={() => onDelete(post.id)}>Удалить</button>
      </div>
    </div>
  )
}
