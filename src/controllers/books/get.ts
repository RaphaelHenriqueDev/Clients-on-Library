import { notFound } from '#middlewares/notFound.js'
import { booksService } from '#services/books.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'

async function getAll(_req: FastifyRequest, reply: FastifyReply) {
  const books = await booksService.getAll()
  return reply.status(StatusCodes.OK).send({
    message: `Books: ${books.length}`,
    books,
  })
}

interface GetByIdRoute {
  Params: {
    id: string
  }
}

async function getById(req: FastifyRequest<GetByIdRoute>, reply: FastifyReply) {
  const { id } = req.params
  const book = await booksService.getById(id)
  if (!book) {
    return notFound(id, reply)
  }
  return reply.status(StatusCodes.OK).send(book)
}

export { getAll as getAllBooksController, getById as getBookByIdController }
