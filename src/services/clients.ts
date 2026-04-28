import { db } from '#database'
import { BookSchema } from '#schemas/book.js'
import { CreateClientSchema, UpdateClientSchema } from '#schemas/client.js'
import { booksService } from '#services/books.js'

async function exists(id: string) {
  return await db.clients.has(id)
}

async function getClientById(id: string) {
  return await db.clients.get(id)
}

async function getAllClients() {
  const data = await db.clients.all()
  return data.map(({ value }) => value)
}

async function createClient(data: CreateClientSchema) {
  const createdAt = new Date()
  const id = createdAt.getTime().toString()
  return await db.clients.set(id, { ...data, id, createdAt })
}

async function updateClient(id: string, data: UpdateClientSchema) {
  const client = await getClientById(id)
  return await db.clients.set(id, {
    ...client,
    ...data,
  })
}

async function getClientBooks(clientId: string): Promise<BookSchema[]> {
  const all = await booksService.getAll()
  return all.filter((b) => b.holder?.id === clientId)
}

async function deleteClient(id: string) {
  return await db.clients.delete(id)
}

export const clientsService = {
  exists,
  getById: getClientById,
  getAll: getAllClients,
  getClientBooks,
  create: createClient,
  update: updateClient,
  delete: deleteClient,
}
