/**
 * ============================================================
 * Multi-select dropdown with Toggle
 * Daily_Input -> Column F (Absent Employees)
 * ============================================================
 */
function onEdit(e) {

  if (!e || !e.range) return;

  const sheet = e.range.getSheet();

  // Only run on Daily_Input sheet
  if (sheet.getName() !== "Daily_Input") return;

  // Only Column F
  if (e.range.getColumn() !== 6) return;

  // Ignore header
  if (e.range.getRow() < 2) return;

  const newValue = e.value;

  if (!newValue) return;

  const oldValue = e.oldValue || "";

  // First selection
  if (oldValue === "") {
    return;
  }

  let values = oldValue
    .split(",")
    .map(v => v.trim())
    .filter(v => v !== "");

  const index = values.indexOf(newValue);

  if (index >= 0) {

    // Already selected -> remove it
    values.splice(index, 1);

  } else {

    // Not selected -> add it
    values.push(newValue);

  }

  e.range.setValue(values.join(", "));
}