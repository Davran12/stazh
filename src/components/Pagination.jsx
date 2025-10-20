import styles from "./Pagination.module.scss"

export default function Pagination({
  total,
  perPage,
  currentPage,
  onPageChange,
}) {
  const pages = Math.ceil(total / perPage)

  return (
    <div className={styles.pagination}>
      {Array.from({length: pages}, (_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={currentPage === i + 1 ? styles.active : ""}
        >
          {i + 1}
        </button>
      ))}
    </div>
  )
}
