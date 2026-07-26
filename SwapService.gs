/**
 * ============================================================
 * swapService.gs
 * ------------------------------------------------------------
 * Allows manager to swap assignments between employees.
 * ============================================================
 */

const SwapService = (() => {

  /**
   * Check if employee can perform task.
   */
  function canPerform(employee, task) {

    switch (task) {

      case TASKS.PICKUP:
        return employee.skills.pickup;

      case TASKS.DELIVERY:
        return employee.skills.delivery;

      case TASKS.WASHING:
        return employee.skills.washing;

      case TASKS.IRONING:
        return employee.skills.ironing;

      case TASKS.FOLDING:
        return employee.skills.folding;

      default:
        return false;

    }

  }

  /**
   * Swap assignments between two employees.
   */
  function swap(employeeA, employeeB) {

    if (!employeeA || !employeeB) {

      return {
        success: false,
        message: "Invalid employees."
      };

    }

    const taskA = employeeA.assignment;
    const taskB = employeeB.assignment;

    if (!taskA || !taskB) {

      return {
        success: false,
        message: "Both employees must already have assignments."
      };

    }

    if (!canPerform(employeeA, taskB)) {

      return {
        success: false,
        message: employeeA.name +
                 " cannot perform " + taskB
      };

    }

    if (!canPerform(employeeB, taskA)) {

      return {
        success: false,
        message: employeeB.name +
                 " cannot perform " + taskA
      };

    }

    employeeA.assignment = taskB;
    employeeB.assignment = taskA;

    Logger.log(
      "[INFO] Swapped " +
      employeeA.name +
      " <-> " +
      employeeB.name
    );

    return {
      success: true,
      message: "Swap successful."
    };

  }

  /**
   * Swap using employee IDs.
   */
  function swapById(idA, idB) {

    const employeeA =
      EmployeeService.getEmployee(idA);

    const employeeB =
      EmployeeService.getEmployee(idB);

    return swap(employeeA, employeeB);

  }

  /**
   * Validate swap only.
   */
  function validateSwap(employeeA, employeeB) {

    const taskA = employeeA.assignment;
    const taskB = employeeB.assignment;

    return (
      canPerform(employeeA, taskB) &&
      canPerform(employeeB, taskA)
    );

  }

  return {

    swap,

    swapById,

    validateSwap

  };

})();