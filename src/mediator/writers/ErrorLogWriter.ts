import { SystemErrorRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

const OUTPUT_DIR = "output";

export class ErrorLogWriter {
  private lines: string[] = [];

  write(record: SystemErrorRecord) {
    this.lines.push(JSON.stringify(record));
  }

  async finalize() {
    const output = this.lines.join("\n") + "\n";
    await fs.writeFile(`${OUTPUT_DIR}/errors.jsonl`, output, "utf-8");
  }
}
