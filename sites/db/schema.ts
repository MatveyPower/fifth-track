import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const rooms=sqliteTable('rooms',{id:text('id').primaryKey(),a:text('a').notNull(),b:text('b'),step:integer('step').notNull().default(0),expires:integer('expires').notNull()})
