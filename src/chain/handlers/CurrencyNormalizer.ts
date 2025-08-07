import { AbstractHandler } from "../AbstractHandler";
import { TransactionRecord } from "../../models/DataRecord";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: TransactionRecord): TransactionRecord {
    if (
      typeof record.currency !== "string" ||
      record.currency.trim() === ""
    ) {
      throw new Error("Invalid currency");
    }

    const normalizedCurrency = record.currency.trim().toUpperCase();

    return {
      ...record,
      currency: normalizedCurrency,
    };
  }
}
