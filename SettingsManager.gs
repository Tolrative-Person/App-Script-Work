/**
 * ============================================================
 * settingsManager.gs
 * ------------------------------------------------------------
 * Reads scheduler configuration from the Settings sheet.
 * ============================================================
 */

const SettingsManager = (() => {

  let settings = {};

  /**
   * Load all settings into memory.
   */
  function load() {

    const result = SheetManager.readAsObjects(
      SHEETS.SETTINGS,
      false
    );

    if (!result.success) {

      Logger.log("[ERROR] Unable to load Settings.");

      return false;

    }

    settings = {};

    result.data.forEach(row => {

      settings[row.Key] = row.Value;

    });

    Logger.log("[INFO] Settings loaded.");

    return true;

  }

  /**
   * Get a setting.
   */
  function get(key, defaultValue = null) {

    if (settings[key] !== undefined) {
      return settings[key];
    }

    return defaultValue;

  }

  /**
   * Update one setting.
   */
  function set(key, value) {

    settings[key] = value;

    return true;

  }

  /**
   * Get all settings.
   */
  function getAll() {

    return settings;

  }

  return {

    load,

    get,

    set,

    getAll

  };

})();