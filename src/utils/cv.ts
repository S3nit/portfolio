import { readFileSync } from "node:fs";
import { profile } from "../data/profile";
import { link } from "./index";

// A new Pages build runs on upload or removal. Never link a missing or mislabeled file.
function getCvUrl() {
  try {
    const file = readFileSync("public/" + profile.cv);
    return file.subarray(0, 5).toString() === "%PDF-" && file.includes("%%EOF")
      ? link(profile.cv) : undefined;
  } catch {
    return undefined;
  }
}
export const cvUrl = getCvUrl();
