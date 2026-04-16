import {pgTable, serial, text, timestamp, varchar} from 'drizzle-orm/pg-core'

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    surname: text("surname").notNull(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    avatar: varchar("avatar").default("default"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date())
});