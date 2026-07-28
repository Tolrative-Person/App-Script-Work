/**
 * ============================================================
 * main.gs
 * ------------------------------------------------------------
 * Development Test Functions
 * Laundry Employee Scheduler
 * ============================================================
 */

/**
 * Test SheetManager
 */
function testSheetManager() {

  const result =
    SheetManager.readAsObjects(
      SHEETS.EMPLOYEE_MASTER
    );

  Logger.log(result);

}

/**
 * Test Employee Loading
 */
function testEmployeeLoading() {

  const result =
    EmployeeService.loadEmployees();

  Logger.log(result);

  Logger.log(
    EmployeeService.getAllEmployees()
  );

}

/**
 * Test Attendance
 */
function testAttendance() {

  EmployeeService.loadEmployees();

  AttendanceService.applyTodayAttendance();

  Logger.log(
    EmployeeService.getPresentEmployees()
  );

}

/**
 * Test Daily Input
 */
function testDailyInput() {

  Logger.log(
    DailyInput.getTodayInput()
  );

}

/**
 * Test Statistics
 */
function testStatistics() {

  EmployeeService.loadEmployees();

  Statistics.loadStatistics();

  Statistics.attachStatistics(
    EmployeeService.getAllEmployees()
  );

  Logger.log(
    EmployeeService.getEmployee("EMP001")
  );

}

/**
 * Test Validation
 */
function testValidation() {

  EmployeeService.loadEmployees();

  Statistics.loadStatistics();

  Statistics.attachStatistics(
    EmployeeService.getAllEmployees()
  );

  AttendanceService.applyTodayAttendance();

  const input =
    DailyInput.getTodayInput();

  Logger.log(
    Validation.validate(input)
  );

}

/**
 * Test Fairness Ranking
 */
function testFairnessEngine() {

  EmployeeService.loadEmployees();

  Statistics.loadStatistics();

  Statistics.attachStatistics(
    EmployeeService.getAllEmployees()
  );

  AttendanceService.applyTodayAttendance();

  const candidates =
    EmployeeService.getFemalePickupCandidates();

  FairnessEngine.explain(
    TASKS.GIRLS_PICKUP,
    candidates
  );

}

/**
 * Test Assignment Engine
 */
function testAssignmentEngine() {

  EmployeeService.loadEmployees();

  Statistics.loadStatistics();

  Statistics.attachStatistics(
    EmployeeService.getAllEmployees()
  );

  AttendanceService.applyTodayAttendance();

  const input =
    DailyInput.getTodayInput();

  const schedule =
    AssignmentEngine.generateDailyAssignments(
      input
    );

  Logger.log(schedule);

}

/**
 * Test Scheduler
 */
function testScheduler() {

  const result =
    Scheduler.generateSchedule();

  Logger.log(result);

}

/**
 * Test Finalizer
 */
function testFinalizer() {

  const result =
    Finalizer.finalizeSchedule();

  Logger.log(result);

}

/**
 * Test Reset
 */
function testReset() {

  const result =
    ResetService.resetSchedule();

  Logger.log(result);

}

function test() {
  Logger.log("test");
}