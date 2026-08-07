import { pgTable, uuid, varchar, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";
import { transactionTypeEnum, transactionStatusEnum } from "./enums";
import { index } from "drizzle-orm/pg-core";

export const transactions = pgTable("transactions", {
    id: uuid("id").defaultRandom().primaryKey(),
    initiatedByUserId: uuid("initiated_by_user_id").notNull().references(() => users.id),
    type: transactionTypeEnum("type").notNull(),
    status: transactionStatusEnum("status").default("PENDING").notNull(),
    reference: varchar("reference", { length: 255 }).notNull(),
    description: text("description"),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => [
    index("idx_transactions_reference").on(table.reference),
    index("idx_transactions_initiated_by").on(table.initiatedByUserId)]
);
