/**
 * ============================================================
 * ReportsService.gs
 * ------------------------------------------------------------
 * Generates daily and monthly reports.
 * ============================================================
 */

const ReportsService = (() => {

  /**
   * Daily Summary
   */
  function generateDailySummary(schedule) {

    let totalEmployees = 0;

    const summary = {};

    Object.keys(schedule).forEach(task => {

      summary[task] = schedule[task].length;

      totalEmployees += schedule[task].length;

    });

    return {

      date: Utilities.formatDate(
        new Date(),
        Session.getScriptTimeZone(),
        "yyyy-MM-dd"
      ),

      totalEmployees,

      taskSummary: summary

    };

  }

  /**
   * Monthly Assignment Summary
   */
  function generateMonthlySummary() {

    Statistics.loadStatistics();

    EmployeeService.loadEmployees();

    const employees = EmployeeService.getAllEmployees();

    Statistics.attachStatistics(employees);

    return employees.map(emp => ({

      id: emp.id,

      name: emp.name,

      totalAssignments: emp.statistics.totalAssignments,

      pickup: emp.statistics.pickup,

      delivery: emp.statistics.delivery,

      washing: emp.statistics.washing,

      ironing: emp.statistics.ironing,

      folding: emp.statistics.folding

    }));

  }

  /**
   * Print report to Logger
   */
  function printDailyReport(schedule) {

    const report = generateDailySummary(schedule);

    Logger.log("========== DAILY REPORT ==========");

    Logger.log("Date : " + report.date);

    Logger.log("Employees : " + report.totalEmployees);

    Object.keys(report.taskSummary).forEach(task => {

      Logger.log(
        task + " : " + report.taskSummary[task]
      );

    });

  }

  return {

    generateDailySummary,

    generateMonthlySummary,

    printDailyReport

  };

})();