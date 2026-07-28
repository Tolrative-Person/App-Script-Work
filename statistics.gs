/**
 * ============================================================
 * statistics.gs
 * ------------------------------------------------------------
 * Handles loading, updating and saving employee statistics.
 * Version : 2.0
 * ============================================================
 */

const Statistics = (() => {

  let statisticsMap = {};

  /**
   * ----------------------------------------------------------
   * Load Statistics
   * ----------------------------------------------------------
   */
  function loadStatistics() {

    const result = SheetManager.readAsObjects(
      SHEETS.EMPLOYEE_STATISTICS
    );

    if (!result.success) {

      logError(result.message);

      return false;

    }

    statisticsMap = {};

    result.data.forEach(row => {

      statisticsMap[row["Employee ID"]] = {

        totalAssignments:
          Number(row["Total Assignments"]) || 0,

        pickup:
          Number(row["Pickup"]) || 0,

        delivery:
          Number(row["Delivery"]) || 0,

        washing:
          Number(row["Washing"]) || 0,

        ironing:
          Number(row["Ironing"]) || 0,

        folding:
          Number(row["Folding"]) || 0,

        difficultyScore:
          Number(row["Difficulty Score"]) || 0,

        lastTask:
          row["Last Task"] || "",

        lastAssignedDate:
          row["Last Assigned Date"] || ""

      };

    });

    logInfo("Employee statistics loaded.");

    return true;

  }

  /**
   * ----------------------------------------------------------
   * Empty Statistics
   * ----------------------------------------------------------
   */
  function createEmptyStatistics() {

    return {

      totalAssignments: 0,

      pickup: 0,

      delivery: 0,

      washing: 0,

      ironing: 0,

      folding: 0,

      difficultyScore: 0,

      lastTask: "",

      lastAssignedDate: ""

    };

  }

  /**
   * ----------------------------------------------------------
   * Attach Statistics
   * ----------------------------------------------------------
   */
  function attachStatistics(employees) {

    employees.forEach(employee => {

      if (!statisticsMap[employee.id]) {

        statisticsMap[employee.id] =
          createEmptyStatistics();

      }

      employee.statistics =
        statisticsMap[employee.id];

    });

  }

  /**
   * ----------------------------------------------------------
   * Get Statistics
   * ----------------------------------------------------------
   */
  function getStatistics(employeeId) {

    return statisticsMap[employeeId];

  }

  /**
   * ----------------------------------------------------------
   * Record Assignment
   * ----------------------------------------------------------
   */
  function recordAssignment(employee, task) {

    let stats =
      statisticsMap[employee.id];

    if (!stats) {

      stats =
        createEmptyStatistics();

      statisticsMap[employee.id] = stats;

    }

    employee.statistics = stats;

    stats.totalAssignments++;

    switch (task) {

      case TASKS.GIRLS_PICKUP:

      case TASKS.BOYS_PICKUP:

        stats.pickup++;

        break;

      case TASKS.NEAR_DELIVERY:

      case TASKS.FAR_DELIVERY:

        stats.delivery++;

        break;

      case TASKS.WASHING:

        stats.washing++;

        break;

      case TASKS.IRONING:

        stats.ironing++;

        break;

      case TASKS.FOLDING:

        stats.folding++;

        break;

    }

    stats.lastTask = task;

    stats.lastAssignedDate =
      Utilities.formatDate(

        new Date(),

        Session.getScriptTimeZone(),

        "yyyy-MM-dd"

      );

  }

  /**
 * ----------------------------------------------------------
 * Save Statistics
 * ----------------------------------------------------------
 */
function saveStatistics() {

  Logger.log("========== SAVING EMPLOYEE STATISTICS ==========");

  const rows = [];

  Object.keys(statisticsMap).forEach(employeeId => {

    const s = statisticsMap[employeeId];

    rows.push({

      "Employee ID": employeeId,

      "Total Assignments": Number(s.totalAssignments) || 0,

      "Pickup": Number(s.pickup) || 0,

      "Delivery": Number(s.delivery) || 0,

      "Washing": Number(s.washing) || 0,

      "Ironing": Number(s.ironing) || 0,

      "Folding": Number(s.folding) || 0,

      "Difficulty Score": Number(s.difficultyScore) || 0,

      "Last Task": s.lastTask || "",

      "Last Assigned Date": s.lastAssignedDate || ""

    });

  });

  Logger.log(
    "[INFO] Statistics Rows : " + rows.length
  );

  Logger.log(
    JSON.stringify(rows, null, 2)
  );

  if (rows.length === 0) {

    Logger.log(
      "[ERROR] No statistics available to save."
    );

    return {

      success: false,

      message: "Statistics map is empty."

    };

  }

  const result =
    SheetManager.writeObjects(
      SHEETS.EMPLOYEE_STATISTICS,
      rows
    );

  Logger.log(
    "[INFO] SheetManager Result : " +
    JSON.stringify(result)
  );

  if (result && result.success === false) {

    Logger.log(
      "[ERROR] Statistics save failed."
    );

    return result;

  }

  Logger.log(
    "========== EMPLOYEE STATISTICS SAVED =========="
  );

  return {

    success: true,

    message: "Employee statistics saved successfully."

  };

}
  /**
   * ----------------------------------------------------------
   * Public API
   * ----------------------------------------------------------
   */
  return {

    loadStatistics,

    attachStatistics,

    getStatistics,

    recordAssignment,

    saveStatistics

  };

})();

/**
 * ----------------------------------------------------------
 * Test Statistics Read
 * ----------------------------------------------------------
 */
function testStatisticsRead() {

  const rows =
    SheetManager.readAsObjects(
      SHEETS.EMPLOYEE_STATISTICS
    );

  Logger.log(
    JSON.stringify(rows, null, 2)
  );

}

/**
 * ----------------------------------------------------------
 * Initialize Employee Statistics
 * Run only once.
 * ----------------------------------------------------------
 */
function initializeStatistics() {

  const employeesResult =
    SheetManager.readAsObjects(
      SHEETS.EMPLOYEE_MASTER
    );

  if (!employeesResult.success) {

    Logger.log(
      "Unable to read Employee_Master"
    );

    return;

  }

  const rows =
    employeesResult.data.map(emp => ({

      "Employee ID":
        emp["Employee ID"],

      "Total Assignments": 0,

      "Pickup": 0,

      "Delivery": 0,

      "Washing": 0,

      "Ironing": 0,

      "Folding": 0,

      "Difficulty Score": 0,

      "Last Task": "",

      "Last Assigned Date": ""

    }));

  const result =
    SheetManager.writeObjects(

      SHEETS.EMPLOYEE_STATISTICS,

      rows

    );

  Logger.log(result);

}