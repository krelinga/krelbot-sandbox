// Prints when a session ends. Takes its start as an ISO 8601 date.
import { sessionEnd } from "./session.js";

const start = Date.parse(process.argv[2]);
if (Number.isNaN(start)) {
  console.error("usage: cli.js START");
  process.exit(1);
}
console.log(new Date(sessionEnd(start)).toISOString());
