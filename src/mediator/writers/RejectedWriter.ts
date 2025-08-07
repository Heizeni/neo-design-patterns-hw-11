import { DataRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class RejectedWriter {
  private lines: string[] = [];

  write(record: DataRecord, error: string) {
    const entry = {
      record,
      error,
    };
    this.lines.push(JSON.stringify(entry));
  }

  async finalize() {
    const output = this.lines.join("\n") + "\n";
    await fs.writeFile("output/rejected.jsonl", output, { encoding: "utf-8" });
  }
}
