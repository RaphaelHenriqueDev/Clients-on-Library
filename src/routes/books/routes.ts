import { createBookController } from '#controllers/books/create.js'
import { deleteBookController } from '#controllers/books/delete.js'
import {
  getAllBooksController,
  getBookByIdController,
} from '#controllers/books/get.js'
import { updateBookController } from '#controllers/books/update.js'
import { defineRoutes } from '#utils/helpers.js'

export default defineRoutes((app) => {
  app.get('/', getAllBooksController)
  app.get('/:id', getBookByIdController)
  app.post('/', createBookController)
  app.put('/:id', updateBookController)
  app.delete('/:id', deleteBookController)
})
