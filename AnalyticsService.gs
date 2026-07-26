/**
 * ============================================================
 * AnalyticsService.gs
 * ------------------------------------------------------------
 * Scheduler analytics.
 * ============================================================
 */

const AnalyticsService = (() => {

  /**
   * Employee utilization
   */
  function utilization() {

    Statistics.loadStatistics();

    EmployeeService.loadEmployees();

    const employees = EmployeeService.getAllEmployees();

    Statistics.attachStatistics(employees);

    return employees.map(emp => ({

      id: emp.id,

      name: emp.name,

      assignments: emp.statistics.totalAssignments

    }));

  }

  /**
   * Task distribution
   */
  function taskDistribution() {

    Statistics.loadStatistics();

    EmployeeService.loadEmployees();

    const employees = EmployeeService.getAllEmployees();

    Statistics.attachStatistics(employees);

    return {

      pickup: employees.reduce((a,e)=>a+e.statistics.pickup,0),

      delivery: employees.reduce((a,e)=>a+e.statistics.delivery,0),

      washing: employees.reduce((a,e)=>a+e.statistics.washing,0),

      ironing: employees.reduce((a,e)=>a+e.statistics.ironing,0),

      folding: employees.reduce((a,e)=>a+e.statistics.folding,0)

    };

  }

  /**
   * Find busiest employee
   */
  function busiestEmployee() {

    const list = utilization();

    list.sort((a,b)=>

      b.assignments-a.assignments

    );

    return list[0];

  }

  /**
   * Find least utilized employee
   */
  function leastUtilizedEmployee() {

    const list = utilization();

    list.sort((a,b)=>

      a.assignments-b.assignments

    );

    return list[0];

  }

  return {

    utilization,

    taskDistribution,

    busiestEmployee,

    leastUtilizedEmployee

  };

})();