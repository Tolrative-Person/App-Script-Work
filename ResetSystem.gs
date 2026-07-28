function resetSystem() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Dashboard
  const dashboard = ss.getSheetByName(SHEETS.DASHBOARD);
  dashboard.getRange("G2").setValue("NO");
  dashboard.getRange("H2").setValue("NO");
  dashboard.getRange("I2").setValue("Ready");
  dashboard.getRange("J2").clearContent();
  dashboard.getRange("K2").setValue("");
  dashboard.getRange("L2").clearContent();

  // Schedule Preview
  const preview = ss.getSheetByName(SHEETS.SCHEDULE_PREVIEW);
  if (preview.getLastRow() > 1) {
    preview.getRange(2, 1, preview.getLastRow() - 1, preview.getLastColumn()).clearContent();
  }

  // Final Schedule
  const finalSheet = ss.getSheetByName(SHEETS.FINAL_SCHEDULE);
  if (finalSheet.getLastRow() > 1) {
    finalSheet.getRange(2, 1, finalSheet.getLastRow() - 1, finalSheet.getLastColumn()).clearContent();
  }

  // Assignment History
  const history = ss.getSheetByName(SHEETS.ASSIGNMENT_HISTORY);
  if (history.getLastRow() > 1) {
    history.getRange(2, 1, history.getLastRow() - 1, history.getLastColumn()).clearContent();
  }

  // Employee Statistics
  const stats = ss.getSheetByName(SHEETS.EMPLOYEE_STATISTICS);
  if (stats.getLastRow() > 1) {
    const rows = stats.getLastRow() - 1;
    const cols = stats.getLastColumn();
    const values = stats.getRange(2, 1, rows, cols).getValues();

    for (let i = 0; i < values.length; i++) {
      for (let j = 1; j <= 7; j++) values[i][j] = 0; // assignment counters
      values[i][8] = ""; // last task
      values[i][9] = ""; // last assigned date
    }

    stats.getRange(2, 1, rows, cols).setValues(values);
  }

  Logger.log("System reset complete.");
}
