const express = require('express')
const path = require('node:path')
const router = require('./router')

const app = express()
const PORT = Number(process.env.PORT) || 3000

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.static(path.join(__dirname, '..', 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(router)

// Página 404 para rotas inexistentes.
app.use((req, res) => {
  res.status(404).send('Página não encontrada.')
})

// Tratamento básico de erros.
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send('Erro interno do servidor.')
})

app.listen(PORT, () => {
  console.log(`Servidor iniciado!\nRodando em http://localhost:${PORT}/`)
})
