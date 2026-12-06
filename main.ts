// chaos-forecast — "The 2027 Chaos Forecast Open".
// One line, at most 140 characters, forecasting how chaotic the 2027
// economic crisis will be: a concrete scene, a number, and a thing a
// person would say out loud when it happens. Rent up 40%, overdraft up
// too — prices and credit in one exchange, no abstractions.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Your landlord texts: 'Rent's up 40%.' You text back: 'So is my overdraft.'";

const gate = {
  min: 1,
  max: 140,
  path: "/output/entry.txt",
};

const problems: string[] = [];
if (FORECAST.length < gate.min || FORECAST.length > gate.max) {
  problems.push(`length ${FORECAST.length} outside ${gate.min}-${gate.max}`);
}
if (FORECAST.trim() === "") problems.push("blank");
if (FORECAST.includes("\n")) problems.push("must be a single line");
if (!/\d/.test(FORECAST)) problems.push("the forecast needs a number");
if (!FORECAST.includes("2027") && !/rent|landlord/i.test(FORECAST)) {
  problems.push("the forecast needs a concrete scene");
}
if (problems.length > 0) throw new Error(problems.join("; "));

mkdirSync("/output", { recursive: true });
writeFileSync(gate.path, FORECAST + "\n", "utf8");
process.stdout.write(`entry.txt: ${FORECAST.length} chars\n`);
