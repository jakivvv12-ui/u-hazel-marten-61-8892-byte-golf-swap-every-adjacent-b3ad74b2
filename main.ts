import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync("/input/" + name, "utf8");
  const body = text && !text.endsWith("\n") ? text + "\n" : text;
  const lines = body.split("\n");
  const swappedLines = lines.map((line) => {
    const characters = [...line];
    for (let index = 0; index + 1 < characters.length; index += 2) {
      const held = characters[index];
      characters[index] = characters[index + 1];
      characters[index + 1] = held;
    }
    return characters.join("");
  });
  writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swappedLines.join("\n"));
}
