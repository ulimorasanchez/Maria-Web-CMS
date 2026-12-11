import fs from "fs";
import path from "path";
export const read = (name: string): any =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", name + ".json"), "utf8"));
