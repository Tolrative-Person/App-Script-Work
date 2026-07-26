/**
 * ============================================================
 * resetService.gs
 * ------------------------------------------------------------
 * Resets today's generated schedule.
 *
 * Responsibilities
 * - Clear Schedule Preview
 * - Clear Final Schedule
 * - Clear cached schedule
 * - Reset employee assignments
 * - Reset Dashboard status
 *
 * Does NOT modify:
 *   • Assignment History
 *   • Employee Statistics
 * ============================================================
 */

const ResetService = (() => {

  /**
   * ----------------------------------------------------------
   * Reset Today's Schedule
   * ----------------------------------------------------------
   */
  function resetSchedule() {

    const ss =
      SpreadsheetApp.getActiveSpreadsheet();

    //--------------------------------------------------------
    // Schedule Preview
    //--------------------------------------------------------

    const preview =
      ss.getSheetByName(
        SHEETS.SCHEDULE_PREVIEW
      );

    if (preview) {

      preview.clearContents();

      preview.getRange(1, 1, 1, 4).setValues([[
        "Task",
        "Employee ID",
        "Employee Name",
        "Date"
      ]]);

    }

    //--------------------------------------------------------
    // Final Schedule
    //--------------------------------------------------------

    const finalSheet =
      ss.getSheetByName(
        SHEETS.FINAL_SCHEDULE
      );

    if (finalSheet) {

      finalSheet.clearContents();

      finalSheet.getRange(1, 1, 1, 5).setValues([[
        "Task",
        "Employee ID",
        "Employee Name",
        "Gender",
        "Date"
      ]]);

    }

    //--------------------------------------------------------
    // Clear Employee Assignments
    //--------------------------------------------------------

    EmployeeService.clearAssignments();

    //--------------------------------------------------------
    // Remove Cached Schedule
    //--------------------------------------------------------

    CacheService
      .getScriptCache()
      .remove("TODAY_SCHEDULE");

    //--------------------------------------------------------
    // Dashboard
    //--------------------------------------------------------

    const dashboard =
      ss.getSheetByName(
        SHEETS.DASHBOARD
      );

    if (dashboard) {

      // Generate Schedule
      dashboard
        .getRange("I2")
        .setValue("NO");

      // Finalize Schedule
      dashboard
        .getRange("J2")
        .setValue("NO");

      // Status
      dashboard
        .getRange("K2")
        .setValue("Not Generated");

      // Warnings
      dashboard
        .getRange("L2")
        .clearContent();

      // Total Assigned
      dashboard
        .getRange("M2")
        .setValue(0);

    }

    Logger.log(
      "[INFO] Schedule reset successfully."
    );

    return {

      success: true,

      message:
        "Schedule reset successfully."

    };

  }

  /**
   * ----------------------------------------------------------
   * Clear Preview Only
   * ----------------------------------------------------------
   */
  function clearPreview() {

    return SheetManager.clearSheet(
      SHEETS.SCHEDULE_PREVIEW
    );

  }

  /**
   * ----------------------------------------------------------
   * Clear Final Schedule Only
   * ----------------------------------------------------------
   */
  function clearFinalSchedule() {

    return SheetManager.clearSheet(
      SHEETS.FINAL_SCHEDULE
    );

  }

  return {

    resetSchedule,

    clearPreview,

    clearFinalSchedule

  };

})();