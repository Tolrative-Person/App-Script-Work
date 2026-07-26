/**
 * ============================================================
 * historyService.gs
 * ------------------------------------------------------------
 * Stores finalized schedules into Assignment_History.
 * Version : 2.0
 * ============================================================
 */

const HistoryService = (() => {

  /**
   * Display labels for history
   */
  const TASK_LABELS = {

    girlsPickup: "Girls Pickup",

    boysPickup: "Boys Pickup",

    nearDelivery: "Near Delivery",

    farDelivery: "Far Delivery",

    washing: "Washing",

    ironing: "Ironing",

    folding: "Folding"

  };

  /**
   * ----------------------------------------------------------
   * Save today's finalized schedule
   * ----------------------------------------------------------
   */
  function saveHistory(schedule) {

    const rows = [];

    const today = Utilities.formatDate(

      new Date(),

      Session.getScriptTimeZone(),

      "yyyy-MM-dd"

    );

    Object.keys(schedule).forEach(task => {

      schedule[task].forEach(emp => {

        rows.push([

          today,

          emp.id,

          emp.name,

          emp.gender,

          TASK_LABELS[task] || task

        ]);

      });

    });

    if (rows.length === 0) {

      return {

        success: false,

        message: "No assignments to save."

      };

    }

    const sheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.ASSIGNMENT_HISTORY
        );

    if (!sheet) {

      return {

        success: false,

        message:
          "Assignment_History sheet not found."

      };

    }

    //--------------------------------------------------------
    // Header
    //--------------------------------------------------------

    if (sheet.getLastRow() === 0) {

      sheet.appendRow([

        "Date",

        "Employee ID",

        "Employee Name",

        "Gender",

        "Task"

      ]);

    }

    //--------------------------------------------------------
    // Append History
    //--------------------------------------------------------

    sheet
      .getRange(

        sheet.getLastRow() + 1,

        1,

        rows.length,

        rows[0].length

      )
      .setValues(rows);

    Logger.log(
      "[INFO] Assignment history updated."
    );

    return {

      success: true

    };

  }

  /**
   * ----------------------------------------------------------
   * Read Assignment History
   * ----------------------------------------------------------
   */
  function getHistory() {

    return SheetManager.readAsObjects(

      SHEETS.ASSIGNMENT_HISTORY

    );

  }

  /**
   * ----------------------------------------------------------
   * Clear Assignment History
   * ----------------------------------------------------------
   */
  function clearHistory() {

    return SheetManager.clearSheet(

      SHEETS.ASSIGNMENT_HISTORY

    );

  }

  return {

    saveHistory,

    getHistory,

    clearHistory

  };

})();