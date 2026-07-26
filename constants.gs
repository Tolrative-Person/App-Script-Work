/**
 * ============================================================
 * Laundry Employee Scheduler
 * ------------------------------------------------------------
 * File: constants.gs
 * Purpose:
 * Central location for all application constants.
 * ============================================================
 */


/* ============================================================
 * SHEET NAMES
 * ============================================================
 */

const SHEETS = Object.freeze({

  DASHBOARD: "Dashboard",

  DAILY_INPUT: "Daily_Input",

  SCHEDULE_PREVIEW: "Schedule_Preview",

  FINAL_SCHEDULE: "Final_Schedule",

  EMPLOYEE_MASTER: "Employee_Master",

  ASSIGNMENT_HISTORY: "Assignment_History",

  EMPLOYEE_STATISTICS: "Employee_Statistics",

  DAILY_SCHEDULE: "Daily_Schedule",

  HOLIDAYS: "Holidays",

  SETTINGS: "Settings"

});


/* ============================================================
 * TASKS
 * Version 2
 * ============================================================
 */

const TASKS = Object.freeze({

  GIRLS_PICKUP: "girlsPickup",

  BOYS_PICKUP: "boysPickup",

  NEAR_DELIVERY: "BH1 & BH2 Delivery",

  FAR_DELIVERY: "OMV & GIRLS Delivery",

  WASHING: "washing",

  IRONING: "ironing",

  FOLDING: "folding"

});


/* ============================================================
 * PICKUP CLUSTERS
 * ============================================================
 */

const CLUSTERS = Object.freeze({

  BH2: "BH2",

  OMV: "OMV"

});


/* ============================================================
 * GENDER
 * ============================================================
 */

const GENDER = Object.freeze({

  FEMALE: "F",

  MALE: "M"

});


/* ============================================================
 * STATUS
 * ============================================================
 */

const STATUS = Object.freeze({

  DRAFT: "Draft",

  PREVIEW: "Preview",

  FINALIZED: "Finalized"

});


/* ============================================================
 * BOOLEAN FLAGS
 * ============================================================
 */

const FLAGS = Object.freeze({

  YES: true,

  NO: false

});


/* ============================================================
 * VALIDATION MESSAGES
 * ============================================================
 */

const ERRORS = Object.freeze({

  HOLIDAY:
    "Today is marked as a holiday.",

  NO_EMPLOYEES:
    "No employees are available.",

  INVALID_PICKUP_CLUSTER:
    "Pickup cluster must be BH2 or OMV.",

  INVALID_PICKUP_ORDER:
    "Pickup order count is invalid.",

  INVALID_DELIVERY_ORDER:
    "Delivery order count is invalid.",

  SETTINGS_NOT_FOUND:
    "Settings sheet is missing.",

  EMPLOYEE_MASTER_NOT_FOUND:
    "Employee master sheet is missing.",

  DAILY_INPUT_NOT_FOUND:
    "Daily input sheet is missing.",

  HISTORY_NOT_FOUND:
    "Assignment history sheet is missing."

});


/* ============================================================
 * SUCCESS MESSAGES
 * ============================================================
 */

const SUCCESS = Object.freeze({

  VALIDATION_COMPLETE:
    "Validation completed successfully.",

  SCHEDULE_GENERATED:
    "Schedule generated successfully.",

  SCHEDULE_FINALIZED:
    "Schedule finalized successfully."

});


/* ============================================================
 * LOG TYPES
 * ============================================================
 */

const LOG = Object.freeze({

  INFO: "INFO",

  WARNING: "WARNING",

  ERROR: "ERROR"

});


/* ============================================================
 * SETTINGS KEYS
 * ============================================================
 */

const SETTINGS = Object.freeze({

  PICKUP_THRESHOLD: "PickupThreshold",

  PICKUP_SMALL_TEAM: "PickupSmallTeam",

  PICKUP_LARGE_TEAM: "PickupLargeTeam",

  DELIVERY_THRESHOLD: "DeliveryThreshold",

  DELIVERY_SMALL_TEAM: "DeliverySmallTeam",

  DELIVERY_LARGE_TEAM: "DeliveryLargeTeam",

  AVOID_CONSECUTIVE: "AvoidConsecutive",

  BALANCE_MONTHLY: "BalanceMonthly",

  RANDOM_TIE_BREAK: "RandomTieBreak"

});


/* ============================================================
 * CONFIG CATEGORIES
 * ============================================================
 */

const CONFIG_CATEGORY = Object.freeze({

  PICKUP: "Pickup",

  DELIVERY: "Delivery",

  DIFFICULTY: "Difficulty",

  FAIRNESS: "Fairness"

});


/* ============================================================
 * CONFIG KEYS
 * ============================================================
 */

const CONFIG_KEY = Object.freeze({

  THRESHOLD: "Threshold",

  SMALL_TEAM: "SmallTeam",

  LARGE_TEAM: "LargeTeam",

  PICKUP_FAR: "PickupFar",

  PICKUP_NEAR: "PickupNear",

  DELIVERY: "Delivery",

  WASHING: "Washing",

  IRONING: "Ironing",

  FOLDING: "Folding"

});