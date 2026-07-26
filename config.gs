/**
 * ==========================================================
 * Laundry Employee Scheduler
 * File : config.gs
 * Purpose :
 *  Reads application settings from Google Sheets.
 *  Caches them in memory.
 * ==========================================================
 */

const Config = (() => {

  let cache = null;

  /**
   * Load configuration from Settings sheet.
   * Reads only once unless reload() is called.
   */
  function load() {

    if (cache !== null) {
      return success(cache);
    }

    const sheet = SpreadsheetApp
      .getActiveSpreadsheet()
      .getSheetByName(SHEETS.SETTINGS);

    if (!sheet) {
      return failure(ERRORS.SETTINGS_NOT_FOUND);
    }

    const values = sheet.getDataRange().getValues();

    cache = {};

    // Skip header
    for (let i = 1; i < values.length; i++) {

      const [
        category,
        key,
        value,
        type
      ] = values[i];

      if (!cache[category]) {
        cache[category] = {};
      }

      cache[category][key] = convertValue(value, type);

    }

    return success(cache);

  }

  /**
   * Force reload from sheet.
   */
  function reload() {

    cache = null;

    return load();

  }

  /**
   * Generic getter.
   */
  function get(category, key) {

    if (cache === null) {
      load();
    }

    if (
      cache[category] &&
      key in cache[category]
    ) {
      return cache[category][key];
    }

    return null;

  }

  /**
   * Convert value to proper datatype.
   */
  function convertValue(value, type) {

    switch (String(type).toLowerCase()) {

      case "number":
        return Number(value);

      case "boolean":
        return String(value).toUpperCase() === "TRUE";

      default:
        return value;

    }

  }

  /**
   * Return whole config object.
   */
  function getAll() {

    if (cache === null) {
      load();
    }

    return deepClone(cache);

  }

  return {

    load,

    reload,

    get,

    getAll

  };

})();