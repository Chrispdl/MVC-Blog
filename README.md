# Blog Express: MVC na prática

Blog simples em Node.js, com páginas públicas e um painel para gerenciar os posts.

> **Este é um projeto de estudo.** Foi feito para praticar o padrão MVC com Express, com base no projeto prático de blog da [OneBitCode](https://onebitcode.notion.site/Projeto-Pr-tico-Blog-a4919ae9457f46319ec78a8f52287a33?pvs=143). Não está pronto para uso em produção.

## Objetivo prático

Entender como dividir uma aplicação web em camadas, cada uma com uma responsabilidade. O blog é um bom exemplo porque reúne as quatro operações básicas de um sistema: criar, listar, editar e excluir (CRUD).

O projeto exercita:

- separação entre Model, View e Controller
- rotas GET e POST com Express
- páginas HTML geradas no servidor com EJS
- envio e validação de formulários
- respostas de erro (400, 404 e 500)

## Funcionalidades

**Blog**

- Lista os posts, com os mais novos primeiro
- Mostra um post com título, conteúdo e datas de criação e atualização

**Painel administrativo**

- Cria posts, com título e conteúdo obrigatórios
- Edita posts e atualiza a data de alteração
- Exclui posts, com pedido de confirmação

## Tecnologias

- **Node.js**
- **Express 5**: servidor e rotas
- **EJS**: páginas HTML dinâmicas
- **nodemon**: reinicia o servidor a cada alteração durante o desenvolvimento
- HTML, CSS e JavaScript no navegador

## Como rodar

Requer Node.js 18 ou superior e npm. Na pasta do projeto, onde está o `package.json`:

```bash
npm install
npm start
```

Acesse:

- Blog: http://localhost:3000
- Painel: http://localhost:3000/admin

Para desenvolver, com reinício automático a cada alteração:

```bash
npm run dev
```

Para usar outra porta (Linux, macOS ou Git Bash):

```bash
PORT=4000 npm start
```

Para parar o servidor, aperte `Ctrl+C`. Não é preciso configurar banco de dados.

## Fluxo de funcionamento

Toda requisição passa pelas mesmas camadas:

```
Navegador
   │  requisição
   ▼
server.js       Configura o Express, os arquivos estáticos e a leitura de formulários
   ▼
router.js       Escolhe o controller de acordo com a rota
   ▼
Controller      Recebe os dados, chama o Model e decide a resposta
   │      ▲
   ▼      │
Model           Valida, busca e altera os posts

Controller ──►  View (EJS) gera o HTML, ou redireciona para outra página
   │  resposta
   ▼
Navegador
```

### Exemplo: criar um post

1. O usuário abre `/admin/create`, e o controller exibe o formulário.
2. Ao enviar, o navegador faz um `POST /admin/create` com título e conteúdo.
3. O `adminController` repassa os dados ao `postModel`, que remove espaços extras e valida os campos.
4. Se algum campo estiver vazio, a resposta é o erro 400.
5. Se estiver tudo certo, o post entra no início da lista e o usuário volta para `/admin`.

## Rotas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/` | Lista os posts |
| GET | `/posts/:id` | Mostra um post |
| GET | `/admin` | Abre o painel |
| GET | `/admin/create` | Abre o formulário de criação |
| POST | `/admin/create` | Salva um novo post |
| GET | `/admin/edit/:id` | Abre o formulário de edição |
| POST | `/admin/update/:id` | Salva as alterações |
| POST | `/admin/delete/:id` | Exclui o post |

Edição e exclusão usam POST porque formulários HTML só enviam GET e POST.

## Organização dos arquivos

```
├── public/assets/
│   ├── script.js              Confirmação antes de excluir
│   └── style.css              Estilos
├── src/
│   ├── controllers/
│   │   ├── adminController.js Ações do painel
│   │   └── postController.js  Páginas públicas
│   ├── models/
│   │   └── postModel.js       Dados e regras dos posts
│   ├── views/                 Páginas EJS
│   │   └── partials/          Cabeçalho e rodapé
│   ├── router.js              Rotas
│   └── server.js              Ponto de entrada
└── package.json               Dependências e scripts
```

## Limitações

Por ser um projeto de estudo:

- **Os posts ficam só na memória.** Ao reiniciar o servidor, tudo volta aos dois posts de exemplo. Isso também acontece a cada alteração no código com `npm run dev`.
- **O painel não tem login.** Qualquer pessoa com acesso ao endereço pode criar, editar e excluir posts.
- **Não há testes automatizados.**
- **Editar um post com campos vazios** é bloqueado, mas mostra a mensagem "Post não encontrado", em vez de avisar que os campos são obrigatórios.

## Próximos passos de estudo

- Salvar os posts em um banco de dados
- Adicionar login ao painel
- Escrever testes automatizados