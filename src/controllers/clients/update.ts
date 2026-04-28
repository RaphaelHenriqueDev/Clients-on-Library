import { notFound } from '#middlewares/notFound.js'
import { UpdateClientSchema } from '#schemas/client.js'
import { clientsService } from '#services/clients.js'
import { isCEP, CEP } from '#types/CEPType.js'
import { isCPF, CPF } from '#types/CPFType.js'
import { Email } from '#types/EmailType.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'
import z from 'zod'

const schema = z
  .object({
    name: z.string().min(3).optional(),
    age: z.number().int().positive().optional(),
    email: z
      .email()
      .refine(
        (val) => {
          return ['gmail.com', 'yahoo.com', 'hotmail.com'].some((domain) =>
            val.endsWith(`@${domain}`),
          )
        },
        { message: 'Domain not allowed' },
      )
      .optional() as unknown as z.ZodType<Email | undefined>,
    cpf: z
      .string()
      .refine(isCPF, { message: 'Invalid CPF' })
      .transform((val) => val as CPF)
      .optional(),
    cep: z
      .string()
      .refine(isCEP, { message: 'Invalid CEP' })
      .transform((val) => val as CEP)
      .optional(),
  })
  .refine(
    (data) => {
      return Object.keys(data).length > 0
    },
    {
      message:
        'Pelo menos um campo deve ser fornecido para a atualização (name, age, email, cpf ou cep).',
      path: ['name', 'age', 'email', 'cpf', 'cep'],
    },
  ) satisfies z.ZodType<UpdateClientSchema>

interface UpdateRoute {
  Params: {
    id: string
  }
  Body: UpdateClientSchema
}

async function controller(
  req: FastifyRequest<UpdateRoute>,
  reply: FastifyReply,
) {
  const { id } = req.params
  const exists = await clientsService.exists(id)

  if (!exists) {
    return notFound(id, reply)
  }

  const data = schema.parse(req.body)

  const updatedClient = await clientsService.update(id, data)

  return reply.status(StatusCodes.OK).send({
    message: 'Client updated with success!!',
    client: updatedClient,
  })
}

export { controller as updateClientController }
