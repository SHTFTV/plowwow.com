import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

for (const page of ["calculator-embed", "snow-removal-calculator"]) {
  it(page + " keeps measurement controls accessible while prices are pending", () => {
    const html = readFileSync("public/" + page + "/index.html", "utf8");
    const doc = new DOMParser().parseFromString(html, "text/html");
    for (const id of ["result", "manual", "commercial"]) {
      doc.getElementById(id)!.hidden = false;
    }
    expect(doc.getElementById("choices")!.hidden).toBe(true);
    for (const id of ["map", "lot", "walk", "measure", "finish", "issue", "price"]) {
      expect(doc.getElementById(id)!.closest("[hidden]")).toBeNull();
    }
  });
}
