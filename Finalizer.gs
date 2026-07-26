/**
 * ============================================================
 * finalizer.gs
 * ------------------------------------------------------------
 * Finalizes today's generated schedule.
 * Version : 2.2
 * ============================================================
 */

const Finalizer = (() => {

  const TASK_LABELS = {

    girlsPickup: "Girls Pickup",

    boysPickup: "Boys Pickup",

    nearDelivery: "BH1 & BH2 Delivery",

    farDelivery: "OMV & GIRLS Delivery",

    washing: "Washing",

    ironing: "Ironing",

    folding: "Folding"

  };

  function finalizeSchedule() {

    //--------------------------------------------------------
    // Dashboard
    //--------------------------------------------------------

    const dashboard =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.DASHBOARD
        );

    if (!dashboard) {

      return {
        success: false,
        message: "Dashboard sheet not found."
      };

    }

    //--------------------------------------------------------
    // Prevent Duplicate Finalization
    //--------------------------------------------------------

    const status =
      dashboard.getRange("K2").getValue();

    if (status === STATUS.FINALIZED) {

      return {
        success: false,
        message: "Today's schedule has already been finalized."
      };

    }

    //--------------------------------------------------------
    // Read Cached Schedule
    //--------------------------------------------------------

    const cache =
      CacheService.getScriptCache();

    const cachedSchedule =
      cache.get("TODAY_SCHEDULE");

    if (!cachedSchedule) {

      return {
        success: false,
        message: "No generated schedule found. Generate schedule first."
      };

    }

    const schedule =
      JSON.parse(cachedSchedule);

    //--------------------------------------------------------
    // Read Today's Input
    //--------------------------------------------------------

    const input =
      DailyInput.getTodayInput();

    //--------------------------------------------------------
    // Final Schedule Sheet
    //--------------------------------------------------------

    const sheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.FINAL_SCHEDULE
        );

    if (!sheet) {

      return {
        success: false,
        message: "Final_Schedule sheet not found."
      };

    }

    sheet.clearContents();

    sheet
      .getRange(1, 1, 1, 5)
      .setValues([[
        "Task",
        "Employee ID",
        "Employee Name",
        "Gender",
        "Date"
      ]]);

    const today =
      Utilities.formatDate(
        new Date(),
        Session.getScriptTimeZone(),
        "yyyy-MM-dd"
      );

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

    //--------------------------------------------------------
    // Save Assignment History
    //--------------------------------------------------------

    const historyResult =
      HistoryService.saveHistory(schedule);

    if (!historyResult.success) {

      return historyResult;

    }

    //--------------------------------------------------------
    // Save Employee Statistics
    //--------------------------------------------------------

    const statisticsResult =
      Statistics.saveStatistics();

    if (
      statisticsResult &&
      statisticsResult.success === false
    ) {

      return statisticsResult;

    }

    //--------------------------------------------------------
    // Clear Preview Sheet
    //--------------------------------------------------------

    const preview =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.SCHEDULE_PREVIEW
        );

    if (preview) {

      preview.clearContents();

    }

    //--------------------------------------------------------
    // Dashboard Buttons
    //--------------------------------------------------------

    dashboard
      .getRange("J2")
      .setValue("YES");

    dashboard
      .getRange("K2")
      .setValue(
        STATUS.FINALIZED
      );

    //--------------------------------------------------------
    // Refresh Dashboard Metrics
    //--------------------------------------------------------

    DashboardService.update(
      schedule,
      input
    );

    //--------------------------------------------------------
    // Remove Cached Schedule
    //--------------------------------------------------------

    cache.remove(
      "TODAY_SCHEDULE"
    );

    Logger.log(
      "[INFO] Schedule finalized successfully."
    );

    return {

      success: true,

      schedule,

      message:
        SUCCESS.SCHEDULE_FINALIZED

    };

  }

  return {

    finalizeSchedule

  };

})();