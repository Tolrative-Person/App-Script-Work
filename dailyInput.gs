/**
 * ============================================================
 * dailyInput.gs
 * ------------------------------------------------------------
 * Reads today's operational input from Daily_Input sheet.
 *
 * Responsibilities
 * - Read today's inputs
 * - Convert values to correct data types
 * - Return a single Day Context object
 * ============================================================
 */

const DailyInput = (() => {

  /**
   * ----------------------------------------------------------
   * Read today's input
   * ----------------------------------------------------------
   */
  function getTodayInput() {

    const result = SheetManager.readAsObjects(
      SHEETS.DAILY_INPUT
    );

    if (!result.success) {
      throw new Error(result.message);
    }

    const row = result.data[0];

    return {

      // ------------------------------------------------------
      // General
      // ------------------------------------------------------

      date:
        row["Date"] || new Date(),

      pickupCluster:
        row["Pickup Cluster"] || CLUSTERS.BH2,

      isHoliday:
        row["Holiday"] === true ||
        String(row["Holiday"]).toUpperCase() === "TRUE",

      // ------------------------------------------------------
      // Pickup Orders
      // ------------------------------------------------------

      girlsPickupOrders:
        Number(row["Girls Pickup"]) || 0,

      boysPickupOrders:
        Number(row["Boys Pickup"]) || 0,

      // ------------------------------------------------------
      // Delivery Orders
      // ------------------------------------------------------

      nearDeliveryOrders:
        Number(row["BH2 Delivery"]) || 0,

      farDeliveryOrders:
        Number(row["OMV & GIRLS Delivery"]) || 0,

      // ------------------------------------------------------
      // Attendance
      // ------------------------------------------------------

      absentEmployees:
        AttendanceService.getAbsentEmployees()

    };

  }

  return {

    getTodayInput

  };

})();