import { pgEnum } from "drizzle-orm/pg-core";

export const accountStatusEnum = pgEnum("account_status", [
    "ACTIVE",
    "FROZEN",
    "CLOSED"
])

export const transactionTypeEnum = pgEnum("transaction_type", [
  "DEPOSIT",
  "WITHDRAWAL",
  "TRANSFER",
]);

export const transactionStatusEnum = pgEnum("transaction_status", [
  "PENDING",
  "SUCCESS",
  "FAILED",
]);

export const ledgerDirectionEnum = pgEnum("ledger_direction", [
  "DEBIT",
  "CREDIT",
]);