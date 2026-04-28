import { notFound } from '#middlewares/notFound.js'
import { clientsService } from '#services/clients.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'

interface DeleteRoute {
  Params: {
    id: string
  }
}

async function controller(
  req: FastifyRequest<DeleteRoute>,
  reply: FastifyReply,
) {
  const { id } = req.params
  const exists = await clientsService.exists(id)

  if (!exists) {
    return notFound(id, reply)
  }

  await clientsService.delete(id)
  return reply.status(StatusCodes.OK).send({
    message: 'Client deleted with succes!!',
  })
}

export { controller as deleteClientController }
