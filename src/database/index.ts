import { BookSchema } from '#schemas/book.js'
import { ClientSchema } from '#schemas/client.js'
import { QuickDB } from 'quick.db'

export const db = {
  books: new QuickDB<BookSchema>({
    table: 'book',
    filePath: 'localdb.sqlite',
  }),
  clients: new QuickDB<ClientSchema>({
    table: 'clients',
    filePath: 'localdb.sqlite',
  }),
}
