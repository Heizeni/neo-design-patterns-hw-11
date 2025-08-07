import { AbstractHandler } from "../AbstractHandler";
import { DataRecord } from "../../models/DataRecord";

export class TimestampParser extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    if (
      typeof record.timestamp !== "string" ||
      isNaN(Date.parse(record.timestamp))
    ) {
      throw new Error("Invalid timestamp");
    }

    return record;
  }
}
