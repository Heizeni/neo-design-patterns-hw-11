import { SystemErrorRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class ErrorLogWriter {
  private lines: string[] = [];

  write(record: SystemErrorRecord) {
    this.lines.push(JSON.stringify(record));
  }

  async finalize() {
    const output = this.lines.join("\n") + "\n";
    await fs.writeFile("output/errors.jsonl", output, { encoding: "utf-8" });
  }
}
