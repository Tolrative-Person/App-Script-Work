/**
 * ============================================================
 * finalizer.gs
 * ------------------------------------------------------------
 * Finalizes today's generated schedule.
 * Reads edited Schedule_Preview instead of cached schedule.
 * ============================================================
 */

const Finalizer = (() => {

  /**
   * Reads Schedule_Preview and rebuilds schedule object
   */
  function buildScheduleFromPreview() {

    const sheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.SCHEDULE_PREVIEW
        );

    if (!sheet) {

      throw new Error(
        "Schedule_Preview sheet not found."
      );

    }

    const values =
      sheet.getDataRange().getValues();

    if (values.length <= 1) {

      throw new Error(
        "Schedule Preview is empty."
      );

    }

    const schedule = {

      girlsPickup: [],

      boysPickup: [],

      nearDelivery: [],

      farDelivery: [],

      washing: [],

      ironing: [],

      folding: []

    };

    for (let i = 1; i < values.length; i++) {

      const row = values[i];

      const task = String(row[0]).trim();

      const employee = {

        id: row[1],

        name: row[2],

        gender: row[3]

      };

      switch (task) {

        case "Girls Pickup":
          schedule.girlsPickup.push(employee);
          break;

        case "Boys Pickup":
          schedule.boysPickup.push(employee);
          break;

        case "BH1 & BH2 Delivery":
          schedule.nearDelivery.push(employee);
          break;

        case "OMV & GIRLS Delivery":
          schedule.farDelivery.push(employee);
          break;

        case "Washing":
          schedule.washing.push(employee);
          break;

        case "Ironing":
          schedule.ironing.push(employee);
          break;

        case "Folding":
          schedule.folding.push(employee);
          break;

      }

    }

    return schedule;

  }

  function finalizeSchedule() {

    Logger.log("========== FINALIZER START ==========");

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

        message:
          "Today's schedule has already been finalized."

      };

    }

    //--------------------------------------------------------
    // Read EDITED Preview
    //--------------------------------------------------------

    let schedule;

    try {

      schedule =
        buildScheduleFromPreview();

    }

    catch (e) {

      return {

        success: false,

        message: e.message

      };

    }

    //--------------------------------------------------------
    // Today's Input
    //--------------------------------------------------------

    const input =
      DailyInput.getTodayInput();

    //--------------------------------------------------------
    // Load Employees & Statistics
    //--------------------------------------------------------

    EmployeeService.loadEmployees();

    Statistics.loadStatistics();

    Statistics.attachStatistics(
      EmployeeService.getAllEmployees()
    );

    //--------------------------------------------------------
    // Final Schedule Sheet
    //--------------------------------------------------------

    const finalSheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.FINAL_SCHEDULE
        );

    finalSheet.clearContents();

    finalSheet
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

    const taskLabels = {

      girlsPickup:
        "Girls Pickup",

      boysPickup:
        "Boys Pickup",

      nearDelivery:
        "BH1 & BH2 Delivery",

      farDelivery:
        "OMV & GIRLS Delivery",

      washing:
        "Washing",

      ironing:
        "Ironing",

      folding:
        "Folding"

    };

    Object.keys(schedule).forEach(task => {

      schedule[task].forEach(emp => {

        rows.push([

          taskLabels[task],

          emp.id,

          emp.name,

          emp.gender,

          today

        ]);

      });

    });

    if (rows.length > 0) {

      finalSheet
        .getRange(
          2,
          1,
          rows.length,
          5
        )
        .setValues(rows);

    }

    //--------------------------------------------------------
    // Assignment History
    //--------------------------------------------------------

    const historyResult =
      HistoryService.saveHistory(
        schedule
      );

    if (!historyResult.success) {

      return historyResult;

    }

    //--------------------------------------------------------
    // Employee Statistics
    //--------------------------------------------------------

    Object.keys(schedule).forEach(task => {

      schedule[task].forEach(emp => {

        const employee =
          EmployeeService.getEmployee(
            emp.id
          );

        if (employee) {

          Statistics.recordAssignment(
            employee,
            task
          );

        }

      });

    });

    const statisticsResult =
      Statistics.saveStatistics();

    if (
      statisticsResult &&
      statisticsResult.success === false
    ) {

      return statisticsResult;

    }

    //--------------------------------------------------------
    // Clear Preview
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
    // Dashboard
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
    // Refresh Dashboard
    //--------------------------------------------------------

    DashboardService.update(
      schedule,
      input
    );

    //--------------------------------------------------------
    // Remove Cache
    //--------------------------------------------------------

    CacheService
      .getScriptCache()
      .remove(
        "TODAY_SCHEDULE"
      );

    Logger.log(
      "========== FINALIZER COMPLETE =========="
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