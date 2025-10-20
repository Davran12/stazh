let posts = [
  {
    id: 1,
    title: "Первый пост",
    description: "Краткое описание 1",
    content: "Полный текст поста 1",
  },
  {
    id: 2,
    title: "Второй пост",
    description: "Краткое описание 2",
    content: "Полный текст поста 2",
  },
  {
    id: 3,
    title: "Третий пост",
    description: "Краткое описание 3",
    content: "Полный текст поста 3",
  },
]

export const getPosts = async () => posts

export const getPostById = async (id) => posts.find((p) => p.id === Number(id))

export const addPost = async (post) => {
  const newPost = {id: Date.now(), ...post}
  posts = [newPost, ...posts]
  return newPost
}

export const updatePost = async (id, data) => {
  posts = posts.map((p) => (p.id === id ? {...p, ...data} : p))
  return posts.find((p) => p.id === id)
}

export const deletePost = async (id) => {
  posts = posts.filter((p) => p.id !== id)
  return true
}
