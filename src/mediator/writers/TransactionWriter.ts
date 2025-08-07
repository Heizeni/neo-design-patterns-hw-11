import { TransactionRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class TransactionWriter {
  private lines: string[] = ["timestamp,amount,currency"];

  write(record: TransactionRecord) {
    const row = `${record.timestamp},${record.amount},${record.currency}`;
    this.lines.push(row);
  }

  async finalize() {
    const output = this.lines.join("\n") + "\n";
    await fs.writeFile("output/transactions.csv", output, { encoding: "utf-8" });
  }
}
