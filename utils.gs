/**
 * ============================================================
 * Laundry Employee Scheduler
 * ------------------------------------------------------------
 * File: utils.gs
 * Purpose:
 * Common reusable utility functions used across the project.
 *
 * IMPORTANT:
 * - No business logic should exist here.
 * - No Google Sheet operations should exist here.
 * ============================================================
 */

/* ============================================================
 * LOGGER
 * ============================================================
 */

/**
 * Standard logger.
 *
 * @param {string} level
 * @param {string} message
 */
function log(level, message) {
  Logger.log(`[${level}] ${message}`);
}


/* ============================================================
 * RESPONSE BUILDERS
 * ============================================================
 */

/**
 * Standard success response.
 *
 * @param {*} data
 * @param {string} message
 * @returns {Object}
 */
function success(data = null, message = "") {
  return {
    success: true,
    data: data,
    message: message
  };
}


/**
 * Standard failure response.
 *
 * @param {string} message
 * @param {*} data
 * @returns {Object}
 */
function failure(message, data = null) {
  return {
    success: false,
    data: data,
    message: message
  };
}


/* ============================================================
 * DATE UTILITIES
 * ============================================================
 */

/**
 * Returns today's date.
 *
 * @returns {Date}
 */
function today() {
  return new Date();
}


/**
 * Formats a date as yyyy-MM-dd.
 *
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  return Utilities.formatDate(
    date,
    Session.getScriptTimeZone(),
    "yyyy-MM-dd"
  );
}


/**
 * Checks whether two dates are equal.
 *
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
function sameDate(date1, date2) {

  return formatDate(date1) === formatDate(date2);

}


/**
 * Returns true if Sunday.
 *
 * @param {Date} date
 * @returns {boolean}
 */
function isSunday(date) {

  return date.getDay() === 0;

}


/* ============================================================
 * ARRAY UTILITIES
 * ============================================================
 */

/**
 * Fisher-Yates shuffle.
 *
 * @param {Array} array
 * @returns {Array}
 */
function shuffle(array) {

  let arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [arr[i], arr[j]] = [arr[j], arr[i]];

  }

  return arr;

}


/**
 * Removes an item from an array.
 *
 * @param {Array} array
 * @param {*} item
 * @returns {Array}
 */
function removeItem(array, item) {

  return array.filter(x => x !== item);

}


/**
 * Returns unique array.
 *
 * @param {Array} array
 * @returns {Array}
 */
function unique(array) {

  return [...new Set(array)];

}


/**
 * Groups objects by key.
 *
 * @param {Array} array
 * @param {string} key
 * @returns {Object}
 */
function groupBy(array, key) {

  return array.reduce((result, current) => {

    const group = current[key];

    if (!result[group]) {

      result[group] = [];

    }

    result[group].push(current);

    return result;

  }, {});

}


/* ============================================================
 * OBJECT UTILITIES
 * ============================================================
 */

/**
 * Deep clone object.
 *
 * @param {*} obj
 * @returns {*}
 */
function deepClone(obj) {

  return JSON.parse(JSON.stringify(obj));

}


/* ============================================================
 * VALIDATION UTILITIES
 * ============================================================
 */

/**
 * Checks if value exists.
 *
 * @param {*} value
 * @returns {boolean}
 */
function exists(value) {

  return value !== null &&
         value !== undefined;

}


/**
 * Checks empty values.
 *
 * @param {*} value
 * @returns {boolean}
 */
function isEmpty(value) {

  if (!exists(value)) return true;

  if (typeof value === "string")
    return value.trim() === "";

  if (Array.isArray(value))
    return value.length === 0;

  return false;

}


/**
 * Checks positive number.
 *
 * @param {*} value
 * @returns {boolean}
 */
function isPositive(value) {

  return typeof value === "number" &&
         value >= 0;

}


/**
 * Checks boolean.
 *
 * @param {*} value
 * @returns {boolean}
 */
function isBoolean(value) {

  return typeof value === "boolean";

}


/* ============================================================
 * PERFORMANCE TIMER
 * ============================================================
 */

const __TIMERS = {};


/**
 * Starts timer.
 *
 * @param {string} name
 */
function startTimer(name) {

  __TIMERS[name] = Date.now();

}


/**
 * Stops timer.
 *
 * @param {string} name
 */
function stopTimer(name) {

  if (!__TIMERS[name]) {

    return;

  }

  const elapsed = Date.now() - __TIMERS[name];

  log(LOG.INFO, `${name} completed in ${elapsed} ms`);

  delete __TIMERS[name];

}


/* ============================================================
 * DEBUG UTILITIES
 * ============================================================
 */

/**
 * Pretty print object.
 *
 * @param {*} object
 */
function printObject(object) {

  Logger.log(

    JSON.stringify(
      object,
      null,
      2
    )

  );

}

function safeExecute(fn) {
  try {
    return fn();
  } catch (error) {
    log(LOG.ERROR, error.stack || error.message);
    return failure(error.message);
  }
}
function logInfo(message) {
  Logger.log("[INFO] " + message);
}

function logWarning(message) {
  Logger.log("[WARNING] " + message);
}

function logError(message) {
  Logger.log("[ERROR] " + message);
}
