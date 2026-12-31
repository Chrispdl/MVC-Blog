const postModel = require('../models/postModel')

const postController = {
  // GET /
  index: (req, res) => {
    const posts = postModel.getAllPosts()
    res.render('index', { posts })
  },

  // GET /posts/:id
  show: (req, res) => {
    const post = postModel.getPostById(req.params.id)

    if (!post) {
      return res.status(404).send('Post não encontrado.')
    }

    return res.render('post', { post })
  }
}

module.exports = postController
