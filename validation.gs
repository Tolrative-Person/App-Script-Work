/**
 * ============================================================
 * validation.gs
 * ------------------------------------------------------------
 * Validates whether today's schedule can be generated.
 * Version 2
 * ============================================================
 */

const Validation = (() => {

  let report;

  function createReport() {

    report = {

      success: true,

      errors: [],

      warnings: [],

      summary: {}

    };

  }

  function addError(message) {

    report.success = false;

    report.errors.push(message);

  }

  function addWarning(message) {

    report.warnings.push(message);

  }

  /**
   * ==========================================================
   * Main Validation
   * ==========================================================
   */
  function validate(dayContext) {

    createReport();

    if (dayContext.isHoliday) {

      addWarning(
        "Today is marked as Holiday."
      );

      buildSummary();

      return report;

    }

    validateAttendance();

    validateGirlsPickup(dayContext);

    validateBoysPickup(dayContext);

    validateBH2Delivery(dayContext);

    validateOMVDelivery(dayContext);

    validateSpecialSkills();

    buildSummary();

    return report;

  }

  /**
   * ==========================================================
   * Attendance
   * ==========================================================
   */

  function validateAttendance() {

    const present =
      EmployeeService.getPresentEmployees();

    if (present.length === 0) {

      addError(
        "No employees are available today."
      );

      return;

    }

    if (
      EmployeeService.getFemaleEmployees().length === 0
    ) {

      addError(
        "No female employees are available."
      );

    }

    if (
      EmployeeService.getMaleEmployees().length === 0
    ) {

      addError(
        "No male employees are available."
      );

    }

  }

  /**
   * ==========================================================
   * Girls Pickup
   * ==========================================================
   */

  function validateGirlsPickup(dayContext) {

    const required =
      Rules.calculateGirlsPickupRequirement(dayContext);

    const available =
      EmployeeService.getFemalePickupCandidates().length;

    if (available < required.total) {

      addError(

        `Girls Pickup requires ${required.total} female employee(s), but only ${available} available.`

      );

    }

  }

  /**
   * ==========================================================
   * Boys Pickup
   * ==========================================================
   */

  function validateBoysPickup(dayContext) {

    const required =
      Rules.calculateBoysPickupRequirement(dayContext);

    const available =
      EmployeeService.getMalePickupCandidates().length;

    if (available < required.total) {

      addError(

        `Boys Pickup requires ${required.total} male employee(s), but only ${available} available.`

      );

    }

  }

  /**
   * ==========================================================
   * BH2 Delivery
   * ==========================================================
   */

  function validateBH2Delivery(dayContext) {

    const required =
      Rules.calculateNearDeliveryRequirement(dayContext);

    const females =
      EmployeeService.getFemaleDeliveryCandidates().length;

    const males =
      EmployeeService.getMaleDeliveryCandidates().length;

    if (females < required.female) {

      addError(

        `BH1 & BH2 Delivery requires ${required.female} female employee(s), but only ${females} available.`

      );

    }

    if (males < required.male) {

      addError(

        `BH1 & BH2 Delivery requires ${required.male} male employee(s), but only ${males} available.`

      );

    }

  }

  /**
   * ==========================================================
   * OMV Delivery
   * ==========================================================
   */

  function validateOMVDelivery(dayContext) {

    const required =
      Rules.calculateFarDeliveryRequirement(dayContext);

    const females =
      EmployeeService.getFemaleDeliveryCandidates().length;

    const males =
      EmployeeService.getMaleDeliveryCandidates().length;

    if (females < required.female) {

      addError(

        `OMV & GIRLS Delivery requires ${required.female} female employee(s), but only ${females} available.`

      );

    }

    if (males < required.male) {

      addError(

        `OMV & GIRLS Delivery requires ${required.male} male employee(s), but only ${males} available.`

      );

    }

  }

  /**
   * ==========================================================
   * Washing / Ironing / Folding
   * ==========================================================
   */

  function validateSpecialSkills() {

    if (
      EmployeeService.getWashingCandidates().length === 0
    ) {

      addWarning(
        "No Washing Staff"
      );

    }

    if (
      EmployeeService.getIroningCandidates().length === 0
    ) {

      addWarning(
        "No Ironing Staff"
      );

    }

    if (
      EmployeeService.getFoldingCandidates().length === 0
    ) {

      addWarning(
        "No Folding Staff"
      );

    }

  }

  /**
   * ==========================================================
   * Summary
   * ==========================================================
   */

  function buildSummary() {

    report.summary = {

      presentEmployees:
        EmployeeService.getPresentEmployees().length,

      absentEmployees:
        EmployeeService.getAllEmployees().length -
        EmployeeService.getPresentEmployees().length,

      femaleEmployees:
        EmployeeService.getFemaleEmployees().length,

      maleEmployees:
        EmployeeService.getMaleEmployees().length

    };

  }

  /**
   * ==========================================================
   * Get Report
   * ==========================================================
   */

  function getReport() {

    return report;

  }

  return {

    validate,

    getReport

  };

})();