import { DataRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

const OUTPUT_DIR = "output";

export class RejectedWriter {
  private lines: string[] = [];

  write(record: DataRecord, error: string) {
    const entry = { record, error };
    this.lines.push(JSON.stringify(entry));
  }

  async finalize() {
    const output = this.lines.join("\n") + "\n";
    await fs.writeFile(`${OUTPUT_DIR}/rejected.jsonl`, output, "utf-8");
  }
}
