import { Email } from '#types/EmailType.js'
import { CPF } from '#types/CPFType.js'
import { CEP } from '#types/CEPType.js'

export interface ClientSchema {
  id: string
  name: string
  age: number
  email: Email
  cpf: CPF //529.982.247-25
  cep: CEP //"01310-100"
  createdAt: string
}

export type CreateClientSchema = Omit<ClientSchema, 'id' | 'createdAt'>

export type UpdateClientSchema = Partial<Omit<ClientSchema, 'id' | 'createdAt'>>
