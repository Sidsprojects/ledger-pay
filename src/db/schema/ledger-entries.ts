import { pgTable, uuid, numeric, timestamp } from "drizzle-orm/pg-core";
import { transactions } from "./transactions";
import { accounts } from "./accounts";
import { ledgerDirectionEnum } from "./enums";
import { index } from "drizzle-orm/pg-core";

export const ledgerEntries = pgTable("ledger_entries", {
    id: uuid("id").defaultRandom().primaryKey(),
    transactionId: uuid("transaction_id").notNull().references(() => transactions.id),
    accountId: uuid("account_id").notNull().references(() => accounts.id),
    amount: numeric("amount").notNull(),
    direction: ledgerDirectionEnum("ledger_direction").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
    index("idx_ledger_entries_transaction_id").on(
        table.transactionId
    ),
    index("idx_ledger_entries_account_id").on(
        table.accountId
    ),
]);

