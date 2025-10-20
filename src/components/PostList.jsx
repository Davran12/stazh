import PostItem from "./PostItem"
import styles from "./PostList.module.scss"

export default function PostList({posts, onEdit, onDelete}) {
  return (
    <div className={styles.list}>
      {posts.length ? (
        posts.map((post) => (
          <PostItem
            key={post.id}
            post={post}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      ) : (
        <p>Нет постов</p>
      )}
    </div>
  )
}
