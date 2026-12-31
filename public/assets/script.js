document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.delete-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      const confirmation = window.confirm('Tem certeza que deseja excluir este post?')

      if (!confirmation) {
        event.preventDefault()
      }
    })
  })
})
