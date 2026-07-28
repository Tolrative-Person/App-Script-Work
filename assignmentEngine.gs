/**
 * ============================================================
 * assignmentEngine.gs
 * ------------------------------------------------------------
 * Generates daily employee assignments.
 * Version : 2.0
 * ============================================================
 */

const AssignmentEngine = (() => {

  /**
   * ----------------------------------------------------------
   * Fair Assignment
   * ----------------------------------------------------------
   */
  function assign(task, candidates, count) {

    const assigned = [];

    const available =
      candidates.filter(emp => !emp.assignment);

    while (
      assigned.length < count &&
      available.length > 0
    ) {

      const best =
        FairnessEngine.getBestCandidate(
          task,
          available
        );

      if (!best) break;

      best.assignment = task;

      Statistics.recordAssignment(
        best,
        task
      );

      assigned.push(best);

      const index =
        available.findIndex(
          emp => emp.id === best.id
        );

      if (index >= 0) {
        available.splice(index, 1);
      }

    }

    return assigned;

  }

  /**
   * ----------------------------------------------------------
   * Release Assignments
   * ----------------------------------------------------------
   */
  function release(employees) {

    employees.forEach(emp => {
      emp.assignment = null;
    });

  }

  /**
   * ----------------------------------------------------------
   * Assigned Employees
   * ----------------------------------------------------------
   */
  function getAssignedEmployees(employees) {

    return employees.filter(
      emp => emp.assignment
    );

  }

  /**
   * ----------------------------------------------------------
   * Assignment Check
   * ----------------------------------------------------------
   */
  function isAssigned(employee) {

    return employee.assignment !== null;

  }

  /**
   * ==========================================================
   * Generate Daily Assignments
   * ==========================================================
   */
  function generateDailyAssignments(input) {

    const employees =
      EmployeeService.getAllEmployees();

    EmployeeService.clearAssignments();

    Statistics.attachStatistics(
      employees
    );

    const schedule = {

      girlsPickup: [],
      boysPickup: [],

      nearDelivery: [],
      farDelivery: [],

      washing: [],
      ironing: [],
      folding: []

    };

    /*=========================================================
      GIRLS PICKUP
    =========================================================*/

    const girlsRequirement =
      Rules.calculateGirlsPickupRequirement(input);

      Logger.log(
  "Female Pickup = " +
  EmployeeService
    .getFemalePickupCandidates()
    .map(e => e.name)
    .join(", ")
);

Logger.log(
  "Male Pickup = " +
  EmployeeService
    .getMalePickupCandidates()
    .map(e => e.name)
    .join(", ")
);

Logger.log(
  "Female Delivery = " +
  EmployeeService
    .getFemaleDeliveryCandidates()
    .map(e => e.name)
    .join(", ")
);

Logger.log(
  "Male Delivery = " +
  EmployeeService
    .getMaleDeliveryCandidates()
    .map(e => e.name)
    .join(", ")
);

    schedule.girlsPickup = assign(

      TASKS.GIRLS_PICKUP,

      EmployeeService.getFemalePickupCandidates(),

      girlsRequirement.total

    );

    /*=========================================================
      BOYS PICKUP
    =========================================================*/

    const boysRequirement =
      Rules.calculateBoysPickupRequirement(input);

    schedule.boysPickup = assign(

      TASKS.BOYS_PICKUP,

      EmployeeService.getMalePickupCandidates(),

      boysRequirement.total

    );

    /*=========================================================
      NEAR DELIVERY
    =========================================================*/

    /*=========================================================
  BH DELIVERY
=========================================================*/

const bhDeliveryRequirement =
  Rules.calculateBHDeliveryRequirement(input);

const bhFemale =
  assign(
    TASKS.NEAR_DELIVERY,
    EmployeeService.getFemaleDeliveryCandidates(),
    bhDeliveryRequirement.female
  );

const bhMale =
  assign(
    TASKS.NEAR_DELIVERY,
    EmployeeService.getMaleDeliveryCandidates(),
    bhDeliveryRequirement.male
  );

schedule.nearDelivery = [

  ...bhFemale,

  ...bhMale

];

    /*=========================================================
      FAR DELIVERY
    =========================================================*/

    /*=========================================================
  OMV DELIVERY
=========================================================*/

const omvDeliveryRequirement =
  Rules.calculateOMVDeliveryRequirement(input);

const omvFemale =
  assign(
    TASKS.FAR_DELIVERY,
    EmployeeService.getFemaleDeliveryCandidates(),
    omvDeliveryRequirement.female
  );

const omvMale =
  assign(
    TASKS.FAR_DELIVERY,
    EmployeeService.getMaleDeliveryCandidates(),
    omvDeliveryRequirement.male
  );

schedule.farDelivery = [

  ...omvFemale,

  ...omvMale

];

    /*=========================================================
      IRONING
    =========================================================*/

    let remainingEmployees =
      EmployeeService.getUnassignedEmployees();

    schedule.ironing = assign(

      TASKS.IRONING,

      EmployeeService
        .getIroningCandidates()
        .filter(emp => !emp.assignment),

      remainingEmployees.filter(
        emp => emp.skills.ironing
      ).length

    );

    /*=========================================================
      WASHING
    =========================================================*/

    remainingEmployees =
      EmployeeService.getUnassignedEmployees();

    const washingCandidates =
      remainingEmployees.filter(
        emp => emp.skills.washing
      );

    const washingCount =
      washingCandidates.length > 1
      ? washingCandidates.length - 1
      : washingCandidates.length;

    schedule.washing = assign(

      TASKS.WASHING,

      washingCandidates,

      washingCount

    );

    /*=========================================================
      FOLDING
    =========================================================*/

    remainingEmployees =
      EmployeeService.getUnassignedEmployees();

    schedule.folding = assign(

      TASKS.FOLDING,

      remainingEmployees.filter(
        emp => emp.skills.folding
      ),

      remainingEmployees.filter(
        emp => emp.skills.folding
      ).length

    );

    return schedule;

  }

  return {

    assign,

    release,

    getAssignedEmployees,

    isAssigned,

    generateDailyAssignments

  };

})();