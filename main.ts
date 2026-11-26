import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "★☆☆☆☆ Only works nights, shows up half-finished, then drags the entire ocean around like it owns the place.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf-8");
