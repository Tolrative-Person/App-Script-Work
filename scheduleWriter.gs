/**
 * ============================================================
 * scheduleWriter.gs
 * ------------------------------------------------------------
 * Writes generated schedules into Schedule_Preview.
 * Version : 2.0
 * ============================================================
 */

const ScheduleWriter = (() => {

  /**
   * ----------------------------------------------------------
   * Display names for schedule tasks
   * ----------------------------------------------------------
   */
  const TASK_LABELS = {

    girlsPickup: "Girls Pickup",

    boysPickup: "Boys Pickup",

    
    nearDelivery: "BH1 & BH2 Delivery",

    farDelivery: "OMV & GIRLS Delivery",

    washing: "Washing",

    ironing: "Ironing",

    folding: "Folding"

  };

  /**
   * ----------------------------------------------------------
   * Logger Preview
   * ----------------------------------------------------------
   */
  function writeSchedulePreview(schedule) {

    Logger.log(
      "========== DAILY SCHEDULE =========="
    );

    Object.keys(schedule).forEach(task => {

      Logger.log(
        "TASK : " +
        (TASK_LABELS[task] || task)
      );

      if (schedule[task].length === 0) {

        Logger.log(
          "(No employees assigned)"
        );

      } else {

        schedule[task].forEach(emp => {

          Logger.log(
            emp.id +
            " - " +
            emp.name
          );

        });

      }

      Logger.log(
        "----------------------------"
      );

    });

  }

  /**
   * ----------------------------------------------------------
   * Write Schedule Preview Sheet
   * ----------------------------------------------------------
   */
  function writeSchedule(schedule) {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet =
    ss.getSheetByName(
      SHEETS.SCHEDULE_PREVIEW
    );

  if (!sheet) {

    Logger.log(
      "[ERROR] Schedule Preview sheet not found."
    );

    return false;

  }

  //--------------------------------------------------------
  // Clear previous schedule
  //--------------------------------------------------------

  sheet.clearContents();

  //--------------------------------------------------------
  // Header
  //--------------------------------------------------------

  sheet.getRange(1,1,1,5).setValues([[
    "Task",
    "Employee ID",
    "Employee Name",
    "Gender",
    "Date"
  ]]);

  //--------------------------------------------------------
  // Today's date
  //--------------------------------------------------------

  const today =
    Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "yyyy-MM-dd"
    );

  //--------------------------------------------------------
  // Build rows
  //--------------------------------------------------------

  const rows = [];

  Object.keys(schedule).forEach(task => {

    schedule[task].forEach(emp => {

      rows.push([

        TASK_LABELS[task] || task,

        emp.id,

        emp.name,

        emp.gender,

        today

      ]);

    });

  });

  //--------------------------------------------------------
  // Write rows
  //--------------------------------------------------------

  if (rows.length > 0) {

    sheet
      .getRange(
        2,
        1,
        rows.length,
        5
      )
      .setValues(rows);

  }

  Logger.log(
    "[INFO] Schedule Preview written successfully."
  );

  return true;

}

  return {

    writeSchedulePreview,

    writeSchedule

  };

})();