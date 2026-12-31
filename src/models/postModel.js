let posts = [
  {
    id: '1',
    title: 'Teste 1',
    content: 'Lorem ipsum...',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'Teste 2',
    content: 'Lorem ipsum...',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

const postModel = {
  getAllPosts() {
    return [...posts]
  },

  getPostById(id) {
    return posts.find((post) => post.id === id)
  },

  createPost(title, content) {
    const normalizedTitle = String(title || '').trim()
    const normalizedContent = String(content || '').trim()

    if (!normalizedTitle || !normalizedContent) {
      return null
    }

    const now = new Date()

    return {
      id: Date.now().toString(),
      title: normalizedTitle,
      content: normalizedContent,
      createdAt: now,
      updatedAt: now
    }
  },

  savePost(post) {
    posts.unshift(post)
    return post
  },

  updatePost(id, updatedPost) {
    const index = posts.findIndex((post) => post.id === id)

    if (index === -1) {
      return null
    }

    const title = String(updatedPost.title || '').trim()
    const content = String(updatedPost.content || '').trim()

    if (!title || !content) {
      return null
    }

    posts[index] = {
      ...posts[index],
      title,
      content,
      updatedAt: new Date()
    }

    return posts[index]
  },

  deletePost(id) {
    const originalLength = posts.length
    posts = posts.filter((post) => post.id !== id)
    return posts.length !== originalLength
  }
}

module.exports = postModel
