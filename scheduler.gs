/**
 * ============================================================
 * scheduler.gs
 * ------------------------------------------------------------
 * Generates Daily Schedule
 * Version : 2.1
 * ============================================================
 */

const Scheduler = (() => {

  function generateSchedule() {

    Logger.log("========== SCHEDULER START ==========");

    //--------------------------------------------------------
    // Dashboard
    //--------------------------------------------------------

    const dashboard =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.DASHBOARD
        );

    if (dashboard) {

      const status =
        dashboard.getRange("K2").getValue();

      const today =
        Utilities.formatDate(
          new Date(),
          Session.getScriptTimeZone(),
          "dd-MM-yyyy"
        );

      const dashboardDate =
        dashboard.getRange("A2").getDisplayValue();

      if (

        status === STATUS.FINALIZED &&
        dashboardDate === today

      ) {

        Logger.log(
          "[WARNING] Today's schedule already finalized."
        );

        return {

          success: false,

          message:
            "Today's schedule has already been finalized."

        };

      }

    }

    //--------------------------------------------------------
    // Read Today's Input
    //--------------------------------------------------------

    const dayContext =
      DailyInput.getTodayInput();

    Logger.log("========== DAY CONTEXT ==========");

    Logger.log(
      JSON.stringify(
        dayContext,
        null,
        2
      )
    );

    //--------------------------------------------------------
    // Load Employees
    //--------------------------------------------------------

    const employeeResult =
      EmployeeService.loadEmployees();

    if (!employeeResult.success) {

      Logger.log(
        "[ERROR] Employee loading failed."
      );

      return employeeResult;

    }

    Logger.log(
      "Employees Loaded : " +
      EmployeeService.getAllEmployees().length
    );

    //--------------------------------------------------------
    // Load Settings
    //--------------------------------------------------------

    SettingsManager.load();

    //--------------------------------------------------------
    // Load Statistics
    //--------------------------------------------------------

    Statistics.loadStatistics();
    Statistics.attachStatistics(
      EmployeeService.getAllEmployees()
    );

    //--------------------------------------------------------
    // Apply Attendance
    //--------------------------------------------------------

    AttendanceService.applyTodayAttendance();

    Logger.log(
      "Present Employees : " +
      EmployeeService.getPresentEmployees().length
    );

    Logger.log(
      "Absent Employees : " +
      AttendanceService
        .getAbsentEmployees()
        .join(", ")
    );

    //--------------------------------------------------------
    // Validate
    //--------------------------------------------------------

    const validation =
      Validation.validate(dayContext);

    if (!validation.success) {

      Logger.log("[ERROR] Validation Failed");

      validation.errors.forEach(error => {
        Logger.log(error);
      });

      return {
        success: false,
        message: validation.errors.join("\n"),
        errors: validation.errors
      };

    }

    //--------------------------------------------------------
    // Generate Schedule
    //--------------------------------------------------------

    const schedule =
      AssignmentEngine.generateDailyAssignments(
        dayContext
      );

    Logger.log(
      "========== GENERATED SCHEDULE =========="
    );

    Logger.log(
      JSON.stringify(
        schedule,
        null,
        2
      )
    );

    Logger.log(
      "Girls Pickup : " +
      schedule.girlsPickup.length
    );

    Logger.log(
      "Boys Pickup : " +
      schedule.boysPickup.length
    );

    Logger.log(
      "Near Delivery : " +
      schedule.nearDelivery.length
    );

    Logger.log(
      "Far Delivery : " +
      schedule.farDelivery.length
    );

    Logger.log(
      "Washing : " +
      schedule.washing.length
    );

    Logger.log(
      "Ironing : " +
      schedule.ironing.length
    );

    Logger.log(
      "Folding : " +
      schedule.folding.length
    );

    //--------------------------------------------------------
    // Cache Schedule
    //--------------------------------------------------------

    CacheService
      .getScriptCache()
      .put(

        "TODAY_SCHEDULE",

        JSON.stringify(schedule),

        21600

      );

    //--------------------------------------------------------
    // Preview
    //--------------------------------------------------------

    ScheduleWriter.writeSchedulePreview(
      schedule
    );

    ScheduleWriter.writeSchedule(
      schedule
    );

    //--------------------------------------------------------
    // Dashboard Status
    //--------------------------------------------------------

    if (dashboard) {

      dashboard
        .getRange("I2")
        .setValue("YES");

      dashboard
        .getRange("J2")
        .setValue("NO");

      dashboard
        .getRange("K2")
        .setValue(
          STATUS.PREVIEW
        );

    }

    //--------------------------------------------------------
    // Dashboard Metrics
    //--------------------------------------------------------

    DashboardService.update(
      schedule,
      dayContext
    );

    if (validation.warnings.length > 0) {

      dashboard
        .getRange("L2")
        .setValue(
          validation.warnings.join(", ")
        );

    }

    //--------------------------------------------------------
    // Finished
    //--------------------------------------------------------

    Logger.log(
      "[INFO] Schedule generated successfully."
    );

    return {

      success: true,

      schedule,

      message:
        SUCCESS.SCHEDULE_GENERATED

    };

  }

  return {

    generateSchedule

  };

})();