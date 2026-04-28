import { db } from '#database'
import {
  CreateBookSchema,
  BookStatus,
  UpdateBookSchema,
} from '#schemas/book.js'

async function exists(id: string) {
  return await db.books.has(id)
}

async function getBookById(id: string) {
  return await db.books.get(id)
}

async function getAllBooks() {
  const data = await db.books.all()
  return data.map(({ value }) => value)
}

async function createBook(data: CreateBookSchema) {
  const createdAt = new Date()
  const id = createdAt.getTime().toString()
  const status: BookStatus = 'available'
  return await db.books.set(id, { ...data, id, status, createdAt })
}

async function updateBook(id: string, data: UpdateBookSchema) {
  const book = await getBookById(id)
  return await db.books.set(id, {
    ...book,
    ...data,
  })
}

async function deleteBook(id: string) {
  return await db.books.delete(id)
}

export const booksService = {
  exists,
  getById: getBookById,
  getAll: getAllBooks,
  create: createBook,
  update: updateBook,
  delete: deleteBook,
}
