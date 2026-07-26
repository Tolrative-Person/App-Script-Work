/**
 * ============================================================
 * Actions.gs
 * ------------------------------------------------------------
 * Dashboard Button Actions
 * Version : 2.2
 * ============================================================
 */

/**
 * ----------------------------------------------------------
 * Generate Schedule
 * ----------------------------------------------------------
 */
function generateSchedule() {

  const result =
    Scheduler.generateSchedule();

  Logger.log(result);

  return result;

}

/**
 * ----------------------------------------------------------
 * Finalize Schedule
 * ----------------------------------------------------------
 */
function finalizeSchedule() {

  const result =
    Finalizer.finalizeSchedule();

  Logger.log(result);

  return result;

}

/**
 * ----------------------------------------------------------
 * Reset Schedule
 * ----------------------------------------------------------
 */
function resetSchedule() {

  const result =
    ResetService.resetSchedule();

  Logger.log(result);

  return result;

}