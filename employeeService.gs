/**
 * ============================================================
 * Laundry Employee Scheduler
 * ------------------------------------------------------------
 * File: employeeService.gs
 * Version: 2.0
 *
 * Purpose:
 * Business layer for employee operations.
 * ============================================================
 */

const EmployeeService = (() => {

  let employees = [];

  /**
   * Load employees
   */
  function loadEmployees() {

    const result =
      SheetManager.readAsObjects(
        SHEETS.EMPLOYEE_MASTER
      );

    if (!result.success) {
      return result;
    }

    employees =
      result.data.map(mapEmployee);

      Logger.log("========== EMPLOYEES ==========");

employees.forEach(emp => {

  Logger.log(
    emp.name +
    " | active=" + emp.active +
    " | pickup=" + emp.skills.pickup +
    " | delivery=" + emp.skills.delivery +
    " | ironing=" + emp.skills.ironing +
    " | washing=" + emp.skills.washing +
    " | folding=" + emp.skills.folding
  );

});

    return success(
      employees,
      "Employees loaded."
    );

  }

  /**
   * Spreadsheet row -> Employee object
   */
  function mapEmployee(row) {

    return {

      id: row["Employee ID"],

      name: row["Name"],

      gender: row["Gender"],

      active:
        row["Active"] === true ||
        String(row["Active"]).toUpperCase() === "TRUE",

      skills: {

        pickup:
          row["Pickup"] === true ||
          String(row["Pickup"]).toUpperCase() === "TRUE",

        delivery: row["Delivery"] === true ||
          String(row["Delivery"]).toUpperCase() === "TRUE",

        washing: row["Washing"] === true ||
          String(row["Washing"]).toUpperCase() === "TRUE",

        ironing: row["Ironing"] === true ||
          String(row["Ironing"]).toUpperCase() === "TRUE",

        folding: row["Folding"] === true ||
          String(row["Folding"]).toUpperCase() === "TRUE"

      },

      attendance: {

        present: true

      },

      assignment: null,

      statistics: null

    };

  }

  //----------------------------------------------------------
  // Basic Getters
  //----------------------------------------------------------

  function getAllEmployees() {

    return employees;

  }

  function getEmployee(id) {

    return employees.find(
      e => e.id === id
    ) || null;

  }

  function getActiveEmployees() {

    return employees.filter(
      e => e.active
    );

  }

  function getPresentEmployees() {

    return employees.filter(e =>

      e.active &&
      e.attendance.present

    );

  }

  function getMaleEmployees() {

    return getPresentEmployees()
      .filter(e => e.gender === "M");

  }

  function getFemaleEmployees() {

    return getPresentEmployees()
      .filter(e => e.gender === "F");

  }

  //----------------------------------------------------------
  // Generic Skill Pools
  //----------------------------------------------------------

  function getPickupCandidates() {

  const list =
    getPresentEmployees()
      .filter(e => e.skills.pickup);

  Logger.log(
    "Pickup Candidates : " +
    list.map(e => e.name).join(", ")
  );

  return list;

}

  function getDeliveryCandidates() {

  const list =
    getPresentEmployees()
      .filter(e => e.skills.pickup);

  Logger.log(
    "Delivery Candidates : " +
    list.map(e => e.name).join(", ")
  );

  return list;

}

  function getWashingCandidates() {

    return getPresentEmployees()
      .filter(e => e.skills.washing);

  }

  function getIroningCandidates() {

    return getPresentEmployees()
      .filter(e => e.skills.ironing);

  }

  function getFoldingCandidates() {

    return getPresentEmployees()
      .filter(e => e.skills.folding);

  }

  //----------------------------------------------------------
  // Pickup Candidate Pools
  //----------------------------------------------------------

  function getFemalePickupCandidates() {

    return getPickupCandidates()
      .filter(e => e.gender === "F");

  }

  function getMalePickupCandidates() {

    return getPickupCandidates()
      .filter(e => e.gender === "M");

  }

  //----------------------------------------------------------
  // Delivery Candidate Pools
  //----------------------------------------------------------

  function getFemaleDeliveryCandidates() {

    return getDeliveryCandidates()
      .filter(e => e.gender === "F");

  }

  function getMaleDeliveryCandidates() {

    return getDeliveryCandidates()
      .filter(e => e.gender === "M");

  }

  //----------------------------------------------------------
  // Generic Eligible Pool
  //----------------------------------------------------------

  function getEligibleEmployees(task) {

    switch (task) {

      case TASKS.GIRLS_PICKUP:
      case TASKS.BOYS_PICKUP:
        return getPickupCandidates();

      case TASKS.NEAR_DELIVERY:
      case TASKS.FAR_DELIVERY:
        return getDeliveryCandidates();

      case TASKS.WASHING:
        return getWashingCandidates();

      case TASKS.IRONING:
        return getIroningCandidates();

      case TASKS.FOLDING:
        return getFoldingCandidates();

      default:
        return [];

    }

  }

  function countAvailable(task) {

    return getEligibleEmployees(task).length;

  }

  //----------------------------------------------------------
  // Attendance
  //----------------------------------------------------------

  function applyAttendance(absentEmployeeIds) {

    employees.forEach(employee => {

      employee.attendance.present =
      !absentEmployeeIds
        .map(name => String(name).trim())
        .includes(employee.name.trim());

    });

  }

  //----------------------------------------------------------
  // Assignment
  //----------------------------------------------------------

  function clearAssignments() {

    employees.forEach(employee => {

      employee.assignment = null;

    });

  }

  function assignTask(employeeId, task) {

    const employee =
      getEmployee(employeeId);

    if (employee) {

      employee.assignment = task;

    }

  }

  function getAssignedEmployees() {

    return getPresentEmployees()
      .filter(e => e.assignment);

  }

  function getUnassignedEmployees() {

    return getPresentEmployees()
      .filter(e => !e.assignment);

  }

  //----------------------------------------------------------
  // Public API
  //----------------------------------------------------------

  return {

    loadEmployees,

    getAllEmployees,

    getEmployee,

    getActiveEmployees,

    getPresentEmployees,

    getMaleEmployees,

    getFemaleEmployees,

    getFemalePickupCandidates,

    getMalePickupCandidates,

    getFemaleDeliveryCandidates,

    getMaleDeliveryCandidates,

    getPickupCandidates,

    getDeliveryCandidates,

    getWashingCandidates,

    getIroningCandidates,

    getFoldingCandidates,

    getEligibleEmployees,

    countAvailable,

    applyAttendance,

    clearAssignments,

    assignTask,

    getAssignedEmployees,

    getUnassignedEmployees

  };

})();