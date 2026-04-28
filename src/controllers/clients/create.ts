import { CreateClientSchema } from '#schemas/client.js'
import { clientsService } from '#services/clients.js'
import { isCEP, CEP } from '#types/CEPType.js'
import { isCPF, CPF } from '#types/CPFType.js'
import { Email } from '#types/EmailType.js'
import { FastifyReply, FastifyRequest } from 'fastify'
import { StatusCodes } from 'http-status-codes'
import z from 'zod'

const schema = z.object({
  name: z.string().min(3),
  age: z.number().int().positive(),
  email: z.email().refine(
    (val) => {
      return ['gmail.com', 'yahoo.com', 'hotmail.com'].some((domain) =>
        val.endsWith(`@${domain}`),
      )
    },
    { message: 'Domain not allowed' },
  ) as unknown as z.ZodType<Email>,

  cpf: z
    .string()
    .refine(isCPF, { message: 'Invalid CPF' })
    .transform((val) => val as CPF),

  cep: z
    .string()
    .refine(isCEP, { message: 'Invalid CEP' })
    .transform((val) => val as CEP),
}) satisfies z.ZodType<CreateClientSchema>

async function controller(req: FastifyRequest, reply: FastifyReply) {
  const data = schema.parse(req.body)

  const newClient = await clientsService.create(data)

  return reply.status(StatusCodes.CREATED).send({
    message: 'Client created with success!!',
    client: newClient,
  })
}

export { controller as createClientController }
