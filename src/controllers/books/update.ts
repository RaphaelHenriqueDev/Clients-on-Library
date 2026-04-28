import { notFound } from '#middlewares/notFound.js'
import { bookStatus, UpdateBookSchema } from '#schemas/book.js'
import { booksService } from '#services/books.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'
import z from 'zod'

const schema = z
  .object({
    title: z.string().min(3).optional(),
    author: z.string().min(3).optional(),
    status: z.enum(bookStatus).optional(),
    holder: z
      .object({
        id: z.string(),
      })
      .optional(),
  })
  .refine(
    (data) => {
      return Object.keys(data).length > 0
    },
    {
      message:
        'Pelo menos um campo deve ser fornecido para a atualização (title, author, status ou holder).',
      path: ['title', 'author', 'status', 'holder'],
    },
  ) satisfies z.ZodType<UpdateBookSchema>

interface UpdateRoute {
  Params: {
    id: string
  }
  Body: UpdateBookSchema
}

async function controller(
  req: FastifyRequest<UpdateRoute>,
  reply: FastifyReply,
) {
  const { id } = req.params
  const exists = await booksService.exists(id)

  if (!exists) {
    return notFound(id, reply)
  }
  const data = schema.parse(req.body)
  const updateBook = await booksService.update(id, data)
  return reply.status(StatusCodes.OK).send({
    message: 'Book updated with success!!',
    book: updateBook,
  })
}

export { controller as updateBookController }
