/**
 * ============================================================
 * attendanceService.gs
 * ------------------------------------------------------------
 * Handles employee attendance.
 * Version : 2.0
 * ============================================================
 */

const AttendanceService = (() => {

  /**
   * ----------------------------------------------------------
   * Read today's absent employees
   * Reads all names from Daily_Input column H starting at H2.
   * ----------------------------------------------------------
   */
  function getAbsentEmployees() {

    const sheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.DAILY_INPUT
        );

    if (!sheet) {
      return [];
    }

    const lastRow = sheet.getLastRow();

    if (lastRow < 2) {
      return [];
    }

    const values =
      sheet
        .getRange(2, 8, lastRow - 1, 1) // H2:H
        .getDisplayValues()
        .flat();

    return values
      .map(name => String(name).trim())
      .filter(name =>
        name !== "" &&
        name !== "null" &&
        name !== "undefined"
      );

  }

  /**
   * ----------------------------------------------------------
   * Apply today's attendance
   * ----------------------------------------------------------
   */
  function applyTodayAttendance() {

    const absentEmployees =
      getAbsentEmployees();

    Logger.log(
      "[INFO] Absent Employees : " +
      JSON.stringify(absentEmployees)
    );

    EmployeeService.applyAttendance(
      absentEmployees
    );

    Logger.log(
      "[INFO] Present Employees : " +
      EmployeeService.getPresentEmployees().length
    );

    return true;

  }

  /**
   * ----------------------------------------------------------
   * Mark one employee absent
   * ----------------------------------------------------------
   */
  function markAbsent(employeeName) {

    EmployeeService.applyAttendance([
      String(employeeName).trim()
    ]);

  }

  /**
   * ----------------------------------------------------------
   * Mark all employees present
   * ----------------------------------------------------------
   */
  function markAllPresent() {

    EmployeeService.applyAttendance([]);

  }

  /**
   * ----------------------------------------------------------
   * Present employees
   * ----------------------------------------------------------
   */
  function getPresentEmployees() {

    return EmployeeService.getPresentEmployees();

  }

  /**
   * ----------------------------------------------------------
   * Alias
   * ----------------------------------------------------------
   */
  function getAbsentEmployeeIds() {

    return getAbsentEmployees();

  }

  return {

    applyTodayAttendance,

    getPresentEmployees,

    getAbsentEmployees,

    getAbsentEmployeeIds,

    markAbsent,

    markAllPresent

  };

})();