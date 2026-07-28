/**
 * ============================================================
 * Laundry Employee Scheduler
 * ------------------------------------------------------------
 * File: sheetManager.gs
 * Version: 1.0
 *
 * Purpose:
 * Centralized Google Sheets data access layer.
 *
 * Responsibilities:
 *  - Read sheets
 *  - Write sheets
 *  - Convert rows ↔ objects
 *  - Cache sheet data
 *  - Handle sheet existence
 *
 * No business logic belongs here.
 * ============================================================
 */

const SheetManager = (() => {

  /**
   * Cached Spreadsheet instance
   */
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  /**
   * Sheet cache
   * {
   *   sheetName : {
   *      headers : [],
   *      rows : [],
   *      loadedAt : Date
   *   }
   * }
   */
  const cache = {};

  /**
   * Returns Google Sheet object.
   *
   * @param {string} sheetName
   * @returns {GoogleAppsScript.Spreadsheet.Sheet}
   */
  function getSheet(sheetName) {

    return spreadsheet.getSheetByName(sheetName);

  }

  /**
   * Checks whether sheet exists.
   *
   * @param {string} sheetName
   * @returns {boolean}
   */
  function sheetExists(sheetName) {

    return getSheet(sheetName) !== null;

  }

  /**
   * Reads raw values from sheet.
   *
   * @param {string} sheetName
   * @param {boolean} useCache
   * @returns {Object}
   */
  function readSheet(sheetName, useCache = true) {

    if (useCache && cache[sheetName]) {

      log(LOG.INFO, `${sheetName} loaded from cache`);

      return success(deepClone(cache[sheetName]));

    }

    const sheet = getSheet(sheetName);

    if (!sheet) {

      return failure(`Sheet '${sheetName}' not found.`);

    }

    const values = sheet.getDataRange().getValues();

    if (values.length === 0) {

      return failure(`Sheet '${sheetName}' is empty.`);

    }

    const dataset = {

      headers: values[0],

      rows: values.slice(1),

      rowCount: values.length - 1,

      loadedAt: new Date()

    };

    cache[sheetName] = dataset;

    log(LOG.INFO, `${sheetName} loaded from spreadsheet`);

    return success(deepClone(dataset));

  }

  /**
   * Reads sheet as array of objects.
   *
   * @param {string} sheetName
   * @param {boolean} useCache
   * @returns {Object}
   */
  function readAsObjects(sheetName, useCache = true) {

    const result = readSheet(sheetName, useCache);

    if (!result.success) {

      return result;

    }

    const {

      headers,

      rows

    } = result.data;

    const objects = rows.map(row => {

      const obj = {};

      headers.forEach((header, index) => {

        obj[header] = row[index];

      });

      return obj;

    });

    return success(objects);

  }

  /**
   * Overwrites sheet with 2D array.
   *
   * First row must contain headers.
   *
   * @param {string} sheetName
   * @param {Array[]} values
   * @returns {Object}
   */
  /**
 * Overwrites sheet with 2D array.
 *
 * @param {string} sheetName
 * @param {Array[]} values
 * @returns {Object}
 */
function writeSheet(sheetName, values) {

  const sheet = getSheet(sheetName);

  if (!sheet) {

    return failure(`Sheet '${sheetName}' not found.`);

  }

  const lastRow = sheet.getLastRow();
  const lastColumn = sheet.getLastColumn();

  // Clear only existing data
  if (lastRow > 0 && lastColumn > 0) {

    sheet
      .getRange(
        1,
        1,
        lastRow,
        lastColumn
      )
      .clearContent();

  }

  // Write new values
  if (values.length > 0) {

    sheet
      .getRange(
        1,
        1,
        values.length,
        values[0].length
      )
      .setValues(values);

  }

  invalidateCache(sheetName);

  log(LOG.INFO, `${sheetName} written successfully`);

  return success();

}

  /**
   * Writes array of objects.
   *
   * @param {string} sheetName
   * @param {Object[]} objects
   * @returns {Object}
   */
  function writeObjects(sheetName, objects) {

    if (!objects.length) {

      return failure("No objects supplied.");

    }

    const headers = Object.keys(objects[0]);

    const values = [

      headers,

      ...objects.map(obj =>
        headers.map(header => obj[header])
      )

    ];

    return writeSheet(sheetName, values);

  }

  /**
   * Appends rows.
   *
   * @param {string} sheetName
   * @param {Array[]} rows
   * @returns {Object}
   */
  function appendRows(sheetName, rows) {

    const sheet = getSheet(sheetName);

    if (!sheet) {

      return failure(`Sheet '${sheetName}' not found.`);

    }

    if (!rows.length) {

      return success();

    }

    sheet
      .getRange(
        sheet.getLastRow() + 1,
        1,
        rows.length,
        rows[0].length
      )
      .setValues(rows);

    invalidateCache(sheetName);

    return success();

  }

  /**
   * Clears sheet contents
   * while preserving formatting.
   *
   * @param {string} sheetName
   * @returns {Object}
   */
  function clearSheet(sheetName) {

    const sheet = getSheet(sheetName);

    if (!sheet) {

      return failure(`Sheet '${sheetName}' not found.`);

    }

    sheet.clearContents();

    invalidateCache(sheetName);

    return success();

  }

  /**
   * Invalidates one cache entry.
   *
   * @param {string} sheetName
   */
  function invalidateCache(sheetName) {

    delete cache[sheetName];

  }

  /**
   * Clears entire cache.
   */
  function clearCache() {

    Object.keys(cache).forEach(key => {

      delete cache[key];

    });

  }

  /**
   * Returns cache information.
   *
   * Useful while debugging.
   */
  function cacheInfo() {

    return deepClone(cache);

  }

  return {

    getSheet,

    sheetExists,

    readSheet,

    readAsObjects,

    writeSheet,

    writeObjects,

    appendRows,

    clearSheet,

    invalidateCache,

    clearCache,

    cacheInfo

  };

})();