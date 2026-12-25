import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import Papa from "papaparse";
import { readXlsx } from "../src/lib/utilities/xlsx-reader.js";

const image = new URL("./fixtures/screenshot-table.png", import.meta.url)
  .pathname;

test("exclude OCR rows from every export without losing edits or source row numbering", async ({
  page,
  context,
}, info) => {
  test.setTimeout(60000);
  const api = [];
  await context.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.pathname.startsWith("/api/")) api.push(u.pathname);
    return u.hostname === "127.0.0.1" && !u.pathname.startsWith("/api/")
      ? route.continue()
      : route.abort();
  });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/screenshot-to-spreadsheet/");
  const file = page.locator("#screenshot-file");
  await file.setInputFiles(image);
  await page.locator("#screenshot-run").click();
  const table = page.getByRole("table", { name: "Editable extracted table" });
  await expect(table.getByRole("textbox")).toHaveCount(16, { timeout: 30000 });
  const omit = table.getByRole("checkbox", {
    name: "Export row 2",
    exact: true,
  });
  await expect(omit).toBeChecked({ timeout: 3000 });
  const edited = table.getByRole("textbox", {
    name: "Row 2, column 1",
    exact: true,
  });
  await edited.fill("000009");
  const all = await table
    .locator("tbody tr")
    .evaluateAll((rows) =>
      rows.map((row) =>
        [...row.querySelectorAll('input[type="text"]')].map(
          (input) => input.value,
        ),
      ),
    );
  const expected = all.filter((_, index) => index !== 1);
  await omit.focus();
  await omit.press("Space");
  await expect(omit).not.toBeChecked();
  await expect(page.locator("#screenshot-summary")).toContainText(
    "3 of 4 rows selected for export",
  );
  await expect(edited).toHaveValue("000009");
  await edited.focus();
  await expect(page.locator("#screenshot-overlay rect")).toHaveCount(1);
  await page.locator("#screenshot-copy").click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText()))
      .split(/\r?\n/)
      .map((line) => line.split("\t")),
  ).toEqual(expected);
  const download = async (id) => {
    const [asset] = await Promise.all([
      page.waitForEvent("download"),
      page.locator(id).click(),
    ]);
    return readFile(await asset.path());
  };
  expect(
    Papa.parse((await download("#screenshot-csv")).toString()).data,
  ).toEqual(expected);
  expect(
    (await readXlsx(await download("#screenshot-xlsx"))).sheets[0].rows,
  ).toEqual(expected);
  await page.screenshot({ path: info.outputPath("excluded-row-mobile.png") });
  await omit.check();
  expect(
    (await readXlsx(await download("#screenshot-xlsx"))).sheets[0].rows,
  ).toEqual(all);
  for (const checkbox of await table.getByRole("checkbox").all())
    await checkbox.uncheck();
  await expect(page.locator("#screenshot-summary")).toContainText(
    "0 of 4 rows selected for export",
  );
  for (const id of ["#screenshot-copy", "#screenshot-csv", "#screenshot-xlsx"])
    await expect(page.locator(id)).toBeDisabled();
  await page.locator("#screenshot-clear").click();
  await file.setInputFiles(image);
  await page.locator("#screenshot-run").click();
  await expect(omit).toBeChecked({ timeout: 30000 });
  await expect(edited).toHaveValue("000123");
  expect(api).toEqual([]);
});
