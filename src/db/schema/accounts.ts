import { pgTable, uuid, varchar, timestamp, index } from "drizzle-orm/pg-core";
import { users } from "./users";
import { accountStatusEnum } from "./enums";

export const accounts = pgTable("accounts", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id),
    currency: varchar("currency", { length: 3 }).default("INR   ").notNull(),
    status: accountStatusEnum("account_status").default("ACTIVE").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
},
    (table) => [
        index("idx_accounts_user_id").on(table.userId),
    ]
);