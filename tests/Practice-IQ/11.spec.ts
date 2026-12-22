async function getTableRowsAndMatch(page, targetName) {
  const table = page.locator("table#users-table");
  const rowsLocator = table.locator("tbody tr");
  await rowsLocator.first().waitFor({ state: "visible" });

  // 1. Extract column headers
  const rawHeaders = await table.locator("thead th").allInnerTexts();
  const headers = rawHeaders.map((h, index) => h.trim() || `column_${index}`);

  // 2. Store all rows & columns as an array of objects
  const rowCount = await rowsLocator.count();
  const allRows = [];

  for (let i = 0; i < rowCount; i++) {
    const row = rowsLocator.nth(i);
    const cells = (await row.locator("td").allInnerTexts()).map((c) => c.trim());

    const rowObject = { _rowIndex: i };
    headers.forEach((header, colIndex) => {
      rowObject[header] = cells[colIndex] ?? "";
    });

    allRows.push(rowObject);
  }

  // 3. Match a single row based on a condition on 1 column
  const matchedRow = allRows.find((r) => r["Name"] === targetName);

  // If you need multiple matching rows, use:
  // const activeAdmins = allRows.filter((r) => r["Role"] === "Admin" && r["Status"] === "Active");

  return { allRows, matchedRow };
}