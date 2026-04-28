import { ClientSchema } from './client.js'

export const bookStatus = ['available', 'in use', 'unavailable']

export type BookStatus = (typeof bookStatus)[number]

export interface BookSchema {
  id: string
  title: string
  author: string
  status: BookStatus
  holder?: Pick<ClientSchema, 'id'>
  createdAt: string
}

export type CreateBookSchema = Omit<
  BookSchema,
  'id' | 'createdAt' | 'status' | 'holder'
>

export type UpdateBookSchema = Partial<Omit<BookSchema, 'id' | 'createdAt'>>
