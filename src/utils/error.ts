import { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'
import { ZodError } from 'zod'

function handler(err: FastifyError, _: FastifyRequest, reply: FastifyReply) {
  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }))
    return reply.status(StatusCodes.BAD_REQUEST).send({
      status: 'Validation error',
      errors,
    })
  }
}

export { handler as errorHandler }
