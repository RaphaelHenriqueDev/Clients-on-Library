import { notFound } from '#middlewares/notFound.js'
import { booksService } from '#services/books.js'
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
  const exists = await booksService.exists(id)

  if (!exists) {
    return notFound(id, reply)
  }

  await booksService.delete(id)
  return reply.status(StatusCodes.OK).send({
    message: 'Book deleted with succes!!',
  })
}

export { controller as deleteBookController }
