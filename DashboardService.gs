/**
 * ============================================================
 * dashboardService.gs
 * ------------------------------------------------------------
 * Updates Dashboard sheet automatically.
 * Version: 2.0
 * ============================================================
 */

const DashboardService = (() => {

  /**
   * ----------------------------------------------------------
   * Update Dashboard
   * ----------------------------------------------------------
   */
  function update(schedule, input) {

    const sheet =
      SpreadsheetApp
        .getActiveSpreadsheet()
        .getSheetByName(
          SHEETS.DASHBOARD
        );

    if (!sheet) {

      Logger.log(
        "[ERROR] Dashboard sheet not found."
      );

      return false;

    }

    //--------------------------------------------------------
    // Employee Statistics
    //--------------------------------------------------------

    const totalEmployees =
      EmployeeService
        .getAllEmployees()
        .length;

    const presentEmployees =
      EmployeeService
        .getPresentEmployees()
        .length;

    const absentEmployees =
      totalEmployees -
      presentEmployees;

    //--------------------------------------------------------
    // Dashboard Status
    //--------------------------------------------------------

    const status =
      sheet
        .getRange("K2")
        .getValue() ||
      STATUS.PREVIEW;

    //--------------------------------------------------------
    // Warning Builder
    //--------------------------------------------------------

    const warnings = [];

    if (schedule.girlsPickup.length === 0) {
      warnings.push("Girls Pickup Empty");
    }

    if (schedule.boysPickup.length === 0) {
      warnings.push("Boys Pickup Empty");
    }

    if (schedule.nearDelivery.length === 0) {
      warnings.push("Near Delivery Empty");
    }

    if (schedule.farDelivery === 0) {
      warnings.push("Far Delivery Empty");
    }

    if (schedule.washing.length === 0) {
      warnings.push("No Washing Staff");
    }

    if (schedule.ironing.length === 0) {
      warnings.push("No Ironing Staff");
    }

    if (schedule.folding.length === 0) {
      warnings.push("No Folding Staff");
    }

    //--------------------------------------------------------
    // Total Assigned
    //--------------------------------------------------------

    const totalAssigned =

      schedule.girlsPickup.length +

      schedule.boysPickup.length +

      schedule.nearDelivery.length +

      schedule.farDelivery.length +

      schedule.washing.length +

      schedule.ironing.length +

      schedule.folding.length;

    //--------------------------------------------------------
    // Write Dashboard
    //--------------------------------------------------------

    sheet
      .getRange(2, 1, 1, 13)
      .setValues([[

        Utilities.formatDate(

          new Date(),

          Session.getScriptTimeZone(),

          "dd-MM-yyyy"

        ),

        input.pickupCluster || "",

        presentEmployees,

        absentEmployees,

        input.girlsPickupOrders || 0,

        input.boysPickupOrders || 0,

        input.nearDeliveryOrders || 0,

        input.farDeliveryOrders || 0,

        sheet.getRange("I2").getValue(),

        sheet.getRange("J2").getValue(),

        status,

        warnings.join("; "),

        totalAssigned

      ]]);

    Logger.log(
      "[INFO] Dashboard updated."
    );

    return true;

  }

  return {

    update

  };

})();