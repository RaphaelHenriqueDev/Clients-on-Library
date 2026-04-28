import { FastifyReply } from 'fastify'
import { StatusCodes } from 'http-status-codes'

export function notFound(id: string, reply: FastifyReply) {
  return reply.status(StatusCodes.NOT_FOUND).send({
    message: `Not found with id: ${id}`,
  })
}
