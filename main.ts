import * as fs from "fs";
import * as path from "path";

// The 3-Ingredient Home Recipe That Tastes Expensive
// Trio: butter, eggs, Parmesan. Trick: browning the butter until
// nutty-amber before spooning it foaming over the eggs — that one
// technique turns three cheap staples into a Paris-bistro plate.
const line =
  "Brown 60g butter on medium 3 min till nutty-amber, spoon foaming over 3 lacy, runny-yolked eggs, shower 20g shaved Parmesan — $18 bistro brunch for pennies.";

const outputDir = "/output";
const outputPath = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${outputPath}`);
console.log(line);
