import { notFound } from '#middlewares/notFound.js'
import { clientsService } from '#services/clients.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'

async function getAll(_req: FastifyRequest, reply: FastifyReply) {
  const clients = await clientsService.getAll()
  return reply.status(StatusCodes.OK).send({
    message: `Clients: ${clients.length}`,
    clients,
  })
}

interface GetByIdRoute {
  Params: {
    id: string
  }
}

async function getById(req: FastifyRequest<GetByIdRoute>, reply: FastifyReply) {
  const { id } = req.params
  const client = await clientsService.getById(id)
  if (!client) {
    return notFound(id, reply)
  }
  return reply.status(StatusCodes.OK).send(client)
}

async function getClientBooks(
  req: FastifyRequest<GetByIdRoute>,
  reply: FastifyReply,
) {
  const { id } = req.params
  const clientBooks = await clientsService.getClientBooks(id)
  if (!clientBooks) {
    return notFound(id, reply)
  }
  return reply.status(StatusCodes.OK).send(clientBooks)
}

export {
  getAll as getAllClientsController,
  getById as getClientByIdController,
  getClientBooks as getClientBooksController,
}
