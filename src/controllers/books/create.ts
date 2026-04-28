import { CreateBookSchema } from '#schemas/book.js'
import { booksService } from '#services/books.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'
import z from 'zod'

const schema = z.object({
  title: z.string().min(3),
  author: z.string().min(3),
}) satisfies z.ZodType<CreateBookSchema>

async function controller(req: FastifyRequest, reply: FastifyReply) {
  const data = schema.parse(req.body)
  const newBook = await booksService.create(data)

  return reply.status(StatusCodes.CREATED).send({
    message: 'Book created with success!!',
    book: newBook,
  })
}

export { controller as createBookController }
