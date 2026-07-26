/**
 * ============================================================
 * assignmentHistory.gs
 * ============================================================
 */

const AssignmentHistory = (() => {

  function save(rows) {

    const historySheet =
      SpreadsheetApp
      .getActiveSpreadsheet()
      .getSheetByName(
        SHEETS.ASSIGNMENT_HISTORY
      );

    if (!historySheet) {
      return false;
    }

    rows.forEach(row => {

      historySheet.appendRow([

        row.Date,

        row["Employee ID"],

        row.Name,

        row.Gender,

        row.Task

      ]);

    });

    Logger.log("Assignment history updated.");

    return true;

  }

  return {

    save

  };

})();