const postModel = require('../models/postModel')

const adminController = {
  // GET /admin
  index: (req, res) => {
    const posts = postModel.getAllPosts()
    res.render('admin', { posts })
  },

  // GET /admin/create
  create: (req, res) => {
    res.render('newPostForm')
  },

  // POST /admin/create
  save: (req, res) => {
    const { title, content } = req.body
    const newPost = postModel.createPost(title, content)

    if (!newPost) {
      return res.status(400).send('Título e conteúdo são obrigatórios.')
    }

    postModel.savePost(newPost)
    return res.redirect('/admin')
  },

  // GET /admin/edit/:id
  edit: (req, res) => {
    const post = postModel.getPostById(req.params.id)

    if (!post) {
      return res.status(404).send('Post não encontrado.')
    }

    return res.render('editPostForm', { post })
  },

  // POST /admin/update/:id
  update: (req, res) => {
    const { title, content } = req.body
    const updatedPost = postModel.updatePost(req.params.id, { title, content })

    if (!updatedPost) {
      return res.status(404).send('Post não encontrado.')
    }

    return res.redirect('/admin')
  },

  // POST /admin/delete/:id
  delete: (req, res) => {
    const deleted = postModel.deletePost(req.params.id)

    if (!deleted) {
      return res.status(404).send('Post não encontrado.')
    }

    return res.redirect('/admin')
  }
}

module.exports = adminController
