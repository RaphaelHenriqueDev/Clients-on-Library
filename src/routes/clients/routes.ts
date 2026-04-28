import { createClientController } from '#controllers/clients/create.js'
import { deleteClientController } from '#controllers/clients/delete.js'
import {
  getAllClientsController,
  getClientBooksController,
  getClientByIdController,
} from '#controllers/clients/get.js'
import { updateClientController } from '#controllers/clients/update.js'
import { defineRoutes } from '#utils/helpers.js'

export default defineRoutes((app) => {
  app.get('/', getAllClientsController)
  app.post('/', createClientController)
  app.get('/:id', getClientByIdController)
  app.get('/mybooks/:id', getClientBooksController)
  app.put('/:id', updateClientController)
  app.delete('/:id', deleteClientController)
})
